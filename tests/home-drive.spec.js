// Leftover paths: GPS permission warnings, swipe navigation, storage fallbacks, inclement stats, skills badge, home timer.
const { test, expect, openApp, sess } = require('./helpers');

// Stub navigator.permissions.query; window.__perm.set(state) fires the onchange handler
const stubPerm = (page, state) => page.addInitScript(s => {
  const res = { state: s, onchange: null };
  window.__perm = { res, set(n) { res.state = n; res.onchange && res.onchange(); } };
  Object.defineProperty(navigator, 'permissions', { configurable: true, value: { query: async () => res } });
}, state);

test('denied GPS permission warns on home and in the drive view, and reacts to permission changes', async ({ page }) => {
  await stubPerm(page, 'denied');
  await openApp(page);
  await page.waitForFunction(() => gpsPermState === 'denied');
  await page.evaluate(() => navigate('home'));
  await expect(page.locator('#home-view')).toContainText('Location access is blocked');
  await page.evaluate(() => navigate('drive'));
  await expect(page.locator('#drive-panel')).toContainText('Location blocked');
  await expect(page.locator('#drive-panel')).toContainText('Ready to Drive?');
  await page.evaluate(() => window.__perm.set('granted'));
  await expect(page.locator('#drive-panel')).not.toContainText('Location blocked');
  await page.evaluate(() => { navigate('home'); window.__perm.set('denied'); });
  await expect(page.locator('#home-view')).toContainText('Location access is blocked');
  await page.evaluate(() => window.__perm.set('prompt'));
  await expect(page.locator('#home-view')).not.toContainText('Location access is blocked');
});

test('granted permission shows no warning; a failing permissions API falls back to unknown', async ({ page }) => {
  await stubPerm(page, 'granted');
  await openApp(page);
  await page.waitForFunction(() => gpsPermState === 'granted');
  await expect(page.locator('#home-view')).not.toContainText('Location access is blocked');
  const state = await page.evaluate(async () => {
    Object.defineProperty(navigator, 'permissions', { configurable: true, value: { query: async () => { throw new Error('nope'); } } });
    await checkGpsPermission();
    const a = gpsPermState;
    Object.defineProperty(navigator, 'permissions', { configurable: true, value: undefined });
    gpsPermState = 'granted'; await checkGpsPermission();
    return [a, gpsPermState, gpsWarnHTML()];
  });
  expect(state).toEqual(['unknown', 'unknown', '']);
});

test('a browser without the geolocation API is treated as denied', async ({ page }) => {
  await openApp(page);
  const st = await page.evaluate(async () => {
    delete navigator.geolocation; delete Navigator.prototype.geolocation;
    gpsPermState = 'granted'; await checkGpsPermission();
    return ['geolocation' in navigator, gpsPermState];
  });
  expect(st).toEqual([false, 'denied']);
});

test('swiping #main moves between views, ignoring vertical or short swipes and active drives', async ({ page }) => {
  await openApp(page);
  const swipe = (dx, dy = 0) => page.evaluate(([dx, dy]) => {
    const el = document.getElementById('main');
    const ev = (type, x, y) => {
      const e = new Event(type, { bubbles: true });
      const t = [{ clientX: x, clientY: y }]; e.touches = t; e.changedTouches = t; el.dispatchEvent(e);
    };
    ev('touchstart', 200, 300); ev('touchend', 200 + dx, 300 + dy);
    return currentView;
  }, [dx, dy]);
  expect(await swipe(-120)).toBe('dashboard');
  expect(await swipe(-120)).toBe('drive');
  expect(await swipe(120)).toBe('dashboard');
  expect(await swipe(-30)).toBe('dashboard');          // too short
  expect(await swipe(-120, 150)).toBe('dashboard');    // mostly vertical
  expect(await swipe(120)).toBe('home');
  expect(await swipe(120)).toBe('home');               // first view: nowhere to go
  await expect(page.locator('#home-view')).toHaveClass(/active/);
  await page.evaluate(() => { activeSession = { startTime: new Date().toISOString(), route: [] }; });
  expect(await swipe(-120)).toBe('home');              // swipes disabled during a drive
  await page.evaluate(() => { activeSession = null; navigate('settings'); });
  expect(await swipe(-120)).toBe('settings');          // last view
});

