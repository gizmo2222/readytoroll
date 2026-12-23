// Hour totals where a family could lose or gain an hour: clock changes during a live drive, the sunrise
// side of the day/night split, places far from California, and splitting a drive in two.
const { test, expect, openApp, sess } = require('./helpers');

// ── live drives across a clock change ─────────────────────────────────────────
// The drive timer jumps with the system clock, so it reads like a real stretch of driving. A stopwatch kept
// on the wall clock would be an hour out on both of these nights.
async function liveDrive(page, from, to, lat = 34.05, lng = -118.24) {
  await openApp(page, { clock: new Date(from) });
  await page.evaluate(() => startDrive());
  await page.waitForFunction(() => window.__geo.watchers.size > 0);
  await page.evaluate(([la, ln]) => window.__geo.emit(la, ln, 0), [lat, lng]);
  await page.waitForFunction(() => activeSession && activeSession.route.length > 0);
  await page.clock.setSystemTime(new Date(to));
  await page.evaluate(() => stopDrive());
  await page.waitForFunction(() => sessions.length === 1);
  return page.evaluate(() => ({ s: sessions[0], t: getTotals() }));
}

test('a live drive over the fall-back night is two real hours, not one', async ({ page }) => {
  // Los Angeles, 2026-11-01: 01:30 PDT to 02:30 PST on the wall clock, two hours later
  const { s, t } = await liveDrive(page, '2026-11-01T08:30:00.000Z', '2026-11-01T10:30:00.000Z');
  expect(s.duration).toBeCloseTo(120, 1);
  expect(Math.abs(Date.parse(s.endTime) - Date.parse('2026-11-01T10:30:00.000Z'))).toBeLessThan(1000);
  expect(s.nightMin).toBeCloseTo(120, 1);   // it was dark the whole time
  expect(t.totalHours).toBeCloseTo(2, 2);
  expect(t.nightHours).toBeCloseTo(2, 2);
});

test('a live drive over the spring-forward night is two real hours, not three', async ({ page }) => {
  // Los Angeles, 2026-03-08: 01:30 PST to 04:30 PDT on the wall clock, two hours later
  const { s, t } = await liveDrive(page, '2026-03-08T09:30:00.000Z', '2026-03-08T11:30:00.000Z');
  expect(s.duration).toBeCloseTo(120, 1);
  expect(t.totalHours).toBeCloseTo(2, 2);
  expect(t.nightHours).toBeCloseTo(2, 2);
});

// ── the day/night split against published sunrise and sunset ───────────────────
// Sunrise and sunset worked out with the NOAA solar calculator equations (a different method from the app's),
// as UTC times, for the sun's upper edge at the horizon. The app's simple sun model must land within 3 minutes,
// far below anything a state form can tell apart.
const nightIn = (page, startIso, mins, lat, lng, off = 0) => page.evaluate(([s, m, la, ln, o]) =>
  nightMinutes(Date.parse(s), Date.parse(s) + m * 60000, la, ln, o), [startIso, mins, lat, lng, off]);

test('a drive across sunrise counts only the dark part as night', async ({ page }) => {
  await openApp(page);
  // Los Angeles 2026-11-05: sunrise 14:16 UTC (06:16 PST). 05:30 to 07:30 PST has 46 minutes of night.
  expect(Math.abs(await nightIn(page, '2026-11-05T13:30:00.000Z', 120, 34.05, -118.24) - 46)).toBeLessThan(3);
  // and a drive that ends before sunrise is all night, one that starts after it all day
  expect(await nightIn(page, '2026-11-05T13:00:00.000Z', 60, 34.05, -118.24)).toBeCloseTo(60, 0);
  expect(await nightIn(page, '2026-11-05T14:30:00.000Z', 60, 34.05, -118.24)).toBeCloseTo(0, 0);
});

test('southern hemisphere summer: a drive over Sydney sunset', async ({ page }) => {
  await openApp(page);
  // Sydney 2026-12-21: sunset 09:05 UTC (20:05 AEDT). 19:30 to 21:00 AEDT has 55 minutes of night.
  expect(Math.abs(await nightIn(page, '2026-12-21T08:30:00.000Z', 90, -33.87, 151.21) - 55)).toBeLessThan(3);
});

