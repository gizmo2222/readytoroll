// Streaks and milestones, local-day boundaries, DST, and the parent view's progress.
const { test, expect, openApp, sess, newDevice } = require('./helpers');

// Noon (local) on each of the n days ending `endDay` days ago, built in the page's time zone
const dailySessions = (page, n, endDay = 0) => page.evaluate(([n, endDay]) => {
  const out = [];
  for (let i = endDay; i < endDay + n; i++) {
    const d = new Date(); d.setDate(d.getDate() - i); d.setHours(12, 0, 0, 0);
    out.push({ id: 'day' + i, startTime: d.toISOString(), duration: 30, isNight: false, tags: [], route: [], distance: 0 });
  }
  return out;
}, [n, endDay]);

test('streak counts back from today, or from yesterday if nothing yet today', async ({ page }) => {
  await openApp(page);
  const today = await dailySessions(page, 3, 0);
  const fromYesterday = await dailySessions(page, 4, 1);
  const gap = await dailySessions(page, 2, 2);
  expect(await page.evaluate(l => getStreak(l), today)).toBe(3);
  expect(await page.evaluate(l => getStreak(l), fromYesterday)).toBe(4);
  expect(await page.evaluate(l => getStreak(l), gap)).toBe(0);
});

test('streak survives the DST fall-back day', async ({ page }) => {
  // 2026-11-01 has 25 hours in Los Angeles
  await openApp(page, { clock: new Date('2026-11-03T20:00:00.000Z') });
  const list = ['2026-10-31T19:00:00.000Z', '2026-11-01T20:00:00.000Z', '2026-11-02T20:00:00.000Z', '2026-11-03T18:00:00.000Z']
    .map((startTime, i) => ({ id: 'dst' + i, startTime, duration: 20 }));
  expect(await page.evaluate(l => getStreak(l, new Date()), list)).toBe(4);
});

test('an 11:30 pm drive counts on its local day', async ({ page }) => {
  // 23:30 PST on Nov 4 is 07:30 UTC on Nov 5
  await openApp(page, { clock: new Date('2026-11-05T20:00:00.000Z') });
  const list = [{ id: 'late', startTime: '2026-11-05T07:30:00.000Z', duration: 30 }];
  expect(await page.evaluate(l => getStreak(l, new Date()), list)).toBe(1);   // yesterday, not today
});

// Wednesday 2026-11-18, noon in Los Angeles; its week starts Sunday 2026-11-15
const WED = new Date('2026-11-18T20:00:00.000Z');
const weeksAgo = (...ks) => ks.map(k => ({ id: 'w' + k, duration: 60,
  startTime: new Date(WED.getTime() - k * 7 * 86400000).toISOString() }));
const weekStreak = (page, list) => page.evaluate(l => getWeekStreak(l, new Date()), list);

test('week streak counts weeks with a drive, this week still open', async ({ page }) => {
  await openApp(page, { clock: WED });
  expect(await weekStreak(page, weeksAgo(0, 1, 2))).toEqual({ weeks: 3, frozen: 0, thisWeek: true });
  expect(await weekStreak(page, weeksAgo(1, 2, 3))).toEqual({ weeks: 3, frozen: 0, thisWeek: false });
  expect(await weekStreak(page, [])).toEqual({ weeks: 0, frozen: 0, thisWeek: false });
  // 23:30 on Saturday 14 Nov (07:30 UTC Sunday) belongs to last week
  expect(await weekStreak(page, [{ id: 'sat', duration: 30, startTime: '2026-11-15T07:30:00.000Z' }]))
    .toEqual({ weeks: 1, frozen: 0, thisWeek: false });
});

