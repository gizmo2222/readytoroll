// Real rtr-sync.php under `php -S`: CORS, blob put/get/delete, write keys, validation, size cap, rate limits, 12-month expiry sweep.
const { test, expect, appRoot } = require('./helpers');
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { spawn, spawnSync } = require('child_process');

test.describe.configure({ mode: 'serial' });

const hasPhp = !spawnSync('php', ['-v']).error;
const PORT_BASE = Number(process.env.RTR_TEST_PORT || 4317) + 100;
const ID1 = 'a'.repeat(32);
const ID2 = 'b1'.repeat(32);
const sealed = (ct = 'AAAA') => JSON.stringify({ v: 2, iv: 'iviviv', ct });
// Write keys (X-Write-Key): every call sends KEY1 unless it passes { key } (null sends none)
const KEY1 = 'c3'.repeat(32);
const KEY2 = 'd4'.repeat(32);
const sha256 = s => crypto.createHash('sha256').update(s).digest('hex');

let tmp, sysTmp, rlDir, dataDir, blobDir, proc, base, port;

async function call(body, { origin, raw, method = 'POST', key = KEY1 } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (origin) headers.Origin = origin;
  if (key !== null) headers['X-Write-Key'] = key;
  const r = await fetch(base + '/rtr-sync.php', {
    method, headers, body: method === 'GET' ? undefined : (raw !== undefined ? raw : JSON.stringify(body)),
  });
  const text = await r.text();
  let json = null;
  try { json = JSON.parse(text); } catch (e) { /* not JSON */ }
  return { status: r.status, json, text, headers: r.headers };
}
const put = (id, blob, extra) => call({ action: 'put', id, blob }, extra);
const resetRl = () => { if (fs.existsSync(rlDir)) for (const f of fs.readdirSync(rlDir)) fs.rmSync(path.join(rlDir, f), { force: true }); };
const allFiles = () => (fs.existsSync(blobDir) ? fs.readdirSync(blobDir) : []);
const blobFiles = () => allFiles().filter(f => !f.endsWith('.key'));   // blobs and revoked markers
const keyFile = id => path.join(blobDir, id + '.key');

test.beforeAll(async ({}, testInfo) => {
  test.skip(!hasPhp, 'php is not on PATH');
  port = PORT_BASE + testInfo.parallelIndex;
  base = `http://127.0.0.1:${port}`;
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'rtr-sync-'));
  sysTmp = path.join(tmp, 'systmp');             // PHP's sys_get_temp_dir(): rate-limit files must not land here
  fs.mkdirSync(sysTmp);
  const docroot = path.join(tmp, 'www');
  fs.mkdirSync(docroot);
  fs.copyFileSync(path.join(appRoot, 'rtr-sync.php'), path.join(docroot, 'rtr-sync.php'));
  dataDir = path.join(docroot, 'rtr-sync-data');
  blobDir = path.join(dataDir, 'v2');
  rlDir = path.join(dataDir, 'rl');              // rate-limit counters (created by the first request)
  fs.mkdirSync(dataDir);                         // v2/ is left out so the first request creates it
  proc = spawn('php', ['-S', `127.0.0.1:${port}`, '-t', docroot], {
    stdio: 'ignore', env: { ...process.env, TMP: sysTmp, TEMP: sysTmp, TMPDIR: sysTmp },
  });
  let up = false;
  for (let i = 0; i < 100 && !up; i++) {
    try { await fetch(base + '/rtr-sync.php', { method: 'OPTIONS' }); up = true; }
    catch (e) { await new Promise(r => setTimeout(r, 100)); }
  }
  expect(up, 'php server did not start').toBe(true);
});

test.afterAll(() => {
  if (proc) proc.kill();
  if (tmp) fs.rmSync(tmp, { recursive: true, force: true });
});

// Revoked-parent markers from an earlier test's clean-up delete must not leak into the next test
const clearRevoked = () => { for (const f of blobFiles()) if (f.endsWith('.revoked')) fs.rmSync(path.join(blobDir, f), { force: true }); };
test.beforeEach(() => { if (rlDir) resetRl(); if (blobDir) clearRevoked(); });

