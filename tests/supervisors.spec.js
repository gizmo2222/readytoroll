// Saved supervisors (B5): the settings card, the pickers in manual entry, quick add and drive idle,
// the two-device merge, import validation, and that no supervisor detail reaches the parent or the wire.
const { test, expect, openApp, sess, pair, readStore, startDriving, drive } = require('./helpers');

const NOW = new Date('2026-11-06T20:00:00.000Z');   // 12:00 PST on Fri 2026-11-06
const T0 = '2026-10-01T00:00:00.000Z', T1 = '2026-10-02T00:00:00.000Z', T2 = '2026-10-03T00:00:00.000Z';
const SUPS = [
  { id: 'supA', name: 'Aunt Robin', license: 'L111', updatedAt: T0 },
  { id: 'supB', name: 'Coach Tess', license: '', updatedAt: T0 },
];
const sups = page => page.evaluate(() => settings.supervisors);

test('the settings card adds, renames and removes a supervisor, escaping the name', async ({ page }) => {
  await openApp(page);
  await page.evaluate(() => navigate('settings'));
  await expect(page.locator('#sup-empty')).toBeVisible();
  await page.fill('#sup-new-name', 'Coach <i>Tess</i>');
  await page.fill('#sup-new-license', 'D777');
  await page.getByRole('button', { name: 'Add supervisor' }).click();
  await expect(page.locator('#sup-list .sup-name')).toHaveText('👤 Coach <i>Tess</i>');
  expect(await page.locator('#sup-list i').count()).toBe(0);
  let stored = (await readStore(page)).supervisors;
  expect(stored).toHaveLength(1);
  expect(stored[0]).toMatchObject({ name: 'Coach <i>Tess</i>', license: 'D777' });
  expect(stored[0].id).toMatch(/^[A-Za-z0-9_-]{1,40}$/);

  // A duplicate name (any case) is refused
  await page.fill('#sup-new-name', 'coach <i>tess</i>');
  await page.getByRole('button', { name: 'Add supervisor' }).click();
  await expect(page.locator('#toast')).toContainText('already on the list');
  expect(await sups(page)).toHaveLength(1);

  await page.getByRole('button', { name: 'Edit Coach <i>Tess</i>' }).click();
  await page.fill('#sup-edit-name', 'Coach Tessa');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.locator('#sup-list .sup-name')).toHaveText('👤 Coach Tessa');
  const addedAt = stored[0].updatedAt;
  stored = (await readStore(page)).supervisors;
  expect(stored[0].name).toBe('Coach Tessa');
  expect(stored[0].updatedAt > addedAt).toBe(true);

  await page.getByRole('button', { name: 'Remove Coach Tessa' }).click();
  await expect(page.locator('#sup-empty')).toBeVisible();
  stored = (await readStore(page)).supervisors;
  expect(stored).toHaveLength(1);   // kept as a tombstone so sync can't bring it back
  expect(stored[0]).toMatchObject({ name: 'Coach Tessa', removed: true });
  expect(await page.evaluate(() => liveSupervisors().length)).toBe(0);
});

test('manual entry: picking fills the fields, a new name is added, a known one (any case) reuses its id', async ({ page }) => {
  await openApp(page, { clock: NOW, settings: { supervisors: SUPS } });
  const save = (pick, typed) => page.evaluate(([pick, typed]) => {
    openManualModal();
    const sel = document.getElementById('m-sup-pick');
    sel.value = pick; sel.dispatchEvent(new Event('change', { bubbles: true }));
    const filled = [document.getElementById('m-supervisor').value, document.getElementById('m-license').value];
    if (typed != null) document.getElementById('m-supervisor').value = typed;
    const set = (id, v) => { document.getElementById(id).value = v; };
    set('m-date', '2026-11-05'); set('m-start', '13:00'); set('m-end', '14:00');
    saveManualDrive();
    const s = sessions[sessions.length - 1];
    return { filled, s: { supervisorId: s.supervisorId, supervisor: s.supervisor, supervisorLicense: s.supervisorLicense } };
  }, [pick, typed]);

  await page.evaluate(() => openManualModal());
  await expect(page.locator('#m-sup-pick-group')).toBeVisible();
  await expect(page.locator('label[for="m-sup-pick"]')).toHaveText('Supervisor');
  await page.evaluate(() => closeManualModal());

  const a = await save('supA');
  expect(a.filled).toEqual(['Aunt Robin', 'L111']);
  expect(a.s).toEqual({ supervisorId: 'supA', supervisor: 'Aunt Robin', supervisorLicense: 'L111' });

  const b = await save('', 'Uncle Bram');
  const added = (await sups(page)).find(s => s.name === 'Uncle Bram');
  expect(added).toBeTruthy();
  expect(b.s.supervisorId).toBe(added.id);
  expect(b.s.supervisor).toBe('Uncle Bram');

  const c = await save('', 'aunt robin');
  expect(c.s.supervisorId).toBe('supA');
  expect(await sups(page)).toHaveLength(3);
  // The next new entry preselects the last supervisor used
  expect(await page.evaluate(() => { openManualModal(); return document.getElementById('m-sup-pick').value; })).toBe('supA');
});

