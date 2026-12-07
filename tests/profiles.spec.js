// Teen profiles (B36): several drivers on one phone. The first profile keeps the original keys; others
// store key~id. Each profile has its own settings, so its own sync code and keys; switching reloads.
const { test, expect, openApp, sess, readStore: read } = require('./helpers');

const CODE_A = 'ABCDEFGHJKLM', CODE_B = 'NPQRSTUVWXYZ';
const two = (extra = {}) => ({
  rtr_profiles: { active: 'main', list: [{ id: 'main', name: 'Jamie' }, { id: 'kid2', name: 'Riley' }] },
  'rtr_settings~kid2': { onboardingDone: true, driverName: 'Riley', state: 'TX' },
  'rtr_sessions~kid2': [sess({ id: 'riley1', duration: 30 })],
  ...extra,
});
const reloaded = (page, id) => page.waitForFunction(i => typeof activeProfileId !== 'undefined' && activeProfileId === i && typeof sessions !== 'undefined', id);
const ensureSettings = page => page.evaluate(() => navigate('settings'));

test('one driver: original keys, no registry written, no header chip', async ({ page }) => {
  await openApp(page, { sessions: [sess({ id: 'j1' })] });
  expect(await page.evaluate(() => activeProfileId)).toBe('main');
  await page.evaluate(() => { settings.driverName = 'Jamie B'; saveSettings(); });
  expect(await read(page, 'rtr_profiles')).toBeNull();
  expect((await read(page, 'rtr_settings')).driverName).toBe('Jamie B');
  await expect(page.locator('#profile-chip')).toBeHidden();
  await ensureSettings(page);
  await expect(page.locator('#profiles-card .profile-row')).toHaveCount(1);
  await expect(page.locator('#profiles-card')).toContainText('this driver');
});

test('add a driver: a fresh profile with its own keys, the first driver untouched', async ({ page }) => {
  await openApp(page, { sessions: [sess({ id: 'j1' })] });
  await ensureSettings(page);
  await page.fill('#profile-new-name', 'Sam');
  await page.click('[data-click="addProfile"]');
  await page.waitForFunction(() => typeof activeProfileId !== 'undefined' && activeProfileId !== 'main');
  const id = await page.evaluate(() => activeProfileId);
  expect(await page.evaluate(() => [sessions.length, settings.driverName, settings.onboardingDone])).toEqual([0, 'Sam', false]);
  expect(await read(page, 'rtr_profiles')).toEqual({ active: id, list: [{ id: 'main', name: 'Jamie' }, { id, name: 'Sam' }] });
  expect((await read(page, 'rtr_sessions')).map(s => s.id)).toEqual(['j1']);
  expect((await read(page, 'rtr_settings')).driverName).toBe('Jamie');
  await expect(page.locator('#profile-chip')).toHaveText('👤 Sam');
  // A drive saved now goes to Sam's keys only
  await page.evaluate(() => { document.getElementById('onboard-overlay').classList.remove('open'); sessions.push({ id: 'sam1', startTime: new Date().toISOString(), endTime: new Date().toISOString(), duration: 20, isNight: false, tags: [], route: [] }); onSessionsChanged(); });
  expect((await read(page, 'rtr_sessions~' + id)).map(s => s.id)).toEqual(['sam1']);
  expect((await read(page, 'rtr_sessions')).map(s => s.id)).toEqual(['j1']);
});

test('switching loads the other driver: drives, settings and state rules', async ({ page }) => {
  await openApp(page, { sessions: [sess({ id: 'j1' })], storage: two() });
  await expect(page.locator('#profile-chip')).toHaveText('👤 Jamie');
  await ensureSettings(page);
  await expect(page.locator('#profiles-card .profile-row')).toHaveCount(2);
  await page.click('#profiles-card [data-click="switchProfile"][data-arg="kid2"]');
  await reloaded(page, 'kid2');
  expect(await page.evaluate(() => [sessions.map(s => s.id), settings.driverName, settings.state])).toEqual([['riley1'], 'Riley', 'TX']);
  expect((await read(page, 'rtr_profiles')).active).toBe('kid2');
  await expect(page.locator('#profile-chip')).toHaveText('👤 Riley');
  await page.evaluate(() => switchProfile('main'));
  await reloaded(page, 'main');
  expect(await page.evaluate(() => sessions.map(s => s.id))).toEqual(['j1']);
});

