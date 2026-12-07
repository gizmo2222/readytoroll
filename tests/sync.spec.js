// Encrypted sync: nothing readable reaches the server, the parent summary is an allow-list,
// and two devices merge edits and deletes instead of overwriting each other.
const { test, expect, openApp, sess, newDevice, pair, ids } = require('./helpers');

const CODE = 'ABCDEFGHJKLM';
const MARK = {
  note: 'SECRET_NOTE_7731', supervisor: 'Supervisor Quimby', license: 'D1234567',
  address: '742 Evergreen Terrace', lat: 37.123456, driver: 'Jamie Markerson',
};
const secretSession = () => sess({
  id: 'sec1', duration: 50, notes: MARK.note, supervisor: MARK.supervisor, supervisorLicense: MARK.license,
  startLocation: { lat: MARK.lat, lng: -122.654321, city: 'Springfield', address: MARK.address },
  endLocation: { lat: MARK.lat, lng: -122.654321, city: 'Springfield', address: MARK.address },
  route: [[MARK.lat, -122.654321, 10, 20]], weather: { code: 61, temp: 55 },
});

async function withParent(page) {
  return page.evaluate(async () => {
    settings.parent = { token: toHex(randomBytes(16)), key: b64u.enc(randomBytes(32)) };
    saveSettings(); await pushSync();
    return settings.parent;
  });
}

test('no request body contains drive data, the sync code or a key', async ({ page }) => {
  const { sync } = await openApp(page, { settings: { syncCode: CODE, driverName: MARK.driver }, sessions: [secretSession()] });
  const parent = await withParent(page);
  expect(sync.calls.filter(c => c.body.action === 'put').length).toBeGreaterThanOrEqual(2);
  const sent = sync.calls.map(c => c.raw).join('\n');
  for (const m of [MARK.note, MARK.supervisor, MARK.license, MARK.address, String(MARK.lat), MARK.driver,
    'Springfield', CODE, parent.key, 'sec1', 'startTime']) expect(sent).not.toContain(m);
  for (const c of sync.calls.filter(c => c.body.action === 'put')) {
    expect(Object.keys(JSON.parse(c.body.blob)).sort()).toEqual(['ct', 'iv', 'v']);
    expect(Object.keys(c.body).sort()).toEqual(['action', 'blob', 'id']);
    expect(c.body.id).toMatch(/^(?:[0-9a-f]{32}|[0-9a-f]{64})$/);
  }
});

test('the parent summary holds only progress fields', async ({ page }) => {
  await openApp(page, { settings: { syncCode: CODE, driverName: MARK.driver }, sessions: [secretSession()] });
  const parent = await withParent(page);
  const data = await page.evaluate(async p => {
    const d = await syncCall('get', { id: p.token });
    return unseal(await importParentKey(p.key), d.blob);
  }, parent);
  expect(Object.keys(data).sort()).toEqual(['driverName', 'prior', 'reqs', 'sessions', 'v']);
  expect(Object.keys(data.prior).sort()).toEqual(['night', 'total']);   // starting hours: two numbers only
  const allowed = new Set(['id', 'startTime', 'duration', 'isNight', 'nightMin', 'distance', 'tags', 'weather', 'localDate', 'localHour']);   // B25: the driver's day and hour, no zone
  for (const s of data.sessions) {
    for (const k of Object.keys(s)) expect(allowed.has(k), `unexpected field ${k}`).toBe(true);
    if (s.weather) expect(Object.keys(s.weather)).toEqual(['code']);
  }
  const text = JSON.stringify(data);
  for (const m of [MARK.note, MARK.supervisor, MARK.license, MARK.address, String(MARK.lat), 'Springfield', 'route'])
    expect(text).not.toContain(m);
});


test('a push merges with the server first instead of overwriting', async ({ page, browser, baseURL }) => {
  const { b, ctx } = await pair(browser, baseURL, page, [sess({ id: 's1' })]);
  await page.evaluate(s => { sessions.push(s); return pushSync(); }, sess({ id: 'a2' }));
  await b.evaluate(s => { sessions.push(s); return pushSync(); }, sess({ id: 'b3' }));   // B never pulled a2
  await page.evaluate(() => pullSync());
  await b.evaluate(() => pullSync());
  expect(await ids(page)).toEqual(['a2', 'b3', 's1']);
  expect(await ids(b)).toEqual(['a2', 'b3', 's1']);
  await ctx.close();
});

