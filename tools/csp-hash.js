#!/usr/bin/env node
// Keep the CSP's script hashes in step with the page's inline <script> (B21).
// script-src carries a 'sha256-…' hash per inline script instead of 'unsafe-inline', so any edit to the
// inline script needs the hash recomputed, or the browser refuses to run the app.
//
//   node tools/csp-hash.js [file] [--check] [--dry-run]
//
//   file       the page to update (default: readytoroll.html next to this folder)
//   --check    change nothing; exit 1 if the CSP does not hold exactly the current hashes
//   --dry-run  print the script-src it would write, change nothing
//
// The hash is over the script text as the browser sees it: the HTML parser turns CRLF and lone CR into LF
// before the script runs, so the text is normalised the same way. Exit codes: 0 ok, 1 stale (--check),
// 2 bad input (no file, no CSP meta, no script-src).
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const CSP_RE = /(<meta http-equiv="Content-Security-Policy" content=")([^"]*)(")/;

function inlineScripts(html) {
  const out = [];
  const re = /<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html))) if (!/\ssrc\s*=/i.test(m[1] || '')) out.push(m[2]);
  return out;
}

function hashOf(text) {
  const norm = text.replace(/\r\n?/g, '\n');
  return `'sha256-${crypto.createHash('sha256').update(norm, 'utf8').digest('base64')}'`;
}

/** The script-src the page should carry: its current sources minus 'unsafe-inline' and old hashes, plus one hash per inline script. */
function expectedScriptSrc(html) {
  const csp = html.match(CSP_RE);
  if (!csp) throw new Error('no Content-Security-Policy <meta>');
  const dir = csp[2].split(';').map(d => d.trim()).find(d => /^script-src\s/.test(d));
  if (!dir) throw new Error('the CSP has no script-src');
  const keep = dir.split(/\s+/).slice(1).filter(s => s !== "'unsafe-inline'" && !/^'sha(256|384|512)-/.test(s));
  const hashes = [...new Set(inlineScripts(html).map(hashOf))];
  const i = keep.indexOf("'self'");
  keep.splice(i < 0 ? 0 : i + 1, 0, ...hashes);
  return { current: dir, expected: ['script-src', ...keep].join(' ') };
}

/** The page with its script-src rewritten to the current hashes. Throws on a page without a CSP or script-src. */
function rehash(html) {
  const { current, expected } = expectedScriptSrc(html);
  return html.replace(CSP_RE, (_, a, content, z) => a + content.replace(current, expected) + z);
}

module.exports = { inlineScripts, hashOf, expectedScriptSrc, rehash };

if (require.main === module) {
  const args = process.argv.slice(2);
  const check = args.includes('--check'), dry = args.includes('--dry-run');
  const file = path.resolve(args.find(a => !a.startsWith('--')) || path.join(__dirname, '..', 'readytoroll.html'));
  let html;
  try { html = fs.readFileSync(file, 'utf8'); } catch (e) { console.error(`csp-hash: cannot read ${file}`); process.exit(2); }
  let res;
  try { res = expectedScriptSrc(html); } catch (e) { console.error(`csp-hash: ${e.message} in ${file}`); process.exit(2); }
  const stale = res.current !== res.expected;
  if (check) {
    if (stale) { console.error(`csp-hash: ${path.basename(file)} is stale\n  has:  ${res.current}\n  want: ${res.expected}\nRun: node tools/csp-hash.js`); process.exit(1); }
    console.log(`csp-hash: ${path.basename(file)} ok`);
  } else if (dry) {
    console.log(stale ? `would write: ${res.expected}` : 'up to date, nothing to write');
  } else if (stale) {
    fs.writeFileSync(file, rehash(html));
    console.log(`csp-hash: wrote ${res.expected}`);
  } else {
    console.log('csp-hash: up to date');
  }
}
