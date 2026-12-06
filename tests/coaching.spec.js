// Smoothness coaching (B35): opt-in, device-only counts of hard brakes and hard starts from GPS speed.
// Counts live in rtr_coaching only: never on the drive, the sync blob, the parent summary or an export.
const { test, expect, openApp, sess, readStore: read, drive, startDriving } = require('./helpers');

const CLOCK = new Date('2026-10-01T18:00:00.000Z');
const CODE = 'ABCDEFGHJKLM';
const MPH = 2.23694;

// One fix after `afterMs` of fake time, at a speed in mph, with a given accuracy in metres
async function fix(page, afterMs, mph, accuracy = 5) {
  await page.clock.runFor(afterMs);
  await page.evaluate(([mps, acc]) => {
    const pos = { coords: { latitude: 34.05, longitude: -118.24, speed: mps, heading: null, altitude: null, accuracy: acc }, timestamp: Date.now() };
    for (const cb of [...window.__geo.watchers.values()]) cb(pos);
  }, [mph / MPH, accuracy]);
}

// From the 0 mph first fix: a hard start (0 -> 20 mph in 2 s), steady, then a hard brake (22 -> 6 mph in 2 s)
async function jerkyDrive(page) {
  await startDriving(page);
  await fix(page, 2000, 20);
  await fix(page, 2000, 22);
  await fix(page, 2000, 6);
  await drive(page, 3, { firstStep: 1 });   // a minute apart: too far apart to count
}

const saved = page => page.evaluate(() => sessions[0]);

test('off by default: a jerky drive counts nothing and stores nothing', async ({ page }) => {
  await openApp(page, { clock: CLOCK });
  expect(await page.evaluate(() => settings.coaching)).toBeFalsy();
  await jerkyDrive(page);
  expect(await page.evaluate(() => activeSession.coach)).toBeUndefined();
  await page.evaluate(() => stopDrive());
  expect(await page.evaluate(() => sessions.length)).toBe(1);
  expect(await read(page, 'rtr_coaching')).toBeNull();
  expect(await page.locator('#coach-note').count()).toBe(0);
});

test('on: counts one hard start and one hard brake, kept off the saved drive', async ({ page }) => {
  await openApp(page, { clock: CLOCK, settings: { coaching: true } });
  await jerkyDrive(page);
  expect(await page.evaluate(() => ({ ...activeSession.coach }))).toEqual({ brakes: 1, starts: 1 });
  await page.evaluate(() => stopDrive());
  const s = await saved(page);
  for (const k of ['coach', 'coachPrev', 'coachRun']) expect(s).not.toHaveProperty(k);
  const stored = await read(page, 'rtr_coaching');
  expect(Object.keys(stored)).toEqual([s.id]);
  expect(stored[s.id]).toEqual({ brakes: 1, starts: 1, at: s.endTime });
  expect(JSON.stringify(await read(page, 'rtr_sessions'))).not.toContain('brakes');
});

test('a long hard brake or start over several fixes is one event', async ({ page }) => {
  await openApp(page, { clock: CLOCK, settings: { coaching: true } });
  await startDriving(page);
  await fix(page, 5000, 3);    // 0 -> 3 mph over 5 s: gentle
  await fix(page, 3000, 40);   // a hard start
  await fix(page, 2000, 60);   // still hard: the same start
  await fix(page, 2000, 40);   // a hard brake
  await fix(page, 2000, 20);   // still braking hard: the same brake
  await fix(page, 2000, 18);
  await fix(page, 1000, 4.9);  // a hard brake from 18 mph
  expect(await page.evaluate(() => ({ ...activeSession.coach }))).toEqual({ brakes: 2, starts: 1 });
});

test('ignores fixes with poor accuracy, gaps over 5 s and fixes under 1 s apart', async ({ page }) => {
  await openApp(page, { clock: CLOCK, settings: { coaching: true } });
  await startDriving(page);
  await fix(page, 2000, 30, 45);   // poor accuracy: no start
  await fix(page, 2000, 5, 45);    // poor accuracy: no brake
  await fix(page, 6000, 40);       // after a poor fix the chain restarts here
  await fix(page, 6000, 5);        // a 6 s gap: no brake
  await fix(page, 500, 25);        // under 1 s apart: no start, and the 5 mph fix stays the one to compare with
  await fix(page, 1500, 5);        // 5 -> 5 mph over 2 s
  expect(await page.evaluate(() => ({ ...activeSession.coach }))).toEqual({ brakes: 0, starts: 0 });
  await fix(page, 2000, 25);       // 5 -> 25 mph in 2 s with good fixes: a start
  await fix(page, 2000, 5);        // 25 -> 5 mph in 2 s: a brake
  expect(await page.evaluate(() => ({ ...activeSession.coach }))).toEqual({ brakes: 1, starts: 1 });
});

test('the counts show after the drive, in the detail modal, with a way to the braking tips', async ({ page }) => {
  await openApp(page, { clock: CLOCK, settings: { coaching: true } });
  await jerkyDrive(page);
  await page.evaluate(() => stopDrive());
  const note = page.locator('#coach-note');
  await expect(note).toContainText('1 hard brake and 1 hard start — try braking earlier');
  const id = (await saved(page)).id;
  await page.evaluate(id => showSessionDetail(id), id);
  await expect(page.locator('#d-coach')).toContainText('1 hard brake · 1 hard start');
  const box = await page.locator('#d-coach button').boundingBox();
  expect(box.height).toBeGreaterThanOrEqual(44);
  await page.locator('#d-coach button').click();
  expect(await page.evaluate(() => [currentView, openSkillTip, document.getElementById('modal').classList.contains('open')]))
    .toEqual(['skills', 'braking', false]);
  // The home line went with the tap; a fresh home shows none
  await page.evaluate(() => navigate('home'));
  expect(await page.locator('#coach-note').count()).toBe(0);
});

