// B19: routes are rounded and thinned once, when a new drive stops. Saved drives are never touched.
const { test, expect, openApp, sess, readStore, startDriving, pair } = require('./helpers');

const CLOCK = new Date('2026-10-01T18:00:00.000Z');
// 7-decimal points about 1.4 m apart, with altitude and mph
const dense = n => Array.from({ length: n }, (_, i) => [34.0500001 + i * 0.00001234567, -118.2400001, 12.34, 21.56]);

test('thinRoute handles 0, 1 and 2 points and rounds fields', async ({ page }) => {
  await openApp(page);
  const r = await page.evaluate(() => ({
    zero: thinRoute([]),
    one: thinRoute([[34.1234567, -118.7654321, 12.34, 20.06]]),
    two: thinRoute([[34.1234567, -118.7654321, null, null], [34.1234568, -118.7654322, null, null]]),
    far: thinRoute([[34.0, -118.0, 5.55, 10.04], [34.001, -118.0, 5.55, 10.04]]),
  }));
  expect(r.zero).toEqual([]);
  expect(r.one).toEqual([[34.12346, -118.76543, 12.3, 20.1]]);
  expect(r.two).toEqual([[34.12346, -118.76543, null, null], [34.12346, -118.76543, null, null]]);   // last kept even when under 5 m
  expect(r.far.length).toBe(2);
  expect(r.far[1][3]).toBe(10);
});

test('thinRoute drops near points, keeps first and last, and gaps still split', async ({ page }) => {
  await openApp(page);
  const r = await page.evaluate(() => {
    const raw = [];
    for (let i = 0; i < 50; i++) raw.push([34.05 + i * 0.00001, -118.24, null, null]);   // about 1 m steps
    for (let i = 0; i < 50; i++) raw.push([34.06 + i * 0.00001, -118.24, null, null]);   // about 1.1 km away
    const t = thinRoute(raw);
    return { n: t.length, first: t[0], last: t[t.length - 1], rawLast: raw[raw.length - 1],
      segs: routeSegments(t).length, rawSegs: routeSegments(raw).length };
  });
  expect(r.n).toBeLessThan(30);
  expect(r.first).toEqual([34.05, -118.24, null, null]);
  expect(r.last).toEqual([Math.round(r.rawLast[0] * 1e5) / 1e5, -118.24, null, null]);
  expect(r.segs).toBe(2);
  expect(r.rawSegs).toBe(2);
});

test('a live drive is thinned at stop, distance comes from the raw route', async ({ page }) => {
  await openApp(page, { clock: CLOCK });
  await startDriving(page);
  await page.evaluate(() => { for (let i = 1; i <= 400; i++) activeSession.route.push([34.05 + i * 0.0000123457, -118.24, 12.34, 20.06]); });   // dense fixes, as from a slow crawl
  const raw = await page.evaluate(() => ({ n: activeSession.route.length, d: routeDistMiles(activeSession.route) }));
  expect(raw.n).toBeGreaterThan(300);
  await page.evaluate(() => stopDrive());
  const [s] = await readStore(page, 'rtr_sessions');
  expect(s.route.length).toBeLessThan(raw.n / 3);
  expect(s.route.length).toBeGreaterThanOrEqual(2);
  expect(s.route[0].slice(0, 2)).toEqual([34.05, -118.24]);
  expect(s.route[s.route.length - 1][0]).toBe(Math.round((34.05 + 400 * 0.0000123457) * 1e5) / 1e5);
  for (const p of s.route) for (const v of [p[0], p[1]]) expect((String(v).split('.')[1] || '').length).toBeLessThanOrEqual(5);
  expect(s.distance).toBeCloseTo(raw.d, 9);
});

test('saved drives stay exactly as seeded after load, a notes edit and a sync pull', async ({ page, browser, baseURL }) => {
  const seeded = sess({ route: dense(200), distance: 0.2 });
  const copy = JSON.parse(JSON.stringify(seeded.route));
  const { b, ctx } = await pair(browser, baseURL, page, [seeded], []);
  // device A: loaded as seeded, then notes edited
  expect(await page.evaluate(() => sessions[0].route)).toEqual(copy);
  await page.evaluate(id => { showSessionDetail(id); document.getElementById('detail-notes').value = 'hello'; saveNotes(id); }, seeded.id);
  expect((await readStore(page, 'rtr_sessions'))[0].route).toEqual(copy);
  // device B: received by a sync pull
  expect(await b.evaluate(() => sessions[0].route)).toEqual(copy);
  expect((await readStore(b, 'rtr_sessions'))[0].route).toEqual(copy);
  // and a reload of A keeps it
  await page.evaluate(() => pullSync());
  expect((await readStore(page, 'rtr_sessions'))[0].route).toEqual(copy);
  await ctx.close();
});
