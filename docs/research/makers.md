# makers
Sonnet 5.5, 2026-12-07. Pages opened about 30 (11 more refused: 403 or aborted). Searches 11, plus one App Store review pull (60 most recent RoadReady Ohio reviews) and 4 Hacker News Algolia queries. About 70 tool calls.
Caveat: makers of these apps say little in public. Most "maker voice" here is what a store listing, changelog or press release shows, not interviews. No founder postmortem for any teen log app was found.

## Findings
F1. The two government-backed US apps are one vendor's product: RoadReady (Safe Roads Alliance, publisher J.F. Griffin Publishing). Ohio's cost about $190,000 to build; funding source not stated. Strength: some (S3, S4, S8).
F2. RoadReady is free for families and paid for by sponsors and ads. Stein: "free resources for the state and free for parents." App Store lists "Advertising"; changelog has "ad display fixes", "ad placement" (Aug-Nov 2026). MA sponsors: Life360, AAA Northeast, MA ROTC. Strength: pattern (S2, S5, S6).
F3. RoadReady has not been simple to maintain. 3.1/5 from ~21K ratings; 24 releases 2022-2026, most "stability". Ohio build 4.7 from 1.8K, yet the 60 most recent Ohio reviews average 2.5 (31 are 1-2 stars). Strength: single (S4, S6, S9; count mine).
F4. In those 60 Ohio reviews, 21 mention login, logout, kicked-out or verification trouble (13 of the 31 negatives); 9 lost or deleted data or crashes; 6 say the braking/acceleration score is off; 6 want same-day manual entry; 5 say weather is wrong; 6 cite support not answering. Strength: single (S9). A local-first, no-account app avoids the top complaint.
F5. Ohio is the first US state to put telematics scoring in the official app (Sep 2025); Massachusetts added it June 2026 plus "customized coaching." Hard-brake complaints show scoring is disliked by teens and parents when it is wrong. Strength: some (S3, S5, S9). Ours is opt-in and on-device.
F6. Ohio's app makes a PDF log plus affidavit; direct BMV submission "would require a law change" (DeWine); the app is not required, paper still works. Strength: some (S3, S8). Ours already prints the Ohio form.
F7. NSW went from three endorsed private apps (2017) to one. L2P stopped being accepted 2024-02-29, Licence Ready 2024-06-29; Roundtrip (Eat More Pixels, Brisbane) is the only one. Official page gives no reason. Strength: pattern (S10, S11, S12).
F8. Roundtrip's maker sells a white-label "managed service" to governments (NSW, Tasmania's Plates Plus): migration, support, monthly reports, agency messaging, agency owns data. Consumer app free with a Pro tier and, per changelog, ads in 2021. So the winner of a government channel is the one with a B2G offer. Strength: some (S13, S14, S12).
F9. Queensland's official app: supervisors approve each trip by emailed link, no supervisor app; only approved trips count; deleted trips unrecoverable; offline sync; status released only to the learner. Strength: single (S15). Ours has parent approval per drive already.
F10. Indie US log apps sell a one-time unlock, not ads: $4.99 for PDF export (Clocked, PermitLog), $4.99 after 2 free hours (DriveLogs), GoTime Pro $3.99/mo or $19.99/yr, Driving Log (Acrux) up to $39.99 lifetime, LaneUp free for the whole family. Strength: pattern (S16-S21).
F11. The indie wave is brand new: GoTime, Clocked, PermitLog, LaneUp, DriveLogs, DMV Driving Hours Log all have first versions in 2026 (Apr-Jul) with 1-400 ratings. Only GoTime has traction (4.8, 393). Strength: pattern (S16-S21).
F12. Features indie makers added fastest, from their changelogs: RoadReady PDF import (GoTime 1.4, Aug), import of paper logs by photo (Acrux, Sep), forgotten-drive recovery (Clocked 1.2.1-1.2.5; GoTime 2.3.2), duplicates flagged when parent and teen both log (Clocked), state-rule corrections (PermitLog fixed AL, OR, ND, NC, WI; Clocked fixed MO, OK, SD, VT, WI), state forms for IN, FL, NY MV-262, VT VN-210, NC DL-4A. Strength: pattern (S16-S21).
F13. Makers fix hour rules wrong first. PermitLog v1.2/1.5 corrected hour requirements for 8 states, then AL, OR, ND, NC; Clocked 1.2 and Modern Driving Log 2.1.1 (TX allowed >1 h/day). Rules drift is a cost of being the maker. Strength: some (S17, S18, S22).
F14. GoTime reviewer: distance tracking pauses when the screen dims; GoTime moved to "mileage counts with screen off" (1.5.0) and Lock Screen/Live Activity starts. A PWA cannot do this. Strength: single (S16).
F15. The dead and stale: Teen Driving Log (NerdsGeeksGurus, $1.99, first release 2010-08-20, 4.3 from 160) last updated 2020-06-06 and says it does not reply to reviews; Drive Logger (open source) last 2021-07; LBoard last 2020-10 (IAP $2.99-$3.99); New Drive last 2024-05; Modern Driving Log last 2018-07 (3.0 from 23, TX and 7 states). All solo makers; none posted a closing note. Strength: pattern (S22-S26).
F16. Verizon Hum: Verizon said only "difficult decision"; 9to5Google ties it to Android Auto making the device unnecessary; data deleted after 2025-12-31 after a download window. Strength: single (S27). Lesson for us: export is the exit plan; ours exists.
F17. NSW's original 2016 brief to developers: apps "must not distract" learners or supervisors, and must capture what paper captured (Minister Gay, AAP). Strength: single (S28).
F18. No Show HN, Product Hunt maker post, or blog by a US teen-log-app maker found. HN: one story (DriveLogs, 2 points, no comments). Product Hunt: DriveLogs and Student Odometer pages with no maker comments or reviews. Strength: single (S29, S30).

