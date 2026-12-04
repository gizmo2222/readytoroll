// Hostile or malformed data from a backup file, a synced device or storage: it is dropped or
// coerced at the boundary, and whatever still reaches the page is rendered as text, not markup.
const { test, expect, openApp, sess } = require('./helpers');

const IMG = '<img src=x onerror="window.__pwned=1">';
const html = (page, sel) => page.evaluate(s => document.querySelector(s).innerHTML, sel);
const views = ['home', 'dashboard', 'history', 'settings'];

test('imported session with hostile tags, id, speed and route is cleaned and renders safely', async ({ page }) => {
  await openApp(page);
  const r = await page.evaluate(img => {
    const res = applyImport({ sessions: [
      { id: 'evil1', startTime: '2026-10-01T18:00:00Z', duration: 30, tags: [img, 'highway', 7], maxSpeed: '45', avgSpeed: {},
        route: [null, 'abc', [1], [34.05, -118.24, 'x', null], { lat: 34, lng: -118 }], weather: { code: 0, temp: img, windSpeed: '5' },
        supervisor: 42, notes: 'n'.repeat(5000) },
      { id: '" onclick="alert(1)', startTime: '2026-10-01T18:00:00Z', duration: 30 },
      { id: '<script>', startTime: '2026-10-01T18:00:00Z', duration: 30 },
    ] }, 'merge');
    return { res, s: sessions.find(x => x.id === 'evil1'), ids: sessions.map(x => x.id) };
  }, IMG);
  expect(r.res).toEqual({ added: 1, skipped: 2 });
  expect(r.ids).toEqual(['evil1']);
  expect(r.s.tags).toEqual(['highway']);
  expect(r.s.maxSpeed).toBe(45);
  expect(r.s).not.toHaveProperty('avgSpeed');
  expect(r.s.route).toEqual([[34.05, -118.24, null, null]]);
  expect(r.s.weather).toEqual({ code: 0, windSpeed: 5 });
  expect(r.s.supervisor).toBe('');
  expect(r.s.notes).toHaveLength(2000);

  for (const v of views) {
    await page.evaluate(v => navigate(v), v);
    expect(await html(page, '#main')).not.toContain('<img');
  }
  // Detail modal, quick add and manual entry all run without throwing (uncaught errors fail the test)
  await page.evaluate(() => { navigate('history'); showSessionDetail('evil1'); });
  await page.waitForTimeout(200);
  expect(await html(page, '#modal-body')).toContain('45 mph');
  expect(await html(page, '#modal-body')).not.toContain('<img');
  await page.evaluate(() => { closeModal(); openQuickModal(); });
  expect(await page.evaluate(() => window.__pwned)).toBeUndefined();
});

test('hostile session fields already in storage render as text everywhere', async ({ page }) => {
  const rawId = 'raw" onclick="alert(1)';
  await openApp(page, { sessions: [sess({ id: rawId, tags: [IMG], weather: { code: 0, temp: '<b>70</b>', windSpeed: '<i>5</i>' }, route: 'abc', maxSpeed: '45' })] });
  for (const v of ['home', 'dashboard', 'history']) {
    await page.evaluate(v => navigate(v), v);
    const h = await html(page, '#main');
    expect(h).not.toContain('<img');
    expect(h).not.toContain('<b>');
  }
  // The attribute is escaped, so the row still carries the whole id
  expect(await page.evaluate(() => document.querySelector('#history-content .session-row').dataset.id)).toBe(rawId);
  await page.evaluate(id => showSessionDetail(id), rawId);
  await page.waitForTimeout(200);
  const body = await html(page, '#modal-body');
  expect(body).not.toContain('<img');
  expect(body).not.toContain('<i>');
  expect(body).toContain('&lt;img');
  expect(await page.evaluate(() => window.__pwned)).toBeUndefined();
  // sessionLatLng skips the junk route instead of throwing
  expect(await page.evaluate(id => sessionLatLng(sessions.find(s => s.id === id)), rawId)).toBeNull();
});