test('CORS: same-host and allowed origins pass, foreign origin gets 403, no Origin is fine', async () => {
  for (const origin of [base, 'https://metacrystal.com', 'https://www.metacrystal.com']) {
    const r = await call({ action: 'get', id: ID1 }, { origin });
    expect(r.status, origin).toBe(404);
    expect(r.headers.get('access-control-allow-origin')).toBe(origin);
    expect(r.headers.get('vary')).toBe('Origin');
  }
  const noOrigin = await call({ action: 'get', id: ID1 });
  expect(noOrigin.status).toBe(404);
  expect(noOrigin.headers.get('access-control-allow-origin')).toBeNull();
  for (const origin of ['https://evil.example', 'http://metacrystal.com', 'https://metacrystal.com.evil.example', 'http://127.0.0.1:1']) {
    const r = await call({ action: 'get', id: ID1 }, { origin });
    expect(r.status, origin).toBe(403);
    expect(r.json).toEqual({ ok: false, error: 'Forbidden' });
    expect(r.headers.get('access-control-allow-origin')).toBeNull();
  }
});

test('OPTIONS preflight returns 204 with method and header allowances; foreign preflight is refused', async () => {
  const r = await call(null, { method: 'OPTIONS', origin: 'https://metacrystal.com', raw: '' });
  expect(r.status).toBe(204);
  expect(r.text).toBe('');
  expect(r.headers.get('access-control-allow-origin')).toBe('https://metacrystal.com');
  expect(r.headers.get('access-control-allow-methods')).toBe('POST, OPTIONS');
  expect(r.headers.get('access-control-allow-headers')).toBe('Content-Type, X-Write-Key');
  const bad = await call(null, { method: 'OPTIONS', origin: 'https://evil.example', raw: '' });
  expect(bad.status).toBe(403);
});

test('put/get/delete round trip; first request creates the data folder with a deny .htaccess', async () => {
  const blob = sealed('round-trip');
  const p = await put(ID1, blob);
  expect(p.status).toBe(200);
  expect(p.json.ok).toBe(true);
  expect(p.json.updatedAt).toMatch(/^\d{4}-\d\d-\d\dT/);
  expect(fs.readFileSync(path.join(dataDir, '.htaccess'), 'utf8')).toContain('Deny from all');

  const g = await call({ action: 'get', id: ID1 });
  expect(g.status).toBe(200);
  expect(g.json.blob).toBe(blob);
  expect(g.json.updatedAt).toMatch(/^\d{4}-\d\d-\d\dT/);
  expect(g.headers.get('cache-control')).toBe('no-store');
  expect(g.headers.get('content-type')).toContain('application/json');

  const replaced = await put(ID1, sealed('second'));
  expect(replaced.json.ok).toBe(true);
  expect((await call({ action: 'get', id: ID1 })).json.blob).toBe(sealed('second'));

  const d = await call({ action: 'delete', id: ID1 });
  expect(d.json).toEqual({ ok: true });
  expect((await call({ action: 'get', id: ID1 })).status).toBe(404);
  expect((await call({ action: 'delete', id: ID1 })).json).toEqual({ ok: true });   // idempotent
});

test('a deleted parent id (32 hex) stays revoked; a deleted sync id (64 hex) can be stored again', async () => {
  expect((await put(ID1, sealed('parent'))).json.ok).toBe(true);
  expect((await call({ action: 'delete', id: ID1 })).json).toEqual({ ok: true });
  expect(fs.readFileSync(path.join(blobDir, ID1 + '.revoked'), 'utf8')).toBe('');   // an empty marker, no data
  const again = await put(ID1, sealed('stale device'));
  expect([again.status, again.json]).toEqual([410, { ok: false, error: 'Revoked' }]);
  expect((await call({ action: 'get', id: ID1 })).status).toBe(404);
  expect(blobFiles()).not.toContain(ID1 + '.blob');
  // a sync blob comes back when a device reconnects with the same code
  expect((await put(ID2, sealed('sync'))).json.ok).toBe(true);
  await call({ action: 'delete', id: ID2 });
  expect(blobFiles()).not.toContain(ID2 + '.revoked');
  expect((await put(ID2, sealed('sync again'))).json.ok).toBe(true);
  await call({ action: 'delete', id: ID2 });
});

