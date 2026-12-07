# Direct paid/free log apps: price, changelog, counted review themes
Sonnet 5.5, 2026-12-07. Pages opened: 15 (8 App Store pages, 5 maker sites, mwm.ai, justuseapp forum) plus 1 HN item.
Feeds read: iTunes lookup for about 25 apps; iTunes RSS reviews for 13 apps (about 1,550 reviews, read or keyword-counted).
Web searches: 6; HN Algolia queries: 4. About 45 tool calls. Serves Q1, Q6.
Method caveat: iTunes RSS returns at most 500 reviews per sort, US store only, iOS only. Keyword counts are regex
tallies over title plus body, so loose (they over- and under-count by a few points); each is "mentions", not a hand-coded label.

## Findings
F1. RoadReady (Safe Roads Alliance) collapsed after its v3.4 overhaul of 2026-06-18: of its 500 newest US reviews
    (14 Aug to 4 Dec 2026) 361 are 1-star, 57 2-star, 41 3-star, 18 4-star, 23 5-star (84% are 1-2 star). Store average 3.06 over 21,018
    ratings. Previous release before it was 3.3.3 in Jan 2024. Strength: pattern (500 reviews, version history, mwm.ai, search hit). S1,S2,S3
F2. The RoadReady complaint themes, by mentions in those 500: sign-out, password, MFA, sign-up or invite trouble 180 (36%); drive score or
    "hard brake / fast acceleration" complaints 102 (20%); lost, wiped or altered hours about 95 (19%); ads 53 (11%); manual or past-drive
    entry friction 47 (9%); "use paper, a notebook, Notes or a spreadsheet instead" 41 (8%); no support reply 29 (6%). Strength: pattern. S2
F3. Losing logged hours is the leaver trigger, and the app's own login or migration causes it, not the driving. Examples: "had 41/50 hours"
    gone after sign-out (2026-08-31); 7 to 32 hours after one drive moved to 12 hours (2026-11-23); 31 hours logged in 10 minutes
    in a shop (2026-11-19). Several reviewers say they copied the hours onto paper and deleted the app. Strength: pattern. S2
F4. Drive scoring is hated when it is wrong. RoadReady and RoadReady Ohio reviewers report a constant "2/10 acceleration, 2.3 per mile"
    whatever they do, teens "graded terrible while driving smooth"; 11 of 60 Ohio reviews and 102 of 500 main-app reviews raise it. Strength: pattern.
    Implication for B35 coaching (exists, opt-in, on-device): keep it a private tip, never a score or per-mile rate. S2,S4
F5. The 2026 wave: at least 13 new iOS teen-log apps launched Feb-Nov 2026 (GoTime 2-23, Student Driving Recorder 2-24, Permivia 3-18, DriveLogs 4-1,
    DriveMint 4-7, PermitLog 4-13, DashLog 4-28, Clocked 5-15, DMV Driving Hours Log 5-19, LaneUp 6-17, Driving Log Teen Permit 8-22, Odo 9-2,
    Permit Hours 11-8). Almost all are free to start, offline-first, sunset-based night split, with state forms or PDF as the paid hook.
    Most have under 15 ratings. Only GoTime (393 ratings, 4.81) has real traction. Strength: pattern (store lookups). S5
F6. What gets paid for is the state form PDF, not logging. One-time unlocks: PermitLog $4.99, Clocked $4.99, DriveLogs $4.99 (after 2 free hours),
    DriveMint $5.99 (forms, parent signature, extra profiles). Subscriptions: GoTime $3.99/mo or $19.99/yr (family-wide); DMV Driving Hours Log
    weekly $2.99 to lifetime $39.99. Strength: pattern. S6-S11
F7. Free apps with ads keep users who want "simple": Student Driving Logger (4.67 over 6,543 ratings, ads, remove-ads IAP) has 41 of 75 2026
    reviews at 5 stars; 25 of 75 say easy or simple, 27 mention ads (mostly "too many", still 4-5 stars), 14 name RoadReady as what they left. Remove-ads
    price in reviews rose $0.99 (2022) to $1.99 (2024-25) to $3.99 (2026 listing). Strength: pattern. S12