test('imported settings of the wrong type or range are dropped and never show NaN', async ({ page }) => {
  await openApp(page, { sessions: [sess({ duration: 60 })] });
  const s = await page.evaluate(img => {
    applyImport({ sessions: [], settings: {
      goalDate: 'soon', customTotal: 'fifty', customNight: -3, state: 'XX', driverName: {}, carNickname: ['x'],
      carHue: '0deg)" onmouseover="alert(1)', accentHue: 'red', fontSize: 'huge', vibeTheme: '<x>', carEmoji: img, onboardingDone: 'yes',
    } }, 'replace');
    return { settings, reqs: getReqs() };
  }, IMG);
  expect(s.settings.goalDate).toBe('');
  expect(s.settings.customTotal).toBeNull();
  expect(s.settings.customNight).toBeNull();
  expect(s.settings.state).toBe('CA');
  expect(s.settings.driverName).toBe('');
  expect(s.settings.carNickname).toBe('');
  expect(s.settings.carHue).toBe(0);
  expect(s.settings.accentHue).toBe(217);
  expect(s.settings.fontSize).toBe('medium');
  expect(s.settings.vibeTheme).toBe('default');
  expect(s.settings.carEmoji).toBe('🚗');
  expect(s.settings.onboardingDone).toBe(true);
  expect(s.reqs.total).toBe(50);
  for (const v of views) {
    await page.evaluate(v => navigate(v), v);
    const h = await html(page, '#main');
    expect(h).not.toContain('NaN');
    expect(h).not.toContain('Invalid Date');
    expect(h).not.toContain('<img');
  }
  // Valid values still come through, and getReqs backstops a bad stored value
  const ok = await page.evaluate(() => {
    applyImport({ sessions: [], settings: { goalDate: '2027-06-01', customTotal: '40', state: 'OR', driverName: 'Sam' } }, 'replace');
    const imported = { ...settings }, r1 = getReqs();
    settings.customTotal = 'abc'; settings.goalDate = 'soon';
    const r2 = getReqs();
    navigate('dashboard');
    return { settings: imported, r1, r2, dash: document.getElementById('dash-content').innerHTML };
  });
  expect(ok.settings.goalDate).toBe('2027-06-01');
  expect(ok.settings.state).toBe('OR');
  expect(ok.r1.total).toBe(40);
  expect(ok.r2.total).toBe(50);
  expect(ok.dash).not.toContain('NaN');
  expect(ok.dash).not.toContain('Invalid Date');
});

test('driver name and car nickname with quotes and tags render escaped in Settings, Home and Progress', async ({ page }) => {
  const name = 'Alex "Ace" <b>Smith</b>';
  const nick = '"The Beast" <i>x</i>';
  await openApp(page, { settings: { driverName: name, carNickname: nick, carHue: 'bad' } });
  await page.evaluate(() => navigate('settings'));
  expect(await page.inputValue('#s-name')).toBe(name);
  expect(await page.inputValue('#s-car-nick')).toBe(nick);
  expect(await page.evaluate(() => document.querySelectorAll('#settings-content b, #settings-content i').length)).toBe(0);
  await page.evaluate(() => navigate('dashboard'));
  await expect(page.locator('#dash-content .hero-right .sub')).toHaveText(name + "'s Log");
  expect(await page.evaluate(() => document.querySelectorAll('#dash-content b').length)).toBe(0);
  await page.evaluate(() => navigate('home'));
  await expect(page.locator('#home-content .home-car-nick')).toHaveText(nick);
  expect(await page.evaluate(() => document.querySelectorAll('#home-content i').length)).toBe(0);
  expect(await html(page, '#home-content')).not.toContain('NaN');
});

test('parent summary keeps only known tags and the parent view escapes what it shows', async ({ page }) => {
  await openApp(page, { settings: { syncCode: 'ABCDEFGHJKLM' }, sessions: [sess({ duration: 90, tags: ['highway', IMG] })] });
  const { summary, link } = await page.evaluate(async img => {
    settings.parent = { token: toHex(randomBytes(16)), key: b64u.enc(randomBytes(32)) };
    saveSettings(); await pushSync();
    const summary = parentSummary();
    // A summary with a hostile tag and driver name, written with the blob's write key (B20: the link
    // alone can no longer write it, but a legacy keyless blob or a rogue device still could)
    const tampered = { v: 2, ...summary, driverName: img };
    tampered.sessions[0].tags = [img];
    await syncCall('put', { id: settings.parent.token, blob: await seal(await importParentKey(settings.parent.key), tampered) },
      await writeKeyFor(settings.syncCode, settings.parent.token));
    return { summary: parentSummary(), link: `/readytoroll.html#p=${settings.parent.token}&k=${settings.parent.key}` };
  }, IMG);
  expect(summary.sessions[0].tags).toEqual(['highway']);
  await page.goto(link);
  await expect(page.locator('#parent-content')).toContainText('1.5');
  const h = await html(page, '#parent-content');
  expect(h).not.toContain('<img');
  expect(h).toContain('&lt;img');
  expect(await page.evaluate(() => window.__pwned)).toBeUndefined();
});

