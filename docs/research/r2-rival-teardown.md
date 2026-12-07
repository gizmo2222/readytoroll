# r2-rival-teardown
Sonnet 5.5, 2026-12-07. Pages opened: 6 App Store pages (full version history parsed from each), 6 iTunes lookups, 5 maker sites (gotimelog.com 4 pages, getlaneup.com, drivemint.app, clockedlog.com, teenautolog.com), 1 Google Play page, plus 2 iTunes lookups for Trajeo. Reviews: iTunes RSS "most recent", US store, iOS only: Student Driving Logger (SDL) 191 (2021-01 to 2026-11; 75 from 2026), GoTime 12, Clocked 1; DriveMint, LaneUp, Teen AutoLog return 0 reviews (1-4 ratings, no text). About 40 tool calls. Serves Q1, Q2, Q5, Q6.
Method caveat: RSS gives at most about 191 SDL reviews of 6,543 ratings, so counts are of a recent slice, not the whole. Keyword counts are regexes, loose by a few points; the SDL low-star list (59) I read in full and hand-tallied.

## Findings
F1. GoTime (Weekly LLC) is the only rival with a real base (393 ratings, 4.81, on iOS and Google Play 500+ downloads) and it ships a feature for almost every ReadyToRoll gap: 26 releases Jul to Dec 2026, Pro paywall on state forms, map, skill grades, themes. Its 12 newest reviews are 11 five-star and one four-star; 11 say simple or easy, 5 name RoadReady as what they left, 4 imported a RoadReady log. Strength: pattern (store page, version history, site, reviews). S1,S2,S3
F2. What one GoTime reviewer lists as the reasons it wins: switch drivers, weather and daylight from time and place, logs which licensed driver supervised AND which vehicle was used, real-time and backfill, still works when the screen goes dark, adjust a past drive, dashboard per driver. Vehicle per drive appears in this one review only and no listing mentions it. Strength: single. S2
F3. SDL, 191 reviews read: 61 mention ads (31%); of the 59 one- and two-star, 19 name ads and 27 name lost, unsaved, crashed or mid-drive-stopped drives (46%). 106 are four or five star and 43 of them say simple or easy; 14 name RoadReady as what they left. Praise is "no account, imports past drives, simple"; the complaint is ads and lost drives. Strength: pattern. S4,S5
F4. The SDL loss complaint is old and recurring: most of the 27 are from 2021-2022 (screen goes dark, app kicks out, timer resets; the 2026 count is 3 of the 12 low-star reviews), and those 2026 ones still say drives vanished (hours reset to 0 on 2026-08-18; "no logged drives" 2026-11-02). Its own release notes since Feb 2022 tell users to set "Always" location or the app must be open during the drive. Strength: pattern. S4,S5
F5. Ads are the SDL leaver trigger among long-time users and the remove-ads purchase does not always fix it: 4 of the 19 ad complaints say they paid and still saw ads or crashes (2022-2025). Strength: some. S4,S5
F6. Pause is a feature in 3 of 7 rivals (GoTime, DriveMint, SDL) and absent from ReadyToRoll. Evidence of value is thin: of 191 SDL reviews, 9 mention pause, 3 praise it (one says it gives one log per day, 2024-11, 2026-06), 3 are confused or hit it as a bug (timer "pauses on its own" 2026-05; "what the point of the pause button" 2026-01). GoTime removed it 2026-08-13 ("made tracking more complicated") and restored it 2026-10-10 with "that time comes off the drive"; none of its 12 reviews mention pause either way. Strength: some (mixed). S2,S4,S6
F7. Forgotten-stop recovery is now table stakes, solved in three ways: DriveMint pauses the clock from when you stopped moving after 10 minutes parked and saves a forgotten drive "at the last moment you were actually driving" (1.8.0, 2026-09-22); Teen AutoLog auto-saves after 10 minutes parked; GoTime nudges after a few minutes still (1.5.1) and in 2.3.2 made it easier to finish a drive you forgot to end. Clocked releases 1.2.1, 1.2.3, 1.2.5 are all about unfinished sessions (a running drive blocked new ones). ReadyToRoll already auto-stops at 10 minutes idle; whether it ends at the last moving fix is not confirmed here. Strength: pattern. S2,S6,S7,S8,S9
F8. Duplicate-drive flag is single-source: only Clocked ships it ("if parent and teen both log the same drive, helps catch possible duplicates"). GoTime handles the same problem as merging two driver profiles (2.0.1) and fixed a duplicate profile created offline that made drives look lost (1.5.2, 2026-08-14). Strength: single (plus an adjacent GoTime fix). S3,S8
F9. The shared pain of one-phone-only is real in the free leader: 3 SDL reviews (2025-02, 2025-09, 2026-10) say two parents cannot share one log; a fourth asks for a second learner. Rivals answer with accounts or links: GoTime family groups, Clocked sign-in sync, Teen AutoLog share by email, LaneUp parent dashboard, DriveMint QR transfer between phones with no account, Trajeo+ share. Four of seven rivals let a parent start and log a drive from the parent's own phone. ReadyToRoll's parent link is read-only except per-drive approval. Strength: pattern. S1,S4,S8,S9,S10,S11,S12
F10. Form coverage claims: DriveMint "43 states and DC" (the 1.8.0 note says 44) filled in, Pro; LaneUp names NC DL-4A, CA, TX, FL, NY, VA, OH, PA; GoTime Pro fills "official forms" and its own site sorts the 51 into 14 with a state log form, 14 signed form, 10 signed in person, 13 any log (checked on state sites, Oct 2026). Of those 14 state-log states, ReadyToRoll prints OH, MN, IN and TX (4); the other ten are ME, VT, NV, CO, KY, WV, MD, DE, NC and DC. ReadyToRoll also prints CA and FL, which GoTime lists as any log and signed form. Strength: some (one maker's classification, not checked by me). S3,S13
F11. Paywall shapes in the field: GoTime Pro $3.99/month or $19.99/year (one purchase covers the family); one reviewer says they paid about $20 for the filled form though "you can fill it out yourself for free". Clocked $4.99 one-time for PDF export. DriveMint form export in Pro plus a "leave a tip" that unlocks nothing (1.8.1). Teen AutoLog first 5 hours free, then a one-time unlock, printout always free. Trajeo+ subscription after drive 10. LaneUp free. Strength: pattern. S2,S3,S8,S9,S10
F12. At least two rivals state "no scores" as a selling point (Teen AutoLog: "This is a log, not a judge"; DriveMint: no tracking), while LaneUp ships hard-brake detection and a safety score on its feature list (1 rating) and RoadReady's score is its #2 complaint (voice-paid-logs F2). Strength: some. S9,S10,S11
F13. Translation is a new rival lever: Teen AutoLog went from first release (2026-11-06) to 16 languages in 4 weeks (14 versions, mostly one language each); DriveMint added full Spanish including all 50 states' notes (1.0.4, 2026-06-04); SDL added kilometers (3.1). US printouts stay English "because it goes to your state's DMV". ReadyToRoll is English only. Strength: some (2 apps with Spanish, one with 16). S7,S9,S14
F14. Screen-off GPS is native-only and every rival that works that way hands the burden to the user: SDL tells users to set "Always" location in every release since 2022; GoTime "miles keep counting with screen off" since 1.5.0 and warns when location is off instead of showing 0 miles (2.3.2); Teen AutoLog "keeps recording with the screen locked" and lets the parent start from the passenger seat; LaneUp "background GPS"; DriveMint and Clocked take opposite positions (route never saved; Clocked reads location only once at the start). The Clocked/DriveMint stance is the privacy answer to the screen-off problem. Strength: pattern. S2,S5,S8,S9,S11,S14
F15. A driving school recommends SDL: "we recommend this app to every student that signs up" (2026-06-22). Another reviewer calls a log "approved" by a driving-ed school. Discovery by school is real for the free leader. Strength: single. S4
F16. Heat map: only SDL ships a heat map of most frequented routes; 3 of 191 reviews praise a map. A parent (2026-07-30) uses the map to see "areas we need" to practise. GoTime Pro and Teen AutoLog show a map per drive; none rival ships a route-coverage view beyond SDL. Strength: single. S4,S5
F17. Support speed is a retention lever for small makers: a GoTime reviewer got a direct reply from the founder after feedback; reviewers of SDL who paid for ad removal and heard nothing wrote one-star reviews (2023-10, 2024-09). Strength: some. S2,S4
F18. Own-data admissions: GoTime 1.5.2 (2026-08-14) says an offline open could create a duplicate driver profile so drives "appear to be missing"; it fixed it within a day. Even the praised new entrant ships a lost-hours scare, so local-first storage is a claim worth keeping. Strength: single. S2
F19. Cadence and age: SDL is 4+ years old, 25 releases, but 2023 to 2025 had 7 notes of mostly bug fixes (2.3.1 to 3.0); 2026 has 9 (since Feb). The free leader has restarted shipping because RoadReady fell. Strength: some. S5

## Candidates
1. Pause and resume on a live drive, with the paused time removed from the total, plus a 10-minute parked auto-pause. Absent. Needs only the existing timestamp model. F6, F7. Not a strong ask: confirm before building.
2. Forgotten-stop recovery: end the drive at the last moving fix, not the moment the prompt fires, and say so in the saved drive. Partly (10-minute auto-stop exists; check the end time rule). F7.
3. Vehicle per drive (a small saved list, picked at start like supervisors). Absent; no code mentions it. One review only, but parents with two cars or a driving school car want it; cheap beside the supervisor chips. F2.
4. Duplicate-drive warning on import, sync merge and manual entry when a new drive overlaps an existing one by more than half. Absent; single rival but ReadyToRoll has three ways in. F8, F18.
5. A "what to bring to the DMV" panel for all 51 jurisdictions: state log, signed form, signed in person, any log, notary needed, form number, link. Partly (six forms printed, generic record elsewhere). Text and links only, no forms to reproduce. Use GoTime's 14/14/10/13 split as a checklist to verify, not as truth. F10, F11.
6. Add the ten missing state-log forms in this order by drive count of the state: NC, MD, CO, KY, DE, WV, NV, VT, ME, DC. Partly. NC DL-4A is named by three rivals. F10.
7. Parent logs a drive from the parent link (start, stop or backfill) and the teen approves. Partly (parent approves per drive today). Four rivals have a second-phone logger. Needs a design: the parent link is read-only by decision. F9.
8. Spanish interface strings first (also each state's rule notes), English printouts. Absent. F13.
9. A "no scores, no grade" line on the coaching card and in Help, copying "a log, not a judge". Partly (coaching has no score). F12.
10. Heat map or "roads we have not driven yet" view from stored routes, for parents planning practice. Partly (routes and replay exist). Single rival. F16.
11. Keep local-first and say it: "your hours live on this phone, the export is the backup". Exists (backup-health). F3, F4, F18.
12. Do not build: a lock-screen timer or Live Activity (native only; GoTime and DriveMint have it, a PWA cannot), a home-screen widget, seasonal games and a paywall. Not needed to meet the questions asked. F1, F11.

### Feature table (rival feature, who ships it, ReadyToRoll status per brief.md)
See Detail. Features at least two rivals ship that brief.md does not list: pause (GoTime, DriveMint, SDL), screen-off recording (GoTime, Teen AutoLog, LaneUp, SDL), Lock Screen or Live Activity (GoTime, DriveMint), parent logs from own phone (GoTime, Clocked, Teen AutoLog, DriveMint by QR, LaneUp), other-app PDF or paper import (GoTime, Acrux, Teen AutoLog as totals with proof), translations (Teen AutoLog, DriveMint), account deletion in app (Clocked, Teen AutoLog), forms by notary or signature rules (GoTime, Teen AutoLog, DriveMint, LaneUp).

## Detail
### Rival cards (iOS listing, current at 2026-12-07)
| App | Maker, first release | Ratings | Current | Price | Platforms |
|---|---|---|---|---|---|
| GoTime | Weekly LLC, 2026-02-23 | 393, 4.81 | 2.3.4, 2026-12-02 | free log; Pro $3.99/mo or $19.99/yr | iOS, Google Play (500+) |
| Student Driving Logger | Akash Pulinthanathu, 2020-10-15 | 6,543, 4.67 | 3.3.3, 2026-11-09 | free with ads; remove-ads IAP | iOS |
| DriveMint | IOup LLC, 2026-04-07 | 4, 5.0 | 1.8.2, 2026-10-07 | free log; Pro forms; Pro multi-profile one-time; tip | iOS, Android |
| LaneUp | Jorvik Labs, 2026-06-17 | 1, 5.0 | 1.1.54, 2026-06-17 (one release) | free | iOS, Google Play |
| Clocked | Gift With Bear, 2026-05-15 | 2, 5.0 | 1.2.7, 2026-09-24 | free log; PDF $4.99 once | iOS |
| Teen AutoLog | Greyson Lynn, 2026-11-06 | 1, 5.0 | 1.11.3, 2026-12-05 | 5 hours free, one-time unlock | iOS, Google Play |
| Trajeo (learner log) | individual, 2026-05-30 | 0 | 1.0.8, 2026-09-18 | 10 drives free; Trajeo+ subscription | iOS |
The other "Trajeo" (Emmanuel Lemal, 6775837698) is a French bicycle tracker, unrelated; the learner log is "Learner Driver Log: Trajeo".

### Feature matrix (P present, - not stated; evidence is the listing, site or release notes; none of the three smaller apps have reviews to cross-check)
| Feature | GoTime | SDL | DriveMint | LaneUp | Clocked | Teen AutoLog | Trajeo | ReadyToRoll |
|---|---|---|---|---|---|---|---|---|
| Pause and resume | P (back 2.0.0) | P | P (+ 10 min auto) | - | - | auto-save after 10 min parked | - | absent |
| Forgotten-drive recovery (stop) | prompt, edit end time, easier finish 2.3.2 | back button confirm (3.0) | saved at last moving moment | - | unfinished-drive resolve 1.2.1-1.2.5 | 10 min auto-save | - | partly (auto-stop 10 min) |
| Forgotten-start backfill | P | P (hours not miles at first) | P | P | P | P | P | exists |
| Duplicate-drive flag | merge of two driver profiles only | - | - | - | P | edits and deletes sync | - | absent |
| Vehicle per drive | one review says P | - | - | - | - | - | - | absent |
| Supervisor per drive | P (list, invite) | typed each time (review 2026-04) | P | P (+ Bluetooth auto-detect) | - | P with licence no. | note only | exists |
| Multi-driver (teens) | P | no (review 2025-02) | Pro, one-time | P | - | P | Trajeo+ | exists (profiles) |
| Two parents, one log | P (family group) | no (3 reviews) | QR transfer | P | P sign-in sync | P by email | Trajeo+ | partly (sync; parent link read-only) |
| Form states | Pro, 14 state-log states claimed | PDF only | 43 states + DC (Pro) | 8+ named | generic PDF | printout, "form's own columns" where state has one | PDF/CSV | 6 forms + generic |
| Import | RoadReady and any PDF, scanned log, 2.2.2 | own export/import (3.0) | own backup file, QR | - | - | totals plus proof photo | - | JSON/CSV + starting hours |
| Background or screen-off GPS | P (1.5.0) | needs "Always" location | optional GPS, new engine | P | no routes | P | none | absent (PWA) |
| Live Activity / Lock Screen | P (1.3.0, start from lock 1.6.2) | - | P (1.6.0) | - | - | - | - | absent (PWA) |
| Widget | - | - | P | - | - | - | - | absent |
| Route map | Pro | P + heat map | no, never saved | P | no | P | - | exists |
| Score / hard brake | no | no | no | P (score) | no | "no scores" | no | opt-in on-device, no score |
| Account needed | parent only | none | none | account | sign-in | account | none | none |
| Price gate | state form, map, skills, themes | ads | state form | none | PDF | after 5 hours | after 10 drives | none |
| Reminder | 8 PM nudge skips evenings already logged (1.6.3) | - | - | curfew warnings | - | - | - | exists |
| Languages | EN | EN (km) | EN, ES | EN | EN | 16 | EN/FR | EN |

### Release-note timelines
GoTime (25 versions on the page, 2026-07-09 to 2026-12-02): 1.3.0 Lock Screen and Dynamic Island (Jul 9); 1.4.0 session sync across devices, support form, PDF polish (Aug 7); 1.4.1 PDF import from any app (Aug 9); 1.5.0 titles, pause removed, miles count with screen off (Aug 13); 1.5.1 idle nudge, large text (Aug 14); 1.5.2 duplicate-profile fix (Aug 14); 1.6.0 sync across devices, offline, night hours count toward total (Aug 19); 1.6.2 start from lock screen, history by day (Aug 21); 1.6.3 parked car no longer adds distance (drift), reminder skips (Aug 26); 2.0.0 pause back, supervisors list, state-specific questions (MI, IA, DC steps) (Oct 10); 2.0.1 link a parent and teen by code, offer to combine two logs (Oct 12); 2.1.0 Skills tab, Halloween game (Oct 21); 2.2.0 Pro (Oct 31); 2.2.2 PDF import patched for big logs (Nov 4); 2.3.2 forgotten drive finishing, "location off" warning instead of 0 miles (Nov 20); 2.3.3 Turkey Trot game (Nov 24).
Pattern: roughly one named feature per week; half are things reviewers asked for; GoTime found and fixed its own distance drift (parked phone adds miles), which ReadyToRoll's 5 m filter and GPS gap handling already address.
SDL (25 versions): 1.5 (2022-02) background GPS; 2.0 PDF (2022-08); 2.2 prevents loss (2022-08); 2.4 multi-page PDF (2024-04); 3.0 import/export, ads bug, back-button confirm (2025-06); 3.1 km (2026-02); 3.2 night goal ring, heatmap (2026-03); 3.2.1 night drives detected automatically (2026-05); 3.3 PDF with weather and notes, VoiceOver (2026-06). The one year of "bug fixes" notes (2023-2024) matches the reviews about dropped trips.
DriveMint (6 notes on page, 2026-06 to 2026-10): 1.0.4 Spanish (Jun 4); 1.0.5 multi-profile Pro one-time (Jul 3); 1.6.0 widget, Lock Screen, finish-date projection, real sunset, backup (Jul 16); 1.8.0 forms 44 states, on-phone signature (blank where a notary must witness), auto-pause, forgotten-drive recovery, Minnesota and Oregon hours fixed (Sep 22); 1.8.1 tip jar (Sep 25).
Clocked (9 notes): rules corrected for MO, OK, SD, VT, WI (Jun 3); unfinished-drive fixes (Jul 14, Jul 24, Aug 20); PDF unlock (Sep 4); account deletion (Sep 24).
Teen AutoLog (14 notes in 30 days): all but three are one new language; 1.8.2 fixed Washington's supervising-driver rule; 1.2.0 fixed a manual same-time entry being saved as 24 hours.
LaneUp: one release in six months ("level 1 to level 2" share), site says 42 hours milestone; stale after launch month.
Trajeo (learner log, 3 notes known): subscription gate at drive 11, local-only.

### SDL review tally (191 reviews, 2021-01-29 to 2026-11-18; 5 star 77, 4 star 29, 3 star 26, 2 star 16, 1 star 43; by year 2021 18, 2022 24, 2023 10, 2024 28, 2025 36, 2026 75)
| Theme | All 191 | 1-2 star (59) | 2026 (75) |
|---|---|---|---|
| Ads | 61 | 19 | 27 |
| Lost, unsaved, crashed, stopped mid-drive | 41 | 27 | 7 |
| Simple or easy (any star) | 51 | 3 | - |
| Names RoadReady | 16 | 2 | 12 (all but one say SDL is better) |
| Pause | 9 | 1 | - |
| Export, share, print, backup | 17 | 5 | 4 |
| Multi driver, two parents, share | 13 | 6 | - |
| DMV or state accepted | 6 | 4 | - |
| Paid price or credit card | 17 | 7 | - |
| Manual or past drive | 19 (loose) | 8 | - |
Count notes: "lost" regex is loose; hand count of the 59 low-star reviews gave 27 about lost or unsaved drives. Of 12 low-star reviews in 2026: 5 ads, 3 lost drives, 1 DMV did not accept it (Nevada), 1 cannot share, 1 asks for manual input of 6 prior drives, 1 says it asks for a credit card to save ("sketchy"). 2 of the 106 four- and five-star reviews mention a missing feature (delete a drive; select drivers).
Quotes: "I don't have to get an account." (2026-08-03, five star). "it atleast doesn't delete your hours" (2026-07-26). "Not state certified by Nevada DMV" (2026-09-04, one star). "we recommend this app to every student" (2026-06-22).
Who is speaking: the 14 RoadReady leavers are almost all parents; ad complaints include a parent who objected to ad images shown to a teenager (2025-12). The one DMV complaint in 2026 is one review; compare voice-paid-logs F10.

### GoTime review tally (12 reviews, 2026-07-05 to 2026-12-05, all on iOS)
11 five-star, 1 four-star. Mentions: simple or easy 11; RoadReady switchers 5; imported a log 4; multi-driver or supervisors 4; screen-off or lock-screen behaviour 4 (one on 1.2.4 says distance counts only with the screen lit, fixed by 1.5.0); form price 1; ads 1 (to say none); lost data 0; bugs 0; pause 0; vehicle 1. The founder replied by email to one reviewer. Reviews of GoTime on Google Play not read. Warning: 12 reviews, young app, one is non-serious ("Kosher approved") and one praises a mini-game.

### Other review reads
Clocked: 1 review (2026-07-15, five star): replaced a state PDF log with the app; "I monitor total hours". DriveMint, LaneUp, Teen AutoLog: no text reviews on the iTunes feed.

### GoTime state-form taxonomy (their site, "checked October 2026")
14 jurisdictions state log (ME, VT, MN, NV, IN, OH, CO, KY, WV, MD, DE, NC, DC, TX); 14 signed form (their site lists NY, MT, NH, SD, PA, NJ, CT, AZ, KS, TN, OK, AL, FL, NE); 10 signed in person (AK, WA, ID, IL, IA, MO, VA, MS, GA, SC); 13 any log (ND, WI, MI, RI, MA, OR, WY, CA, UT, NM, AR, LA, HI). Disagreement: Virginia is "signed in person" there, while brief.md carries a Virginia form print as blocked and LaneUp names a VA form. I could not check the VDOE page; treat Virginia as unknown. GoTime also lists "needs a notary" for AZ, FL, HI.

### Pricing and data claims
GoTime Pro includes a one-purchase-per-family claim ("Every parent and supervisor who shares the teen's log gets Pro"). GoTime's site claims "encrypted in transit and at rest" (not end to end) and that only the supervising parent needs an account.

## Not reached
- GoTime on Google Play: reviews, version history (page returned; rating count not parsed). Wanted: Android review themes.
- RoadReady export format (still blocked); the GoTime import steps page says a RoadReady "Supervised Driving Log (Affidavit Report)" PDF is read, which names the format family but gives no columns. Wanted: example PDF.
- Virginia VDOE guide (403). Wanted: whether Virginia has a log form.
- Student Driving Logger Android: does not appear to exist. Full 6,543 ratings (RSS caps near 191 reviews).
- Reviews text for DriveMint, LaneUp, Clocked (beyond 1), Teen AutoLog, Trajeo: none public.
- Reddit threads on these apps (403 from here).

## Sources
S1 https://apps.apple.com/us/app/gotime-teen-driving-log/id6759268978 - App Store page (lookup + 25-version history) - 2026-02-23 to 2026-12-02 - opened 2026-12-07
S2 https://itunes.apple.com/us/rss/customerreviews/page=1/id=6759268978/sortby=mostrecent/json - GoTime 12 reviews - 2026-07-05 to 2026-12-05 - 2026-12-07
S3 https://gotimelog.com (and /road-ready-alternative, /faq, /driving-log-forms-by-state) - maker site, pricing, state form taxonomy, import steps - 2026-10 - 2026-12-07
S4 https://itunes.apple.com/us/rss/customerreviews/page=1/id=1535395757/sortby=mostrecent/json (pages 1-10) - Student Driving Logger 191 reviews - 2021-01 to 2026-11 - 2026-12-07
S5 https://apps.apple.com/us/app/id1535395757 - Student Driving Logger page and 25-version history - 2022-02 to 2026-11-09 - 2026-12-07
S6 https://gotimelog.com/faq - pause during drive, forgotten-end handling - 2026 - 2026-12-07
S7 https://apps.apple.com/us/app/id6828791255 - Teen AutoLog page, 14-version history - 2026-11-06 to 2026-12-05 - 2026-12-07
S8 https://apps.apple.com/us/app/id6764368827 and https://clockedlog.com - Clocked page, 9 notes, FAQ - 2026-05-15 to 2026-09-24 - 2026-12-07
S9 https://teenautolog.com - maker site ("a log, not a judge", 16 languages, Google Play) - 2026-12 - 2026-12-07
S10 https://apps.apple.com/us/app/id6759653709 and https://drivemint.app - DriveMint page, 6 notes, site (Android, QR transfer, no account) - 2026-04-07 to 2026-10-07 - 2026-12-07
S11 https://apps.apple.com/us/app/id6760084574 and https://getlaneup.com - LaneUp page, one release, site (Bluetooth supervisor, parent co-sign) - 2026-06-17 - 2026-12-07
S12 https://itunes.apple.com/lookup?id=6774171035 - Learner Driver Log: Trajeo (iOS listing) - 2026-05-30 to 2026-09-18 - 2026-12-07
S13 https://play.google.com/store/apps/details?id=com.gotimelog.app - GoTime Google Play, 500+ downloads - 2026-12-07
S14 https://itunes.apple.com/lookup?id=6759653709 (and Spanish note in DriveMint 1.0.4) - 2026-06-04 - 2026-12-07