F8. Praise is for "just works, no account": "no sign-up required", free, backfill past drives, switching drivers, import. GoTime's reviewers
    (5 of 12 are RoadReady leavers) single out: imports RoadReady's PDF, multi-driver switching, backfill, Lock Screen Live Activity, no location
    needed, parents log to the same log, and developer support that fixed one family's account within emails. Strength: some (GoTime 12 reviews, SDL, mwm).
    S13,S12
F9. No-account and offline are now explicit marketing against RoadReady: DriveMint says it was built because RoadReady "would not install on our phones";
    LaneUp, Clocked, DMV Driving Hours Log, PermitLog all lead with "saved to your phone first". ReadyToRoll already is no-account and offline. S7,S14
F10. State acceptance burns reviewers: "Not state certified by Nevada DMV, had to transcribe hours onto a paper" (SDL, 2026-09-04); "the BMV would not
    accept this format" (Student Driving Log, 2026-11-24); Washington wanted a hard copy (Teen Driving Log, 2019); "DMV requires actual start-stop times, 5-minute
    intervals" (1-star, 2026-07). Competitors answer with form fill-ins (DriveMint 43 states + DC, GoTime Pro, LaneUp NC/CA/TX/FL/NY/VA/OH/PA, PermitLog IN/FL).
    ReadyToRoll fills six states. Strength: pattern. S12,S15,S8
F11. A $1.99 paid app abandoned in June 2020 (Teen Driving Log, v2.7.5) still collects 5-star reviews in 2025-26 ("must have for a very cheap price"),
    for: who accompanied, weather, skills taught, simple start/stop, easy correction, a reminder every 10 drives to email the log. Its failures: no backup
    when the phone died (2019), no print for a state wanting hard copy. Strength: some (171 reviews). S16
F12. Makers change prices and rules fast and learn in public: PermitLog 1.2-1.6 (Jul-Aug) re-keyed 8 states, fixed AL, OR, ND, NC hours, WI holding, added a "Pricing review";
    DMV Driving Hours Log added a lifetime plan and trial (1.1.0, Sep 1) and Family Sharing (Nov 6); GoTime pulled the pause button (Aug 13) then brought
    it back (Oct 10) and turned on Pro on Oct 31 after free route maps. Rule errors found by makers imply STATE_REQS drifts. Strength: some. S8,S6,S9
F13. GoTime cadence is the one to read: 26 releases in 5 months, half of them features users named (cross-device sync Aug 19, supervisor list and linking codes Oct,
    Skills tab Oct 21, seasonal themes, a Halloween game, Turkey Trot game). Reviewers called the Halloween game "FUN". Gamification is landing with families. Strength: single (one review) on fun; pattern on cadence. S6,S13
F14. Complaints about free-log apps that ReadyToRoll would still lose on today: (a) screen-off GPS: a PWA cannot do it, and "only tracks distance when screen lit" is a
    GoTime review gripe too; (b) no Lock Screen / Dynamic Island timer; (c) no App Store listing, so no search discovery; (d) form coverage 6 states vs 40+. Strength: some. S6,S12,S5
F15. Unreliable evidence: mwm.ai says RoadReady's net satisfaction rose from -84 (Dec 2025) to -2.4 (Nov 2026). That conflicts with the RSS monthly averages (1.33
    Aug, 1.76 Sep, 1.87 Oct, 1.98 Nov stars). I believe the RSS numbers; they show a slow recovery from a very low point, still far worse than 3.06. Strength: single. S3,S2

