// B34: post-drive reflection, the parent-teen driving agreement and the lesson plan. Reflection and agreement ride
// only in the sealed sync blob and exports: never in parentSummary or anywhere on the wire in the clear.
const { test, expect, openApp, sess, pair, readStore } = require('./helpers');

const NOW = new Date('2026-11-06T20:00:00.000Z');   // 12:00 PST on Fri 2026-11-06
const HOUR = 3600000;
const endedAgo = (h, over = {}) => sess({ startTime: new Date(NOW.getTime() - h * HOUR - 45 * 60000).toISOString(), duration: 45, ...over });
const T0 = '2026-10-01T00:00:00.000Z', T1 = '2026-10-02T00:00:00.000Z', T2 = '2026-10-03T00:00:00.000Z';

test('home asks about a drive that just ended, and Save stores the reflection on it', async ({ page }) => {
  const s = endedAgo(2, { id: 'r1' });
  await openApp(page, { clock: NOW, sessions: [s] });
  await expect(page.locator('#reflect-card')).toBeVisible();
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.locator('#toast')).toContainText('Pick a mood');
  await page.locator('#reflect-mood [data-arg="3"]').click();
  await expect(page.locator('#reflect-mood [data-arg="3"]')).toHaveAttribute('aria-checked', 'true');
  await page.fill('#reflect-well', '  Smooth stops  ');
  // A re-render (a sync pull, a timer) keeps the draft
  await page.evaluate(() => renderHome());
  await expect(page.locator('#reflect-well')).toHaveValue('  Smooth stops  ');
  await expect(page.locator('#reflect-mood .qa-chip.active')).toHaveAttribute('data-arg', '3');
  await page.fill('#reflect-work', 'Left turns');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.locator('#reflect-card')).toHaveCount(0);
  const stored = (await readStore(page, 'rtr_sessions'))[0];
  expect(stored.reflect).toEqual({ mood: 3, well: 'Smooth stops', work: 'Left turns' });
  expect(stored.updatedAt > (s.updatedAt || '')).toBe(true);
});

test('Skip hides the card for that drive only, on this device; old drives are not asked about', async ({ page }) => {
  await openApp(page, { clock: NOW, sessions: [endedAgo(1, { id: 'r2' }), endedAgo(30, { id: 'r0' })] });
  await page.getByRole('button', { name: 'Skip' }).click();
  await expect(page.locator('#reflect-card')).toHaveCount(0);
  expect((await readStore(page)).reflectSkip).toBe('r2');
  await page.evaluate(() => renderHome());
  await expect(page.locator('#reflect-card')).toHaveCount(0);
  expect(await page.evaluate(() => 'reflectSkip' in exportPayload().settings)).toBe(false);
  // A newer drive is asked about again; one that ended 13 hours ago is not
  await page.evaluate(([a]) => { sessions = newestFirst([...sessions, a]); renderHome(); }, [endedAgo(0.5, { id: 'r3' })]);
  await expect(page.locator('#reflect-card')).toBeVisible();
  await page.evaluate(([old]) => { sessions = [old]; renderHome(); }, [endedAgo(13, { id: 'r4' })]);
  await expect(page.locator('#reflect-card')).toHaveCount(0);
  // Nor while a drive is live
  await page.evaluate(([s]) => { sessions = [s]; renderHome(); }, [endedAgo(1, { id: 'r5' })]);
  await expect(page.locator('#reflect-card')).toBeVisible();
  expect(await page.evaluate(() => { activeSession = { startTime: new Date().toISOString(), route: [] }; const t = reflectTarget(); activeSession = null; return t; })).toBeNull();
});

test('the detail modal shows the reflection escaped, edits it and clears it', async ({ page }) => {
  await openApp(page, { clock: NOW, sessions: [endedAgo(40, { id: 'd1', reflect: { mood: 1, well: '<b>calm</b>', work: 'merging' } })] });
  await page.evaluate(() => showSessionDetail('d1'));
  await expect(page.locator('#detail-mood [data-arg="1"]')).toHaveClass(/active/);
  await expect(page.locator('#detail-well')).toHaveValue('<b>calm</b>');
  expect(await page.locator('#modal b').count()).toBe(0);
  await page.locator('#detail-mood [data-arg="2"]').click();
  await page.fill('#detail-work', '');
  await page.evaluate(() => saveNotes('d1'));
  expect((await readStore(page, 'rtr_sessions'))[0].reflect).toEqual({ mood: 2, well: '<b>calm</b>', work: '' });

  await page.evaluate(() => showSessionDetail('d1'));
  await page.locator('#detail-mood [data-arg="2"]').click();   // tapping the picked mood clears it
  await expect(page.locator('#detail-mood .qa-chip.active')).toHaveCount(0);
  await page.fill('#detail-well', '');
  await page.evaluate(() => saveNotes('d1'));
  expect((await readStore(page, 'rtr_sessions'))[0].reflect).toBeUndefined();
});

