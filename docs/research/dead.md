# The dead: teen driving log and family-driving apps that ended, went stale or decayed
Sonnet 5.5, 2026-12-07. About 30 pages and feeds opened (App Store listings and review feeds via fetch, store lookup API, NSW/Verizon/Wikipedia/trade press), 12 searches. web.archive.org is blocked for the fetch tool, so Wayback pages were not read (only the availability and CDX APIs via curl). Counts below from review feeds were tallied by the fetch summariser, not by me; treat them as approximate.

## Findings
F1. Real teen-log app shutdowns are rare and mostly not US: the clearest "dead log apps" are NSW's L2P (stopped being accepted 2024-02-29) and Licence Ready (2024-06-29), dropped by the regulator for a "single log book app model"; no reason given beyond that. Strength: single (S1 primary).
F2. Dead-app users got no export path: NSW says hours in dropped apps are moved to a paper log book at a Service NSW centre, by licence number; if the learner never entered a licence number (or got it wrong) the hours cannot be retrieved. Strength: single (S1).
F3. Hum by Verizon (OBD plug-in, teen speed alerts and location from 2016) ended 2025-12-31; history downloadable until that date, then deleted. Stated reason: Android Auto made the speaker pointless, plus "other factors". It was never a log app; no teen-specific reason given. Strength: some (S2, S3).
F4. State Farm Steer Clear is alive (72K ratings, 4.7) but removed the mentor's view of the driver's progress in v3.0.0 (2025-04-29), warned in v2.4.0 (2025-03-18). Drivers "can still share updates by email or text". Corrects any idea that it died. Strength: single (S4, primary version history).
F5. The commonest end state is decay, not closure: stale apps still in the store with live reviews. Teen Driving Log (2010, last update 2020-06-06, still reviewed through 2026), Safeway Driving Log (last update 2020-09), LBoard (last 2020-10), Drive Logger (last 2021-07), New Drive (last 2024-05, 7 ratings, 2.4), MNDriveLog (one release 2025-05, 0 ratings). Strength: pattern (S5-S10).
F6. The most common thing that kills trust in a log app is lost hours after an update or phone change. DriveitHOME (NSC, v1.0.4 2025-02-13): all 6 reviews are 1-2 stars, 5 of them about a logged record vanishing (16 to about 30 hours). Teen Driving Log: about 8 of 50 reviews report lost data, failed backup or emailed log not arriving. Safeway: "Deleted all my info half way through" (2016) and 2020 updates showing "undefined". Student Driving Logger: drives lost when the phone is off or the app drops. Strength: pattern (S5, S6, S8, S9, S11).
F7. A "living" app can fail the same way after a rewrite: RoadReady (about 21K ratings, 3.1 overall) shipped 3.4.0 (June 2026) and its latest 50 reviews (2026-11-07 to 12-04) average 2.1. About half cite sign-in loops, lockouts, missing reset codes; others cite hours jumping (5 to 125, 7 to 32), ads and no export. Reviewers say "Use paper" and "Get a notebook instead". Strength: some (S12 feed, S13 version notes; tallies by summariser).
F8. Free-then-paywall mid-use is a stated churn reason: LBoard locks after 14 drives and old logs stay locked until paid; 5 of 7 reviews cite it. Strength: single (S7 feed).
F9. Telematics/insurer teen products die for accuracy and rules, not low interest: Motability (UK) Drive Smart, launched 2025-09, mandatory 2026-04, scrapped 2026-05-15/22 after complaints of inconsistent feedback and confusing, strict rules. Steer Clear's current reviews carry the same complaint (false hard-turn and braking events, 50-score "garbage"; about 30 of 50 reviews). Strength: some (S14, S15).
F10. Apps that went from the stores without a notice: TrueMotion Family (pages "gone" per an Oct 2026 comparison; CMT bought TrueMotion in 2021), DriveScribe (Play removal Dec 2023, site down), Mama Bear (not in stores). All single secondary source, none verified on the store itself. Strength: single (S16).
F11. TeenSafe (FamiSoft) went offline in 2025-05 with no explanation after sister stalkerware apps leaked; stated reason none. It was a monitoring app, not a log, so a weak comparable. Strength: single (S17).
F12. What ended apps could not offer survivors is the same list: a way to get your own data out that works, per-drive detail the DMV accepts, two supervisors/two teens, and no sign-in dependency. Surviving apps with praise (Student Driving Logger 6.5K ratings 4.7; Teen Driving Log) win on: no sign-up, free or one-off fee, pause button, export that works, day/night and weather. Strength: pattern (S5, S11, S12).
F13. The market is flooding: from the store search, at least 14 teen-log apps were released 2026-02 to 2026-11 (GoTime, Clocked, DrivePath, Drivvy, JustDrive, DMV Driving Hours Log, Permy and others), most with under 10 ratings. Expect many to go stale in 2027-28 by the F5 pattern. Strength: single (S18 lookup API).

