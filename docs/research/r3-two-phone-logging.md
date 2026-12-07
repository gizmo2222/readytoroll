# r3: two parents, second phone, read-only parent link
Claude Sonnet 5.5, 2026-12-07. Pages opened: 9 App Store review feeds fetched whole through the iTunes RSS endpoint (about 100 JSON pages, 1,421 unique reviews), 7 maker site pages, 5 iTunes lookup listings (store text). Searches run: 0 (feeds and sites only). About 25 tool calls. Nothing paid.

## Findings
F1. Two-parent mentions are rare: 33 of 1,421 reviews (2.3%) across SDL, Teen Driving Log, RoadReady US and Ohio, Modern Driving Log, GoTime. Counted by me from the raw feeds with a keyword pass and a hand read of every hit (Detail has the per-feed table). Strength: pattern (5 feeds).
F2. As a share of negatives it is smaller still: 13 of 873 one- and two-star reviews (1.5%) in the feeds that have any. RoadReady US 8/749 (1.1%), SDL 1/59 (1.7%), Teen Driving Log 2/21 (9.5%, tiny base), RoadReady Ohio 2/31 (6.5%). Nobody leaves over it; it is a "nice to have" inside bigger complaints (ads, lost drives, logins). Strength: pattern.
F3. Where it does appear, the ask is "one log both of us can add to and see", not "the parent must start a drive from the parent link". 0 of 33 reviews say the second adult needs to start or stop a drive on a phone that is not the teen's, as a separate need. 28 of 33 are coded as shared record across two phones (answered by sync); 4 as supervisor attribution only; 1 as who-may-log (Detail). Strength: pattern (code judgments are mine).
F4. The SDL cluster (the free leader) is 5 reviews: 2022-05, 2025-01, 2025-02, 2025-09, 2026-10 (r2 counted 3; I find 2 more: one asks for an account "so parents can sync", one says exporting from two phones means retyping). 4 of 5 are 3-star, 1 is 2-star: mild, not leaver-level. Wording: "Parents can't share with each other." (2026-10-02, 2 star). Strength: some (one app, 5 reviews).
F5. RoadReady shows the other side: before its mid-June 2026 v3.4 account split, shared logins on two phones were praised (2017-10, 2017-11, 2018-11, 2021-12, all 4-5 star); after it, 6 mentions in 780 reviews since 2026-06-15 (5 of them one or two stars) say two parents lost the shared view ("Multiple parents logging on different devices? Doesn't work.", 2026-08-27). So a working two-phone log is something families notice when it breaks. Strength: pattern.
F6. The RoadReady sync pain predates v3.4: 2022-01 (1 star) says that with husband and wife both logging, the hours do not update until you open the drive entered on the other device and save it again; 2022-08 and 2024-07 report two phones that would not sync. A conflict or staleness story is what makes two-phone logging fail in practice. Strength: some (3 reviews, 2022-2024).
F7. Divorced or split households: 0 genuine mentions in 1,421 reviews (one RoadReady 2026-06-20 one-star uses "my parents divorce" as a figure of speech; no review mentions custody, two houses or a step-parent). There is no user evidence for a split-household feature in these feeds. Strength: single feed set, absence only (does not prove no demand; Reddit and forums were not reached).
F8. A supervisor without the app: 4 mentions (RoadReady 2018-11, 2019-03, 2026-05; Teen Driving Log 2016-03). Three are solved by backfilling the drive later on the account holder's phone; one by logging in with the same account on the grandparents' phone. None asks for the other adult to have their own login. Teen AutoLog goes the other way: "Instructors and other adults can be listed as supervisors without an account". Strength: some.
F9. Rival design, from store text and help pages (not tested in the apps): GoTime = account per parent, "family group", every supervisor sees the log; Clocked = sign in on both phones, sync free, flags possible duplicates; DriveMint = no account, a drive is passed by QR from the parent's phone to the teen's; Teen AutoLog = share by email, both add drives. No rival publishes how it resolves two edits of one drive (see Detail). Strength: pattern for the designs, single for the silence on conflicts.
F10. ReadyToRoll's existing sync answers the ask without a parent write path: YES for 28 of 33 mentions (the 4 attribution ones are covered by the supervisor list, the 1 who-may-log one by having no teen/parent accounts), in the sense that a second phone that enters the same sync code is a full writer: it logs its own drives, edits and deletes and everything merges by drive id, newest `updatedAt` wins, with tombstones for deletes. Gaps that remain: (a) the code gives the other parent everything (routes, notes), not a totals-only view; (b) an in-progress drive is device-only, so the other phone sees it only after it ends and syncs; (c) the same drive logged twice on two phones makes two drives (no overlap warning); (d) no copy in the app tells families "second parent: connect with the sync code". Strength: pattern for the need, code read for the answer (I read `mergeSyncData`; the project's `tests/sync.spec.js` covers two-device merges, I did not run it).

