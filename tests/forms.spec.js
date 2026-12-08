// State-form print (B7): printLog('form') lays the log out like the state's official form, falls back to the
// generic record for states without one, and Settings offers the button only where a form exists.
const { test, expect, openApp, sess } = require('./helpers');

function stubPrintWindow(page) {
  return page.evaluate(() => {
    window.__printed = [];
    window.open = () => ({ document: { write: h => window.__printed.push(h), close() {} }, focus() {}, print() { window.__printCalls = (window.__printCalls || 0) + 1; } });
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

test('Texas form prints DES150N lessons, day and night hours, and flags days over the 2-hour cap', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-10T12:00:00Z'), settings: { state: 'TX', driverName: 'Ana' }, sessions: [
    ...OH_DRIVES(),
    sess({ id: 't3', startTime: '2026-10-03T19:00:00.000Z', duration: 40, supervisorLicense: 'TX9' }),
    sess({ id: 't4', startTime: '2026-10-04T19:00:00.000Z', duration: 60, tags: ['instruction'] }),
  ] });
  const html = await printForm(page);
  for (const s of ['<title>DES150N', 'Driver Education 30 Hour Behind the Wheel Log', 'Expressway / freeway', '521.222(d)(2)',
    "Adult's signature and DL #", 'Parent / guardian signature', 'DE-964', '20 hours day and 10 hours night minimum'])
    expect(html).toContain(s);
  const log = html.split('<tbody>')[2].split('</tbody>')[0];
  expect((log.match(/<tr>/g) || [])).toHaveLength(3); // the instruction-tagged drive is left out
  expect(log).toContain('Pat &lt;b&gt;Parent&lt;/b&gt; · AB123456');
  expect(log).toContain('2:00 PM – 3:10 PM');
  // 10/03 has 95 + 40 = 135 minutes; counted at 2 h a day: 70 + 120 = 190
  expect(html).toContain('1 day has more than 2 hours logged. Counting at most 2 hours a day gives 3 h 10 m.');
});

test('Minnesota form prints minutes, both hour options and the template-only warning', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-10T12:00:00Z'), settings: { state: 'MN' }, sessions: OH_DRIVES() });
  const html = await printForm(page);
  for (const s of ['accepts only its own log template', '3,000 minutes', '2,400 minutes', '900 minutes',
    'Signature of primary driving supervisor', 'dvs-supervised-driving-log.pdf'])
    expect(html).toContain(s);
  expect(tbodyRows(html)).toEqual([['10/01/2026', '70', '0', '70', ''], ['10/03/2026', '30', '65', '95', '']]);
  const foot = html.split('<tfoot>')[1];
  expect([...foot.matchAll(/<td class="num">(\d+)<\/td>/g)].map(m => m[1])).toEqual(['100', '65', '165']);
  expect(foot).toContain('Total driving hours:</strong> 2.8');
});

test('Indiana form prints State Form 54706 log, the supervisor checkboxes and both signature rows', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-10T12:00:00Z'), settings: { state: 'IN', driverName: 'Lee' }, sessions: OH_DRIVES() });
  const html = await printForm(page);
  for (const s of ['<title>State Form 54706', 'Log of Supervised Driving Practice', 'IC 9-24-3-2.5', 'Bioptic driver',
    'Department of Child Services', 'penalty of perjury', 'Signature of parent or legal guardian', 'Signature of applicant'])
    expect(html).toContain(s);
  expect((html.match(/&#9744;/g) || [])).toHaveLength(6);
  expect(tbodyRows(html)).toEqual([['10/01/2026', '1', '10', '0', '0'], ['10/03/2026', '0', '30', '1', '5']]);
});

test('Florida form prints HSMV 71143 with the notary block and a 12-month supporting log', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-10T12:00:00Z'), settings: { state: 'FL', driverName: 'Kai' }, sessions: [
    ...OH_DRIVES(), sess({ id: 'old1', startTime: '2025-09-01T19:00:00.000Z', duration: 60, supervisor: 'Old Drive' }),
  ] });
  const html = await printForm(page);
  for (const s of ['<title>HSMV 71143', 'Certification of Driving Experience of a Minor', 's. 322.05(3)', 'State of Florida, County of',
    'Notary Public or driver licence examiner', 'Date of birth', '1 drive is older than 12 months and left out.'])
    expect(html).toContain(s);
  const rows = tbodyRows(html);
  expect(rows).toHaveLength(2);
  expect(html).not.toContain('Old Drive');
  expect(html).toContain('(2 h 45 m)');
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
  expect(html).not.toContain('<script');   // the opener prints; the page itself runs no script (B21)
  expect(await page.evaluate(() => window.__printCalls)).toBe(1);
});

test('a state without a form falls back to the generic record', async ({ page }) => {
  await openApp(page, { settings: { state: 'UT' }, sessions: OH_DRIVES() });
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
  await page.evaluate(() => { settings.state = 'UT'; renderSettings(); });
  await expect(page.locator('#print-form-btn')).toHaveCount(0);
});

