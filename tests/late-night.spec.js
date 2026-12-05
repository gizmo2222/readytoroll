// B29: late-night minutes (11 pm to 4 am local) and the optional device-only curfew warning.
const { test, expect, openApp, sess, drive, startDriving } = require('./helpers');

test('lateNightMinutes counts local minutes from 11 pm to 4 am, across DST', async ({ page }) => {
  await openApp(page);
  const r = await page.evaluate(() => [
    lateNightMinutes({ startTime: '2026-10-10T05:30:00.000Z', duration: 120 }),   // 22:30 to 00:30 PDT
    lateNightMinutes({ startTime: '2026-10-10T10:30:00.000Z', duration: 60 }),    // 03:30 to 04:30 PDT
    lateNightMinutes({ startTime: '2026-10-10T04:00:00.000Z', duration: 60 }),    // 21:00 to 22:00 PDT
    lateNightMinutes({ startTime: '2026-11-01T07:30:00.000Z', duration: 180 }),   // 00:30 PDT, 1 am twice, ends 02:30 PST
    lateNightMinutes({ startTime: '2026-03-08T09:30:00.000Z', duration: 120 }),   // 01:30 PST, skips 2 am, ends 04:30 PDT
    lateNightMinutes({ startTime: 'nope', duration: 60 }),
    lateNightMinutes({ startTime: '2026-10-10T06:00:00.000Z', duration: 0 }),
  ]);
  expect(r).toEqual([90, 30, 0, 180, 90, 0, 0]);
});

test('detail and dashboard show late-night time; the parent summary leaves it out', async ({ page }) => {
  await openApp(page, { sessions: [
    sess({ id: 'n1', startTime: '2026-10-10T05:30:00.000Z', duration: 120 }),
    sess({ id: 'd1', startTime: '2026-10-10T18:00:00.000Z', duration: 60 }),
  ] });
  await page.evaluate(() => showSessionDetail('n1'));
  await expect(page.locator('#d-late')).toContainText('1h 30m');
  await page.evaluate(() => closeModal());
  await page.evaluate(() => showSessionDetail('d1'));
  await expect(page.locator('#d-late')).toHaveCount(0);
  await page.evaluate(() => { closeModal(); navigate('home'); renderDashboard(); });
  const stat = await page.evaluate(() => document.getElementById('late-night-stat')?.textContent || '');
  expect(stat).toContain('1h 30m');
  const summary = await page.evaluate(() => JSON.stringify(parentSummary()));
  expect(summary).not.toMatch(/"late/i);
});

test('no late-night stat when nothing was driven late', async ({ page }) => {
  await openApp(page, { sessions: [sess({ startTime: '2026-10-10T18:00:00.000Z', duration: 60 })] });
  const html = await page.evaluate(() => { renderDashboard(); return !!document.getElementById('late-night-stat'); });
  expect(html).toBe(false);
});

test('curfew warns once at 30 min, 15 min and when it passes, with a drive-panel line', async ({ page }) => {
  // 22:20 PDT, curfew 23:00
  await openApp(page, { clock: new Date('2026-10-10T05:20:00.000Z'), settings: { curfew: '23:00' } });
  await page.evaluate(() => {
    window.__toasts = [];
    const orig = window.toast;
    window.toast = (m, ...a) => { window.__toasts.push(m); return orig(m, ...a); };
  });
  await startDriving(page);
  await page.clock.runFor(2000);
  const line = page.locator('#curfew-line');
  await expect(line).toBeVisible();
  await expect(line).toContainText('min left');
  expect(await page.evaluate(() => __toasts.filter(t => /Curfew/.test(t)))).toEqual([]);
  await drive(page, 11);                       // 29 min left
  await drive(page, 15);                       // 14 min left
  await drive(page, 3);                        // still under 15: no repeat
  await drive(page, 12);                       // past
  const curfewToasts = await page.evaluate(() => __toasts.filter(t => /Curfew/.test(t)));
  expect(curfewToasts.length).toBe(3);
  expect(curfewToasts[0]).toMatch(/Curfew in (29|30) minutes/);
  expect(curfewToasts[1]).toMatch(/Curfew in 1[45] minutes/);
  expect(curfewToasts[2]).toMatch(/has passed/);
  await expect(line).toContainText('has passed');
});

test('no curfew set: no line and no warning', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-10T05:50:00.000Z') });
  await startDriving(page);
  await page.clock.runFor(2000);
  await expect(page.locator('#curfew-line')).toBeHidden();
  expect(await page.evaluate(() => minutesToCurfew())).toBeNull();
});

test('curfew window wraps midnight and the setting is device-only', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-10T07:30:00.000Z') });   // 00:30 PDT
  const r = await page.evaluate(() => {
    setCurfew('23:30');
    const past = minutesToCurfew();          // an hour ago, not 23 hours ahead
    setCurfew('01:00');
    const ahead = minutesToCurfew();
    setCurfew('bad');
    const kept = settings.curfew;
    const exported = 'curfew' in exportPayload().settings;
    setCurfew('');
    return { past, ahead, kept, exported, off: settings.curfew, none: minutesToCurfew() };
  });
  expect(Math.round(r.past)).toBe(-60);
  expect(Math.round(r.ahead)).toBe(30);
  expect(r.kept).toBe('01:00');
  expect(r.exported).toBe(false);
  expect(r.off).toBe('');
  expect(r.none).toBeNull();
});

test('settings reminder card has the curfew input wired to setCurfew', async ({ page }) => {
  await openApp(page);
  await page.evaluate(() => navigate('settings'));
  const input = page.locator('#curfew-time');
  await input.fill('22:45');
  await input.dispatchEvent('change');
  expect(await page.evaluate(() => settings.curfew)).toBe('22:45');
});
