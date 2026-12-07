// B42: the screen wake lock is asked for again when the page comes back during a live drive,
// because the browser releases it whenever the page hides.
const { test, expect, openApp, startDriving } = require('./helpers');

// A fake navigator.wakeLock whose sentinels can be released the way the browser does on hide
const fakeWakeLock = page => page.addInitScript(() => {
  window.__wl = { requests: 0, live: [] };
  const sentinel = () => {
    const ls = [];
    const s = { released: false, addEventListener(t, f) { if (t === 'release') ls.push(f); },
      release() { if (s.released) return Promise.resolve(); s.released = true; window.__wl.live = window.__wl.live.filter(x => x !== s); ls.forEach(f => f()); return Promise.resolve(); } };
    return s;
  };
  Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { request: async () => { window.__wl.requests++; const s = sentinel(); window.__wl.live.push(s); return s; } } });
  let hidden = false;
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => hidden });
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => hidden ? 'hidden' : 'visible' });
  window.__setHidden = h => { hidden = h; if (h) window.__wl.live.slice().forEach(s => s.release()); document.dispatchEvent(new Event('visibilitychange')); };
});
const wl = page => page.evaluate(() => ({ requests: window.__wl.requests, live: window.__wl.live.length }));

test('the lock is taken at start, dropped on hide, and taken again when the drive page comes back', async ({ page }) => {
  await fakeWakeLock(page);
  await openApp(page, { clock: new Date('2026-10-05T18:00:00Z') });
  await startDriving(page);
  await expect.poll(() => wl(page)).toEqual({ requests: 1, live: 1 });
  await page.evaluate(() => window.__setHidden(true));
  expect(await wl(page)).toEqual({ requests: 1, live: 0 });
  expect(await page.evaluate(() => wakeLock)).toBeNull();
  await page.evaluate(() => window.__setHidden(false));
  await expect.poll(() => wl(page)).toEqual({ requests: 2, live: 1 });
  // a second visible event while the lock is held asks for nothing
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await page.evaluate(() => new Promise(r => setTimeout(r, 50)));
  expect(await wl(page)).toEqual({ requests: 2, live: 1 });
  await page.evaluate(() => stopDrive());
  expect(await wl(page)).toEqual({ requests: 2, live: 0 });
});

test('coming back with no live drive asks for no lock', async ({ page }) => {
  await fakeWakeLock(page);
  await openApp(page);
  await page.evaluate(() => { window.__setHidden(true); window.__setHidden(false); });
  await page.evaluate(() => new Promise(r => setTimeout(r, 50)));
  expect(await wl(page)).toEqual({ requests: 0, live: 0 });
});

test('a lock granted after the drive stopped is let go at once', async ({ page }) => {
  await fakeWakeLock(page);
  await openApp(page, { clock: new Date('2026-10-05T18:00:00Z') });
  await startDriving(page);
  await expect.poll(() => wl(page)).toEqual({ requests: 1, live: 1 });
  const after = await page.evaluate(async () => {
    window.__setHidden(true);
    let release;
    const real = navigator.wakeLock.request;
    navigator.wakeLock.request = () => new Promise(r => { release = () => r(real()); });
    window.__setHidden(false);              // asks again; the answer is held back
    await stopDrive();
    release();
    await new Promise(r => setTimeout(r, 50));
    return { live: window.__wl.live.length, held: wakeLock };
  });
  expect(after).toEqual({ live: 0, held: null });
});