test('a delete on one device removes the drive on the other', async ({ page, browser, baseURL }) => {
  const { b, ctx } = await pair(browser, baseURL, page, [sess({ id: 's1' }), sess({ id: 's2' })]);
  expect(await ids(b)).toEqual(['s1', 's2']);
  await page.evaluate(() => { deleteSession('s1'); return pushSync(); });
  await b.evaluate(() => pullSync());
  expect(await ids(b)).toEqual(['s2']);
  await b.evaluate(() => pushSync());   // B pushing its old view must not resurrect it
  await page.evaluate(() => pullSync());
  expect(await ids(page)).toEqual(['s2']);
  await ctx.close();
});

test('an edit on one device reaches the other', async ({ page, browser, baseURL }) => {
  const { b, ctx } = await pair(browser, baseURL, page, [sess({ id: 's1', startTime: '2026-10-01T19:00:00.000Z', duration: 30 })]);
  await page.evaluate(() => {
    openManualModal('s1'); document.getElementById('m-end').value = '13:00'; saveManualDrive(); return pushSync();
  });
  await b.evaluate(() => pullSync());
  expect(await b.evaluate(() => sessions.find(s => s.id === 's1').duration)).toBe(60);
  expect(await b.evaluate(() => getTotals().totalHours)).toBeCloseTo(1, 6);
  await ctx.close();
});

test('undo after a synced delete brings the drive back everywhere', async ({ page, browser, baseURL }) => {
  const { b, ctx } = await pair(browser, baseURL, page, [sess({ id: 's1' }), sess({ id: 's2' })]);
  await page.evaluate(() => { deleteSession('s1'); return pushSync(); });
  await b.evaluate(() => pullSync());
  expect(await ids(b)).toEqual(['s2']);
  await page.evaluate(() => { undoDelete(); return pushSync(); });
  await b.evaluate(() => pullSync());
  expect(await ids(b)).toEqual(['s1', 's2']);
  await ctx.close();
});

// ── Write keys (B20) ──
const parentLink = p => `/readytoroll.html#p=${p.token}&k=${p.key}`;

test('every put and delete carries a write key made apart from the code, id and AES key; gets carry none', async ({ page }) => {
  const { sync } = await openApp(page, { settings: { syncCode: CODE }, sessions: [sess({ duration: 30 })] });
  const parent = await withParent(page);
  page.on('dialog', d => d.accept());
  await page.evaluate(() => clearAllData());
  const apprId = await page.evaluate(async k => (await approvalKeys(k)).id, parent.key);   // B37: the link's approvals blob goes too
  const allDels = sync.calls.filter(c => c.body.action === 'delete');
  expect(allDels.map(c => c.body.id)).toContain(apprId);
  const puts = sync.calls.filter(c => c.body.action === 'put'), dels = allDels.filter(c => c.body.id !== apprId);
  expect(dels.length).toBe(2);
  for (const c of [...puts, ...dels]) expect(c.key).toMatch(/^[0-9a-f]{64}$/);
  for (const c of sync.calls.filter(c => c.body.action === 'get')) expect(c.key).toBeNull();
  const syncId = puts.find(c => c.body.id.length === 64).body.id;
  const syncKey = puts.find(c => c.body.id === syncId).key, parentKey = puts.find(c => c.body.id === parent.token).key;
  expect(syncKey).not.toBe(parentKey);
  expect(dels.map(c => c.key).sort()).toEqual([syncKey, parentKey].sort());
  // None of the PBKDF2 output (storage id and AES key) or the code shows up in a write key
  const bits = await page.evaluate(async code => {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveBits']);
    return toHex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode('readytoroll/sync/v2'), iterations: SYNC_KDF_ITER }, base, 512));
  }, CODE);
  expect(bits.slice(0, 64)).toBe(syncId);
  for (const k of [syncKey, parentKey]) {
    expect(bits).not.toContain(k.slice(0, 16));
    expect(k).not.toContain(bits.slice(64, 80));
    expect(k.toLowerCase()).not.toContain(CODE.toLowerCase());
  }
});

