// Deploy workflow hygiene (B16): third-party actions are pinned to a full commit SHA (tag in a comment)
// and the SFTP step checks the server against the pinned host keys.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const wfDir = path.join(__dirname, '..', '.github', 'workflows');
const workflows = fs.readdirSync(wfDir).filter(f => /\.ya?ml$/.test(f));

test('every action in every workflow is pinned to a 40-character commit SHA with its tag in a comment', () => {
  expect(workflows.length).toBeGreaterThan(0);
  let seen = 0;
  for (const f of workflows) {
    const uses = fs.readFileSync(path.join(wfDir, f), 'utf8').split(/\r?\n/).filter(l => /^\s*-?\s*uses:/.test(l));
    for (const l of uses) {
      if (/uses:\s*\.\//.test(l)) continue;   // a local action in this repo needs no pin
      seen++;
      expect(l, f).toMatch(/uses:\s*[\w.-]+\/[\w./-]+@[0-9a-f]{40}\s+#\s*v\d+(\.\d+)*\s*$/);
    }
  }
  expect(seen).toBeGreaterThan(0);
});

test('the deploy step checks the server against the pinned .github/known_hosts', () => {
  const yml = fs.readFileSync(path.join(wfDir, 'deploy.yml'), 'utf8');
  expect(yml).toContain('UserKnownHostsFile=.github/known_hosts');
  expect(yml).toContain('StrictHostKeyChecking=yes');
  expect(fs.readFileSync(path.join(__dirname, '..', '.github', 'known_hosts'), 'utf8').trim().length).toBeGreaterThan(0);
});

test('the deploy stamps the version into the rtr-version meta and checks the CSP script hash (B21)', () => {
  const yml = fs.readFileSync(path.join(wfDir, 'deploy.yml'), 'utf8');
  expect(yml).toContain('<meta name=\\"rtr-version\\" content=');
  expect(yml).not.toMatch(/APP_VERSION/);   // stamping the script would break its hash
  expect(yml).toContain('node tools/csp-hash.js readytoroll.html --check');
});