// ── write keys (B20) ──
test('write keys: a new blob needs one, its hash is stored, and from then on put and delete need the same key', async () => {
  const none = await put(ID1, sealed('no key'), { key: null });
  expect([none.status, none.json]).toEqual([403, { ok: false, error: 'Write key required' }]);
  expect(allFiles()).toEqual([]);
  for (const bad of ['C3'.repeat(32), 'c3'.repeat(31), 'c3'.repeat(33), 'zz'.repeat(32), KEY1 + ' x']) {
    const r = await put(ID1, sealed(), { key: bad });
    expect([r.status, r.json.error], bad).toEqual([400, 'Invalid write key']);
  }
  expect(allFiles()).toEqual([]);

  expect((await put(ID1, sealed('mine'))).json.ok).toBe(true);
  expect(fs.readFileSync(keyFile(ID1), 'utf8')).toBe(sha256(KEY1));
  for (const key of [KEY2, null]) {
    const r = await put(ID1, sealed('theirs'), { key });
    expect([r.status, r.json], String(key)).toEqual([403, { ok: false, error: 'Forbidden' }]);
    const d = await call({ action: 'delete', id: ID1 }, { key });
    expect([d.status, d.json], String(key)).toEqual([403, { ok: false, error: 'Forbidden' }]);
  }
  expect(blobFiles()).toEqual([ID1 + '.blob']);                    // no revoked marker from a refused delete
  expect((await call({ action: 'get', id: ID1 }, { key: null })).json.blob).toBe(sealed('mine'));   // get needs no key
  expect((await put(ID1, sealed('mine again'))).json.ok).toBe(true);
  expect((await call({ action: 'delete', id: ID1 })).json).toEqual({ ok: true });
  expect(allFiles()).toEqual([ID1 + '.revoked']);                   // blob and key gone
});

test('write keys: a blob from before write keys takes a keyless put, and its first keyed put claims it', async () => {
  fs.mkdirSync(blobDir, { recursive: true });
  fs.writeFileSync(path.join(blobDir, ID2 + '.blob'), sealed('old'));
  expect((await put(ID2, sealed('old client'), { key: null })).json.ok).toBe(true);   // an old cached app still syncs
  expect(fs.existsSync(keyFile(ID2))).toBe(false);
  expect((await put(ID2, sealed('new client'), { key: KEY2 })).json.ok).toBe(true);
  expect(fs.readFileSync(keyFile(ID2), 'utf8')).toBe(sha256(KEY2));
  expect((await put(ID2, sealed('old client'), { key: null })).status).toBe(403);
  expect((await put(ID2, sealed('other key'), { key: KEY1 })).status).toBe(403);
  expect((await call({ action: 'get', id: ID2 })).json.blob).toBe(sealed('new client'));
  // a keyless old blob can still be deleted without a key (as before), which takes it off the server
  fs.writeFileSync(path.join(blobDir, ID1 + '.blob'), sealed('old parent'));
  expect((await call({ action: 'delete', id: ID1 }, { key: null })).json).toEqual({ ok: true });
  expect(fs.existsSync(path.join(blobDir, ID1 + '.blob'))).toBe(false);
  expect((await call({ action: 'delete', id: ID2 }, { key: KEY2 })).json).toEqual({ ok: true });
  expect(allFiles()).toEqual([ID1 + '.revoked']);
});

test('write keys: a deleted sync id can be created again with a new key; a revoked parent id stays 410 for any key', async () => {
  expect((await put(ID2, sealed('a'))).json.ok).toBe(true);
  expect((await call({ action: 'delete', id: ID2 })).json.ok).toBe(true);
  expect((await put(ID2, sealed('b'), { key: KEY2 })).json.ok).toBe(true);
  expect(fs.readFileSync(keyFile(ID2), 'utf8')).toBe(sha256(KEY2));
  await call({ action: 'delete', id: ID2 }, { key: KEY2 });
  expect((await put(ID1, sealed('p'))).json.ok).toBe(true);
  await call({ action: 'delete', id: ID1 });
  for (const key of [KEY1, KEY2, null]) expect((await put(ID1, sealed('stale'), { key })).status, String(key)).toBe(410);
  expect(allFiles()).toEqual([ID1 + '.revoked']);
});