## Candidates
- C1. Never ship a drive score. Keep B35 coaching private, opt-in, counts only; add the reviewer language to its explanatory copy ("not a grade"). (F4) exists (partly: coaching card)
- C2. Print-form coverage: add more states, or a "your state's rule and where to get its form" sheet for the rest, with the honest line "check your DMV accepts this". (F10) partly (6 forms plus generic)
- C3. Put a "does my DMV accept this?" check at the print step: show the state form name and a one-tap "send me the blank state form" link. Cheap answer to the Nevada/BMV/WA stories. (F10) partly
- C4. Importer for RoadReady PDF or CSV and for scanned or photo paper logs; GoTime and DMV Driving Hours Log both lead with it. Still blocked on a public RoadReady sample; look for a user-posted PDF. (F8, F5) new; brief says blocked
- C5. Lost-hours insurance as a headline: "your hours live on your phone and in a file you hold" with a visible Export/backup button on home. Exists (backup-health line, JSON/CSV); make it a marketing claim for RoadReady leavers. (F3, F9) exists
- C6. Landing/page text aimed at RoadReady leavers: no account, no ads, no sign-out, imports. Leavers search "RoadReady alternative". (F1, F8) new
- C7. Do not build: ads, MFA or account required for a log, a monthly subscription for a PWA, weekly pricing. (F2, F6, F7)
- C8. Reminder at the start of a drive, "we forget to press start": exists (nudge, backfill, forgotten-start). Check that the reminder fires from the home screen too. (F2, one 5-star "alert me" review) exists
- C9. "Which supervisor and which car" fields: GoTime reviewers value vehicle plus supervisor per drive. Supervisors exist; vehicle per drive not in the brief. (F8) partly
- C10. Seasonal or playful touches (themes, small mini game) are named in GoTime reviews; milestones and confetti exist. Low priority. (F13) partly
- C11. Exact start/stop times in the printed log, not rounded to 5 minutes (a 1-star reason). Check the generic record and forms print real start times. (F10) check
- C12. Free-to-use stance is the opening: all competitors gate the state form behind $5-$20. Keep the form free in the six states, and say so. (F6) exists

## Detail

### RoadReady (iOS id 699534935, Safe Roads Alliance, free, ads, endorsed by state agencies)
Store 3.06 over 21,018 ratings (lookup 2026-12-07). Version page: 3.3.3 (2024-01-09), then 3.4.0 on 2026-06-18, 3.4.1 Jun 21, 3.4.2 Jun 25,
3.4.3 Jun 30, ... 3.4.8 Jul 31 (hours calculation accuracy, new Save button), 3.4.10 Aug 8, 3.4.11 Aug 13 (logout fix, Face ID added),
3.4.12 Aug 19 (signup fixes), 3.4.13 Aug 21 (ads), 3.4.14 Sep 23 (5-min minimum gap, 300-char notes), 3.4.15 Sep 30, 3.4.16 Nov 18 (ad takeover fixes, "Tutorials and Resources").
So 17 builds in 5 months, 5 of them about login, signup or ads.
Newest 500 reviews (2026-08-14 to 2026-12-04): ratings 1:361, 2:57, 3:41, 4:18, 5:23. By month (count, mean stars): Aug 265 (1.33); Sep 112 (1.76); Oct 60 (1.87); Nov 61 (1.98).
Mentions in Aug vs Nov: login 83 of 265 vs 25 of 61; lost hours 39 vs 3; score 29 vs 11; ads 14 vs 9. Hours-loss complaints faded after 3.4.11-3.4.12; ads and score remain.
Most-helpful 500 (mostly Jun-Aug 2026, 164 of them older, 2018-2026): older reviews already mixed: State Farm interstitials since 2018, weather and road type
"wrong 90 percent of the time" (2019), "State of Colorado pushes this app but it isn't up to par ... no new version in 2 years" (2021), a 2024 logout that lost 45 hours.
Weighing: long-time families ("my 3rd child", "using since 2023") say the new build is worse than the old one; many say they only stay because the state or school told them to
("came state recommended", "only using it because we have to"; 12 mentions). Those are captive users, not fans.
Short quotes (S2): "I would've been better off writing out my times"; "Just use a stopwatch and Google Sheets"; "Stick with the paper log".
Praise that survives (44 of 500 mention easy, helpful or love, 34 of them still 1-2 star): easy to use when it works; manual and live drives; weather and road type fields; "recognizes your mistakes, tells what to work on" (one 5-star).
Some wanted: CarPlay (4-star), a note for potholes or other drivers causing a hard brake (3-star), alert when you forget to start (5-star), do not cap drives at 19 min (5-star).
Cheating worry: one 2-star says kids can start a drive on a bus or when someone else drives (3 of 500 mention faking). Parent approval (B37) exists.
mwm.ai: written reviews average 1.4 over 4,708 reviews; trust index 51/100; reads as the outlet's own scoring, not primary (S3).
Forum (justuseapp, post 4 months old): a family asked how to get a log back after the update; the only reply is generic and unconfirmed (S17).

