// State requirement checks: what each state asks for is what the app checks, and "complete" flips on the
// exact minute. The totals go on a state form, so an off-by-a-minute or a drifted table is a real cost.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { test, expect, openApp, appRoot } = require('./helpers');

// STATE_REQS read straight from the page source, so this file needs no browser for the table checks
const html = fs.readFileSync(path.join(appRoot, 'readytoroll.html'), 'utf8');
const start = html.indexOf('const STATE_REQS = {');
const STATE_REQS = vm.runInNewContext('(' + html.slice(start + 'const STATE_REQS = '.length, html.indexOf('\n};', start) + 2) + ')');
const audit = fs.readFileSync(path.join(appRoot, 'docs', 'state-requirements.md'), 'utf8');

test('every state and DC is in the table with sane numbers', () => {
  expect(Object.keys(STATE_REQS)).toHaveLength(51);
  for (const [code, st] of Object.entries(STATE_REQS)) {
    expect(code).toMatch(/^[A-Z]{2}$/);
    expect(st.name, code).toBeTruthy();
    expect(Number.isFinite(st.total) && st.total >= 0, `${code} total`).toBe(true);
    expect(Number.isFinite(st.night) && st.night >= 0, `${code} night`).toBe(true);
    expect(st.night, `${code}: night hours are part of the total`).toBeLessThanOrEqual(st.total);
    if (st.inclement != null) expect(st.inclement, `${code}: inclement hours fit in the total`).toBeLessThanOrEqual(st.total);
    for (const c of st.checkpoints || []) {
      expect(c.total, `${code} checkpoint`).toBeLessThanOrEqual(st.total);
      expect(c.night || 0, `${code} checkpoint night`).toBeLessThanOrEqual(st.night);
    }
    // Hours logged apart from practice are extra to the total, never counted inside it
    for (const c of st.categories || []) expect(c.hours, `${code} ${c.tag}`).toBeGreaterThan(0);
  }
});

test('the table agrees with the audited requirements in docs/state-requirements.md', () => {
  const rows = new Map();
  for (const line of audit.split('## All states')[1].split('\n')) {
    // | CA | California | 50/10 | 50/10 | Yes | ...   (app before the audit, official after it, total/night[/inclement])
    const m = line.match(/^\| ([A-Z]{2}) \| [^|]+ \| [^|]+ \| (\d+)\/(\d+)(?:\/(\d+))? \|/);
    if (m) rows.set(m[1], { total: +m[2], night: +m[3], inclement: +(m[4] || 0) });
  }
  // HI has no official figure found (the app keeps 50/10, flagged in the audit) and ND is 50/? (the app holds 50/0)
  expect([...rows.keys()].length).toBe(49);
  for (const code of ['HI', 'ND']) expect(rows.has(code)).toBe(false);
  for (const [code, official] of rows) {
    const st = STATE_REQS[code];
    expect(st, code).toBeTruthy();
    expect({ total: st.total, night: st.night, inclement: st.inclement || 0 }, code).toEqual(official);
  }
  expect(STATE_REQS.HI).toMatchObject({ total: 50, night: 10 });
  expect(STATE_REQS.ND).toMatchObject({ total: 50, night: 0 });
});