test('write keys: a refused put does not count as a create or store a key', async () => {
  for (let i = 0; i < 12; i++) expect((await put('e'.repeat(32), sealed(), { key: null })).status).toBe(403);
  expect((await put('f'.repeat(32), sealed())).status).toBe(200);      // the create limit was not used up
  expect(fs.existsSync(keyFile('e'.repeat(32)))).toBe(false);
  await call({ action: 'delete', id: 'f'.repeat(32) });
});

test('get of a missing blob is 404; 64-char ids work and action is case-insensitive', async () => {
  const miss = await call({ action: 'get', id: ID2 });
  expect(miss.status).toBe(404);
  expect(miss.json).toEqual({ ok: false, error: 'Not found' });
  expect((await call({ action: '  PUT ', id: ID2, blob: sealed() })).json.ok).toBe(true);
  expect((await call({ action: 'Get', id: ID2 })).json.ok).toBe(true);
  await call({ action: 'delete', id: ID2 });
});

test('invalid ids are rejected on get, put and delete', async () => {
  const bad = ['', 'abc', 'a'.repeat(31), 'a'.repeat(33), 'a'.repeat(63), 'a'.repeat(65), 'A'.repeat(32), 'g'.repeat(32),
    ' ' + 'a'.repeat(31), 'a'.repeat(32) + ' ', 123, null];
  for (const id of bad) {
    for (const action of ['get', 'put', 'delete']) {
      const r = await call({ action, id, blob: sealed() });
      expect([r.status, r.json && r.json.error], `${action} ${JSON.stringify(id)}`).toEqual([400, 'Invalid id']);
    }
  }
  const noId = await call({ action: 'get' });
  expect(noId.status).toBe(400);
  expect(blobFiles()).toEqual([]);
});

// BUG: a non-string id (object/array) triggers PHP "Array to string conversion"; with display_errors on, the warning
// (including the server file path) is printed before the JSON, so the client gets a non-JSON body.
test('non-string ids get a clean JSON 400 without PHP warnings in the body', async () => {
  const r = await call({ action: 'get', id: {} });
  expect(r.status).toBe(400);
  expect(r.json).toEqual({ ok: false, error: 'Invalid id' });
});

// BUG: the id regex ends in `$` without the D modifier, so a valid id plus a trailing newline passes validation
// and addresses a different (newline-named) file instead of being rejected.
test('an id with a trailing newline is rejected', async () => {
  const r = await call({ action: 'get', id: ID1 + '\n' });
  expect([r.status, r.json.error]).toEqual([400, 'Invalid id']);
});

test('path traversal in ids cannot reach other files', async () => {
  const secret = path.join(path.dirname(dataDir), 'secret.blob');
  fs.writeFileSync(secret, sealed('secret'));
  const ids = ['../../secret', '../' + 'a'.repeat(29), 'a'.repeat(32) + '/../../../secret', '..%2f' + 'a'.repeat(28),
    'a'.repeat(30) + '..', '..\\' + 'a'.repeat(30), 'a'.repeat(32) + '\u0000', 'a'.repeat(32) + '.blob/../x'];
  for (const id of ids) {
    for (const action of ['get', 'put', 'delete']) {
      const r = await call({ action, id, blob: sealed('evil') });
      expect(r.status, `${action} ${JSON.stringify(id)}`).toBe(400);
    }
  }
  expect(fs.readFileSync(secret, 'utf8')).toBe(sealed('secret'));
  expect(blobFiles()).toEqual([]);
  expect(fs.existsSync(secret)).toBe(true);
});

test('invalid blob shapes are rejected and nothing is stored', async () => {
  const cases = [
    [undefined, 'missing'], ['', 'empty'], [123, 'number'], [{ v: 2, iv: 'x', ct: 'y' }, 'object not string'],
    [['x'], 'array'], ['not json', 'not json'], ['"str"', 'json string'], ['[]', 'json array'], ['null', 'json null'],
    [JSON.stringify({ iv: 'x', ct: 'y' }), 'no v'], [JSON.stringify({ v: 1, iv: 'x', ct: 'y' }), 'v1'],
    [JSON.stringify({ v: '2', iv: 'x', ct: 'y' }), 'v as string'], [JSON.stringify({ v: 2, ct: 'y' }), 'no iv'],
    [JSON.stringify({ v: 2, iv: 'x' }), 'no ct'], [JSON.stringify({ v: 2, iv: 5, ct: 'y' }), 'iv number'],
    [JSON.stringify({ v: 2, iv: 'x', ct: ['y'] }), 'ct array'], [JSON.stringify({ v: 2, iv: null, ct: null }), 'nulls'],
  ];
  for (const [blob, label] of cases) {
    const r = await put(ID1, blob);
    expect([r.status, r.json && r.json.error], label).toEqual([400, 'Invalid payload']);
  }
  expect(blobFiles()).toEqual([]);
});

