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
- Service worker: `rtr-service-worker.js` (cache name `rtr-v7`, plus `rtr-tiles-v1` for map tiles capped at 300 entries; network-first for HTML), registered with scope `./readytoroll.html` so it never controls other metacrystal.com pages. PWA files are all `rtr-`-prefixed. Bump the cache name when cached assets change.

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

Run the suite (506 tests; under a minute; it starts its own server on port 4173).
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
Line numbers are for `readytoroll.html` (3743 lines) as refreshed in overhaul phase 9 (2026-11-08). They drift as
code changes; search for the symbol or the `// NAME` banner when in doubt. Never read the file whole:
open the range you need.

### readytoroll.html — head, CSS and markup
| Area | Lines | Key symbols |
|---|---|---|
| Head | 1–16 | CSP `<meta>` 5 (`script-src` by hash, no `unsafe-inline`; style-src keeps it), `<meta name="rtr-version">` 6, Leaflet with SRI |
| CSS tokens and themes | 16–66 | `:root` 18, `[data-theme="dark"]` 32, `contrast` 38, reduced motion 51; pastel/neon/retro/midnight themes 285–288, then theme art (B32: retro warm header, neon glow on header, ring and big buttons; neon `--shadow` glows) |
| Nav, views, cards | 67–127 | `#nav` 69, `.view` 79–85 (slide animations), `.card` 89, `.start-fab` 126 |
| Drive map and overlays | 128–160 | `#drive-map` 130, `#compass-el` 151, `.car-map-marker` 155, hue slider 156 |
| Modals and toasts | 213–280 | `.modal-overlay` 215, `.modal-sheet` 217 (bottom sheets), elevation/replay 235, `#onboard-sheet` 243, `.toast` 278 |
| Print, themes, motion, sync, parent | 281–394 | `@media print` 283, pulse/streak/nudge 294–302, `.sync-code-box` 340, `#parent-overlay` 355, keyframes 378–392 |
| Hover, 44px targets, desktop | 395–430 | `@media(hover:hover)` 395, phase-6 touch-target rules 414, `@media (min-width:700px)` 424 |
| Page shell | 433–464 | `#header` 434, `#main` 440 with `#home-view` 441, `#drive-view` 443, `#skills-view`/`#history-view`/`#settings-view` 451–453, `<nav id="nav">` 456 |
| Modal markup | 466–716 | `#modal` (detail) 466, `#help-modal` 486, `#manual-modal` 574, `#onboard-overlay` 623, `#quick-modal` 655, `#parent-overlay` 707, `#confetti-canvas` 714, `#sr-announce` live region 715 |

