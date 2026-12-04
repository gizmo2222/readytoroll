// B21: no inline on*= handlers. Markup names an action (data-click and friends) that one delegated
// listener looks up in the ACTIONS allow-list, so the CSP can drop 'unsafe-inline' for scripts.
const { test, expect, openApp } = require('./helpers');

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
