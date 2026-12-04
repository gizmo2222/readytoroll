<?php
// rtr-sync.php — ReadyToRoll cloud sync backend
//
// The server stores sealed blobs it cannot read. The app encrypts everything
// before upload (AES-GCM) and only ever sends a storage ID:
//   • a sync blob's ID is derived from the sync code with a slow hash; the
//     encryption key is derived separately and never leaves the device
//   • a parent blob's ID is a random token; its key lives only in the part of
//     the parent link after "#", which browsers never send to a server
// The server never sees a sync code, a key, or any drive data.
//
// Write keys: put and delete also send X-Write-Key, 64 hex derived on the teen's devices
// separately from the storage ID and the encryption key. The first keyed put stores its
// SHA-256 next to the blob ({id}.key); from then on put and delete need the same key, so
// knowing an ID (a parent token, say) is not enough to change or remove a blob. A blob
// from before write keys takes a keyless put and gets its key on the first keyed one.
//
// Storage: rtr-sync-data/v2/{id}.blob, {id}.key (the data folder is denied to the web).
// Rate-limit counters: rtr-sync-data/rl/ (private to this app, never the shared temp dir).
//
// Expiry: blobs (and revoked-link markers) not written for 12 months are deleted, with their keys,
// by a sweep that runs at most once a day. A put refreshes the clock; a get does not.