test('nav buttons switch the visible view', async ({ page }) => {
  await openApp(page);
  await page.locator('.nav-btn[data-view="history"]').click();
  await expect(page.locator('#history-view')).toHaveClass(/active/);
  await expect(page.locator('.nav-btn[data-view="history"]')).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('#home-view')).not.toHaveClass(/active/);
});

test('nav labels are readable (11px+ at 375px), never overflow their button at medium or large font, and the nav stays 60px or less', async ({ page }) => {
  for (const width of [320, 375]) {
    await page.setViewportSize({ width, height: 700 });
    await openApp(page);
    for (const size of ['medium', 'large']) {
      const r = await page.evaluate(sz => {
        settings.fontSize = sz; applyTheme();
        const btns = [...document.querySelectorAll('.nav-btn')];
        return {
          nav: document.getElementById('nav').getBoundingClientRect().height,
          font: parseFloat(getComputedStyle(btns[0]).fontSize),
          upper: getComputedStyle(btns[0]).textTransform,
          overflow: btns.filter(b => b.scrollWidth > b.clientWidth).map(b => b.dataset.view),
          widths: btns.map(b => Math.round(b.getBoundingClientRect().width)),
        };
      }, size);
      expect(r.nav).toBeLessThanOrEqual(60);
      expect(r.overflow).toEqual([]);
      expect(r.upper).toBe('none');
      expect(r.font).toBeGreaterThanOrEqual(width === 320 ? 10.5 : 11);
      expect(Math.max(...r.widths) - Math.min(...r.widths)).toBeLessThanOrEqual(1);   // equal shares
    }
  }
});

test('storage loaders fall back on corrupt JSON, and legacy tombstones load as an id set', async ({ page }) => {
  await openApp(page, { deleted: ['old1', { id: 'new1', at: '2026-10-01T00:00:00.000Z' }] });
  const r = await page.evaluate(() => {
    const ids = [...loadTombstones().keys()].sort();
    const list = tombstoneList().map(t => t.id).sort();
    localStorage.setItem('rtr_sessions', '{bad'); localStorage.setItem('rtr_skills', '{bad'); localStorage.setItem('rtr_deleted', '{bad');
    return { ids, list, s: loadSessions(), k: loadSkillsData(), d: [...loadTombstones().keys()] };
  });
  expect(r.ids).toEqual(['new1', 'old1']);
  expect(r.list).toEqual(['new1', 'old1']);
  expect(r.s).toEqual([]); expect(r.k).toEqual({}); expect(r.d).toEqual([]);
});

test('saveDeletedId and clearDeletedId round-trip through rtr_deleted', async ({ page }) => {
  await openApp(page);
  const r = await page.evaluate(() => {
    saveDeletedId('x1'); saveDeletedId('x2');
    const a = JSON.parse(localStorage.getItem('rtr_deleted')).map(t => [t.id, typeof t.at]);
    clearDeletedId('x1'); clearDeletedId('nope');
    return { a, b: [...loadTombstones().keys()] };
  });
  expect(r.a).toEqual([['x1', 'string'], ['x2', 'string']]);
  expect(r.b).toEqual(['x2']);
});

test('duplicate tombstones keep the newest deletion time', async ({ page }) => {
  await openApp(page);
  const r = await page.evaluate(() => {
    const m = addTombstones(new Map(), [{ id: 'a', at: '2026-01-01T00:00:00.000Z' }, { id: 'a', at: '2026-05-01T00:00:00.000Z' }, { id: 'a', at: '2026-03-01T00:00:00.000Z' }, 'b']);
    return [m.get('a'), m.get('b')];
  });
  expect(r).toEqual(['2026-05-01T00:00:00.000Z', '1970-01-01T00:00:00.000Z']);
});