// Build drives that meet one state's rules exactly, then take one minute off one rule at a time.
// Runs inside the page so the real computeTotals / progressLeft decide.
async function checkState(page, code) {
  return page.evaluate(code => {
    settings.state = code;
    const reqs = getReqs();
    let n = 0;
    const drive = (min, o = {}) => ({ id: 'd' + (++n), startTime: '2026-10-01T21:00:00.000Z', duration: min,
      nightMin: o.night || 0, isNight: (o.night || 0) >= min / 2, tags: o.tags || [], weather: o.wx ? { code: 61 } : null });
    // exactly met: night drive, day drive (rain when the state counts inclement hours), then each category
    const build = ({ dayShave = 0, nightShave = 0, wxShave = 0, catShave = 0 } = {}) => {
      const nightMin = reqs.night * 60 - nightShave, dayMin = (reqs.total - reqs.night) * 60 - dayShave + nightShave;
      const out = [];
      if (nightMin > 0) out.push(drive(nightMin, { night: nightMin, wx: reqs.inclement > 0 }));
      if (dayMin > 0) out.push(drive(dayMin, { wx: reqs.inclement > 0 }));
      if (reqs.inclement > 0 && wxShave) {   // keep the totals, make the rain one minute short of the rule
        out.length = 0;
        const rainy = reqs.inclement * 60 - wxShave;
        out.push(drive(rainy, { wx: true, night: Math.min(rainy, reqs.night * 60) }));
        out.push(drive(reqs.total * 60 - rainy, { night: reqs.night * 60 - Math.min(rainy, reqs.night * 60) }));
      }
      for (const c of reqs.categories) out.push(drive(c.hours * 60 - catShave, { tags: [c.tag] }));
      return out;
    };
    const check = o => { const t = computeTotals(build(o), new Date()); return progressLeft(reqs, t); };
    const res = { code, exact: check(), noMinimum: !(reqs.total > 0 || reqs.night > 0) };
    if (reqs.total > 0) res.dayShort = check({ dayShave: 1 });
    if (reqs.night > 0) res.nightShort = check({ nightShave: 1 });
    if (reqs.inclement > 0) res.wxShort = check({ wxShave: 1 });
    if (reqs.categories.length) res.catShort = check({ catShave: 1 });
    return res;
  }, code);
}

test('every state is complete at exactly its hours and not one minute earlier', async ({ page }) => {
  await openApp(page);
  const failures = [];
  for (const code of Object.keys(STATE_REQS)) {
    const r = await checkState(page, code);
    if (r.noMinimum) { if (r.exact.allMet) failures.push(`${code}: a state with no minimum is never "complete"`); continue; }
    if (!r.exact.allMet) failures.push(`${code}: not complete at exactly the requirement (${JSON.stringify(r.exact)})`);
    for (const k of ['dayShort', 'nightShort', 'wxShort', 'catShort'])
      if (r[k] && r[k].allMet) failures.push(`${code}: complete one minute short (${k})`);
    if (r.dayShort && !(r.dayShort.hoursLeft > 0)) failures.push(`${code}: hoursLeft does not show the missing minute`);
    if (r.nightShort && !(r.nightShort.nightLeft > 0)) failures.push(`${code}: nightLeft does not show the missing minute`);
  }
  expect(failures).toEqual([]);
});

test('a state with no hour minimum is never "complete", whatever is logged, but the ring is full', async ({ page }) => {
  await openApp(page, { settings: { state: 'AR' } });
  const r = await page.evaluate(() => {
    const t = computeTotals([{ id: 'a', startTime: '2026-10-01T21:00:00.000Z', duration: 600, nightMin: 300, tags: [] }], new Date());
    return progressLeft(getReqs(), t);
  });
  expect(r.allMet).toBe(false);
  expect(r.totalPct).toBe(1);
  expect(r.hoursLeft).toBe(0);
});

test('your own goal replaces the state numbers, and an empty or bad entry falls back to the state', async ({ page }) => {
  await openApp(page, { settings: { state: 'CA', customTotal: 20, customNight: 4 } });
  const r = await page.evaluate(() => {
    const out = {};
    out.custom = getReqs();
    for (const [t, n] of [['', null], ['abc', -3], [0, 0], ['12.5', '2.5']]) {
      settings.customTotal = t; settings.customNight = n;
      const q = getReqs(); out[JSON.stringify([t, n])] = [q.total, q.night];
    }
    return out;
  });
  expect([r.custom.total, r.custom.night]).toEqual([20, 4]);
  expect(r['["",null]']).toEqual([50, 10]);
  expect(r['["abc",-3]']).toEqual([50, 10]);
  expect(r['[0,0]']).toEqual([0, 0]);          // zero is a goal, not "unset"
  expect(r['["12.5","2.5"]']).toEqual([12.5, 2.5]);
});
