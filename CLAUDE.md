# ReadyToRoll — Project Guidelines

## What it is
A single-file progressive web app for teens logging supervised driving hours toward a learner's permit:
GPS routes, weather, a sun-based day/night split, state hour requirements, milestones, a skills checklist,
and an end-to-end-encrypted cloud sync with a read-only parent view. Live at
`https://metacrystal.com/readytoroll.html`.

## Tech Stack
`readytoroll.html` (~3750 lines). Vanilla HTML/CSS/JS — no framework, no build step.
- Maps: Leaflet.js (CDN, `unpkg.com/leaflet@1.9.4`)
- Weather: Open-Meteo (free, no key)
- Geocoding: Nominatim/OpenStreetMap
- Sync backend: `rtr-sync.php` (flat-file PHP, SFTP-deployed via GitHub Actions). **End-to-end encrypted**: the app seals everything with WebCrypto before upload; the server only stores blobs by ID and can't read them. Put and delete carry an `X-Write-Key` (B20), HMAC of the blob id under an HKDF write secret from the sync code; the server stores its hash as `{id}.key` and requires it from then on. Never send drive data, the sync code, or keys to the server in the clear. The parent summary (`parentSummary()`) must not include routes, locations/addresses, supervisor details or notes. See README → Cloud Sync Backend.
- Content Security Policy: a `<meta http-equiv="Content-Security-Policy">` at the top of `<head>`. A new external host (script, style, image, fetch) must be added there or the browser blocks it; `tests/sanitize.spec.js` fails on any CSP console error.
  `script-src` has no `'unsafe-inline'` (B21): it carries a `'sha256-…'` hash of the inline `<script>`, so **after any edit to that script run `node tools/csp-hash.js`** or the app never starts (`tests/csp-hash.spec.js` and the deploy's `--check` catch a stale hash). No inline `on*=` handlers: use `data-click` etc. (see Event dispatch). `style-src` keeps `'unsafe-inline'` for `style=` attributes.
- Service worker: `rtr-service-worker.js` (cache name `rtr-v7`, plus `rtr-tiles-v1` for map tiles capped at 300 entries; network-first for HTML, the saved page after 4 s without an answer (B50)), registered with scope `./readytoroll.html` so it never controls other metacrystal.com pages. PWA files are all `rtr-`-prefixed. Bump the cache name when cached assets change.

## Storage
`localStorage` keys: `rtr_settings`, `rtr_sessions`, `rtr_skills`, `rtr_milestones`, `rtr_deleted`,
`rtr_active` (checkpoint of the in-progress drive, device-only: never synced, exported or in `parentSummary`; removed on stop, discard and clear all),
`rtr_coaching` (B35, device-only smoothness counts `{[sessionId]:{brakes,starts,at}}`, written only while `settings.coaching` is on: never on the session, synced, exported or in `parentSummary`; removed with its drive, by undo-aware delete, by `pruneCoaching` when sync or import drops the drive, and on clear all).
`rtr_settings.priorTotal`/`priorNight` hold hours logged before the app (B18): per device like `customTotal`, not in the teen sync blob; `parentSummary` sends them as `prior:{total,night}` only.
B37: a session may carry `approval:{h,at}` copied from the parent link's approvals blob (synced and exported, never in `parentSummary`; the newest `at` wins in a merge).
B44: a session records how it was made: `manual`/`quick` (true only), `backfillMin` (1-30, kept by `stopDrive` when the start was moved back) and `timesEdited` (a live drive whose times were changed in the edit form); `recordedHow` labels it in the detail (`#d-recorded`) and the generic print, and `certStats` gives the hand-entered share. Synced and exported with the drive, not in `parentSummary`.
B34: a session may carry `reflect:{mood:1-3,well,work}` (synced and exported with the drive); `rtr_settings.agreement` (the driving agreement) rides in the sealed blob beside `supervisors` and exports; `rtr_settings.reflectSkip` is device-only. None of them is in `parentSummary`.
(tombstones `[{id,at}]`; older builds stored plain id strings). Old `dl_*` keys are migrated once at load.
B36 teen profiles: `rtr_profiles` `{active,list:[{id,name}]}` (device-only: never synced, exported or in `parentSummary`; written only once a second driver is added). Profile `main` keeps the keys above; any other profile stores each of them as `key~id`. Always read and write through `sk(key)`. Each profile has its own `rtr_settings`, so its own sync code, write key and parent link; `connectSyncCode` refuses a code another profile on the phone uses. Switching reloads the page.

## Build, run, test (Windows PowerShell 5.1)
There is no build. To run the app locally (GPS needs HTTPS or localhost):

```powershell
python -m http.server 3000
```

Then open `http://localhost:3000/readytoroll.html`. The tests use Playwright against a stubbed network
(Leaflet, tiles, Open-Meteo, Nominatim and `rtr-sync.php` are all faked; any other request is blocked).
Node 20+ is required. First time only:

```powershell
npm install
```

```powershell
npx playwright install chromium
```

Run the suite (553 tests; under a minute; it starts its own server on port 4173).
`tests/sync-server.spec.js` runs the real `rtr-sync.php` under `php -S` and skips itself if `php` is not on PATH:

```powershell
npm run test:quiet
```

One file, or headed:

```powershell
npx playwright test tests/sync.spec.js
```

```powershell
npx playwright test --headed
```

Tests run in `America/Los_Angeles` unless a test sets its own zone. Uncaught page errors fail the test.

Coverage (V8, the app's inline script; writes `coverage/report.txt` with never-called functions and unexecuted lines):

```powershell
$env:RTR_COVERAGE = '1'; npx playwright test --reporter=dot; Remove-Item Env:RTR_COVERAGE
```

```powershell
node tests/coverage-report.js
```

UI review screenshots (`tests/screens.shots.js`, not part of the suite): every view, modal, empty state, onboarding and the parent view at
phone, tablet and desktop widths and in each theme, into `coverage/shots/` with an audit per width and theme in
`coverage/shots/audit/` (contrast, targets under 44px, unnamed controls, CSP errors). Narrow a run with
`$env:RTR_SHOTS_WIDTHS='phone'` or `$env:RTR_SHOTS_THEMES='dark,neon'`:

```powershell
npx playwright test --config playwright.shots.config.js
```

Mutation check: each `tests/mutants/<module>.json` lists exact find/replace edits and the specs that must catch them.
`tests/mutate.js` applies each to a copy in `coverage/`, runs those specs, and reports to `coverage/mutation-<port>.txt`
(the whole set takes a long time; run one module, or `--only id1,id2`):

```powershell
node tests/mutate.js tests/mutants/skills.json --port 4399
```

## Deploy
Push to `master` → GitHub Actions bumps patch version in `version.txt`, stamps the version into `<meta name="rtr-version">` (not into the script, whose CSP hash must not change), checks the CSP hash with `node tools/csp-hash.js --check`, SFTPs to `metacrystal.com` (host keys pinned in `.github/known_hosts`). New files that must ship need adding to the workflow's upload list. Always `git pull --rebase origin master` before pushing to avoid version-bump conflicts.

## Doc map

The map is `docs\DOC-MAP.md`: files, key symbols and line ranges. Search it for a symbol or heading, then read that range.

Sections: readytoroll.html — head, CSS and markup; readytoroll.html — JavaScript; Other files.

## Design context

Users, brand, look and the accessibility bar are in `.impeccable.md`. Read it before UI work.
