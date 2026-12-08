// B18: hours logged before ReadyToRoll ("starting hours") count toward the goal, the parent view and the
// certificate, but never toward per-drive stats, and they are checked on import.
const { test, expect, openApp, sess } = require('./helpers');

const PARENT_LINK = async page => page.evaluate(async () => {
  settings.parent = { token: toHex(randomBytes(16)), key: b64u.enc(randomBytes(32)) };
  saveSettings(); await pushSync();
  return `/readytoroll.html#p=${settings.parent.token}&k=${settings.parent.key}`;
});

test('starting hours add to total and night but not to drives or the average', async ({ page }) => {
  await openApp(page, { settings: { priorTotal: 12.5, priorNight: 3 }, sessions: [sess({ duration: 60 }), sess({ duration: 120 })] });
  const t = await page.evaluate(() => getTotals());
  expect(t.totalHours).toBeCloseTo(15.5, 6);
  expect(t.nightHours).toBeCloseTo(3, 6);
  expect(t.driveHours).toBeCloseTo(3, 6);
  expect(t.priorHours).toBe(12.5);
  expect(t.sessions).toBe(2);
  await page.evaluate(() => navigate('home'));
  await expect(page.locator('#home-view')).toContainText('15.5');
});

test('settings saves starting hours, clamps night to the total and earns hour milestones quietly', async ({ page }) => {
  await openApp(page, { settings: { state: 'CA' }, sessions: [sess({ duration: 60 })] });
  await page.evaluate(() => navigate('settings'));
  await page.fill('#s-prior-total', '30');
  await page.fill('#s-prior-night', '40');
  await page.locator('#s-prior-night').dispatchEvent('change');
  const st = await page.evaluate(() => ({ t: settings.priorTotal, n: settings.priorNight, m: JSON.parse(localStorage.getItem('rtr_milestones') || '[]') }));
  expect(st.t).toBe(30);
  expect(st.n).toBe(30);
  await expect(page.locator('#s-prior-night')).toHaveValue('30');
  expect(st.m).toEqual(expect.arrayContaining(['q1', 'half']));   // 31 of 50 hours
  await expect(page.locator('#confetti-canvas.show, #confetti-canvas.active')).toHaveCount(0);
  // Bad input falls back to 0
  await page.fill('#s-prior-total', '-4');
  await page.locator('#s-prior-total').dispatchEvent('change');
  expect(await page.evaluate(() => [settings.priorTotal, settings.priorNight])).toEqual([0, 0]);
});

test('import keeps only sane starting hours', async ({ page }) => {
  await openApp(page);
  const out = await page.evaluate(() => [
    cleanImportedSettings({ priorTotal: 20, priorNight: 5 }),
    cleanImportedSettings({ priorTotal: 'x', priorNight: 1e9 }),
    cleanImportedSettings({ priorTotal: 4, priorNight: 9 }),
    cleanImportedSettings({ driverName: 'A' }),
  ]);
  expect(out[0]).toMatchObject({ priorTotal: 20, priorNight: 5 });
  expect(out[1]).toMatchObject({ priorTotal: 0, priorNight: 0 });
  expect(out[2]).toMatchObject({ priorTotal: 4, priorNight: 4 });
  expect(out[3]).not.toHaveProperty('priorTotal');
  const exported = await page.evaluate(() => { settings.priorTotal = 7; settings.priorNight = 2; return exportPayload().settings; });
  expect(exported).toMatchObject({ priorTotal: 7, priorNight: 2 });
});

test('the parent view counts starting hours, and the average stays per drive', async ({ page }) => {
  await openApp(page, { settings: { state: 'CA', syncCode: 'ABCDEFGHJKLM', priorTotal: 20, priorNight: 4 }, sessions: [sess({ duration: 90 })] });
  await page.goto(await PARENT_LINK(page));
  await expect(page.locator('#parent-content')).toContainText('21.5');
  await expect(page.locator('#parent-content')).toContainText('4.0 / 10 night');
  await expect(page.locator('#parent-content')).toContainText('1h 30m');
});

test('a forged parent summary with huge starting hours is capped', async ({ page }) => {
  await openApp(page);
  const t = await page.evaluate(() => [cleanPrior({ total: 5e6, night: -3 }), cleanPrior(null), cleanPrior({ total: '2.5', night: '9' })]);
  expect(t).toEqual([{ total: 999, night: 0 }, { total: 0, night: 0 }, { total: 2.5, night: 2.5 }]);
});

test('the printed record says how many hours came from before', async ({ page }) => {
  await openApp(page, { settings: { priorTotal: 6, priorNight: 1 }, sessions: [sess({ duration: 60 })] });
  const html = await page.evaluate(() => genericLogHTML());
  expect(html).toContain('Includes 6.0 h (1.0 at night) logged before ReadyToRoll');
  expect(html).toContain('7.0 / ');
  const none = await page.evaluate(() => { settings.priorTotal = 0; return genericLogHTML(); });
  expect(none).not.toContain('prior-line');
});

test('starting hours alone can complete the goal for the certificate', async ({ page }) => {
  await openApp(page, { settings: { state: 'CA', priorTotal: 49, priorNight: 10 }, sessions: [sess({ duration: 60, startTime: '2026-10-01T20:00:00.000Z' })] });
  const c = await page.evaluate(() => certStats());
  expect(c).not.toBeNull();
  expect(c.totalHours).toBeCloseTo(50, 6);
  expect(c.metAt).toBeTruthy();
});

test('B43: Settings and Help explain moving from RoadReady into the starting hours', async ({ page }) => {
  await openApp(page, { settings: { state: 'NV' }, sessions: [] });
  await page.evaluate(() => navigate('settings'));
  const line = page.locator('#prior-card #prior-roadready');
  await expect(line).toContainText('Moving from RoadReady?');
  await expect(line).toContainText('Log tab');
  await expect(line).toContainText('Export Driving Report');
  await expect(line).toContainText('keep the PDF');
  await page.evaluate(() => openHelp());
  const help = page.locator('#help-modal #help-roadready');
  await expect(help).toBeVisible();
  await expect(help).toContainText('Settings → Hours logged before ReadyToRoll');
  await expect(help).toContainText('Keep the RoadReady PDF');
});