test('renaming the driver renames the profile', async ({ page }) => {
  await openApp(page, { storage: two() });
  await page.evaluate(() => { settings.driverName = 'Jamie Lee'; saveSettings(); });
  expect((await read(page, 'rtr_profiles')).list[0]).toEqual({ id: 'main', name: 'Jamie Lee' });
  await expect(page.locator('#profile-chip')).toHaveText('👤 Jamie Lee');
});

test('no switching or adding during a drive', async ({ page }) => {
  await openApp(page, { storage: two() });
  await page.evaluate(() => { activeSession = { id: 'x', route: [] }; switchProfile('kid2'); });
  await expect(page.locator('#toast')).toContainText('Stop the drive');
  expect((await read(page, 'rtr_profiles')).active).toBe('main');
  await page.evaluate(() => { activeSession = null; });
});

test('each profile syncs under its own code and keys; one profile cannot join another\'s code', async ({ page }) => {
  const store = new Map();
  const { sync } = await openApp(page, { store, settings: { syncCode: CODE_A }, sessions: [sess({ id: 'j1' })],
    storage: two({ 'rtr_settings~kid2': { onboardingDone: true, driverName: 'Riley', state: 'TX', syncCode: CODE_B } }) });
  await page.evaluate(() => pushSync());
  const idA = await page.evaluate(async () => (await deriveSyncKeys(settings.syncCode)).id);
  await page.evaluate(() => switchProfile('kid2'));
  await reloaded(page, 'kid2');
  await page.evaluate(() => pushSync());
  const idB = await page.evaluate(async () => (await deriveSyncKeys(settings.syncCode)).id);
  expect(idA).not.toBe(idB);
  const puts = sync.calls.filter(c => c.body.action === 'put' && c.body.id.length !== 32);
  expect(new Set(puts.map(c => c.body.id))).toEqual(new Set([idA, idB]));
  const keyOf = id => puts.find(c => c.body.id === id).key;
  expect(keyOf(idA)).not.toBe(keyOf(idB));
  // Riley's blob opens only with Riley's key and holds only Riley's drives
  const own = await page.evaluate(async b => { const { key } = await deriveSyncKeys(settings.syncCode); return (await unseal(key, b)).sessions.map(s => s.id); }, store.get(idB));
  expect(own).toEqual(['riley1']);
  // Riley's profile is refused Jamie's code, so the two logs never merge
  const n = sync.calls.length;
  await page.evaluate(c => { settings.syncCode = ''; return connectSyncCode(c); }, CODE_A);
  await expect(page.locator('#toast')).toContainText('belongs to Jamie');
  expect(await page.evaluate(() => settings.syncCode)).toBe('');
  expect(sync.calls.length).toBe(n);   // refused before any request
});

test('a change still waiting for its push is sent before switching', async ({ page }) => {
  const { sync } = await openApp(page, { settings: { syncCode: CODE_A }, storage: two() });
  await page.evaluate(() => { sessions.push({ id: 'late', startTime: new Date().toISOString(), endTime: new Date().toISOString(), duration: 15, isNight: false, tags: [], route: [] }); onSessionsChanged(); });
  const before = sync.calls.filter(c => c.body.action === 'put').length;
  await page.evaluate(() => switchProfile('kid2'));
  await reloaded(page, 'kid2');
  expect(sync.calls.filter(c => c.body.action === 'put').length).toBeGreaterThan(before);
});