### RoadReady Ohio (id 6748363429, same maker, state partnership, launched 2025-09-29)
4.67 over 1,815 ratings in the store listing, yet the newest 60 reviews (2026-04-18 to 2026-11-08) are 24 1-star, 7 2-star, 13 3-star, 6 4-star, 10 5-star.
Login 22 of 60; scoring too sensitive 11 of 60; support silent 3; "can't log a drive dated today" and scrolling through 60 AM slots. A student account linked to a parent "can only look at the data".
5-star praise: tracks miles, braking, turning, acceleration; both parents can log; set the phone on a mount and tap new drive.
The 4.67 store figure and the review sample disagree: ratings (taps) skew high, written reviews low. I trust the written reviews for pain, the taps for nothing.

### GoTime - Teen Driving Log (6759268978, Weekly LLC, released 2026-02-23)
4.81 over 393 ratings but only 12 written US reviews (11 five-star, 1 four-star), 2026-07-05 to 2026-12-05. Latest 2.3.4 (2026-12-02).
Pricing: log free (unlimited drives, drivers, supervisors). Pro: official state form, skill grading, route map, themes; $3.99 a month (2-week trial) or $19.99 a year;
"one purchase covers the whole family". Pro started 2.2.0 (Oct 31); July reviews said "NO ADS and NO PAYMENT", and 2.1.1 (Oct 29) ran "free route maps Halloween week",
so route maps and forms moved behind Pro. No complaint about that in the 5 reviews after launch (4-5 stars). One buyer: "Paid about $20 for the filled out form, but you can fill it out yourself for free too, paying was just easier".
Version log highlights (26 releases 2026-07-09 to 12-02): 1.3.0 Lock Screen and Dynamic Island; 1.4.0 real-time sync; 1.4.1 import PDF logs from any app (Aug 9); 1.5.0 pause removed
and distance with screen off (Aug 13); 1.6.0 cross-device sync and night hours in totals; 1.6.2 start from Lock Screen; 1.6.3 parked cars no longer add distance; 1.6.4 corrected state hours;
2.0.0 (Oct 10) pause returned, supervisor list, per-driver sharing, redesign; 2.0.1 linking codes and merge duplicate drivers; 2.1.0 Skills tab (state road-test skills); 2.2.2 restored RoadReady PDF import.
Reviewers' reasons they stayed (12 reviews): clean and simple (11); RoadReady leavers (5); import (3); multiple drivers (2); no location required (1); backfill (2); support (1).
Maker site: free log, "never sells location", guides for state hours and forms, GoTime vs RoadReady page linked (404 when opened; not read).

### Student Driving Logger (1535395757, Akash Pulinthanathu, 2020, free with ads)
4.67 over 6,543 ratings. 191 newest reviews, 2021-01 to 2026-11: 5-star 77, 4-star 29, 3-star 26, 2-star 16, 1-star 43. Ads in 61 of 191 (32%); easy or simple 61; lost or no drive logged 20; PDF or export 11.
Year spread: 2026 75, 2025 36, 2024 28, 2023 10, 2022 24, 2021 18 (so users stay, reviews keep coming).
2026 slice (75): 41 five-star, 12 one-or-two-star; 14 name RoadReady, always as "better than road ready", "doesn't delete your hours".
Quotes (S12): "no sign up required or anything"; "I was happy to pay to remove ads because the app just works"; "Parents can't share with each other"; "you must push three different buttons ... if you fail, your drive activity is lost".
Bad ads: a 2025-12 one-star said the ads showed images "like soft porn" for a teen. Complaints of broken ad removal: 2022-10 (crashes after paying $0.99), 2025-02 ($2 spent, buttons did not work). Release 3.0 (2025-06-20) fixed "ads sometimes still showed".
Features users cite: heat map of routes, PDF export with notes, import/export to move drives, back-fill, night detection (3.2.1 May 2026).
Release log: 25 releases 2022-2026, many "minor"; real features are PDF export (2.0, Aug 2022), multi-page PDF (2.4, Apr 2024), import/export (3.0), night detection (3.2.1).