test('quick add shows the chip row, preselects the last supervisor and saves the pick', async ({ page }) => {
  await openApp(page, { clock: NOW, settings: { supervisors: SUPS, lastSupervisorId: 'supB' } });
  await page.evaluate(() => openQuickModal());
  await expect(page.locator('#qa-sup-wrap')).toBeVisible();
  await expect(page.locator('#qa-sup-chips')).toHaveAttribute('aria-labelledby', 'qa-sup-label');
  await expect(page.locator('#qa-sup-chips .qa-chip.active')).toHaveAttribute('data-id', 'supB');
  const box = await page.locator('#qa-sup-chips .qa-chip').first().boundingBox();
  expect(box.height).toBeGreaterThanOrEqual(44);
  await page.locator('#qa-sup-chips [data-id="supA"]').click();
  await expect(page.locator('#qa-sup-chips [data-id="supA"]')).toHaveAttribute('aria-checked', 'true');
  const s = await page.evaluate(() => { saveQuickDrive(); return sessions[sessions.length - 1]; });
  expect(s).toMatchObject({ supervisorId: 'supA', supervisor: 'Aunt Robin', supervisorLicense: 'L111' });
  expect((await readStore(page)).lastSupervisorId).toBe('supA');

  // "No one" saves a drive without a supervisor
  await page.evaluate(() => openQuickModal());
  await page.locator('#qa-sup-chips [data-id=""]').click();
  const n = await page.evaluate(() => { saveQuickDrive(); return sessions[sessions.length - 1]; });
  expect(n.supervisorId).toBeUndefined();
  expect(n.supervisor).toBe('');
});

test('quick add hides the chip row when there are no supervisors', async ({ page }) => {
  await openApp(page, { clock: NOW });
  await page.evaluate(() => openQuickModal());
  await expect(page.locator('#qa-sup-wrap')).toBeHidden();
});

test('a supervisor picked on the idle drive screen reaches the saved drive', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-01T18:00:00.000Z'), settings: { supervisors: SUPS } });
  await page.evaluate(() => navigate('drive'));
  await expect(page.locator('#drive-sup')).toBeVisible();
  await expect(page.locator('#drive-sup-chips .qa-chip.active')).toHaveAttribute('data-id', '');
  await page.locator('#drive-sup-chips [data-id="supA"]').click();
  expect((await readStore(page)).lastSupervisorId).toBe('supA');
  await startDriving(page);
  expect(await page.evaluate(() => activeSession.supervisorId)).toBe('supA');
  await drive(page, 3, { firstStep: 1 });
  await page.evaluate(() => { stopDrive(); });
  const stored = await readStore(page, 'rtr_sessions');
  expect(stored).toHaveLength(1);
  expect(stored[0]).toMatchObject({ supervisorId: 'supA', supervisor: 'Aunt Robin', supervisorLicense: 'L111' });
  // Back on the idle screen the pick is remembered
  await page.evaluate(() => navigate('drive'));
  await expect(page.locator('#drive-sup-chips .qa-chip.active')).toHaveAttribute('data-id', 'supA');
});