test('Colorado form prints DR 2324 sheets of 13 drives with page totals, grand totals and one signature', async ({ page }) => {
  const drives = Array.from({ length: 15 }, (_, i) => sess({ id: 'co' + i, startTime: new Date(Date.UTC(2026, 8, 1 + i, 19)).toISOString(),
    duration: 60, nightSrc: 'manual', nightMin: i < 2 ? 20 : 0, isNight: i < 2, notes: i === 0 ? 'Parking <b>lot</b>' : '' }));
  await openApp(page, { clock: new Date('2026-10-10T12:00:00Z'), settings: { state: 'CO', driverName: 'Rae', priorTotal: 4, priorNight: 1 }, sessions: drives });
  const html = await printForm(page);
  for (const s of ['<title>DR 2324', 'Drive Time Log Sheet', 'Permit number', "Verifier's initials", 'Log sheet 1 of 2', 'Log sheet 2 of 2',
    'Colorado accepts only its own Drive Time Log Sheet', 'must be at least 50 hours', 'must be at least 10 hours',
    'I certify that the above total hours of driving experience is true and accurate', 'DR2324_2022.pdf', 'It is not the official form'])
    expect(html).toContain(s);
  const sheets = html.split('<table class="form-table co-sheet">').slice(1);
  expect(sheets).toHaveLength(2);
  const rowsOf = t => t.split('<tbody>')[1].split('</tbody>')[0].split('</tr>').filter(r => r.includes('<td')).map(r => [...r.matchAll(/<td[^>]*>([^<]*)<\/td>/g)].map(m => m[1]));
  const first = rowsOf(sheets[0]);
  expect(first).toHaveLength(13);
  expect(first[0].slice(0, 4)).toEqual(['09/01/2026', '', '1 h 0 m', '0 h 20 m']);
  expect(sheets[0]).toContain('Parking &lt;b&gt;lot&lt;/b&gt;');
  expect(rowsOf(sheets[1])).toHaveLength(2);
  expect(sheets[0]).toMatch(/Totals for this page<\/strong><\/td><td class="num">13 h 0 m<\/td><td class="num">0 h 40 m/);
  expect(sheets[1]).toMatch(/Totals for this page<\/strong><\/td><td class="num">2 h 0 m<\/td><td class="num">0 h 0 m/);
  expect(html).toContain('<td class="num" id="co-grand">15 h 0 m</td>');
  expect(html).toContain('<td class="num" id="co-grand-night">0 h 40 m</td>');
  expect(html).toContain('4.0 h (1.0 at night) were logged before ReadyToRoll');
  expect(html.split('class="page-break"')).toHaveLength(2);   // only the second sheet starts a new page
  expect(html.split('Signature</div>')).toHaveLength(2);
});

test('Colorado form with no drives prints one empty sheet and no prior-hours line', async ({ page }) => {
  await openApp(page, { settings: { state: 'CO' }, sessions: [] });
  const html = await printForm(page);
  expect(html).toContain('Log sheet 1 of 1');
  expect(html).toContain('<td class="num" id="co-grand">0 h 0 m</td>');
  expect(html).not.toContain('co-prior');
  await page.evaluate(() => navigate('settings'));
  await expect(page.locator('#print-form-btn')).toHaveText('Print DR 2324');
});

// Nevada DLD-130 (B41). No GPS position, so the split uses the Nevada centre: sun up at 6 PM on 1 Oct, down at 6:30 AM on 3 Oct.
const NV_DRIVES = () => [
  sess({ id: 'nv1', startTime: '2026-10-02T01:00:00.000Z', duration: 90, nightSrc: 'manual', nightMin: 30, notes: 'x' }),
  sess({ id: 'nv2', startTime: '2026-10-03T13:30:00.000Z', duration: 60, nightSrc: 'manual', nightMin: 20 }),
  sess({ id: 'nv3', startTime: '2026-10-02T22:00:00.000Z', duration: 45 }),
];

test('Nevada form prints DLD-130 with day and night columns, AM/PM times, minutes and split drives on both sides', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-10T12:00:00Z'), settings: { state: 'NV', driverName: 'Sky <b>Lee</b>', priorTotal: 2, priorNight: 0.5 }, sessions: NV_DRIVES() });
  const html = (await printForm(page)).replace(/ /g, ' ');
  for (const s of ['<title>DLD-130', 'Beginning Driver Experience Log', 'NRS 483.2521', 'Instruction permit or restricted licence no.',
    'Column A – Daytime driving', 'Column B – Nighttime driving', 'blue or black ink', 'no military time', '3,000 minutes', '6,000 minutes',
    'NRS 483.267, 483.270 or 483.280', 'Notary Public or Field Services Representative', 'Signatures must be originals', 'dld130.pdf', 'Sky &lt;b&gt;Lee&lt;/b&gt;'])
    expect(html).toContain(s);
  const sheets = html.split('<table class="form-table nv-sheet">').slice(1);
  expect(sheets).toHaveLength(1);
  expect(tbodyRows(sheets[0])).toEqual([
    ['10/01/2026', '6:00 PM', '7:00 PM', '60', '10/01/2026', '7:00 PM', '7:30 PM', '30'],
    ['10/02/2026', '3:00 PM', '3:45 PM', '45', '10/03/2026', '6:30 AM', '6:50 AM', '20'],
    ['10/03/2026', '6:50 AM', '7:30 AM', '40', '', '', '', ''],
  ]);
  expect(sheets[0]).toMatch(/Subtotal Column A<\/strong><\/td><td class="num">145<\/td>.*Subtotal Column B<\/strong><\/td><td class="num">50</);
  expect(html).toContain('<td class="num" id="nv-before">0</td>');
  expect(html).toContain('<td class="num" id="nv-total">195</td>');
  expect(html).toContain('<td class="num" id="nv-hours">3.3</td>');
  expect(html).toContain('<td class="num" id="nv-night">50</td>');
  expect(html).toContain('<td class="num" id="nv-grand">195 / 3.3</td>');
  expect(html).toContain('2.0 h (0.5 at night) were logged before ReadyToRoll');
  expect(html).not.toMatch(/\b(1[3-9]|2[0-3]):\d\d\b/);   // no military time anywhere
});

test('Nevada form starts a new sheet after 20 lines and carries the earlier sheets into the last one', async ({ page }) => {
  const drives = Array.from({ length: 22 }, (_, i) => sess({ id: 'nd' + i, startTime: new Date(Date.UTC(2026, 8, 1 + i, 19)).toISOString(), duration: 30 }));
  drives.push(sess({ id: 'nn', startTime: '2026-09-05T05:00:00.000Z', duration: 40, nightSrc: 'manual', nightMin: 40, isNight: true }));
  await openApp(page, { clock: new Date('2026-10-10T12:00:00Z'), settings: { state: 'NV' }, sessions: drives });
  const html = await printForm(page);
  const sheets = html.split('<table class="form-table nv-sheet">').slice(1);
  expect(sheets).toHaveLength(2);
  expect(html).toContain('Log sheet 2 of 2');
  expect(tbodyRows(sheets[0])).toHaveLength(20);
  expect(tbodyRows(sheets[1])).toHaveLength(2);
  expect(sheets[0]).toContain('Minutes on this sheet (carry to the last sheet)</td><td class="num">640</td>');
  expect(html).toContain('<td class="num" id="nv-before">640</td>');
  expect(html).toContain('<td class="num" id="nv-total">700</td>');
  expect(html).not.toContain('nv-prior');
  await page.evaluate(() => navigate('settings'));
  await expect(page.locator('#print-form-btn')).toHaveText('Print DLD-130');
});