test('the home line: brakes only, a smooth drive, and Got it', async ({ page }) => {
  await openApp(page, { sessions: [sess({ id: 'h1' })] });
  const line = await page.evaluate(() => [coachLine({ brakes: 2, starts: 0 }), coachLine({ brakes: 0, starts: 1 }), coachLine({ brakes: 0, starts: 0 })]);
  expect(line).toEqual(['2 hard brakes — try braking earlier', '1 hard start — try easing onto the gas', 'Smooth drive — no hard brakes or hard starts']);
  await page.evaluate(() => { setCoaching('h1', { brakes: 2, starts: 0, at: 'x' }); coachNote = 'h1'; navigate('home'); });
  await expect(page.locator('#coach-note')).toContainText('2 hard brakes — try braking earlier');
  await page.locator('#coach-note button', { hasText: 'Got it' }).click();
  expect(await page.locator('#coach-note').count()).toBe(0);
  expect(await page.locator('#d-coach').count()).toBe(0);
});

test('the Settings toggle turns coaching on and says it stays on this phone', async ({ page }) => {
  await openApp(page);
  await page.evaluate(() => navigate('settings'));
  const box = page.locator('#s-coaching');
  await expect(box).not.toBeChecked();
  await expect(page.locator('#coach-hint')).toContainText('stay on this phone');
  await page.locator('#coach-card label').click();
  await expect(box).toBeChecked();
  expect((await read(page, 'rtr_settings')).coaching).toBe(true);
  await page.locator('#coach-card label').click();
  expect((await read(page, 'rtr_settings')).coaching).toBe(false);
});

test('counts never reach the sync wire, the sealed blob, the parent summary or an export', async ({ page }) => {
  const { sync } = await openApp(page, { settings: { syncCode: CODE, coaching: true }, sessions: [sess({ id: 'c1', duration: 40 })] });
  const sealed = await page.evaluate(async () => {
    const out = [];const orig = seal;
    window.seal = (k, obj) => { out.push(JSON.stringify(obj)); return orig(k, obj); };
    setCoaching('c1', { brakes: 3, starts: 2, at: 'COACH_MARK_AT' });
    settings.parent = { token: toHex(randomBytes(16)), key: b64u.enc(randomBytes(32)) };
    saveSettings(); await pushSync();
    window.seal = orig;
    return out;
  });
  expect(sealed.length).toBeGreaterThanOrEqual(2);   // the teen blob and the parent summary
  for (const text of [...sealed, ...sync.calls.map(c => c.raw)])
    for (const m of ['brakes', 'starts', 'COACH_MARK_AT', 'coaching']) expect(text).not.toContain(m);
  const out = await page.evaluate(() => {
    let csv = ''; window.download = (name, text) => { csv = text; }; exportCSV();
    return { summary: JSON.stringify(parentSummary()), json: JSON.stringify(exportPayload()), csv };
  });
  for (const text of Object.values(out)) for (const m of ['brake', 'COACH_MARK_AT', 'coaching']) expect(text).not.toContain(m);
});

test('deleting a drive removes its counts; Undo brings them back; sync removing it does too', async ({ page }) => {
  await openApp(page, { sessions: [sess({ id: 'd1' }), sess({ id: 'd2' })] });
  await page.evaluate(() => { setCoaching('d1', { brakes: 1, starts: 0, at: 'a' }); setCoaching('d2', { brakes: 0, starts: 2, at: 'b' }); });
  await page.evaluate(() => deleteSession('d1'));
  expect(Object.keys(await read(page, 'rtr_coaching'))).toEqual(['d2']);
  await page.evaluate(() => undoDelete());
  expect((await read(page, 'rtr_coaching')).d1).toEqual({ brakes: 1, starts: 0, at: 'a' });
  // A drive removed elsewhere (another device's delete arriving by sync) takes its counts with it
  await page.evaluate(() => { mergeSyncData({ sessions: [], deleted: [{ id: 'd2', at: new Date(Date.now() + 1000).toISOString() }] }); onSessionsChanged(); });
  expect(Object.keys(await read(page, 'rtr_coaching'))).toEqual(['d1']);
  await page.evaluate(() => deleteSession('d1'));
  expect(await read(page, 'rtr_coaching')).toBeNull();
});

test('Clear all removes every count', async ({ page }) => {
  await openApp(page, { sessions: [sess({ id: 'x1' })], settings: { coaching: true } });
  await page.evaluate(() => setCoaching('x1', { brakes: 1, starts: 1, at: 'a' }));
  page.on('dialog', d => d.accept());
  await page.evaluate(() => clearAllData());
  expect(await read(page, 'rtr_coaching')).toBeNull();
  expect(await page.evaluate(() => settings.coaching)).toBeFalsy();
});

test('a drive discarded as too short leaves no counts', async ({ page }) => {
  await openApp(page, { clock: CLOCK, settings: { coaching: true } });
  await startDriving(page);
  await fix(page, 2000, 20);   // a hard start, but the drive goes nowhere
  expect(await page.evaluate(() => activeSession.coach.starts)).toBe(1);
  await page.evaluate(() => stopDrive());
  expect(await page.evaluate(() => sessions.length)).toBe(0);
  expect(await read(page, 'rtr_coaching')).toBeNull();
  expect(await read(page, 'rtr_active')).toBeNull();
});