test('remove a driver deletes only their keys, after a warning that names their sync code', async ({ page }) => {
  await openApp(page, { sessions: [sess({ id: 'j1' })],
    storage: two({ 'rtr_settings~kid2': { driverName: 'Riley', syncCode: CODE_B }, 'rtr_skills~kid2': { a: 1 }, 'rtr_coaching~kid2': { riley1: { brakes: 1, starts: 0 } } }) });
  let msg = '';
  page.on('dialog', d => { msg = d.message(); d.accept(); });
  await ensureSettings(page);
  await page.click('#profiles-card [data-click="removeProfile"][data-arg="kid2"]');
  expect(msg).toContain('Remove Riley and their 1 drive');
  expect(msg).toContain('NPQR-STUV-WXYZ');
  for (const k of ['rtr_settings', 'rtr_sessions', 'rtr_skills', 'rtr_coaching']) expect(await read(page, k + '~kid2')).toBeNull();
  expect((await read(page, 'rtr_profiles')).list).toEqual([{ id: 'main', name: 'Jamie' }]);
  expect((await read(page, 'rtr_sessions')).map(s => s.id)).toEqual(['j1']);
  await expect(page.locator('#profiles-card .profile-row')).toHaveCount(1);
  await expect(page.locator('#profile-chip')).toBeHidden();
});

test('the active driver has no Remove button; cancelling removes nothing', async ({ page }) => {
  await openApp(page, { storage: two() });
  page.on('dialog', d => d.dismiss());
  await ensureSettings(page);
  await expect(page.locator('#profiles-card [data-click="removeProfile"]')).toHaveCount(1);
  await page.click('#profiles-card [data-click="removeProfile"]');
  expect(await read(page, 'rtr_sessions~kid2')).not.toBeNull();
  await page.evaluate(() => removeProfile('main'));   // the active one: ignored
  expect(await read(page, 'rtr_settings')).not.toBeNull();
});

test('Clear all clears only the active driver', async ({ page }) => {
  await openApp(page, { sessions: [sess({ id: 'j1' })], storage: two() });
  let msg = '';
  page.on('dialog', d => { msg = d.message(); d.accept(); });
  await page.evaluate(() => clearAllData());
  expect(msg).toContain('Other drivers on this phone are not affected');
  expect(await read(page, 'rtr_sessions')).toEqual([]);
  expect((await read(page, 'rtr_sessions~kid2')).map(s => s.id)).toEqual(['riley1']);
  expect((await read(page, 'rtr_profiles')).list.length).toBe(2);
});

test('a profile whose registry entry was lost still shows up', async ({ page }) => {
  await openApp(page, { storage: { 'rtr_settings~zz9': { driverName: 'Lost Kid' }, 'rtr_sessions~zz9': [] } });
  expect(await page.evaluate(() => profiles.list.map(p => [p.id, p.name]))).toEqual([['main', 'Jamie'], ['zz9', 'Lost Kid']]);
  expect(await page.evaluate(() => activeProfileId)).toBe('main');
});

test('profile names stay on the phone: not in exports, the sync blob or the parent summary', async ({ page }) => {
  const store = new Map();
  await openApp(page, { store, settings: { syncCode: CODE_A }, storage: two() });
  await page.evaluate(() => pushSync());
  const out = await page.evaluate(() => JSON.stringify([exportPayload(), parentSummary()]));
  expect(out).not.toContain('Riley');
  expect(out).not.toContain('kid2');
  const blob = await page.evaluate(async b => { const { key } = await deriveSyncKeys(settings.syncCode); return JSON.stringify(await unseal(key, b)); },
    store.get(await page.evaluate(async () => (await deriveSyncKeys(settings.syncCode)).id)));
  expect(blob).not.toContain('Riley');
});

test('escaped names in the card and chip', async ({ page }) => {
  await openApp(page, { storage: two({ rtr_profiles: { active: 'main', list: [{ id: 'main', name: 'Jamie' }, { id: 'kid2', name: '<img src=x onerror=alert(1)>' }] } }) });
  await ensureSettings(page);
  expect(await page.locator('#profiles-card img').count()).toBe(0);
  await expect(page.locator('#profiles-card')).toContainText('<img src=x');
});