// ── CORS: only the app's own site may call this ──────────────────────────────
// Browsers set Origin themselves, so another website can't pretend to be us.
// Same-host requests (metacrystal.com or www.) are always allowed.
$allowed_origins = ['https://metacrystal.com', 'https://www.metacrystal.com'];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$sameHost = $origin !== '' && strcasecmp((string)parse_url($origin, PHP_URL_HOST) . (parse_url($origin, PHP_URL_PORT) ? ':' . parse_url($origin, PHP_URL_PORT) : ''), $_SERVER['HTTP_HOST'] ?? '') === 0;
if ($sameHost || in_array($origin, $allowed_origins, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
} elseif ($origin === '') {
    // Same-origin or non-browser request — allow
} else {
    http_response_code(403);
    echo json_encode(['ok' => false, 'error' => 'Forbidden']);
    exit;
}
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, X-Write-Key');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

define('DATA_DIR', __DIR__ . '/rtr-sync-data/');
define('BLOB_DIR', DATA_DIR . 'v2/');
define('RL_DIR', DATA_DIR . 'rl/');         // rate-limit counters, inside the denied data folder
define('MAX_BLOB_BYTES', 3 * 1024 * 1024); // 3 MB per blob (encryption adds ~35%)
define('BLOB_TTL_DAYS', 365);               // blobs not written for this long are swept

// Deny the data folder to the web on Apache 2.4 (Require) and 2.2 (Deny). Checked on every
// request, so a missing or older file (2.2 syntax only) is put right without a deploy step.
define('HTACCESS', "Options -Indexes
<IfModule mod_authz_core.c>
    Require all denied
</IfModule>
<IfModule !mod_authz_core.c>
    Deny from all
</IfModule>
");
if (!is_dir(BLOB_DIR)) mkdir(BLOB_DIR, 0750, true);
if (!is_dir(RL_DIR)) @mkdir(RL_DIR, 0700, true);
if (@file_get_contents(DATA_DIR . '.htaccess') !== HTACCESS) @file_put_contents(DATA_DIR . '.htaccess', HTACCESS, LOCK_EX);

function respond($data) { echo json_encode($data, JSON_UNESCAPED_UNICODE); exit; }
function err($msg, $code = 400) { http_response_code($code); respond(['ok' => false, 'error' => $msg]); }

// ── Rate limiting (file-based, per IP or global) ────────────────────────────
// IPv6 clients are keyed by their /64, since one host usually holds the whole block.
function clientKey() {
    $ip  = (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
    $bin = filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_IPV6) ? @inet_pton($ip) : false;
    return $bin !== false ? bin2hex(substr($bin, 0, 8)) . '::/64' : $ip;
}
function rateLimit($action, $max, $windowSec = 60, $global = false) {
    $who  = $global ? 'all' : md5(clientKey());
    $file = RL_DIR . $who . '_' . $action;
    $now  = time();
    if (is_link($file)) @unlink($file);     // a planted link is removed, never followed (its target is untouched)
    $fh   = @fopen($file, 'c+');
    if (!$fh) return;                       // no counter folder: do not lock everyone out
    // The file opened must be the plain file just checked, not a link swapped in between
    $ls = @lstat($file); $fs = @fstat($fh);
    if (!$ls || !$fs || is_link($file) || $ls['ino'] !== $fs['ino'] || $ls['dev'] !== $fs['dev']) { fclose($fh); return; }
    flock($fh, LOCK_EX);                    // read, count and write as one step
    $raw  = json_decode((string)stream_get_contents($fh), true);
    $ok   = is_array($raw) && is_int($raw['count'] ?? null) && is_int($raw['start'] ?? null)
         && $raw['start'] <= $now && ($now - $raw['start']) < $windowSec;
    $data = $ok ? $raw : ['count' => 0, 'start' => $now];
    $data['count']++;
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode($data));
    fflush($fh);
    flock($fh, LOCK_UN);
    fclose($fh);
    if ($data['count'] > $max) err('Too many requests — please wait a moment', 429);
}

// ── Input ─────────────────────────────────────────────────────────────────────
$body = file_get_contents('php://input', false, null, 0, MAX_BLOB_BYTES + 4096);
if (strlen($body) > MAX_BLOB_BYTES + 2048) err('Data too large', 413);
$in = $body ? json_decode($body, true) : null;
if (!is_array($in)) err('Invalid request');
$action = strtolower(trim((string)($in['action'] ?? '')));

// Storage IDs: 32 or 64 lowercase hex characters (random or hash-derived)
function blobPath($in) {
    $id = $in['id'] ?? '';
    // D: '$' must not match before a trailing newline; non-strings (arrays, numbers) are rejected outright
    if (!is_string($id) || !preg_match('/^(?:[0-9a-f]{32}|[0-9a-f]{64})$/D', $id)) err('Invalid id');
    return BLOB_DIR . $id . '.blob';
}

// Parent tokens are the 32-hex random ids; sync ids are 64 hex
function isParentId($in) { return strlen($in['id']) === 32; }   // blobPath() has validated it
function revokedPath($in) { return BLOB_DIR . $in['id'] . '.revoked'; }

// ── Write keys ───────────────────────────────────────────────────────────────
function keyPath($in) { return BLOB_DIR . $in['id'] . '.key'; }   // blobPath() has validated the id
// The X-Write-Key header: 64 lowercase hex, or null when the request sends none
function writeKey() {
    $k = $_SERVER['HTTP_X_WRITE_KEY'] ?? '';
    if ($k === '') return null;
    if (!is_string($k) || !preg_match('/^[0-9a-f]{64}$/D', $k)) err('Invalid write key');
    return $k;
}
// A blob with a stored key needs the matching write key (403 otherwise). Returns whether one is stored.
function checkWriteKey($in, $key) {
    $kp = keyPath($in);
    if (!file_exists($kp)) return false;                 // a blob from before write keys, or none yet
    $h = @file_get_contents($kp);
    if ($key === null || !is_string($h) || !hash_equals($h, hash('sha256', $key))) err('Forbidden', 403);
    return true;
}
// Store the key's hash for a blob that has none. Only one request can create the file ('x'),
// so if another got there first this one must match what it stored.
function claimWriteKey($in, $key) {
    $fh = @fopen(keyPath($in), 'x');
    if (!$fh) { checkWriteKey($in, $key); return; }
    $h = hash('sha256', $key);
    $ok = fwrite($fh, $h) === strlen($h);
    fclose($fh);
    if (!$ok) { @unlink(keyPath($in)); err('Could not save', 500); }
}

// ── Expiry sweep: at most once a day, never fails the request ────────────────
function sweepExpired() {
    $fh = @fopen(DATA_DIR . '.last-sweep', 'c+');
    if (!$fh) return;
    if (@flock($fh, LOCK_EX | LOCK_NB)) {
        clearstatcache(true, DATA_DIR . '.last-sweep');
        $m = @filemtime(DATA_DIR . '.last-sweep');
        if (!$m || @filesize(DATA_DIR . '.last-sweep') === 0 || time() - $m > 86400) {
            @fwrite($fh, '1'); @fflush($fh);   // non-empty from now on, so only the mtime says when it ran
            @touch(DATA_DIR . '.last-sweep');
            $cut = time() - BLOB_TTL_DAYS * 86400;
            foreach ((array)@glob(BLOB_DIR . '*.{blob,revoked}', GLOB_BRACE) as $f) {
                if (is_file($f) && @filemtime($f) < $cut) @unlink($f);
            }
            // A key goes with its blob: removed once the blob is gone and the key is past the TTL too
            // (a key is never newer than its blob's last put, so a live blob always keeps its key)
            foreach ((array)@glob(BLOB_DIR . '*.key') as $f) {
                if (is_file($f) && @filemtime($f) < $cut && !file_exists(substr($f, 0, -4) . '.blob')) @unlink($f);
            }
        }
        @flock($fh, LOCK_UN);
    }
    @fclose($fh);
}
if (in_array($action, ['get', 'put', 'delete'], true)) sweepExpired();

switch ($action) {

    // ── Fetch a sealed blob ───────────────────────────────────────────────
    case 'get':
        rateLimit('get', 60, 60);
        $path = blobPath($in);
        if (!file_exists($path)) err('Not found', 404);
        // Shared lock, so a read never sees a put that is half written
        $fh = @fopen($path, 'rb');
        if (!$fh) err('Not found', 404);
        flock($fh, LOCK_SH);
        $stored = stream_get_contents($fh);
        flock($fh, LOCK_UN);
        fclose($fh);
        if ($stored === false || $stored === '') err('Not found', 404);
        clearstatcache(true, $path);
        respond(['ok' => true, 'blob' => $stored, 'updatedAt' => date('c', filemtime($path))]);

    // ── Store (create or replace) a sealed blob ───────────────────────────
    case 'put':
        rateLimit('put', 60, 60);
        $path = blobPath($in);
        $blob = $in['blob'] ?? null;
        if (!is_string($blob) || $blob === '') err('Invalid payload');
        if (strlen($blob) > MAX_BLOB_BYTES) err('Data too large (max 3 MB)', 413);
        // Must look like the app's sealed format: {"v":2,"iv":"…","ct":"…"}
        $sealed = json_decode($blob, true);
        if (!is_array($sealed) || ($sealed['v'] ?? null) !== 2 || !is_string($sealed['iv'] ?? null) || !is_string($sealed['ct'] ?? null)) {
            err('Invalid payload');
        }
        if (isParentId($in) && file_exists(revokedPath($in))) err('Revoked', 410);
        $key   = writeKey();
        $keyed = checkWriteKey($in, $key);                       // 403 when the stored key does not match
        $isNew = !file_exists($path);
        if (!$keyed && $key === null && $isNew) err('Write key required', 403);   // new blobs always get one
        if ($isNew) {                                             // new blobs are rarer
            rateLimit('create', 10, 300);
            rateLimit('create', 500, 3600, true);             // and capped for the whole server
        }
        if (!$keyed && $key !== null) claimWriteKey($in, $key);   // first keyed put: the key is stored now
        if (file_put_contents($path, $blob, LOCK_EX) !== strlen($blob)) err('Could not save', 500);
        respond(['ok' => true, 'updatedAt' => date('c')]);

    // ── Delete a blob (revoked parent link, disconnected sync) ────────────
    case 'delete':
        rateLimit('delete', 20, 60);
        $path = blobPath($in);
        checkWriteKey($in, writeKey());                          // a keyed blob needs its key to be removed
        // A revoked parent link (32-hex random token) stays dead: an empty marker
        // stops a stale device from re-creating it with a later put
        if (isParentId($in)) @touch(revokedPath($in));
        if (file_exists($path)) @unlink($path);
        @unlink(keyPath($in));
        respond(['ok' => true]);

    default:
        err('Unknown action');
}