## Candidates
- Keep no-account, local-first, no ads as the stated difference: login trouble is the largest complaint on the Ohio app (F3, F4). Exists. Say it on the install page.
- RoadReady import (CSV/PDF): GoTime already imports RoadReady PDFs (F12), so a format exists to read. Reading a RoadReady PDF is the only route; no public spec. Blocked in brief; GoTime proves it is possible. (F12)
- Photo or PDF import of a paper log (Acrux 1.1.3, GoTime 1.4.1): not in our list. Maybe. (F12)
- Ohio parity: Ohio form print exists. Keep "paper log still works" in copy; nothing needed on BMV submission. (F6) Exists.
- Do not build scored telematics as default; keep coaching opt-in and local. (F5) Exists.
- Same-day manual entry and fast date/time pickers: check our manual entry for the 60-slot time scrolling complaint. (F4) Partly (manual entry exists; picker not checked).
- Duplicate-drive warning when two devices log the same drive: Clocked has it; we sync by merge. Possible. (F12) Not built.
- Pitch to DMVs/driving schools needs a B2G-style offer (support, data ownership, reports). Not something a free single-file app should build. (F8)
- Keep state-rule audit date visible in-app (docs/state-requirements.md exists); makers shipped wrong hours more than once. (F13) Partly.
- Not to build: Lock-screen or background-GPS promises; a PWA cannot. Say so on the drive screen. (F14) Check copy.