## Candidates
1. Do not add a write path to the read-only parent link. The need is met by a second phone on the sync code, and 2.3% of reviews (1.5% of negatives) do not justify weakening the link's "totals only, nothing written" rule. F1, F2, F3, F10.
2. Name the second-phone route in the product: a short "Second parent or supervisor" panel in Settings and the help text saying "enter the sync code on their phone and you both log to one record", with a line saying the code shares everything and the parent link shows totals only. Partly (sync exists; no parent-facing wording). F3, F5, F10.
3. Overlap warning when two drives cover the same time, shown on sync merge, import and manual entry. This is r2 candidate 4; this round adds the case for it from the two-phone angle (Clocked ships it; RoadReady 2022-01). Absent. F6, F9, F10.
4. Show, after a merge, which drives arrived from another device and who supervised (the per-drive supervisor chips already exist). Supervisor chips exist; "arrived from" marker absent. F8, F10.
5. Not to build: live view of the other phone's in-progress drive; accounts or email invites to join a log; a split-household mode. No review asks for any of these. F3, F7.
6. Optional later: a read-only "parent can add a past drive for the teen to approve" through the parent link is the only part of rival designs that needs a write path; 0 reviews ask for it. Exists in part (parent approves drives). F3, F10.

## Detail
### Method
Feeds: `https://itunes.apple.com/us/rss/customerreviews/page=N/id=<id>/sortby=mostrecent/json`, N=1-10 (the endpoint stops at 500 per sort), plus `sortby=mosthelpful` for SDL, Teen Driving Log and RoadReady US; unique ids merged. I did not use Google Play reviews (not reachable here, no key) or Reddit.
A keyword pass (husband, wife, spouse, both parents, mom and dad, other parent, co-parent, divorc*, custody, grandparent, observer, multiple devices/phones, share account/log, same account, another adult, aunt, boyfriend, and similar) over title plus body, then I read every hit and coded it by hand. A review is counted once. Strict rule: the reviewer must describe, ask for, or complain about two or more adults logging for one teen, or one adult on two phones sharing a log. Incidental "my husband also hated the ads" and teen self-logins do not count.

### Feed sizes and tallies
| Feed | Reviews | 1-2 star | Two-parent mentions | Of those 1-2 star | Mentions per 100 reviews | Share of the feed's 1-2 star |
|---|---|---|---|---|---|---|
| Student Driving Logger (SDL), 2021-2026 | 191 | 59 | 5 | 1 | 2.6 | 1.7% |
| Teen Driving Log, 2010-2026 | 171 | 21 | 5 | 2 | 2.9 | 9.5% |
| RoadReady US, 2017-10 to 2026-12-04 | 944 | 749 | 15 | 8 | 1.6 | 1.1% |
| RoadReady Ohio, 2025-09 to 2026-11 | 60 | 31 | 4 | 2 | 6.7 | 6.5% |
| GoTime, 2026-07 to 12-05 | 12 | 0 | 3 | 0 | 25 | none |
| Modern Driving Log, 2018-2022 | 8 | 6 | 1 | 0 | 12.5 | 0% |
| Student Driving Log (other app) | 19 | 1 | 0 | 0 | 0 | - |
| Road Buddy | 15 | 6 | 0 | 0 | 0 | - |
| PermitLog | 1 | 0 | 0 | 0 | - | - |
| Total | 1,421 | 873 | 33 | 13 | 2.3 | 1.5% |
RoadReady US is skewed: 667 of the 780 reviews since 2026-06-15 are one or two stars, mostly about the v3.4 update (lost logs, logins). Its 15 mentions are a small slice of a very negative feed. The GoTime 12 are mostly praise and too few to rate.
Of the 13 negative mentions, 8 are RoadReady US, 2 RoadReady Ohio, 2 Teen Driving Log, 1 SDL.

