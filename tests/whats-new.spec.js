// B46: a "What's new" list at the top of Help, from WHATS_NEW, with the running version. No contact line yet.
const { test, expect, openApp } = require('./helpers');

test('Help opens with What\'s new: the version, newest first, each naming what was asked for', async ({ page }) => {
  await openApp(page);
  const version = await page.evaluate(() => APP_VERSION);
  await page.evaluate(() => openHelp());
  const card = page.locator('#help-whats-new');
  await expect(card).toBeVisible();
  await expect(card).toContainText(`You have ReadyToRoll${version ? ' v' + version : ''}.`);
  const items = card.locator('li');
  const list = await page.evaluate(() => WHATS_NEW);
  await expect(items).toHaveCount(list.length);
  expect(list.length).toBeGreaterThanOrEqual(5);
  expect(list.length).toBeLessThanOrEqual(12);
  const dates = list.map(w => w.date);
  expect([...dates].sort().reverse()).toEqual(dates);
  for (const w of list) { expect(w.asked.length).toBeGreaterThan(3); expect(w.date).toMatch(/^\d{4}-\d\d-\d\d$/); }
  await expect(items.first().locator('strong')).toHaveText(list[0].asked);
  await expect(items.first()).toContainText(list[0].text);
  // The section title comes before the Home Tab section, and Help still closes with Escape
  const titles = await page.locator('#help-modal .section-title').allTextContents();
  expect(titles[0]).toBe("What's new");
  await page.keyboard.press('Escape');
  await expect(page.locator('#help-modal')).not.toHaveClass(/open/);
});

test('What\'s new escapes its text and has no contact line yet', async ({ page }) => {
  await openApp(page);
  await page.evaluate(() => { WHATS_NEW.unshift({ date: '2026-12-09', asked: '<b>x</b>', text: '<img src=x>' }); openHelp(); });
  const html = await page.locator('#help-whats-new').innerHTML();
  expect(html).toContain('&lt;b&gt;x&lt;/b&gt;');
  expect(html).not.toContain('<img');
  expect(html).not.toMatch(/mailto:|@/);
});
