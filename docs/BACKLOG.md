# Backlog (shared ledger)

Built 2026-12-04 from the Deferred list in `docs/overhaul-state.md`, the deferred rows of
`docs/overhaul-findings.md`, the top ten in `docs/overhaul-summary.md` and the ranked features in
`docs/research.md` section 5 (R*n* = its rank). Every `/backlog work` session reads this file first and
writes it last. Work rows in order: the first `todo` row is next.

2026-12-07: B40-B48 added by /research, see docs/research/log.md.

Already done before this ledger, so not listed: the live-drive checkpoint (drive-history-1), Clear all
clearing the cloud (detail-settings-4), the offline push retry (sync-4), the quota guards, the DST
days-to-goal fix, the legacy v1 removal and 12-month blob expiry (9836c3f, which also makes sync-9 and
the legacy clean-ups B-8 moot), the share double-tap, share bar cap and replay end (detail-settings-6/7/8),
the toast queue (state-persist-9, quick-parent-milestones-4) and the history search focus (drive-history-7).

Decided 2026-12-04 (Nick: "Go as listed"): no strikes or moves. L items are split into M steps when a
batch reaches them, following the plans below. B5, B6 and B11 follow `docs/research.md` section 5.1 as
their design.

Decided 2026-12-04 (Nick: "Complete all items in the backlog without stopping. Take any recommended
decisions, then commit, push, and deploy."): B16, B19 and B30 take their recommendations and are todo.
Work every row to the end; pushing to `master` deploys, which Nick has approved for every batch.

Size: S under an hour, M a session, L several sessions. Value: 3 high, 1 low.

| Id | Item | Source | Size | Value | Status |
|---|---|---|---|---|---|
| B1 | Weekly streak with one freeze per four weeks (`getWeekStreak`), shown on home; keep the daily streak for its milestone | R5, research 5.1 | S | 3 | done 2026-12-04 |
| B2 | Home pace and projected finish ("At 3.2 h a week you finish around 14 Mar"; on track vs need X h/wk against `goalDate`) in place of the tiles that repeat the ring's "left" numbers | R4, research 4, review 6/27/36/45/48 | S | 3 | done 2026-12-04 |
| B3 | Before-first-drive home panel: Start, Quick add, Add past drives, plus the state goal in one sentence with the handbook link; hide zero tiles | research 4 | S | 3 | done 2026-12-04 |
| B4 | Backup-health line on home: "Synced 2 h ago" or "Last export 23 days ago" (device-only `lastExportAt`) | R10, research 4 | S | 3 | done 2026-12-04 |
| B5 | Supervisor list: `settings.supervisors`, `session.supervisorId`, picker in manual, quick add and drive idle; synced in the sealed blob with a merge rule, never in `parentSummary` | R2, research 5.1 | M | 3 | done 2026-12-04 |
| B6 | Per-state rules in `STATE_REQS`: `nightOffsetMin` (OH 30), `badWeather` (PA 5), `checkpoints` (MI), `categories` (TX), each with a source line in `docs/state-requirements.md` | R3, research 5.1 | M | 3 | done 2026-12-04 |
| B7 | State-form print logs: a `FORMS` map used by `printLog`, Ohio BMV 5791 first, then CA, VA, TX, MN, IN, FL | R1, research 5.1 | L | 3 | done 2026-12-04 (VA split out as B38) |
| B40 | Say "no account, no login, no ads; your hours stay on this phone; export any time" on the first-run panel (`firstRunHTML`), onboarding, home and Settings, beside an export button; lead with "no login" | R18 | S | 3 | done 2026-12-07 |
| B41 | More state-form prints in `FORMS`, built only from opened official forms: CO DR 2324 first, then NV DLD-130 (NV accepts only it or RoadReady), then NC DL-4A, VT VN-210, ME MVE-21, ID, NE, then WI HS-303 and MI, then one-page certifications (NY MV-262, NJ BA-CSD, KY, PA DL-180C). L: split one state or a small group per batch. VA stays B38. Step 1 (CO) and step 2 (NV) done 2026-12-07, steps 3-8 (NC, VT, ME, NE, WI, MI) and the last group (NY, NJ, KY, PA) 2026-12-08; ID has no official 50-hour log, so it keeps the generic record | R1, research 2026-12-07 | L | 3 | done 2026-12-08 |
| B38 | Virginia state-form print: needs-decision. doe.virginia.gov answers 403 to every automated fetch, so the VDOE 45-Hour Parent/Teen Driving Guide log could not be checked. Recommendation: Nick downloads the guide (doe.virginia.gov, showpublisheddocument 55134) into `docs/`, then a session adds `FORMS.VA` from it; until then VA prints the generic record | B7 | S | 2 | needs-decision |
| B8 | A second delete inside the 5 s undo window overwrites `undoSession`, so the first drive can no longer be undone; keep an undo stack (or undo the latest and say so) | state-persist-6 | S | 2 | done 2026-12-04 |
| B9 | Drive idle pre-drive checklist in the empty lower half: phone down (Driving Focus link), supervisor, keep the screen on | research 4 | S | 2 | done 2026-12-04 |
| B10 | Forgotten-start backfill ("I started 20 minutes ago") and GPS gaps drawn as gaps, not straight lines | R7 | S | 2 | done 2026-12-04 |
| B11 | Road-type and instructor tags (highway, city, rural, parking; professional lesson) in `TAG_LABELS` and the entry forms | R8 | S | 2 | done |
| B12 | Reminders without a server: an `.ics` download of weekly drive slots, plus an in-app nudge on open that backs off after a few ignored | R9 | S | 2 | done |
| B13 | Share card trim: drop the first and last stretch of the route, optional home radius | R11 | S | 2 | done |
| B14 | Completion certificate to print and share (totals only) | R14 | S | 2 | done 2026-12-04 |
| B15 | Rate-limit counter files out of the shared temp dir into a private folder under `rtr-sync-data/` (already `.htaccess`-denied), opened without following symlinks | server-tmp-ratelimit-files | S | 2 | done 2026-12-04 |
| B16 | Pin `actions/checkout` in `deploy.yml` to a full commit SHA (keep the tag in a comment) and keep `.github/known_hosts`. Decided: pin now; SSH key auth waits until Nick adds a key secret, so leave `sshpass` as it is and say so in the done note | platform-deploy-pin | S | 2 | done 2026-12-04 |
| B42 | Wake lock bug: the screen lock is requested once in `launchDriveRuntime` and never again, and the browser drops it when the page hides, so after an app switch the screen can sleep for the rest of the drive. Re-request it in the `visibilitychange` handler when visible with `activeSession` set; test with a fake `navigator.wakeLock` | R34 | S | 2 | done 2026-12-07 |
| B43 | "Moving from RoadReady?" help: open the Log tab, Export Driving Report, copy day, night and total into Settings → Hours logged before ReadyToRoll, keep the PDF. Text only; the importer stays B39 | R6 | S | 2 | done 2026-12-07 |
| B44 | Show how each drive was recorded (live GPS, backfilled, manual, quick add) in the detail and on the prints, and the manual-hours share on the certificate. `manual`/`quick` are stored but never read; keep `backfillMin` instead of deleting it in `stopDrive` | R19 | S | 2 | done 2026-12-07 |
| B45 | Night split you can trust: a golden-fixture test that loads every old session shape and pins day and night minutes, so no update drops or flips them; show the night rule (sunset, state offset, state centre for manual drives) in the detail and the generic print | R20 | S | 2 | done 2026-12-08 |
| B46 | A "What's new" list in Help from `APP_VERSION`, naming what users asked for, and a feedback line. The contact address is Nick's call: until he names one, ship What's new only and say so in the done note | R21 | S | 2 | done 2026-12-08 |
| B47 | Storage safety: call `navigator.storage.persist()`; in a browser tab (not installed) the backup line says data can be cleared; a short iOS Add-to-Home-Screen guide | R22 | S | 2 | done 2026-12-08 |
| B17 | Bounded map-tile cache in the service worker (opaque `no-cors` tiles, a count or size cap with eviction), cache name bump | io-manual-sw-11 | M | 2 | done 2026-12-04 |
| B18 | Import from RoadReady (CSV, then PDF if feasible) plus a "starting hours" field for hours logged elsewhere; needs a sample RoadReady export | R6 | M | 2 | done 2026-12-04 (starting hours; import split out as B39) |
| B39 | RoadReady import: needs-decision. No RoadReady export format could be confirmed (public sources only describe a printable or emailed log, no columns or CSV). Recommendation: Nick exports a RoadReady log (CSV, PDF or the email) into `docs/`, then a session writes the parser from it; until then users type their RoadReady totals into Settings → Hours logged before ReadyToRoll (B18) | B18 | M | 2 | needs-decision |
| B19 | Route size: routes are not rounded or thinned, so long histories grow toward the 2.9 MB sync cap. Decided: for new drives only, at stop, round points to 5 decimals and drop points under 5 m from the last kept one (always keep first and last); saved drives stay untouched | W2, sync-1 | M | 2 | done 2026-12-04 |
| B48 | Warn, never block, when a new, imported or synced drive overlaps a saved one by more than half (two phones logging the same drive); the `prevEnd` scan in `backfillStart` can be reused | R24 | M | 2 | done 2026-12-08 |
| B49 | Do not end a drive on silence. `checkStopDetection` auto-stops after 10 minutes with no movement, and a lost GPS signal (tunnel, dead zone, a phone that pauses the page) looks the same as a parked car: the drive ends at the last fix and the rest of a real drive is not logged. Tell "no fixes at all" from "fixes that do not move" (keep recording and ask, or resume at the next fix with the gap counted), then test both | test session 2026-12-23 | M | 3 | done 2026-12-23: see Done |
| B50 | Service worker: the page is network-first with no timeout, so on a weak connection (one bar, a captive portal) the cached copy is used only after the fetch fails, which can take a minute; the app looks hung when it could open at once. Race the fetch against a few seconds, fall back to the cached page, and let the fetch finish and refresh the cache. Needs a test with a fetch that never answers | test session 2026-12-23 | S | 2 | done 2026-12-23: see Done |
| B51 | Imports and sync accept any positive `duration` (a 1e9-minute drive adds millions of hours); manual and quick add refuse over 24 hours. Decide: drop, clamp to 24 h, or ask, in `cleanImportedSession`, and apply the same rule to the live drive stop. Dropping loses hours silently, so the recommendation is to keep the drive and mark it for the user to fix | test session 2026-12-23 | S | 2 | done 2026-12-23: see Done |
| B20 | Write keys separate from blob ids: put and delete need a key derived from the code, the parent id stops being a write capability, and the parent token leaves the query string | server-id-is-write-capability, crypto-4 | L | 2 | done |
| B21 | Move the 104 inline `on*=` handlers to listeners so the CSP can drop `'unsafe-inline'` for scripts | phase 6 CSP | L | 2 | done 2026-12-04 |
| B22 | Quick-add Day/Night chip shows the sun now, not over the backdated interval; recompute the preselection when the duration chip changes | quick-parent-milestones-5 | S | 1 | done 2026-12-04: `qaAutoDN` preselects from `applyNightSplit` over now minus the duration, rerun on each duration chip and custom input (`data-input="qaAutoDN"`) until Day or Night is tapped (`qaDNTouched`). Test in `tests/entry.spec.js`. |
| B23 | Parent view prints "0.0 total left" when under 0.05 h remains | quick-parent-milestones-9 | S | 1 | done 2026-12-04: new helper `fmtLeft(h,unit,minUnit)` (one decimal, whole minutes under 0.05 h) used by the parent view, home, goal card and pace card. Test in `tests/milestones.spec.js`. |
| B24 | Parent view shows no inclement-hours line, though the badge needs it | W3 leftover | S | 1 | done 2026-12-04: `.parent-inclement` line and "inclement left" where `reqs.inclement>0` (PA, SD); no `parentSummary` change (weather codes were already sent). Note for later: the older milestones test that opens CA then AR in one page never leaves the CA view (hash-only goto), so its AR check is vacuous; use one test per parent view. |
| B25 | Parent view works out Early Bird, streaks and weekly buckets in the parent's time zone; send each drive's local date and hour in `parentSummary` (no zone name, no location), allow-list test updated | quick-parent-milestones-3 | S | 1 | done 2026-12-05: `parentSummary` sends `localDate` (YYYY-MM-DD) and `localHour` (left out for a no-clock-time drive) per drive, no zone or place; `driveDay`/`driveHour`/`driveWeek` (after `localDateStr`) feed `computeTotals`, `getStreak`, `getWeekStreak`, falling back to the device clock for own drives. Parent recent drives show the driver's date. Test: LA teen, Tokyo parent (milestones.spec); allow-list in sync.spec. The parent's "today" for the streak is still the parent's clock (streaks may start yesterday, so a zone gap rarely matters) |
| B26 | Placeholder when the map fails to load (detail and drive), and the desktop detail chart grid | review 4/5/39 | S | 1 | done 2026-12-05: `leafletReady`/`mapFallbackHTML` (before `initDetailMap`): with no Leaflet, or `L.map` throwing, the detail map shows "Map unavailable" and hides replay; the drive map adds a `.map-fallback` child (keeps `#compass-el`) and keeps recording, then draws once Leaflet is back. At 700px+ `.detail-grid` has 4 columns, `#detail-map` 260px, and speed/elevation sit side by side in `.detail-charts`. Tile failures (Leaflet loaded, tiles 404) still show a grey map |
| B27 | Nav labels are 9-10 px; raise to a readable size without breaking the 60 px nav | review 7 | S | 1 | done 2026-12-05 (a8555ac, merge c4f3b5e): `.nav-btn` labels sentence case at `clamp(.66rem,3.1vw,.75rem)`, 2px side padding, `nowrap` and `min-width:0`. Test in `tests/home-drive.spec.js`: at 320 and 375px, medium and large font, no label overflows, buttons are equal, `#nav` at most 60px |
| B28 | Copy and layout polish: "In Progress" vs "Practicing", orphan swatches and cars in the wrapping grids, Data/Danger sections without a card, the weather icon wrapping apart from its temperature | review 44/50/51/52 | S | 1 | done 2026-12-05 (18a5d7a, merge a0593a4): skills summary says "Learning" like the buttons; `.theme-swatches`, `.car-picker` and `.rem-days` are grids of 4 columns (4+3, 4+4, 4+3), 7/8/7 in one row from 520px; Settings Data and Danger Zone sit in `#data-card` and `#danger-card`; `.nowrap` keeps the weather icon with its temperature (history row, live panel, detail). Test in `tests/settings.spec.js`. Phone screenshot audit, 7 themes: no issues |
| B29 | Late-night count (minutes after 11 pm) and an optional curfew warning | R13 | S | 1 | done 2026-12-05: `lateNightMinutes(s)` (local 23:00-04:00, minute midpoints with `getHours`, DST-safe) shows as `#d-late` in the detail grid and `#late-night-stat` on the dashboard; not in `parentSummary`. Device-only `settings.curfew` (in `DEVICE_ONLY_SETTINGS`, `#curfew-time` in the reminders card, `setCurfew`); `checkCurfew` runs on the drive tick, toasts once per stage (30, 15, past) per drive id, `#curfew-line` within 60 min. Tests: `tests/late-night.spec.js` |
| B30 | `frame-ancestors` and `rtr-sync-data/` in the webroot. Decided: leave the data folder (already denied); never write or upload a docroot `.htaccess` | server-storage-in-webroot, phase 6 CSP | S | 1 | done 2026-12-05: `FRAMED` at the top of the script; framed, `html.rtr-framed` hides the markup, `#frame-guard` links to the app in its own tab, the init IIFE and service worker registration are skipped. README → Deployment → "Manual hosting step: frame-ancestors" holds the header for Nick to add by hand (scoped `FilesMatch`). Tests: `tests/frame-guard.spec.js` |
| B31 | Focus-restore helper for setters that re-render (theme, car, font size, filter), which also covers `renderSettings()` dropping unblurred typing | review 62, detail-settings-5 | M | 1 | done 2026-12-05: `keepUiState(scopeSel, render, {typed})` after `esc` (with `focusSelector`, `fieldDefault`): refocuses by id or `data-*`, restores the caret, and with `typed` puts back unsaved typing where the stored value did not change. It blurs a focused field first: Chrome fires `change` when the focused field is removed, so the save used to run in the middle of the innerHTML swap and the new field showed the old value. `renderSettings` now wraps `renderSettingsView`; `setFilter` and the history sort use it. Tests: `tests/focus-restore.spec.js` |
| B32 | Theme art: retro header colours, neon glow, thicker swatch ring, Dark swatch visible on midnight, car slider thumb | review 15/21/24/25/30 | M | 1 | done 2026-12-05: CSS only, after the midnight theme line ("Theme art (B32)"): retro header gradient #fef3c7→#fde68a with #9a3412 title (≥4.5:1), neon glow on the header title, ring (`drop-shadow`), big buttons and a stronger neon `--shadow`; every swatch gets a grey hairline (Dark now shows on midnight) and the active one a 5px ring set off by a 2px card gap; slider thumbs have a #0f172a ring and white halo. Phone shots of retro, neon and midnight audit clean. Tests: `tests/theme-art.spec.js` |
| B33 | Re-judge the 38 risky phase 5 clean-ups after the v1 removal (several are now moot, for example B-8 and B-15 `parentToken`), apply the safe ones with tests | phase 5 risky | M | 1 | done 2026-12-06 (96d5393, merge b1c3d91): re-judged list under the risky table in docs/overhaul-findings.md. Applied A-9, B-14 (dot colour test), D-10 (share font test); confirmed fixed B-1/H-11, B-8, B-9, B-13, B-15, E-11, E-13, F-6, F-13, F-14, G-14; stale mutants sync-lifecycle-8/-12 removed; the rest left with reasons |
| B34 | Post-drive reflection, a parent-teen agreement and lesson plans (encrypted blob only) | R15 | M | 1 | done 2026-12-06 (bf1ae92, merge d433d6a): see Done |
| B35 | Opt-in smoothness coaching on the device (hard braking from GPS speed), never sent, never in the parent view | R16 | M | 1 | done 2026-12-06 (e685508, merge 69e37cb): see Done |
| B36 | Several teen profiles on one device, separate keys per profile | R12 | L | 1 | done 2026-12-06 |
| B37 | Parent approval of each drive through the parent link (needs a write path from the read-only parent view) | R17 | L | 1 | done 2026-12-06 (c550812, merge 1c82e6c): see Done |

## Done

**B1 (2026-12-04, eb98d80).** `getWeekStreak(list,now)` returns `{weeks,frozen,thisWeek}`: Sunday weeks, the
current week stays open, a missed week is forgiven when the week before had a drive and the last freeze is 4+ weeks back.
Home shows `#week-streak` from 2 weeks; the daily `getStreak` stays for streak7 and the dashboard. Landed without a
merge commit (a `git pull --rebase` after the merge flattened it; not force-pushed). Later rows: pull before merging.

**B2 (2026-12-04, 42f8c2c).** `homePace` + `paceCardHTML` (`#pace-card`) replace the countdown tiles on home: pace is
the last 28 days / 4, finish date, and on track vs need X h a week against `goalDate`. `goalDate` doubles as the test
date (no new setting); the dashboard `goalCard` is unchanged. Tests in `tests/entry.spec.js`.

**B3 (2026-12-04, fc18201).** With no drives and none in progress, home shows only `#first-run` (`firstRunHTML`):
the goal in a sentence (`goalSentence`), Start / Quick add / Add past drives, the handbook link, car line and tip.
B6 (`nightOffsetMin`) should update the "Night hours start at sunset" wording in `goalSentence`. Tests in `tests/home-drive.spec.js`.

**B4 (2026-12-04, c007c3b, merge 24ac3f9).** `backupLineHTML` (`#backup-line`, home only, not the first-run panel) says
"Synced 2 h ago" / "Changes waiting to sync" when sync is on, else "Last export 23 days ago" or "Not backed up yet"; stale
(amber, "Back up now", opens Settings) after 14 days. New device-only `syncedAt` and `lastExportAt` (JSON export only). B9/B12 can reuse `fmtAgo`.

**B5 (2026-12-04, 7d7ba02, merge 5dd34d1).** `settings.supervisors` `[{id,name,license,updatedAt,removed?}]`: Settings card
(`#sup-card`), manual select (`#m-sup-pick`, an unknown typed name joins the list), quick-add and drive-idle chips (`#drive-sup`);
drives keep `supervisorId` plus copied strings. Synced in the sealed blob (`mergeSupervisors`, newer `updatedAt` wins, removals stay
as tombstones) and merged on import; `parentSummary` untouched. For B9: the idle pick saves device-only `settings.lastSupervisorId`, which `startDrive` copies.

**B6 (2026-12-04, e1a84d9, merge 1b9fe66).** Bad weather stays the existing `inclement` (no `badWeather`). OH `nightOffsetMin:30`: `nightMinutes`
takes an offset, `applyNightSplit` stores `s.nightOffsetMin` on sun splits, and `resplitForState` re-splits sun drives at
load, on a state change, after a sync merge and after import (never manual ones, never bumping `updatedAt`). MI `checkpoints`
show in `stateRulesHTML` (`#checkpoint-card`) and `#home-checkpoint`. TX `categories` tags (`observation`, `instruction`;
chips added by `setCategoryChips` only when the state has them) count in `computeTotals().categoryHours` and not in
total/night/inclement, for every state (global `CATEGORY_TAGS`), so the parent view matches without new summary fields;
`parentSummary` reqs are now pinned to total/night/inclement/note/stateName. Tests in `tests/totals.spec.js` and `tests/state-rules.spec.js`. MI numbers checked from search text only (michigan.gov answered 403); TX's 24 h classroom part is not logged.

**B7 (2026-12-04; step 1 88805f8, merge dd9a097; step 2 6d0cadc, merge 62f4619; step 3 0c42e1a, merge 828b4de).** `printLog('form')` uses
`FORMS[settings.state]` (OH BMV 5791, CA DMV log, TX DES150N, MN DVS log, IN SF 54706, FL HSMV 71143), else the unchanged generic record
(`genericLogHTML`); Settings shows `#print-form-btn` only where a form exists. Forms leave out category drives, paraphrase the form text, and
say they are not the official form; sources in `docs/state-requirements.md`. Tests in `tests/forms.spec.js`. VA not built: see B38.

**Batch 2026-12-04 (B4-B6).** 306 tests pass on master (a worker crash in `sync-server.spec.js` once under load; rerun alone, 22/22).
Deploy runs for the B4, B5 and B6 merges all went green (`gh run list`, run 47329921912 last).

**Batch 2026-12-04 (B7, three steps).** 317 tests pass on master (one worker crash in `sync-server.spec.js` on the first run; the rerun passed 317/317).
Deploy runs for the three B7 merges all went green (`gh run list`, run 47334343828 last).

**B8 (2026-12-04; commit a74c362, merge 44afa94).** `undoStack` replaces `undoSession`: every drive deleted while the undo toast is open
stays on the stack, each delete restarts the 5 s timer, and one Undo restores them all ("2 sessions restored"). Toasts queue behind it
as before. Tests in `tests/history.spec.js`.

**B9 (2026-12-04; commit c596042, merge 4c4f6b9).** `preDriveHTML()` puts `#pre-check` under the idle drive buttons: phone down (links to
Apple 108384 Driving Focus and Google 9069335 Do Not Disturb), supervisor (follows the idle chip pick) and screen on (locked ticked when
`navigator.wakeLock` exists). `preChecks` is in memory only and resets at `startDrive`. Tests in `tests/home-drive.spec.js`.

**B10 (2026-12-04; commit 6cdfacc, merge 5a3b9c3).** Live panel `#backfill` ("Forgot to tap Start?", 5-30 min chips, `backfillStart`) moves the
start back from `tappedAt`, clamped to the newest saved drive's end; `tappedAt`/`backfillMin` are dropped at stop. `routeSegments` (`GAP_METERS`
500) splits the route at jumps; drive map (`driveSegs`) and detail map draw segments, distance still counts the jump. Tests in `tests/drive-lifecycle.spec.js`.
**Batch 2026-12-04 (B8-B10).** 324 tests pass on master. Deploy runs for the B8 and B9 merges went green (`gh run list`, run 47336203383);
the B10 run 47337370569 was still in progress when the ledger was written.