test('settings with only a legacy accent migrate to accentHue', async ({ page }) => {
  await openApp(page);
  const r = await page.evaluate(() => {
    localStorage.setItem('rtr_settings', JSON.stringify({ onboardingDone: true, accentHue: null, accentColor: '#ff0000' }));
    const red = loadSettings().accentHue;
    localStorage.setItem('rtr_settings', JSON.stringify({ onboardingDone: true, accentHue: null, accentId: 'zzz' }));
    return { red, fallback: loadSettings().accentHue };
  });
  expect(r.red).toBe(0);
  expect(Number.isFinite(r.fallback)).toBe(true);
});

test('inclement detection by weather code, tag, fog and thunder; inclement bar only for PA/SD', async ({ page }) => {
  await openApp(page, { settings: { state: 'PA' }, sessions: [
    sess({ id: 'r', weather: { code: 61 }, duration: 60 }),
    sess({ id: 'f', weather: { code: 45 }, duration: 30, startTime: '2026-10-02T21:00:00.000Z' }),
    sess({ id: 't', tags: ['snow'], duration: 30, startTime: '2026-10-03T21:00:00.000Z' }),
    sess({ id: 'ok', weather: { code: 0 }, duration: 60, startTime: '2026-10-04T21:00:00.000Z' }),
  ] });
  const r = await page.evaluate(() => ({
    flags: sessions.map(s => [s.id, weatherFlags(s).inclement]),
    hrs: getTotals().inclementHours,
    codes: [95, 96, 99, 71, 85, 80, 66, 48, 3].map(c => weatherFlags({ weather: { code: c } }).inclement),
  }));
  expect(r.flags).toEqual([['r', true], ['f', true], ['t', true], ['ok', false]]);
  expect(r.hrs).toBeCloseTo(2, 6);
  expect(r.codes).toEqual([true, true, true, true, true, true, true, true, false]);
  await page.evaluate(() => { navigate('dashboard'); });
  await expect(page.locator('#dashboard-view')).toContainText('Inclement 2.0h / 5h');
  await page.evaluate(() => { settings.state = 'CA'; navigate('home'); navigate('dashboard'); });
  await expect(page.locator('#dashboard-view')).not.toContainText('Inclement');
});

test('skills nav badge counts skills not started and hides when all are started', async ({ page }) => {
  await openApp(page);
  const badge = page.locator('#skills-nav-badge');
  const total = await page.evaluate(() => SKILLS.length);
  await expect(badge).toHaveClass(/show/);
  await expect(badge).toHaveText(String(total));
  await page.evaluate(() => { SKILLS.forEach(s => { skillsData[s.id] = { status: 'in_progress' }; }); updateSkillsBadge(); });
  await expect(badge).not.toHaveClass(/show/);
  await page.evaluate(() => { skillsData[SKILLS[0].id] = { status: 'not_started' }; updateSkillsBadge(); });
  await expect(badge).toHaveText('1');
});

test('drive view idle state, then active map, then idle again', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-05T18:00:00Z') });
  await page.evaluate(() => navigate('drive'));
  await expect(page.locator('#drive-map')).toBeHidden();
  await expect(page.locator('#drive-panel')).toContainText('Ready to Drive?');
  await expect(page.locator('#drive-panel .gps-warn')).toHaveCount(0);
  await page.evaluate(() => startDrive());
  await page.waitForFunction(() => window.__geo.watchers.size > 0);
  await page.evaluate(() => window.__geo.emit(34.05, -118.24, 12));
  await page.clock.runFor(2000);
  await expect(page.locator('#drive-map')).toBeVisible();
  expect(await page.evaluate(() => driveMap !== null)).toBe(true);
  const r = await page.evaluate(() => {
    renderDrive(); const again = driveMap !== null;
    driveMap = null; activeSession.route = [[34.05, -118.24, 0], [34.051, -118.24, 0]]; renderDrive();
    return { again, rebuilt: driveMap !== null, elapsed: Math.round((Date.now() - new Date(activeSession.startTime).getTime()) / 60000) };
  });
  expect(r).toEqual({ again: true, rebuilt: true, elapsed: 0 });
  await page.evaluate(() => { activeSession = null; renderDrive(); });
  await expect(page.locator('#drive-map')).toBeHidden();
  expect(await page.evaluate(() => driveMap)).toBeNull();
});

