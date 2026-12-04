// Per-state rules beyond total and night hours: Texas category tags and Michigan checkpoints.
const { test, expect, openApp, sess } = require('./helpers');

const chipTags = (page, box) => page.evaluate(box =>
  [...document.querySelectorAll(`#${box} [data-tag]`)].map(c => c.dataset.tag), box);

test('category tags show in quick add and manual only when the state has categories', async ({ page }) => {
  await openApp(page);
  await page.evaluate(() => openQuickModal());
  expect(await chipTags(page, 'qa-tag-chips')).not.toContain('observation');
  await page.evaluate(() => { closeQuickModal(); openManualModal(); });
  expect(await chipTags(page, 'm-tags')).not.toContain('instruction');
  await page.evaluate(() => { settings.state = 'TX'; closeManualModal(); openQuickModal(); });
  const qa = await chipTags(page, 'qa-tag-chips');
  expect(qa).toEqual(expect.arrayContaining(['highway', 'observation', 'instruction']));
  expect(qa.filter(t => t === 'observation')).toHaveLength(1);   // reopening does not duplicate chips
  await page.evaluate(() => { closeQuickModal(); openManualModal(); });
  expect(await chipTags(page, 'm-tags')).toEqual(expect.arrayContaining(['observation', 'instruction']));
  const chip = page.locator('#m-tags [data-tag="observation"]');
  await expect(chip).toHaveAttribute('role', 'checkbox');
  await chip.focus();
  await page.keyboard.press('Enter');
  await expect(chip).toHaveAttribute('aria-checked', 'true');
});

test('a category-tagged drive counts toward its category only', async ({ page }) => {
  await openApp(page, { settings: { state: 'TX' }, sessions: [
    sess({ duration: 120 }),
    sess({ duration: 90, tags: ['observation'], nightMin: 90, isNight: true }),
    sess({ duration: 60, tags: ['instruction', 'city'] }),
  ] });
  const t = await page.evaluate(() => getTotals());
  expect(t.totalHours).toBeCloseTo(2, 6);
  expect(t.nightHours).toBe(0);
  expect(t.categoryHours.observation).toBeCloseTo(1.5, 6);
  expect(t.categoryHours.instruction).toBeCloseTo(1, 6);
  expect(t.sessions).toBe(3);
  await page.evaluate(() => navigate('dashboard'));
  const card = page.locator('#category-card');
  await expect(card.locator('[data-rule="observation"]')).toContainText('In-car observation 1.5h / 7h');
  await expect(card.locator('[data-rule="instruction"]')).toContainText('Behind-the-wheel instruction 1.0h / 7h');
  await expect(page.locator('#checkpoint-card')).toHaveCount(0);
  // the category hours are still owed, so the requirement is not met even with practice hours done
  const met = await page.evaluate(() => progressLeft(getReqs(), { totalHours: 30, nightHours: 10, inclementHours: 0, categoryHours: { observation: 7 } }));
  expect(met.categoryLeft).toBe(7);
  expect(met.allMet).toBe(false);
});

test('a quick-add drive tagged for a category saves the tag and stays out of practice hours', async ({ page }) => {
  await openApp(page, { settings: { state: 'TX' } });
  const r = await page.evaluate(() => {
    openQuickModal();
    document.querySelector('#qa-tag-chips [data-tag="instruction"]').click();
    saveQuickDrive();
    return { tags: sessions[0].tags, totals: getTotals() };
  });
  expect(r.tags).toEqual(['instruction']);
  expect(r.totals.totalHours).toBe(0);
  expect(r.totals.categoryHours.instruction).toBeCloseTo(1, 6);
});

test('Michigan shows the next checkpoint with its progress and a met one as done', async ({ page }) => {
  await openApp(page, { settings: { state: 'MI' }, sessions: [sess({ duration: 600 })] });
  await page.evaluate(() => navigate('dashboard'));
  const card = page.locator('#checkpoint-card');
  await expect(card).toContainText('Next checkpoint: Before Segment 2');
  await expect(card.locator('[data-rule="cp-total"]')).toContainText('Total 10.0h / 30h');
  await expect(card.locator('[data-rule="cp-night"]')).toContainText('Night 0.0h / 2h');
  await expect(card.locator('.checkpoint-done')).toHaveCount(0);
  await page.evaluate(() => navigate('home'));
  await expect(page.locator('#home-checkpoint')).toContainText('Before Segment 2: 10.0 / 30 hrs');

  await page.evaluate(() => {
    sessions.push(Object.assign({}, sessions[0], { id: 'more', duration: 1200, nightMin: 180, nightSrc: 'manual', isNight: false }));
    saveSessions(); navigate('dashboard');
  });
  await expect(card).toContainText('Next checkpoint: Before the road test');
  await expect(card.locator('[data-rule="cp-total"]')).toContainText('Total 30.0h / 50h');
  await expect(card.locator('.checkpoint-done')).toContainText('Before Segment 2: 30 hrs, 2 at night');
  await page.evaluate(() => navigate('home'));
  await expect(page.locator('#home-checkpoint')).toContainText('Before the road test');
  await expect(page.locator('#home-checkpoint .checkpoint-done')).toContainText('Before Segment 2 done');
});

test('states without these rules show no checkpoint or category cards', async ({ page }) => {
  await openApp(page, { sessions: [sess({ duration: 60 })] });
  await page.evaluate(() => navigate('dashboard'));
  await expect(page.locator('#checkpoint-card')).toHaveCount(0);
  await expect(page.locator('#category-card')).toHaveCount(0);
  await expect(page.locator('#home-checkpoint')).toHaveCount(0);
});

test('the Ohio and Texas goal sentences state the rule', async ({ page }) => {
  await openApp(page, { settings: { state: 'OH' } });
  expect(await page.evaluate(() => goalSentence(getReqs()))).toContain('Night hours start 30 minutes after sunset');
  const tx = await page.evaluate(() => { settings.state = 'TX'; return goalSentence(getReqs()); });
  expect(tx).toContain('7 hours in-car observation');
  expect(tx).toContain('Night hours start at sunset');
});
