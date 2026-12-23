// The promise of the app, end to end: after one visit it opens with no network at all, and the hours are there.
// This one runs the real service worker in the browser (the rest of the suite blocks it).
const { test, expect, sess } = require('./helpers');

test('after one visit the app starts offline from the cache and shows the saved hours', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ baseURL, serviceWorkers: 'allow', timezoneId: 'America/Los_Angeles', locale: 'en-US' });
  // nothing leaves the machine: every other host is refused, including requests made by the worker itself
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, route => route.abort());
  const page = await ctx.newPage();
  const seed = { rtr_settings: { onboardingDone: true, driverName: 'Jamie', state: 'CA' }, rtr_sessions: [sess({ duration: 90 }), sess({ duration: 45, nightMin: 45 })] };
  await page.addInitScript(seed => {
    if (sessionStorage.getItem('__seeded')) return;
    sessionStorage.setItem('__seeded', '1');
    for (const [k, v] of Object.entries(seed)) localStorage.setItem(k, JSON.stringify(v));
  }, seed);

  await page.goto('/readytoroll.html');
  await page.waitForFunction(() => typeof getTotals === 'function');
  // the worker installs, caches the page and takes control of it
  await expect.poll(() => page.evaluate(async () => {
    const reg = await navigator.serviceWorker.getRegistration();
    const names = (await caches.keys()).filter(k => k.startsWith('rtr-v'));
    let hasPage = false;
    for (const n of names) hasPage = hasPage || (await (await caches.open(n)).keys()).some(r => r.url.endsWith('/readytoroll.html'));
    return !!(reg && reg.active) && !!navigator.serviceWorker.controller && hasPage;
  }), { timeout: 30000 }).toBe(true);

  await ctx.setOffline(true);
  await page.reload();
  await page.waitForFunction(() => typeof getTotals === 'function');
  const t = await page.evaluate(() => getTotals());
  expect(t.totalHours).toBeCloseTo(2.25, 6);
  expect(t.nightHours).toBeCloseTo(0.75, 6);
  expect((await page.locator('#home-view').innerText()).length).toBeGreaterThan(50);   // the home screen drew, not a browser error page
  await ctx.close();
});

test('on a connection that never answers the app still opens within seconds', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ baseURL, serviceWorkers: 'allow', timezoneId: 'America/Los_Angeles', locale: 'en-US' });
  let stalled = 0, stall = false;
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, route => route.abort());
  await ctx.route(/readytoroll\.html/, route => { if (stall) { stalled++; return; } return route.continue(); });   // B50: held open, never answered
  const page = await ctx.newPage();
  await page.addInitScript(() => localStorage.setItem('rtr_settings', JSON.stringify({ onboardingDone: true, state: 'CA' })));
  await page.goto('/readytoroll.html');
  await page.waitForFunction(() => typeof getTotals === 'function');
  await expect.poll(() => page.evaluate(async () => !!navigator.serviceWorker.controller && !!(await caches.match('./readytoroll.html'))), { timeout: 30000 }).toBe(true);
  stall = true;
  await page.reload({ waitUntil: 'commit', timeout: 20000 });
  await page.waitForFunction(() => typeof getTotals === 'function');
  expect(stalled).toBeGreaterThan(0);   // the network was really asked, and really hung
  await ctx.close();
});