test('London in midwinter: the short day', async ({ page }) => {
  await openApp(page);
  // London 2026-12-21: sunrise 08:04, sunset 15:53 UTC. 15:00 to 17:00 has 67 minutes of night.
  expect(Math.abs(await nightIn(page, '2026-12-21T15:00:00.000Z', 120, 51.5, -0.12) - 67)).toBeLessThan(3);
});

test('splitting a drive in two never changes its night minutes', async ({ page }) => {
  await openApp(page);
  const r = await page.evaluate(() => {
    const out = [];
    // around sunset, sunrise and midnight, at several places and times of year
    for (const [iso, lat, lng] of [
      ['2026-11-06T00:00:00Z', 34.05, -118.24], ['2026-11-05T13:00:00Z', 34.05, -118.24], ['2026-07-01T03:00:00Z', 40.7, -74.0],
      ['2026-12-21T14:00:00Z', 51.5, -0.12], ['2026-06-21T06:00:00Z', 64.8, -147.7], ['2026-03-08T08:00:00Z', 41.9, -87.6],
    ]) {
      const a = Date.parse(iso), len = 4 * 3600000;
      for (const cut of [1, 61, 97, 120, 200]) {
        const b = a + cut * 60000;
        const whole = nightMinutes(a, a + len, lat, lng), parts = nightMinutes(a, b, lat, lng) + nightMinutes(b, a + len, lat, lng);
        out.push(Math.abs(whole - parts));
      }
    }
    return Math.max(...out);
  });
  expect(r).toBeLessThan(0.01);
});

test('night never exceeds the drive, and a backwards or empty interval is zero', async ({ page }) => {
  await openApp(page);
  const r = await page.evaluate(() => {
    const t = Date.parse('2026-11-06T02:00:00Z');   // dark in Los Angeles
    return {
      empty: nightMinutes(t, t, 34, -118), backwards: nightMinutes(t + 60000, t, 34, -118),
      short: nightMinutes(t, t + 20000, 34, -118),        // 20 seconds
      half: nightMinutes(t, t + 90000, 34, -118),         // a minute and a half
      split: applyNightSplit({ id: 'x', startTime: new Date(t).toISOString(), duration: 0.5, route: [[34, -118]] }),
    };
  });
  expect(r.empty).toBe(0);
  expect(r.backwards).toBe(0);
  expect(r.short).toBeCloseTo(1 / 3, 1);
  expect(r.half).toBeCloseTo(1.5, 5);
  expect(r.split.nightMin).toBeLessThanOrEqual(0.5);
});

test('a manual drive with no place uses the state centre: the same hours are day in Alaska and night in Florida', async ({ page }) => {
  // 2026-06-21 05:00 to 07:00 UTC: 21:00 to 23:00 the evening before in Alaska (still light), 01:00 to 03:00 in Florida (dark)
  await openApp(page);
  const r = await page.evaluate(() => {
    const nightFor = st => { settings.state = st; return applyNightSplit({ id: 'm', startTime: '2026-06-21T05:00:00.000Z', duration: 120, route: [] }).nightMin; };
    return { ak: nightFor('AK'), fl: nightFor('FL') };
  });
  expect(r.ak).toBeCloseTo(0, 0);
  expect(r.fl).toBeCloseTo(120, 0);
});

test('the stored night minutes win over the sun, and cannot exceed the drive', async ({ page }) => {
  await openApp(page, { sessions: [
    sess({ duration: 30, nightMin: 45 }),                         // too many: clamped to the drive
    sess({ duration: 30, nightMin: -5 }),                         // negative: none
    sess({ duration: 30, nightMin: 'x', isNight: true }),         // unreadable: falls back to the whole-drive flag
  ] });
  const t = await page.evaluate(() => getTotals());
  expect(t.nightHours).toBeCloseTo((30 + 0 + 30) / 60, 6);
  expect(t.nightHours).toBeLessThanOrEqual(t.totalHours);
});