**B11 (2026-12-04; commit 2b7eebf, merge dc2cea5).** Road-type tags already existed; added `lesson` ("🎓 Pro lesson", a plain tag that counts
normally) to `TAG_LABELS` and both entry forms, and a tag editor on saved drives (`detailTagChipsHTML`, `#detail-tags`; Save says "Drive saved").
Category tags stay ticked, unknown tags show as text and are kept. Tests in `tests/tags.spec.js`.

**B12 (2026-12-04; commit ca2e777, merge b89f7e7).** Settings card `#reminder-card`: weekday chips and a time, `downloadReminders` saves
`ReadyToRoll-drives.ics` (`reminderICS`: one weekly RRULE event, floating local time, 45 min, alarm 15 min before). `homeNudgeHTML` shows
`#home-nudge` at 3, 6 and 12 days since the last drive, then not until a new drive; "Not today" hides it for the day. `reminderDays`,
`reminderTime`, `nudge` are device-only. Tests in `tests/reminders.spec.js`.

**B13 (2026-12-04; commit e4bf762, merge ac51c84).** No code change needed: the share card (`shareSession`) draws no route and no place,
supervisor or notes, so there is nothing to trim (research section 5 row 11 assumed it drew the route). A test in `tests/detail.spec.js` pins
that (drawn text, and a long route adds no paths); a comment asks for a start/end trim and home radius if a route is ever drawn.
**Batch 2026-12-04 (B11-B13).** 334 tests pass on master. Deploy runs for the B11 and B12 merges went green (`gh run list`, 47338599920 and
47339744178); the B13 run 47340140402 was queued when the ledger was written.
**B14 (2026-12-04; commit 4db86f0, merge 00a417c).** `certStats`/`certificateHTML` build a landscape certificate (totals only: hours, night,
bad weather, drives, miles, skills, the met-on date) shown only once `progressLeft().allMet`; `#cert-card` on home and the dashboard, Settings
`#print-cert-btn`, `printLog('certificate')`. `shareOrSave` (share sheet, then download) now also backs `shareSession`. Tests in `tests/certificate.spec.js`.