// North Carolina DL-4A (B41): day, night and total per drive with the supervisor's name and licence; weeks over 10 hours flagged.
test('North Carolina form prints DL-4A with day, night and total time, supervisors and the 10-hours-a-week cap', async ({ page }) => {
  const drives = [
    sess({ id: 'n1', startTime: '2026-10-05T19:00:00.000Z', duration: 300, nightSrc: 'manual', nightMin: 0, supervisor: 'Pat <b>Parent</b>', supervisorLicense: 'NC 123456' }),
    sess({ id: 'n2', startTime: '2026-10-06T19:00:00.000Z', duration: 300, nightSrc: 'manual', nightMin: 45, isNight: true, supervisor: 'Pat', supervisorLicense: 'NC 123456' }),
    sess({ id: 'n3', startTime: '2026-10-08T19:00:00.000Z', duration: 60, supervisor: 'Gran', supervisorLicense: '' }),
    sess({ id: 'n4', startTime: '2026-10-12T19:00:00.000Z', duration: 60, supervisor: 'Gran', supervisorLicense: 'VA 9' }),
  ];
  await openApp(page, { clock: new Date('2026-10-20T12:00:00Z'), settings: { state: 'NC', driverName: 'Jo <i>Ray</i>', priorTotal: 3, priorNight: 1 }, sessions: drives });
  const html = await printForm(page);
  for (const s of ['<title>DL-4A', 'Level 2 Limited Provisional Driver License', 'at least 60 hours', 'no more than 10 hours a week',
    'licence for at least five years', "Customer's DL number", 'in accordance with N.C. G.S. 20-11(d)', "Supervising driver's signature",
    'falsified', 'Supervising driver&#39;s DL (number and state)', 'DL-4A.pdf', 'It is not the official form', 'Jo &lt;i&gt;Ray&lt;/i&gt;'])
    expect(html.replace(/'/g, '&#39;')).toContain(s.replace(/'/g, '&#39;'));
  const log = html.split('<table class="form-table nc-log">')[1];
  expect(tbodyRows(log)).toEqual([
    ['10/05/2026', '5 h 0 m', '0 h 0 m', '5 h 0 m', 'Pat &lt;b&gt;Parent&lt;/b&gt;', 'NC 123456'],
    ['10/06/2026', '4 h 15 m', '0 h 45 m', '5 h 0 m', 'Pat', 'NC 123456'],
    ['10/08/2026', '1 h 0 m', '0 h 0 m', '1 h 0 m', 'Gran', ''],
    ['10/12/2026', '1 h 0 m', '0 h 0 m', '1 h 0 m', 'Gran', 'VA 9'],
  ]);
  expect(html).toContain('<td class="num" id="nc-day">11 h 15 m</td>');
  expect(html).toContain('<td class="num" id="nc-night">0 h 45 m</td>');
  expect(html).toContain('<td class="num" id="nc-grand">12 h 0 m</td>');
  expect(html).toContain('1 week has more than 10 hours logged. Counting at most 10 hours a week gives 11 h 0 m.');
  expect(html).toContain('1 drive has no supervisor licence number');
  expect(html).toContain('3.0 h (1.0 at night) were logged before ReadyToRoll');
});

test('North Carolina form with no drives has zero totals, no week warning, and the Settings button', async ({ page }) => {
  await openApp(page, { settings: { state: 'NC' }, sessions: [] });
  const html = await printForm(page);
  expect(html).toContain('<td class="num" id="nc-grand">0 h 0 m</td>');
  expect(html).not.toContain('nc-week');
  expect(html).not.toContain('nc-prior');
  await page.evaluate(() => navigate('settings'));
  await expect(page.locator('#print-form-btn')).toHaveText('Print DL-4A');
});

test('Vermont form prints VN-210 columns of 25, 24 and 6 lines with environment, minutes and the parent certification', async ({ page }) => {
  const drives = [
    sess({ id: 'v1', startTime: '2026-10-05T14:00:00.000Z', duration: 30, nightSrc: 'manual', nightMin: 0, tags: ['city'], notes: 'Hill <b>starts</b>' }),
    sess({ id: 'v2', startTime: '2026-10-06T23:00:00.000Z', duration: 60, nightSrc: 'manual', nightMin: 60, isNight: true, tags: ['highway', 'rain', 'confident'] }),
    sess({ id: 'v3', startTime: '2026-10-07T22:30:00.000Z', duration: 90, nightSrc: 'manual', nightMin: 40, tags: ['parking'] }),
  ];
  await openApp(page, { clock: new Date('2026-10-20T12:00:00Z'), settings: { state: 'VT', driverName: 'Al <i>Fox</i>', priorTotal: 2, priorNight: 1 }, sessions: drives });
  expect(await page.evaluate(() => getReqs().nightOffsetMin)).toBe(30);
  const html = await printForm(page);
  for (const s of ['<title>VN-210', 'Driving Practice Log Sheet', 'Montpelier', "Learner&#39;s permit number", 'at least 40 hours',
    '30 minutes after sunset', 'Column 1', 'Column 2', 'Column 3', 'Initials of provider', '23 VSA §202 and §203',
    'convicted of any motor vehicle', 'Parent/guardian license #', 'VN-210-Driving_Practice_Log_Sheet.pdf', 'It is not the official form', 'Al &lt;i&gt;Fox&lt;/i&gt;'])
    expect(html.replace(/'/g, '&#39;')).toContain(s.replace(/'/g, '&#39;'));
  const col1 = html.split('<table class="form-table vt-col">')[1];
  expect(tbodyRows(col1)).toEqual([
    ['10/05/2026', '7:00 AM', 'Hill &lt;b&gt;starts&lt;/b&gt;', 'City - Daytime', '30 min', ''],
    ['10/06/2026', '4:00 PM', '', 'Highway, Rain - Nighttime', '60 min', ''],
    ['10/07/2026', '3:30 PM', '', 'Parking lot - Day and night', '90 min', ''],
  ]);
  expect(html).not.toContain('<table class="form-table vt-extra">');
  expect(html).toContain('<td class="num" id="vt-c12">3 h 0 m</td>');
  expect(html).toContain('<td class="num" id="vt-c3">0 h 0 m</td>');
  expect(html).toContain('<td class="num" id="vt-grand">3 h 0 m</td>');
  expect(html).toContain('<td class="num" id="vt-night">1 h 40 m</td>');
  expect(html).toContain('2 drives have no notes');
  expect(html).toContain('2.0 h (1.0 at night) were logged before ReadyToRoll');
  await page.evaluate(() => navigate('settings'));
  await expect(page.locator('#print-form-btn')).toHaveText('Print VN-210');
});

test('Vermont form fills Column 1, 2 and 3 in order, then additional sheets of 25 with their own total', async ({ page }) => {
  const drives = Array.from({ length: 60 }, (_, i) => sess({ id: 'w' + i, startTime: new Date(Date.UTC(2026, 6, 1 + i, 15)).toISOString(),
    duration: 10, nightSrc: 'manual', nightMin: 0, notes: 'd' + i }));
  await openApp(page, { clock: new Date('2026-10-20T12:00:00Z'), settings: { state: 'VT' }, sessions: drives });
  const html = await printForm(page);
  const cols = html.split('<table class="form-table vt-col">').slice(1).map(tbodyRows);
  expect(cols.map(c => c.length)).toEqual([25, 24, 6]);
  expect(cols[0][0][2]).toBe('d0');
  expect(cols[2][5][2]).toBe('d54');
  const extra = html.split('<table class="form-table vt-extra">').slice(1).map(tbodyRows);
  expect(extra.map(c => c.length)).toEqual([5]);
  expect(html).toContain('Additional sheet 1');
  expect(html).toContain('<td class="num" id="vt-c12">8 h 10 m</td>');
  expect(html).toContain('<td class="num" id="vt-c3">1 h 0 m</td>');
  expect(html).toContain('<td class="num" id="vt-extra">0 h 50 m</td>');
  expect(html).toContain('<td class="num" id="vt-grand">10 h 0 m</td>');
  expect(html).not.toContain('vt-skills');
});

test('Maine form prints MVE-21 with date and time, hours, after-dark hours, supervisor and licence, totals and the certification', async ({ page }) => {
  const drives = [
    sess({ id: 'm1', startTime: '2026-10-05T14:00:00.000Z', duration: 75, nightSrc: 'manual', nightMin: 0, supervisor: 'Pat <b>Parent</b>', supervisorLicense: 'ME123' }),
    sess({ id: 'm2', startTime: '2026-10-06T23:00:00.000Z', duration: 60, nightSrc: 'manual', nightMin: 45, isNight: true, supervisor: '', supervisorLicense: '' }),
  ];
  await openApp(page, { clock: new Date('2026-10-20T12:00:00Z'), settings: { state: 'ME', driverName: 'Al <i>Fox</i>', priorTotal: 3, priorNight: 1 }, sessions: drives });
  const html = await printForm(page);
  for (const s of ['<title>MVE-21', 'Driving Log', 'Bureau of Motor Vehicles', 'History number', 'at least 70 hours', 'after dark',
    'hold your permit for 6 months', 'Copy 1, page 1', 'Supervising driver&#39;s name and age', 'step-parent, guardian or spouse',
    'completed 70 hours of actual driving', 'Relationship', '29 State House Station, Augusta, ME 04333-0029', 'Class E crime',
    'MVE-21%20Permittee%20Driving%20Log', 'It is not the official form', 'Al &lt;i&gt;Fox&lt;/i&gt;', 'id="me-age"'])
    expect(html.replace(/'/g, '&#39;')).toContain(s.replace(/'/g, '&#39;'));
  expect(tbodyRows(html.split('<table class="form-table me-log">')[1])).toEqual([
    ['10/05/2026 7:00 AM', '1 h 15 m', '0 h 0 m', 'Pat &lt;b&gt;Parent&lt;/b&gt;, age ____', 'ME123'],
    ['10/06/2026 4:00 PM', '1 h 0 m', '0 h 45 m', '', ''],
  ]);
  expect(html).not.toContain('Copy 1, page 2');
  expect(html).toContain('<td class="num" id="me-total">2 h 15 m</td>');
  expect(html).toContain('<td class="num" id="me-night">0 h 45 m</td>');
  expect(html).toContain('1 drive has no supervisor licence number');
  expect(html).toContain('3.0 h (1.0 at night) were logged before ReadyToRoll');
  await page.evaluate(() => navigate('settings'));
  await expect(page.locator('#print-form-btn')).toHaveText('Print MVE-21');
});

test('Maine form puts 25 lines on page 1 and 24 on page 2, then starts another copy', async ({ page }) => {
  const drives = Array.from({ length: 60 }, (_, i) => sess({ id: 'n' + i, startTime: new Date(Date.UTC(2026, 6, 1 + i, 15)).toISOString(),
    duration: 10, nightSrc: 'manual', nightMin: 0, supervisor: 'Sam', supervisorLicense: 'L' + i }));
  await openApp(page, { clock: new Date('2026-10-20T12:00:00Z'), settings: { state: 'ME' }, sessions: drives });
  const html = await printForm(page);
  const pages = html.split('<table class="form-table me-log">').slice(1).map(tbodyRows);
  expect(pages.map(p => p.length)).toEqual([25, 24, 11]);
  expect(pages[0][0][4]).toBe('L0');
  expect(pages[1][23][4]).toBe('L48');
  expect(pages[2][10][4]).toBe('L59');
  expect(html).toContain('Copy 2, page 1');
  expect(html).toContain('<td class="num" id="me-total">10 h 0 m</td>');
  expect(html).not.toContain('no supervisor licence number');
  expect(html).not.toContain('id="me-prior"');
});

test('Maine form with no drives prints one empty page and zero totals', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-20T12:00:00Z'), settings: { state: 'ME' }, sessions: [] });
  const html = await printForm(page);
  expect(html.split('<table class="form-table me-log">').length).toBe(2);
  expect(html).toContain('<td class="num" id="me-total">0 h 0 m</td>');
});

test('Nebraska form prints the 50-hour certification and a supporting log with day and sunset-to-sunrise time', async ({ page }) => {
  const drives = [
    sess({ id: 'e1', startTime: '2026-10-05T14:00:00.000Z', endTime: '2026-10-05T15:15:00.000Z', duration: 75, nightSrc: 'manual', nightMin: 0, supervisor: 'Pat <b>Parent</b>', supervisorLicense: 'NE9' }),
    sess({ id: 'e2', startTime: '2026-10-06T23:00:00.000Z', duration: 60, nightSrc: 'manual', nightMin: 45, isNight: true }),
  ];
  await openApp(page, { clock: new Date('2026-10-20T12:00:00Z'), settings: { state: 'NE', driverName: 'Al <i>Fox</i>', priorTotal: 3, priorNight: 1 }, sessions: drives });
  const html = await printForm(page);
  for (const s of ['<title>DMV 06-91/TSIE3', '50 Hour Certification', 'return this form to the examiner', 'Permit number',
    'at least 10 hours between sunset and sunrise', 'at least twenty-one years of age', 'licensed driver 21 years of age or older',
    'Supporting log', 'pop50hrcert.pdf', 'It is not the official form', 'Al &lt;i&gt;Fox&lt;/i&gt;'])
    expect(html).toContain(s);
  expect(tbodyRows(html.split('<table class="form-table ne-log">')[1])).toEqual([
    ['10/05/2026', '7:00 AM', '8:15 AM', 'Pat &lt;b&gt;Parent&lt;/b&gt;', 'NE9', '1 h 15 m', '0 h 0 m'],
    ['10/06/2026', '4:00 PM', '5:00 PM', '', '', '0 h 15 m', '0 h 45 m'],
  ]);
  expect(html).toContain('<span id="ne-total">2 h 15 m</span>');
  expect(html).toContain('<td class="num" id="ne-night">0 h 45 m</td>');
  expect(html).toContain('3.0 h (1.0 at night) were logged before ReadyToRoll');
  await page.evaluate(() => navigate('settings'));
  await expect(page.locator('#print-form-btn')).toHaveText('Print NE 50-hour certification');
});

test('Wisconsin form prints HS-303 with environment, skills, weather, day and night time, mentor QI for lessons and sub-totals', async ({ page }) => {
  const drives = [
    sess({ id: 'w1', startTime: '2026-10-05T14:00:00.000Z', duration: 75, nightSrc: 'manual', nightMin: 0, tags: ['city', 'highway'], notes: 'Merging <b>on</b>', weather: { code: 2, temp: 50 } }),
    sess({ id: 'w2', startTime: '2026-10-06T23:00:00.000Z', duration: 60, nightSrc: 'manual', nightMin: 45, isNight: true, tags: ['rural', 'rain', 'lesson'] }),
  ];
  await openApp(page, { clock: new Date('2026-10-20T12:00:00Z'), settings: { state: 'WI', driverName: 'Al <i>Fox</i>', priorTotal: 3, priorNight: 1 }, sessions: drives });
  const html = await printForm(page);
  for (const s of ['<title>HS-303', 'Supervised Driving Log', 'Wisconsin Department of Transportation', 'at least 50 hours',
    'may count as 2 hours, for at most 5 instructor hours', 'PD = parent designee', 'Copy 1, page 1', 'Copy 1, page 2', 'Mentor initials',
    'hs303.pdf', 'It is not the official form', 'Al &lt;i&gt;Fox&lt;/i&gt;', '1 drive has no notes'])
    expect(html).toContain(s);
  const pages = html.split('<table class="form-table wi-log">').slice(1);
  expect(pages).toHaveLength(2);
  expect(tbodyRows(pages[0])).toEqual([
    ['10/05/2026 7:00 AM', 'City, Highway', 'Merging &lt;b&gt;on&lt;/b&gt;', 'Partly cloudy', '', '1 h 15 m', '0 h 0 m', '', ''],
    ['10/06/2026 4:00 PM', 'Rural', '', 'Rain', '', '0 h 15 m', '0 h 45 m', 'QI', ''],
  ]);
  expect(tbodyRows(pages[1])).toEqual([]);
  expect(pages[1]).toContain('<td class="num">1 h 30 m</td><td class="num">0 h 45 m</td>');
  expect(pages[1]).toContain('<td colspan="2" class="num">2 h 15 m</td>');
  expect(html).toContain('<td class="num" id="wi-total">2 h 15 m</td>');
  expect(html).toContain('<td class="num" id="wi-night">0 h 45 m</td>');
  expect(html).toContain('<td class="num" id="wi-qi">1 h 0 m</td>');
  expect(html).toContain('3.0 h (1.0 at night) were logged before ReadyToRoll');
  await page.evaluate(() => navigate('settings'));
  await expect(page.locator('#print-form-btn')).toHaveText('Print HS-303');
});

test('Wisconsin form puts 16 lines on page 1 and 12 on page 2, sub-totals per copy, and always ends a copy on page 2', async ({ page }) => {
  const drives = Array.from({ length: 30 }, (_, i) => sess({ id: 'x' + i, startTime: new Date(Date.UTC(2026, 6, 1 + i, 15)).toISOString(),
    duration: 10, nightSrc: 'manual', nightMin: 0, notes: 'd' + i }));
  await openApp(page, { clock: new Date('2026-10-20T12:00:00Z'), settings: { state: 'WI' }, sessions: drives });
  const html = await printForm(page);
  const pages = html.split('<table class="form-table wi-log">').slice(1);
  expect(pages.map(p => tbodyRows(p).length)).toEqual([16, 12, 2, 0]);
  expect(tbodyRows(pages[1])[11][2]).toBe('d27');
  expect(pages[1]).toContain('<td colspan="2" class="num">4 h 40 m</td>');
  expect(pages[3]).toContain('<td colspan="2" class="num">0 h 20 m</td>');
  expect(html).toContain('<td class="num" id="wi-total">5 h 0 m</td>');
  expect(html).not.toContain('wi-qi');
  expect(html).not.toContain('wi-skills');
});

test('Wisconsin form with no drives prints one empty copy and zero totals', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-20T12:00:00Z'), settings: { state: 'WI' }, sessions: [] });
  const html = await printForm(page);
  expect(html.split('<table class="form-table wi-log">').length).toBe(3);
  expect(html).toContain('<td class="num" id="wi-total">0 h 0 m</td>');
});

test('Michigan form prints the lessons, log pages with subtotals, weather and notes, and the Segment 2 and skills test blocks', async ({ page }) => {
  const drives = [
    sess({ id: 'i1', startTime: '2026-10-05T14:00:00.000Z', duration: 75, nightSrc: 'manual', nightMin: 0, notes: 'Parking <b>lot</b>', weather: { code: 61, temp: 40 } }),
    sess({ id: 'i2', startTime: '2026-10-06T23:00:00.000Z', duration: 60, nightSrc: 'manual', nightMin: 45, isNight: true, tags: ['snow'] }),
  ];
  await openApp(page, { clock: new Date('2026-10-20T12:00:00Z'), settings: { state: 'MI', driverName: 'Al <i>Fox</i>', priorTotal: 3, priorNight: 1 }, sessions: drives });
  expect(await page.evaluate(() => getReqs().nightOffsetMin)).toBe(30);
  const html = await printForm(page);
  for (const s of ['<title>Michigan Supervised Driving Log', 'Freeway driving (10)', 'Roundabouts (2)', '30 minutes after sunset',
    'Segment 2 Driver Education', 'MCL 256.659', 'PA 300 of 1949', 'Grand total daytime hours (40 minimum)', 'Level 1 learner&#39;s license number',
    'Subtotal 1', 'Subtotal 2', 'Subtotal 3', 'Michigan_supervised_driving_log_572744_7.pdf', 'It is not the official form', 'Al &lt;i&gt;Fox&lt;/i&gt;', '1 drive has no notes, so the notes are'])
    expect(html.replace(/'/g, '&#39;')).toContain(s.replace(/'/g, '&#39;'));
  const pages = html.split('<table class="form-table mi-log">').slice(1);
  expect(pages).toHaveLength(3);
  expect(tbodyRows(pages[0])).toEqual([
    ['10/05/2026', '', '1 h 15 m', '0 h 0 m', 'Light rain', '', 'Parking &lt;b&gt;lot&lt;/b&gt;'],
    ['10/06/2026', '', '0 h 15 m', '0 h 45 m', 'Snow', '', ''],
  ]);
  expect(html).not.toContain('mi-extra');
  expect(html).toContain('<td class="num" id="mi-s12-day">1 h 30 m</td>');
  expect(html).toContain('<td class="num" id="mi-day">1 h 30 m</td>');
  expect(html).toContain('<td class="num" id="mi-night">0 h 45 m</td>');
  expect(html).toContain('<td class="num" id="mi-seg-day">1 h 30 m</td>');
  expect(html).not.toContain('(30 minimum) as of');
  expect(html).toContain('3.0 h (1.0 at night) were logged before ReadyToRoll');
  await page.evaluate(() => navigate('settings'));
  await expect(page.locator('#print-form-btn')).toHaveText('Print MI driving log');
});

test('Michigan form fills pages of 29, 36 and 15, then additional pages of 36, and dates the Segment 2 hours', async ({ page }) => {
  const drives = Array.from({ length: 100 }, (_, i) => sess({ id: 'y' + i, startTime: new Date(Date.UTC(2026, 3, 1 + i, 15)).toISOString(),
    duration: 30, nightSrc: 'manual', nightMin: i % 10 === 0 ? 30 : 0, notes: 'd' + i }));
  await openApp(page, { clock: new Date('2026-10-20T12:00:00Z'), settings: { state: 'MI' }, sessions: drives });
  const html = await printForm(page);
  const pages = html.split('<table class="form-table mi-log">').slice(1).map(tbodyRows);
  expect(pages.map(p => p.length)).toEqual([29, 36, 15]);
  expect(pages[2][14][6]).toBe('d79');
  const extra = html.split('<table class="form-table mi-extra">').slice(1).map(tbodyRows);
  expect(extra.map(p => p.length)).toEqual([20]);
  expect(html).toContain('<td class="num" id="mi-s12-day">29 h 0 m</td>');
  // 30 h is reached on the 60th drive (April 1 + 59 days = May 30); the 2 night hours (four night drives) came earlier
  expect(html).toContain('(30 minimum) as of 05/30/2026');
  expect(html).toContain('<td class="num" id="mi-seg-day">27 h 0 m</td>');
  expect(html).toContain('<td class="num" id="mi-seg-night">3 h 0 m</td>');
  expect(html).toContain('<td class="num" id="mi-night">5 h 0 m</td>');
  expect(html).not.toContain('mi-notes');
});

test('New York form prints the MV-262 certification, the driving school table and a supporting log after sunset', async ({ page }) => {
  const drives = [
    sess({ id: 'y1', startTime: '2026-10-05T14:00:00.000Z', endTime: '2026-10-05T15:15:00.000Z', duration: 75, nightSrc: 'manual', nightMin: 0, supervisor: 'Pat <b>Parent</b>', supervisorLicense: 'NY9', tags: ['lesson'] }),
    sess({ id: 'y2', startTime: '2026-10-06T23:00:00.000Z', duration: 60, nightSrc: 'manual', nightMin: 45, isNight: true }),
  ];
  await openApp(page, { clock: new Date('2026-10-20T12:00:00Z'), settings: { state: 'NY', driverName: 'Al <i>Fox</i>', priorTotal: 3, priorNight: 1 }, sessions: drives });
  const html = await printForm(page);
  for (const s of ['<title>MV-262', 'Certification of Supervised Driving', 'junior learner permit (class DJ or MJ)', 'Learner permit ID number',
    'including 15 hours after sunset', 'at least 21 years of age', 'regional restrictions', 'felony or misdemeanor', 'Name of government facility',
    'MV-1W', 'section 392 of the Vehicle and Traffic Law', 'Instructor certificate number', 'mv262.pdf', 'It is not the official form', 'Al &lt;i&gt;Fox&lt;/i&gt;'])
    expect(html).toContain(s);
  expect(tbodyRows(html.split('<table class="form-table ny-school">')[1])).toHaveLength(9);
  expect(html).toContain('<p class="form-warn" id="ny-lessons">1 h 15 m of your drives are tagged Pro lesson.');
  expect(tbodyRows(html.split('<table class="form-table ny-log">')[1])).toEqual([
    ['10/05/2026', '7:00 AM', '8:15 AM', 'Pat &lt;b&gt;Parent&lt;/b&gt;', 'NY9', '1 h 15 m', '0 h 0 m'],
    ['10/06/2026', '4:00 PM', '5:00 PM', '', '', '0 h 15 m', '0 h 45 m'],
  ]);
  expect(html).toContain('<span id="ny-total">2 h 15 m</span>');
  expect(html).toContain('<td class="num" id="ny-night">0 h 45 m</td>');
  expect(html).toContain('3.0 h (1.0 at night) were logged before ReadyToRoll');
  await page.evaluate(() => navigate('settings'));
  await expect(page.locator('#print-form-btn')).toHaveText('Print MV-262');
});

test('New York form with no drives prints nine blank school rows, an empty log and no lesson or prior-hours line', async ({ page }) => {
  await openApp(page, { settings: { state: 'NY', driverName: '' }, sessions: [] });
  const html = await printForm(page);
  expect(tbodyRows(html.split('<table class="form-table ny-school">')[1])).toHaveLength(9);
  expect(tbodyRows(html.split('<table class="form-table ny-log">')[1])).toEqual([]);
  expect(html).toContain('<span id="ny-total">0 h 0 m</span>');
  expect(html).not.toContain('ny-lessons');
  expect(html).not.toContain('ny-prior');
  expect(html).toContain('<h2 class="page-break">Supporting log</h2>');
});

test('New Jersey form prints the BA-CSD certification, the suspension warning and a supporting log in darkness', async ({ page }) => {
  const drives = [
    sess({ id: 'j1', startTime: '2026-10-05T14:00:00.000Z', endTime: '2026-10-05T15:15:00.000Z', duration: 75, nightSrc: 'manual', nightMin: 0, supervisor: 'Pat <b>Parent</b>', supervisorLicense: 'NJ9' }),
    sess({ id: 'j2', startTime: '2026-10-06T23:00:00.000Z', duration: 60, nightSrc: 'manual', nightMin: 45, isNight: true }),
  ];
  await openApp(page, { clock: new Date('2026-10-20T12:00:00Z'), settings: { state: 'NJ', driverName: 'Al <i>Fox</i>' }, sessions: drives });
  const html = await printForm(page);
  for (const s of ['<title>BA-CSD', 'Certification of Supervised Driving', 'P.O. Box 129, Trenton, NJ 08666-0129', 'Print and sign by hand',
    'special learner\'s permit', 'including 10 hours during darkness', 'suspended for six months', 'valid New Jersey driver\'s license',
    'Signature of parent, guardian, or supervising driver', 'BA-CSD.pdf', 'It is not the official form', 'Supporting log for Al &lt;i&gt;Fox&lt;/i&gt;'])
    expect(html).toContain(s);
  expect(tbodyRows(html.split('<table class="form-table nj-log">')[1])).toEqual([
    ['10/05/2026', '7:00 AM', '8:15 AM', 'Pat &lt;b&gt;Parent&lt;/b&gt;', 'NJ9', '1 h 15 m', '0 h 0 m'],
    ['10/06/2026', '4:00 PM', '5:00 PM', '', '', '0 h 15 m', '0 h 45 m'],
  ]);
  expect(html).toContain('<span id="nj-total">2 h 15 m</span>');
  expect(html).toContain('<td class="num" id="nj-night">0 h 45 m</td>');
  expect(html).not.toContain('nj-prior');
  await page.evaluate(() => navigate('settings'));
  await expect(page.locator('#print-form-btn')).toHaveText('Print BA-CSD');
});

test('Kentucky form prints the day and night records with dates, time and blank initials, both signatures and the KSP block', async ({ page }) => {
  const drives = [
    sess({ id: 'k1', startTime: '2026-10-05T14:00:00.000Z', duration: 75, nightSrc: 'manual', nightMin: 0, supervisor: 'Pat' }),
    sess({ id: 'k2', startTime: '2026-10-06T23:00:00.000Z', duration: 60, nightSrc: 'manual', nightMin: 45, isNight: true }),
    sess({ id: 'k3', startTime: '2026-10-08T03:00:00.000Z', duration: 30, nightSrc: 'manual', nightMin: 30, isNight: true }),
  ];
  await openApp(page, { clock: new Date('2026-10-20T12:00:00Z'), settings: { state: 'KY', driverName: 'Al <i>Fox</i>', priorTotal: 3, priorNight: 1 }, sessions: drives });
  const html = await printForm(page);
  for (const s of ['<title>Kentucky Practice Driving Log', 'Applicant: Al &lt;i&gt;Fox&lt;/i&gt;', 'Kentucky State Police license examiner before the skills test',
    '60 hours of driving practice, 10 of them at night', 'Day driving record (50 hours mandatory)', 'Night driving record (10 hours mandatory)',
    'this practice-driving log is correct', "Applicant's signature", 'Parent/guardian signature', 'documented 60 hours of driving', 'KSP license examiner',
    'Practice-Driving-Log-03-25.pdf', 'It is not the official form'])
    expect(html).toContain(s);
  expect(tbodyRows(html.split('<table class="form-table ky-day">')[1])).toEqual([['10/05/2026', '1 h 15 m', ''], ['10/06/2026', '0 h 15 m', '']]);
  expect(tbodyRows(html.split('<table class="form-table ky-night">')[1])).toEqual([['10/06/2026', '0 h 45 m', ''], ['10/07/2026', '0 h 30 m', '']]);
  expect(html).toContain('<td class="num" id="ky-day-total">1 h 30 m</td>');
  expect(html).toContain('<td class="num" id="ky-night-total">1 h 15 m</td>');
  expect(html).toContain('<strong id="ky-total">2 h 45 m</strong>');
  expect(html).toContain('3.0 h (1.0 at night) were logged before ReadyToRoll');
  await page.evaluate(() => navigate('settings'));
  await expect(page.locator('#print-form-btn')).toHaveText('Print KY driving log');
});

test('Kentucky form puts 32 day lines and 33 night lines a page, with the total on the last page of each record', async ({ page }) => {
  const drives = [];
  for (let i = 0; i < 40; i++) drives.push(sess({ id: 'kd' + i, startTime: new Date(Date.UTC(2026, 5, 1 + i, 16)).toISOString(), duration: 60, nightSrc: 'manual', nightMin: i < 35 ? 10 : 0 }));
  await openApp(page, { clock: new Date('2026-10-20T12:00:00Z'), settings: { state: 'KY', driverName: '' }, sessions: drives });
  const html = await printForm(page);
  const day = html.split('<table class="form-table ky-day">').slice(1), night = html.split('<table class="form-table ky-night">').slice(1);
  expect(day.map(t => tbodyRows(t).length)).toEqual([32, 8]);
  expect(night.map(t => tbodyRows(t).length)).toEqual([33, 2]);
  expect(html).toContain('Day driving record (50 hours mandatory), page 2 of 2');
  expect(html).toContain('Night driving record (10 hours mandatory), page 1 of 2');
  expect(day[0]).not.toContain('<tfoot>');
  expect(html).toContain('<td class="num" id="ky-day-total">34 h 10 m</td>');
  expect(html).toContain('<td class="num" id="ky-night-total">5 h 50 m</td>');
  expect(html).not.toContain('Applicant:');
  expect(html).not.toContain('ky-prior');
});

test('Kentucky form with no drives prints an empty day and night record with zero totals', async ({ page }) => {
  await openApp(page, { settings: { state: 'KY' }, sessions: [] });
  const html = await printForm(page);
  expect(tbodyRows(html.split('<table class="form-table ky-day">')[1])).toEqual([]);
  expect(tbodyRows(html.split('<table class="form-table ky-night">')[1])).toEqual([]);
  expect(html).toContain('<td class="num" id="ky-day-total">0 h 0 m</td>');
  expect(html).toContain('<strong id="ky-total">0 h 0 m</strong>');
});

test('Pennsylvania form prints DL-180C with the 65/10/5 certification, the notary block and a log with inclement weather', async ({ page }) => {
  const drives = [
    sess({ id: 'p1', startTime: '2026-10-05T14:00:00.000Z', endTime: '2026-10-05T15:15:00.000Z', duration: 75, nightSrc: 'manual', nightMin: 0, supervisor: 'Pat <b>Parent</b>', supervisorLicense: 'PA9', weather: { temp: 50, code: 61 } }),
    sess({ id: 'p2', startTime: '2026-10-06T23:00:00.000Z', duration: 60, nightSrc: 'manual', nightMin: 45, isNight: true, tags: ['snow'] }),
    sess({ id: 'p3', startTime: '2026-10-07T16:00:00.000Z', duration: 30, nightSrc: 'manual', nightMin: 0, weather: { temp: 70, code: 1 } }),
  ];
  await openApp(page, { clock: new Date('2026-10-20T12:00:00Z'), settings: { state: 'PA', driverName: 'Al <i>Fox</i>', priorTotal: 3, priorNight: 1 }, sessions: drives });
  const html = await printForm(page);
  for (const s of ['<title>DL-180C', 'Parent or Guardian Certification Form', "Learner's permit number", 'at least 65 hours of supervised practical driving',
    '10 hours of nighttime driving and 5 hours of inclement weather driving', '21 years of age or older', 'dangers of distracted driving',
    'basic rider course', 'end-of-course skill test teacher', 'person in loco parentis or spouse at least 18', 'Exam center', 'Or instructor #',
    'Subscribed and sworn to before me', '(Seal)', 'not going with the teen driver', 'dl-180c.pdf', 'It is not the official form', 'Al &lt;i&gt;Fox&lt;/i&gt;'])
    expect(html).toContain(s);
  expect(tbodyRows(html.split('<table class="form-table pa-log">')[1])).toEqual([
    ['10/05/2026', '7:00 AM', '8:15 AM', 'Pat &lt;b&gt;Parent&lt;/b&gt;', 'PA9', '1 h 15 m', '0 h 0 m', 'Yes'],
    ['10/06/2026', '4:00 PM', '5:00 PM', '', '', '0 h 15 m', '0 h 45 m', 'Yes'],
    ['10/07/2026', '9:00 AM', '9:30 AM', '', '', '0 h 30 m', '0 h 0 m', ''],
  ]);
  expect(html).toContain('<span id="pa-total">2 h 45 m</span>');
  expect(html).toContain('<td class="num" id="pa-night">0 h 45 m</td>');
  expect(html).toContain('<td class="num" id="pa-wx">2 h 15 m</td>');
  expect(html).toContain('3.0 h (1.0 at night) were logged before ReadyToRoll');
  await page.evaluate(() => navigate('settings'));
  await expect(page.locator('#print-form-btn')).toHaveText('Print DL-180C');
});

test('Pennsylvania form with no drives prints the certification, an empty log and zero inclement time', async ({ page }) => {
  await openApp(page, { settings: { state: 'PA', driverName: '' }, sessions: [] });
  const html = await printForm(page);
  expect(tbodyRows(html.split('<table class="form-table pa-log">')[1])).toEqual([]);
  expect(html).toContain('<td class="num" id="pa-wx">0 h 0 m</td>');
  expect(html).not.toContain('pa-prior');
  expect(html).toContain('<th>Inclement weather</th>');
});