## Detail
Safe Roads Alliance / RoadReady
- Founded 2006; Parent's Supervised Driving Program 2010 (printed guide, sponsor funded, 26 states); Emily Stein executive director since early 2016 (CMT interview, S2). Stein: "over a million families who use the app each year"; a 2023 press-release summary says 1,400 downloads a day; a Boston nonprofit page says 40,000 families a day. Numbers do not agree.
- RoadReady store (opened 2026-12-07): 3.1/5, ~21K ratings, current 3.4.16 (Nov 18). Changes in 2025-26: notes limit 300 characters, minimum gap between drives cut to 5 minutes, manual logging after program completion (3.4.14, Sep 23); Face ID (3.4.11); driving-hours calculation accuracy (3.4.8); sign-up fixes; "Partner content renamed to Tutorials and Resources" and ad fixes (3.4.15-3.4.16). Privacy label: analytics only, nothing linked.
- Ohio build: v1.0 2025-09-25; v1.0.3 (Oct 3) "Logs permit-phase practice driving"; 11 releases to 1.0.11 (May 11, 2026), nearly all "bug fixes". 4.7 from 1.8K ratings.
- Ohio press: announced 2025-09-29 (S3); OTSO with J.F. Griffin; DeWine: 97 teen-involved fatal crashes in 2024, 70% "the fault of the teen driver"; ~$190,000 to develop (S8, Signal Ohio); privacy protections limit developer's use of data (no detail).
- Massachusetts (S5, dated 2026-06-27; features updated 2026-06-01): Registrar: "We recommend that all families utilize the RoadReady mobile app." 47,758 junior operator permits in 2025. New: telematics score each drive, coaching on risky behaviours, short animated parent videos.
- Ohio review pull (S9, 60 reviews, 2026-04-18 to 2026-11-08): avg 2.5; 31 one or two stars, 10 five stars. Counts in F4. Quotes: "kicked off the app numerous times" style (login), "Doesn't track night driving" (one review, 3 stars). One 1-star says student account "can only look at the data"; a parent says it will not record more than 24 hours.
Indie apps (listing facts, opened 2026-12-07)
- GoTime (Weekly, LLC): 4.8/393; free + Pro; 28 releases Jul-Dec; Pro launched 2.2.0 (Oct 31); "Restored PDF import for RoadReady and scanned logs" (2.2.2, Nov 4) after it was lost; privacy claims "no ad networks" yet store shows an advertising badge (a mismatch I could not resolve). Reviewer praises "easy import from RoadReady".
- Clocked (Gift With Bear): free, $4.99 PDF unlock added 1.2.6 (Sep 4), 2 ratings; no routes recorded; account deletion added 1.2.7.
- PermitLog (Latitude 360 Advisors): $4.99 unlock, 11 ratings; 1.6 "Pricing review"; 1.3 "bug that prevented some users from paying".
- LaneUp (Jorvik Labs): free, no IAP listed, 1 rating; post-drive reflection and curfew warnings (both also in ours); NC DL-4A export.
- DriveLogs (Rodrigo Alejo Franco; "Built by a parent, for parents"): $4.99 after 2 free hours; HN link 2026-04-17, no comments; Product Hunt shows no reviews.
- DMV Driving Hours Log (Acrux Studios Pty Ltd): 4.8/44; weekly $2.99, $17.99/3 mo, $29.99/6 mo, $19.99 Pro, $39.99 lifetime; 20 releases May-Nov.
- Student Odometer (Tyler Merrick on Product Hunt): no price or story shown.
Australia
- NSW: Minister Gay announced the app plan 2016-04-18; apps launched Oct 2017 (L2P, Licence Ready, Roundtrip; DRIVES API opened to developers, Computerworld 2017-10-04). Licence Ready had free 24 months then $2.29/month Pro (LTrent 2017-10-28; since changed). Roundtrip (Eat More Pixels): 4.7/1.3K; changelog is mostly suburb-database corrections; migration support for Licence Ready (1.23.0, 1.24.0). Roundtrip's own site claims 10M+ trips and a "single official app" case study; the platform page I opened mentions no tender (a search summary claimed one; not confirmed).
- NSW paper log: replacement $18; lost paper log means lost record.
- Qld (page updated 2026-05-20): see F9; app version 4.1.28 fixed timed trips resuming after the app closes.
- Accreditation rules: not reached (see below). No public criteria found.

## Not reached
- https://opendata.transport.nsw.gov.au/innovation/learnerdriver and /endorsed-apps (403): NSW challenge rules and endorsement criteria. Web archive copies are blocked from this tool.
- https://www.businesswire.com/news/home/20230321005743/en/... (403): Safe Roads Alliance 10-year release; only seen via search summary.
- https://www.mass.gov/news/massdot-rmv-announces-enhanced-roadreadyr-app (403); read the iBerkshires copy instead.
- https://www.drive.com.au/news/nsw-to-replace-l-plater-logbook-with-mobile-app/ (403); SBS copy read.
- Dayton Daily News Ohio piece (aborted); Illawarra Mercury 2017 (404); Roundtrip press kit (403).
- DriveMint Play Store page (empty on fetch); Google Play data on DriveMint and DriveLogs.
- J.F. Griffin contract or Ohio procurement record for RoadReady Ohio: no public document found.
- Reddit, Product Hunt maker comments, indie-hacker blogs: none surfaced.
- Still to do: Victorian myLearners and SA/WA logbook makers; Zutobi, Life360 and State Farm programme statements; Google Play reviews of RoadReady; RoadReady's own changelog before 2022.