test('home elapsed timer ticks during a drive and stops when it ends', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-05T18:00:00Z') });
  await page.evaluate(() => startDrive());
  await page.waitForFunction(() => window.__geo.watchers.size > 0);
  await page.evaluate(() => navigate('home'));
  const el = page.locator('#home-elapsed');
  await expect(el).toBeVisible();
  const before = await el.textContent();
  await page.clock.runFor(65000);
  expect(await el.textContent()).not.toBe(before);
  expect(await page.evaluate(() => window._homeTimer != null)).toBe(true);
  await page.evaluate(() => { activeSession = null; });
  await page.clock.runFor(2000);
  expect(await page.evaluate(() => window._homeTimer)).toBeNull();
});

test('compass shows only when a heading is reported', async ({ page }) => {
  await openApp(page);
  await page.evaluate(() => navigate('drive'));
  const r = await page.evaluate(() => {
    const el = document.getElementById('compass-el');
    updateCompass(null); const a = el.classList.contains('visible');
    updateCompass(NaN); const b = el.classList.contains('visible');
    updateCompass(90); return [a, b, el.classList.contains('visible'), el.style.transform];
  });
  expect(r).toEqual([false, false, true, 'rotate(90deg)']);
});

test('service worker BACK_ONLINE message shows a toast', async ({ page }) => {
  await openApp(page);
  const has = await page.evaluate(() => 'serviceWorker' in navigator);
  test.skip(!has, 'no serviceWorker container');
  await page.evaluate(() => navigator.serviceWorker.dispatchEvent(new MessageEvent('message', { data: { type: 'BACK_ONLINE' } })));
  await expect(page.locator('.toast').filter({ hasText: 'Back online' })).toBeVisible();
});


// Before the first drive: one panel with three ways in and the state goal; no zero ring or tiles
test('home before the first drive shows the first-run panel with the state goal', async ({ page }) => {
  await openApp(page, { settings: { state: 'OH', driverName: 'Sam' } });
  const panel = page.locator('#first-run');
  await expect(panel).toContainText('Welcome, Sam! Log your first drive');
  await expect(panel).toContainText('Ohio: 50 hours, 10 at night. Night hours start 30 minutes after sunset');
  await expect(panel.locator('.handbook-link')).toHaveAttribute('href', /ohio\.gov/);
  expect(await page.locator('#home-content .ring-wrap, #pace-card, #week-streak').count()).toBe(0);
  await expect(page.locator('#home-content .tip-card')).toHaveCount(1);
  await panel.getByRole('button', { name: /Quick add/ }).click();
  expect(await page.evaluate(() => document.getElementById('quick-modal').classList.contains('open'))).toBe(true);
  await page.evaluate(() => closeQuickModal());
  await panel.getByRole('button', { name: /Add past drives/ }).click();
  expect(await page.evaluate(() => document.getElementById('manual-modal').classList.contains('open'))).toBe(true);
});

test('first-run goal sentence covers bad-weather hours, no minimum and custom hours', async ({ page }) => {
  await openApp(page, { settings: { state: 'PA' } });
  const goal = () => page.evaluate(() => { renderHome(); return document.querySelector('#first-run .fr-goal').textContent; });
  expect(await goal()).toBe('Pennsylvania: 65 hours, 10 at night, 5 in bad weather. Night hours start at sunset; the app splits each drive for you.');
  await page.evaluate(() => { settings.state = 'AR'; });
  expect(await goal()).toContain('Arkansas sets no supervised-hour minimum');
  await page.evaluate(() => { settings.state = 'AL'; settings.customTotal = 40; });
  expect(await goal()).toBe('Your goal: 40 hours.');
});

