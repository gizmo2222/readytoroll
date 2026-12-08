// B44: how each drive was recorded (live GPS, start moved back, live timer, manual, quick add, times edited)
// shows in the detail and the generic print, and the certificate states the share of hand-entered hours.
const { test, expect, openApp, sess } = require('./helpers');

const ROUTE = [[34.05, -118.24, null, null], [34.06, -118.24, null, null]];
const DRIVES = () => [
  sess({ id: 'gps', startTime: '2026-09-01T17:00:00.000Z', route: ROUTE, distance: 1 }),
  sess({ id: 'back', startTime: '2026-09-02T17:00:00.000Z', route: ROUTE, distance: 1, backfillMin: 10 }),
  sess({ id: 'timer', startTime: '2026-09-03T17:00:00.000Z' }),
  sess({ id: 'man', startTime: '2026-09-04T17:00:00.000Z', manual: true }),
  sess({ id: 'quick', startTime: '2026-09-05T17:00:00.000Z', manual: true, quick: true }),
  sess({ id: 'edit', startTime: '2026-09-06T17:00:00.000Z', route: ROUTE, distance: 1, timesEdited: true }),
];

test('the detail says how each drive was recorded', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-10T12:00:00Z'), sessions: DRIVES() });
  const want = { gps: 'Live GPS', back: 'Live GPS, start moved back 10 min', timer: 'Live timer, no GPS route', man: 'Entered by hand',
    quick: 'Quick add, entered by hand', edit: 'Live GPS, times edited by hand' };
  for (const [id, text] of Object.entries(want)) {
    await page.evaluate(i => showSessionDetail(i), id);
    await expect(page.locator('#d-recorded .di-val')).toHaveText(text);
    await page.evaluate(() => closeModal());
  }
});

test('editing a live drive\'s times marks it edited; editing only its notes or supervisor does not', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-10T12:00:00Z'),
    sessions: [sess({ id: 'live', startTime: '2026-10-01T17:00:20.000Z', duration: 47.6, route: ROUTE, distance: 1 }),
      sess({ id: 'man', startTime: '2026-10-02T17:00:00.000Z', duration: 30, manual: true })] });
  const edit = (id, f) => page.evaluate(([id, f]) => {
    openManualModal(id);
    for (const [k, v] of Object.entries(f)) document.getElementById(k).value = v;
    saveManualDrive();
    return sessions.find(s => s.id === id);
  }, [id, f]);
  let s = await edit('live', { 'm-supervisor': 'Pat' });
  expect(s.timesEdited).toBeUndefined();
  s = await edit('live', { 'm-end': '11:30' });
  expect(s.timesEdited).toBe(true);
  s = await edit('man', { 'm-end': '10:50' });
  expect(s.timesEdited).toBeUndefined();
});

test('the generic print has a Recorded column', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-10T12:00:00Z'), settings: { state: 'UT' }, sessions: DRIVES() });
  await page.evaluate(() => { window.__printed = []; window.open = () => ({ document: { write: h => window.__printed.push(h), close() {} }, focus() {}, print() {} }); });
  await page.evaluate(() => printLog());
  const html = await page.evaluate(() => window.__printed.join(''));
  expect(html).toContain('<th>Recorded</th>');
  for (const t of ['<td>GPS</td>', '<td>GPS, start −10 min</td>', '<td>Timer</td>', '<td>Manual</td>', '<td>Quick add</td>', '<td>GPS, edited</td>'])
    expect(html).toContain(t);
});

test('the certificate gives the share of hours entered by hand', async ({ page }) => {
  // California 50/10: 40 h live, 10 h quick add at night
  await openApp(page, { clock: new Date('2026-10-10T12:00:00Z'), settings: { state: 'CA' }, sessions: [
    sess({ id: 'a', startTime: '2026-09-01T17:00:00.000Z', duration: 2400, route: ROUTE }),
    sess({ id: 'b', startTime: '2026-09-10T17:00:00.000Z', duration: 600, nightSrc: 'manual', nightMin: 600, isNight: true, manual: true, quick: true })] });
  await page.evaluate(() => { window.__printed = []; window.open = () => ({ document: { write: h => window.__printed.push(h), close() {} }, focus() {}, print() {} }); });
  await page.evaluate(() => printLog('certificate'));
  const html = await page.evaluate(() => window.__printed.join(''));
  expect(html).toContain('<tr><th>Entered by hand</th><td>10.0 h (20% of drive hours)</td></tr>');
});

test('import keeps only true flags and a backfill of 1 to 30 minutes', async ({ page }) => {
  await openApp(page, { sessions: [] });
  const out = await page.evaluate(() => [
    cleanImportedSession({ id: 'a1', startTime: '2026-09-01T17:00:00.000Z', duration: 30, manual: 'yes', quick: 1, timesEdited: true, backfillMin: '12.4' }),
    cleanImportedSession({ id: 'a2', startTime: '2026-09-01T17:00:00.000Z', duration: 30, manual: true, backfillMin: 999 }),
  ]);
  expect(out[0].manual).toBeUndefined();
  expect(out[0].quick).toBeUndefined();
  expect(out[0].timesEdited).toBe(true);
  expect(out[0].backfillMin).toBe(12);
  expect(out[1].manual).toBe(true);
  expect(out[1].backfillMin).toBeUndefined();
});
