# Voice: Australian and NZ government learner logbook apps
Model Sonnet 5.5, 2026-12-07. About 30 web pages/endpoints opened or called (6 iTunes AU RSS review feeds read at volume, 6 iTunes lookups/searches, about 14 government/press pages, several blocked). About 17 web searches. App Store reviews counted by keyword rule (regex on title+body), so counts are lower bounds; the sample is the newest 500 reviews max per app (iTunes RSS limit), not all-time.

## Findings
F1. Same job, opposite verdicts, by who builds it: AU App Store, myLearners (VicRoads) 1.6 stars of 1,319 ratings; QLD Learner Logbook (TMR) 2.3 of 387; Roundtrip (NSW, private studio) 4.7 of 1,309; Plates Plus (TAS, same studio) 4.5 of 185. Strength: pattern (4 apps, S1-S5).
F2. Login and identity is what kills the government app. myLearners: 258 of 447 one/two-star reviews in the newest 500 mention login, PIN, passcode or server error (202 name re-login or new-PIN every time; 75 server error or cannot sign in at all). Present in every year 2020-2026 (2026: 33 of 41 low reviews). Strength: pattern (S1, S6).
F3. Fixes shipped slowly and did not land: myLearners 1.15.4 (Jul 2026) "improves login issues", 1.16.0 (3 Sep 2026) adds passkeys; all 10 reviews written on 1.16.0 are 1 star, 8 of them about login/PIN. One 2026 review: passkey set up yet "doesn't remember your username". Strength: some (S1, S6).
F4. Parents are the angriest and most invested users: "I use this app daily for my kids"; "two years each" for two children; tapping the approval notification logs the supervisor out (Apr and Jul 2026). One parent says they now approve all drives once a month. Strength: pattern (about 12 reviews, S1).
F5. Supervisor flow is the second failure cluster everywhere. myLearners 74 of 447 low reviews (invite accepted but vanishes, cannot approve, learner disappears from list); QLD 33 of 152 (approval email links fail, "supervisors having trouble approving", 2016-2024); Roundtrip 5 of 23 (cannot sign off, sign crashes). The model that works: supervisor needs no app or account (Roundtrip, Plates Plus, QLD email approval). Strength: pattern (S1, S2, S3, S7).
F6. Lost hours is the fear that ends trust. QLD 26 of 152 low reviews (lost, missing, gone, "70 hours disappeared", Apr 2025; a 2019 update reset dates to 1 Jan); Plates Plus Jan 2024 redesign update wiped hours for several users (5 one-star reviews in one month); Roundtrip 2018-2021 "lost all data", cannot move state or new phone; myLearners 18. Outcome stated again and again: "rewrite everything in the paper book". Strength: pattern (S1-S4).
F7. Timers that die in the background are the QLD complaint: trip lost when app refreshes or phone sits in console (Jul-Sep 2025, versions 4.1.22). TMR shipped crash-resume in 4.1.28 and documents it. Roundtrip's praise is the opposite: "lock your phone and put it away", automatic recording. Strength: some (S2, S3, S8).
F8. Clock tamper checks punish honest users. myLearners shows "you can only log drives if the date on your phone is chosen by your network" (B-1400), blocks until retried; reported 2023-2026 (5+ reviews). Strength: some (S1).
F9. Hour rules baked in as hard caps annoy: myLearners max 2 h per drive and only 10 of 120 h manual; reviews ask for pause/resume (2020-2021 five-star reviews ask for it), "10 manual entries over 2 years is not enough". Roundtrip allows unlimited manual entries (advisory under 50%). Strength: some (S1, S9, S10).
F10. Roundtrip's praise counted (265 four/five-star of 290): easy/simple 160, beats paper 48, developer/support responsive 26 (calls back within 15 min, 2023), tips/goals/skills 24, supervisor needs no app 14, automatic/background 13, bonus-hours auto 8. Strength: pattern (S4).
F11. Fatal at submission: Roundtrip 2019 reviews "failed to submit" a day before the test (5 reviews), forced paper rewrite. Hard deadlines (NSW 48 h, QLD 12 business days, WA 24 h before) turn a bug into a missed test. Strength: pattern (S4, S9, S2, S11).
F12. Governments are consolidating to one app, and the dead are named: NSW dropped L2P (29 Feb 2024) and Licence Ready (29 Jun 2024); both are gone from the AU store; hours had to be moved into paper at a Service NSW centre, matched on licence number, hours lost if the number was mistyped. NSW now lists Roundtrip as the single approved app. Strength: some (S9, S12).
F13. Identity gating is spreading: WA Learn&Log now sits in the ServiceWA app and needs a standard-strength myID (two identity documents); standalone Learn&Log is no longer in the AU store. Same failure class as F2. Strength: single (S11, S13).
F14. Paper is always the fallback and often sanctioned: VIC, QLD, WA, ACT, SA still accept or issue paper; QLD lets users mix and has a "Change hours" feature; VIC and WA tell users to keep the paper book. "Don't bother just get the book" (Jul 2024). Strength: pattern (S2, S11, S14).
F15. Apps built in-state on private licensing databases create dead ends: Roundtrip review "Great app if you plan on never leaving the state", no way to move hours (2020). myLearners rejects non-VIC. QLD: deleted trips, vehicles and supervisors do not transfer to a new device. Strength: some (S2, S4).
F16. NZ has no logged-hours mandate; NZTA's Drive Go (2019, skills-teaching app, 44 skills, 4.4 stars of 703, but 21 of 52 newest reviews are 1 star) shows the same login/hang pattern (sign-up screen loop, auto-logout). NZTA says rules change in 2027 (learner period 6 to 12 months, shorter if 60 supervised hours logged; MTA's account, not confirmed on nzta.govt.nz). Strength: some (S15, S16).
F17. Falsification is a government fear, but no public evidence any state cross-checks GPS against entries. Budget Direct survey (insurer, 2024) claims almost half of 18-27s inflate hours. Strength: single (S17).

