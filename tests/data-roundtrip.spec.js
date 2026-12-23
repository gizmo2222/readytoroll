// A backup file and a sync merge must bring back exactly the drives that were saved: nothing lost, nothing
// counted twice. These pin what existing round-trip tests leave open: every field of a full drive, repeated
// imports, and the rule for which copy of a drive wins.
const { test, expect, openApp, sess, newDevice, startDriving } = require('./helpers');

// A drive carrying every field the app itself writes, in the shapes it writes them
const fullDrive = () => sess({
  id: 'full1', startTime: '2026-10-03T22:10:00.000Z', duration: 47.5, nightMin: 12.25, isNight: false, nightSrc: 'sun',
  supervisor: 'Pat Example', supervisorLicense: 'D1234567', supervisorId: 'sup1', tags: ['highway', 'rain'], notes: 'Merged twice. Smooth.',
  startLocation: { lat: 34.05, lng: -118.24, city: 'Springfield', address: '742 Evergreen Terrace' }, endLocation: { lat: 34.06, lng: -118.25, city: 'Springfield', address: '1 Main St' },
  weather: { code: 61, temp: 54, windSpeed: 7, isDay: true }, distance: 18.42, maxSpeed: 63, avgSpeed: 31,
  route: [[34.05, -118.24, 120.5, 0], [34.0504, -118.2402, null, 12.3], [34.0511, -118.2409, 121, 25]],
  reflect: { mood: 2, well: 'merging', work: 'mirrors' }, updatedAt: '2026-10-04T01:00:00.000Z',
  approval: { h: 'abcdef0123456789', at: 1791079200000 }, backfillMin: 5, timesEdited: true,
});

test('a backup restores a full drive field for field, and a second restore adds nothing', async ({ page, browser, baseURL }) => {
  await openApp(page, { sessions: [fullDrive(), sess({ id: 'plain1', duration: 20 })] });
  const payload = await page.evaluate(() => JSON.parse(JSON.stringify(exportPayload())));
  const before = await page.evaluate(() => JSON.parse(JSON.stringify(sessions)));
  const { ctx, page: b } = await newDevice(browser, baseURL);
  await openApp(b);
  const r = await b.evaluate(p => {
    const first = applyImport(JSON.parse(JSON.stringify(p)), 'replace');
    const restored = JSON.parse(JSON.stringify(sessions));
    const hours = getTotals().totalHours;
    const again = applyImport(JSON.parse(JSON.stringify(p)), 'merge');
    return { first, restored, again, hours, hoursAfter: getTotals().totalHours, n: sessions.length };
  }, payload);
  const byId = list => Object.fromEntries(list.map(s => [s.id, s]));
  expect(byId(r.restored)).toEqual(byId(before));
  expect(r.first).toEqual({ added: 2, skipped: 0 });
  expect(r.again).toEqual({ added: 0, skipped: 2 });      // the same file twice is not twice the hours
  expect(r.n).toBe(2);
  expect(r.hoursAfter).toBeCloseTo(r.hours, 9);
  await ctx.close();
});

test('a merge import keeps this device\'s copy of a drive that is in both, even an edited one', async ({ page }) => {
  const mine = sess({ id: 'both1', duration: 60, notes: 'edited here', updatedAt: '2026-10-05T00:00:00.000Z' });
  await openApp(page, { sessions: [mine] });
  const r = await page.evaluate(() => {
    const res = applyImport({ sessions: [
      { id: 'both1', startTime: '2026-10-01T21:00:00.000Z', duration: 10, notes: 'old backup', updatedAt: '2026-09-01T00:00:00.000Z' },
      { id: 'new1', startTime: '2026-10-02T21:00:00.000Z', duration: 30 },
    ] }, 'merge');
    return { res, both: sessions.find(s => s.id === 'both1'), hours: getTotals().totalHours };
  });
  expect(r.res).toEqual({ added: 1, skipped: 1 });
  expect(r.both.notes).toBe('edited here');
  expect(r.hours).toBeCloseTo(1.5, 9);
});

test('a replace import drops the other drives for good: a later sync copy of them is not brought back', async ({ page }) => {
  const keep = sess({ id: 'keep1', duration: 30 }), gone = sess({ id: 'gone1', duration: 90, updatedAt: '2026-10-01T00:00:00.000Z' });
  await openApp(page, { sessions: [keep, gone] });
  const r = await page.evaluate(([keepDrive, goneDrive]) => {
    applyImport({ sessions: [keepDrive] }, 'replace');
    const merged = mergeSyncData({ sessions: [goneDrive] });   // another device still has the old copy
    return { merged, ids: sessions.map(s => s.id), tomb: [...loadTombstones().keys()] };
  }, [keep, gone]);
  expect(r.ids).toEqual(['keep1']);
  expect(r.merged.added).toBe(0);
  expect(r.tomb).toContain('gone1');
});