## Candidates
- Keep and market "your data stays yours": JSON/CSV export and import exist; add a visible "your hours are safe" line (backup-health exists, partly). A feature, F2 F6 F7 F12. Exists/partly.
- Guarantee an exit: print or export per-drive detail the DMV accepts even if ReadyToRoll disappears; mention in help that the file runs offline from a saved copy. Exists mostly (exports, prints); wording only. F2 F5.
- Make "no sign-in" a stated promise: no account means no lockout; RoadReady's top complaint is sign-in. Exists; say it on the landing text. F7 F12.
- Never build a free-then-lock paywall for old logs; if ever monetised, keep reading and exporting free. F8.
- Do not add a driving score from phone motion as a headline feature; the complaint rate against Steer Clear and RoadReady is high. Opt-in smoothness coaching exists and is device-only; keep it opt-in and avoid scores or parent-facing grades. F9.
- Import from other apps matters: families leaving dead or decayed apps need a way in. Teen Driving Log exports CSV/.xls (reviewers email spreadsheets), so a CSV import with column mapping would catch them. RoadReady import still blocked. F5 F6 F12. Not built.
- Mentor view without an account: Steer Clear removed mentor viewing; ReadyToRoll's read-only parent link plus approval already covers this. Exists. F4.
- Multi-teen and two-parent sharing (twins, co-parents): requested in Teen Driving Log, Student Driving Logger, New Drive reviews; profiles and sync exist. Exists. F12.
- Stop-timer reminder and pause: 4 Teen Driving Log reviews want a stop reminder; Drive Logger reviewers want a pause. Forgotten-start backfill and GPS gaps exist; a "still driving?" idle warning exists (5 min). Exists/partly.
- Offline copy of the app/instructions for the case the site disappears: add a short "if this site is ever gone" note with how to keep an exported file. F2 F5. Small.