test('two devices merge the list: an add, a rename and a removal all reach the other', async ({ page, browser, baseURL }) => {
  const { b, ctx } = await pair(browser, baseURL, page);
  const id = await page.evaluate(async () => { const s = addSupervisor('Coach Lee', 'L9'); await pushSync(); return s.id; });
  await b.evaluate(() => pullSync());
  expect(await b.evaluate(() => liveSupervisors().map(s => s.name))).toEqual(['Coach Lee']);

  await b.evaluate(async id => { updateSupervisor(id, 'Coach Leigh', 'L9'); await pushSync(); }, id);
  await page.evaluate(() => pullSync());
  expect(await page.evaluate(() => liveSupervisors().map(s => s.name))).toEqual(['Coach Leigh']);

  // A also adds one while B removes the first: both survive the merge
  await page.evaluate(async () => { addSupervisor('Aunt Robin'); await pushSync(); });
  await b.evaluate(async id => { removeSupervisor(id); await pushSync(); }, id);
  await page.evaluate(() => pullSync());
  await b.evaluate(() => pullSync());
  for (const p of [page, b]) {
    expect(await p.evaluate(() => liveSupervisors().map(s => s.name))).toEqual(['Aunt Robin']);
    expect(await p.evaluate(id => supList().find(s => s.id === id).removed, id)).toBe(true);
  }
  // A pushing again must not bring the removed one back
  await page.evaluate(() => pushSync());
  await b.evaluate(() => pullSync());
  expect(await b.evaluate(() => liveSupervisors().map(s => s.name))).toEqual(['Aunt Robin']);
  await ctx.close();
});

test('import validates supervisor entries and merges them by updatedAt', async ({ page }) => {
  await openApp(page, { settings: { supervisors: [...SUPS, { id: 'supC', name: 'Gran Ada', license: '', updatedAt: T2 }] } });
  const long = 'N'.repeat(300), lic = 'X'.repeat(100);
  await page.evaluate(([T1, long, lic]) => applyImport({
    settings: { supervisors: [
      { id: 'supA', name: 'Aunt Robin R.', license: 'L222', updatedAt: T1 },   // newer: wins
      { id: 'supC', name: 'Old Gran', license: '', updatedAt: T1 },           // older: loses
      { id: 'supD', name: long, license: lic, updatedAt: T1 },
      { id: 'bad id!', name: 'Bad Id', updatedAt: T1 },
      { id: 'supE', name: '   ', updatedAt: T1 },
      'nonsense', null, { name: 'No Id' },
    ] },
    sessions: [
      { id: 'i1', startTime: '2026-10-01T21:00:00.000Z', duration: 30, supervisorId: '../etc', supervisor: 'Someone' },
      { id: 'i2', startTime: '2026-10-02T21:00:00.000Z', duration: 30, supervisorId: 'supA', supervisor: 'Aunt Robin' },
    ],
  }, 'merge'), [T1, long, lic]);
  const list = await sups(page);
  const by = Object.fromEntries(list.map(s => [s.id, s]));
  expect(Object.keys(by).sort()).toEqual(['supA', 'supB', 'supC', 'supD']);
  expect(by.supA).toMatchObject({ name: 'Aunt Robin R.', license: 'L222' });
  expect(by.supC.name).toBe('Gran Ada');
  expect(by.supD.name).toHaveLength(80);
  expect(by.supD.license).toHaveLength(40);
  const s = await page.evaluate(() => Object.fromEntries(sessions.map(s => [s.id, s.supervisorId])));
  expect(s).toEqual({ i1: undefined, i2: 'supA' });

  // Replace mode merges the list too, so a backup never wipes a supervisor added since
  await page.evaluate(() => applyImport({ settings: { supervisors: [{ id: 'supZ', name: 'Uncle Bram', updatedAt: '2026-10-04T00:00:00.000Z' }] }, sessions: [] }, 'replace'));
  expect((await sups(page)).map(s => s.id).sort()).toEqual(['supA', 'supB', 'supC', 'supD', 'supZ']);
  expect((await readStore(page)).supervisors).toHaveLength(5);
});

test('no supervisor name or license reaches the parent blob or the wire', async ({ page }) => {
  const MARK = { name: 'Supervisor Quimby', license: 'Q9988776', other: 'Mentor Okafor' };
  const { sync } = await openApp(page, {
    settings: { syncCode: 'ABCDEFGHJKLM', supervisors: [
      { id: 'supQ', name: MARK.name, license: MARK.license, updatedAt: T0 },
      { id: 'supO', name: MARK.other, license: '', updatedAt: T0, removed: true },
    ] },
    sessions: [sess({ id: 'p1', supervisorId: 'supQ', supervisor: MARK.name, supervisorLicense: MARK.license })],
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
  for (const m of [MARK.name, MARK.license, MARK.other, 'supQ', 'supO', 'supervisor']) expect(text).not.toContain(m);
  const sent = sync.calls.map(c => c.raw).join('\n');
  expect(sync.calls.some(c => c.body.action === 'put')).toBe(true);
  for (const m of [MARK.name, MARK.license, MARK.other, 'supQ', 'supervisors']) expect(sent).not.toContain(m);
});