## Sources
S1 https://www.businesswire.com/news/home/20230321005743/en/Safe-Roads-Alliance-Celebrates-10-Years-of-Helping-Teen-Drivers - 2023-03-21 - only via search summary (not opened)
S2 https://www.cmtelematics.com/distracted-driving/from-personal-loss-to-public-advocacy-safe-roads-alliances-emily-stein-fights-against-distracted-driving/ - Stein interview - undated - 2026-12-07
S3 https://content.govdelivery.com/accounts/OHIOGOVERNOR/bulletins/3f34868 - Governor's release - 2025-09-29 - 2026-12-07
S4 https://apps.apple.com/us/app/roadready/id699534935 - RoadReady store page and version history - 2026-12-07
S5 https://www.iberkshires.com/story/83045/MassDOT-RMV-Announces-Enhanced-RoadReady-App.html - 2026-06-27 - 2026-12-07
S6 https://apps.apple.com/us/app/-/id6748363429 - RoadReady Ohio listing - 2026-12-07
S7 https://woub.org/2025/10/02/new-law-hits-ohio-rolls-out-roadready-app-help-teens-learn-safe-driving/ - 2025-10-02 - 2026-12-07
S8 https://signalohio.org/ohio-releases-app-to-help-drivers-in-training-log-supervised-time-behind-the-wheel/ - $190,000, law change - 2025 - 2026-12-07
S9 https://itunes.apple.com/us/rss/customerreviews/page=1/id=6748363429/sortby=mostrecent/json (pages 1-5) - 60 reviews - 2026-12-07
S10 https://www.nsw.gov.au/driving-boating-and-transport/driver-and-rider-licences/driver-licences/learner-driver-licence/using-your-learner-driver-log-book - 2026-12-07
S11 https://www.service.nsw.gov.au/transaction/get-a-learner-driver-log-book - via search summary only
S12 https://roundtripapp.pages.dev/platform - Roundtrip B2G page - 2026-12-07
S13 https://eatmorepixels.pages.dev/ - maker site - 2026-12-07
S14 https://apps.apple.com/au/app/id1171287648 - Roundtrip store and changelog - 2026-12-07
S15 https://www.qld.gov.au/transport/licensing/getting/learner-logbook/queensland-learner-logbook-app - 2026-05-20 - 2026-12-07
S16 https://apps.apple.com/us/app/id6759268978 - GoTime
S17 https://apps.apple.com/app/id6761863108 - PermitLog
S18 https://apps.apple.com/app/id6764368827 - Clocked
S19 https://apps.apple.com/us/app/laneup/id6760084574 - LaneUp
S20 https://apps.apple.com/us/app/id6761263598 - DriveLogs
S21 https://apps.apple.com/us/app/-/id6765655988 - DMV Driving Hours Log (all opened 2026-12-07)
S22 https://apps.apple.com/us/app/id1378720308 - Modern Driving Log
S23 https://apps.apple.com/app/id385816093 - Teen Driving Log
S24 https://apps.apple.com/us/app/drive-logger-student-driver/id1533511069 - Drive Logger
S25 https://apps.apple.com/us/app/-/id1441326063 - LBoard
S26 https://apps.apple.com/us/app/id1058675322 - New Drive
S27 https://9to5google.com/2025/10/01/verizon-hum-shutting-down/ - 2025-10-01
S28 https://www.sbs.com.au/news/article/app-to-replace-nsw-learner-logbooks/nzvp7636t - 2016-04-18
S29 https://news.ycombinator.com/item?id=47811184 - DriveLogs submission
S30 https://www.producthunt.com/products/drivelogs-teen-driving-hours-tracker/reviews and https://www.producthunt.com/products/student-odometer/makers
S31 https://www.ltrent.com.au/?p=478 - 2017-10-28 - Licence Ready pricing
S32 https://www.computerworld.com/article/1653494/nsw-roads-and-maritime-services-opens-up-drives.html - 2017-10-04