test('a forged parent blob cannot inject markup through the hour requirements or sessions', async ({ page }) => {
  await openApp(page, { settings: { syncCode: 'ABCDEFGHJKLM' } });
  const link = await page.evaluate(async img => {
    const p = { token: toHex(randomBytes(16)), key: b64u.enc(randomBytes(32)) };
    // A blob written by whoever first claimed the parent token: numbers replaced with markup, junk sessions
    const forged = { v: 2, driverName: 'Sam', reqs: { total: img, night: img, inclement: img, stateName: img },
      sessions: [{ id: 'ok1', startTime: '2026-10-01T21:00:00.000Z', duration: 90, tags: [] },
        { id: img, startTime: img, duration: img }, 'junk', null] };
    await syncCall('put', { id: p.token, blob: await seal(await importParentKey(p.key), forged) }, 'ab'.repeat(32));
    return `/readytoroll.html#p=${p.token}&k=${p.key}`;
  }, IMG);
  await page.goto(link);
  await expect(page.locator('#parent-content')).toContainText('1.5');
  await expect(page.locator('#parent-content')).toContainText('/ 50 hrs');
  await expect(page.locator('#parent-content')).toContainText('/ 10 night hrs');
  const h = await html(page, '#parent-content');
  expect(h).not.toContain('<img');
  expect(h).not.toContain('NaN');
  expect(await page.evaluate(() => window.__pwned)).toBeUndefined();
});

test('synced sessions go through the same cleaner as imports', async ({ page }) => {
  await openApp(page);
  const r = await page.evaluate(img => {
    mergeSyncData({ sessions: [
      { id: 'r1', startTime: '2026-10-01T18:00:00Z', duration: 30, tags: [img], route: 'abc', maxSpeed: '12' },
      { id: 'bad"id', startTime: '2026-10-01T18:00:00Z', duration: 30 },
      { id: 'r2', startTime: 'nope', duration: 30 },
    ] });
    return sessions.map(s => ({ id: s.id, tags: s.tags, route: s.route, maxSpeed: s.maxSpeed }));
  }, IMG);
  expect(r).toEqual([{ id: 'r1', tags: [], route: [], maxSpeed: 12 }]);
});

test('print log escapes the driver name and survives a bad skill entry', async ({ page }) => {
  await openApp(page, { settings: { driverName: IMG }, skills: { steering: { status: null }, braking: { status: 'mastered', lastPracticed: '2026-10-01T18:00:00Z' } }, sessions: [sess({ weather: { code: 0, temp: '<b>1</b>' } })] });
  const out = await page.evaluate(() => {
    let written = '';
    window.open = () => ({ document: { write: t => { written += t; }, close() {} }, focus() {}, print() { window.__printCalls = (window.__printCalls || 0) + 1; } });
    printLog();
    return written;
  });
  expect(out).not.toContain('<img');
  expect(out).not.toContain('<b>');
  expect(out).toContain('not started');
  expect(out).toContain('mastered');
  // Replace-import validates skills too
  const skills = await page.evaluate(() => {
    applyImport({ sessions: [], skills: { steering: { status: null }, bogus: { status: 'mastered' }, braking: { status: 'in_progress', lastPracticed: 7 }, reverse: 'mastered' } }, 'replace');
    return skillsData;
  });
  expect(skills).toEqual({ braking: { status: 'in_progress' } });
});

test('imported timestamps are normalised: a far-future updatedAt is clamped, a bad one dropped, a bad tombstone date is epoch', async ({ page }) => {
  await openApp(page);
  const r = await page.evaluate(() => {
    const base = { startTime: '2026-10-01T18:00:00Z', duration: 30 };
    const a = cleanImportedSession({ ...base, id: 'ts1', updatedAt: '9999-01-01T00:00:00Z', endTime: '2026-10-01T11:30:00-07:00' });
    const b = cleanImportedSession({ ...base, id: 'ts2', updatedAt: 'not a date', endTime: { evil: 1 } });
    const t = addTombstones(new Map(), [{ id: 'x1', at: '9999-12-31T00:00:00Z' }, { id: 'x2', at: 'junk' }, { id: 'x3', at: 42 }]);
    return { a, b, now: Date.now(), t: [...t] };
  });
  expect(Date.parse(r.a.updatedAt)).toBeLessThanOrEqual(r.now);
  expect(r.a.endTime).toBe('2026-10-01T18:30:00.000Z');
  expect(r.b).not.toHaveProperty('updatedAt');
  expect(r.b).not.toHaveProperty('endTime');
  expect(Date.parse(r.t[0][1])).toBeLessThanOrEqual(r.now);
  expect(r.t.slice(1)).toEqual([['x2', '1970-01-01T00:00:00.000Z'], ['x3', '1970-01-01T00:00:00.000Z']]);
});