test('the first saved drive, or a drive in progress, replaces the first-run panel', async ({ page }) => {
  await openApp(page, { settings: { state: 'CA' } });
  await expect(page.locator('#first-run')).toHaveCount(1);
  await page.evaluate(() => { activeSession = { id: 'live', startTime: new Date().toISOString(), route: [] }; renderHome(); });
  await expect(page.locator('#first-run')).toHaveCount(0);
  await expect(page.locator('#home-content')).toContainText('Drive in progress');
  await page.evaluate(() => { activeSession = null; sessions.push({ id: 'one', startTime: new Date().toISOString(), duration: 30 }); renderHome(); });
  await expect(page.locator('#first-run')).toHaveCount(0);
  await expect(page.locator('#home-content .ring-wrap')).toHaveCount(1);
});

test('backup line on home: never backed up, after a JSON export, and going stale', async ({ page }) => {
  await openApp(page, { sessions: [sess({ id: 'a' })] });
  const line = page.locator('#backup-line');
  await expect(line).toHaveText(/Not backed up yet · Back up now/);
  await expect(line).toHaveClass(/stale/);
  await page.evaluate(() => { window.download = () => {}; exportJSON(); renderHome(); });
  await expect(line).toHaveText(/Last export just now$/);
  await expect(line).not.toHaveClass(/stale/);
  const at = await page.evaluate(() => JSON.parse(localStorage.getItem('rtr_settings')).lastExportAt);
  expect(typeof at).toBe('number');
  await page.evaluate(() => { settings.lastExportAt = Date.now() - 23 * 864e5; renderHome(); });
  await expect(line).toHaveText(/Last export 23 days ago · Back up now/);
  await expect(line).toHaveClass(/stale/);
  await line.click();
  await expect(page.locator('#settings-view')).toHaveClass(/active/);
});

test('backup line shows the last sync, survives a reload, and is never exported', async ({ page }) => {
  await openApp(page, { settings: { syncCode: 'ABCDEFGHJKLM' }, sessions: [sess({ id: 'a' })] });
  await expect(page.locator('#backup-line')).toHaveText(/Sync is on · not synced yet|Synced just now/);
  await page.evaluate(() => pushSync());
  await expect(page.locator('#backup-line')).toHaveText(/Synced just now$/);
  await page.evaluate(() => { settings.syncedAt = Date.now() - 2 * 3600e3; saveSettings(); });
  await page.reload();
  await expect(page.locator('#backup-line')).toContainText(/Synced (2 h|just now)/);
  await page.evaluate(() => { settings.syncedAt = Date.now() - 2 * 3600e3; settings.syncDirty = true; renderHome(); });
  await expect(page.locator('#backup-line')).toHaveText(/Changes waiting to sync · last synced 2 h ago$/);
  const payload = await page.evaluate(() => { settings.lastExportAt = 1; return exportPayload().settings; });
  expect(payload.syncedAt).toBeUndefined();
  expect(payload.lastExportAt).toBeUndefined();
});

test('fmtAgo rounds down to minutes, hours and days', async ({ page }) => {
  await openApp(page);
  expect(await page.evaluate(() => [0, 59e3, 5 * 60e3, 3600e3, 47 * 3600e3, 864e5 * 3, -5e3].map(d => fmtAgo(1e12 - d, 1e12)))).toEqual(
    ['just now', 'just now', '5 min ago', '1 h ago', '1 day ago', '3 days ago', 'just now']);
});
// B9: pre-drive checklist on the idle drive screen
test('the idle drive screen shows a pre-drive checklist whose ticks reset when a drive starts', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-01T18:00:00.000Z') });
  await page.evaluate(() => navigate('drive'));
  const box = page.locator('#pre-check');
  await expect(box).toBeVisible();
  await expect(box.getByRole('link', { name: 'Driving Focus (iPhone)' })).toHaveAttribute('href', 'https://support.apple.com/108384');
  await expect(box.getByRole('link', { name: 'Do Not Disturb (Android)' })).toHaveAttribute('rel', 'noopener');
  const phone = box.locator('[data-check="phone"]');
  await expect(phone).toHaveAttribute('aria-checked', 'false');
  await phone.click();
  await expect(phone).toHaveAttribute('aria-checked', 'true');
  // No saved supervisors: the supervisor row is a plain tick that points to Settings
  const sup = box.locator('[data-check="sup"]');
  await expect(sup).toContainText('Save supervisors in Settings');
  await sup.click();
  await expect(sup).toHaveAttribute('aria-checked', 'true');
  // Ticks survive a re-render of the idle screen, then reset once a drive starts
  await page.evaluate(() => renderDrive());
  await expect(page.locator('#pre-check [data-check="phone"]')).toHaveAttribute('aria-checked', 'true');
  expect(await page.evaluate(() => JSON.stringify(localStorage)).then(s => s.includes('preChecks'))).toBe(false);
  await page.evaluate(() => startDrive());
  expect(await page.evaluate(() => preChecks)).toEqual({ phone: false, sup: false, screen: false });
  await expect(page.locator('#pre-check')).toHaveCount(0);   // the live panel replaces the checklist
});

