// B37: parent approval of drives through the parent link. Approvals live in their own sealed blob whose id,
// write key and seal key all derive from the link key k; the link still cannot write the summary or sync blob.
const { test, expect, openApp, sess, newDevice } = require('./helpers');

const CODE = 'ABCDEFGHJKLM';

async function makeLink(page) {
  return page.evaluate(async () => {
    settings.parent = { token: toHex(randomBytes(16)), key: b64u.enc(randomBytes(32)) };
    saveSettings(); await pushSync();
    return { url: `/readytoroll.html#p=${settings.parent.token}&k=${settings.parent.key}`, token: settings.parent.token, key: settings.parent.key };
  });
}
async function parentDevice(browser, baseURL, store, url) {
  const dev = await newDevice(browser, baseURL);
  const r = await openApp(dev.page, { store });
  await dev.page.goto(url);
  await expect(dev.page.locator('#parent-content')).toContainText('Parent View');
  return { ...dev, calls: r.sync.calls };
}

test('sha256Hex matches WebCrypto across block boundaries and UTF-8', async ({ page }) => {
  await openApp(page);
  const bad = await page.evaluate(async () => {
    const out = [];
    for (const s of ['', 'abc', 'a'.repeat(55), 'a'.repeat(56), 'a'.repeat(63), 'a'.repeat(64), 'a'.repeat(200), 'drive|2026-10-01T21:00:00.000Z|60|0|0', 'héllo 🚗']) {
      const want = toHex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
      if (sha256Hex(s) !== want) out.push(s.slice(0, 20));
    }
    return out;
  });
  expect(bad).toEqual([]);
});

test('a parent approves one drive: sealed blob on a derived id, nothing else written', async ({ page, browser, baseURL }) => {
  const store = new Map();
  const a = sess({ id: 'drivea' }), b = sess({ id: 'driveb', startTime: '2026-10-02T21:00:00.000Z' });
  await openApp(page, { store, settings: { syncCode: CODE }, sessions: [a, b] });
  const link = await makeLink(page);
  const syncId = await page.evaluate(async () => (await deriveSyncKeys(settings.syncCode)).id);
  const before = new Map(store);
  const parent = await parentDevice(browser, baseURL, store, link.url);
  await expect(parent.page.locator('#parent-drives')).toContainText('2 drives waiting');
  await parent.page.locator('#parent-drives .parent-session-row[data-id="drivea"] [data-click="parentApprove"]').click();
  await expect(parent.page.locator('.parent-session-row[data-id="drivea"] .appr-badge.ok')).toBeVisible();
  await expect(parent.page.locator('#parent-drives')).toContainText('1 drive waiting');
  const puts = parent.calls.filter(c => c.body.action !== 'get');
  expect(puts.length).toBe(1);
  const apprId = puts[0].body.id;
  expect(apprId).toMatch(/^[0-9a-f]{64}$/);
  expect(apprId).not.toBe(link.token); expect(apprId).not.toBe(syncId);
  expect(puts[0].raw).not.toContain('drivea');   // sealed
  expect(puts[0].key).toMatch(/^[0-9a-f]{64}$/);
  // Summary and sync blobs are untouched; the derived write key can't write them
  expect(store.get(link.token)).toBe(before.get(link.token));
  expect(store.get(syncId)).toBe(before.get(syncId));
  const tries = await parent.page.evaluate(async ([tok, sid, k]) => {
    const { write } = await approvalKeys(k);
    const blob = JSON.stringify({ v: 2, iv: 'x', ct: 'y' });
    return [(await syncCall('put', { id: tok, blob }, write)).status, (await syncCall('put', { id: sid, blob }, write)).status,
      (await syncCall('delete', { id: tok }, write)).status];
  }, [link.token, syncId, link.key]);
  expect(tries).toEqual([403, 403, 403]);
  // The summary allow-list is unchanged
  const keys = await page.evaluate(() => [Object.keys(parentSummary()).sort(), Object.keys(parentSummary().sessions[0]).sort()]);
  expect(keys[0]).toEqual(['driverName', 'prior', 'reqs', 'sessions']);
  expect(keys[1]).not.toContain('approval');
  await parent.ctx.close();
});