test('week streak forgives one missed week per four, never two in a row', async ({ page }) => {
  await openApp(page, { clock: WED });
  expect(await weekStreak(page, weeksAgo(0, 1, 3, 4))).toEqual({ weeks: 4, frozen: 1, thisWeek: true });
  expect(await weekStreak(page, weeksAgo(0, 3, 4))).toMatchObject({ weeks: 1, frozen: 0 });   // two missed weeks
  expect(await weekStreak(page, weeksAgo(0, 2, 4))).toMatchObject({ weeks: 2, frozen: 1 });   // second miss too soon
  expect(await weekStreak(page, weeksAgo(0, 2, 3, 4, 6))).toMatchObject({ weeks: 5, frozen: 2 });   // four weeks apart
  // Nothing this week or last: last week's miss is forgiven while this week is open
  expect(await weekStreak(page, weeksAgo(2, 3))).toEqual({ weeks: 2, frozen: 1, thisWeek: false });
});

test('week streak survives the DST fall-back week', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-11-03T20:00:00.000Z') });
  const list = ['2026-10-20T19:00:00.000Z', '2026-10-27T19:00:00.000Z', '2026-11-03T18:00:00.000Z']
    .map((startTime, i) => ({ id: 'dst' + i, startTime, duration: 20 }));
  expect(await weekStreak(page, list)).toEqual({ weeks: 3, frozen: 0, thisWeek: true });
});

test('home shows the week streak with this week hours; the daily streak stays for its milestone', async ({ page }) => {
  await openApp(page, { clock: WED, sessions: weeksAgo(0, 1, 3) });
  const banner = page.locator('#week-streak');
  await expect(banner).toContainText('3 weeks in a row');
  await expect(banner).toContainText('This week: 1.0 h');
  await expect(banner).toContainText('1 missed week forgiven');
  expect(await page.evaluate(() => getTotals().streak)).toBe(1);
  await page.evaluate(() => { sessions = sessions.filter(s => s.id !== 'w0'); renderHome(); });
  await expect(banner).toContainText('2 weeks in a row');   // 1 and 3, week 2 forgiven
  await expect(banner).toContainText('Log a drive this week');
  await page.evaluate(() => { sessions = sessions.filter(s => s.id !== 'w3'); renderHome(); });
  await expect(banner).toHaveCount(0);
});

test('checkMilestones stores earned milestones once', async ({ page }) => {
  await openApp(page, { sessions: [sess({ duration: 60 })] });
  await page.evaluate(() => checkMilestones());
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('rtr_milestones') || '[]'));
  expect(stored).toContain('first');
  expect(new Set(stored).size).toBe(stored.length);
});

test('night milestones use the split night minutes', async ({ page }) => {
  await openApp(page, { settings: { state: 'CA' } });
  const earned = await page.evaluate(() => [...computeEarnedMilestones(
    [{ id: 'a', startTime: '2026-11-06T00:00:00Z', duration: 600, nightMin: 300 }], getReqs()).earned]);
  expect(earned).toContain('nightowl');   // 5 night hours
});

test('the parent view earns the 7-day streak', async ({ page }) => {
  await openApp(page);
  const list = await dailySessions(page, 7, 0);
  const earned = await page.evaluate(l => [...computeEarnedMilestones(l, getReqs()).earned], list);
  expect(earned).toContain('streak7');
});

test('freezing rain counts as inclement and as a rain drive', async ({ page }) => {
  await openApp(page, { sessions: [sess({ duration: 60, weather: { code: 66 } }), sess({ duration: 30, weather: { code: 67 } })] });
  const t = await page.evaluate(() => getTotals());
  expect(t.inclementHours).toBeCloseTo(1.5, 6);
  expect(t.rainDrives).toBe(2);
});

test('parent view shows a 0-hour state (Arkansas) as 0, not 50', async ({ page }) => {
  await openApp(page, { settings: { state: 'AR', syncCode: 'ABCDEFGHJKLM' }, sessions: [sess({ duration: 90 })] });
  const link = await page.evaluate(async () => {
    settings.parent = { token: toHex(randomBytes(16)), key: b64u.enc(randomBytes(32)) };
    saveSettings(); await pushSync();
    return `/readytoroll.html#p=${settings.parent.token}&k=${settings.parent.key}`;
  });
  await page.goto(link);
  await expect(page.locator('#parent-content')).toContainText('1.5');
  await expect(page.locator('#parent-content')).toContainText('/ 0 hrs');
});

