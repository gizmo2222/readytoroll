// Restoring data from this device's storage at load: a family's hours must survive a stored log that is
// odd (wrong shape, a bad entry among good ones) instead of the app dying on start with the hours inside.
const { test, expect, openApp, sess } = require('./helpers');

const seed = (page, raw) => openApp(page, { storage: { rtr_sessions: raw } });

for (const [label, raw] of [['an object', { a: 1 }], ['a string', 'text'], ['a number', 5], ['null', null]]) {
  test(`a stored log that is valid JSON but ${label}, not a list, opens as an empty log`, async ({ page }) => {
    await seed(page, raw);
    const r = await page.evaluate(() => ({ isList: Array.isArray(sessions), n: sessions.length, hours: getTotals().totalHours }));
    expect(r).toEqual({ isList: true, n: 0, hours: 0 });
  });
}

test('unreadable entries in the stored log do not hide the good drives', async ({ page }) => {
  const good = [sess({ duration: 60 }), sess({ duration: 30, isNight: true })];
  await seed(page, [null, 'x', 7, [], { id: 'noTime' }, ...good]);
  const t = await page.evaluate(() => getTotals());
  expect(t.totalHours).toBeCloseTo(1.5, 6);
  expect(t.nightHours).toBeCloseTo(0.5, 6);
  for (const v of ['home', 'dashboard', 'history']) await page.evaluate(v => navigate(v), v);   // renders: no page error
});
