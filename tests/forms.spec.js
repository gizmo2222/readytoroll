// State-form print (B7): printLog('form') lays the log out like the state's official form, falls back to the
// generic record for states without one, and Settings offers the button only where a form exists.
const { test, expect, openApp, sess } = require('./helpers');

function stubPrintWindow(page) {
  return page.evaluate(() => {
    window.__printed = [];
    window.open = () => ({ document: { write: h => window.__printed.push(h), close() {} } });
  });
}
async function printForm(page) {
  await stubPrintWindow(page);
  await page.evaluate(() => printLog('form'));
  return page.evaluate(() => window.__printed.join(''));
}
const tbodyRows = html => html.split('<tbody>')[1].split('</tbody>')[0].split('</tr>').filter(r => r.includes('<td'))
  .map(r => [...r.matchAll(/<td[^>]*>([^<]*)<\/td>/g)].map(m => m[1]));

// Manual night minutes so the split doesn't depend on the sun
const OH_DRIVES = () => [
  sess({ id: 'o2', startTime: '2026-10-03T23:00:00.000Z', duration: 95, nightSrc: 'manual', nightMin: 65, isNight: true,
    supervisor: 'Pat <b>Parent</b>', supervisorLicense: 'AB123456' }),
  sess({ id: 'o1', startTime: '2026-10-01T21:00:00.000Z', duration: 70, supervisor: 'Uncle Sam', supervisorLicense: '' }),
];

test('Ohio form prints the BMV 5791 affidavit, notary block and log with day and night hours and minutes', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-10T12:00:00Z'), settings: { state: 'OH', driverName: 'Jamie <i>Lee</i>' }, sessions: OH_DRIVES() });
  const html = await printForm(page);
  expect(html).toContain('<title>BMV 5791');
  expect(html).toContain('Fifty Hour Affidavit');
  expect(html).toContain('Signature of eligible adult');
  expect(html).toContain('Signature of Notary Public');
  expect(html).toContain('My commission expires');
  expect(html).toContain('Supervising adult Ohio driver licence #');
  expect(html).toContain('40 hours of day time and 10 hours of night time');
  expect(html).toContain('bmv5791.pdf');
  expect(html).toContain('It is not the official form');
  // oldest first; date mm/dd/yyyy; time with AM/PM; hours and minutes split
  const rows = tbodyRows(html);
  expect(rows).toHaveLength(2);
  expect(rows[0]).toEqual(['10/01/2026', 'Uncle Sam', '', '2:00 PM', '3:10 PM', '1', '10', '0', '0']);
  expect(rows[1]).toEqual(['10/03/2026', 'Pat &lt;b&gt;Parent&lt;/b&gt;', 'AB123456', '4:00 PM', '5:35 PM', '0', '30', '1', '5']);
  // totals: day 70+30 = 1 h 40, night 65 = 1 h 5
  const foot = html.split('<tfoot>')[1].split('</tfoot>')[0];
  expect(foot).toContain('2 h 45 m');
  expect([...foot.matchAll(/<td class="num">(\d+)<\/td>/g)].map(m => m[1])).toEqual(['1', '40', '1', '5']);
  expect(html).toContain('1 drive has no supervisor licence number');
  // driver name prefilled and escaped
  expect(html).toContain('Jamie &lt;i&gt;Lee&lt;/i&gt;');
  expect(html).not.toContain('<i>Lee</i>');
  expect(html).not.toContain('<b>Parent</b>');
  expect(html).not.toContain('Skills Checklist');
});

test('California form prints the skill-code legend and day and night hours with blank skills and initials', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-10T12:00:00Z'), settings: { state: 'CA', driverName: 'Sam' }, sessions: OH_DRIVES() });
  const html = await printForm(page);
  expect(html).toContain('<title>DMV Supervised Driving Log');
  for (const s of ['Backing up the car (BUC)', 'Parallel parking (PP)', 'Special problems and emergencies (SPE)', 'Level IV',
    'Driving skills practiced (use abbrev.)', "Adult's initials", 'Skills needing more practice', 'supervised-driving-log-pdf'])
    expect(html).toContain(s);
  const rows = tbodyRows(html);
  expect(rows).toEqual([
    ['10/01/2026', '', '1', '10', '0', '0', '', ''],
    ['10/03/2026', '', '0', '30', '1', '5', '', ''],
  ]);
  expect(html).toContain('Total practice time</strong> (2 h 45 m)');
  // CA's log has no supervisor columns, so neither names nor the licence warning appear
  expect(html).not.toContain('Uncle Sam');
  expect(html).not.toContain('no supervisor licence number');
});

test('form log leaves out category-only drives and has no warning when every licence is filled in', async ({ page }) => {
  await openApp(page, { settings: { state: 'OH' }, sessions: [
    sess({ id: 'c1', startTime: '2026-10-01T21:00:00.000Z', duration: 60, supervisorLicense: 'X1' }),
    sess({ id: 'c2', startTime: '2026-10-02T21:00:00.000Z', duration: 60, tags: ['observation'] }),
  ] });
  const html = await printForm(page);
  expect(tbodyRows(html)).toHaveLength(1);
  expect(html).not.toContain('no supervisor licence number');
});

test('form with zero drives still prints the affidavit, an empty log and zero totals', async ({ page }) => {
  await openApp(page, { settings: { state: 'OH' }, sessions: [] });
  const html = await printForm(page);
  expect(html).toContain('<tbody></tbody>');
  expect(html).toContain('0 h 0 m');
  expect(html).toContain('Signature of Notary Public');
  expect(html).toContain('<script>window.print();</script>');
});

test('a state without a form falls back to the generic record', async ({ page }) => {
  await openApp(page, { settings: { state: 'NV' }, sessions: OH_DRIVES() });
  const html = await printForm(page);
  expect(html).toContain('ReadyToRoll — Supervised Driving Record');
  expect(html).toContain('Skills Checklist');
});

test('form print with pop-ups blocked shows the toast', async ({ page }) => {
  await openApp(page, { settings: { state: 'OH' } });
  await page.evaluate(() => { window.open = () => null; });
  await page.evaluate(() => printLog('form'));
  await expect(page.locator('#toast')).toContainText('Allow pop-ups');
});

test('Settings shows the state form button only for a state with a form, and it prints that form', async ({ page }) => {
  await openApp(page, { settings: { state: 'OH' }, sessions: OH_DRIVES() });
  await page.evaluate(() => navigate('settings'));
  const btn = page.locator('#print-form-btn');
  await expect(btn).toHaveText('Print BMV 5791');
  await stubPrintWindow(page);
  await btn.click();
  expect(await page.evaluate(() => window.__printed.join(''))).toContain('Fifty Hour Affidavit');
  await page.evaluate(() => { settings.state = 'NV'; renderSettings(); });
  await expect(page.locator('#print-form-btn')).toHaveCount(0);
});