## Candidates
- Keep zero-login, no-account design and say so in plain words on the page: F2, F3, F4 are what the government apps lose on. Exists.
- Parent approval must never require a re-login and never lose the approval on notification tap; test it on the parent link and the approval flow: F4, F5. Partly exists (B37 approvals, link needs no account).
- A "supervisor needs nothing installed" approval path (link or email) is the proven model; ReadyToRoll's parent link matches it: F5. Exists.
- Make data loss visible and impossible: a "last backed up" line, a visible export before any update, and a restore-from-JSON test after the service worker updates: F6, F7. Partly exists (backup-health line, export/import).
- An in-progress drive must survive tab kill, phone lock and reload; resume from the checkpoint with a banner: F7. Partly exists (rtr_active checkpoint); verify the screen-off limit is stated plainly in drive view.
- Pause/resume on a live drive so a shop stop does not split one drive into two: F9. Check; not listed in brief.
- Never block logging on a clock or network check (no B-1400 equivalent); keep manual entry uncapped and label manual vs GPS: F8, F9. Exists (manual entry, GPS gaps).
- Offer a printable paper-format record as the always-available exit: F14. Exists for 6 states plus generic; Virginia is blocked.
- A submit-day checklist (state or DMV deadline plus "print or export now") to remove the last-minute failure: F11. Not in brief; for states with a test or form date.
- Do not build identity-gated sign-in, myID-style verification or a mandatory account: F2, F13.
- Do not redesign or reskin without a tested data migration; Plates Plus Jan 2024 "toddler cartoon" plus lost hours: F6. Applies to the 6 themes work.
- Auto day/night and bonus-credit calculation is the praised feature: F10. Exists.
- Support responsiveness is a differentiator for a small studio: F10. Add a visible contact line if not there.
- Do not claim GPS verification as anti-fraud; no state evidence it matters: F17.

## Detail
### Counts (newest reviews, AU store, keyword rule on title+body; lower bounds)
myLearners 500 fetched (2019-11 to 2026-12-05; 98 in 2022, 93 in 2020, 87 in 2023, 60 in 2021, 56 in 2025, 55 in 2024, 43 in 2026, 8 in 2019). Stars: 390 one, 57 two, 35 three, 12 four, 6 five. So 447 low (1-2 star). Low reviews by year (low/total, login-related low): 2020 74/93, 31; 2021 52/60, 38; 2022 89/98, 72; 2023 84/87, 69; 2024 52/55, 38; 2025 51/56, 44; 2026 41/43, 33.
Themes in the 447 low reviews: re-login or new PIN 202; server error or cannot sign in 75; supervisor invite/verify/approve 74; time or minutes or rounding 34 (loose); lost/missing 18; multiple children 15; paper preferred 14; offline/no signal 11; privacy 9; support ignored 7; timer/GPS/background 4; night 1; accessibility 0.
Version trace: 1.15.4 (Jul 2026) login improvements; 1.16.0 (3 Sep 2026) passkeys; 10 reviews on 1.16.0, all 1 star.
Errors named by users: B-1400 (phone date not set by network), D-200 (no support for months, 2023), E500/E-500 server error at PIN set-up (2023, 2026), C-100/C-1000 (2020, needed to update via App Store with no in-app prompt; hours "potentially lost" over 5 days offline).
2020-10 four years before: supervisors disappearing from list; invites accepted then vanishing (2021). Workaround posted Oct 2024: logout only happens when you tap the push notification; ignore it and open the app instead.
Quote: "Pen and paper works better than this thing" (2023-02). "Just get the book" (2024-07). "Not usable for learners" (2025-12; offered book or app, chose app).
Charitable note: 5-star myLearners reviews (6) and four-star (12) say the actual logging is fine; the pain is identity, not features (2022-04 "Greatly improved ... keeps logging me out"; 2023-01 240 hours, logout about once a month).