### readytoroll.html — JavaScript (one `<script>` 717–3741)
| Area | Lines | Key symbols |
|---|---|---|
| State requirements | 720–797 | `APP_VERSION` 720 (read from the `rtr-version` meta), `STATE_REQS` 725 (all 50 states + DC; audit in `docs/state-requirements.md`), `CATEGORY_TAGS`/`sessionCategory` (B6, after `STATE_REQS`; OH, VT and MI `nightOffsetMin`, MI `checkpoints`, TX `categories`), `WX_DESC` 779, `wxEmoji` 790 |
| Skills, milestones, themes, tips | 798–913 | `SKILLS` 800, `MILESTONES` 829, `ACCENT_COLORS` 849, `VIBE_THEMES` 858, `CAR_EMOJIS` 868, `DRIVING_TIPS` 870 |
| App state | 914–954 | `dl_*` migration IIFE 917, `settings`/`sessions`/`skillsData`/`activeSession` 926–929, `gpsWatchId`/`wakeLock` 934, `syncStatus` 942, history filters 947–949 |
| Teen profiles (B36) | `// ── Teen profiles (B36)` after the `dl_*` migration; card functions before `renderSettingsView` | `PROFILES_KEY`, `PROFILE_KEYS`, `loadProfiles` (self-heals from `rtr_settings~id` keys), `sk`, `profileSettings`, `profileLabel`, `activeProfileId`; `syncProfileName` (from `saveSettings`), `profileWithCode`, `profilesCardInner` (`#profiles-card` in Settings), `updateProfileChip` (`#profile-chip` in the header, shown with 2+ drivers), `switchProfile` (flushes a pending push, then reloads), `addProfile`, `removeProfile` |
| Persistence | 955–1045 | tombstones `addTombstones` 967, `loadTombstones` 975, `saveDeletedId` 981, `loadSettings` 991, `defaultSettings` 1005, `loadSessions`/`saveSessions` 1010–1015, `onSessionsChanged` 1024, `renderSessionViews` 1031, `loadSkillsData` 1037, `genId` 1043 |
| Theme / accent / font | 1046–1121 | `accentHsl` 1048, WCAG maths `relLum`/`contrastRatio`/`readableHsl` 1053–1059, `applyThemeInks` 1064 (per-theme contrast inks), `applyTheme` 1090, `updateAvatar` 1102, `getTipOfDay` 1109, `handbookLinkHTML` 1115 |
| Requirements and stats | 1122–1250 | `getReqs` 1126, `weatherFlags` 1138 (its `.inclement`), `sunAltitude` 1150, `nightMinutes` 1159, `STATE_CENTER` 1169, `applyNightSplit` 1189 (stores `nightOffsetMin`), `resplitForState` (B6, after it: re-splits sun drives at load, state change, sync merge, import), `sessionNightMin` 1199, `nightRule` (B45, after `nightSplit`: how night was counted, long in the detail `#d-night-rule`, short in the generic print's Night rule column), `computeTotals` 1206 (category drives go to `categoryHours` only), `getTotals` 1233 (adds prior hours), `cleanPrior`/`priorOf` (B18, after `computeTotals`: starting hours, capped 999, night ≤ total; `driveHours` excludes them), `newestFirst` 1236, `getStreak` 1241, `getWeekStreak` (B1, after `getStreak`) |
| GPS permission | 1251–1277 | `checkGpsPermission` 1253, `gpsWarnHTML` 1266 |
| Cloud sync (E2E) | 1278–1686 | constants 1317 (`SYNC_KDF_ITER` 310000), `isLegacyCode` 1334 (old 8-char codes: dropped at load ~940, rejected in connect), `genSyncCode` 1335, `deriveSyncKeys` 1347 (also the HKDF write secret), `writeKeyFor` (B20, after it: HMAC of a blob id, sent as `X-Write-Key`), `seal`/`unseal` 1363–1369, `syncCall` 1375 (`writeKey` header for put and delete), `parentSummary` 1383 (allow-list!), `mergeSyncData` 1397, `createSyncCode` 1424, `connectSyncCode` 1439 (asks before merging local drives), `SYNC_MAX_BLOB` 1462, `applyRemote` 1476, `pushSync` 1485 (a 403 or 410 on the parent put drops the link), `pullSync` 1486, `scheduleSyncPush` 1544 (4 s debounce), `disconnectSync` 1567, `parentLinkURL` (`#p=token&k=key`; parent detection at init also reads old `?parent=` links and reloads on a `#p=` hashchange), `syncCodeHTML` 1615, `emailSyncCode` 1661 (warns first) |
| Supervisors (B5) | `// SUPERVISORS` banner, before Quick add | `settings.supervisors=[{id,name,license,updatedAt,removed?}]` (synced in the sealed blob, never in `parentSummary`), `liveSupervisors`/`supById`, `addSupervisor`/`updateSupervisor`/`removeSupervisor` (tombstone), `supervisorFor` (manual auto-add), `supFields`, `rememberSupervisor` (`settings.lastSupervisorId`), `cleanSupervisors`/`mergeSupervisors` (newer `updatedAt` wins; sync and import), `supChipsHTML` (quick add and drive idle `#drive-sup`), `supervisorCardInner` (`#sup-card` in settings), `fillManualSupPicker`/`pickManualSupervisor` |
| Reflection, agreement, lessons (B34) | `// REFLECTION, AGREEMENT, LESSONS (B34)` banner, after Supervisors | `cleanReflect`, `reflectTarget` (newest drive ended under 12 h ago, not reflected or skipped), `reflectCardHTML` (`#reflect-card` on home; draft in `reflectDraft`), `detailReflectHTML` (read back by `saveNotes`); `AGREEMENT_RULES`, `cleanAgreement`/`mergeAgreement` (newer `updatedAt` wins; sync and import), `setAgreement` (an edit clears `signedAt`), `agreementCardInner` (`#agreement-card` in settings); `LESSONS` (8 steps of `SKILLS` ids), `lessonsCardHTML` (`#lessons-card` in the Skills view, progress from `skillsData`) |
| Quick add | 1687–1753 | `openQuickModal` 1689, `selectQaDur`/`selectQaDN` 1710–1720, `qaAutoDN` (B22: Day/Night from the sun over the backdated interval until tapped), `saveQuickDrive` 1730 |
| Parent approvals (B37) | `// PARENT APPROVALS (B37)` banner, before the parent view | Approvals blob from the link key `k` only: `approvalKeys` (id = HMAC(k, `readytoroll/approvals/v1/id`), write key from HKDF `…/write`, AES from `…/seal`), `getApprovals` (404 or unopenable = empty)/`putApprovals`/`deleteApprovals`, `cleanApprovals` (ids, 16-hex `h`, `at` not over a day ahead, max 2000), `sha256Hex` (sync) and `approvalHash` (`id|startTime|duration|isNight|nightMin`, first 16 hex), `newerApproval`; teen: `syncApprovalsNow` (after a good `pullSync`, and from `createParentLink` to seed a new link; copies onto `s.approval`, puts back what the blob lacks), `approvalBadgeHTML` (history), `detailApprovalHTML` (`#d-approval`); parent: `parentAppr`, `parentDrivesHTML` (`#parent-drives`), `parentApprove`/`parentApproveAll`. Revoke and Clear all delete the old approvals blob; `mergeSyncData` keeps the newest approval per drive |
| Parent read-only view | 1754–1844 | `computeEarnedMilestones` 1756, `initParentView` 1764 |
| Records, badges, milestones, confetti | 1845–1997 | `getPersonalRecords` 1847, `updateSkillsBadge` 1878, `checkMilestones` 1889, confetti IIFE 1909–1984 (`launchConfetti` 1967), `milestonesHTML` 1985 |
| Weekly chart and navigation | 1998–2084 | `weeklyChartHTML` 2000, `navigate` 2050, swipe handlers 2072 |
| Home and dashboard | 2085–2342 | `renderHome` 2087, `renderDashboard` 2183, `progressLeft` 2260, `nextCheckpoint`/`stateRulesHTML`/`homeCheckpointHTML` (B6, after `progressLeft`: `#checkpoint-card`, `#category-card`, `#home-checkpoint`), `goalSentence`/`firstRunHTML` (B3, before-first-drive panel), `promiseHTML` (B40, "No login, no account, no ads" line: `#fr-promise`, `#home-promise` with Export, `#settings-promise`; onboarding step 1 has `#ob-promise`), `homePace`/`paceCardHTML` (B2, `#pace-card`), `isInstalled`/`requestPersistentStorage`/`installHintHTML` (B47, before `goalCard`: `navigator.storage.persist()` once at init, `storagePersisted`; `#install-hint` under the backup line in a browser tab only, opens Help at `#help-install`, the Add-to-Home-Screen guide; `openHelp(section)` scrolls to a Help card), `goalCard` 2261, `progressRing` 2303, overlap check (B48, just before `sessionRowHTML`: `driveSpan`, `overlapMap` (more than half of the shorter drive; nothing stored), `warnOverlaps(ids)` toasts after quick add, `stopDrive`, `saveManualDrive` (add and edit), `mergeSyncData` (new or changed drives) and `importData` (a merge checks the drives the file added), `detailOverlapHTML` (`#d-overlap`, `openDrive` action); rows get `.overlap-badge` from the map passed by home and history), `sessionRowHTML` 2317, `emptyStateHTML` 2335 |
| Skills view | 2343–2419 | `renderSkills` 2345, `toggleTip` 2384, `setSkill` 2390, `suggestSkill` 2406 |
| Smoothness coaching (B35) | `// SMOOTHNESS COACHING` banner, before Crash safety | `settings.coaching` (device-only), `COACH_KEY` `rtr_coaching`, `coachFix` (called from `handleFirstFix` and `onPosition` before the 5 m filter: good fixes, accuracy < 30 m, 1-5 s apart, over 7 mph/s, a brake only from over 5 mph, one event per run; live counts on `activeSession.coach`, deleted in `stopDrive`), `coachingFor`/`setCoaching`/`takeCoaching`/`pruneCoaching` (in `onSessionsChanged`), `undoCoach` (held for Undo), `coachNoteHTML` (`#coach-note` on home after the drive), `coachDetailHTML` (`#d-coach`), `openCoachTips` (Skills, braking tip open), `coachCardInner` (`#coach-card` in Settings) |
| Drive view (live GPS) | 2420–2693 | `renderDrive` 2423, `initDriveMap` 2453, `renderDrivePanel` 2481, `startDrive` 2505, `requestWakeLock` (B42, before `launchDriveRuntime`: one request at a time, asked again by the visibility handler when a drive is live, let go if granted after stop), `handleFirstFix` 2545, `onPosition` 2572, `checkStopDetection` 2607 (idle warn 5 min, auto-stop 10 min, not while hidden), `updateCompass` 2637, `stopDrive` 2646 (thins the route with `thinRoute`, next to `routeSegments`, after computing the distance) |
| History | 2694–2785 | `renderHistory` 2696, `setupSwipeDelete` 2758, `setFilter` 2783 |
| Session detail modal | 2786–3068 | `isHandEntered`/`recordedHow` (B44, just before it), `showSessionDetail` 2790, `buildElevationSVG`/`buildSpeedSVG` 2830–2845, `initDetailMap` 2868, `startReplay` 2884, `shareSession` 2905 (canvas card), `closeModal` 3041, `saveNotes` 3050, `deleteSession` 3057 |
| Settings | 3069–3210 | `renderSettings` 3071, `previewState` 3152, `saveSettingsForm` 3161 (also `#prior-card`: `#s-prior-total`/`#s-prior-night`), accent/font/theme/car setters 3187–3195, `clearAllData` 3201 |
| Export / import / print | 3211–3417 | `DEVICE_ONLY_SETTINGS` (search for it), `exportPayload`/`exportJSON` 3215–3219, `cleanImportedSession` 3230, `cleanImportedSettings` 3260, `applyImport` 3293, `exportCSV` 3340, `importData` 3355; state-form print (B7, search `// State-form print`, ~3836): `formDrives` ~3839 (category drives left out, oldest first), `FORMS` ~3857 (OH, CA, TX, MN, IN, FL, CO (B41, `coSheetsHTML`: 13 drives a sheet), NV (B41, `nvLines`/`nvSheetsHTML`: day and night columns, AM/PM, 20 lines a sheet), NC (DL-4A, flags weeks over 10 hours), VT (B41, VN-210: `vtTable`/`vtEnv`, Columns 1-3 of 25, 24 and 6 lines, then additional sheets of 25; `missingNotesNote`), ME (B41, MVE-21: `mePagesHTML`, pages of 25 and 24 lines, supervisor age left blank), NE (B41, DMV 06-91/TSIE3: certification plus a supporting log), WI (B41, HS-303: `wiPagesHTML`/`wiEnv`/`wiWeather`, pages of 16 and 12 lines, sub-totals per copy), MI (B41: `miTable`/`miSegment2`, pages of 29, 36 and 15 then 36, Segment 2 and skills-test blocks; MI has `nightOffsetMin:30`), NY MV-262, NJ BA-CSD and PA DL-180C (B41: one-page certifications, each followed by `supportLogHTML`; NY adds the 9-row driving school table, PA an inclement weather column), KY (B41: `kyRecordHTML`, day record of 32 lines and night record of 33); per state: `code`, `rev`, `button`, `url`, `render`; Settings shows `#print-form-btn` when one exists), `genericLogHTML` ~3996, `PRINT_CSS`, `printLog(mode)` ~4032 (`'form'` uses `FORMS[settings.state]`, `'certificate'` the completion certificate, else the generic record; the page it writes has no script, the opener calls `w.print()` as the popup inherits the CSP); completion certificate (B14, before `PRINT_CSS`): `certStats` (null until `progressLeft().allMet`; totals only), `certificateHTML`, `CERT_CSS`, `shareOrSave` (share sheet, then download; also used by `shareSession`), `shareCertificate`, `certCardHTML` (`#cert-card` on home and dashboard; Settings `#print-cert-btn`) |
| Weather and geocoding | 3418–3442 | `fetchJSON` 3421, `fetchWeather` 3426, `reverseGeocode` 3433 |
| Manual entry and help | 3443–3563 | `openManualModal` 3448, `closeManualModal` 3487, `WHATS_NEW`/`whatsNewHTML` (B46, before `openHelp`: newest first, each naming what was asked for; rendered into `#help-whats-new` at the top of Help; add a line per noticeable release, keep about ten; no contact line until Nick names an address), `openHelp` 3490, modal Escape and focus-trap `keydown` handler 3491, `closeHelp` 3503, `saveManualDrive` 3506 |
| Helpers | 3564–3633 | `esc` 3567, `focusSelector`/`fieldDefault`/`keepUiState` (B31, after `esc`: re-render keeping focus by id or `data-*`, caret, and unsaved typing whose stored value did not change; blurs a focused field first so its save runs before the render; `renderSettings` wraps `renderSettingsView`, history filter and sort use it), `haversineMeters` 3570, `routeDistMiles` 3576, `fmtLeft` (B23: hours left, minutes under 0.05 h), `fmtDur`/`fmtTime`/`fmtDate` 3586–3592, `TAG_LABELS` 3595 + `setCategoryChips` (B6, state category chips in manual and quick add), `toast` 3600 (queues behind undo, writes `#sr-announce`), `toastUndo`/`undoDelete` 3609–3621 |
| Onboarding | 3634–3675 | `initOnboarding` 3636, `obNext` 3650, `obFocus` 3664, `obFinish` 3666 |
| Event dispatch (B21) | `// EVENT DISPATCH` banner, before Init | No inline `on*=` handlers: markup carries `data-click`/`data-change`/`data-input`/`data-toggle="name"` (+ `data-arg`), looked up in the `ACTIONS` allow-list by `dispatchAction`; `data-keyclick` makes Space/Enter click chips and role=button divs; `toggleChip` |
| Init | 3676–3741 | service worker registration 3679, parent-view detection 3688, `#drive` shortcut 3703, GPS check 3711, pull sync on load 3717, visibility handler 3729 |

### Other files
| File | Lines | What |
|---|---|---|
| `rtr-sync.php` | 232 | CORS 20–38, `RL_DIR` 43, `MAX_BLOB_BYTES` 44 (3 MB), `BLOB_TTL_DAYS` 45 (365), `HTACCESS` 49, `respond`/`err` 61–62, `clientKey` 66, `rateLimit` 71 (locked, with server-wide caps; counters in `rtr-sync-data/rl/`, never the shared temp dir; a symlinked counter is removed, not followed), `blobPath` 104, `isParentId`/`revokedPath` 112–113, write keys `keyPath`/`writeKey`/`checkWriteKey`/`claimWriteKey` after them (B20: `X-Write-Key` 64 hex, SHA-256 in `{id}.key`, claimed with `fopen 'x'`; a keyless legacy blob takes a keyless put, a new blob needs a key, 403 on mismatch), `sweepExpired` (once a day via `.last-sweep`, deletes `*.blob`/`*.revoked` older than the TTL by mtime, and old `*.key` files whose blob is gone; run before the switch for get/put/delete), actions `get` 139, `put` (410 on a revoked parent id, then the write-key check), `delete` (needs the key of a keyed blob; leaves a `.revoked` marker, removes the key); legacy v1 actions are gone (Unknown action). Data in `rtr-sync-data/` (git-ignored, `.htaccess`-denied) |
| `rtr-service-worker.js` | 149 | `CACHE` 9 (`rtr-v7`), `TILE_CACHE` 11, `TILE_MAX` 12 (300, FIFO eviction), `STATIC` 13, `isCacheFirst` 23, `isTile` 28, install 33, activate 44, fetch 53 (tile branch 88; caches ok tiles only, as the page asks for CORS tiles), sync 129, push 138 |
| `rtr-manifest.json` | 24 | PWA manifest; `#drive` shortcut; icons `rtr-icon-192.svg`, `rtr-icon-512.svg` |
| `package.json` | | Dev-only harness: `@playwright/test`, `engines.node >=20`, scripts `test`, `test:quiet`, `serve` |
| `tests/helpers.js` | 198 | `fakeGeolocation` 16, `seedStorage` 32, `test` fixture 52 (coverage hook, page-error check), `openApp` 74 (stubs every network call, fake sync server with the PHP write-key rules in `store.writeKeys`, strips Leaflet `integrity`), `sess` 133, `newDevice` 146, shared `drive`/`startDriving`/`manual`/`pair` 156–184, `appRoot` 196 |
| `tests/totals.spec.js` | 178 | Hour totals, sun split across sunset/midnight/DST/time zones, manual and quick-add, Ohio night offset and re-split |
| `tests/sessions.spec.js` | 79 | Live drives, auto-stop, edits, deletes, tombstones |
| `tests/milestones.spec.js` | 97 | Streaks, week streak and freezes, milestones, inclement weather, parent view |
| `tests/importexport.spec.js` | 78 | JSON/CSV export and import, secrets kept out |
| `tests/sync.spec.js` | 203 | No plaintext on the wire, parent allow-list, two-device merges; write keys on put/delete only, link-only parent cannot write, 403 drops the link, `#p=` and old `?parent=` links, keyless-blob migration |
| `tests/drive-lifecycle.spec.js` | 112 | Start/stop races, GPS errors, geocode after save |
| `tests/route-thin.spec.js` | 70 | `thinRoute`: rounding, 5 m thinning, first/last kept, gap segments, distance from the raw route, saved drives untouched |
| `tests/entry.spec.js` | 192 | Manual and quick-add validation, home pace card |
| `tests/sanitize.spec.js` | 249 | Escaping of rendered fields, import sanitising, parent-view injection, CSP console errors |
| `tests/sync-import.spec.js` | 327 | Sync and import data-loss cases |
| `tests/home-drive.spec.js` | 223 | GPS permission, swipe nav, storage fallbacks, inclement codes, skills badge, timers, compass, first-run panel |
| `tests/skills.spec.js` | 225 | Skills view, statuses, tips, suggestions |
| `tests/prior-hours.spec.js` | 86 | Starting hours (B18): totals and `driveHours`, settings clamp, milestones, import/export, parent view, printed record line, certificate |
| `tests/supervisors.spec.js` | 216 | Saved supervisors: settings card, manual/quick-add/drive-idle pickers, two-device merge, import validation, parent and wire exclusion |
| `tests/reflect-agreement.spec.js` | 216 | B34: reflection save/skip/edit, agreement card and signing, two-device merge, import cleaning, parent and wire exclusion, lesson plan progress |
| `tests/state-rules.spec.js` | 99 | Per-state rules: TX category chips and category-only hours, MI checkpoints on dashboard and home, OH/TX goal sentences |
| `tests/focus-restore.spec.js` | | B31: typing, focus and caret across theme/font/car re-renders, stored value wins, keyboard Enter on swatches, car options, font buttons, filter chips and sort |
| `tests/theme-art.spec.js` | | B32: retro header colours at 4.5:1, neon glow, swatch ring and hairline (Dark on midnight), slider thumb ring |
| `tests/profiles.spec.js` | | B36: one driver writes no registry, add/switch/rename/remove, keys per profile, sync codes and write keys per profile, refused shared code, pending push flushed on switch, Clear all per driver, self-heal, names never on the wire or in exports |
| `tests/coaching.spec.js` | | B35: off by default, hard brake/start counting (accuracy, gaps, one event per run), home line and detail with braking tips, Settings toggle, never on the wire/sealed blob/parent summary/exports, delete with undo, sync removal, Clear all, short drive |
| `tests/approvals.spec.js` | | B37: `sha256Hex` against WebCrypto, parent approve one/all on a derived sealed blob, link's write key refused on the summary and sync blobs, allow-list unchanged, teen badges, edited since approval, re-approve, revoke carry-over and old blob deleted, Clear all, blob entries checked, import/export/merge |
| `tests/promise.spec.js` | | B40: the no-login line on onboarding, first run, home (Export button, sync wording) and Settings |
| `tests/night-golden.spec.js`, `tests/fixtures/night-golden.json` | | B45: every stored session shape with day and night minutes pinned in CA and OH, across reload, export/import and the `dl_` migration; night-rule wording. Never edit an expected value to make it pass |
| `tests/whats-new.spec.js` | | B46: What's new at the top of Help with the version, newest first, escaped, no contact line |
| `tests/recorded.spec.js` | | B44: recorded-how labels in the detail and generic print, edited-times flag, hand-entered share on the certificate, import cleaning |
| `tests/overlap.spec.js` | | B48: overlap rule (over half, not half, contained, back-to-back), manual add and edit warn, badge, detail and its Open button, sync warns once, import count |
| `tests/storage-safety.spec.js` | | B47: persist asked once (not when already persisted, refusal and errors give false, no `navigator.storage` is fine), tab warning and its Help link, none when installed |
| `tests/wake-lock.spec.js` | | B42: lock at start, dropped on hide and asked again on return, none without a drive, a late grant after stop released |
| `tests/onboarding.spec.js` | 163 | Onboarding steps, help modal, modal Escape and focus trap |
| `tests/settings.spec.js` | 273 | Settings form, theme/accent/font/car setters, contrast inks, clear all |
| `tests/detail.spec.js` | 290 | Detail modal, elevation/speed SVGs, replay, share card, notes, delete |
| `tests/history.spec.js` | 390 | Filters, search, swipe delete, undo, toast queue, JSON/CSV export, print |
| `tests/csp.spec.js` | | B21: no inline handlers in any view or modal, the `ACTIONS` dispatcher (unknown names do nothing), rendered-view actions, `data-keyclick` keyboard activation |
| `tools/csp-hash.js`, `tests/csp-hash.spec.js` | | B21: rewrites the `script-src` hash (`--check`, `--dry-run`); `tests/mutate.js` rehashes each mutant. Scripts are listed in `tools/README.md` |
| `tests/certificate.spec.js` | 115 | Completion certificate: shown only when every requirement is met, print and share totals only, met-on date |
| `tests/forms.spec.js` | 400 | State-form print: OH, CA, TX (2-hour daily cap), MN, IN, FL (12-month log), CO (13-drive sheets, page and grand totals), NV (day/night columns, split drives, 20-line sheets), NC (10-hour weeks), VT (three columns, additional sheets), ME (25- and 24-line pages), NE (certification and supporting log), WI (16- and 12-line copies), MI (29/36/15 pages, Segment 2 date), NY (school table), NJ, KY (32/33-line day and night records), PA (inclement column) layouts, H/M day-night split, totals, category drives left out, fallback to the generic record, Settings button |
| `tests/sync-lifecycle.spec.js` | 357 | Create/connect sync, old-code rejection and drop at load, connect confirm, parent link and revoke, copy/email code |
| `tests/service-worker.spec.js` | 197 | `rtr-service-worker.js` in a Node `vm` (install, activate, fetch strategies) plus registration |
| `tests/sync-server.spec.js` | 480 | Real `rtr-sync.php` under `php -S`: actions, caps, CORS, rate limits (private `rl/` folder; the symlink test skips without symlink rights, as on Windows by default), revoked marker, write keys (needed for new blobs, legacy keyless blobs, claim, mismatch 403, key sweep), legacy actions 400, 12-month expiry sweep |
| `tests/screens.shots.js`, `playwright.shots.config.js` | 150 | UI review screenshots and audits (not part of the suite; see Build, run, test) |
| `tests/coverage-report.js`, `tests/mutate.js`, `tests/mutants/` | | Coverage report and mutation runner (see Build, run, test). `RTR_SERVE_ROOT` / `RTR_TEST_PORT` point a run at a copy; `helpers.appRoot` is that folder |
| `tests/serve.js`, `playwright.config.js` | | Static server on 4173; Chromium, service workers blocked |
| `.github/workflows/deploy.yml` | | Version bump + SFTP upload list; `actions/checkout` pinned to a commit SHA (tag in a comment); SFTP still uses `sshpass` until a key secret exists |
| `tests/workflow.spec.js` | 29 | Every workflow `uses:` pinned to a 40-hex SHA with its tag; deploy checks `.github/known_hosts` strictly |
| `docs/state-requirements.md` | | Audit of `STATE_REQS` against official sources (checked 2026-11-05) |
| `docs/research.md` | 230 | Product research, refreshed 2026-12-07 (`/research`): comparables, counted user voice, makers, ranked features R1-R40 (ids permanent; `docs/BACKLOG.md` sources point at them), do not build, open questions. Evidence in `docs/research/`: `brief.md`, one notes file per angle, `check.md` (claims re-opened), `log.md` (one entry per run, newest first), `previous-report.md` (the phase 8 report of 2026-11-08) |
| `docs/overhaul-state.md`, `docs/overhaul-findings.md`, `docs/overhaul-summary.md` | | Overhaul ledger, deferred and unconfirmed findings per phase, and the end-of-overhaul summary with the top ten next steps |

---

## Design Context

### Users
Primarily **teenagers (16–17) working toward their learner's permit**. They use the app daily — before, during, and after supervised drives — often in the car with a parent watching. The parent view gives supervisors a read-only window into progress. The primary emotional job is **keeping the teen motivated** through what can be a long, repetitive grind (50–60+ hours in many states). Progress milestones, confetti, and streaks all serve this goal.

### Brand Personality
**Encouraging, friendly, fresh.**
The app celebrates every win — a new milestone, a streak, hitting 50% — without being cloying or childish. It earns trust through competence (real GPS, real weather, accurate state requirements) while staying approachable. Tone is warm and direct, never condescending.

### Aesthetic Direction
**Duolingo / Strava energy** — gamified progress that feels earned, clear stats, strong accent color, badges and streaks with genuine visual weight.
- Progress rings, mini-bars, and weekly charts are first-class UI elements, not afterthoughts
- Milestones should feel rewarding to unlock (opacity shift, confetti)
- Drive mode is the hero interaction — focused, uncluttered, map-first
- Themes (Pastel, Neon, Retro, Midnight, Dark, Hi-Contrast) let teens personalise without breaking usability

**Anti-references:** avoid sterile enterprise SaaS, government-form aesthetics, overly childish/cartoon UI.

### Design Principles
1. **Celebrate progress visibly.** Every logged hour, milestone, and streak should feel like a small win. Use motion, color, and weight deliberately for positive reinforcement.
2. **Drive mode gets maximum focus.** When the app is tracking a live session, all UI chrome steps back. Speed is large, controls are large, map fills the screen.
3. **Hierarchy over decoration.** Strong typographic hierarchy (weight + size) does the heavy lifting. Accent color is used sparingly for actions and live data — not as background fill.
4. **Theme-aware but never broken.** All six vibe themes must read cleanly. No semantic color (green=go, red=stop, amber=day, purple=night) should lose contrast in any theme.
5. **WCAG AA baseline, always.** 4.5:1 body text, 3:1 UI components. Focus rings on all interactive elements. Reduced-motion support. Touch targets ≥ 44px.

### Design Tokens (current)
- **Accent:** `hsl(accentHue, 80%, 50%)` — default hue 217 (blue). User-customisable via hue slider.
- **Semantic colors:** `--green` start/success, `--red` stop/danger, `--amber` day/warning, `--purple` night
- **Radius:** `--radius: 14px` (cards), 10px (inputs), 99px (pills/badges)
- **Font:** System stack — `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- **Nav height:** 60px bottom nav; modals are bottom-sheets (border-radius 20px top)