// Which copy wins in a sync merge: the newer updatedAt; a tie keeps this device's; a delete beats a copy
// that has not been edited since, and loses to an edit made after it.
test('sync merge: newer edit wins, a tie keeps this device, a delete beats an older copy and loses to a later edit', async ({ page }) => {
  const t = (d, h = 0) => `2026-10-${String(d).padStart(2, '0')}T${String(h).padStart(2, '0')}:00:00.000Z`;
  const mk = (id, over = {}) => sess({ id, duration: 30, ...over });
  await openApp(page, {
    sessions: [mk('newer', { notes: 'mine', updatedAt: t(2) }), mk('tie', { notes: 'mine', updatedAt: t(2) }), mk('older', { notes: 'mine', updatedAt: t(3) }),
      mk('noStamp', { notes: 'mine' }), mk('deleted', { updatedAt: t(2) }), mk('restored', { updatedAt: t(2) })],
    deleted: [{ id: 'deleted', at: t(4) }, { id: 'restored', at: t(4) }],
  });
  const r = await page.evaluate(([t2, t3, t6]) => {
    const copy = (id, over) => ({ id, startTime: '2026-10-01T21:00:00.000Z', duration: 30, ...over });
    // 'deleted' and 'restored' were deleted on this device at t4, after the copies here were last edited
    const res = mergeSyncData({ sessions: [
      copy('newer', { notes: 'theirs', updatedAt: t3 }), copy('tie', { notes: 'theirs', updatedAt: t2 }), copy('older', { notes: 'theirs', updatedAt: t2 }),
      copy('noStamp', { notes: 'theirs', updatedAt: t2 }), copy('fresh', { notes: 'theirs' }),
      copy('deleted', { updatedAt: t2 }), copy('restored', { updatedAt: t6 }),
    ], deleted: [] });
    return { res, notes: Object.fromEntries(sessions.map(s => [s.id, s.notes])), ids: sessions.map(s => s.id).sort() };
  }, [t(2), t(3), t(6)]);
  expect(r.notes.newer).toBe('theirs');
  expect(r.notes.tie).toBe('mine');
  expect(r.notes.older).toBe('mine');
  expect(r.notes.noStamp).toBe('theirs');     // a copy with an edit time beats one that never recorded any
  expect(r.ids).not.toContain('deleted');
  expect(r.ids).toContain('restored');
  expect(r.ids).toContain('fresh');
  expect(r.res).toEqual({ added: 1, changed: 3, removed: 1 });   // fresh | newer, noStamp, restored | deleted; each id is in the log once
  expect(new Set(r.ids).size).toBe(r.ids.length);
});

// ── B51: one impossible drive must not add thousands of hours, and must not vanish either ──
const START = '2026-10-03T16:00:00.000Z';
test('an impossibly long drive in a backup or a sync is kept, counted as 24 hours at most, and flagged', async ({ page }) => {
  await openApp(page, { sessions: [sess({ id: 'ok1', duration: 60 })] });
  const huge = id => sess({ id, startTime: START, duration: 1e9, nightMin: 5e8, endTime: '3900-01-01T00:00:00.000Z' });
  await page.evaluate(([a, b]) => { applyImport({ sessions: [a] }, 'merge'); mergeSyncData({ sessions: [b] }); }, [huge('imp1'), { ...huge('syn1'), startTime: '2026-10-06T16:00:00.000Z' }]);
  const got = await page.evaluate(() => sessions.map(s => [s.id, s.duration, s.nightMin, s.endTime]).sort());
  expect(got.find(r => r[0] === 'imp1')).toEqual(['imp1', 1440, 1440, '2026-10-04T16:00:00.000Z']);
  expect(got.find(r => r[0] === 'syn1')).toEqual(['syn1', 1440, 1440, '2026-10-07T16:00:00.000Z']);
  expect((await page.evaluate(() => getTotals())).totalHours).toBeCloseTo(49, 6);

  await page.evaluate(() => navigate('history'));
  await expect(page.locator('.session-row[data-id="imp1"] .long-badge')).toBeVisible();
  await expect(page.locator('.session-row[data-id="ok1"] .long-badge')).toHaveCount(0);
  await page.evaluate(() => showSessionDetail('imp1'));
  await expect(page.locator('#d-long')).toContainText('check the times');
  await page.evaluate(() => showSessionDetail('ok1'));
  await expect(page.locator('#d-long')).toHaveCount(0);
});

test('a long but possible drive keeps its minutes: 12 hours is not flagged, more is', async ({ page }) => {
  await openApp(page);
  await page.evaluate(list => applyImport({ sessions: list }, 'merge'), [sess({ id: 'h12', startTime: START, duration: 720 }), sess({ id: 'h13', startTime: '2026-10-06T16:00:00.000Z', duration: 780 })]);
  expect(await page.evaluate(() => sessions.map(s => [s.id, s.duration]).sort())).toEqual([['h12', 720], ['h13', 780]]);
  await page.evaluate(() => navigate('history'));
  await expect(page.locator('.long-badge')).toHaveCount(1);
  await expect(page.locator('.session-row[data-id="h13"] .long-badge')).toBeVisible();
});

test('a live drive left running for days is saved as 24 hours, not days', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-05T18:00:00.000Z') });
  await startDriving(page);
  await page.evaluate(() => { activeSession.startTime = new Date(Date.now() - 50 * 3600000).toISOString(); return stopDrive(); });
  const s = await page.evaluate(() => sessions[0]);
  expect(s.duration).toBe(1440);
  expect(Date.parse(s.endTime) - Date.parse(s.startTime)).toBe(24 * 3600000);
  expect(s.nightMin).toBeLessThan(1440);
});