### Teen Driving Log (385816093, NerdsGeeksGurus, $1.99, since 2010, last update 2020-06-06)
4.29 over 160 ratings. 171 reviews 2010-2026: 5-star 111, 4-star 32, 3-star 7, 2-star 10, 1-star 11. 23 mention "paper"; 17 PDF or export.
Praise words (S16): who accompanied, weather, skills worked on, a reminder every 10 drives to email the log, "easy to correct values when you forget to press start or stop".
Failure stories: backup that would not send (2020-21), update that hid all data (2019-11), phone died, log lost (2019-06), WA required a hard copy (2019-01).
This is the only paid-up-front app with long-run reviews; its buyers describe $2 as trivial.

### New entrants (2026)
- LaneUp (6760084574, Jorvik Labs, 2026-06-17): free "for your whole family"; v1.1.54 in 6 months; 1 rating. Parent dashboard with approve, post-drive reflection question, curfew warnings at 30 and 15 min, Bluetooth supervisor detection, NC DL-4A, CA, TX, FL, NY, VA, OH, PA forms. Mirrors our B34/B37/curfew. Site has no price page or maker story.
- DriveMint (6759653709, IOup LLC, 2026-04-07): no accounts, no ads; QR-code transfer between phones; Pro $5.99 once (official form for 43 or 44 states + DC, parent signature in app, more profiles); widget, projected finish date (we have pace), backup to a file. 4 ratings.
- PermitLog (6761863108, Latitude 360 Advisors, 2026-04-13): $4.99 once (unlimited drives, multiple drivers, unlimited PDF); IN 54706 and FL HSMV 71143 forms; Siri/Action Button; 11 ratings; 4.45.
- Clocked (6764368827, Gift With Bear, 2026-05-15): account sign-in, cloud; PDF $4.99; no route recording ("does not record routes"); 2 ratings. 1.2.7 added delete-account (Sep 24).
- DMV Driving Hours Log (6765655988, Acrux Studios, 2026-05-19): first 2 hours free then Pro ($2.99 weekly, $17.99 3 mo, $29.99 6 mo, $19.99, $39.99 lifetime); import from photo or PDF; personalised practice plan; Family Sharing; driving-school view (teacher sees students needing hours). 4.77 over 44 ratings, 1 written.
- DriveLogs (6761263598, 2026-04-01): first 2 hours free, $4.99 once, "built by a parent"; Show HN 2026-04-17 had 2 points and no comments (S18).
- Student Driving Log (6472604271, Sam Wolf, 2025-02): free, no ads, 4.81 over 156 ratings; 19 reviews read: simple 12, no ads 3, 5-minute intervals and no exact times (1-star), twins (can track only one), "BMV would not accept this format" (3-star, Nov 2026), "Basic Exporting" added May 2026 after requests.
- Others seen, not read: DashLog (4.0, 4 ratings), Permivia, Student Driving Recorder (Dec 5 update added goal rings), Odo / Driving Hours Log Teen Permit (MN 40-hour option note), Driving Log Teen Permit Hours (50-state worksheets), Permit Hours, LogIt.

### Stale or dead (Q6)
- Modern Driving Log (1378720308): last update 2018-07-16, 3.0 over 23 ratings; still ranks in search; 8 reviews read, not analysed.
- Safeway Driving Log (926480447): last update 2020-09-30, 3.76 over 38.
- Learner's Permit Log Tracker (1452070269): 2019, 2.69 over 16. Drive Logger (1533511069): last 2021-07, 4.1 over 16.
- Road Buddy - Driving Log (1539941120, Dinky Labs): still updated (1.5.16, 2026-05-30), 4.06 over 80. 15 reviews: GPS "teleports" (Albania, 6,300 miles in 38 min, 403 mph), "requires location always" after an update (2021), idle 3 minutes stops timer, unrecoverable backup (2023), points toward gift cards loved once.
- No maker postmortem or shutdown note found for any of them. Why they went stale: not stated; inference from dates only (single-developer apps, no revenue).

### What reviewers named as the reason to stay or pay (counted where possible)
Paying reviewers are rare: 4 of 191 SDL reviews and 1 of 12 GoTime reviews say they paid. Reasons given: remove ads (4), supporting the dev (2), the filled form for convenience (1), "worth the couple dollars" (Teen Driving Log, 3). Stay reasons: simple, no account, no data loss, import. The paid hook that makes reviewers talk is the form, but it draws few reviews; most reviews praise free basics.