test('parent view shows "Hours complete" only when night hours are met and the state has a requirement', async ({ page }) => {
  const openParent = async (state, sessions) => {
    await openApp(page, { settings: { state, syncCode: 'ABCDEFGHJKLM' }, sessions });
    const link = await page.evaluate(async () => {
      settings.parent = { token: toHex(randomBytes(16)), key: b64u.enc(randomBytes(32)) };
      saveSettings(); await pushSync();
      return `/readytoroll.html#p=${settings.parent.token}&k=${settings.parent.key}`;
    });
    await page.goto(link);
    await expect(page.locator('#parent-content')).toContainText('Parent View');
  };
  // 60 daytime hours in California (50 total / 10 night): total met, night not
  await openParent('CA', Array.from({ length: 60 }, (_, i) => sess({ startTime: `2026-09-${String(1 + (i % 28)).padStart(2, '0')}T21:00:00.000Z` })));
  await expect(page.locator('.parent-badge', { hasText: 'Hours complete' })).toHaveCount(0);
  // Arkansas requires 0 hours, so there is nothing to complete
  await openParent('AR', [sess({ duration: 90 })]);
  await expect(page.locator('.parent-badge', { hasText: 'Hours complete' })).toHaveCount(0);
});

test('under 0.05 h left reads in minutes, never "0.0 left" (B23)', async ({ page }) => {
  // California: 50 total / 10 night; 2 minutes of total still owed, night met
  await openApp(page, { settings: { state: 'CA', syncCode: 'ABCDEFGHJKLM' },
    sessions: [sess({ duration: 50 * 60 - 2, nightMin: 600, nightSrc: 'manual' })] });
  const home = await page.locator('#home-view').innerText();
  expect(home).not.toMatch(/0\.0 (total|night|h|hrs)/);
  expect(home).toContain('2 min total left');
  expect(await page.evaluate(() => [fmtLeft(0.04), fmtLeft(0.05), fmtLeft(0.001, 'hrs'), fmtLeft(1.25, 'night hrs', 'night min')]))
    .toEqual(['2 min', '0.1', '1 min', '1.3 night hrs']);
  const link = await page.evaluate(async () => {
    settings.parent = { token: toHex(randomBytes(16)), key: b64u.enc(randomBytes(32)) };
    saveSettings(); await pushSync();
    return `/readytoroll.html#p=${settings.parent.token}&k=${settings.parent.key}`;
  });
  await page.goto(link);
  await expect(page.locator('#parent-content')).toContainText('2 min total left');
  await expect(page.locator('#parent-content')).not.toContainText('0.0 total left');
});

async function openParentView(page, state, sessions) {
  await openApp(page, { settings: { state, syncCode: 'ABCDEFGHJKLM' }, sessions });
  const link = await page.evaluate(async () => {
    settings.parent = { token: toHex(randomBytes(16)), key: b64u.enc(randomBytes(32)) };
    saveSettings(); await pushSync();
    return `/readytoroll.html#p=${settings.parent.token}&k=${settings.parent.key}`;
  });
  await page.goto(link);
  await expect(page.locator('#parent-content')).toContainText('Parent View');
}

test('the parent view shows inclement hours and what is left where the state needs them (B24)', async ({ page }) => {
  // Pennsylvania: 65 total / 10 night / 5 inclement; total and night met, 2 h of the 5 inclement done
  await openParentView(page, 'PA', [sess({ duration: 53 * 60, nightMin: 0, nightSrc: 'manual' }),
    sess({ duration: 10 * 60, nightMin: 600, nightSrc: 'manual' }),
    sess({ duration: 120, nightMin: 0, nightSrc: 'manual', weather: { code: 66 } })]);
  await expect(page.locator('.parent-inclement')).toHaveText('🌧️ 2.0 / 5 inclement hrs');
  await expect(page.locator('#parent-content')).toContainText('3.0 inclement left');
  await expect(page.locator('#parent-content')).not.toContainText('total left');
  await expect(page.locator('.parent-badge', { hasText: 'Hours complete' })).toHaveCount(0);
});