test('3 MB cap: exactly 3 MB is accepted, one byte more and oversized bodies get 413', async () => {
  const MAX = 3 * 1024 * 1024;
  const fill = n => sealed('x'.repeat(n - sealed('').length));
  const ok = fill(MAX);
  expect(ok.length).toBe(MAX);
  const r1 = await put(ID1, ok);
  expect(r1.status).toBe(200);
  expect(fs.statSync(path.join(blobDir, ID1 + '.blob')).size).toBe(MAX);

  const over = fill(MAX + 1);
  const r2 = await put(ID2, over);
  expect([r2.status, r2.json.error]).toEqual([413, 'Data too large (max 3 MB)']);
  expect(blobFiles()).toEqual([ID1 + '.blob']);   // the oversized put stored nothing

  const huge = await call(null, { raw: JSON.stringify({ action: 'put', id: ID2, blob: sealed('y'.repeat(MAX + 20000)) }) });
  expect([huge.status, huge.json.error]).toEqual([413, 'Data too large']);
  expect(blobFiles()).toEqual([ID1 + '.blob']);
  await call({ action: 'delete', id: ID1 });
});

test('wrong method, malformed JSON and unknown actions are rejected cleanly', async () => {
  const get = await call(null, { method: 'GET' });
  expect([get.status, get.json.error]).toEqual([400, 'Invalid request']);
  for (const raw of ['', '{', 'not json', '0', '"get"', '5', 'null', '[1,2]x', '{"action":"get"']) {
    const r = await call(null, { raw });
    expect([r.status, r.json && r.json.error], JSON.stringify(raw)).toEqual([400, 'Invalid request']);
  }
  for (const action of ['', 'list', 'purge', 'legacy', 'legacy_pull', 'legacy_delete', 'get2', 5, null]) {
    const r = await call({ action, id: ID1 });
    expect([r.status, r.json.error], String(action)).toEqual([400, 'Unknown action']);
  }
  expect((await call({ id: ID1 })).json.error).toBe('Unknown action');
});

test('rate limit: 61st get in a window is 429, counters are per action, an old window resets', async () => {
  for (let i = 0; i < 60; i++) {
    const r = await call({ action: 'get', id: ID2 });
    if (r.status !== 404) throw new Error(`request ${i + 1} gave ${r.status}`);
  }
  const limited = await call({ action: 'get', id: ID2 });
  expect(limited.status).toBe(429);
  expect(limited.json.ok).toBe(false);
  expect((await call({ action: 'delete', id: ID2 })).json.ok).toBe(true);     // separate counter
  expect((await call({ action: 'get', id: ID2 })).status).toBe(429);          // still blocked

  // age the window by rewriting its start time: the next call starts a fresh window
  const ip = crypto.createHash('md5').update('127.0.0.1').digest('hex');
  const file = path.join(rlDir, `${ip}_get`);
  expect(fs.existsSync(file)).toBe(true);
  fs.writeFileSync(file, JSON.stringify({ count: 500, start: Math.floor(Date.now() / 1000) - 120 }));
  expect((await call({ action: 'get', id: ID2 })).status).toBe(404);
});

test('rate limit: only new blobs count toward the 10-per-5-minutes create limit', async () => {
  const mk = i => i.toString(16).padStart(32, '0');
  for (let i = 1; i <= 10; i++) expect((await put(mk(i), sealed())).status, `create ${i}`).toBe(200);
  const eleventh = await put(mk(11), sealed());
  expect(eleventh.status).toBe(429);
  expect(blobFiles()).not.toContain(mk(11) + '.blob');
  for (let i = 0; i < 5; i++) expect((await put(mk(1), sealed('upd' + i))).status).toBe(200);   // replacing is not a create
  expect((await call({ action: 'get', id: mk(1) })).json.blob).toBe(sealed('upd4'));
  for (let i = 1; i <= 10; i++) await call({ action: 'delete', id: mk(i) });
});

