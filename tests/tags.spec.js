// Road-type and professional-lesson tags (B11): chips in manual and quick add, and a tag editor on saved drives.
const { test, expect, openApp, sess, readStore: read } = require('./helpers');

const chipTags = (page, box) => page.evaluate(box =>
  [...document.querySelectorAll(`#${box} [data-tag]`)].map(c => c.dataset.tag), box);

test('manual and quick add offer the road types and a professional lesson', async ({ page }) => {
  await openApp(page);
  await page.evaluate(() => openQuickModal());
  expect(await chipTags(page, 'qa-tag-chips')).toEqual(expect.arrayContaining(['highway', 'city', 'rural', 'parking', 'lesson']));
  await page.locator('#qa-tag-chips [data-tag="lesson"]').click();
  await page.locator('#qa-tag-chips [data-tag="highway"]').click();
  await page.evaluate(() => saveQuickDrive());
  const saved = (await read(page, 'rtr_sessions'))[0];
  expect(saved.tags).toEqual(expect.arrayContaining(['lesson', 'highway']));
  await page.evaluate(() => openManualModal());
  expect(await chipTags(page, 'm-tags')).toEqual(expect.arrayContaining(['highway', 'city', 'rural', 'parking', 'lesson']));
  await expect(page.locator('#m-tags [data-tag="lesson"]')).toHaveText('🎓 Pro lesson');
});

test('a saved GPS drive can be tagged from its detail sheet', async ({ page }) => {
  await openApp(page, { sessions: [sess({ id: 'g1', tags: [], notes: 'n' })], clock: new Date('2026-10-05T12:00:00.000Z') });
  await page.evaluate(() => showSessionDetail('g1'));
  const box = page.locator('#detail-tags');
  await expect(box).toHaveAttribute('role', 'group');
  expect(await chipTags(page, 'detail-tags')).not.toContain('observation');   // no category chips outside category states
  await box.locator('[data-tag="city"]').click();
  const lesson = box.locator('[data-tag="lesson"]');
  await lesson.focus();
  await page.keyboard.press(' ');
  await expect(lesson).toHaveAttribute('aria-checked', 'true');
  await page.locator('#modal-save-btn').click();
  await expect(page.locator('#toast')).toContainText('Drive saved');
  const stored = (await read(page, 'rtr_sessions'))[0];
  expect(stored.tags).toEqual(['city', 'lesson']);
  expect(stored.notes).toBe('n');
  expect(Date.parse(stored.updatedAt)).toBeGreaterThanOrEqual(Date.parse('2026-10-05T12:00:00.000Z'));
  await page.evaluate(() => showSessionDetail('g1'));
  await expect(page.locator('#detail-tags [data-tag="city"]')).toHaveClass(/active/);
  await page.locator('#detail-tags [data-tag="city"]').click();
  await page.locator('#modal-save-btn').click();
  expect((await read(page, 'rtr_sessions'))[0].tags).toEqual(['lesson']);
});

test('the detail editor keeps a category tag and shows it ticked', async ({ page }) => {
  await openApp(page, { settings: { state: 'TX' }, sessions: [sess({ id: 'c1', tags: ['observation', 'rural'] })] });
  await page.evaluate(() => showSessionDetail('c1'));
  await expect(page.locator('#detail-tags [data-tag="observation"]')).toHaveAttribute('aria-checked', 'true');
  await expect(page.locator('#detail-tags [data-tag="instruction"]')).toHaveAttribute('aria-checked', 'false');
  expect((await chipTags(page, 'detail-tags')).filter(t => t === 'observation')).toHaveLength(1);
  await page.locator('#modal-save-btn').click();
  expect((await read(page, 'rtr_sessions'))[0].tags.sort()).toEqual(['observation', 'rural']);
});

test('unknown tags survive a detail save', async ({ page }) => {
  await openApp(page, { sessions: [sess({ id: 'u1', tags: ['highway'] })] });
  await page.evaluate(() => { sessions[0].tags.push('future'); showSessionDetail('u1'); });
  await expect(page.locator('#modal-body .session-tag')).toHaveText('future');
  await page.locator('#modal-save-btn').click();
  expect((await read(page, 'rtr_sessions'))[0].tags).toEqual(['future', 'highway']);
});
