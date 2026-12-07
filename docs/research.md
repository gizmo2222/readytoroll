# ReadyToRoll research: refresh of 2026-12-07

- **Date:** 2026-12-07. The previous report is [research/previous-report.md](research/previous-report.md) (2026-11-08).
- **Workers:** 14 round-one, 6 round-two and 3 round-three Sonnet workers; 2 Opus planners; 3 Opus checkers; 1 Opus writer. Three rounds.
- **Evidence:** the brief is [research/brief.md](research/brief.md), the 23 notes files are in `docs/research/`, and the check is [research/check.md](research/check.md).
- **Pages opened:** about 710 pages and endpoints, as the notes count them. r2-screen-off-loss alone counts 120 review-feed pages, and r3-two-phone-logging fetched about 100 feed pages that it counts as 9 feeds. Workers also ran about 270 searches and one 102-query Google Autocomplete run. The checkers re-opened about 40 more pages.
- **What changed since the last report:** that report had no counted user voice and no forum voice. This one counts about 5,000 App Store reviews across 20 apps. All 17 rows of the last report were built (R1-R17 became B-items; see the end of Ranked features). Two blocked items moved:
  - Virginia's log columns are now known.
  - RoadReady's export is partly described.
- **New since the last report:**
  - RoadReady's June 2026 rebuild collapsed its ratings.
  - At least 13 new iOS log apps launched in 2026. Only GoTime has traction.
  - The state acceptance rules were mapped.

## Summary

1. RoadReady, the state-endorsed default, lost its families' trust in 2026. 85% of its reviews since June are 1-2 stars; login is the top cause (48%) and lost hours the second (29%).
2. In November, login is still about 40% of RoadReady's complaints, but lost hours fell to about 6%. Lead the pitch with "no login", not "never lose hours".
3. ReadyToRoll already has what leavers praise in rivals: no account, offline, free, no ads, export. What is missing is saying so on first run, home and Settings (R18).
4. People pay for the state form, not for logging. CO, NV and MN accept only their own sheet. More form prints remain the top build (R1): CO and VA are small, and NV needs its form opened.
5. The parent signs the form on paper in every state checked; Ohio needs a notary. E-signature and direct DMV submission are not possible anywhere.
6. Screen-off GPS loss is 1.2% of negatives, so it is not why families leave. A native wrapper is not justified.
7. The check found a real bug: the screen wake lock is never re-requested after an app switch, so the screen can sleep for the rest of a drive (R34).
8. RoadReady import: GoTime reads RoadReady's "Affidavit Report" PDF, but nobody has seen the PDF. Ship help text now; the importer waits for a sample (B39).
9. ReadyToRoll stores `manual` and `quick` on each drive but never shows them. Label each drive by how it was recorded, as a record that holds up (R19).
10. The strongest do-not-build is a drive score or grade. It is the top complaint against Steer Clear and the second against RoadReady, and the UK's Motability scheme was scrapped over it.
11. Two-parent logging is 2.3% of reviews, and the sync code already makes a second phone a full writer. Say so in the app rather than building a parent write path (R27).
12. Gaps: no Reddit or TikTok voice, no RoadReady PDF sample, no teacher voice, and no search-traffic numbers. Several state facts (OK, RI, SD, AZ, PA, ME, VT, ID, NE) rest on search snippets.

## Comparables

