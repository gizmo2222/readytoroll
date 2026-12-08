// B47: the app asks for persistent storage at load, and in a browser tab home warns that the browser can clear
// the drives, with a link to the install guide in Help. An installed app (display-mode standalone) shows no warning.
const { test, expect, openApp, sess } = require('./helpers');

const fakeStorage = (page, { persisted = false, grant = false, missing = false } = {}) => page.addInitScript(({ persisted, grant, missing }) => {
  window.__st = { persisted: 0, persist: 0 };
  const value = missing ? undefined : {
    persisted: async () => { window.__st.persisted++; return persisted; },
    persist: async () => { window.__st.persist++; return grant; },
    estimate: async () => ({ usage: 0, quota: 1e9 }),
  };
  Object.defineProperty(navigator, 'storage', { configurable: true, value });
}, { persisted, grant, missing });
const standalone = page => page.addInitScript(() => {
  const mm = window.matchMedia.bind(window);
  window.matchMedia = q => /display-mode:\s*standalone/.test(q) ? { matches: true, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} } : mm(q);
});
const DRIVES = () => [sess({ id: 'a1', startTime: '2026-10-01T18:00:00.000Z', duration: 40 })];

test('in a browser tab: persistent storage is asked for once and home links to the install guide', async ({ page }) => {
  await fakeStorage(page, { persisted: false, grant: true });
  await openApp(page, { sessions: DRIVES() });
  await expect.poll(() => page.evaluate(() => window.__st)).toEqual({ persisted: 1, persist: 1 });
  expect(await page.evaluate(() => storagePersisted)).toBe(true);
  const hint = page.locator('#install-hint');
  await expect(hint).toBeVisible();
  await expect(hint).toContainText('the browser can clear your drives');
  await hint.click();
  await expect(page.locator('#help-modal')).toHaveClass(/open/);
  const guide = page.locator('#help-install');
  await expect(guide).toBeInViewport();
  for (const s of ['Add to Home Screen', 'Open as Web App', '7 days', 'Install app', 'Export and Import or Cloud Sync']) await expect(guide).toContainText(s);
});

test('storage already persisted is not asked again, and a refusal leaves storagePersisted false', async ({ page }) => {
  await fakeStorage(page, { persisted: true });
  await openApp(page, { sessions: DRIVES() });
  await expect.poll(() => page.evaluate(() => window.__st)).toEqual({ persisted: 1, persist: 0 });
  expect(await page.evaluate(() => storagePersisted)).toBe(true);
  expect(await page.evaluate(async () => { navigator.storage.persisted = async () => false; navigator.storage.persist = async () => false; return requestPersistentStorage(); })).toBe(false);
  expect(await page.evaluate(async () => { navigator.storage.persist = async () => { throw new Error('no'); }; return requestPersistentStorage(); })).toBe(false);
});

test('a browser without navigator.storage still loads and still shows the tab warning', async ({ page }) => {
  await fakeStorage(page, { missing: true });
  await openApp(page, { sessions: DRIVES() });
  expect(await page.evaluate(() => requestPersistentStorage())).toBeNull();
  await expect(page.locator('#install-hint')).toBeVisible();
});

test('an installed app shows no tab warning; Help still has the install guide', async ({ page }) => {
  await standalone(page);
  await fakeStorage(page, { persisted: true });
  await openApp(page, { sessions: DRIVES() });
  expect(await page.evaluate(() => isInstalled())).toBe(true);
  await expect(page.locator('#backup-line')).toBeVisible();
  await expect(page.locator('#install-hint')).toHaveCount(0);
  await page.evaluate(() => openHelp());
  await expect(page.locator('#help-install')).toContainText('Add to Home Screen');
});
