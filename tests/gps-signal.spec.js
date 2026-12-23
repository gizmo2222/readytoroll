// Recording a drive when the GPS is patchy: a tunnel, a parked car with a jittery fix, a signal that comes
// back at the last second. Hours are measured by the clock, so what matters is when the drive ends.
const { test, expect, openApp, startDriving, parked, drive: driveFrom } = require('./helpers');

const drive = (page, minutes, opts = {}) => driveFrom(page, minutes, { firstStep: 1, ...opts });
const CLOCK = new Date('2026-10-01T18:00:00.000Z');
const finished = page => page.evaluate(() => sessions[0]);

test('eight silent minutes mid-drive stay in the drive: the clock counts them and the route shows one gap', async ({ page }) => {
  await openApp(page, { clock: CLOCK });
  await startDriving(page);
  await drive(page, 3);
  await page.clock.runFor(8 * 60000);                       // a tunnel: no fixes at all
  await drive(page, 1, { from: [34.08, -118.24] });         // out the other side, about 3 km on
  await page.evaluate(() => stopDrive());
  const s = await finished(page);
  expect(s.duration).toBeGreaterThan(11.9);                 // 3 + 8 + 1 minutes, not just the minutes with a fix
  expect(s.duration).toBeLessThan(12.5);
  expect(await page.evaluate(() => routeSegments(sessions[0].route).length)).toBe(2);
  expect(s.distance).toBeGreaterThan(1.5);                  // the jump is real road travelled
});

test('a fix that arrives while the stop notice is up keeps the drive going', async ({ page }) => {
  await openApp(page, { clock: CLOCK });
  await startDriving(page);
  await parked(page, 9);
  // the idle check runs every 30 s; at 10 minutes it raises the notice and gives the car 2 s to move
  for (let i = 0; i < 120 && !(await page.evaluate(() => activeSession.autoStopping)); i++) await page.clock.runFor(1000);
  await expect(page.locator('#stop-notice')).toContainText('stopping drive automatically');
  expect(await page.evaluate(() => activeSession.autoStopping)).toBe(true);
  await page.evaluate(() => window.__geo.emit(34.2, -118.24, 12));   // the signal is back, far from the last fix
  await page.clock.runFor(2500);                                       // the 2 s grace timer runs out
  expect(await page.evaluate(() => [!!activeSession, activeSession && activeSession.autoStopping, sessions.length])).toEqual([true, false, 0]);
  await expect(page.locator('#stop-notice')).toBeHidden();
});

test('GPS jitter under 5 m is not movement: a parked car still auto-stops at the last real fix', async ({ page }) => {
  await openApp(page, { clock: CLOCK });
  await startDriving(page);
  await drive(page, 3);                                       // real fixes at 0, 1 and 2 minutes
  for (let i = 0; i < 24; i++) {                              // then a fix every 30 s, wandering a couple of metres
    await page.evaluate(i => window.__geo.emit(34.0515 + (i % 2) * 0.00002, -118.24, 0), i);
    await page.clock.runFor(30000);
  }
  await page.waitForFunction(() => !activeSession && sessions.length === 1);
  const s = await finished(page);
  expect(s.duration).toBeCloseTo(2, 1);                       // ended where the car stopped, not 12 minutes later
});

test('the drive still auto-stops when the driver has gone to another tab of the app', async ({ page }) => {
  await openApp(page, { clock: CLOCK });
  await startDriving(page);
  await drive(page, 3);
  await page.evaluate(() => navigate('home'));
  await parked(page, 13);
  await page.waitForFunction(() => !activeSession && sessions.length === 1);
  expect((await finished(page)).duration).toBeCloseTo(2, 1);
});

// ── B49: silence is not the same as standing still ──
test('a long stretch with no signal does not end the drive: it goes on and every minute counts', async ({ page }) => {
  await openApp(page, { clock: CLOCK });
  await startDriving(page);
  await drive(page, 3);
  await page.clock.runFor(25 * 60000);                      // a canyon road: no fixes at all
  expect(await page.evaluate(() => [!!activeSession, sessions.length])).toEqual([true, 0]);
  await drive(page, 2, { from: [34.2, -118.24] });
  await expect(page.locator('#stop-notice')).toBeHidden();
  await page.evaluate(() => stopDrive());
  const s = await finished(page);
  expect(s.duration).toBeGreaterThan(29.9);
  expect(s.duration).toBeLessThan(30.5);
  expect(await page.evaluate(() => routeSegments(sessions[0].route).length)).toBe(2);
  expect(Object.keys(s)).not.toEqual(expect.arrayContaining(['lastFixAt']));   // device-only bookkeeping stays off the saved drive
  expect(s).not.toHaveProperty('lostNoticed');
});

test('a lost signal says so and offers to end the drive at the last fix', async ({ page }) => {
  await openApp(page, { clock: CLOCK });
  await startDriving(page);
  await drive(page, 3);                                      // last fix at 2 minutes, 11:02 in Los Angeles
  await page.clock.runFor(7 * 60000);
  const notice = page.locator('#stop-notice');
  await expect(notice).toContainText('No GPS signal since 11:02');
  await expect(notice).toContainText('Still recording');
  await expect(notice).not.toContainText('will stop');
  await page.clock.runFor(20 * 60000);
  await notice.getByRole('button', { name: /End drive at 11:02/ }).click();
  await page.waitForFunction(() => !activeSession && sessions.length === 1);
  expect((await finished(page)).duration).toBeCloseTo(2, 1);
});

test('a signal lost while another tab is open is announced once', async ({ page }) => {
  await openApp(page, { clock: CLOCK });
  await startDriving(page);
  await drive(page, 3);
  await page.evaluate(() => { navigate('home'); window.__toasts = []; const t = toast; toast = (m, ...a) => { window.__toasts.push(m); return t(m, ...a); }; });
  await page.clock.runFor(20 * 60000);
  expect(await page.evaluate(() => window.__toasts.filter(m => m.includes('No GPS signal')).length)).toBe(1);
});

test('a signal that returns where it was lost means parked: the drive ends at the last movement', async ({ page }) => {
  await openApp(page, { clock: CLOCK });
  await startDriving(page);
  await drive(page, 3);
  await page.clock.runFor(15 * 60000);
  expect(await page.evaluate(() => !!activeSession)).toBe(true);
  await parked(page, 1);
  await page.waitForFunction(() => !activeSession && sessions.length === 1);
  expect((await finished(page)).duration).toBeCloseTo(2, 1);
});

test('a parked phone that then goes quiet still auto-stops', async ({ page }) => {
  await openApp(page, { clock: CLOCK });
  await startDriving(page);
  await drive(page, 3);
  await parked(page, 4);                                      // fixes that do not move
  await page.clock.runFor(9 * 60000);                         // then none: some phones stop reporting when still
  await page.waitForFunction(() => !activeSession && sessions.length === 1);
  expect((await finished(page)).duration).toBeCloseTo(2, 1);
});