| Name | Kind | Price | Status (Dec 2026) | What it does best | Top complaint |
|---|---|---|---|---|---|
| RoadReady (Safe Roads Alliance) | State-endorsed log, 25 states + DC | Free, ads | v3.4.16 (2026-11-18), 3.06 from 21,018 | Endorsement on DMV pages, a printed guide at the counter, PDF affidavit | Login or logout, 320 of 666 negatives ([voice-roadready F2](research/voice-roadready.md)) |
| RoadReady Ohio | State-built (about $190K) | Free | 4.67 from 1.8K; latest 60 reviews average 2.5 | Generates the BMV affidavit | Logged out daily or Face ID, about 18 of 60 |
| GoTime | Indie, iOS + Android | Free core; Pro $3.99/mo or $19.99/yr | 393 ratings, 4.81, 26 releases in 5 months | RoadReady PDF import, 51 state pages, founders answer | Hardly any; the state form is paywalled |
| Student Driving Logger | Indie | Free with ads; remove ads $3.99 | 6,543 ratings, 4.67 | Simple, no account | Ads (61 of 191) and lost drives (18-27 of 59 negatives) |
| DriveMint | Indie | Pro $5.99 | New, few ratings | Claims forms for 43 states + DC, Spanish, saves a forgotten drive at the last moving moment | None counted |
| Clocked | Indie | PDF $4.99 | New | Flags duplicate drives across two phones | None counted |
| LaneUp | Indie | Free | 1 rating | Parent dashboard, 8 state forms | None counted; it ships a safety score |
| Teen AutoLog | Indie | 5 h free, then one-time | New (2026-11) | 16 languages in 4 weeks, "Manual" tag, sells "no scores" | None counted |
| DMV Driving Hours Log (Acrux) | Indie | $2.99/wk to $39.99 lifetime | New | Imports by email (staff type it in) | Claims "all 50 states supported" with no disclaimer |
| PermitLog | Indie | $4.99 | New | IN 54706 and FL 71143 forms | Re-keyed wrong hour rules for 8+ states |
| Teen Driving Log | Paid classic | $1.99 | Abandoned 2020; still praised | Emails the log every 10 drives | No backup when the phone died |
| State Farm Steer Clear | Insurer programme | Free with a policy | 571 reviews, mean 2.7 | Certificate for a discount | Score accuracy, 179 of 571 ([voice-course-providers F3](research/voice-course-providers.md)) |
| Aceable | Course with a parent-taught log | Course fee | Alive | Log inside the TX course | An update erased night hours (2 reviews, Oct 2026) |
| Zutobi | Test prep + parent system | $4.99/wk | 4.7 from 239K | 35 parent lessons, a conditions-coverage view | Paywall (about 40 reviews); log unreviewed |
| Roundtrip (NSW) | Sole government-accepted app, private studio | Free; Pro | 4.7 from 1,309 | Supervisor needs nothing installed; easy (160 of 265 praise) | 2019 submission failures, older data loss |
| myLearners (VIC) | Government | Free | 1.6 from 1,319 | n/a | Login or PIN, 258 of 447 negatives |
| QLD Learner Logbook | Government | Free | 2.3 from 387 | Supervisor approves by email link; an edit voids approval | Crash (35%), lost hours (18%) |
| Plates Plus (TAS) | Government, Roundtrip's studio | Free | 4.5 from 185 | Same model as Roundtrip | Jan 2024 redesign wiped hours |
| Paper state forms | Official | Free | The legal anchor everywhere | Accepted; the parent signs | Logged from memory, all marked "day", no backup |
| Dead or stale | L2P and Licence Ready (NSW, dropped 2024), DriveitHOME, LBoard, Verizon Hum (ended 2025-12-31), Motability Drive Smart (scrapped 2026-05) | | | | Lost data (DriveitHOME 5 of 6), pay lock after 14 drives (LBoard), score accuracy (Motability) |

## What users say

Counts are keyword tallies over the newest 500 reviews or fewer per app, so treat them as approximate. Where a checker recounted, both numbers are given.

