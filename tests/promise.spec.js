// B40: "no login, no account, no ads; your hours stay on this phone; export any time" on first run, onboarding, home and Settings.
const { test, expect, openApp, sess } = require('./helpers');

const LEAD = /^No login, no account, no ads\./;

test('first-run panel and onboarding lead with no login', async ({ page }) => {
  await openApp(page, { settings: { onboardingDone: false, driverName: '', state: '' } });
  const ob = page.locator('#ob-promise');
  await expect(ob).toBeVisible();
  await expect(ob).toContainText('No login, no account, no ads. Your hours stay on this phone.');
  await page.evaluate(() => { settings.onboardingDone = true; settings.state = 'OH'; document.getElementById('onboard-overlay').classList.remove('show'); renderHome(); });
  const fr = page.locator('#first-run #fr-promise');
  await expect(fr.locator('.pl-text')).toHaveText(LEAD);
  await expect(fr).toContainText('Your hours stay on this phone. Export any time.');
  await expect(fr.locator('button')).toHaveCount(0);
});

test('home line has an Export button that backs up and clears the stale backup line', async ({ page }) => {
  await openApp(page, { sessions: [sess({ id: 'a' })] });
  const line = page.locator('#home-promise');
  await expect(line.locator('.pl-text')).toHaveText(LEAD);
  await expect(line).toContainText('Your hours stay on this phone.');
  await expect(page.locator('#backup-line')).toHaveClass(/stale/);
  const box = await line.getByRole('button', { name: 'Export a JSON backup' }).boundingBox();
  expect(box.height).toBeGreaterThanOrEqual(44);
  const [dl] = await Promise.all([page.waitForEvent('download'), line.getByRole('button', { name: 'Export a JSON backup' }).click()]);
  expect(dl.suggestedFilename()).toBe('ReadyToRoll.json');
  await expect(page.locator('#backup-line')).toHaveText(/Last export just now$/);
  await expect(page.locator('#backup-line')).not.toHaveClass(/stale/);
});

test('with sync on the line says the hours are end-to-end encrypted, and Settings shows it beside Export', async ({ page }) => {
  await openApp(page, { settings: { syncCode: 'ABCDEFGHJKLM' }, sessions: [sess({ id: 'a' })] });
  await expect(page.locator('#home-promise')).toContainText('Your hours stay on your devices; sync is end-to-end encrypted.');
  await page.evaluate(() => navigate('settings'));
  const card = page.locator('#data-card');
  await expect(card.locator('#settings-promise .pl-text')).toHaveText(LEAD);
  await expect(card.getByRole('button', { name: 'Export JSON' })).toBeVisible();
});
