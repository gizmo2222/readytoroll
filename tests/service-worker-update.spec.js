// The service worker's update path: a new release must not leave an installed phone without the app offline.
// (rtr-service-worker.js runs in a Node vm with fake caches, as in service-worker.spec.js.)
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { test, expect, appRoot } = require('./helpers');

const ORIGIN = 'https://metacrystal.com';
const PAGE = './readytoroll.html';
const SRC = fs.readFileSync(path.join(appRoot, 'rtr-service-worker.js'), 'utf8');
const keyOf = k => (typeof k === 'string' ? k : k.url);

// One browser's caches shared by successive worker versions, so an update can be played out end to end
function browser() {
  const store = new Map();
  const cachesFake = {
    async open(name) {
      if (!store.has(name)) store.set(name, new Map());
      const m = store.get(name);
      return { async put(k, r) { m.set(keyOf(k), r); }, async match(k) { return m.get(keyOf(k)); },
        async keys() { return [...m.keys()].map(url => ({ url })); }, async delete(k) { return m.delete(keyOf(k)); },
        async add(url) { const r = await net.fetch(url); if (!r.ok) throw new TypeError('bad response'); m.set(keyOf(url), r); } };
    },
    async keys() { return [...store.keys()]; },
    async delete(name) { return store.delete(name); },
    async match(k) { for (const m of store.values()) if (m.has(keyOf(k))) return m.get(keyOf(k)); },
  };
  const net = { fetch: async () => { throw new TypeError('offline'); } };
  const timers = [];   // fired by hand: b.timeout() plays the wait running out
  const load = source => {
    const handlers = {};
    const self = { location: { origin: ORIGIN }, addEventListener: (t, fn) => { handlers[t] = fn; }, skipWaiting() {}, clients: { claim() {}, matchAll: async () => [] } };
    vm.runInContext(source, vm.createContext({ self, caches: cachesFake, URL, Response, Promise, console, setTimeout: fn => timers.push(fn), fetch: u => net.fetch(keyOf(u)) }));
    return handlers;
  };
  return { store, net, load, caches: cachesFake, timeout: () => timers.splice(0).forEach(fn => fn()) };
}
const life = async (h, type) => { let p; h[type]({ waitUntil: x => { p = x; } }); await p; };
// request() starts a fetch event: response is the page's answer, kept is what the worker stays alive for
const request = (h, url) => { const r = { response: undefined, kept: undefined }; h.fetch({ request: { url, method: 'GET' }, respondWith: x => { r.response = x; }, waitUntil: x => { r.kept = x; } }); return r; };
const get = async (h, url) => await request(h, url).response;

// A release that shipped with the previous cache name, holding the previous page and the user's map tiles
const OLD_SRC = SRC.replace("const CACHE = 'rtr-v7'", "const CACHE = 'rtr-v6'");

test('an update keeps working offline: new page cached at install, old cache gone, map tiles kept', async () => {
  const b = browser();
  b.net.fetch = async u => new Response('page v6 ' + u);
  const old = b.load(OLD_SRC);
  await life(old, 'install'); await life(old, 'activate');
  await (await b.caches.open('rtr-tiles-v1')).put('https://a.tile.openstreetmap.org/1/1/1.png', new Response('tile'));
  expect(await (await get(old, ORIGIN + '/readytoroll.html')).text()).toContain('page v6');

  b.net.fetch = async u => new Response('page v7 ' + u);   // the new release is on the server
  const fresh = b.load(SRC);
  await life(fresh, 'install'); await life(fresh, 'activate');
  expect((await b.caches.keys()).sort()).toEqual(['rtr-tiles-v1', 'rtr-v7']);

  b.net.fetch = async () => { throw new TypeError('offline'); };   // now the phone loses signal, and the app is opened
  const page = await get(fresh, ORIGIN + '/readytoroll.html');
  expect(await page.text()).toContain('page v7');
  expect(await (await get(fresh, 'https://a.tile.openstreetmap.org/1/1/1.png')).text()).toBe('tile');
});

test('an old link with a query string still opens offline from the cached page', async () => {
  const b = browser();
  b.net.fetch = async u => new Response('page ' + u);
  const w = b.load(SRC);
  await life(w, 'install'); await life(w, 'activate');
  b.net.fetch = async () => { throw new TypeError('offline'); };
  const r = await get(w, ORIGIN + '/readytoroll.html?parent=0123456789abcdef0123456789abcdef');
  expect(r).toBeTruthy();
  expect(await r.text()).toContain('page');
});