test('rate limit: a corrupt or future-dated counter file starts a fresh window instead of failing open or locking out', async () => {
  resetRl();
  const ip = crypto.createHash('md5').update('127.0.0.1').digest('hex');
  const file = path.join(rlDir, `${ip}_get`);
  fs.writeFileSync(file, JSON.stringify({ count: 1e6, start: Math.floor(Date.now() / 1000) + 86400 }));
  expect((await call({ action: 'get', id: ID2 })).status).toBe(404);
  expect(JSON.parse(fs.readFileSync(file, 'utf8')).count).toBe(1);
  fs.writeFileSync(file, '{"count":"9999","start":"x"}');
  expect((await call({ action: 'get', id: ID2 })).status).toBe(404);
  expect(JSON.parse(fs.readFileSync(file, 'utf8')).count).toBe(1);
  resetRl();
});

test('rate-limit counters live in the private rtr-sync-data/rl folder, never the shared temp dir', async () => {
  resetRl();
  await call({ action: 'get', id: ID2 });
  const ip = crypto.createHash('md5').update('127.0.0.1').digest('hex');
  expect(fs.readdirSync(rlDir)).toEqual([`${ip}_get`]);
  expect(JSON.parse(fs.readFileSync(path.join(rlDir, `${ip}_get`), 'utf8')).count).toBe(1);
  expect(fs.readdirSync(sysTmp).filter(f => f.includes('rtr_rl'))).toEqual([]);
  resetRl();
});

test('rate limit: a symlinked counter file is replaced, never followed, and its target is left alone', async () => {
  resetRl();
  const ip = crypto.createHash('md5').update('127.0.0.1').digest('hex');
  const file = path.join(rlDir, `${ip}_get`);
  const target = path.join(tmp, 'victim.txt');
  fs.writeFileSync(target, 'keep me');
  try { fs.symlinkSync(target, file, 'file'); } catch (e) { test.skip(true, 'cannot create symlinks here: ' + e.code); }
  expect((await call({ action: 'get', id: ID2 })).status).toBe(404);
  expect(fs.readFileSync(target, 'utf8')).toBe('keep me');
  expect(fs.lstatSync(file).isSymbolicLink()).toBe(false);
  expect(JSON.parse(fs.readFileSync(file, 'utf8')).count).toBe(1);
  resetRl();
});

test('rate limit: new blobs also have a server-wide hourly cap', async () => {
  resetRl();
  const now = Math.floor(Date.now() / 1000);
  fs.writeFileSync(path.join(rlDir, 'all_create'), JSON.stringify({ count: 500, start: now }));
  expect((await put('e'.repeat(32), sealed())).status).toBe(429);
  expect(blobFiles()).not.toContain('e'.repeat(32) + '.blob');
  resetRl();
});

test('an old 2.2-only .htaccess is replaced with one that also denies on Apache 2.4', async () => {
  const ht = path.join(dataDir, '.htaccess');
  fs.writeFileSync(ht, 'Options -Indexes' + String.fromCharCode(10) + 'Deny from all' + String.fromCharCode(10));
  await call({ action: 'get', id: ID2 });
  const text = fs.readFileSync(ht, 'utf8');
  expect(text).toContain('Require all denied');
  expect(text).toContain('Deny from all');
  expect(text).toContain('Options -Indexes');
  resetRl();
});

test('stored files hold exactly the blob and nothing else (no id, code, headers or metadata)', async () => {
  const blob = sealed('only-this');
  expect((await put(ID2, blob)).json.ok).toBe(true);
  expect(allFiles().sort()).toEqual([ID2 + '.blob', ID2 + '.key']);
  expect(fs.readFileSync(path.join(blobDir, ID2 + '.blob'), 'utf8')).toBe(blob);
  expect(fs.readFileSync(keyFile(ID2), 'utf8')).toBe(sha256(KEY1));   // the key's hash, never the key
  expect(fs.readdirSync(dataDir).filter(f => f !== 'secret.blob' && !f.endsWith('.json') && !f.endsWith('.parent')).sort())
    .toEqual(['.htaccess', '.last-sweep', 'rl', 'v2']);
  await call({ action: 'delete', id: ID2 });
});