test('the screen row follows wake-lock support and the supervisor row follows the idle pick', async ({ page }) => {
  await page.addInitScript(() => { Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: undefined }); });
  await openApp(page, { settings: { supervisors: [{ id: 'supA', name: 'Aunt Robin', license: '', updatedAt: '2026-10-01T00:00:00.000Z' }] } });
  await page.evaluate(() => navigate('drive'));
  const screen = page.locator('#pre-check [data-check="screen"]');
  await expect(screen).toContainText("can't keep the screen awake");
  await expect(screen).toHaveAttribute('aria-checked', 'false');
  await screen.click();
  await expect(screen).toHaveAttribute('aria-checked', 'true');
  const sup = page.locator('#pre-check [data-check="sup"]');
  await expect(sup).toHaveAttribute('aria-checked', 'false');
  await page.locator('#drive-sup-chips [data-id="supA"]').click();
  await expect(sup).toHaveAttribute('aria-checked', 'true');
  await page.locator('#drive-sup-chips [data-id=""]').click();
  await expect(sup).toHaveAttribute('aria-checked', 'false');
  await sup.click();   // with saved supervisors a tap moves focus to the chips instead of ticking
  await expect(sup).toHaveAttribute('aria-checked', 'false');
  await expect(page.locator('#drive-sup-chips .qa-chip.active')).toBeFocused();
});

test('with wake lock available the screen row is ticked and cannot be unticked', async ({ page }) => {
  await page.addInitScript(() => { Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { request: async () => ({ release() {} }) } }); });
  await openApp(page);
  await page.evaluate(() => navigate('drive'));
  const screen = page.locator('#pre-check [data-check="screen"]');
  await expect(screen).toHaveAttribute('aria-checked', 'true');
  await screen.click();
  await expect(screen).toHaveAttribute('aria-checked', 'true');
});

test('drive map shows a placeholder when Leaflet did not load; the drive still records (B26)', async ({ page }) => {
  await openApp(page, { clock: new Date('2026-10-05T18:00:00Z') });
  await page.evaluate(() => { window.__L = window.L; window.L = undefined; navigate('drive'); startDrive(); });
  await page.waitForFunction(() => window.__geo.watchers.size > 0);
  await page.evaluate(() => window.__geo.emit(34.05, -118.24, 12));
  await page.evaluate(() => window.__geo.emit(34.051, -118.24, 12));
  await expect(page.locator('#drive-map .map-fallback')).toHaveCount(1);
  await expect(page.locator('#drive-map .map-fallback')).toContainText('still being recorded');
  await page.evaluate(() => renderDrive());
  await expect(page.locator('#drive-map .map-fallback')).toHaveCount(1);   // not stacked on re-render
  await expect(page.locator('#compass-el')).toHaveCount(1);
  expect(await page.evaluate(() => [driveMap, activeSession.route.length])).toEqual([null, 2]);
  await page.evaluate(() => { window.L = window.__L; renderDrive(); });
  await expect(page.locator('#drive-map .map-fallback')).toHaveCount(0);
  expect(await page.evaluate(() => driveMap !== null)).toBe(true);
});
