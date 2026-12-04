// Reminders without a server (B12): weekly drive slots as an .ics file, and a home nudge that backs off.
const { test, expect, openApp, sess, readStore: read } = require('./helpers');

async function downloadFrom(page, fn) {
  const [dl] = await Promise.all([page.waitForEvent('download'), page.evaluate(fn)]);
  let text = '';
  for await (const chunk of await dl.createReadStream()) text += chunk;
  return { name: dl.suggestedFilename(), text };
}

test('the reminders card writes a weekly calendar file for the chosen days', async ({ page }) => {
  // Monday 2026-10-05, 05:00 in Los Angeles
  await openApp(page, { settings: { reminderDays: [2, 4], reminderTime: '18:30' }, clock: new Date('2026-10-05T12:00:00.000Z') });
  await page.evaluate(() => navigate('settings'));
  await expect(page.locator('#rem-days [data-day="2"]')).toHaveAttribute('aria-checked', 'true');
  await expect(page.locator('#rem-days [data-day="6"]')).toHaveAttribute('aria-checked', 'false');
  await expect(page.locator('#rem-time')).toHaveValue('18:30');
  await page.locator('#rem-days [data-day="6"]').click();
  await page.locator('#rem-days [data-day="2"]').focus();
  await page.keyboard.press(' ');
  expect((await read(page)).reminderDays).toEqual([4, 6]);
  const { name, text } = await downloadFrom(page, () => downloadReminders());
  expect(name).toBe('ReadyToRoll-drives.ics');
  expect(text.startsWith('BEGIN:VCALENDAR\r\nVERSION:2.0\r\n')).toBe(true);
  expect(text.split('\r\n').every(l => !l.includes('\n'))).toBe(true);
  expect(text).toContain('RRULE:FREQ=WEEKLY;BYDAY=TH,SA\r\n');
  expect(text).toContain('DTSTART:20261008T183000\r\n');   // the first Thursday after now, floating local time
  expect(text).toContain('DURATION:PT45M');
  expect(text).toMatch(/BEGIN:VALARM\r\nACTION:DISPLAY\r\n.*\r\nTRIGGER:-PT15M\r\nEND:VALARM/);
  expect(text).toMatch(/DTSTAMP:20261005T1200\d\dZ/);   // the fake clock keeps ticking, so allow the seconds to move
});

test('a slot later today starts today; no day picked asks for one', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-05T12:00:00.000Z') });   // Monday 05:00
  expect(await page.evaluate(() => reminderICS([1], '05:30'))).toContain('DTSTART:20261005T053000');
  expect(await page.evaluate(() => reminderICS([1], '04:30'))).toContain('DTSTART:20261012T043000');
  await page.evaluate(() => navigate('settings'));
  await expect(page.locator('#rem-time')).toHaveValue('19:00');
  await page.locator('#rem-ics-btn').click();
  await expect(page.locator('#toast')).toContainText('Pick at least one day');
  await page.locator('#rem-time').fill('07:15');
  await page.locator('#rem-time').dispatchEvent('change');
  expect((await read(page)).reminderTime).toBe('07:15');
});

test('reminder and nudge settings stay on the device', async ({ page }) => {
  await openApp(page, { sessions: [sess()], settings: { reminderDays: [1], reminderTime: '17:00', nudge: { shown: 1 } } });
  const exported = await page.evaluate(() => exportPayload().settings);
  expect(exported).not.toHaveProperty('reminderDays');
  expect(exported).not.toHaveProperty('reminderTime');
  expect(exported).not.toHaveProperty('nudge');
  expect(await page.evaluate(() => cleanImportedSettings({ reminderDays: [1], nudge: { shown: 9 } }))).toEqual({});
});

test('the home nudge shows after three days and backs off when ignored', async ({ page }) => {
  // Last drive: 2026-10-01 14:00 in Los Angeles
  await openApp(page, { sessions: [sess({ id: 'last' })], clock: new Date('2026-10-03T12:00:00.000Z') });
  const nudge = page.locator('#home-nudge');
  const at = async iso => { await page.clock.setSystemTime(new Date(iso)); await page.evaluate(() => renderHome()); };
  await expect(nudge).toHaveCount(0);
  await at('2026-10-05T12:00:00.000Z');   // 3 days
  await expect(nudge).toContainText('3 days');
  await at('2026-10-05T20:00:00.000Z');   // same day: still there, counted once
  await expect(nudge).toHaveCount(1);
  expect((await read(page)).nudge.shown).toBe(1);
  await at('2026-10-06T12:00:00.000Z');   // 4 days: waits for 6
  await expect(nudge).toHaveCount(0);
  await at('2026-10-08T12:00:00.000Z');   // 6 days
  await expect(nudge).toContainText('6 days');
  await at('2026-10-14T12:00:00.000Z');   // 12 days
  await expect(nudge).toContainText('12 days');
  expect((await read(page)).nudge.shown).toBe(3);
  await at('2026-10-30T12:00:00.000Z');   // ignored three times: quiet until the next drive
  await expect(nudge).toHaveCount(0);
  // A new drive resets the back-off
  await page.evaluate(() => { sessions.push({ id: 'new', startTime: '2026-10-30T20:00:00.000Z', endTime: '2026-10-30T21:00:00.000Z', duration: 60, isNight: false, tags: [], route: [] }); saveSessions(); });
  await at('2026-11-02T21:00:00.000Z');
  await expect(nudge).toContainText('3 days');
  expect((await read(page)).nudge).toMatchObject({ for: '2026-10-30T20:00:00.000Z', shown: 1 });
});

test('"Not today" hides the nudge for the day; no nudge before the first drive or during one', async ({ page }) => {
  await openApp(page, { sessions: [sess()], clock: new Date('2026-10-06T12:00:00.000Z') });
  const nudge = page.locator('#home-nudge');
  await expect(nudge).toHaveCount(1);
  await nudge.getByRole('button', { name: 'Not today' }).click();
  await expect(nudge).toHaveCount(0);
  await page.evaluate(() => renderHome());
  await expect(nudge).toHaveCount(0);
  await page.clock.setSystemTime(new Date('2026-10-09T12:00:00.000Z'));   // 7 days, next day: second showing
  await page.evaluate(() => renderHome());
  await expect(nudge).toHaveCount(1);
  await page.evaluate(() => { activeSession = { startTime: new Date().toISOString(), route: [] }; renderHome(); });
  await expect(nudge).toHaveCount(0);
  await page.evaluate(() => { activeSession = null; sessions.length = 0; renderHome(); });
  await expect(nudge).toHaveCount(0);
});
