// B45: night split you can trust. tests/fixtures/night-golden.json holds every stored session shape the app has
// written; these tests pin each one's day and night minutes, so no update drops or flips them. If one fails,
// the change broke old drives: fix the code, never the expected numbers.
const { test, expect, openApp } = require('./helpers');
const fx = require('./fixtures/night-golden.json');
const shapes = () => JSON.parse(JSON.stringify(fx.sessions));

// [night, day] per drive. Stored splits are kept as saved; sun splits made under another night rule are redone
// for the current state (Ohio's 30-minute offset), so CA and OH differ only in the sun rows.
const COMMON = {
  'g-legacy-night': [60, 0], 'g-legacy-day': [0, 45], 'g-legacy-bare': [0, 30], 'g-split-nosrc': [25, 35],
  'g-manual-night': [50, 0], 'g-manual-day': [0, 40], 'g-over': [20, 0], 'g-string': [15, 15], 'g-negative': [0, 30], 'g-nodur': [0, 0],
};
const GOLDEN = {
  CA: { ...COMMON, 'g-sun-ca': [41, 19], 'g-sun-offset': [42, 18], 'g-sun-gps': [60, 30], totalH: 575 / 60, nightH: 313 / 60 },
  OH: { ...COMMON, 'g-sun-ca': [12, 48], 'g-sun-offset': [11, 49], 'g-sun-gps': [0, 90], totalH: 575 / 60, nightH: 193 / 60 },
};
const RULES = {
  'g-legacy-night': 'Whole drive', 'g-legacy-bare': 'Whole drive', 'g-split-nosrc': 'Saved', 'g-manual-day': 'By hand',
  'g-sun-ca': 'Sun, last GPS', 'g-sun-gps': 'Sun, GPS', 'g-over': 'Saved',
};
const split = page => page.evaluate(() => Object.fromEntries(sessions.map(s => [s.id, [sessionNightMin(s), (s.duration || 0) - sessionNightMin(s)]])));

for (const state of ['CA', 'OH']) {
  test(`golden night split: every old session shape keeps its day and night minutes in ${state}, across reload`, async ({ page }) => {
    await openApp(page, { settings: { state }, sessions: shapes() });
    const { totalH, nightH, ...want } = GOLDEN[state];
    expect(await split(page)).toEqual(want);
    const t = await page.evaluate(() => computeTotals(sessions));
    expect(t.totalHours).toBeCloseTo(totalH, 6);
    expect(t.nightHours).toBeCloseTo(nightH, 6);
    await page.reload();
    await page.waitForFunction(() => typeof sessions !== 'undefined' && sessions.length > 0);
    expect(await split(page)).toEqual(want);
    // What load saved is what it shows: a re-split is written back, nothing else changes on disk
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('rtr_sessions')));
    for (const s of stored) {
      const orig = fx.sessions.find(o => o.id === s.id);
      const off = state === 'OH' ? 30 : 0;
      if (orig.nightSrc === 'sun' && (orig.nightOffsetMin || 0) !== off) expect(s.nightOffsetMin || 0).toBe(off);
      else expect(s.nightMin).toEqual(orig.nightMin);
    }
  });
}

test('golden night split: export then import keeps every drive\'s minutes (a drive with no duration is dropped)', async ({ page }) => {
  await openApp(page, { settings: { state: 'CA' }, sessions: shapes() });
  const payload = await page.evaluate(() => JSON.stringify(exportPayload()));
  await page.evaluate(p => { sessions = []; applyImport(JSON.parse(p), 'replace'); }, payload);
  const { totalH, nightH, 'g-nodur': _, ...want } = GOLDEN.CA;
  expect(await split(page)).toEqual(want);
});

test('golden night split: drives under the old dl_ keys migrate with the same minutes', async ({ page }) => {
  await openApp(page, { settings: { state: 'CA' }, sessions: [] });
  await page.evaluate(s => { localStorage.removeItem('rtr_sessions'); localStorage.setItem('dl_sessions', s); }, JSON.stringify(shapes()));
  await page.reload();
  await page.waitForFunction(() => typeof sessions !== 'undefined' && sessions.length > 0);
  const { totalH, nightH, ...want } = GOLDEN.CA;
  expect(await split(page)).toEqual(want);
  expect(await page.evaluate(() => localStorage.getItem('dl_sessions'))).toBeNull();
});

test('night rule: the detail says how night was counted and the print has a short label per drive', async ({ page }) => {
  await openApp(page, { settings: { state: 'OH' }, sessions: shapes() });
  const rules = await page.evaluate(() => Object.fromEntries(sessions.map(s => [s.id, nightRule(s, true)])));
  for (const [id, r] of Object.entries(RULES)) expect(rules[id]).toBe(r + (r.startsWith('Sun') ? ', +30 min' : ''));
  const long = await page.evaluate(() => Object.fromEntries(sessions.map(s => [s.id, nightRule(s)])));
  expect(long['g-sun-gps']).toBe("Sunset to sunrise at the drive's GPS start; night starts 30 minutes after sunset and ends 30 minutes before sunrise (state rule)");
  expect(long['g-legacy-night']).toBe('Older drive: counted whole as night');
  expect(long['g-manual-day']).toBe('Set by hand as a day drive');
  expect(long['g-split-nosrc']).toBe('Split saved by an earlier version of the app');
  await page.evaluate(() => showSessionDetail('g-manual-night'));
  await expect(page.locator('#d-night-rule')).toContainText('Set by hand as a night drive');
  await page.evaluate(() => closeModal());
  // Sun split with no GPS anywhere uses the state centre
  await page.evaluate(() => { sessions = sessions.filter(s => !sessionLatLng(s)); });
  expect(await page.evaluate(() => nightRule(sessions.find(s => s.id === 'g-sun-ca')))).toBe('Sunset to sunrise at the centre of Ohio (no GPS on this drive); night starts 30 minutes after sunset and ends 30 minutes before sunrise (state rule)');
  expect(await page.evaluate(() => nightRule(sessions.find(s => s.id === 'g-sun-ca'), true))).toBe('Sun, OH centre, +30 min');
  await page.evaluate(() => { window.__printed = []; window.open = () => ({ document: { write: h => window.__printed.push(h), close() {} }, focus() {}, print() {} }); printLog(); });
  const html = await page.evaluate(() => window.__printed.join(''));
  expect(html).toContain('<th>Night rule</th><th>Recorded</th>');
  expect(html).toContain('<td>Sun, OH centre, +30 min</td>');
  expect(html).toContain('<td>By hand</td>');
});