QLD Learner Logbook (TMR): 220 fetched (2016-06 to 2026-11-15). Stars: 100 one, 52 two, 30 three, 16 four, 22 five. Low 152. Themes: crash/freeze about 77 (loose), supervisor approval/emails 33 (loose count 37), lost/missing 26, time/minute/hour accuracy 3, paper 8, multi-vehicle 10, login 9, edit/delete problems 3 (loose 30), GPS/timer 8, night 4. 2025 is a cluster: 27 of 29 reviews low (versions 3.0.x to 4.1.22: "not registering trips", timer resets). 4.1.28+ adds resume of timed trips (TMR page). Odometer check ("trip with odometer higher than...") blocks entry, 2017 and again 2026-11 (4.2.32). TMR replies to reviews with a support email.
Positive (38): easy 12, beats paper 4, "just email your supervisor instead of signing every one" (2018), asks for push on approval (2023).

Roundtrip (Eat More Pixels): 290 fetched (2017-09 to 2026-11-29). 232 five, 33 four, 2 three, 6 two, 17 one. Low 23: submit failure 5 (2019), crash at signature or sign-off 3 (2020), lost data or no transfer between states or phones 4, sync between devices 3 (2018-2019), password reset confusing 1 (2021), delete trip when leaving app to confirm later (2025-12). Recent (2025-26) low reviews: 2 only. Dev response example in positives: call within 15 minutes (2023-07); "very rare, amazing support" (2024-09). Accessible concerns: none raised.
Roundtrip app notes: v1.27.24, updated 2026-07-04, first released 2017-09-20; "rare data race" and crash fixes in release notes show ongoing maintenance. Features list (iTunes): auto record time, suburbs, weather; lock phone; 20 NSW learning goals; day/night/total; 3-for-1 bonus; practice suggestions; auto backup; supervisors need no account.
Supervisor sign-off (roundtrip site): learner adds supervisor details; supervisor reviews date, time, duration, conditions on the device, signs on the screen; TfNSW validates the licence; supervisor needs no app.

Plates Plus (Tasmania, same studio, released 2021-11-07, v2.8.0 2026-09-07): 53 fetched, 33 five, 5 four, 2 three, 4 two, 9 one. Jan 2024 redesign: 7 reviews that month, 5 one-star ("Lost everything with the update", "toddler cartoon", "can't clearly dictate ... night and day"). 2022: "No longer syncing" (iOS updates lagged, vendor "Compono"); "no remember me". 2022-06: credit-hour added twice cannot be edited.

WA Learn&Log: removed from AU store lookup (not found). Now inside ServiceWA, needs standard-strength myID. 50 h including 5 night under 25. Submit 24 h before the PDA and bring the device. Scheduled outage Mon 7 Dec 2026 9am-3pm with offline logging allowed: log in before the outage. Logbook hours can be transferred from paper any time.
Others: SA no official app, paper Driving Companion (75 h, 15 night); LogMyDrive (7 ratings, 2.3 stars, unaffiliated); AAMI SmartPlates 2017 (not checked). ACT paper log mailed (100 h under 25, 10 night). NT: nothing found. VIC: 120 h, 20 night, paper or myLearners; supervisor approves in app or myVicRoads, declares at 120; keep paper if you switch; drive max 2 h and 10 h manual (search summary, source page blocked).

Student Driving Log (US, one developer, 156 ratings, 4.8): basic fields plus export to spreadsheet added 2026. Shows the minimum bar in a US store.

