// B21: no inline on*= handlers. Markup names an action (data-click and friends) that one delegated
// listener looks up in the ACTIONS allow-list, so the CSP can drop 'unsafe-inline' for scripts.
const { test, expect, openApp, sess, startDriving } = require('./helpers');

const inlineHandlers = (page, sel) => page.evaluate(sel => [...document.querySelectorAll(sel)]
  .flatMap(root => [root, ...root.querySelectorAll('*')])
  .flatMap(el => [...el.attributes].filter(a => /^on/i.test(a.name)).map(a => `${el.tagName}#${el.id}[${a.name}]`)), sel);

test('static markup has no inline handlers, and its actions run through the dispatcher', async ({ page }) => {
  await openApp(page);
  expect(await inlineHandlers(page, '#header, #modal, #help-modal, #manual-modal, #onboard-overlay, #quick-modal')).toEqual([]);

  await page.locator('#avatar').click();
  await expect(page.locator('#help-modal')).toHaveClass(/open/);
  await page.locator('#help-modal .close-btn').click();
  await expect(page.locator('#help-modal')).not.toHaveClass(/open/);

  // An unknown action name does nothing (the attribute cannot reach arbitrary globals)
  const ran = await page.evaluate(() => {
    window.__ran = 0; window.evilFn = () => { window.__ran++; };
    const b = document.createElement('button'); b.dataset.click = 'evilFn'; document.body.append(b); b.click(); b.remove();
    return window.__ran;
  });
  expect(ran).toBe(0);
});

test('chips and role=button controls answer Space and Enter through data-keyclick', async ({ page }) => {
  await openApp(page);
  await page.evaluate(() => openQuickModal());
  const highway = page.locator('#quick-modal .qa-chip[data-tag="highway"]');
  await highway.focus(); await page.keyboard.press(' ');
  await expect(highway).toHaveAttribute('aria-checked', 'true');
  await page.keyboard.press('Enter');
  await expect(highway).toHaveAttribute('aria-checked', 'false');

  const thirty = page.locator('#quick-modal .qa-chip[data-min="30"]');
  await thirty.focus(); await page.keyboard.press('Enter');
  await expect(thirty).toHaveClass(/active/);

  await page.locator('#qa-night').focus(); await page.keyboard.press(' ');
  await expect(page.locator('#qa-night')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#qa-day')).toHaveAttribute('aria-pressed', 'false');
});

test('the manual-entry supervisor picker fills the fields on a real change event', async ({ page }) => {
  await openApp(page, { settings: { supervisors: [{ id: 'supA', name: 'Aunt Robin', license: 'L111', updatedAt: 1 }] } });
  await page.evaluate(() => openManualModal());
  await page.locator('#m-sup-pick').selectOption('supA');
  await expect(page.locator('#m-supervisor')).toHaveValue('Aunt Robin');
  await expect(page.locator('#m-license')).toHaveValue('L111');
});

test('no view, card or modal renders an inline handler', async ({ page }) => {
  await openApp(page, {
    settings: { state: 'CA', goalDate: '2027-06-01', supervisors: [{ id: 'supA', name: 'Aunt Robin', license: 'L111', updatedAt: 1 }] },
    sessions: [sess({ duration: 90, notes: 'n' }), sess({ startTime: '2026-10-02T04:00:00.000Z', duration: 45 })],
  });
  const all = [];
  for (const v of ['home', 'dashboard', 'drive', 'skills', 'history', 'settings']) {
    await page.evaluate(v => navigate(v), v);
    all.push(...await inlineHandlers(page, 'html'));
  }
  await page.evaluate(() => { openQuickModal(); });
  all.push(...await inlineHandlers(page, 'html'));
  await page.evaluate(() => { closeQuickModal(); openManualModal(); });
  all.push(...await inlineHandlers(page, 'html'));
  await page.evaluate(() => { closeManualModal(); showSessionDetail(sessions[0].id); });
  all.push(...await inlineHandlers(page, 'html'));
  await page.evaluate(() => closeModal());
  await startDriving(page);   // the live drive panel and the backfill card
  all.push(...await inlineHandlers(page, 'html'));
  expect(all).toEqual([]);
});

test('rendered-view actions: goal card, skills, history search and sort, backfill', async ({ page }) => {
  await openApp(page, {
    settings: { state: 'CA', goalDate: '2027-06-01' },
    sessions: [sess({ duration: 90, location: 'Ocean Ave' }), sess({ duration: 30, location: 'Elm St', startTime: '2026-10-03T21:00:00.000Z' })],
  });
  await page.evaluate(() => navigate('dashboard'));
  await page.locator('.goal-card-header').click();
  await expect(page.locator('#goal-body')).toBeHidden();
  await expect(page.locator('#goal-chevron')).toHaveText('▼');
  await page.locator('#goal-chevron').click();
  await expect(page.locator('#goal-body')).toBeVisible();

  await page.evaluate(() => navigate('skills'));
  const first = page.locator('.skill-btn[data-status="mastered"]').first();
  const id = await first.getAttribute('data-arg');
  await first.click();
  expect(await page.evaluate(id => skillsData[id]?.status, id)).toBe('mastered');

  await page.evaluate(() => navigate('history'));
  await page.locator('.history-search').fill('Elm');
  await expect(page.locator('.history-search')).toBeFocused();
  expect(await page.evaluate(() => historySearch)).toBe('Elm');
  await page.locator('.history-sort').selectOption({ index: 1 });
  expect(await page.evaluate(() => historySort)).toBe(await page.locator('.history-sort').inputValue());

  await startDriving(page);
  await page.locator('#backfill summary').click();
  expect(await page.evaluate(() => backfillOpen)).toBe(true);
});

test('settings actions: sync join upper-cases, hue sliders name the color, car picker answers the keyboard', async ({ page }) => {
  await openApp(page);
  await page.evaluate(() => navigate('settings'));
  await page.locator('#sync-join-input').pressSequentially('abcd');
  await expect(page.locator('#sync-join-input')).toHaveValue('ABCD');

  const hue = page.locator('.hue-slider').first();
  await hue.fill('120');
  expect(await page.evaluate(() => settings.accentHue)).toBe(120);
  await expect(hue).toHaveAttribute('aria-valuetext', await page.evaluate(() => hueToColorName(120)));

  const car = page.locator('.car-option').nth(1);
  const emoji = await car.getAttribute('data-e');
  await car.focus(); await page.keyboard.press('Enter');
  expect(await page.evaluate(() => settings.carEmoji)).toBe(emoji);

  const swatch = page.locator('.theme-swatch[data-arg="neon"]');
  await swatch.focus(); await page.keyboard.press(' ');
  expect(await page.evaluate(() => settings.vibeTheme)).toBe('neon');
});
