// B48: a drive that overlaps another by more than half of the shorter one (two phones logging the same drive)
// is flagged, never blocked: a toast on save, edit, import and sync, a badge in History and a line in the detail.
const { test, expect, openApp, sess, manual } = require('./helpers');

const spyToasts = page => page.evaluate(() => { window.__toasts = []; const t = window.toast; window.toast = (m, ...r) => { window.__toasts.push(m); return t(m, ...r); }; });
const toasts = page => page.evaluate(() => window.__toasts.filter(m => !/unlocked/.test(m)));   // milestone toasts aside
const BASE = () => [sess({ id: 'a', startTime: '2026-10-01T21:00:00.000Z', duration: 60 })];   // 2:00-3:00 PM in Los Angeles

test('overlapMap flags more than half of the shorter drive, not half, not back-to-back', async ({ page }) => {
  await openApp(page, { sessions: [] });
  const r = await page.evaluate(() => {
    const d = (id, start, duration) => ({ id, startTime: start, duration });
    const pairs = (list) => [...overlapMap(list).entries()].map(([k, v]) => k + '>' + v.id).sort();
    return {
      same: pairs([d('a', '2026-10-01T21:00:00Z', 60), d('b', '2026-10-01T21:02:00Z', 58)]),
      half: pairs([d('a', '2026-10-01T21:00:00Z', 60), d('b', '2026-10-01T21:30:00Z', 60)]),
      most: pairs([d('a', '2026-10-01T21:00:00Z', 60), d('b', '2026-10-01T21:29:00Z', 60)]),
      inside: pairs([d('a', '2026-10-01T20:00:00Z', 180), d('b', '2026-10-01T21:00:00Z', 20)]),
      back: pairs([d('a', '2026-10-01T21:00:00Z', 60), d('b', '2026-10-01T22:00:00Z', 60)]),
      bad: pairs([d('a', 'nope', 60), d('b', '2026-10-01T21:00:00Z', 0), d('c', '2026-10-01T21:00:00Z', 30)]),
      three: pairs([d('a', '2026-10-01T21:00:00Z', 60), d('b', '2026-10-01T21:05:00Z', 60), d('c', '2026-10-01T23:00:00Z', 30)]),
    };
  });
  expect(r.same).toEqual(['a>b', 'b>a']);
  expect(r.half).toEqual([]);
  expect(r.most).toEqual(['a>b', 'b>a']);
  expect(r.inside).toEqual(['a>b', 'b>a']);
  expect(r.back).toEqual([]);
  expect(r.bad).toEqual([]);
  expect(r.three).toEqual(['a>b', 'b>a']);
});

test('a manual drive over a saved one is kept, warned about, badged in History, and the detail opens the other drive', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-05T18:00:00Z'), sessions: BASE() });
  await spyToasts(page);
  const r = await manual(page, { date: '2026-10-01', start: '14:10', end: '15:05' });
  expect(r.added).toBe(1);
  expect(await toasts(page)).toEqual(['Drive added', 'This drive overlaps your Oct 1 2:00 PM drive. If two phones logged it, delete one in History.'.replace('Oct 1', await page.evaluate(() => fmtDate('2026-10-01T21:00:00.000Z')))]);
  expect(await page.evaluate(() => sessions.length)).toBe(2);
  await page.evaluate(() => navigate('history'));
  await expect(page.locator('#history-view .overlap-badge')).toHaveCount(2);
  await page.evaluate(() => showSessionDetail(sessions.find(s => s.id !== 'a').id));
  const note = page.locator('#d-overlap');
  await expect(note).toContainText('More than half of this drive overlaps your');
  await expect(note).toContainText('your hours count both');
  await note.getByRole('button', { name: 'Open that drive' }).click();
  await expect(page.locator('#modal')).toHaveClass(/open/);
  await expect(page.locator('#d-overlap')).toContainText('2:10 PM');
});

test('a drive that does not overlap gets no warning, badge or detail line', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-05T18:00:00Z'), sessions: BASE() });
  await spyToasts(page);
  await manual(page, { date: '2026-10-01', start: '15:00', end: '16:00' });
  expect(await toasts(page)).toEqual(['Drive added']);
  await page.evaluate(() => navigate('history'));
  await expect(page.locator('.overlap-badge')).toHaveCount(0);
  await page.evaluate(() => showSessionDetail('a'));
  await expect(page.locator('#d-overlap')).toHaveCount(0);
});

test('editing a drive onto another one warns', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-05T18:00:00Z'), sessions: [...BASE(), sess({ id: 'b', startTime: '2026-10-02T21:00:00.000Z', duration: 60 })] });
  await spyToasts(page);
  const r = await page.evaluate(() => {
    openManualModal('b');
    document.getElementById('m-date').value = '2026-10-01'; document.getElementById('m-start').value = '14:00'; document.getElementById('m-end').value = '15:00';
    saveManualDrive(); return window.__toasts.filter(m => !/unlocked/.test(m));
  });
  expect(r[0]).toBe('Drive updated');
  expect(r[1]).toMatch(/^This drive overlaps your /);
});

test('sync bringing in the same drive from another phone warns once, and a later pull with nothing new does not', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-05T18:00:00Z'), sessions: BASE() });
  await spyToasts(page);
  const other = sess({ id: 'z', startTime: '2026-10-01T21:01:00.000Z', duration: 58 });
  await page.evaluate(o => mergeSyncData({ sessions: [o] }), other);
  expect(await toasts(page)).toEqual(['Synced — 1 new drive added', expect.stringMatching(/^This drive overlaps your /)]);
  await page.evaluate(o => mergeSyncData({ sessions: [o] }), other);
  expect((await toasts(page)).length).toBe(2);
  expect(await page.evaluate(() => sessions.length)).toBe(2);
});

test('a merge import with overlapping drives warns with a count', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-05T18:00:00Z'), sessions: BASE() });
  await spyToasts(page);
  const file = { sessions: [sess({ id: 'i1', startTime: '2026-10-01T21:05:00.000Z', duration: 50 }), sess({ id: 'i2', startTime: '2026-10-03T21:00:00.000Z', duration: 30 }),
    sess({ id: 'i3', startTime: '2026-10-03T21:00:00.000Z', duration: 30 })] };
  // importData goes through a file picker and two confirms: stand in for both
  const r = await page.evaluate(async f => {
    window.confirm = () => true;
    const real = document.createElement.bind(document);
    document.createElement = tag => { const el = real(tag); if (tag === 'input') el.click = () => { Object.defineProperty(el, 'files', { value: [new File([JSON.stringify(f)], 'b.json')] }); el.onchange({ target: el }); }; return el; };
    importData();
    for (let i = 0; i < 50 && window.__toasts.length < 2; i++) await new Promise(res => setTimeout(res, 20));
    return { t: window.__toasts.filter(m => !/unlocked/.test(m)), n: sessions.length };
  }, file);
  expect(r.n).toBe(4);
  expect(r.t[0]).toBe('Merged 3 new sessions');
  expect(r.t[1]).toBe('3 drives overlap others. Two phones may have logged the same drive: check History.');
});