test('the agreement card picks rules, adds a custom one, signs, and an edit asks to sign again', async ({ page }) => {
  await openApp(page);
  await page.evaluate(() => navigate('settings'));
  const card = page.locator('#agreement-card');
  await card.getByRole('button', { name: 'Sign agreement' }).click();
  await expect(page.locator('#toast')).toContainText('at least one rule');
  await card.locator('input[data-arg="phone"]').check();
  await card.locator('input[data-arg="belts"]').check();
  await page.fill('#agr-custom-new', 'Text <i>home</i> on arrival');
  await card.getByRole('button', { name: 'Add rule' }).click();
  await expect(card.locator('.agr-custom-row')).toHaveText(/Text <i>home<\/i> on arrival/);
  expect(await card.locator('i').count()).toBe(0);
  await page.fill('#agr-teen', 'Sam Driver');
  await card.getByRole('button', { name: 'Sign agreement' }).click();
  await expect(page.locator('#toast')).toContainText('both names');
  await page.fill('#agr-adult', 'Pat Guide');
  await card.getByRole('button', { name: 'Sign agreement' }).click();
  await expect(page.locator('#agr-status')).toContainText('Signed by Sam Driver and Pat Guide');
  let a = (await readStore(page)).agreement;
  expect(a).toMatchObject({ rules: ['phone', 'belts'], custom: ['Text <i>home</i> on arrival'], teen: 'Sam Driver', adult: 'Pat Guide' });
  expect(a.signedAt).toBeTruthy();
  const at = a.updatedAt;

  await card.locator('input[data-arg="phone"]').uncheck();
  await expect(page.locator('#agr-status')).toContainText('Not signed yet');
  a = (await readStore(page)).agreement;
  expect(a.rules).toEqual(['belts']);
  expect(a.signedAt).toBe('');
  expect(a.updatedAt > at).toBe(true);
  await card.getByRole('button', { name: 'Remove rule 1' }).click();
  expect((await readStore(page)).agreement.custom).toEqual([]);
});

test('two devices share the agreement and reflections: the newer agreement edit wins', async ({ page, browser, baseURL }) => {
  const s = endedAgo(2, { id: 'sy1' });
  const { b, ctx } = await pair(browser, baseURL, page, [s], [s]);
  await page.evaluate(async () => {
    setAgreement({ rules: ['phone', 'night'], teen: 'Sam', adult: 'Pat' });
    const x = sessions.find(x => x.id === 'sy1'); x.reflect = { mood: 2, well: 'parking', work: '' }; x.updatedAt = new Date().toISOString();
    saveSessions(); await pushSync();
  });
  await b.evaluate(() => pullSync());
  expect(await b.evaluate(() => settings.agreement)).toMatchObject({ rules: ['phone', 'night'], teen: 'Sam', adult: 'Pat' });
  expect(await b.evaluate(() => sessions.find(x => x.id === 'sy1').reflect)).toEqual({ mood: 2, well: 'parking', work: '' });

  await b.evaluate(async () => { setAgreement({ rules: ['speed'] }); await pushSync(); });
  await page.evaluate(() => pullSync());
  expect(await page.evaluate(() => settings.agreement.rules)).toEqual(['speed']);
  // An older copy never overwrites a newer one
  expect(await page.evaluate(() => mergeAgreement({ rules: ['belts'], updatedAt: '2001-01-01T00:00:00.000Z' }))).toBe(false);
  await page.evaluate(() => pushSync());
  await b.evaluate(() => pullSync());
  expect(await b.evaluate(() => settings.agreement.rules)).toEqual(['speed']);
  await ctx.close();
});

test('import cleans reflections and the agreement, and merges the agreement by updatedAt', async ({ page }) => {
  await openApp(page, { settings: { agreement: { rules: ['belts'], custom: [], teen: 'A', adult: 'B', signedAt: '', updatedAt: T1 } } });
  const long = 'x'.repeat(400);
  await page.evaluate(([long, T0, T2]) => applyImport({
    settings: { agreement: { rules: ['phone', 'bogus', 'phone', 3], custom: ['one', long, 7, '  ', 'three', 'four', 'five', 'six', 'seven'],
      teen: long, adult: { x: 1 }, signedAt: 'nonsense', updatedAt: T2 } },
    sessions: [
      { id: 'i1', startTime: '2026-10-01T21:00:00.000Z', duration: 30, reflect: { mood: 5, well: long, work: 7 } },
      { id: 'i2', startTime: '2026-10-02T21:00:00.000Z', duration: 30, reflect: 'great' },
      { id: 'i3', startTime: '2026-10-03T21:00:00.000Z', duration: 30, reflect: { mood: 2 } },
      { id: 'i4', startTime: '2026-10-04T21:00:00.000Z', duration: 30, reflect: { mood: 2.5, well: '  ' } },
    ],
  }, 'merge'), [long, T0, T2]);
  const r = await page.evaluate(() => Object.fromEntries(sessions.map(s => [s.id, s.reflect])));
  expect(r.i1).toEqual({ well: 'x'.repeat(280), work: '' });
  expect(r.i2).toBeUndefined();
  expect(r.i3).toEqual({ mood: 2, well: '', work: '' });
  expect(r.i4).toBeUndefined();
  const a = (await readStore(page)).agreement;
  expect(a.rules).toEqual(['phone']);
  expect(a.custom).toEqual(['one', 'x'.repeat(120), 'three', 'four', 'five']);
  expect(a.teen).toHaveLength(60);
  expect(a.adult).toBe('');
  expect(a.signedAt).toBe('');
  expect(a.updatedAt).toBe(T2);

  // An older backup loses, in replace mode too; a non-object agreement is dropped
  await page.evaluate(T0 => applyImport({ settings: { agreement: { rules: ['speed'], updatedAt: T0 } }, sessions: [] }, 'replace'), T0);
  expect((await readStore(page)).agreement.rules).toEqual(['phone']);
  expect(await page.evaluate(() => 'agreement' in cleanImportedSettings({ agreement: 'sign here' }))).toBe(false);
  // The export carries both
  await page.evaluate(() => { sessions = [{ id: 'e1', startTime: '2026-10-05T21:00:00.000Z', duration: 20, reflect: { mood: 1, well: 'w', work: '' } }]; });
  const exp = await page.evaluate(() => exportPayload());
  expect(exp.settings.agreement.rules).toEqual(['phone']);
  expect(exp.sessions[0].reflect).toEqual({ mood: 1, well: 'w', work: '' });
});