test('a release whose page could not be cached does not replace the one that works offline', async () => {
  const b = browser();
  b.net.fetch = async u => new Response('page v6 ' + u);
  const old = b.load(OLD_SRC);
  await life(old, 'install'); await life(old, 'activate');

  // the update downloads the worker file but loses the connection before it can fetch the page
  b.net.fetch = async () => { throw new TypeError('connection lost'); };
  const fresh = b.load(SRC);
  await expect(life(fresh, 'install')).rejects.toBeTruthy();   // a failed install leaves the old worker and its cache in charge
  expect(await b.caches.keys()).toContain('rtr-v6');                // activate never ran, so nothing was deleted
  expect(await (await get(old, ORIGIN + '/readytoroll.html')).text()).toContain('page v6');
});

// ── B50: a weak connection opens the saved page instead of hanging ──
const installed = async () => {
  const b = browser();
  b.net.fetch = async u => new Response('saved ' + u);
  const w = b.load(SRC);
  await life(w, 'install'); await life(w, 'activate');
  return { b, w };
};
const tick = () => new Promise(r => setTimeout(r, 5));
const state = p => Promise.race([p.then(() => 'answered', () => 'failed'), tick().then(() => 'waiting')]);

test('a request that never answers opens the saved page after a short wait', async () => {
  const { b, w } = await installed();
  b.net.fetch = () => new Promise(() => {});
  const r = request(w, ORIGIN + '/readytoroll.html');
  expect(await state(r.response)).toBe('waiting');   // the network gets its few seconds first
  b.timeout();
  expect(await state(r.response)).toBe('answered');
  expect(await (await r.response).clone().text()).toContain('saved');
});

test('a page that starts and then stalls, or breaks off, opens the saved page too', async () => {
  for (const breaks of [false, true]) {
    const { b, w } = await installed();
    b.net.fetch = async () => new Response(new ReadableStream({ start(c) { c.enqueue(new TextEncoder().encode('<html>half')); if (breaks) setTimeout(() => c.error(new TypeError('reset')), 1); } }));
    const r = request(w, ORIGIN + '/readytoroll.html');
    if (!breaks) { await tick(); b.timeout(); }
    expect(await (await r.response).clone().text()).toContain('saved');
    expect(await (await b.caches.match(PAGE)).clone().text()).toContain('saved');   // half a page never replaces a whole one
  }
});

test('the slow answer still arrives: it refreshes the saved page for next time', async () => {
  const { b, w } = await installed();
  let answer; b.net.fetch = () => new Promise(r => { answer = r; });
  const r = request(w, ORIGIN + '/readytoroll.html');
  await tick(); b.timeout();
  expect(await (await r.response).clone().text()).toContain('saved');
  expect(await state(r.kept)).toBe('waiting');        // the worker is kept alive for the download
  answer(new Response('newer page'));
  await r.kept;
  expect(await (await b.caches.match(PAGE)).clone().text()).toBe('newer page');
});

test('with nothing saved the page waits for the network however long it takes', async () => {
  const b = browser();
  const w = b.load(SRC);
  let answer; b.net.fetch = () => new Promise(r => { answer = r; });
  const r = request(w, ORIGIN + '/readytoroll.html');
  await tick(); b.timeout();
  expect(await state(r.response)).toBe('waiting');
  answer(new Response('at last'));
  expect(await (await r.response).text()).toBe('at last');
});

test('a full cache does not break the page', async () => {
  const { b, w } = await installed();
  const open = b.caches.open;
  b.caches.open = async n => ({ ...(await open(n)), put: async () => { throw new Error('QuotaExceededError'); } });
  b.net.fetch = async () => new Response('fresh');
  expect(await (await get(w, ORIGIN + '/readytoroll.html')).text()).toBe('fresh');
});

test('every file the worker caches ships: it exists and is in the deploy upload list', () => {
  const local = [...SRC.matchAll(/'\.\/([\w.-]+)'/g)].map(m => m[1]);
  expect(local).toEqual(expect.arrayContaining(['readytoroll.html', 'rtr-manifest.json', 'rtr-icon-192.svg', 'rtr-icon-512.svg']));
  const deploy = fs.readFileSync(path.join(appRoot, '.github', 'workflows', 'deploy.yml'), 'utf8');
  for (const f of [...new Set(local), 'rtr-service-worker.js']) {
    expect(fs.existsSync(path.join(appRoot, f)), f + ' exists').toBe(true);
    expect(deploy, f + ' is uploaded').toMatch(new RegExp('put ' + f.replace(/\./g, '\\.') + ' '));
  }
  // and the manifest names only files that ship too
  const manifest = JSON.parse(fs.readFileSync(path.join(appRoot, 'rtr-manifest.json'), 'utf8'));
  for (const icon of manifest.icons) expect(deploy).toContain('put ' + icon.src.replace('./', '') + ' ');
});
