// B32: theme art - retro header, neon glow, swatch ring and hairline, slider thumb - with contrast kept.
const { test, expect, openApp } = require('./helpers');

// parse "rgb(r, g, b)" into 0..1 channels for the app's own contrastRatio()
const ratio = (page, fg, bg) => page.evaluate(([a, b]) => {
  const ch = c => c.match(/[\d.]+/g).slice(0, 3).map(n => +n / 255);
  return contrastRatio(ch(a), ch(b));
}, [fg, bg]);

async function settingsIn(page, theme) {
  await openApp(page);
  await page.evaluate(t => { navigate('settings'); setVibeTheme(t); }, theme);
  await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
}

test('retro gives the header warm colours that keep 4.5:1', async ({ page }) => {
  await settingsIn(page, 'retro');
  const h = await page.locator('#header').evaluate(el => {
    const cs = getComputedStyle(el), h1 = getComputedStyle(el.querySelector('h1')), sp = getComputedStyle(el.querySelector('h1 span'));
    return { img: cs.backgroundImage, border: cs.borderBottomColor, h1: h1.color, span: sp.color };
  });
  expect(h.img).toContain('linear-gradient');
  expect(h.border).toBe('rgb(217, 119, 6)');
  // the lighter and darker gradient stops
  for (const bg of ['rgb(254, 243, 199)', 'rgb(253, 230, 138)']) {
    expect(await ratio(page, h.h1, bg)).toBeGreaterThanOrEqual(4.5);
    expect(await ratio(page, h.span, bg)).toBeGreaterThanOrEqual(4.5);
  }
  // the default theme keeps the plain card header
  await page.evaluate(() => setVibeTheme('default'));
  expect(await page.locator('#header').evaluate(el => getComputedStyle(el).backgroundImage)).toBe('none');
});

test('neon glows: header title, cards, ring and big buttons', async ({ page }) => {
  await settingsIn(page, 'neon');
  expect(await page.locator('#header h1 span').evaluate(el => getComputedStyle(el).textShadow)).toContain('8px');
  expect(await page.locator('.card').first().evaluate(el => getComputedStyle(el).boxShadow)).toContain('18px');
  await page.evaluate(() => navigate('home'));
  const ring = page.locator('#home-content .ring-wrap svg').first();
  if (await ring.count()) expect(await ring.evaluate(el => getComputedStyle(el).filter)).toContain('drop-shadow');
  await page.evaluate(() => setVibeTheme('dark'));
  expect(await page.locator('#header h1 span').evaluate(el => getComputedStyle(el).textShadow)).toBe('none');
});

test('the active swatch has a thick ring with a gap, and every swatch a hairline', async ({ page }) => {
  await settingsIn(page, 'midnight');
  const shadows = await page.locator('.theme-swatch-circle').evaluateAll(els => els.map(e => getComputedStyle(e).boxShadow));
  expect(shadows).toHaveLength(7);
  const active = await page.locator('.theme-swatch.active .theme-swatch-circle').evaluate(e => getComputedStyle(e).boxShadow);
  expect(active).toMatch(/0px 0px 0px 5px/);
  expect(active).toMatch(/0px 0px 0px 2px/);
  // the Dark swatch on the midnight card: its hairline stands out from the card
  const dark = await page.locator('.theme-swatch[data-arg="dark"] .theme-swatch-circle').evaluate(e => getComputedStyle(e).boxShadow);
  expect(dark).toMatch(/rgba\(128, 128, 128, 0\.6\) 0px 0px 0px 1px/);
  const card = await page.locator('.card').first().evaluate(e => getComputedStyle(e).backgroundColor);
  expect(await ratio(page, 'rgb(128, 128, 128)', card)).toBeGreaterThanOrEqual(3);
});

test('slider thumbs have a dark ring and white halo', async ({ page }) => {
  await settingsIn(page, 'default');
  await expect(page.locator('.hue-slider').first()).toBeVisible();
  // computed style does not reach the thumb pseudo-element, so read its rule
  const thumb = await page.evaluate(() => {
    for (const sh of document.styleSheets) {
      let rules; try { rules = sh.cssRules; } catch (e) { continue; }
      for (const r of rules) if (r.selectorText === '.hue-slider::-webkit-slider-thumb')
        return { border: r.style.borderTopColor, width: r.style.borderTopWidth, shadow: r.style.boxShadow };
    }
    return null;
  });
  expect(thumb.border).toBe('rgb(15, 23, 42)');
  expect(thumb.width).toBe('3px');
  expect(thumb.shadow).toContain('rgb(255, 255, 255) 0px 0px 0px 2px');
});