test('imported start and end locations keep only finite coordinates and short text', async ({ page }) => {
  await openApp(page);
  const r = await page.evaluate(img => cleanImportedSession({
    id: 'loc1', startTime: '2026-10-01T18:00:00Z', duration: 30,
    startLocation: { lat: '37', lng: Infinity, city: img, address: 'x'.repeat(5000), extra: { deep: 1 } },
    endLocation: [1, 2],
  }), IMG);
  expect(r.startLocation.lat).toBeNull();
  expect(r.startLocation.lng).toBeNull();
  expect(r.startLocation.city).toBe(IMG);              // kept as text; rendering escapes it
  expect(r.startLocation.address).toHaveLength(200);
  expect(r.startLocation).not.toHaveProperty('extra');
  expect(r.endLocation).toBeNull();
});

test('the CSP allows every feature the app uses and blocks other hosts', async ({ page }) => {
  const violations = [];
  page.on('console', m => { if (/Content Security Policy/i.test(m.text())) violations.push(m.text()); });
  await openApp(page, { sessions: [sess({ route: [[34.05, -118.24, 80, 20], [34.06, -118.23, 82, 25]], distance: 1 })] });
  expect(await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content')).toContain("object-src 'none'");
  for (const v of ['dashboard', 'drive', 'skills', 'history', 'settings', 'home']) await page.evaluate(v => navigate(v), v);
  await page.evaluate(() => { showSessionDetail(sessions[0].id); closeModal(); openHelp(); closeHelp(); });
  expect(violations).toEqual([]);
  const blocked = await page.evaluate(() => new Promise(res => {
    document.addEventListener('securitypolicyviolation', e => res(e.blockedURI), { once: true });
    fetch('https://example.invalid/x').catch(() => {});
  }));
  expect(blocked).toContain('example.invalid');
});

test('script-src runs only the hashed app script: no inline handlers, no injected <script>, and printing still works (B21)', async ({ page }) => {
  const violations = [];
  page.on('console', m => { if (/Content Security Policy/i.test(m.text())) violations.push(m.text()); });
  await openApp(page, { sessions: [sess({ duration: 60 })] });
  const csp = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
  const scriptSrc = csp.split(';').map(d => d.trim()).find(d => d.startsWith('script-src'));
  expect(scriptSrc).not.toContain("'unsafe-inline'");
  expect(scriptSrc).toMatch(/'sha256-[A-Za-z0-9+/]+=*'/);
  expect(csp).toMatch(/style-src[^;]*'unsafe-inline'/);   // inline style= attributes still need it

  // The app ran (its script matched the hash), so nothing above was refused
  expect(await page.evaluate(() => typeof navigate)).toBe('function');
  expect(violations).toEqual([]);

  // An injected inline handler and an injected inline script are refused
  const ran = await page.evaluate(() => new Promise(res => {
    window.__pwn = 0;
    let seen = 0;
    document.addEventListener('securitypolicyviolation', e => { if (e.violatedDirective.startsWith('script-src')) seen++; });
    const d = document.createElement('div');
    d.innerHTML = '<button id="pwn" onclick="window.__pwn++">x</button>';
    document.body.append(d);
    document.getElementById('pwn').click();
    const s = document.createElement('script'); s.textContent = 'window.__pwn++'; document.body.append(s);
    setTimeout(() => { d.remove(); s.remove(); res({ pwn: window.__pwn, seen }); }, 200);
  }));
  expect(ran.pwn).toBe(0);
  expect(ran.seen).toBeGreaterThanOrEqual(2);

  // The print window: a real about:blank popup inherits this CSP, so it carries no script and the opener prints
  const popupPromise = page.waitForEvent('popup');
  await page.evaluate(() => { window.print = () => {}; const o = window.open; window.open = (...a) => { const w = o.apply(window, a); w.print = () => { window.__printed = true; }; return w; }; printLog(); });
  const popup = await popupPromise;
  expect(await popup.evaluate(() => document.querySelectorAll('script').length)).toBe(0);
  expect(await popup.locator('body').innerText()).toContain('Driver Signature');
  expect(await page.evaluate(() => window.__printed)).toBe(true);
});