### Per-theme map for the brief
Q1 (complaints still lost today): mostly not ReadyToRoll's problems (no account, no login). Still-risky: (a) screen-off GPS limit (PWA) compares to QLD/background timer pain; (b) data loss on browser storage clear or update, a US parent has no "email support" fallback; (c) supervisor approval link behaviour; (d) the state form not matching the DMV's own form.
Q3 (rule changes): NSW single approved app 2024; WA moved to ServiceWA myID 2025-26; NZ 2027 learner period change.
Q6 (died or stale): L2P, Licence Ready (NSW, 2024); Learn&Log standalone; QLD app had its worst year in 2025; Plates Plus 2022 sync stalled for iOS updates.
Makers' lessons: only TMR (docs say timer resume, odometer typos, keyboard region must be Australian English) and WA (maintenance outage page) say anything about what broke; no postmortem found. No audit or Hansard on logbook apps found (ACT 2020 Hansard is about paper logbook changes, not opened).

## Not reached
- https://opendata.transport.nsw.gov.au/innovation/learnerdriver (403): the 2017 Innovation Challenge requirements and what NSW asked of apps; also the "which app best for you" page.
- VicRoads/Transport Victoria myLearners FAQs and submit-a-trip-manually (403): exact rules for the 2 h per drive and 10 h manual cap are from a search summary only, not the page.
- Victorian premier launch release (404).
- WA news items 42443/43389 (one 404), Learn&Log user guide PDFs, ServiceWA reviews, and WA Learn&Log store reviews (app not found in AU lookup): wanted launch metrics and complaints.
- Google Play reviews for all apps (no endpoint); iOS only, so Android-only complaints are missing.
- Plates Plus FAQ (403), AAMI SmartPlates adnews article (403), NSW newspaper launch articles from 2017 (search hits only).
- Facebook myLearners group (login required), Reddit threads (search found none).
- ACT Hansard 2020 week01 page 49 (search hit, not opened).
- Why L2P and Licence Ready were dropped: no public reason found.

## Sources
S1 https://itunes.apple.com/au/rss/customerreviews/page=N/id=1436550381/sortby=mostrecent/json - myLearners, 500 reviews - to 2026-12-05 - 2026-12-07
S2 https://itunes.apple.com/au/rss/customerreviews/page=N/id=1094522699/sortby=mostrecent/json - QLD Learner Logbook, 220 reviews - to 2026-11-15 - 2026-12-07
S3 https://apps.apple.com/au/app/qld-logbook/id1094522699 - listing, TMR reply, 2.3 stars - 2026 - 2026-12-07 (via search, summary)
S4 https://itunes.apple.com/au/rss/customerreviews/page=N/id=1171287648/sortby=mostrecent/json - Roundtrip, 290 reviews - to 2026-11-29 - 2026-12-07
S5 https://itunes.apple.com/au/rss/customerreviews/page=N/id=1570179553/sortby=mostrecent/json - Plates Plus, 53 reviews - to 2026-12-01 - 2026-12-07
S6 https://apps.apple.com/au/app/mylearners/id1436550381 - listing and version notes 1.15.x to 1.16.0 - 2026 - 2026-12-07
S7 https://roundtripapp.pages.dev/supervisors - Roundtrip supervisor sign-off steps - undated - 2026-12-07
S8 https://www.qld.gov.au/transport/licensing/getting/learner-logbook/queensland-learner-logbook-app - TMR app page: resume in 4.1.28, offline sync, troubleshooting - 2026 - 2026-12-07
S9 https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/driver-and-rider-licences/driver-licences/learner-driver-licence/learners-driver-log-book-app - single-app model, discontinued dates, transfer, data - 2026 - 2026-12-07
S10 https://itunes.apple.com/lookup?id=1171287648&country=au and ...id=1570179553 - Roundtrip and Plates Plus descriptions, release notes - 2026 - 2026-12-07
S11 https://www.transport.wa.gov.au/learnlog - WA Learn&Log via ServiceWA, myID, 24 h rule, outage 7 Dec 2026 - updated 2026-12-04 - 2026-12-07
S12 https://www.ltrent.com.au/?p=478 - 2017 article on the three NSW approved apps (L2P, Roundtrip, Licence Ready) - 2017-10-28 - 2026-12-07
S13 iTunes AU search/lookup for "Learn&Log" id 1441729531 returned no result - 2026-12-07
S14 https://www.transport.vic.gov.au/registration-and-licensing/licences/mylearners-faqs - via search summary only (page 403)
S15 https://itunes.apple.com/nz/rss/customerreviews/page=N/id=1449623791/sortby=mostrecent/json - NZTA Drive Go, 52 reviews - to 2026-08-14 - 2026-12-07
S16 search results on NZTA/MTA about 2027 learner-period change; nzta.govt.nz and drive.govt.nz page not opened (404) - 2026-12-07
S17 https://www.budgetdirect.com.au/about-us/media-releases/2024/learner-drivers-admit-to-falsifying-logbooks.html - insurer survey; search hit only, not opened - 2024 - 2026-12-07