## Not reached
- Google Play pages for RoadReady, DriveLogs, DriveMint (play.google.com): returned only a title; wanted Android ratings and review text.
- appbrain.com RoadReady page: 403. web.archive.org: blocked in this fetch tool, so no earlier price pages. Wanted GoTime and SDL price history.
- gotimelog.com/about and /gotime-vs-roadready: 404; wanted maker story and the comparison.
- Reddit: no thread surfaced in two site-limited searches; search results were all store listings.
- Product pages for LBoard (1441326063), Top1Driver (6479383022), Permivia, DashLog, Teen Driver App (6751858434): not opened.
- RoadReady export format: no sample found in any review or page (blocks the brief's RoadReady import); reviewers say "export drive times" is hard to find and one got a black screen on export.
- Android-only reviews, Google Play version history, per-version RoadReady review splits before 2026-08-14 (RSS cap).

## Sources
S1  https://apps.apple.com/us/app/roadready/id699534935 - RoadReady store page, version history, description - dates through 2026-11-18 - opened 2026-12-07
S2  https://itunes.apple.com/us/rss/customerreviews/page=1/id=699534935/sortby=mostrecent/json (pages 1-10) and sortby=mosthelpful - 500 + 500 reviews - 2026-08-14 to 2026-12-04 (helpful sort back to 2018) - opened 2026-12-07
S3  https://mwm.ai/apps/roadready/699534935 - third-party store analytics page - 2026-11 - opened 2026-12-07
S4  https://itunes.apple.com/us/rss/customerreviews/page=1/id=6748363429/sortby=mostrecent/json - RoadReady Ohio, 60 reviews - 2026-04 to 2026-11 - opened 2026-12-07
S5  https://itunes.apple.com/search and /lookup (about 25 app ids) - launch dates, versions, prices, ratings - opened 2026-12-07
S6  https://apps.apple.com/us/app/gotime-teen-driving-log/id6759268978 and https://gotimelog.com/ - GoTime store page and site - 2026-12-02 - opened 2026-12-07
S7  https://drivemint.app/ and https://apps.apple.com/us/app/drivemint-teen-driving-log/id6759653709 - DriveMint site and store - 2026-10-07 - opened 2026-12-07
S8  https://apps.apple.com/app/id6761863108 - PermitLog store page, version history - 2026-10-20 - opened 2026-12-07
S9  https://apps.apple.com/us/app/-/id6765655988 and https://www.dmvdrivinglog.com/ - DMV Driving Hours Log store and site - 2026-11-06 - opened 2026-12-07
S10 https://apps.apple.com/us/app/clocked-teen-driving-log/id6764368827 - Clocked store - 2026-09-24 - opened 2026-12-07
S11 https://www.drivelogs.app/ and iTunes lookup 6761263598 - DriveLogs site and store - 2026-11-28 - opened 2026-12-07
S12 https://apps.apple.com/us/app/student-driving-logger/id1535395757 and iTunes RSS id=1535395757 (191 reviews 2021-2026) - opened 2026-12-07
S13 iTunes RSS id=6759268978 - GoTime 12 reviews 2026-07-05 to 2026-12-05 - opened 2026-12-07
S14 https://getlaneup.com and https://apps.apple.com/us/app/laneup/id6760084574 - LaneUp site and store - 2026-06-17 - opened 2026-12-07
S15 iTunes RSS id=6472604271 - Student Driving Log, 19 reviews 2026 - opened 2026-12-07
S16 iTunes RSS id=385816093 - Teen Driving Log $1.99, 171 reviews 2010-2026 - opened 2026-12-07
S17 https://forums.justuseapp.com/en/post/ZCXRWA6QPR/has-anyone-actually-had-success-getting-their-log-of-driving-hours-back-after-this-app-update-how - RoadReady forum thread - about 2026-08 - opened 2026-12-07
S18 https://news.ycombinator.com/item?id=47811184 (Algolia item API) - Show HN DriveLogs, 2 points, no comments - 2026-04-17 - opened 2026-12-07
S19 iTunes RSS id=1539941120 (Road Buddy, 15 reviews) and id=1378720308 (Modern Driving Log, 8) - opened 2026-12-07
