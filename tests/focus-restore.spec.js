// B31: setters that re-render keep focus, caret and unsaved typing (keepUiState).
const { test, expect, openApp, sess } = require('./helpers');

async function openSettings(page, opts = {}) {
  await openApp(page, opts);
  await page.evaluate(() => { navigate('settings'); renderSettings(); });
  await expect(page.locator('#s-state')).toBeVisible();
}
const focusedId = page => page.evaluate(() => document.activeElement && document.activeElement.id);

test('typing, focus and the caret survive a theme change re-render', async ({ page }) => {
  await openSettings(page);
  const name = page.locator('#s-name');
  await name.fill('Riley');
  await page.keyboard.press('ArrowLeft');
  // the change handler must run before the render, not during the innerHTML swap
  await page.evaluate(() => { window._chg = []; document.addEventListener('change', e => _chg.push(e.target.isConnected), true); });
  await page.evaluate(() => setVibeTheme('dark'));
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(name).toHaveValue('Riley');
  expect(await focusedId(page)).toBe('s-name');
  expect(await page.evaluate(() => [document.activeElement.selectionStart, document.activeElement.selectionEnd])).toEqual([4, 4]);
  expect(await page.evaluate(() => _chg)).toEqual([true]);
  // committed as a blur would: saved once, and the new field shows the saved value
  expect(await page.evaluate(() => settings.driverName)).toBe('Riley');
  expect(await name.evaluate(el => el.defaultValue)).toBe('Riley');
  await page.evaluate(() => setFontSize('large'));
  await page.evaluate(() => setCarEmoji('🚙'));
  await expect(name).toHaveValue('Riley');
  expect(await focusedId(page)).toBe('s-name');
});

test('typing in fields that are not focused also survives', async ({ page }) => {
  await openSettings(page);
  await page.locator('#s-name').fill('Sam');
  await page.locator('#s-car-nick').evaluate(el => { el.value = 'Betty'; });
  await page.evaluate(() => renderSettings());
  await expect(page.locator('#s-name')).toHaveValue('Sam');
  await expect(page.locator('#s-car-nick')).toHaveValue('Betty');
});

test('a re-render that changed the stored value wins over unsaved typing', async ({ page }) => {
  await openSettings(page);
  await page.locator('#s-car-nick').evaluate(el => { el.value = 'Betty'; });
  await page.locator('#s-name').evaluate(el => { el.value = 'Riley'; });
  // as a sync pull or Clear all would: one stored value changes under its field, the other does not
  await page.evaluate(() => { settings.carNickname = 'Herbie'; renderSettings(); });
  await expect(page.locator('#s-car-nick')).toHaveValue('Herbie');
  await expect(page.locator('#s-name')).toHaveValue('Riley');
  expect(await page.evaluate(() => settings.driverName)).toBe('Jamie');
});

test('keyboard Enter on a theme swatch, car option and font button keeps focus on that control', async ({ page }) => {
  await openSettings(page);
  const swatch = page.locator('.theme-swatch[data-arg="neon"]');
  await swatch.focus(); await page.keyboard.press('Enter');
  await expect(page.locator('.theme-swatch[data-arg="neon"]')).toHaveClass(/active/);
  await expect(page.locator('.theme-swatch[data-arg="neon"]')).toBeFocused();
  // a second key press works straight away on the new swatch row
  await page.keyboard.press('Shift+Tab'); await page.keyboard.press('Enter');
  await expect(page.locator('.theme-swatch.active')).not.toHaveAttribute('data-arg', 'neon');

  const car = page.locator('.car-option').nth(2);
  const e = await car.getAttribute('data-e');
  await car.focus(); await page.keyboard.press('Enter');
  await expect(page.locator(`.car-option[data-e="${e}"]`)).toHaveClass(/active/);
  await expect(page.locator(`.car-option[data-e="${e}"]`)).toBeFocused();

  await page.locator('.font-size-btn[data-arg="large"]').focus(); await page.keyboard.press('Enter');
  await expect(page.locator('.font-size-btn[data-arg="large"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.font-size-btn[data-arg="large"]')).toBeFocused();
});

test('history filter chips and sort keep focus after re-render', async ({ page }) => {
  await openApp(page, { sessions: [sess(), sess({ isNight: true, nightMinutes: 30 })] });
  await page.evaluate(() => navigate('history'));
  await page.locator('.filter-chip[data-arg="night"]').focus(); await page.keyboard.press('Enter');
  await expect(page.locator('.filter-chip[data-arg="night"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.filter-chip[data-arg="night"]')).toBeFocused();
  await page.locator('.history-sort').focus();
  await page.locator('.history-sort').selectOption('oldest');
  await expect(page.locator('.history-sort')).toBeFocused();
});

test('no focus is moved when it sat outside the re-rendered view', async ({ page }) => {
  await openSettings(page);
  await page.locator('#nav button').first().focus();
  const before = await page.evaluate(() => document.activeElement.outerHTML);
  await page.evaluate(() => renderSettings());
  expect(await page.evaluate(() => document.activeElement.outerHTML)).toBe(before);
});
