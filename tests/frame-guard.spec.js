// B30: the app refuses to run inside a frame (a meta CSP cannot set frame-ancestors).
const { test, expect, openApp } = require('./helpers');

test('unframed, the guard stays out of the way', async ({ page }) => {
  await openApp(page);
  expect(await page.evaluate(() => FRAMED)).toBe(false);
  await expect(page.locator('#frame-guard')).toHaveCount(0);
  await expect(page.locator('#main')).toBeVisible();
});

test('framed, the app hides itself, skips init and links to its own tab', async ({ page }) => {
  const { sync } = await openApp(page, { settings: { syncCode: 'a'.repeat(24) } });
  const before = sync.calls.length;
  await page.route('**/frame-host.html', r => r.fulfill({ contentType: 'text/html',
    body: '<!DOCTYPE html><title>host</title><iframe id="f" src="/readytoroll.html#home" width="400" height="600"></iframe>' }));
  await page.goto('/frame-host.html');
  const frame = page.frameLocator('#f');
  await expect(frame.locator('#frame-guard')).toBeVisible();
  await expect(frame.locator('#frame-guard')).toContainText('own tab');
  const link = frame.locator('#frame-guard a');
  await expect(link).toHaveAttribute('target', '_blank');
  await expect(link).toHaveAttribute('rel', /noopener/);
  expect(await link.getAttribute('href')).toMatch(/\/readytoroll\.html#home$/);
  await expect(frame.locator('#main')).toBeHidden();
  await expect(frame.locator('#nav')).toBeHidden();
  const f = page.frames().find(x => x.url().includes('readytoroll.html'));
  const state = await f.evaluate(() => ({ framed: FRAMED, home: document.getElementById('home-content').innerHTML.trim() }));
  expect(state).toEqual({ framed: true, home: '' });
  await page.waitForTimeout(2000);   // the unframed app pulls sync 1.5 s after load
  expect(sync.calls.length).toBe(before);
});