test('another device with the same code makes the same write keys, so it can push, revoke and clear', async ({ page, browser, baseURL }) => {
  const { sync } = await openApp(page, { settings: { syncCode: CODE } });
  const parent = await withParent(page);
  const { ctx, page: b } = await newDevice(browser, baseURL);
  const { sync: sb } = await openApp(b, { store: sync.store, settings: { syncCode: CODE, parent, parentAt: Date.now() } });
  expect(await b.evaluate(() => pushSync())).toBe(true);
  const wk = c => c.key;
  expect(sb.calls.filter(c => c.body.action === 'put').map(wk).sort()).toEqual(sync.calls.filter(c => c.body.action === 'put').map(wk).filter((k, i, a) => a.indexOf(k) === i).sort());
  b.on('dialog', d => d.accept());
  await b.evaluate(() => revokeParentToken());
  await expect.poll(() => b.locator('.toast').last().textContent()).toBe('Parent link revoked and regenerated');
  expect(sync.store.has(parent.token)).toBe(false);
  await ctx.close();
});

test('a parent holding only the link cannot change or remove the progress blob', async ({ page }) => {
  const { sync } = await openApp(page, { settings: { syncCode: CODE }, sessions: [sess({ duration: 30 })] });
  const parent = await withParent(page);
  const before = sync.store.get(parent.token);
  await page.goto(parentLink(parent));
  await expect(page.locator('#parent-content')).toContainText('Parent View');
  const r = await page.evaluate(async t => {
    const blob = JSON.stringify({ v: 2, iv: 'AAAAAAAAAAAAAAAA', ct: 'AAAA' });
    return [(await syncCall('put', { id: t, blob })).status, (await syncCall('put', { id: t, blob }, 'ab'.repeat(32))).status,
      (await syncCall('delete', { id: t })).status];
  }, parent.token);
  expect(r).toEqual([403, 403, 403]);
  expect(sync.store.get(parent.token)).toBe(before);
});

test('a parent put refused with 403 (someone else keyed the token) drops the link like a revoked one', async ({ page }) => {
  const { sync } = await openApp(page, { settings: { syncCode: CODE } });
  const token = 'c'.repeat(32);
  sync.store.writeKeys.set(token, 'ee'.repeat(32));
  const r = await page.evaluate(async t => {
    settings.parent = { token: t, key: b64u.enc(randomBytes(32)) }; settings.parentAt = Date.now(); saveSettings();
    return [await pushSync(), settings.parent];
  }, token);
  expect(r).toEqual([true, null]);
  expect(sync.store.has(token)).toBe(false);
});

test('parent links: new #p= links and old ?parent= links open the parent view; a bad #p= is refused', async ({ page }) => {
  await openApp(page, { settings: { syncCode: CODE }, sessions: [sess({ duration: 90 })] });
  const parent = await withParent(page);
  const url = await page.evaluate(() => parentLinkURL());
  expect(url).toBe(new URL(parentLink(parent), page.url()).href);
  await page.goto(parentLink(parent));
  await expect(page.locator('#parent-content')).toContainText('1.5');
  await page.goto(`/readytoroll.html?parent=${parent.token}#k=${parent.key}`);   // links shared before B20
  await expect(page.locator('#parent-content')).toContainText('1.5');
  await page.goto('/readytoroll.html');
  await page.goto('/readytoroll.html#p=zzz&k=x');
  await expect(page.locator('body')).toContainText('This parent link is invalid or has expired.');
});

test('migration: a blob stored before write keys takes this device\'s key on its next push', async ({ page }) => {
  // The first device seeds a keyless blob, as an old build left it on the server
  const { sync } = await openApp(page, { settings: { syncCode: CODE }, sessions: [sess({ id: 'old1', duration: 40 })] });
  await page.evaluate(() => pushSync());
  const id = [...sync.store.writeKeys.keys()].find(k => k.length === 64);
  sync.store.writeKeys.clear();
  expect(await page.evaluate(() => pushSync())).toBe(true);
  const keyed = sync.store.writeKeys.get(id);
  expect(keyed).toMatch(/^[0-9a-f]{64}$/);
  // From now on a keyless put (an old cached build) is refused and the blob is unchanged
  const blob = sync.store.get(id);
  const s = await page.evaluate(async i => (await syncCall('put', { id: i, blob: JSON.stringify({ v: 2, iv: 'x', ct: 'y' }) })).status, id);
  expect(s).toBe(403);
  expect(sync.store.get(id)).toBe(blob);
});
