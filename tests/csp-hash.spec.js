// tools/csp-hash.js (B21): keeps the CSP script-src hash in step with the inline script. Runs on scratch copies.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const { hashOf, rehash, expectedScriptSrc } = require('../tools/csp-hash');

const TOOL = path.join(__dirname, '..', 'tools', 'csp-hash.js');
const run = (...args) => spawnSync(process.execPath, [TOOL, ...args], { encoding: 'utf8' });
const page = (script, nl = '\n') => [
  '<!DOCTYPE html><html><head>',
  `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' https://unpkg.com; style-src 'self' 'unsafe-inline'">`,
  '<script src="https://unpkg.com/x.js"></script>',
  '</head><body>',
  `<script>${script}</script>`,
  '</body></html>', ''].join(nl);

let dir;
test.beforeEach(() => { dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rtr-csp-')); });
test.afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

test('check, dry run, write, re-run: stale pages are fixed once and then left alone', () => {
  const f = path.join(dir, 'a.html');
  fs.writeFileSync(f, page('const a = 1;\nrun(a);'));
  const before = fs.readFileSync(f, 'utf8');

  expect(run(f, '--check').status).toBe(1);
  const dry = run(f, '--dry-run');
  expect(dry.status).toBe(0);
  expect(dry.stdout).toContain('would write');
  expect(fs.readFileSync(f, 'utf8')).toBe(before);

  expect(run(f).status).toBe(0);
  const after = fs.readFileSync(f, 'utf8');
  expect(after).not.toContain("script-src 'self' 'unsafe-inline'");
  expect(after).toContain(`script-src 'self' ${hashOf('const a = 1;\nrun(a);')} https://unpkg.com;`);
  expect(after).toContain("style-src 'self' 'unsafe-inline'");   // only script-src changes
  expect(run(f, '--check').status).toBe(0);

  expect(run(f).stdout).toContain('up to date');
  expect(fs.readFileSync(f, 'utf8')).toBe(after);

  // Editing the script makes the page stale again, and the old hash is replaced, not kept
  fs.writeFileSync(f, after.replace('run(a)', 'run(a + 1)'));
  expect(run(f, '--check').status).toBe(1);
  run(f);
  const again = fs.readFileSync(f, 'utf8');
  expect(again.match(/'sha256-/g)).toHaveLength(1);
  expect(run(f, '--check').status).toBe(0);
});

test('CRLF and LF copies hash the same, as the browser normalises newlines', () => {
  expect(hashOf('a\r\nb\rc')).toBe(hashOf('a\nb\nc'));
  const lf = expectedScriptSrc(page('x();\ny();')).expected;
  const crlf = expectedScriptSrc(page('x();\ny();', '\r\n')).expected;
  expect(crlf).toBe(lf);
  expect(rehash(page('x();\ny();', '\r\n'))).toContain('\r\n');   // the file keeps its own newlines
});

test('bad input exits 2: missing file, no CSP, no script-src', () => {
  expect(run(path.join(dir, 'nope.html'), '--check').status).toBe(2);
  const noCsp = path.join(dir, 'b.html');
  fs.writeFileSync(noCsp, '<html><script>x()</script></html>');
  expect(run(noCsp, '--check').status).toBe(2);
  const noScriptSrc = path.join(dir, 'c.html');
  fs.writeFileSync(noScriptSrc, `<meta http-equiv="Content-Security-Policy" content="default-src 'self'"><script>x()</script>`);
  expect(run(noScriptSrc).status).toBe(2);
  expect(fs.readFileSync(noScriptSrc, 'utf8')).not.toContain('sha256');
});

test('readytoroll.html carries the current hash (run node tools/csp-hash.js after editing its script)', () => {
  const r = run(path.join(__dirname, '..', 'readytoroll.html'), '--check');
  expect(r.stderr).toBe('');
  expect(r.status).toBe(0);
});