### Coding of the 33
A. Shared record across two parents' phones (answered by sync): 28.
- SDL (5): 2022-05-07 (3 star) account "so parents can sync the drives and share notes"; 2025-01-09 (3) "collate data off two phones means you must retype everything" (export is a picture); 2025-02-20 (3) husband "takes them out"; 2025-09-14 (3) "Cannot share within family members", wants one shared account; 2026-10-02 (2) "Parents can't share with each other."
- Teen Driving Log (4): 2016-05-16 (5) husband and wife each have the app and compare notes, wants an invite feature; 2017-04-17 (1) husband's copy "won't add to the log"; 2019-06-16 (5) would like sync (developer-side comment: backup option instead); 2020-03-06 (5) "go back in and log her hours she's had with him".
- RoadReady US (14): praise 2017-10-10, 2017-11-16, 2018-11-29, 2021-12-31 (all same account on several phones works); 2022-01-19 (1, hours stale until the other device's drive is re-saved), 2022-03-27 (4, ask for many users logging for one driver), 2022-08-28 (2, sync between phones fails), 2024-07-08 (1, "couldn't both log in and sync"), 2026-06-21 (1, easy from both phones before the update, now cannot see the kids), 2026-07-11 (2, wish for one shared account), 2026-08-27 (1, multiple parents on different devices does not work), 2026-09-25 (3, both parents' phones score the same teen differently: works, but telematics disagree), 2026-10-21 (2, both parents logged out repeatedly), 2026-10-26 (1, update did not make it easier for two parents).
- RoadReady Ohio (3): 2026-05-28 (4) wants it on husband's phone and linked; 2026-07-23 (1) both spouses, student kicked out, data deleted; 2026-08-09 (5) "Both his dad and I can log driving times."
- GoTime (2): 2026-07-07 (5) syncing drives between devices; 2026-11-01 (5) the teen's dad logs hours if the teen forgets.
B. Who may log or role split: 5 reviews, only the last is in the 33 (the rest do not describe two adults sharing): RoadReady 2026-06-18 and 2026-06-23 (teen needs another account or two phones to log), RoadReady 2026-07-02 and 2026-07-29 (teen account does not sync to or was tied to parent), RoadReady Ohio 2026-09-14 (student account "can only look at the data", mother wants own phone; in the 33). These are voice-roadready F10; ReadyToRoll avoids them by having no accounts.
C. Attribution only (second supervisor name, no second device): Teen Driving Log 2019-05 (2 star, "multiple observers"), RoadReady 2025-07-09 (3, "alternate supervising drivers"), GoTime 2026-07-05 (5, multiple supervisors), Modern Driving Log 2018-07 (5, add-an-observer crashes). Counted inside the 33 as 4; ReadyToRoll's supervisor list covers these.
(28 A + 4 C + 1 B = 33. RoadReady Ohio's 4 = 3 in A + the B one.)
Own-device sync (not counted): Teen Driving Log 2014-12 and 2017-06 want data moved between their own devices; SDL 2022-12 "multiple phones" is about drops.

### Did the ask need the parent to start or stop?
The only places a second adult starting or stopping is the point: GoTime 2026-11-01 (parent logs if the teen forgets), RoadReady Ohio 2026-08-09 (dad and mother both log), and the products' own marketing (Teen AutoLog "The parent starts and stops the drive from the passenger seat"). In ReadyToRoll that is a second phone on the sync code starting its own drive; the parent link is not needed for it. No reviewer asks for a parent to start a drive on the teen's log without having the teen's data.

### Divorce, custody, two households
Pattern searched: divorc, custody, ex-husband/wife, step-parent, two houses, other house, dad's house, mom's house, separated. Genuine hits: 0 of 1,421. TDL 2011 is a single mother with two teens (no ask). Not a signal either way; these families may not write app reviews.

### Rival handling of identity and conflict (store text and help pages only)
- GoTime (https://gotimelog.com/faq, /road-ready-alternative, App Store listing text via lookup): only the supervising parent needs an account; the teen may create one and join the "family group"; invite other supervisors in setup; Mom, Dad, grandparents and an instructor can be in one group; "every session they log is automatically combined into one complete record"; each drive records the supervising driver's name; "it does not matter whose phone starts a drive"; one Pro purchase covers every supervisor on the log; data "encrypted in transit and at rest" (the server can read it). Release history from r2: 1.4.0 session sync (2026-08-07), 1.5.2 duplicate-profile fix after an offline open (08-14), 1.6.0 sync and offline (08-19), 2.0.1 link a parent and teen by code and "offer to combine two logs" (2026-10-12). Conflict rule for two phones logging the same drive: not stated anywhere I read. Identity: one account per adult, plus an optional teen account.
- DriveMint (https://drivemint.app, lookup text): no account, no cloud. A parent logs a drive, the teen scans a QR on the parent's phone and it "is imported instantly" on the teen's phone; "No cloud, no link, no account ever touched". One direction per drive. The site and store text do not say what happens if the same drive is imported twice or if both phones logged it; backup is one file you control. Identity: the phone.
- Clocked (https://clockedlog.com, lookup text): "Sign in on the teen's phone. Sign in on the parent's phone. Both stay in sync." Local first, cloud backup, sync free; the site mock shows an iCloud label, so the backend may be Apple's, not stated in the store text. "If parent and teen both log the same drive, Clocked helps catch possible duplicates" (a flag, not a stated auto-merge); edit, split, delete anytime. Identity: an account per person on a shared log.
- Teen AutoLog (https://teenautolog.com): "Both parents, one log. Share with the other parent by email"; each drive records who supervised; the parent starts and stops from the passenger seat so the teen never touches the phone; instructors and other adults can be listed without an account. Conflict rule not stated.
- LaneUp (https://getlaneup.com, lookup text): one account covers the family, "Parent dashboard", parent co-signs, supervisor auto-detected by Bluetooth, cloud sync in the background. Conflict rule not stated.
So: none of the five describes merge or conflict rules in public text; GoTime's merge is of two logs or profiles, Clocked's is a duplicate flag, DriveMint has no server to conflict on. ReadyToRoll's rule (per drive id, newer `updatedAt` wins, delete tombstones, `mergeSyncData` in `readytoroll.html`) is at least as explicit as any of them, but it has no duplicate-drive warning.

### What ReadyToRoll does for a second phone today (read from code and CLAUDE.md, not run)
- Entering the same sync code on a second phone pulls the blob and merges it with local drives (`connectSyncCode` asks first); afterwards both write, push is debounced 4 s, pull runs on load and when the app becomes visible. Drive hours are computed from the drive list, so a merge cannot leave a stale total of the kind RoadReady 2022-01 describes.
- Same drive id edited on both: the later `updatedAt` wins as a whole drive; no field merge. Delete on one phone beats an older copy on the other unless the drive was edited after the delete.
- `rtr_active` (the in-progress drive checkpoint) is device-only, so the other phone cannot see a drive until it is saved.
- The parent link: totals only, approvals blob written with a key derived from the link key; it cannot write drives. This stays as designed.
- Not checked by me: how the sync code is shared with a second parent in practice (the app has `emailSyncCode`, which warns first). No test was run.

## Not reached
- Google Play reviews for GoTime, SDL (Android), RoadReady: wanted the Android view of two-parent mentions; no unauthenticated endpoint was tried beyond the iTunes RSS feeds.
- Reddit and driving forums (r/driving, r/teenagers, Mumsnet, parenting threads): wanted split-household and co-parent voice; blocked from here (see sources.md). Absence in the app feeds does not cover these.
- GoTime App Store page body (returned about 1 KB of shell HTML); I used the iTunes lookup text and the maker site instead. The 25-version history comes from r2-rival-teardown.md, not re-read.
- Teen AutoLog, DriveMint, Clocked, LaneUp: no review feed with enough reviews to count (a handful or none). Their conflict behaviour is unverified beyond marketing text.
- RoadReady Google Play (Safe Roads Alliance): not re-opened.

## Sources
S1 https://itunes.apple.com/us/rss/customerreviews/page=1/id=1535395757/sortby=mostrecent/json (pages 1-10) and sortby=mosthelpful - SDL 191 reviews - 2021-01 to 2026-11 - opened 2026-12-07
S2 https://itunes.apple.com/us/rss/customerreviews/page=1/id=385816093/sortby=mostrecent/json (pages 1-10) and sortby=mosthelpful - Teen Driving Log 171 reviews - 2010-08 to 2026-07 - opened 2026-12-07
S3 https://itunes.apple.com/us/rss/customerreviews/page=1/id=699534935/sortby=mostrecent/json and mosthelpful (pages 1-10 each) - RoadReady US 944 unique reviews - 2017-10-09 to 2026-12-04 - opened 2026-12-07
S4 https://itunes.apple.com/us/rss/customerreviews/page=1/id=6748363429/sortby=mostrecent/json - RoadReady Ohio 60 reviews - 2025-09 to 2026-11 - opened 2026-12-07
S5 https://itunes.apple.com/us/rss/customerreviews/page=1/id=6759268978/sortby=mostrecent/json - GoTime 12 reviews - 2026-07-05 to 2026-12-05 - opened 2026-12-07
S6 iTunes RSS ids 6472604271 (Student Driving Log, 19), 1539941120 (Road Buddy, 15), 1378720308 (Modern Driving Log, 8), 6761863108 (PermitLog, 1) - opened 2026-12-07
S7 https://gotimelog.com, /faq, /road-ready-alternative - GoTime site, family sync, Pro covers family - undated, read 2026-12 - opened 2026-12-07
S8 https://drivemint.app - DriveMint site, QR transfer, no account - undated - opened 2026-12-07
S9 https://clockedlog.com - Clocked site (sync mock, privacy) - undated - opened 2026-12-07
S10 https://teenautolog.com - Teen AutoLog site, both parents one log - undated - opened 2026-12-07
S11 https://getlaneup.com - LaneUp site (almost no text in the fetched HTML) - undated - opened 2026-12-07
S12 https://itunes.apple.com/lookup?id=6759268978 / 6764368827 / 6759653709 / 6760084574&country=us - store descriptions of GoTime, Clocked, DriveMint, LaneUp (sync, QR, duplicates text) - listings current at 2026-12 - opened 2026-12-07
S13 F:\dev\readytoroll\readytoroll.html `mergeSyncData` (line ~1646) - project code, read for the sync merge rule - opened 2026-12-07