| Theme | Counts | Quote |
|---|---|---|
| Login, logout, lockout | RoadReady 320/666 negatives since June ([voice-roadready F2](research/voice-roadready.md)); checker 270/667; 397/749 all-time ([r2-screen-off-loss F2](research/r2-screen-off-loss.md)); RoadReady Ohio 21/60; myLearners 258/447 ([voice-australia F2](research/voice-australia.md)) | "Greatly improved ... keeps logging me out" ([myLearners](https://itunes.apple.com/au/rss/customerreviews/page=1/id=1436550381/sortby=mostrecent/json)) |
| Lost or wrong hours | RoadReady 191/666; 256 of 547 recent negatives name lost data or account ([r2-referral-channels F3](research/r2-referral-channels.md)); QLD 26/152; SDL 27/59 (checker 18/59); DriveitHOME 5/6 ([dead F6](research/dead.md)) | "Lost everything with the update" ([Plates Plus](https://itunes.apple.com/au/rss/customerreviews/page=1/id=1570179553/sortby=mostrecent/json)) |
| Went back to paper or a spreadsheet | RoadReady 120/666; 41/500 ([voice-paid-logs F2](research/voice-paid-logs.md)); 43/245 ([parents-practice F12](research/parents-practice.md)); 17/150 ([leavers-diy F6](research/leavers-diy.md)) | "Use a spreadsheet, paper, literally anything else" ([RoadReady](https://itunes.apple.com/us/rss/customerreviews/page=1/id=699534935/sortby=mostrecent/json)) |
| Drive scores are wrong | Steer Clear 179/571 (checker 155 of 307 negatives); RoadReady 85/666 (checker 78); 102/500; leavers 35/150 | "52 sharp turns on a straight line" ([Steer Clear](https://itunes.apple.com/us/rss/customerreviews/page=1/id=1434324487/sortby=mostrecent/json)) |
| Manual entry friction | RoadReady 126/666 since June; Ohio same-day entry 6/60 ([voice-roadready F8](research/voice-roadready.md), [makers F4](research/makers.md)) | "print the log out once a week" ([RoadReady](https://itunes.apple.com/us/rss/customerreviews/page=1/id=699534935/sortby=mostrecent/json)) |
| Ads | RoadReady 53/666; SDL 61/191 (checker 50/191) ([r2-rival-teardown F3](research/r2-rival-teardown.md)) | "I was happy to pay to remove ads because the app just works" ([SDL](https://itunes.apple.com/us/rss/customerreviews/page=1/id=1535395757/sortby=mostrecent/json)) |
| The DMV did not accept the log | SDL 4/191 ([r2-referral-channels F12](research/r2-referral-channels.md)); NV, BMV, WA stories ([voice-paid-logs F10](research/voice-paid-logs.md)) | "Not state certified by Nevada DMV, had to transcribe hours onto a paper" ([SDL](https://itunes.apple.com/us/rss/customerreviews/page=1/id=1535395757/sortby=mostrecent/json)) |
| Supervisor and approval flow | myLearners 74/447; QLD 33/152; Roundtrip 5/23 ([voice-australia F5](research/voice-australia.md)) | "I use this app daily for my kids" ([myLearners](https://itunes.apple.com/au/rss/customerreviews/page=1/id=1436550381/sortby=mostrecent/json)) |
| No reply from support | RoadReady 90/666 (checker 97/667); GoTime praised for founder replies ([r2-referral-channels F14](research/r2-referral-channels.md)) | "heard back directly from the founder" ([GoTime](https://apps.apple.com/us/app/id6759268978)) |
| Two parents, one log | 33 of 1,421 reviews (2.3%), 13 of 873 negatives ([r3-two-phone-logging F1-F3](research/r3-two-phone-logging.md)) | "Multiple parents logging on different devices? Doesn't work." ([RoadReady](https://itunes.apple.com/us/rss/customerreviews/page=1/id=699534935/sortby=mostrecent/json)) |
| Screen off, app stops | 16 of 1,290 negatives (1.2%); SDL's 4 are all from 2021-22 ([r2-screen-off-loss F1, F7](research/r2-screen-off-loss.md)) | "every time the screen goes dark the app stops recording" ([SDL](https://itunes.apple.com/us/rss/customerreviews/page=1/id=1535395757/sortby=mostrecent/json)) |
| Praise: simple, no account | SDL: 43 of 106 positives say simple or easy; Roundtrip: easy in 160 of 265 | "I don't have to get an account." ([SDL](https://itunes.apple.com/us/rss/customerreviews/page=1/id=1535395757/sortby=mostrecent/json)) |

- **Forums:** almost silent. Reddit, Quora and TikTok would not load. The threads that did load show parents using the paper state log, and some openly admitting they made hours up ([r2-forum-voice F2-F4](research/r2-forum-voice.md)).
- **Parent stress:** the loudest forum theme, but it is about teaching, not logging (F6).
- **Teen-written voice:** about 20% of RoadReady's most-helpful reviews. It is about losing hours before the road test ([teen-ux F1](research/teen-ux.md)).

## What the makers learned

- **RoadReady:** its v3.4 rebuild (June 2026) added an account split, telematics and a forced migration. It turned a 3.1-star app into an 85%-negative one, and logins were still broken five months later. Families who were sent by a state left anyway ([voice-roadready F1, F15](research/voice-roadready.md), [r2-referral-channels F3](research/r2-referral-channels.md)).
- **GoTime:** ships what reviewers ask for, and its founders reply. Its examples:
  - It removed pause in August and restored it in October.
  - It fixed a duplicate-profile bug that made drives look lost within a day.
  - It runs 51 state pages, but they did not appear for any generic query ([r2-rival-teardown F1, F6, F18](research/r2-rival-teardown.md), [r3-state-page-demand F6](research/r3-state-page-demand.md)).
- **Wrong state rules:** makers ship wrong rules and fix them in public. PermitLog re-keyed 8+ states, and Clocked fixed 5 ([makers F12-F13](research/makers.md)).
- **Updates destroy trust:** Plates Plus (Jan 2024) and Aceable (Oct 2026) lost hours in updates ([voice-australia F6](research/voice-australia.md), [check.md, checker 2, C8](research/check.md)).
- **Scores sink schemes:** Motability's Drive Smart was scrapped after complaints about its scores. Steer Clear removed the mentor view in 2025 ([dead F4, F9](research/dead.md)).
- **Government channels:** NSW shrank from three endorsed apps to one, and the winner sells a managed service to governments. RoadReady is free to the state, which a solo PWA cannot match ([makers F7-F8](research/makers.md), [r2-referral-channels F9-F10](research/r2-referral-channels.md)).
- **No post-mortems:** no US teen-log maker has posted a post-mortem, and the dead apps decayed without a notice ([makers F15, F18](research/makers.md)).

## Where this project is already ahead

- **No account.** Login is the top complaint in every government and endorsed app counted (RoadReady 48-53%, myLearners 58%).
- **Local storage with export.** The data lives on the phone and the backup-health line shows when it was last saved. Families who lost hours say they wish they had exported.
- **Free state forms, no ads.** Six state forms print free; every rival paywalls the form ($4.99-$19.99).
- **No score.** Coaching is opt-in, device-only counts, never shown to the parent. Scores are the most-hated rival feature.
- **No-install parent approval.** Parents approve through a link with no install, and an edit voids the approval. This matches the Roundtrip and QLD model that works ([voice-australia F5](research/voice-australia.md), [privacy-trust F8](research/privacy-trust.md)).
- **Night split per minute.** It uses the sun and Ohio's offset, while rivals' night splits are distrusted (53/666).
- **Two phones on one log.** The E2E sync code makes a second phone a full writer, which answers 28 of 33 two-parent mentions ([r3-two-phone-logging F10](research/r3-two-phone-logging.md)).
- **No hard caps.** Drives have no length cap beyond a 24 h sanity check, no clock checks and no upload gate. myLearners and Steer Clear are hated for theirs.
- **All six printed forms are current.** TX DES150N is the right form for parent-taught students ([r3-existing-form-revisions F1-F2](research/r3-existing-form-revisions.md)).

## Ranked features

Value 3 is high. Size: S is under an hour, M a session, L several sessions. R ids are permanent: R1-R17 are the last report's ranks, a follow-on to an old row takes a new id (R34-R40), and an id is never reused. Status here comes from the checkers' reading of the code. Rows the checkers did not cover were grepped by the writer.

| R | Feature | Evidence | Who has it | Status here | Check | Value | Size |
|---|---|---|---|---|---|---|---|
| R18 | Say "no account, no login, no ads; your hours stay on this phone; export any time" on first run, home, Settings and any landing text, beside an export button | 12+ files: [voice-roadready F2-F4](research/voice-roadready.md), [voice-paid-logs F2-F3](research/voice-paid-logs.md), [leavers-diy F2](research/leavers-diy.md), [r2-referral-channels F3](research/r2-referral-channels.md), [r2-screen-off-loss F2](research/r2-screen-off-loss.md), [voice-australia F2](research/voice-australia.md); [RoadReady feed](https://itunes.apple.com/us/rss/customerreviews/page=1/id=699534935/sortby=mostrecent/json) | DriveMint, LaneUp, Clocked, PermitLog | partly: the facts exist; `firstRunHTML`, onboarding and Settings say none of it; no landing page | confirmed; lead with "no login" | 3 | S |
| R1 | More state-form prints: CO DR 2324, NV DLD-130, VA (VDOE July 2024), then NC DL-4A, VT VN-210, ME MVE-21, ID, NE, then WI HS-303 and MI, then one-page certifications (NY MV-262, NJ BA-CSD, KY, PA DL-180C) | 6 files: [r2-state-acceptance-matrix F4, F5, F7, F12](research/r2-state-acceptance-matrix.md), [r2-rival-teardown F10](research/r2-rival-teardown.md), [rules-2026 F1](research/rules-2026.md), [voice-paid-logs F10](research/voice-paid-logs.md), [market-discovery F4](research/market-discovery.md); [CO DR 2324](https://dmv.colorado.gov/sites/dmv/files/documents/DR2324_2022.pdf), [NV](https://dmv.nv.gov/driveeduteens.htm) | DriveMint, GoTime Pro, LaneUp, PermitLog | partly: `FORMS` covers OH, CA, TX, MN, IN, FL; VA is B38 | confirmed; order changed to hard gates first | 3 | CO S, VA S, NV M; all L |
| R34 | Re-request the screen wake lock when the page becomes visible during a drive; then add a charger line before Start and a "hidden for X min, the route has a gap" note | [how-built F3](research/how-built.md), [r2-screen-off-loss F3](research/r2-screen-off-loss.md), [checker 1, C13](research/check.md); [WebKit 254545](https://bugs.webkit.org/show_bug.cgi?id=254545) | Native rivals (GoTime, LaneUp) | missing: lock requested once in `launchDriveRuntime` (~3797), never in the `visibilitychange` handler (~5644) | confirmed as a bug; copy weakened | 2 (copy 1) | S |
| R6 | "Moving from RoadReady?" help: Log tab, Export Driving Report, copy day, night and total into starting hours, keep the PDF. Later, maybe a paste-in importer framed as "paste from a spreadsheet or paper log" | 5 files: [r2-roadready-import F1, F2, F4, F5](research/r2-roadready-import.md), [r2-referral-channels F2](research/r2-referral-channels.md), [r2-rival-teardown F1](research/r2-rival-teardown.md), [leavers-diy F12-F14](research/leavers-diy.md), [teen-ux F5](research/teen-ux.md); [GoTime guide](https://gotimelog.com/road-ready-alternative), [roadreadyapp.com](https://roadreadyapp.com/) | GoTime (PDF), DMV Driving Hours Log (by email) | partly: starting hours exist; import is JSON only (no CSV); no RoadReady text | help confirmed; paste importer weakened (1, M) | 2 | S |
| R19 | Show how each drive was recorded (live GPS, backfilled, manual, quick add) on prints and in the detail, and the manual-hours share on the certificate. Frame it as "a record that holds up" | 5 files: [privacy-trust F8, F9](research/privacy-trust.md), [r2-forum-voice F3, F4](research/r2-forum-voice.md), [leavers-diy F12](research/leavers-diy.md), [voice-course-providers F9](research/voice-course-providers.md); [PMC10546562](https://pmc.ncbi.nlm.nih.gov/articles/PMC10546562/) | Teen AutoLog "Manual" tag; NSW | partly: `manual`/`quick` stored, never read; `backfillMin` deleted in `stopDrive` | confirmed | 2 | S |
| R20 | Night split you can trust: a golden-fixture test that no update drops or flips night minutes on any old session shape; show the rule (sunset, offset, state-centre for manual drives) in the detail and the generic print | 4 files: [voice-roadready F9](research/voice-roadready.md), [voice-course-providers F5](research/voice-course-providers.md), [leavers-diy F3](research/leavers-diy.md), [rules-2026 F11](research/rules-2026.md); 2 Aceable reviews (checker 2) | None shows the rule | partly: rule on home (`goalSentence`) and OH print only; no fixture test | confirmed; the migration test matters more | 2 | S |
| R21 | A support and feedback line, and a "What's new" list that names what users asked for | 5 files: [r2-referral-channels F14](research/r2-referral-channels.md), [r2-rival-teardown F17](research/r2-rival-teardown.md), [voice-australia F10](research/voice-australia.md), [voice-roadready F3](research/voice-roadready.md), [leavers-diy F7](research/leavers-diy.md) | GoTime | missing: no contact or changelog; `APP_VERSION` exists | confirmed | 2 | S |
| R22 | Call `navigator.storage.persist()`; the backup line says "not installed: data can be cleared" in a browser tab; a short iOS Add-to-Home-Screen guide | 3 files: [how-built F4-F6](research/how-built.md), [teen-ux F17](research/teen-ux.md), [r2-screen-off-loss F11](research/r2-screen-off-loss.md); [WebKit storage policy](https://webkit.org/blog/14403/updates-to-storage-policy/) | n/a | missing: no `navigator.storage`, no display-mode check; GPS denial already handled | confirmed | 2 | S (guide S-M) |
| R35 | "Save a copy of your log" prompt every 10 hours or at milestones; a print counts as a backup; the line starts the export. Snapshot local data before any in-page migration | 5 files: [voice-roadready F4, F13](research/voice-roadready.md), [voice-paid-logs F11](research/voice-paid-logs.md), [voice-australia F6, F11](research/voice-australia.md), [dead F6](research/dead.md), [r2-rival-teardown F18](research/r2-rival-teardown.md) | Teen Driving Log (every 10 drives) | partly: the line goes stale after 14 days and opens Settings; `lastExportAt` is set only by JSON export | weakened: the pre-update prompt was dropped | 2 | S |
| R23 | Print a blank start time, with a note, for manual drives entered without one (`timeUnknown`), instead of "12:00 PM" | 4 files: [voice-roadready F8](research/voice-roadready.md), [makers F4](research/makers.md), [privacy-trust F7](research/privacy-trust.md), [voice-paid-logs F10](research/voice-paid-logs.md) | n/a | partly: same-day entry, to-the-minute times, multi-select road types and no caps all exist; no print reads `timeUnknown` | weakened: most already exists | 2 | S |
| R24 | Warn (never block) when a new, imported or synced drive overlaps an existing one by more than half | 4 files: [r2-rival-teardown F8, F18](research/r2-rival-teardown.md), [makers F12](research/makers.md), [r3-two-phone-logging F10](research/r3-two-phone-logging.md), [voice-roadready F18](research/voice-roadready.md) | Clocked | missing: dedupe by `id` only; `backfillStart`'s `prevEnd` scan can be reused | confirmed (single rival) | 2 | M |
| R36 | Per-state "what to bring and where it goes": first an S, adding "check your office accepts it" and the recipient to the generic record; then recipient, notary and own-form-only facts, but only from opened forms | 6 files: [r2-state-acceptance-matrix F5, F6, F8, F9](research/r2-state-acceptance-matrix.md), [rules-2026 F7](research/rules-2026.md), [voice-paid-logs F10](research/voice-paid-logs.md), [market-discovery F4](research/market-discovery.md) | GoTime site (14/14/10/13 split) | partly: `formNote` and notary blocks in the 6 `FORMS` states; `genericLogHTML` (45 states) has none | weakened: most facts are snippets | 2 | S, then M |
| R25 | On return from a hidden page with no movement since the last fix, offer "Stopped for X min, take it off?" (instead of a pause button) | [checker 2, C11](research/check.md), [r2-rival-teardown F6, F7](research/r2-rival-teardown.md), [voice-australia F9](research/voice-australia.md), [how-built F15](research/how-built.md) | GoTime, DriveMint, SDL (pause) | missing: `checkStopDetection` skips while hidden; `visibilitychange` resets `lastMovedAt` | weakened as pause; real gap | 2 | M |
| R26 | Public no-install page per state: the state's wording, the official link, a "checked on" date, a print button. Start with IL, VA, NJ, NY, TN; judge by Search Console after six weeks | 4 files: [r2-referral-channels F1, F13](research/r2-referral-channels.md), [r3-state-page-demand F1-F6](research/r3-state-page-demand.md), [r2-forum-voice F9](research/r2-forum-voice.md), [market-discovery F7](research/market-discovery.md); [GoTime sitemap](https://gotimelog.com/sitemap.xml) | GoTime (51 pages) | missing: one page only; new pages need deploy upload lines | weakened: starting states changed; traffic unproven | 2 | M |
| R27 | Say in Settings and on the parent card that a second parent's phone joins with the sync code | [r3-two-phone-logging F1-F10](research/r3-two-phone-logging.md), [r2-rival-teardown F9](research/r2-rival-teardown.md) | GoTime, Clocked, DriveMint, Teen AutoLog | partly: sync makes a second phone a full writer; no copy says so | weakened (2.3% of reviews) | 1 | S |
| R28 | One-page note and sample printout for driver-ed teachers (initials and skill per row, running total, MI 30 h/2 night checkpoint) | 4 files: [r2-referral-channels F6, F7](research/r2-referral-channels.md), [rules-2026 F2](research/rules-2026.md), [leavers-diy F9](research/leavers-diy.md), [r2-state-acceptance-matrix F9](research/r2-state-acceptance-matrix.md) | none | partly: licence numbers, MI checkpoints, signature lines | not checked | 1 | S |
| R29 | Spanish interface strings, including state rule notes; prints stay English | [r2-rival-teardown F13](research/r2-rival-teardown.md) (2 rivals, no counted voice) | Teen AutoLog, DriveMint | missing | not checked | 1 | L |
| R30 | Vehicle per drive, picked like supervisor chips | [r2-rival-teardown F2](research/r2-rival-teardown.md) (one review), [voice-course-providers F7](research/voice-course-providers.md), [privacy-trust F8](research/privacy-trust.md) | GoTime, Zutobi | missing (grep: no field) | not checked | 1 | M |
| R31 | Align the printed forms with the current PDFs. OH print: add the limited-term footnote, the falsification notice and the RoadReady line. FL: add traffic, weather and skills to the supporting log. Fix the MN "initials" line in the docs. Add supervisor-eligibility hints (UT stepparent, ID pre-approved) | [r3-existing-form-revisions F1-F17](research/r3-existing-form-revisions.md), [r2-state-acceptance-matrix F2, F13, F14](research/r2-state-acceptance-matrix.md), [rules-2026 F10](research/rules-2026.md) | n/a | exists mostly: all six revisions current; TX DES150N right for parent-taught | not checked (round 3 read the six PDFs) | 2 | S |
| R37 | Coaching card and Help say "a log, not a judge; not a grade" and never show per-drive scores | 4 files: [r2-rival-teardown F12](research/r2-rival-teardown.md), [voice-paid-logs F4](research/voice-paid-logs.md), [leavers-diy F4](research/leavers-diy.md), [voice-roadready F5](research/voice-roadready.md) | Teen AutoLog, DriveMint | partly: B35 opt-in counts; grep finds no such wording | not checked | 2 | S |
| R38 | Parent approval: a reason when a parent declines; a test that opening the link never loses an approval | 4 files: [voice-australia F4, F5](research/voice-australia.md), [makers F9](research/makers.md), [privacy-trust F8](research/privacy-trust.md), [intl-learner-apps F3](research/intl-learner-apps.md) | QLD | partly: B37 approve, void on edit; no decline | not checked | 1 | S |
| R39 | Variety gap card: night, rain, highway and the six CHOP environments against what is logged, with a next-drive suggestion; booleans only on the parent link | 4 files: [parents-practice F1, F2, F10, F14](research/parents-practice.md), [voice-course-providers F8, F10](research/voice-course-providers.md), [intl-learner-apps F10](research/intl-learner-apps.md); research only, no forum asked ([r2-forum-voice F5](research/r2-forum-voice.md)) | Zutobi (claims) | partly: tags, weather, night, lesson plan | not checked | 2 | M |
| R40 | Softer streaks: no loss-framed copy, a repair path, one "quiet mode" for streaks, confetti and nudges; no nudge midnight-6 a.m. | [teen-ux F6-F9, F13](research/teen-ux.md); [Vermont AADC](https://mayerbrown.com/en/insights/publications/2026/11/vermonts-final-aadc-rules-what-changes-on-january-1-2027) | n/a | partly: freeze, daily and weekly streaks; no quiet mode | not checked | 1 | S |
| R32 | Cite the IIHS/Johns Hopkins 2022 study in Help, and write a one-page note for a DMV or school (what the print holds, the parent signs) | 5 files cite one study: [r2-forum-voice F7](research/r2-forum-voice.md), [market-discovery F9](research/market-discovery.md), [privacy-trust F9](research/privacy-trust.md); [IIHS](https://www.iihs.org/news/detail/smartphone-app-shows-promise-for-logging-teens-practice-drives) | none | missing | not checked | 1 | S |
| R33 | One parent-calm line before a drive: praise first, quiet roads, stop or swap supervisor when tense | [r2-forum-voice F5, F6](research/r2-forum-voice.md), [parents-practice F6, F8](research/parents-practice.md) | none | partly: the agreement has a "talk it over calmly" rule | not checked | 1 | S |

**Dropped by the check** (parts of rows, not whole rows):
- **Export prompt before a service-worker update (R35):** not buildable, because the new worker takes over at once. It was replaced by a snapshot before any in-page migration.
- **RoadReady PDF importer now (R6):** blocked until someone has seen a real export. It stays in B39.
- **"CSV import exists" (R6 status):** wrong. Import takes JSON only.
- **Manual-entry audit (R23):** same-day entry, to-the-minute times, no caps and multi-select road types already exist. No reviews ask for required miles or road type.
- **Hidden-time "gap fill" (R34):** drive time comes from timestamps, so a fill adds no hours.
- **A pause button (R25):** evidence is mixed (3 praise, 3 confused) and GoTime removed it once. It was replaced by the "stopped while hidden" prompt.
- **Starting state pages with the 14 "state log" states (R26):** the official PDFs outrank any page in those states.
- **Handling a GPS-permission denial on iOS 26 (R22):** already handled (`err.code===1`).
- **A parent-link write path for a second supervisor (R27):** none of 33 reviews asks for it.

**Rows from the last report**

| R | Feature | B id | Status | Change from this research |
|---|---|---|---|---|
| R1 | State-form prints | B7 (+B38) | partly: six forms; VA is B38, needs-decision | VA columns now known (July 2024 guide, school mirror). Continued above with a new order |
| R2 | Supervisor list | B5 | built | Vehicle per drive asked once (R30) |
| R3 | Per-state rules | B6 | built | OH dates resolved (log 2025-06-30, 18-20 permit 2025-09-30). Continued above as R36 |
| R4 | Home pace and target date | B2 | built | none |
| R5 | Weekly streak with freeze | B1 | built | Vermont AADC from 2027-01-01. Continued above as R40 |
| R6 | RoadReady import and starting hours | B18 (+B39) | partly: starting hours; import is B39, needs-decision | Export partly described (PDF with date, day/night, weather, duration per drive); no sample; import is JSON only |
| R7 | Forgotten-start backfill, screen-off gaps | B10 | built | Wake lock not re-acquired after an app switch (bug). Continued above as R34 |
| R8 | Road-type and instructor tags | B11 | built | Multi-select confirmed by the check |
| R9 | `.ics` reminders and in-app nudge | B12 | built | Web Push stays out; dead `sync`/`push` listeners in the service worker can go |
| R10 | Backup-health line | B4 | built | Continued above as R35 (save-a-copy prompt) |
| R11 | Trim the share card | B13 | no change needed | none |
| R12 | Several teen profiles | B36 | built | none |
| R13 | Late-night count, curfew warning | B29 | built | No nudges midnight-6 a.m. (R40) |
| R14 | Completion certificate | B14 | built | Manual-hours share proposed (R19) |
| R15 | Reflection, agreement, lesson plans | B34 | built | Continued above as R39 (variety gap card) |
| R16 | Opt-in smoothness coaching | B35 | built | Stance confirmed as the strongest do-not-build. Continued as R37 (wording) |
| R17 | Parent approval | B37 | built | No-install approval model confirmed. Continued as R38 (decline reason) |

## Do not build

Each item was checked (see [check.md](research/check.md), D1-D3).

- **A drive score, grade, per-mile rate or parent-facing telematics.** Steer Clear 155 of 307 negatives; RoadReady 78-85 of 666; Motability scrapped ([fleetnews](https://www.fleetnews.co.uk/news/compulsory-telematics-for-drivers-on-motability-scheme-dropped)). Confirmed.
- **Accounts, email/SMS/MFA login, forced parent-student pairing.** RoadReady 161-320 negatives by sample; myLearners 276/447. The failure is fragile or forced sign-in: GoTime has accounts and holds 4.8. Confirmed.
- **A native wrapper or background-location path built for leavers, or any "tracks with the screen off" claim.** It is 1.2% of negatives, and WebKit closed the request as LATER. Confirmed.
- **A lock-screen timer, Live Activity or widget.** These are native-only. Confirmed.
- **Ads, a paywall on old logs, subscriptions or add-on billing.** Confirmed for ads and lock-outs. Keeping the form free is a positioning choice: no evidence shows a paywalled form drives users away.
- **"State approved", "DMV approved", "GPS verified" or "all 50 states" claims.** NV accepts only DLD-130 or RoadReady. Confirmed; the repo is clean.
- **E-signature or direct DMV submission.** Ohio's notary block and wet signatures in NJ, NY and PA rule it out, and Ohio would need a law change. Confirmed.
- **Applying for DMV endorsement or a government app list.** None exists in the US, and NSW collapsed to one app. Confirmed.
- **A Play TWA or App Store wrapper for now.** It needs 12 testers for 14 days on a personal account. Confirmed.
- **A RoadReady PDF importer before a real export is seen, and any server or AI parse step.** Confirmed. GoTime's "minute or two" wait was not found on the pages re-opened.
- **A free hand-entry import service by email.** Confirmed.
- **Hard caps, tamper checks or upload gates.** myLearners' network-clock block; Steer Clear's 30-minute cap. Confirmed.
- **Insurer data sharing, covert tracking, "alert me when my teen arrives".** GM paid $220M over driver data. Confirmed.
- **Leaderboards, social streaks, random daily prompts, wagers, loss-framed notifications, or a parent view of streak breaks.** Confirmed as a precaution (Vermont AADC).
- **Periodic Background Sync, iOS background sync, or Web Push for non-installed iOS users.** Confirmed. Remove the unused service-worker stubs.
- **Mock theory tests.** Confirmed on scope; the subscription-anger evidence is UK only.
- **Unsourced safety statistics.** Cite TDP's 65% as "less likely to fail an on-road test" and Ehsani's 39% as "lower first-year crash risk, observational". Confirmed.
- **A redesign or reskin without a tested data migration.** Plates Plus 2024, RoadReady 2026. Confirmed.
- **Seasonal mini-games or holiday themes as a priority.** Confirmed: 1 of 12 GoTime reviews mentions the game.
- **Sourcing rule (weakened from a ban):** do not justify a feature by forum demand. Rank the variety card, a supervisor rating, an odometer, a readiness check, quiet mode and a 70-hour goal on research evidence only. A 70-hour goal is already possible through `customTotal`.

## Pricing and positioning

- **Rivals' prices:** free to log, then paid for the state form. PermitLog, Clocked and DriveLogs charge $4.99 once; DriveMint $5.99; GoTime $3.99/mo or $19.99/yr; DMV Driving Hours Log up to $39.99. RoadReady and SDL are free with ads; LaneUp is free ([voice-paid-logs F6](research/voice-paid-logs.md), [market-discovery F6](research/market-discovery.md)).
- **ReadyToRoll's offer:** free, no ads, no account, and the form free in six states. That is unique, but it is a positioning choice, not a proven reason to switch: GoTime paywalls its form and still holds 4.8.
- **The message:** say "no login" first, then "your hours stay on your phone and in a file you hold", then "the state form is free". RoadReady leavers are the audience. They search for the state form, not for an app ([r3-state-page-demand F1-F3](research/r3-state-page-demand.md)).
- **Reach:** the only proven channel is a state partnership, and it is closed to a solo PWA. The testable one is no-install state pages in gap states (R26), timed to National Teen Driver Safety Week and to rule changes such as NJ's 50 hours ([market-discovery F10](research/market-discovery.md)).

## Open questions for Nick

1. **Virginia (B38):** build `FORMS.VA` from the July 2024 VDOE guide as mirrored by a school, or will you download the official copy into `docs/` first?
2. **RoadReady (B39):** can you get one real RoadReady "Export Driving Report" PDF from a family? Until then, is help text plus starting hours enough?
3. **Landing page:** is there a page on metacrystal.com that can carry the "no login" pitch (R18)? And may we add per-state pages to the deploy (R26)?
4. **Support line (R21):** which contact address or form may the app show?
5. **Stopped while hidden (R25):** is "Stopped for X min, take it off?" acceptable instead of a pause button?
6. **Second parent (R27):** is the sync code the answer for a second parent? It shares routes and notes as well as hours. Or do you want a totals-plus-logging role later (a new design)?
7. **Manual drives on prints (R19):** may the print and certificate show which drives were manual, and the share of manual hours?
8. **Nevada:** NV accepts only DLD-130 or RoadReady. Should we print DLD-130 (R1) and tell NV families plainly?
9. **Spanish (R29):** worth an L with no counted user voice?
10. **Service worker:** may we remove the unused `sync` and `push` listeners?

## Gaps and limits

- **Not reached:**
  - Reddit, Quora, CollegeConfidential, TikTok and Pinterest (refused or no page text).
  - Google Trends (429) and US Play Store reviews.
  - web.archive.org pages.
  - The official VDOE site (403); the MI log PDF (403 to the checker); NV DLD-130; the MA RMV log (403).
  - The FTC GM order page (not found twice); the Apple forum thread on iOS 26 PWA geolocation (429).
  - Any RoadReady PDF sample.
- **Unanswered brief questions:**
  - Q3: the RoadReady report layout is still unseen.
  - Q4: no parent forum voice in volume.
  - Q5: no driving-school or teacher statement of need; one anonymous school recommendation of SDL.
  - Q6: no maker post-mortem anywhere.
- **Counts:** keyword tallies over the newest 500 reviews or fewer per app; the checkers' recounts differ by up to 30% (SDL lost drives 27 vs 18). Treat them as ranks, not measures. Teen voice is a minority of reviews.
- **State facts:** for OK, RI, SD, AZ, PA, NV (2016 article), CO acceptance before the checker opened the PDF, ME, VT, ID and NE, the facts are search snippets. Build prints only from opened forms.
- **Search tool:** the search tool is not Google. Whether GoTime's state pages rank, and where official PDFs sit, needs a check in a clean browser.
- **Checker coverage:** the checkers covered C1-C15 and all do-not-build claims. Rows R28-R33 and R37-R40 were not checked; their status here comes from a writer grep.