test('no reflection or agreement text reaches the parent blob or the wire', async ({ page }) => {
  const MARK = { well: 'ReflectWellQuokka', work: 'ReflectWorkNumbat', rule: 'AgreementRuleWombat', teen: 'TeenNameBilby', adult: 'AdultNameDingo' };
  const { sync } = await openApp(page, {
    settings: { syncCode: 'ABCDEFGHJKLM', agreement: { rules: ['phone'], custom: [MARK.rule], teen: MARK.teen, adult: MARK.adult, signedAt: T0, updatedAt: T0 } },
    sessions: [sess({ id: 'p1', reflect: { mood: 3, well: MARK.well, work: MARK.work } })],
  });
  const parent = await page.evaluate(async () => {
    settings.parent = { token: toHex(randomBytes(16)), key: b64u.enc(randomBytes(32)) };
    saveSettings(); await pushSync();
    return settings.parent;
  });
  const data = await page.evaluate(async p => {
    const d = await syncCall('get', { id: p.token });
    return unseal(await importParentKey(p.key), d.blob);
  }, parent);
  const text = JSON.stringify(data);
  for (const m of [...Object.values(MARK), 'reflect', 'agreement', 'mood']) expect(text).not.toContain(m);
  const sent = sync.calls.map(c => c.raw).join('\n');
  expect(sync.calls.some(c => c.body.action === 'put')).toBe(true);
  for (const m of [...Object.values(MARK), 'reflect', 'agreement']) expect(sent).not.toContain(m);
  // ...but the sealed blob carries both for the teen's other devices
  const own = await page.evaluate(async () => {
    const { id, key } = await deriveSyncKeys(settings.syncCode);
    return unseal(key, (await syncCall('get', { id })).blob);
  });
  expect(own.agreement.custom).toEqual([MARK.rule]);
  expect(own.sessions[0].reflect.well).toBe(MARK.well);
});

test('the lesson plan shows progress from the skills and marks the next lesson', async ({ page }) => {
  const m = { status: 'mastered' };
  await openApp(page, { skills: { steering: m, braking: m, acceleration: m, parking_lot: m, turns: m, night: m, signs: { status: 'in_progress' } } });
  // Every skill belongs to exactly one lesson
  expect(await page.evaluate(() => {
    const ids = LESSONS.flatMap(l => l.skills);
    return { n: LESSONS.length, dup: ids.length !== new Set(ids).size, missing: SKILLS.filter(s => !ids.includes(s.id)).length, unknown: ids.filter(id => !SKILLS.some(s => s.id === id)).length };
  })).toEqual({ n: 8, dup: false, missing: 0, unknown: 0 });
  await page.evaluate(() => navigate('skills'));
  const card = page.locator('#lessons-card');
  await expect(card.locator('li.lesson')).toHaveCount(8);
  await expect(card.locator('[data-lesson="lot"]')).toHaveClass(/lesson-done/);
  await expect(card.locator('[data-lesson="lot"] .lesson-frac')).toHaveText('4/4');
  await expect(card.locator('[data-lesson="night"]')).toHaveClass(/lesson-done/);
  const next = card.locator('[data-lesson="streets"]');
  await expect(next).toHaveClass(/lesson-next/);
  await expect(next).toHaveAttribute('aria-current', 'step');
  await expect(next.locator('.lesson-frac')).toHaveText('1/4');
  await expect(card).toContainText('Up next: lesson 2');
  // Mastering the rest of lesson 2 moves the marker on
  for (const id of ['intersections', 'signs', 'scanning']) await page.evaluate(id => setSkill(id, 'mastered'), id);
  await expect(card.locator('.lesson-next')).toHaveAttribute('data-lesson', 'turnaround');
  await page.evaluate(() => { for (const s of SKILLS) skillsData[s.id] = { status: 'mastered' }; renderSkills(); });
  await expect(card.locator('.lesson-next')).toHaveCount(0);
  await expect(card).toContainText('Every lesson done');
});