## Detail
### Verizon Hum (S2, S3, S19, S20)
Plug-in OBD reader plus visor speaker; first shown 2015-01, released 2015-08-26 (Wikipedia). 2016 added location-based features marketed to parents of teen drivers; later speed alerts and geofencing; Hum X (2017-03, $15/month hotspot). Verizon announced 2025-10-01: Crash Response, Roadside Assistance, Vehicle Diagnostics, Location and WiFi ended 2025-12-31; billing stops then; driving history downloadable until then, then deleted. 9to5Google quotes the Android Auto rationale. Neither 9to5Google nor Droid Life pages gave reader comments (Droid Life shows "7 Comments", not readable). No store reviews exist for the app (the "HUM Driver" iOS listing is an unrelated rideshare app: do not confuse). So "what users said at the end" is not reachable for Hum. Verizon's FAQ page gives no reasons or dates.
### NSW L2P and Licence Ready (S1, S21)
Service NSW page: Roundtrip is the only accepted app ("single log book app model"); L2P ceased 2024-02-29, Licence Ready 2024-06-29. No export described; staff retrieve hours by licence number and enter a bulk entry in a paper book. Test-day tip: arrive an hour early if hours came from Licence Ready. Roundtrip's own latest 50 reviews (2025-03 to 2026-11): about 46 of 50 are 4-5 stars; one 2-star lost a trip when leaving the app before supervisor confirmation (2025-12); one 4-star calls the supervisor setup difficult and manual transfer from a paper book "a pain". No review mentions L2P or Licence Ready, so I found no user voice on the shutdown. Lesson: a regulator picking one winner killed two apps overnight for their users; US states have not done this, but a state endorsing one app (as Ohio did with a RoadReady variant per the brief) creates the same risk for others.
### State Farm Steer Clear (S4, S22)
Version history (store): 1.5.3 (2022-12-28) mentors see per-driver stats; 2.4.0 (2025-03-18) notified mentors they will lose access; 3.0.0 (2025-04-29) profile creation changed, mentors can no longer view progress; 3.1.1 adds trip export; 3.2.0 adds date/time stamps to exports. Latest 50 reviews (2026-05 to 2026-12): none mention mentors or removed features; about 30 complain of false hard-turn/accel/brake events, phone mount or rotation triggers, rural roads, and scores around 50; 5 are from parents; one parent wants a pause for store stops; quiz questions called vague by about 7. Other: five-hour requirement called too short.
### Teen Driving Log, NerdsGeeksGurus (S5, S23)
$1.99, released 2010-08, last update v2.7.5 2020-06-06, 160 ratings 4.3. 50 most recent reviews 2017-09 to 2026-07: 36 are 4-5 stars. Negatives: lost entries/backup failed (2018-04, 2019-06 "Phone died. All records LOST!!", 2019-11 update hid fields and reinstall erased the log, 2020-05 "support is nonexistent"); email export shows totals only so Texas and Washington rejected it (2019-01, 2019-04); no multiple drivers (2018-08, 2019-05, 2020-03); no GPS (2018-07, three reviews); forgot to stop timer (4). Praise: editable entries, skills/weather/roads fields, spreadsheet export "for driver's ed", printable record DMV accepts. It is the clearest case of a stale app still earning 5 stars because the data model is simple and local.
### DriveitHOME, NSC (S24)
Released 2023-07-02, v1.0.4 2025-02-13 (multiple child profiles), 6 ratings at 1.2. Reviews 2025-02-04 to 03-15: 5 of 6 report an update deleted the record (about 16, 16, 30 hours); one says "DO NOT USE- deletes data" and is moving to another app. The two weeks after the multi-profile update line up with all the loss reports (inference). NSC web page returned 403, so the app's current status and any NSC statement are not read.
### Safeway Driving Log, LBoard, Drive Logger, New Drive (S6-S10)
- Safeway Driving Log (2014, last update 2020-09-30): 24 reviews 2015-2026; 2015-16 scroll/stability breaks after iOS updates ("Great app until it stopped working"), 2015 "Promotional gimmick" (driving-school ad), 2020-09/11 updates left "undefined" on the log, 2023 "No linking" (a family lost a log), 2026 reset when switching to navigation. Last developer update 2020.
- LBoard (released 2018-11, last 2020-10-01): free tier locks after 14 drives, old logs stay locked until paid (5 of 7 reviews, 2020). One 2024-03 five-star. (My Safeway/LBoard attribution: the 24-review feed I fetched under id 926480447 mixed in a studying-app theme; its reliability is moderate.)
- Drive Logger (Ronan Furuta, 2020-09 to 2021-07, 16 ratings 4.1): reviewers 2025-03 "No pause"; cancelling a stopped drive deleted it. Reviewer asks night detection by time and location (ReadyToRoll has it).
- New Drive ($0.99, 2015-11 start, last 2024-05, 7 ratings 2.4): developer replies to 2018 reviews; nothing since.
### RoadReady decay (S12, S13)
v3.4.0 2026-06-18 UX redesign, then fifteen point releases in five months (login, logout, sign-up, ad placement, biometric sign-in added 3.4.11, "Notes limit raised to 300 characters" 3.4.14). Reviews: 25 one-star of 50; sign-in about 25 reviews; password reset/verification 4; changed hours 8; ads 7; export 3; "Life360 ad pulls user out of the flow". I found no article on a Life360 deal. Same app earlier (2022-24) was a stable maintained app, so this is a rewrite regression rather than abandonment.
### Others
- Motability Drive Smart (S14): CEO line "we have listened carefully to customer feedback"; also complaint pattern of strict rules. Not a teen product; use only for the scoring-backlash pattern.
- AXA Drive Coach (S25): Apple Watch driving score app removed from the App Store; no date or reason. ClearScore DriveScore closes 2026-12-03 (S26, search snippet only, not opened).
- TrueMotion Family, DriveScribe, Mama Bear: single-source (S16). DriveScribe's last Wayback capture via CDX for drivescribe.com is 2014 only; the site was not read.
- TeenSafe/FamiSoft (S17): TechCrunch reported 2025-05-19 the sister apps (Spyzie, Cocospy, Spyic) had gone dark; Malwarebytes (2025-05-22) says Teensafe's site is also down. No reason given.

### Conflicts and weights
- Searches repeatedly returned that no teen log app was "discontinued"; I believe this is mostly true for the US: the stale ones sit in the store rather than being delisted, so "died" cannot be seen from a delisting. The store lookup API's last-update dates are the best test.
- One earlier-report claim was checked and holds: Steer Clear mentor viewing removed v3.0.0, 2025-04-29.
- Reviewer weight: Teen Driving Log's lost-data reviews come from people who had logged for weeks or months; DriveitHOME's from parents with 16-30 hours already logged (high invested). Safeway's paywall reviews are early-use and low investment.

## Not reached
- web.archive.org pages (fetch tool blocks the host): drivescribe.com 2014 captures only; mamabearapp.com 2024-12-09 capture (to read the product before it went); apps.apple.com for DriveitHOME (no capture). Wanted: last live state of the dead apps.
- nsc.org/DriveitHOME (403): any NSC statement on the data-loss reviews.
- Reddit (not reachable); no thread-level voice on app shutdowns found.
- Google Play pages for dead apps (DriveScribe, Mama Bear) and Android review feeds: not opened.
- coverager.com ClearScore DriveScore closure: search snippet only.
- Hum reader comments (Droid Life "7 Comments") not readable; no first-party shutdown reasons beyond the 9to5Google paraphrase.
- Tally of every stale app on Google Play: not attempted.

