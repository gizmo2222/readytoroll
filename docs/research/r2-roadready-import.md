# r2-roadready-import
Sonnet 5.5, 2026-12-07. About 24 pages/endpoints opened (GoTime site 7 pages + 3 screenshots, GoTime and 3 other iTunes lookups, GoTime reviews RSS, DMV Driving Hours Log site 6 pages, roadreadyapp.com, Delaware PSDP PDF read as text, 2 Maryland/Mass fetches that failed). 8 searches. About 45 tool calls. No accounts, nothing paid, no app installed.

## Findings
F1. The brief's "blocked, no public description" is now wrong in part: GoTime documents the RoadReady import step by step. Source file is the "Supervised Driving Log (also called the Affidavit Report)" PDF, made in RoadReady with "Export Driving Report" on the Driving Log tab (screenshot dated 2026-08-27). Strength: some (S1, S2, S3; the two sources are the same maker plus the maker's own screenshot).
F2. GoTime reads the PDF and shows, per session, only date, Day/Night, weather and duration (screen "2 sessions found", "1 skipped (0 duration)", total practice time). The parent then types the supervisor name; it is not in the PDF as far as the screen shows. So the PDF carries at least date, day/night, weather, duration per drive. Strength: single (S2, one screenshot of a 2-drive test). Rows with 0 duration are dropped.
F3. The parse is slow and not instant: "Hang tight for a minute or two while GoTime reads through your driving log". GoTime's privacy policy names Firebase, Sentry, Amplitude, RevenueCat, Open-Meteo, Postmark and no AI or OCR vendor, so where the PDF is parsed is not stated. A 1-2 minute wait hints at a server or model step; this is my inference, not a fact. Strength: single (S2, S4).
F4. The import is older than makers.md says: GoTime reviews dated 2026-07-05 (v1.2.4), 07-17 and 07-25 (v1.3.1) already praise it, "Imports driving log from Road Ready". So it shipped by early July, not in 1.4 in August. One reviewer imported "my last downloaded log", then typed in the hours not in that download. Four of the 12 recent reviews mention it; all are 5 stars, none reports a failed import. Strength: pattern for "works for these users", weak for "works for everyone" (S5, one feed, 12 reviews).
F5. RoadReady's own export, from its own site: "Log" tab, "Export", "a PDF document suitable for your State Licensing Agency"; the feature text says "formal driving report and affidavit required by your State Licensing Agency". No CSV, no email step, no column list, no sample. Strength: single (S6, the maker). Apple/Play listings add that the app can "download and email the official state affidavit and completed driving log" (S7).
F6. A competitor says the PDF is not a full session log: DMV Driving Hours Log's comparison table calls RoadReady's export a "formal report/affidavit"-style export, "not a full session log" (S8). That conflicts with F2, which needs per-session rows. I believe F2 (a screenshot of rows it parsed) over F6 (a rival's marketing table). The affidavit probably has per-drive rows for some states and totals only for others, which neither source says. Open.
F7. Acrux / DMV Driving Hours Log has no self-serve import page. Its update notes say "Import hours you've already logged from a photo or PDF" (S9), but its own guide of 2026-08-18 says email a RoadReady PDF, CSV or screenshots to support@ and "we'll enter them for free", usually within a day, and a full log needs Pro ($19.99 once) because the free plan caps at 2 hours (S10, S11). It states no columns and no parsing method, and says nothing in app about a RoadReady-specific format. Strength: some (S9-S11).
F8. Clocked, PermitLog and DriveLogs do not list any import in their store text (lookup of descriptions and release notes; no hit for import, RoadReady, photo or scan except PermitLog's unrelated forms). Drive Experience Log lists CSV import/export between devices (search snippet only, not opened). Strength: some (S12, S13).
F9. No user-posted RoadReady PDF, screenshot of the report body or affidavit was found. Searches for Reddit, Imgur, school and district pages returned only app store pages, blank state forms and the app's own marketing; Reddit stays unreachable from search. The report layout itself has not been seen by any source I could open. Strength: pattern for "not findable" (about 6 searches, 0 hits).
F10. The closest public proxy is the PAPER log in the Delaware PSDP guide (Safe Roads Alliance / J.F. Griffin, 2025): columns Date, Location of Practice (ex. rural, highway), Day/Night (circle one), Weather, Skills Practiced, Driving Time, Adult's Initials; one TOTAL row; 29 rows per page; it says the app can "print out the log straight from the app" (S14). The app's printed PDF may differ from this paper form; no source says it matches. Massachusetts' log (per search text only, page 403) lists date and time, driving time, day or night, environment (S15). Strength: some, as a proxy only.
F11. The RoadReady weekly summary email could not be confirmed. Search found no RoadReady page or review naming a weekly email with rows. voice-roadready's "weekly summary email with total hours" rests on reviews; nothing I opened shows per-drive rows. Strength: single, unverified.
F12. Feasibility of a PDF-text importer in this single file: possible but costly and fragile. pdf.js (Apache-2.0) 3.11.174 legacy build is 377 KB plus a 1.13 MB worker on unpkg.com, which the CSP already allows for scripts (`script-src ... https://unpkg.com`). `worker-src 'self'` blocks a cross-origin worker, so either vendor the worker as a same-origin file (add to the deploy list and service worker cache) or let it run in the main thread. Text extraction only works if the report has a text layer; that is unverified for RoadReady. Strength: inference from S16 and the app's CSP (S17).
F13. A cheaper path that avoids the format question: GoTime's own flow shows the user a review list with checkboxes before import. The same review step on a paste box or a photo would not need to know RoadReady's layout. Not tested.

## Candidates
- Do not build a RoadReady PDF importer yet; there is still no way to see the PDF. First get one real export (F5, F9). Ask a family with a RoadReady account to send one, or ask GoTime's founder (support address on S3). The format claim "reads date, day/night, weather, duration" (F2) is enough to plan the importer but not to code its parser.
- If an importer is built: parse only date, day or night, duration (minutes) and weather; drop zero-duration rows; show a checklist with a supervisor name box before saving; create sessions as manual entries; skip duplicates by date plus duration (F2, F4). New. Needs pdf.js, vendored worker, SW cache bump, deploy list change, CSP hash re-run (F12).
- Cheaper, ship now: "Moving from RoadReady?" help text. Open RoadReady, Log tab, Export, copy the day, night and total hours into starting hours, keep the PDF as your record (F5; F1). Starting hours exists; copy only.
- A paste-in importer for the rows copied from the PDF: one line per drive, date and minutes, day or night keyword; user reviews before saving (F2, F13). New, small, no new library, no CSP change.
- Keep the PDF itself as the record: say plainly that the RoadReady PDF stays valid for states that name RoadReady, and ReadyToRoll's own total is a second copy (F5, F10). Copy only.
- Do not copy the "1-2 minute" server/AI import pattern: it breaks the no-account, nothing-leaves-the-phone claim (F3).
- Do not offer a free hand-entry service like Acrux's email transfer (F7); it needs staff time and an inbox.

## Detail
GoTime facts (S1-S4)
- Free tier text (App Store listing, opened by iTunes lookup 2026-12-07): "Import hours from RoadReady, another app or a paper log". Site FAQ: "you can also import that log from a PDF". Developer Weekly LLC. Current version 2.3.4.
- Steps on the road-ready-alternative page: export in RoadReady ("tap Export Driving Report on the Driving Log tab"), save the file in Files, then in GoTime go to History, tap Import from PDF (empty-state button, or the green + menu), Select PDF, wait for analysis, review sessions, add supervisor name, deselect any, Import.
- The review screen I looked at: "2 sessions found", "Importing to <teen>", "1 skipped (0 duration)", "4h 30m total practice time", rows "Aug 4, 2026 / Day / Clear / 3h" and "Aug 13, 2026 / Day / Clear / 1h 30m". Dates in RoadReady's own drive cards read "08/21/2026, 01:37 PM", with Distance, Average Driving Score, Weather (Storm), Environment (Highway) and a "Real-time Log" or "Manual Log" tag. The Home tab shows Teen Program (60 hours), total, day and night counters (4.3 / 60, 4.3 / 50, 0.0 / 10).
- This tells us RoadReady itself has a per-drive start time, but the importer screen shows only the date, so start time may not survive the PDF.
- GoTime's own page says RoadReady has no automatic GPS and no automatic day/night: marketing, contradicted by RoadReady's listing (telematics, day and night tracking). Not used.
- Reviews (RSS most recent, 12 total; 6 mention RoadReady; 4 mention import): 2026-07-05 v1.2.4 "Imports driving log from Road Ready"; 07-17 v1.3.1 "Imports other app's exported data"; 07-25 v1.3.1 "import my last downloaded log from Road Ready and have all the data back"; 11-03 v2.2.1 "able to import our logs from road ready". 11-27 v2.3.3 4 stars, paid about $20 for the filled-in state form.
- makers.md F12 and the brief placed the import in GoTime 1.4 (Aug); the reviews show it in 1.2.4 by July 5. Treat makers.md's version as wrong; I did not see the App Store version history (not in the page text I fetched).

DMV Driving Hours Log (Acrux Studios Pty Ltd; Android package com.beefpattyapps.drivinglog) (S8-S11)
- The brief's "Acrux Driving Log 1.1.3 photo import" is this app (id 6765655988, now 1.2.4). Release note: "Import hours you've already logged from a photo or PDF", next to "Personalized practice plan during setup" and Family Sharing.
- Site: no feature or support page describes the import. Support page: "Add past drive" only (date, start, end, supervisor, night and weather flags, at least a minute). The RoadReady guide says to send export PDF, CSV or screenshots by email; staff add them; "we'll reconstruct as much as the record supports". Needs an account and sign-in.
- Its sample export (California format): columns Date, Skills / route notes, Day, Night, Adult initials; TOTAL PRACTICE TIME row; progress block; certification lines. Useful as a competitor layout, not RoadReady's.
- Comparison table claims RoadReady is 2.1 stars from 7.8K ratings (checked July 2026); the Apple page I looked up shows 3.1 from 21K per earlier notes. Different dates or different storefront; I did not resolve it.

Other apps
- Clocked 1.2.7 (Gift With Bear LLC): store text says manual entries for forgotten drives, PDF with state formatting $4.99; no import.
- PermitLog 2.0, DriveLogs 1.1.0: no import in listing or notes.
- Drive Experience Log (id 6742055027): "CSV import and export" per search summary; not opened.

RoadReady side
- roadreadyapp.com (opened): Features: "formal driving report and affidavit required by your State Licensing Agency". FAQ 1: Log tab, Export, PDF. Other FAQs: recording problems, multiple supervisors. Support address on the page. No sample, no page for the report.
- Listings (iTunes lookup, v3.4.16 of 2026-11-18): "Integrated State Affidavit/Log: Download and email ...". Ohio build 1.0.11: "Integrated BMV Affidavit: Download and email the official BMV affidavit and completed driving log". So the export may be state-specific: an affidavit form per state plus a log. That would explain F6 and why layout differs between states. Unverified.
- Maryland's MVA says an account can be exported to a downloadable PDF, printed, signed and presented at the branch (search text; page 404 on direct fetch).
- Delaware PSDP guide, text extracted from the PDF (S14): "Copyright 2025 J.F. Griffin Publishing and Safe Roads Alliance"; same publisher as the app. The printed log header: "LOG YOUR DRIVES ON THE FORM BELOW OR DOWNLOAD THE FREE MOBILE APP". Columns as in F10.

Why this matters for ReadyToRoll
- Switching traffic is real: 5 of 12 GoTime reviewers came from RoadReady (voice-paid-logs F8, my count of the 6 mentions above).
- A leaver's pain is lost hours (voice-roadready F3), so what they hold is a PDF or screenshot. Totals in starting hours cover the legal need; per-drive rows only matter for streaks and history.

## Not reached
- https://mva.maryland.gov/Pages/NewsDetails2.aspx?NR=2019149: 404 on fetch (search summary only). Wanted: exact wording on the PDF export.
- https://www.mass.gov/news/massdot-rmv-announces-enhanced-roadreadyr-app and https://www.mass.gov/doc/supervised-driving-log/download: 403. Wanted: log columns and what the release says about export.
- GoTime App Store version history (the 1.2.x to 1.4 notes): not in the fetched page text. Wanted: the exact release note and date for the RoadReady import.
- Any real RoadReady export PDF or affidavit: none findable. Wanted: columns, text layer or image, totals layout. Only a RoadReady user (or GoTime or Safe Roads support) can supply it.
- Reddit threads about switching from RoadReady: search returns none; direct reads refused earlier.
- Drive Experience Log, Student Driving Logger store pages: only search summaries read.
- The RoadReady weekly email: not found anywhere.

## Sources
S1 https://gotimelog.com/road-ready-alternative - GoTime page with the 6-step RoadReady migration - undated, mentions Aug 2026 screenshot - opened 2026-12-07
S2 https://gotimelog.com/assets/images/5f0930073_IMG_1408.jpg (and 3f6df7c09_Screenshot2026-08-27at104951AM.jpg, b3c8415ec_IMG_1406.jpg) - GoTime import review screen; RoadReady Export Driving Report screen - 2026-08 - opened 2026-12-07
S3 https://gotimelog.com/faq and https://gotimelog.com/ and https://gotimelog.com/Support - GoTime FAQ, home, support address - 2026 - opened 2026-12-07
S4 https://gotimelog.com/PrivacyPolicy - vendor list, last updated 2026-11-10 - opened 2026-12-07
S5 https://itunes.apple.com/us/rss/customerreviews/page=1/id=6759268978/sortby=mostrecent/json - GoTime 12 recent reviews - 2026-07-05 to 2026-12-05 - opened 2026-12-07
S6 https://roadreadyapp.com/ - RoadReady site, Features and FAQ - undated - opened 2026-12-07
S7 https://itunes.apple.com/lookup?id=699534935 and ?id=6748363429 - RoadReady and RoadReady Ohio listing text, v3.4.16 (2026-11-18) and 1.0.11 - opened 2026-12-07
S8 https://www.dmvdrivinglog.com/blog/road-ready-alternative - comparison table - 2026-07-10 - opened 2026-12-07
S9 https://itunes.apple.com/lookup?id=6765655988 - DMV Driving Hours Log listing and release note - opened 2026-12-07
S10 https://www.dmvdrivinglog.com/blog/how-to-move-roadready-driving-hours - email-us transfer guide - 2026-08-18 - opened 2026-12-07
S11 https://www.dmvdrivinglog.com/ , /features , /support , /blog - app site, sample export, support FAQ - 2026 - opened 2026-12-07
S12 https://itunes.apple.com/lookup?id=6764368827 , ?id=6761863108 , ?id=6761263598 - Clocked, PermitLog, DriveLogs listings - opened 2026-12-07
S13 search result text for Drive Experience Log (id 6742055027) and Student Driving Logger (id 1535395757) - not opened - 2026-12-07
S14 https://citizen.dmv.de.gov/forms/driver_serv_forms/pdfs/ParentsSupervisedDrivingProgram.pdf - Delaware Parent's Supervised Driving Program guide, (c) 2025 J.F. Griffin and Safe Roads Alliance, text extracted with pdftotext - opened 2026-12-07
S15 search summary of https://www.mass.gov/doc/supervised-driving-log/download - Massachusetts log columns - snippet only (403)
S16 https://registry.npmjs.org/pdfjs-dist/latest and https://unpkg.com/pdfjs-dist@3.11.174/legacy/build/pdf.min.js and pdf.worker.min.js - pdf.js 6.5.438 latest, Apache-2.0; 3.11.174 legacy sizes 377 KB and 1.13 MB - opened 2026-12-07
S17 F:\dev\readytoroll\readytoroll.html line 5 - the app's CSP (script-src unpkg.com allowed, worker-src 'self') - read 2026-12-07
