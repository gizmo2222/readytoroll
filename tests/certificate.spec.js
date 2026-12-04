// Completion certificate (B14): once every hour requirement is met, home, the dashboard and Settings offer a
// certificate to print and a PNG to share. It carries totals only: no route, place, supervisor, licence or note.
const { test, expect, openApp, sess } = require('./helpers');

// California: 50 hours, 10 at night. Manual night minutes so the split doesn't depend on the sun.
const DONE = () => [
  sess({ id: 'c1', startTime: '2026-09-01T17:00:00.000Z', duration: 1200, distance: 300, route: [{ lat: 34.1, lng: -118.3, t: 1, speed: 30 }],
    startLocation: { lat: 34.1, lng: -118.3, name: '742 Evergreen Terrace' }, supervisor: 'Marge Simpson', supervisorLicense: 'D1234567', notes: 'left from home' }),
  sess({ id: 'c2', startTime: '2026-09-10T17:00:00.000Z', duration: 1200, nightSrc: 'manual', nightMin: 600, isNight: true, distance: 200 }),
  sess({ id: 'c3', startTime: '2026-09-20T17:00:00.000Z', duration: 600, distance: 100 }),   // this one reaches 50 h
  sess({ id: 'c4', startTime: '2026-09-25T17:00:00.000Z', duration: 120 }),
];
const SECRETS = ['Evergreen', 'Marge', 'D1234567', 'left from home', '34.1', '-118.3'];

function stubPrintWindow(page) {
  return page.evaluate(() => {
    window.__printed = [];
    window.open = () => ({ document: { write: h => window.__printed.push(h), close() {} }, focus() {}, print() { window.__printCalls = (window.__printCalls || 0) + 1; } });
  });
}

test('no certificate card or button before every requirement is met', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-10T12:00:00Z'), settings: { state: 'CA' }, sessions: DONE().slice(2) });
  await expect(page.locator('#home-content')).toBeVisible();
  await expect(page.locator('#cert-card')).toHaveCount(0);
  await page.evaluate(() => navigate('settings'));
  await expect(page.locator('#print-cert-btn')).toHaveCount(0);
});

test('home, the dashboard and Settings offer the certificate once the hours are met', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-10T12:00:00Z'), settings: { state: 'CA' }, sessions: DONE() });
  await expect(page.locator('#home-content #cert-card')).toContainText('You finished your hours');
  await page.evaluate(() => navigate('dashboard'));
  await expect(page.locator('#dash-content #cert-card')).toBeVisible();
  await page.evaluate(() => navigate('settings'));
  await expect(page.locator('#print-cert-btn')).toBeVisible();
});

test('printed certificate shows the totals and the date the hours were met, and nothing private', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-10T12:00:00Z'), settings: { state: 'CA', driverName: 'Jamie <i>Lee</i>' }, sessions: DONE() });
  await stubPrintWindow(page);
  await page.evaluate(() => printLog('certificate'));
  const html = await page.evaluate(() => window.__printed.join(''));
  expect(html).toContain('Certificate of Completion');
  expect(html).toContain('<title>ReadyToRoll certificate');
  expect(html).toContain('Jamie &lt;i&gt;Lee&lt;/i&gt;');
  expect(html).not.toContain('<i>Lee');
  expect(html).toContain('California');
  expect(html).toContain('52.0 of 50 required');
  expect(html).toContain('10.0 of 10 required');
  expect(html).toContain('<th>Drives</th><td>4</td>');
  expect(html).toContain('<th>Miles</th><td>600</td>');
  expect(html).toContain('September 20, 2026');   // c3 met the 50 hours, not the last drive (c4)
  expect(html).toContain('Practice from September 1, 2026');
  expect(html).toContain('not an official state form');
  expect(html).toContain('size:landscape');
  for (const s of SECRETS) expect(html).not.toContain(s);
});

test('the ordinary log print does not pick up the landscape certificate page', async ({ page }) => {
  await openApp(page, { settings: { state: 'CA' }, sessions: DONE() });
  await stubPrintWindow(page);
  await page.evaluate(() => printLog());
  const html = await page.evaluate(() => window.__printed.join(''));
  expect(html).toContain('Supervised Driving Record');
  expect(html).not.toContain('size:landscape');
});

test('a certificate printed before the hours are met says so', async ({ page }) => {
  await openApp(page, { settings: { state: 'CA' }, sessions: DONE().slice(3) });
  await stubPrintWindow(page);
  await page.evaluate(() => printLog('certificate'));
  expect(await page.evaluate(() => window.__printed.join(''))).toContain('Not finished yet');
});

test('share hands a totals-only PNG to the share sheet, or downloads it', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-10T12:00:00Z'), settings: { state: 'CA', driverName: 'Jamie' }, sessions: DONE() });
  await page.evaluate(() => {
    window.__shares = []; window.__drawn = [];
    const ft = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (t, ...r) { window.__drawn.push(String(t)); return ft.call(this, t, ...r); };
    const def = (k, v) => Object.defineProperty(navigator, k, { configurable: true, value: v });
    def('canShare', () => true);
    def('share', async d => { window.__shares.push(d); window.__file = d.files && d.files[0]; });
  });
  await page.evaluate(() => shareCertificate());
  await page.waitForFunction(() => window.__shares.length === 1);
  const r = await page.evaluate(async () => {
    const f = window.__file, b = new Uint8Array(await f.arrayBuffer());
    return { name: f.name, type: f.type, sig: Array.from(b.slice(0, 4)), text: window.__shares[0].text, drawn: window.__drawn.join('|') };
  });
  expect(r.name).toBe('ReadyToRoll-certificate.png');
  expect(r.type).toBe('image/png');
  expect(r.sig).toEqual([0x89, 0x50, 0x4e, 0x47]);
  expect(r.text).toContain('52.0 h');
  expect(r.drawn).toContain('Certificate of Completion');
  expect(r.drawn).toContain('Jamie');
  expect(r.drawn).toContain('Completed September 20, 2026');
  for (const s of SECRETS) { expect(r.drawn).not.toContain(s); expect(r.text).not.toContain(s); }

  // no share sheet: the PNG downloads
  await page.evaluate(() => { Object.defineProperty(navigator, 'share', { configurable: true, value: undefined }); });
  const [dl] = await Promise.all([page.waitForEvent('download'), page.evaluate(() => shareCertificate())]);
  expect(dl.suggestedFilename()).toBe('ReadyToRoll-certificate.png');
  await expect(page.locator('#toast')).toContainText('Certificate saved');
});

test('share before the hours are met only explains', async ({ page }) => {
  await openApp(page, { settings: { state: 'CA' }, sessions: DONE().slice(3) });
  await page.evaluate(() => shareCertificate());
  await expect(page.locator('#toast')).toContainText('Finish your hours');
});