## Sources
S1 https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/driver-and-rider-licences/driver-licences/learner-driver-licence/learners-driver-log-book-app - NSW government, L2P and Licence Ready dates, transfer steps - undated - 2026-12-07
S2 https://9to5google.com/2025/10/01/verizon-hum-shutting-down/ - Hum shutdown, dates, Android Auto reason - 2025-10-01 - 2026-12-07
S3 https://en.wikipedia.org/wiki/Hum_(system) - Hum history and teen features from 2016 - undated - 2026-12-07
S4 https://apps.apple.com/us/app/steer-clear/id1434324487 - Steer Clear version history (mentor view removed 3.0.0, 2025-04-29) - n/a - 2026-12-07
S5 https://apps.apple.com/app/id385816093 and https://itunes.apple.com/us/rss/customerreviews/page=1/id=385816093/sortby=mostrecent/json - Teen Driving Log listing and 50 reviews - 2017 to 2026 - 2026-12-07
S6 https://itunes.apple.com/us/rss/customerreviews/page=1/id=926480447/sortby=mostrecent/json - Safeway Driving Log reviews - 2015 to 2026 - 2026-12-07
S7 https://itunes.apple.com/us/rss/customerreviews/page=1/id=1441326063/sortby=mostrecent/json - LBoard reviews - 2020 to 2024 - 2026-12-07
S8 https://apps.apple.com/us/app/drive-logger-student-driver/id1533511069 - Drive Logger version history and reviews - 2020 to 2025 - 2026-12-07
S9 https://itunes.apple.com/search?term=teen+driving+log&entity=software&country=us&limit=30 - store lookup, last-update dates for about 30 apps - 2026-12-07 - 2026-12-07
S10 https://apps.apple.com/us/app/new-drive/id1058675322 - New Drive version history and reviews - 2015 to 2024 - 2026-12-07
S11 https://itunes.apple.com/us/rss/customerreviews/page=1/id=1535395757/sortby=mosthelpful/json - Student Driving Logger top 50 reviews - 2021 to 2026 - 2026-12-07
S12 https://itunes.apple.com/us/rss/customerreviews/page=1/id=699534935/sortby=mostrecent/json - RoadReady latest 50 reviews - 2026-11-07 to 12-04 - 2026-12-07
S13 https://apps.apple.com/us/app/roadready/id699534935 - RoadReady listing and 3.4.x notes - 2026 - 2026-12-07
S14 https://www.fleetnews.co.uk/news/compulsory-telematics-for-drivers-on-motability-scheme-dropped - Motability Drive Smart scrapped - 2026-05 - 2026-12-07
S15 https://itunes.apple.com/us/rss/customerreviews/page=1/id=1434324487/sortby=mostrecent/json - Steer Clear latest 50 reviews - 2026-05-16 to 12-04 - 2026-12-07
S16 https://driveautosight.com/teen-driving-apps-compared - comparison naming TrueMotion Family, DriveScribe, Mama Bear as gone - 2026-10-19 - 2026-12-07
S17 https://www.malwarebytes.com/ru/blog/news/2025/05/stalkerware-apps-go-dark-after-data-breach - FamiSoft sites offline - 2025-05-22 - 2026-12-07
S18 same as S9 (release dates 2026-02 to 2026-11 for new entrants)
S19 https://www.droid-life.com/2025/10/02/verizon-hum-to-be-discontinued-end-of-2025/ - Hum notice, feature list - 2025-10-02 - 2026-12-07
S20 https://www.verizon.com/support/hum-by-verizon-faqs - lists Hum devices as unsupported, no reasons - undated - 2026-12-07
S21 https://itunes.apple.com/au/rss/customerreviews/page=1/id=1171287648/sortby=mostrecent/json - Roundtrip Learner Logbook reviews - 2025-03 to 2026-11 - 2026-12-07
S22 https://apps.apple.com/us/app/id1434324487 - same as S4 (search listing)
S23 https://apps.apple.com/app/id385816093 - same as S5
S24 https://apps.apple.com/us/app/driveithome/id6449082985 and https://itunes.apple.com/us/rss/customerreviews/page=1/id=6449082985/sortby=mostrecent/json - DriveitHOME listing and 6 reviews - 2025-02 to 03 - 2026-12-07
S25 https://coverager.com/unfortunately-the-axa-drive-coach-is-no-longer-supported/ - AXA Drive Coach removed, no date - undated - 2026-12-07
S26 https://coverager.com/?p=254970 - ClearScore DriveScore closure, snippet only - 2026 - not opened