**B15 (2026-12-04; commit c825512, merge 19f1ddc).** `rateLimit()` keeps counters in `rtr-sync-data/rl/` (0700, under the denied folder) instead
of `sys_get_temp_dir()`; a planted symlink is removed (its target untouched) and the opened file must match `lstat`; it still fails open if no file
opens. The symlink test skips on Windows without symlink rights; old `/tmp/rtr_rl_*` files on the host are harmless. Also fixed a B12 test flake (DTSTAMP seconds).

**B16 (2026-12-04; commit 64b9154, merge 14db3ff).** `deploy.yml` pins `actions/checkout@fbc6f39…` (# v5.1.0); `.github/known_hosts` kept.
`sshpass` and every deploy secret are unchanged: SSH key auth waits until Nick adds a key secret. `tests/workflow.spec.js` fails on any
unpinned `uses:` or a dropped host-key check.
**Batch 2026-12-04 (B14-B16).** 344 tests pass on master (1 skipped: the symlink case). Deploy runs for the B14 and B15 merges went green
(`gh run list`, 47341025351 and 47342838927); the B16 run 47343469917 was in progress when the ledger was written.
**B17 (2026-12-04; commits 015dd60, cc6012a, merge abf26ec).** Map tiles get their own cache `rtr-tiles-v1`, capped at `TILE_MAX` 300 with FIFO
eviction; the main cache is now `rtr-v7` and activate keeps both. Leaflet loads tiles with `crossOrigin:true`, so only readable 200s are cached:
opaque tiles are served but never stored (Chrome counts each as ~7 MB of quota). Tests in `tests/service-worker.spec.js`.

**B18 (2026-12-04; commit ad61678, merge dc66153).** Settings `#prior-card` takes hours (and night hours) logged before ReadyToRoll, stored as
`settings.priorTotal`/`priorNight` (per device, `cleanPrior`: capped 999, night ≤ total). They count toward the goal, milestones, the certificate and the
parent view (`parentSummary.prior`, two numbers only), not drive counts, averages or pace; the printed record says so. RoadReady import is B39.

**B19 (2026-12-04; commit 09f51c3, merge 42696cf).** `thinRoute` rounds new drives at stop to 5 decimals (altitude and mph to 1) and drops fixes
under `THIN_METERS` 5 m from the last kept one, first and last kept; distance is measured on the raw fixes first. Saved drives are never
re-thinned (load, edit and sync leave them as they are). Tests in `tests/route-thin.spec.js`.
**Batch 2026-12-04 (B17-B19).** 361 tests on master: 360 passed, 1 skipped (the symlink case). The push of all three merges deployed as run
47346035632 (in progress when the ledger was written; `gh run list`).

**B20 (2026-12-04; step 1 a664a95/merge 0d204af, step 2 59e7030/merge 25730fe, step 3 3bfd1ec/merge 6a74660).** `rtr-sync.php` requires `X-Write-Key`
(HMAC of the blob id under an HKDF write secret from the sync code, never the code or keys) on put and delete; its SHA-256 sits in `{id}.key`.
Keyless legacy blobs take one more keyless put and are keyed on the next keyed one (README deploy note). Parent links are `#p=token&k=key`; a link-only
parent gets 403. Done directly, not by workers, so the auth code was read line by line; server and client ship in one push. B37 builds on it.
**Batch 2026-12-04 (B20, three steps).** 372 tests on master: 371 passed, 1 skipped (the symlink case).
**B21 (2026-12-04; step 1 28e145b/merge bce534b, step 2 4a1572c/merge c7fa234, step 3 1d3f0ba/merge d12b299).** No inline `on*=` handlers remain: markup carries
`data-click`/`data-change`/`data-input`/`data-toggle` looked up in the `ACTIONS` allow-list. `script-src` drops `'unsafe-inline'` for a `'sha256-…'` hash of the inline
script, kept by `node tools/csp-hash.js` (deploy runs `--check`; `tests/mutate.js` rehashes mutants). The version now lives in `<meta name="rtr-version">` so the
deploy stamp leaves the hash alone; the print window has no script (it inherits the CSP), the opener calls `print()`. `style-src` keeps `'unsafe-inline'`.
**Batch 2026-12-04 (B21, three steps).** 384 tests: 382 passed, 1 skipped (symlink), 1 flaky. `tests/sync-import.spec.js` fails about one run in 70
(different two-device tests each time) on master before B21 as well; not caused by B21, worth a look. Screenshot audit (phone, 7 themes, 14 screens): no CSP errors.
**Batch 2026-12-05 (B27-B28).** 394 tests: 393 passed, 1 skipped (symlink). B29 left todo at the context limit; its row holds the plan.

**B33 (2026-12-06, 96d5393/merge b1c3d91).** Re-judged the 38 risky phase 5 clean-ups; outcomes listed under the risky
table in `docs/overhaul-findings.md`. Applied A-9, B-14, D-10 (tests pin the dot colours and share-card fonts). Left for Nick:
C-9, the parent view shows "/ 0 night hrs" in states with no night requirement (visible copy).

**B34 (2026-12-06, bf1ae92/merge d433d6a).** `session.reflect` (`cleanReflect`, `#reflect-card` on home, detail modal edit;
`settings.reflectSkip` device-only); `settings.agreement` (`AGREEMENT_RULES`, `cleanAgreement`/`mergeAgreement`, sealed blob
beside `supervisors`, `#agreement-card`; any edit clears `signedAt`); `LESSONS` (8 steps, all 26 skills) in `#lessons-card`.
`parentSummary` unchanged. Tests in `tests/reflect-agreement.spec.js`; 422 passed, 1 skipped.

**B35 (2026-12-06, e685508/merge 69e37cb).** `settings.coaching` (device-only, `#coach-card`); `coachFix` in `onPosition`
before the 5 m filter, one event per run of hard fixes; live counts on `activeSession.coach`, saved to device-only `rtr_coaching`
by `stopDrive`; `#coach-note` on home, `#d-coach` in detail; Undo restores, `pruneCoaching` and Clear all remove. 433 passed, 1 skipped.
**B36 (2026-12-06, 48e8edf/merge 21f2012).** All three steps in one change. `rtr_profiles` `{active,list}` (device-only); profile `main` keeps the
old keys, others store `key~id`, always through `sk()`; `#profiles-card` in Settings (add, switch, remove with a warning naming the sync code),
`#profile-chip` in the header with 2+ drivers; switching flushes a pending push and reloads. Each profile's own `rtr_settings` gives it its own
sync code, write key and parent link; `connectSyncCode` refuses another profile's code. Tests in `tests/profiles.spec.js`. 446 passed, 1 skipped.
Playwright 1.65 wants chromium-headless-shell 1254; `F:\tools\ms-playwright` had only 1255, so `npx playwright install chromium` was run.
**B37 (2026-12-06, c550812/merge 1c82e6c).** Steps 2 and 3 as designed, no server change. Parent view: `#parent-drives` with Approve per recent
drive, Re-approve after an edit, Approve all (confirm); each approve reads the blob again, merges and puts with the link-derived write key. Teen:
`syncApprovalsNow` after a good pull copies approvals to `s.approval` and puts back what the blob lacks (seeds a new link); history and `#d-approval`
badges; revoke and Clear all delete the old approvals blob; `mergeSyncData` keeps the newest approval per drive; import cleans `approval`.
Known limit (as designed): the teen holds `k` too, so an approval attests the link holder. A revoked link's holder can re-create its old approvals
blob (nobody reads it; it expires with the TTL). Tests in `tests/approvals.spec.js`. 452 passed, 1 skipped; the known `sync-import` two-device flake
(and two other load-only timeouts) showed once each across three full runs and passed on repeat.

**B40 (2026-12-07, cb00b22/merge 2d453bb).** `promiseHTML`: "No login, no account, no ads." then "Your hours stay on this phone" (with sync on: "on your devices;
sync is end-to-end encrypted") and "Export any time"; `#fr-promise` on the first-run panel, `#home-promise` under the backup line with an Export button
(exportJSON now refreshes the backup line), `#settings-promise` in the Data card, `#ob-promise` on onboarding step 1. No landing page (Nick's open question). Tests in `tests/promise.spec.js`.
**B41 step 1 (2026-12-07, 1061df9/merge 777d09e).** `FORMS.CO` DR 2324 (rev. 02/11/22, opened from the official PDF text): `coSheetsHTML` prints sheets of 13 drives with
page totals; grand totals, the certification and the one signature on the last sheet; prior hours are named, not added. Source line in `docs/state-requirements.md`.
Next step: NV DLD-130 (PDF still unopened; dmv.nv.gov answered 403 before). `tests/forms.spec.js` 'a state without a form' uses NV: change it when NV lands.
**B42 (2026-12-07, 15f6192/merge 621979d).** `requestWakeLock` before `launchDriveRuntime`: one request at a time, asked again by the visibilitychange handler while a drive is live,
skipped while hidden, a sentinel's release event clears `wakeLock`, a grant after stop is let go. Tests in `tests/wake-lock.spec.js` (fake `navigator.wakeLock` and `document.hidden`).
**Batch 2026-12-07 (B40, B41 step 1, B42).** 461 tests: 460 passed, 1 skipped (4 workers). At 8 workers the machine was loaded and page.goto timeouts hit 2-7 tests a run; all passed on rerun.
**B41 step 2 (2026-12-07, c191e81/merge aa1a640).** `FORMS.NV` DLD-130 (rev. 1/2023, opened from the official PDF text): `nvLines` puts each drive in Column A (day)
or B (night) with date, begin and end in AM/PM and minutes, a drive with both parts on both sides split where darkness began or ended (sun at the start decides the order);
`nvSheetsHTML` prints 20-line sheets with column subtotals, the last carrying earlier sheets, total minutes and hours. Worksheet warning (blue/black ink by hand). Next: NC DL-4A.
**B43 (2026-12-07, b1c0e1e/merge 6ff5df8).** `#prior-roadready` line in the Settings starting-hours card and a Help section `#help-roadready`: RoadReady Log tab, Export Driving
Report, type total and night hours, keep the PDF; a paper log the same way or drive by drive. Settings text uses `<strong>`: `sanitize.spec.js` fails on any `<b>` there.
**B44 (2026-12-07, 72ed124/merge dd83f8e).** `recordedHow` labels each drive (Live GPS, start moved back N min, live timer, entered by hand, quick add, times edited) in
`#d-recorded` and a Recorded column of the generic print (state forms keep their official columns); `certStats.handHours` adds an "Entered by hand" row to the certificate.
`stopDrive` keeps `backfillMin` > 0; a live drive whose times move in the edit form gets `timesEdited`; import keeps only true flags and backfill 1-30. Tests in `tests/recorded.spec.js`.
**Batch 2026-12-07 (B41 step 2, B43, B44).** 469 tests: 468 passed, 1 skipped (8 workers; one test fixed between runs, see each row).
**B41 step 3 (2026-12-08, 5b01e91/merge 1316869).** `FORMS.NC` DL-4A (rev. 09/2011, opened from the official PDF: 19 rows on page 1, 35 on page 2, totals at the end): the requirements box,
customer name and DL number, the G.S. 20-11(d) certification and signature, the falsified-log notice; one log of date, time of day, time of night, amount, supervisor name and DL (number
and state); weeks (Sunday to Saturday) over 10 hours flagged with the counted total (`#nc-week`). URL `ncdot.gov/dmv/downloads/Documents/DL-4A.pdf` downloads with curl. Next: VT VN-210.
**B45 (2026-12-08, 6d8a687/merge 5035c34).** `tests/fixtures/night-golden.json` holds 13 stored shapes (legacy isNight, split without nightSrc, sun with and without the OH offset, GPS
route, manual, over-long, string, negative, no duration); `tests/night-golden.spec.js` pins night/day minutes in CA and OH, across reload, export/import and the `dl_` migration.
`nightRule(s,short)` says how night was counted in `#d-night-rule` and a Night rule column of the generic print (index 8; Recorded moved to 9, Notes to 10).
**B46 (2026-12-08, 27846c6/merge 75e17a3).** `WHATS_NEW` (date, what was asked, what changed) rendered by `whatsNewHTML` into `#help-whats-new` at the top of Help with the version.
Add a line per noticeable release. No feedback or contact line: the address is Nick's call (research.md open question 4); add it to the What's new card when he names one.
**Batch 2026-12-08 (B41 step 3, B45, B46).** 478 tests: 476 passed, 1 skipped, 1 timing flake (`sync-import` overlapping pulls, passed 3 of 3 on repeat).
**B41 step 4 (2026-12-08, 962d501/merge 92e2811).** `FORMS.VT` VN-210 (rev. 07/2019, opened from the official PDF at dmv.vermont.gov/sites/dmv/files/documents/VN-210-Driving_Practice_Log_Sheet.pdf;
rows counted from its drawing: Column 1 has 25 lines, Column 2 24, Column 3 6): `vtTable` per column, then additional sheets of 25; skills practiced from the notes (`missingNotesNote`), environment from
road and weather tags plus day or night (`vtEnv`), the parent's offense question and 40/10 certification under 23 VSA §202/§203. The form defines night as 30 min after sunset, so VT got `nightOffsetMin:30`. Next: ME MVE-21.
**B47 (2026-12-08, 46b20ed/merge 7ca410b).** `requestPersistentStorage` once at init (`persisted()` first, `storagePersisted` holds the answer); `isInstalled` (display-mode standalone, fullscreen,
minimal-ui, or `navigator.standalone`); `#install-hint` under the home backup line only in a browser tab, opening Help at `#help-install` (iPhone Safari Share > Add to Home Screen > Open as Web App,
Android, desktop; iOS Home Screen apps do not share the tab's storage, so it says to move drives by Export/Import or sync). `openHelp(section)` scrolls to a card. Tests in `tests/storage-safety.spec.js`.
**B48 (2026-12-08, cedd6cf/merge fcfdac2).** `overlapMap` flags two drives when they overlap by more than half of the shorter one (nothing stored, worked out on each render); `warnOverlaps(ids)`
toasts after quick add, a stopped drive, a manual add or edit, `mergeSyncData` (new or changed drives only, so a later pull does not repeat it) and `importData`; `.overlap-badge` on History and
home rows, `#d-overlap` in the detail with an `openDrive` button. Never blocks or deletes. `WHATS_NEW` trimmed to ten (its test allows 12). Tests in `tests/overlap.spec.js`.
**Batch 2026-12-08 (B41 step 4, B47, B48).** 490 tests: 488 passed, 1 skipped, 1 flake (`csp` backfill toggle, 4 of 4 on repeat); earlier runs had `page.goto` load timeouts that passed on rerun.
**B41 steps 5-8 (2026-12-08).** ME MVE-21 (rev. 5/22; f8fb518/merge e1db89f): `mePagesHTML`, pages of 25 and 24 lines, supervisor age left as ', age ____' (the app stores none). NE DMV 06-91/TSIE3 (rev. 1/08; 5c6073a/merge 00cbc06): the one-page 50-hour certification plus a supporting log, as FL. ID: ITD's only log is the 12-hour parent-taught training log, nothing for the 50 hours (written in docs/state-requirements.md). 
WI HS-303 (rev. 7/2021; 7efb72f/merge 53b1dad): `wiPagesHTML`, copies of 16 and 12 lines with sub-totals, `wiEnv`/`wiWeather`, mentor QI for a pro lesson. MI log (rev. 08/2019; 5cd7339/merge 5b30b57): `miTable`, pages of 29, 36, 15 then 36, the Segment 2 block dated at the drive that reached 30 h with 2 at night (`miSegment2`); the log defines night as 30 min after sunset, so MI got `nightOffsetMin:30`. Next: NY MV-262, then NJ BA-CSD, KY, PA DL-180C.
**Batch 2026-12-08 (B41 steps 5-8).** 498 tests: 498 passed, 1 skipped (8 workers). Each state merged and pushed on its own.
**B41 last group (2026-12-08), B41 done.** NY MV-262 (rev. 3/25; 399abbe/merge 0cef74a): the certificate, the driving school table of 9 blank rows (Pro lesson hours counted above it) and a supporting log from the new shared `supportLogHTML(rows,{id,night,rule,inclement})`. NJ BA-CSD (rev. 1/25; 05288e3/merge 76bdeab): the certification and suspension warning; the form has no applicant field, so the supporting log is headed with the driver's name.
KY: the official item is the two-page Practice Driving Log (rev. 03-25, drive.ky.gov), not a one-page certification; built from it (6ea4202/merge 276dc57): `kyRecordHTML`, day record of 32 lines and night record of 33, drives with both parts on both, further copies when full, signatures and the KSP examiner block. PA DL-180C (rev. 6-25; 9855e53/merge 748353e): the 65/10/5 certification, distracted-driving line, notary block and a supporting log with an inclement weather column (`weatherFlags`).
Every printable state is in docs/state-requirements.md → State forms. VA stays B38. WHATS_NEW has one line for the four.
**Batch 2026-12-08 (B41 last group).** 506 tests: 506 passed, 1 skipped (8 workers). One run had the known `sync-import` revoked-link timing flake ("busy"), 3 of 3 on repeat. Each state merged and pushed on its own.

**Test session 2026-12-23 (no B row).** 539 tests: 33 new in 7 specs (`state-requirements`, `hours-edge`, `gps-signal`, `storage-restore`, `data-roundtrip`, `service-worker-update`, `offline-start`). Two bugs fixed: `loadSessions` (stored log not a list or with junk entries stopped the app starting) and the service worker install (a missed page now fails the install, so the old offline cache is kept). B49-B51 were found then and fixed next (below). Run under 100% CPU with `--workers=4 --timeout=120000 --retries=1`: 524 passed, 10 flaky (2-minute load timeouts, passed on retry), 4 failed on retry too and passed alone, 1 skipped. V8 coverage of the inline script was already 96.0% and is 96.1% with the new specs (no function was newly reached); the gain is in assertions, not lines.

**B49-B51 (2026-12-23).** 553 tests, 14 new: 552 passed, 1 skipped. Service worker mutants: 11 of 11 valid ones caught; `service-worker-6`, `-7` and `-8` were already stale (their find text no longer matches once). No new saved or synced field.
B49: `gpsLost` tells no fixes (none for 60 s, and the car was moving within 2 minutes of the last one) from a parked car. Lost: the drive keeps recording, `#stop-notice` says since when and offers "End drive at H:MM" (`endAtLastFix`). Parked: still auto-stops at 10 minutes. Known cost: a phone that loses signal and is then forgotten records until someone stops it, up to the 24 hour cap.
B50: `answerPage` in the service worker opens the saved page after `PAGE_WAIT` (4 s) without a complete answer; the download goes on and refreshes the saved copy.
B51: imported drives and the live stop are capped at 24 hours (`MAX_DRIVE_MIN`), nothing is dropped. Any drive over 12 hours (`LONG_DRIVE_MIN`) is marked in History and its detail, worked out on display and not stored. Drives over 24 hours already on a phone are marked, not changed, and the parent view shows them uncapped so its totals match the phone's.

## Designs taken without asking (Nick's standing instruction, 2026-12-06)

**B36 Teen profiles.** Recommended and taken: no data moves. The first profile keeps the original keys, so a phone with one driver never
changes and no migration can lose data; extra profiles suffix every key with `~id`. Switching reloads the page rather than swapping state
in memory, so sync keys, timers and the live drive can never cross profiles. Sync needs no new code path: sync settings live in each
profile's `rtr_settings`, so a profile seals with keys only its own code derives. Profile names stay on the phone. Clear all clears one driver.

**B37 Parent approval (step 1, design).** Taken: no server change. Everything derives from the link's `k` (the parent key, which lives only in
the URL fragment and on the teen's devices, never on the server): approvals blob id = HMAC-SHA256(k, `readytoroll/approvals/v1/id`) as 64 hex
(the server cannot link it to the parent token); write key = HMAC(HKDF(k, `…/write`), id) as `X-Write-Key`, claimed on the first put as
today; seal key = HKDF(k, `…/seal`) AES-GCM. Blob `{v:1,approvals:{[driveId]:{h,at}}}`, at most 2000 entries, where `h` is the first 16 hex
of SHA-256 of `id|startTime|duration|isNight|nightMin` (fields already in `parentSummary`), so an edited drive shows "edited since approval".
`parentSummary` is unchanged: the parent view reads its own approvals blob. Step 2: parent view gets Approve per recent drive and Approve all
(GET 404 = empty, merge, PUT; every field checked on read). Step 3: the teen's `pullSync` reads the blob when `settings.parent` is set and copies
matches onto the drive as `s.approval={at,h}` (synced and exported, so approvals survive a revoke); a badge in history and detail;
`createParentLink` seeds the new link's blob from `s.approval`, and revoke and Clear all delete the old approvals blob. Known limit: the teen
also holds `k`, so an approval is an attestation by whoever holds the link, not a signature the teen cannot forge; a parent-held key pair
would still rest on trust-on-first-use on a device the teen controls. Neither E2E nor the allow-list changes, so no needs-decision.

**B34 Reflection, agreement, lesson plans.** (a) Reflection: an optional `reflect:{mood:1-3,well,work}` on a session
(texts capped at 280), so it rides in the sealed sync blob and exports with the drive; `cleanImportedSession` checks it;
`parentSummary` never carries it. A `#reflect-card` on home asks about the newest drive ended under 12 hours ago that has
no reflection; Skip stores its id in the device-only `settings.reflectSkip`. The detail modal shows and edits it.
(b) Agreement: `settings.agreement={rules:[ids],custom:[<=5 strings of 120],teen,adult,signedAt,updatedAt}` from an
`AGREEMENT_RULES` list in our own words (phone away, seat belts, passengers, night limits, no impairment, speed, what
happens when a rule is broken). It rides in the sealed blob beside `supervisors` (newer `updatedAt` wins), exports and
imports through `cleanImportedSettings`, and stays out of `parentSummary`. A `#agreement-card` in Settings edits it.
(c) Lesson plans: a fixed `LESSONS` list (8 steps, parking lot to highway and night), each naming `SKILLS` ids; a
`#lessons-card` in the Skills view shows each lesson's progress from `skillsData` and marks the next one. No new storage.

**B35 Smoothness coaching.** Off by default; `settings.coaching` is device-only (`DEVICE_ONLY_SETTINGS`). While on,
`onPosition` counts hard brakes and hard starts from GPS speed between fixes 1-5 s apart (change over 7 mph/s, accuracy
under 30 m, speed over 5 mph before a brake). Counts live in a new device-only key `rtr_coaching` `{[sessionId]:{brakes,starts,at}}`:
never in the session object, the sync blob, exports or `parentSummary`; removed with its drive and on Clear all. The teen
sees them in the detail modal and a calm line after the drive ("2 hard brakes - try braking earlier"), with a link to the
braking skill tips. The CLAUDE.md storage list gains `rtr_coaching`.

## How the L items split

**B7 State-form print.** (1) The `FORMS` map, the hook in `printLog` with the generic table as the fallback,
and a print test, with Ohio BMV 5791 as the first form (fields, signature and notary block). (2) California
and Virginia. (3) Texas, Minnesota (its own template only), Indiana and Florida. Each step checks the
layout against the state's public PDF and adds a source line to `docs/state-requirements.md`.

**B20 Write keys.** (1) Server: `rtr-sync.php` accepts an optional write key per blob, stored as a hash next
to the blob on first put, and requires it once set; tests in `sync-server.spec.js`. (2) Client: derive the
write key from the sync code in `deriveSyncKeys`, send it in a header, and move the parent token from
`?parent=` to the fragment or a header. (3) Migration: existing blobs get a key on their next put; deploy
note.

**B21 Inline handlers.** (1) A delegated `data-action` dispatcher and the static markup handlers (nav,
modals, onboarding). (2) Handlers in rendered views (home, history, skills, settings, detail). (3) The print
window, then drop `'unsafe-inline'` from `script-src` and prove it with the CSP console check in
`sanitize.spec.js` and the screenshot audit.

**B36 Teen profiles.** (1) Storage keyed by profile id with a migration of the current keys into a
default profile. (2) A profile switcher and per-profile settings. (3) Sync: a code per profile, so each
profile seals with its own keys.

**B37 Parent approval.** (1) Design: what the parent signs (drive id and hash) and how a read-only link
gets a narrow write path without becoming a write capability for the blob (depends on B20). (2) Server
endpoint for approvals. (3) Teen-side display and the approval badge.