test('the legacy v1 actions are gone: legacy_pull and legacy_delete are unknown actions', async () => {
  fs.writeFileSync(path.join(dataDir, 'ABCD2345.json'), JSON.stringify({ sessions: [{ id: 's1' }] }));
  for (const action of ['legacy_pull', 'legacy_delete']) {
    const r = await call({ action, code: 'ABCD2345' });
    expect([r.status, r.json.error], action).toEqual([400, 'Unknown action']);
  }
  expect(fs.existsSync(path.join(dataDir, 'ABCD2345.json'))).toBe(true);   // never touched
  fs.rmSync(path.join(dataDir, 'ABCD2345.json'));
});

// ── expiry sweep ──
const DAY = 86400 * 1000;
const stamp = () => path.join(dataDir, '.last-sweep');
const ageFile = (f, days) => { const t = new Date(Date.now() - days * DAY); fs.utimesSync(f, t, t); };
const mkBlob = (name, days) => { const f = path.join(blobDir, name); fs.writeFileSync(f, sealed()); ageFile(f, days); return f; };

test('a sweep removes blobs and revoked markers older than 12 months, keeps fresh ones, and get does not refresh', async () => {
  resetRl();
  const old = mkBlob('1'.repeat(32) + '.blob', 400);
  const fresh = mkBlob('2'.repeat(32) + '.blob', 30);
  const staleRev = mkBlob('3'.repeat(32) + '.revoked', 400);
  const freshRev = mkBlob('4'.repeat(32) + '.revoked', 10);
  fs.rmSync(stamp(), { force: true });
  expect((await call({ action: 'get', id: ID1 })).status).toBe(404);
  expect(fs.existsSync(old)).toBe(false);
  expect(fs.existsSync(staleRev)).toBe(false);
  expect(fs.existsSync(fresh)).toBe(true);
  expect(fs.existsSync(freshRev)).toBe(true);
  expect(Date.now() - fs.statSync(stamp()).mtimeMs).toBeLessThan(60000);
  // get leaves mtime alone; put refreshes it
  const before = fs.statSync(fresh).mtimeMs;
  expect((await call({ action: 'get', id: '2'.repeat(32) })).json.ok).toBe(true);
  expect(fs.statSync(fresh).mtimeMs).toBe(before);
  fs.rmSync(fresh); fs.rmSync(freshRev);
});

test('an old blob refreshed by a put survives the sweep', async () => {
  resetRl();
  const id = '5'.repeat(32);
  const f = mkBlob(id + '.blob', 400);
  const now = new Date(); fs.utimesSync(stamp(), now, now);   // no sweep on the put itself
  expect((await put(id, sealed('new'))).json.ok).toBe(true);
  ageFile(stamp(), 2);
  await call({ action: 'get', id: ID1 });
  expect(fs.existsSync(f)).toBe(true);
  await call({ action: 'delete', id });
});

test('a sweep removes the key of an expired blob and an orphan old key, and keeps the key of a live blob however old', async () => {
  resetRl();
  const dead = '7'.repeat(32), live = '8'.repeat(32), orphan = '9'.repeat(32), young = 'a1'.repeat(16);
  mkBlob(dead + '.blob', 400); mkBlob(dead + '.key', 400);
  mkBlob(live + '.blob', 10);  mkBlob(live + '.key', 400);
  mkBlob(orphan + '.key', 400);
  mkBlob(young + '.key', 5);                 // a key whose blob write failed moments ago is left for now
  fs.rmSync(stamp(), { force: true });
  await call({ action: 'get', id: ID1 });
  expect(allFiles().sort()).toEqual([live + '.blob', live + '.key', young + '.key'].sort());
  for (const f of allFiles()) fs.rmSync(path.join(blobDir, f));
});

test('a second sweep within a day does not run', async () => {
  resetRl();
  const old = mkBlob('6'.repeat(32) + '.blob', 400);
  const now = new Date(); fs.utimesSync(stamp(), now, now);
  await call({ action: 'get', id: ID1 });
  expect(fs.existsSync(old)).toBe(true);
  ageFile(stamp(), 2);                       // a day has passed: the next request sweeps
  await call({ action: 'get', id: ID1 });
  expect(fs.existsSync(old)).toBe(false);
});