test('the parent view has no inclement line where the state has no inclement rule (B24)', async ({ page }) => {
  await openParentView(page, 'CA', [sess({ duration: 90, weather: { code: 66 } })]);
  await expect(page.locator('.parent-inclement')).toHaveCount(0);
  await expect(page.locator('#parent-content')).not.toContainText('inclement');
});

// B25: the teen drives in Los Angeles, the parent opens the link in Tokyo (17 hours ahead). The 22:00 drives fall
// on the next Tokyo day, so on the parent's clock the 7 days collapse to 4, nothing starts before 7 am and the
// first week splits. localDate/localHour in the summary keep the driver's day and hour.
test('the parent view counts streaks, Early Bird and weeks on the driver\'s clock (B25)', async ({ page, browser, baseURL }) => {
  const store = new Map(), clock = new Date('2026-11-09T18:00:00.000Z');   // Nov 9 10:00 in LA, Nov 10 03:00 in Tokyo
  const starts = ['2026-11-04T06:00:00Z', '2026-11-04T14:00:00Z', '2026-11-06T06:00:00Z', '2026-11-06T14:00:00Z',
    '2026-11-08T06:00:00Z', '2026-11-08T14:00:00Z', '2026-11-09T14:00:00Z'];   // LA: Nov 3 22:00, Nov 4 06:00, ... Nov 9 06:00
  const sessions = starts.map((startTime, i) => sess({ id: 'tz' + i, startTime, duration: 120 }));
  await openApp(page, { store, clock, settings: { syncCode: 'ABCDEFGHJKLM' }, sessions });
  const summary = await page.evaluate(() => parentSummary().sessions.map(s => [s.localDate, s.localHour]));
  expect(summary[0]).toEqual(['2026-11-03', 22]);
  expect(summary[6]).toEqual(['2026-11-09', 6]);
  const link = await page.evaluate(async () => {
    settings.parent = { token: toHex(randomBytes(16)), key: b64u.enc(randomBytes(32)) };
    saveSettings(); await pushSync();
    return `/readytoroll.html#p=${settings.parent.token}&k=${settings.parent.key}`;
  });
  const { ctx, page: tokyo } = await newDevice(browser, baseURL, { timezoneId: 'Asia/Tokyo' });
  await openApp(tokyo, { store, clock });
  await tokyo.goto(link);
  const earned = tokyo.locator('#parent-content .milestone-badge.earned');
  for (const label of ['7-Day Streak', 'Early Bird', 'Week Warrior']) await expect(earned.filter({ hasText: label })).toHaveCount(1);
  await expect(tokyo.locator('#parent-content')).toContainText('Sat, Nov 7');   // the driver's date, not Sun, Nov 8
  // Control: the same drives without the B25 fields miss all three in Tokyo
  const without = await tokyo.evaluate(l => [...computeEarnedMilestones(l, getReqs()).earned], sessions);
  for (const id of ['streak7', 'early', 'week10']) expect(without).not.toContain(id);
  // A bad date falls back to the start time; a date with no hour is a drive with no clock time
  expect(await tokyo.evaluate(() => [driveDay({ startTime: '2026-11-04T14:00:00Z', localDate: '2026-13-40' }),
    driveHour({ startTime: '2026-11-04T14:00:00Z', localDate: '2026-11-04' }),
    driveHour({ startTime: '2026-11-04T14:00:00Z', localDate: '2026-11-04', localHour: 24 })])).toEqual(['2026-11-04', null, null]);
  await ctx.close();
});