test('approve all, the teen sees badges, an edit shows, re-approve, and approvals survive a revoke', async ({ page, browser, baseURL }) => {
  const store = new Map();
  const a = sess({ id: 'drivea' }), b = sess({ id: 'driveb', startTime: '2026-10-02T21:00:00.000Z' });
  await openApp(page, { store, settings: { syncCode: CODE }, sessions: [a, b] });
  const link = await makeLink(page);
  const parent = await parentDevice(browser, baseURL, store, link.url);
  parent.page.once('dialog', d => d.accept());
  await parent.page.locator('[data-click="parentApproveAll"]').click();
  await expect(parent.page.locator('#parent-drives')).toContainText('approved every drive');

  // Teen pulls: approvals copied onto the drives, badges in history and detail
  await page.evaluate(() => pullSync());
  const appr = await page.evaluate(() => sessions.map(s => s.approval && s.approval.h === approvalHash(s)));
  expect(appr).toEqual([true, true]);
  await page.evaluate(() => navigate('history'));
  await expect(page.locator('#history-view .appr-badge.ok')).toHaveCount(2);
  await page.evaluate(() => showSessionDetail('drivea'));
  await expect(page.locator('#d-approval')).toContainText('Approved');

  // The teen edits one drive's length: "edited since approval" on both sides
  await page.evaluate(() => { const s = sessions.find(x => x.id === 'drivea'); s.duration = 90; s.updatedAt = new Date().toISOString(); saveSessions(); renderSessionViews(); return pushSync(); });
  await page.evaluate(() => closeModal());
  await expect(page.locator('#history-view .appr-badge.edited')).toHaveCount(1);
  await parent.page.reload();
  await expect(parent.page.locator('.parent-session-row[data-id="drivea"]')).toContainText('edited since you approved');
  await parent.page.locator('.parent-session-row[data-id="drivea"] [data-click="parentApprove"]').click();
  await expect(parent.page.locator('.parent-session-row[data-id="drivea"] .appr-badge.ok')).toBeVisible();
  await page.evaluate(() => pullSync());
  await expect(page.locator('#history-view .appr-badge.ok')).toHaveCount(2);

  // Revoke: the old approvals blob goes, the new link's blob is seeded from the drives
  const oldId = await page.evaluate(async k => (await approvalKeys(k)).id, link.key);
  expect(store.has(oldId)).toBe(true);
  page.once('dialog', d => d.accept());
  await page.evaluate(() => revokeParentToken());
  await expect.poll(() => store.has(oldId)).toBe(false);
  const fresh = await page.evaluate(() => ({ url: `/readytoroll.html#p=${settings.parent.token}&k=${settings.parent.key}`, key: settings.parent.key }));
  const newId = await page.evaluate(async k => (await approvalKeys(k)).id, fresh.key);
  await expect.poll(() => store.has(newId)).toBe(true);
  await parent.ctx.close();
  const parent2 = await parentDevice(browser, baseURL, store, fresh.url);
  await expect(parent2.page.locator('#parent-drives')).toContainText('approved every drive');
  await parent2.ctx.close();
});

test('Clear all deletes the approvals blob', async ({ page, browser, baseURL }) => {
  const store = new Map();
  await openApp(page, { store, settings: { syncCode: CODE }, sessions: [sess({ id: 'drivea' })] });
  const link = await makeLink(page);
  const parent = await parentDevice(browser, baseURL, store, link.url);
  await parent.page.locator('[data-click="parentApprove"]').click();
  await expect(parent.page.locator('.appr-badge.ok')).toBeVisible();
  const id = await page.evaluate(async k => (await approvalKeys(k)).id, link.key);
  expect(store.has(id)).toBe(true);
  page.on('dialog', d => d.accept());
  await page.evaluate(() => clearAllData());
  expect(store.has(id)).toBe(false);
  await parent.ctx.close();
});

test('approvals from the blob are checked; a blob that will not open reads as empty', async ({ page }) => {
  const store = new Map();
  await openApp(page, { store, settings: { syncCode: CODE }, sessions: [sess({ id: 'drivea' }), sess({ id: 'driveb' })] });
  const link = await makeLink(page);
  const got = await page.evaluate(async k => {
    const h = approvalHash(sessions[0]);
    const { id, key, write } = await approvalKeys(k);
    await syncCall('put', { id, blob: await seal(key, { v: 1, approvals: {
      drivea: { h, at: Date.now() - 1000 }, driveb: { h: 'nothex', at: 5 }, 'bad id!': { h, at: 5 },
      __proto__: { h, at: 5 }, x: { h, at: Date.now() + 9e9 }, y: [1] } }) }, write);
    const clean = await getApprovals(k);
    await syncCall('put', { id, blob: JSON.stringify({ v: 2, iv: 'AAAAAAAAAAAAAAAA', ct: 'AAAA' }) }, write);
    return { clean: Object.keys(clean), empty: Object.keys(await getApprovals(k)) };
  }, link.key);
  expect(got.clean).toEqual(['drivea']);
  expect(got.empty).toEqual([]);
});

test('import cleans approvals; exports keep them; a newer edit from another device keeps the approval', async ({ page }) => {
  await openApp(page, { settings: { syncCode: CODE }, sessions: [sess({ id: 'drivea', updatedAt: '2026-10-01T00:00:00.000Z' })] });
  const r = await page.evaluate(() => {
    const ok = cleanImportedSession({ ...sessions[0], approval: { h: '0123456789abcdef', at: 1700000000000 } });
    const bad = cleanImportedSession({ ...sessions[0], approval: { h: 'zz', at: 1 } });
    sessions[0].approval = { h: approvalHash(sessions[0]), at: 1700000000000 }; saveSessions();
    const exported = JSON.parse(JSON.stringify(exportPayload())).sessions[0].approval;
    // Another device's copy, edited later, without the approval
    mergeSyncData({ sessions: [{ ...sessions[0], approval: undefined, notes: 'later', updatedAt: '2026-10-05T00:00:00.000Z' }] });
    const kept = sessions[0].approval && sessions[0].notes === 'later';
    // An older copy carrying a newer approval adds it
    mergeSyncData({ sessions: [{ ...sessions[0], approval: { h: 'fedcba9876543210', at: 1750000000000 }, updatedAt: '2026-10-02T00:00:00.000Z' }] });
    return { ok: ok.approval, bad: 'approval' in bad, exported: !!exported, kept, newer: sessions[0].approval.at };
  });
  expect(r.ok).toEqual({ h: '0123456789abcdef', at: 1700000000000 });
  expect(r.bad).toBe(false);
  expect(r.exported).toBe(true);
  expect(r.kept).toBe(true);
  expect(r.newer).toBe(1750000000000);
});
