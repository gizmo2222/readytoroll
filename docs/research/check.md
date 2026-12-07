# Check of the ranked candidates and do-not-build claims

Date: 2026-12-07. Three Opus checkers, each given a share of the ranked candidates (C1-C15) and the
do-not-build claims (D1-D3). Method, per item: re-open the cited pages (one page per claim where possible),
judge whether the evidence is a pattern or one voice, check it is still true in late 2026, and read
`readytoroll.html` and the repo for whether it already exists. Checkers wrote no repo files; their scratch
data is in the session scratchpad. The outputs below are verbatim.

## Checker 1

### C1 - Local-first trust pitch
- **Verdict:** confirmed.
- **Reopened:** RoadReady US RSS (pages 1-10, both sorts, 944 unique). My own keyword count gave, of 667 negatives since 2026-06: login 270, lost 203, paper or another app 115. That is close to voice-roadready F2-F4 (320/191/120); my login regex was narrower. Student Driving Logger RSS: 18 of 59 negatives are lost or unsaved drives with a broad regex. The note claims 27; it is the same theme but a smaller number.
- **Pattern:** yes. Two independent app review sets agree, and the cited files lean on the same RSS feeds.
- **Still true:** the login complaints are. From 2026-11-01 to 12-04 (v3.4.16, 2026-11-18), 19 of 47 negatives are about login. Lost hours fell to 3 of 47, so lead with "no login", not "never lose hours".
- **In this repo:** the product facts are there: no account, sync is optional by code, no ads, `backupLineHTML`, `exportJSON`/`exportCSV`. The copy is not. `firstRunHTML`, the three onboarding steps and Settings have no "no account / stays on this phone / export any time" line. Only the coaching hint says "stay on this phone". The repo has no landing page.
- **Value/Size:** 3 / S.

### C4 - Per-state "what to bring and where it goes" panel
- **Verdict:** weakened. The idea holds, but most of the state facts come from search snippets.
- **Reopened:** BMV 5791 has a notary block ("personally appeared before me"). NJ BA-CSD says "print and sign by hand prior to visiting an Agency". NY MV-262 goes to the License Examiner at the road test.
- **Pattern:** yes for "the recipient varies". But r2-state-acceptance-matrix F6/F8/F9 marks OK, RI, SD, AZ, PA, NV and CO as "snip", meaning search summary only. NV rests on one 2016 article (F5b).
- **Still true:** yes for OH, NJ and NY (forms rev 9/25, 1/25 and 3/25).
- **In this repo:** more exists than the brief says. The OH and FL prints carry notary blocks, and the CA print says "Bring this log with the DE-964". `formNote` says "check that your licensing office accepts it" plus the official URL, but only for the six `FORMS` states. `genericLogHTML`, used for the other 45, has no acceptance note and no recipient line.
- **Value/Size:** 2 / M. Ship only facts from forms that were opened. Add the "check with your office" line to the generic record as an S.

### C7 - "Save a copy" cadence prompt and pre-update export
- **Verdict:** weakened. The cadence half is confirmed; the pre-update half is dropped.
- **Reopened:** Teen Driving Log RSS (171 reviews). One review praises "reminds you every 10 drives to send your log to your email". Several local-only losses: "phone died. all records lost" (2019), "there i no back up!! 3 months of logs, lost" (2012). RoadReady print/export mentions: 69 of 667, same as the note.
- **Pattern:** some. It is the direct risk for a local-only app.
- **Still true:** yes.
- **In this repo:** `backupLineHTML` already goes stale after 14 days (`BACKUP_STALE_DAYS`) and shows "Back up now". That is a passive cadence. Gaps:
  - No milestone or every-10-hours prompt.
  - `lastExportAt` is set only by `exportJSON`; printing doesn't count.
  - The line opens Settings rather than starting an export.
- **Pre-update prompt:** not buildable as described. `rtr-service-worker.js` calls `skipWaiting` and `clients.claim`, HTML is network-first, and storage migrations run in the page at load. The page can't know in advance that the next build changes storage. The workable form is a snapshot before any migration (see D1.7).
- **Value/Size:** 2 / S.

### C10 - Support line and public changelog
- **Verdict:** confirmed.
- **Reopened:**
  - GoTime RSS (12 reviews): 2 five-star reviews praise a direct developer or founder reply (2026-11-03, 2026-12-05).
  - Student Driving Logger RSS: 1 one-star review (2024-09) paid for ad removal and still saw ads. The note says 2.
  - RoadReady: 97 of 667 negatives mention support or no reply. The note says 90.
- **Pattern:** some across three apps. Each count is small.
- **Still true:** yes.
- **In this repo:** nothing. No `mailto:` other than the sync-code email, and no feedback, contact or changelog in `readytoroll.html` or `README.md`. `APP_VERSION` exists to hang a "What's new" on.
- **Value/Size:** 2 / S.

### C13 - Screen-on/charger line and hidden-time prompt
- **Verdict:** weakened, but I found a related real bug.
- **Reopened:**
  - RoadReady RSS: about 10 complaints from 2026-07 to 11 (v3.4.3 to v3.4.15) about having to keep the screen on, battery drain and overheating.
  - Student Driving Logger RSS: "every time the screen goes dark the app stops recording" (2021-10) and "goes to sleep the app disconnects" (2022-02). Nothing since 2022.
- **Pattern:** some. It is only about 1.2% of negatives (r2-screen-off-loss F1).
- **Still true:** yes for RoadReady battery complaints. The Student Driving Logger cases are old.
- **In this repo:**
  - `preDriveHTML` already has "Screen stays on". It mentions "plug in" only when `navigator.wakeLock` is missing.
  - The help modal ("Phone Lock & Background") already says to keep the screen on and the app in the foreground, and that time stays accurate.
  - Drive time is timestamp-based, so a "gap fill" adds no hours. It only explains the route gap (`GAP_METERS`).
- **The bug:** the wake lock is requested once, in `launchDriveRuntime` (line ~3797). The `visibilitychange` handler (line ~5644) never requests it again. The browser drops the lock when the page is hidden, so after one app switch the screen can sleep for the rest of the drive. Fixing that matters more than the copy.
- **Value/Size:** re-acquiring the wake lock: 2 / S. Charger line plus a "hidden for X min, route has a gap" note: 1 / S.

### D1.1 - No drive score, grade or parent telematics
- **Verdict:** confirmed.
- **Reopened:**
  - Steer Clear RSS (571 reviews): 155 of 307 negatives mention score, braking, acceleration or accuracy.
  - RoadReady: 78 of 667 negatives (note says 85).
  - fleetnews.co.uk, 15 May 2026: Motability Drive Smart was dropped after complaints about "inconsistencies in the app" and rules that were "confusing and restrictive".
- **Pattern:** yes, across independent apps and one scrapped scheme.
- **Still true:** yes.
- **In this repo:** no score, grade or rating anywhere. B35 coaching is opt-in, device-only counts and never in `parentSummary`. Keep it that way.

### D1.2 - No lock-screen timer, Live Activity or widget
- **Verdict:** confirmed.
- **Reopened:** magicbell PWA iOS guide (2026): it says widgets are "not supported" and lists Live Activities as native-only. The WebKit source was not reopened (one page per claim).
- **Pattern:** some; it is well known platform fact.
- **Still true:** yes.
- **In this repo:** absent.

### D1.3 - No e-signature or direct DMV submission
- **Verdict:** confirmed.
- **Reopened:**
  - BMV 5791 notary block, and NJ BA-CSD hand-sign line.
  - signalohio.org: DeWine wants direct sharing with the BMV but "this would require a law change".
  - Governor's bulletin (2025-09-29): the app "generate[s] the required affidavit", so the affidavit is still a paper document.
- **Pattern:** yes, across OH, NJ and NY.
- **Still true:** no e-signature acceptance found.
- **In this repo:** absent. The prints have signature and notary lines.

### D1.4 - No RoadReady PDF importer yet, never a server or AI parse
- **Verdict:** confirmed, with a nuance.
- **Reopened:** gotimelog.com/road-ready-alternative and /faq. RoadReady has an "Export Driving Report" PDF, and GoTime imports it. A GoTime reviewer (2026-07-25) praises getting the data back, so the demand is real.
- **The GoTime wait:** the "minute or two" wording was not on the pages I opened. GoTime's privacy policy names Firebase and Amplitude. Server parsing is the note's own inference, not a fact.
- **Pattern:** single source.
- **In this repo:** B39 is already needs-decision, waiting on a sample export, and starting hours (B18, `cleanPrior`) exist. Revisit with a local pdf.js parse once Nick has a real export.

### D1.5 - No insurer sharing, covert tracking or arrival alerts
- **Verdict:** confirmed.
- **Reopened:**
  - Steer Clear RSS: 121 negatives mention insurance, rates or State Farm.
  - Engadget (updated 2026-10-30): GM pays $220M for selling driver data to insurers without permission.
  - The FTC GM order URL returned "Page Not Found" twice, so that source was not reached.
- **Pattern:** yes.
- **In this repo:** absent. The `parentSummary` allow-list and device-only coaching already match.

### D1.6 - No mock theory tests
- **Verdict:** confirmed on scope; weakened on evidence.
- **Reopened:** DVSA Theory Test Kit GB RSS (500 reviews, 2024-12 to 2026-12): 53 one-star, and 44 mention price, subscription or pay with my broader regex (note says 24).
- **Pattern:** the evidence is UK only. The claim that US permit tests are a separate market with subscription anger was not checked against any US app.
- **In this repo:** absent. Skills are practice tips, not a quiz.

### D1.7 - No redesign without a tested data migration
- **Verdict:** confirmed.
- **Reopened:** Plates Plus AU RSS (53 reviews). After v2.0.0: "updated the app and absolutely lost everything" (2024-01-14), plus 2024-01-26 and 2024-02-01 reviews saying the update deleted all hours. It is now on v2.8.0 (2026-09-07).
- **Pattern:** some, and it matches the RoadReady v3.4 migration losses.
- **In this repo:** the `dl_*` migration keeps the old key if a migration fails (line ~1060). There is no snapshot before a migration; this is where the C7 pre-update idea belongs, as an S.

Not checked: voice-australia F10 (26 Roundtrip support-praise reviews), leavers-diy, teen-ux, makers and dead F6/F7/F12 counts, and r2-rival-teardown C12. I wrote no files; the downloaded data is in F:\temp\claude\s\976009164625\scratchpad\rss and F:\temp\claude\s\976009164625\scratchpad\pdf.

## Checker 2

## Checker report: C2, C5, C8, C11, C14 and D2.1-D2.7 (about 55 tool calls)

I re-counted four App Store review feeds myself (RoadReady US, the last 500 reviews; Student Driving Logger (SDL), 191; GoTime, 12; Aceable, 500), plus myLearners AU (500) and LBoard (7). The scratch counts are in F:\temp\claude\s\976009164625\scratchpad\rss and F:\temp\claude\s\976009164625\scratchpad\rss_count_chk.py. Two status lines in the brief are wrong:
- **C2:** CSV import does not exist. `importData` accepts `.json` only (readytoroll.html ~4801); CSV is export only.
- **C11:** the forgotten-stop case is covered only while the screen is on. See C11.

### C2 - "Moving from RoadReady?" path
- **Verdict:** confirmed for the help text. The paste-in importer is weakened.
- **Reopened:**
  - gotimelog.com/road-ready-alternative: the 6 steps and the "Affidavit Report" PDF are as the notes say.
  - roadreadyapp.com: Log tab, Export, a PDF "suitable for your State Licensing Agency"; no CSV is mentioned.
  - GoTime review feed: 4 of 12 mention import, 5 of 12 name RoadReady.
  - GoTime version history: 1.4.1 (Aug 9) "import your existing driving log from any app"; 2.2.2 says "PDF import had a flat tire".
  - dmvdrivinglog.com's comparison table calls RoadReady's export "not a full session log".
- **Pattern:** several independent sources (the maker, a rival, reviews) agree switching is real. Only one GoTime screenshot shows per-drive rows. The paste importer assumes rows a phone user can copy out of a PDF, and nobody has shown such rows.
- **Still true:** yes, as of Dec 2026.
- **In this repo:** partly.
  - Exists: `#prior-card` (`settings.priorTotal`/`priorNight`), JSON-only `importData`/`applyImport`.
  - Missing: any RoadReady text (grep finds none).
  - Backlog: B39 (needs-decision) already holds the importer, so update B39 rather than adding a row.
- **Value/Size:**
  - Help text: value 2, size S.
  - Paste importer: value 1, size M. It is better framed as "paste from a spreadsheet or paper log", since homemade logs (leavers-diy F14) do have per-drive rows.

### C5 - Public no-install page per state
- **Verdict:** weakened. The build is proven, but the starting states are wrong.
- **Reopened:**
  - gotimelog.com/sitemap.xml: 51 state pages, all but one lastmod 2026-10-18.
  - GoTime's Virginia page: "checked on" date, link to a DMV page, no printable form, no web option.
  - A search for "Illinois 50 hour driving log sheet printable": school copies and form-fillers rank, no official SOS page.
- **Pattern:** one rival does this, and the traffic is unproven. docs/research/r3-state-page-demand.md (F1, F6) found that official PDFs rank first in every state with its own log (OH, CA, TX, MN, IN, FL, MI). GoTime's pages did not surface for any generic query.
- **Still true:** yes.
- **In this repo:** missing.
  - Exists: in-app `FORMS` and `printLog` only. readytoroll.html is the only page.
  - Deploy: new pages need `put` lines in .github/workflows/deploy.yml.
- **Value/Size:** value 2, size M. Start with the gap states from r3 (IL, VA, NJ, NY, TN), not the 14 "state log" states or the six printed ones, and keep the six-week Search Console test.

### C8 - Night-split transparency and a migration test
- **Verdict:** confirmed, but the emphasis moves. The stronger half is "an update never drops or flips night minutes". "Show the sunset source" rests on fewer complaints.
- **Reopened:**
  - Aceable feed: two independent reviews (2026-10-16 v7.18.0, 2026-10-20 v7.19.0) say an update erased logged night hours.
  - RoadReady feed (Nov 2026, v3.4.16): night drives "moved" to day; night total jumped from 6 to 20.
- **Pattern:** a pattern for night totals going wrong after an update, with two makers and several reviews. For distrust of the rule itself it is "some" (my regex found 21 of 418 negative RoadReady reviews mentioning night, many of them bug reports).
- **Still true:** yes, as of Nov 2026.
- **In this repo:** partly.
  - Rule shown in some places: `goalSentence` shows "Night hours start 30 minutes after sunset" on home, and the OH form print states it (~4874). The drive detail Conditions line and `genericLogHTML` show only the split.
  - Re-splits by design: `resplitForState` re-splits sun drives at load and on state change.
  - Manual drives without GPS are split at `STATE_CENTER`, worth saying in the detail.
  - Existing tests: tests/totals.spec.js covers stored `nightMin` and legacy `isNight` (line 10) and the Ohio re-split keeping manual choices (lines 140, 156).
  - Missing: a golden-fixture test over each old session shape.
- **Value/Size:** value 2, size S (detail and print line plus a fixture test).

### C11 - Pause and resume on a live drive
- **Verdict:** weakened as a pause feature. It points to a real gap the brief missed.
- **Reopened:**
  - SDL feed: 9 of 191 mention pause. About 5 praise it (2023-01, 2023-05, 2024-07, 2024-11, 2026-06) and 4 are confused or hit a bug (2025-08, 2026-01, 2026-05, 2026-07).
  - GoTime version history: 1.5.0 (Aug 13) "removed the pause button"; 2.0.0 (Oct 10) "Pause is back".
  - myLearners: 12 mentions, mostly asks from 2021-2025.
- **Pattern:** some and mixed, as the brief says.
- **Still true:** yes.
- **In this repo:** missing, and the stated cover is only partial.
  - Covered: `stopDrive({auto:true})` ends at `lastMovedAt`, and `checkStopDetection` auto-stops after 10 minutes.
  - Gap: `checkStopDetection` returns early while `document.hidden`, and the `visibilitychange` handler resets `lastMovedAt=Date.now()` on return. So a shop stop with the phone locked counts in full as drive time.
- **Value/Size:** value 2, size M. A cheaper fix than pause: on return from hidden with no movement since the last fix, offer "Stopped for X min, take it off?" Confirm with Nick, as round two advised.

### C14 - Label each drive by how it was recorded
- **Verdict:** confirmed.
- **Reopened:**
  - PMC10546562 (Ehsani et al.): 147 app vs 131 paper pairs; exact match on 30.7% of trips, 72.5% within 2; paper "could not be verified".
  - NSW log book page: under 50% manual is "a recommendation only"; the supervisor confirms each back-entered trip; Roundtrip is the only app.
- **Pattern:** some (a study, a government page, rivals' "Manual" tag). Do not frame it as anti-fraud.
- **Still true:** yes.
- **In this repo:** partly.
  - Stored: sessions carry `manual:true` (`saveManualDrive` ~5288) and `quick:true` (~2357), but grep finds no `.manual` read anywhere, so nothing shows them.
  - Lost: `backfillMin` is deleted in `stopDrive` (~3968), so a backfilled start cannot be labelled on past drives.
  - Not marked: editing a live drive's times in `saveManualDrive` leaves no mark.
  - Self-asserted: `cleanImportedSession` passes `manual` through from the file.
  - Certificate: `certStats` is totals only, so only the manual-hours share fits there.
- **Value/Size:** value 2, size S (print column, manual share, keep a backfill flag going forward).

### D2.1 - No accounts, login, MFA or forced pairing
- **Verdict:** confirmed.
- **Reopened:** RoadReady feed, latest 500 (2026-08-14 to 12-04): 161 of 418 negative reviews mention login, password, Face ID or account. myLearners: 276 of 447 negative.
- **Pattern:** a strong pattern across countries and makers.
- **Still true:** yes, Nov-Dec 2026.
- **In this repo:** no-account design, already true.
- **Nuance:** GoTime requires a parent account and still has 4.8 from 393 ratings. One review (2026-12-05) says the developer had to fix their account. The failure is fragile or forced sign-in, not accounts as such.

### D2.2 - No ads, paywalls, subscriptions or add-on billing
- **Verdict:** confirmed for ads and lock-outs. The state-form half is weakened.
- **Reopened:**
  - Ads: 32 of 418 negative RoadReady reviews; 50 of 191 SDL reviews.
  - LBoard feed: 7 reviews (2020-2024), at least 3 about a pay lock after 14 drives. Small and old.
  - GoTime FAQ: the state form is Pro, $3.99 a month or $19.99 a year. GoTime still holds 4.8, and one 4-star reviewer paid about $20 while noting it could be filled in free.
- **Pattern:** ads are a pattern. Lock-outs are single but consistent across sources.
- **Still true:** yes.
- **In this repo:** none of these exist.
- **Nuance:** keeping the form free is a positioning choice. No evidence shows paywalled forms drive users away.

### D2.3 - No DMV endorsement or government app-list application
- **Verdict:** confirmed.
- **Reopened:**
  - NSW page: single-app model, Roundtrip only.
  - dmv.nv.gov/driveeduteens.htm: RoadReady or form DLD-130 only, "Other logs will not be accepted".
  - Wisconsin search: WisDOT names RoadReady alone.
  - A search for a DMV-approved app list found none.
- **Pattern:** a pattern of single-vendor endorsement, with no multi-app list anywhere.
- **Still true:** yes.
- **In this repo:** nothing to build. Note that Nevada families cannot use this app's log at all.

### D2.4 - No free hand-entry import service by email
- **Verdict:** confirmed.
- **Reopened:** dmvdrivinglog.com/blog/how-to-move-roadready-driving-hours (2026-08-18). The transfer is "no fee", but it needs an account whose email matches, and a full log needs Pro at $19.99.
- **Pattern:** a single maker, but the reason (staff time, an inbox, an account) holds regardless.
- **Still true:** yes.
- **In this repo:** none, and it would conflict with the no-account, nothing-leaves-the-phone design.

### D2.5 - No leaderboards, social streaks, random prompts, wagers, loss-framed notifications or parent streak view
- **Verdict:** confirmed, as a precaution.
- **Reopened:** Mayer Brown on Vermont's final AADC rules. Push notifications are "off by default" and banned midnight to 6 a.m.; streaks are prohibited "where they lead to compulsive use"; NetChoice sued on 2026-11-24.
- **Pattern:** weak on behaviour (teen-ux F11 is one snippet; F6 is abstracts) but clear on law.
- **Still true:** yes. The law's enforcement is being litigated.
- **In this repo:** none of these exist. `parentSummary` and `initParentView` carry no streak, and grep finds no leaderboard.

### D2.6 - Features not to be justified by forum demand
- **Verdict:** weakened as a do-not-build. It is a sourcing rule, not a product ban.
- **Reopened:** the notes only (r2-forum-voice F5, single and UK-skewed). Reddit was unreachable, so the absence rests on a few threads.
- **Pattern:** single.
- **Still true:** cannot be re-tested.
- **In this repo:** a 70-hour goal is already possible through `customTotal` (Settings, Total Hours override). The other five do not exist (no odometer, readiness check or quiet mode).
- **Treatment:** keep the rule as "rank on the earlier evidence", not as a ban.

### D2.7 - Seasonal mini-games and holiday themes not a priority
- **Verdict:** confirmed.
- **Reopened:**
  - GoTime version history: 2.1.0 Halloween "Candy Run" game; 2.3.2 Thanksgiving themes; 2.3.3 "Turkey Trot".
  - GoTime feed: exactly 1 of 12 reviews mentions the game (2026-11-03, "FUN").
- **Pattern:** single.
- **Still true:** yes.
- **In this repo:** none.

**Not checked:** voice-paid-logs F12/C4/C6, how-built F15, dead F12, makers F4, intl-learner-apps F7/F8, rules-2026 F5/F11 source pages, the r2-forum-voice TikTok hubs (they do not open), and the r2-screen-off-loss counts. I did not re-run those notes' own numbers. I wrote no repo files.

## Checker 3

## Checker report: C3, C6, C9, C12, C15, D3.1-D3.6

I made about 42 tool calls and wrote no files. Every item below was checked. The three PDFs I re-opened (CO, VA, WI) were downloaded through WebFetch and turned into text with pdftotext in F:\temp\claude\s\976009164625\scratchpad\pdf.

### C3 - More state-form prints
- **Verdict:** confirmed, but the order needs to change.
- **Reopened:**
  - CO DR 2324 (02/11/22) PDF. It says DR 2324 "is the only log sheet acceptable" unless the log comes from a state-approved school or 3rd-party tester. Its columns are only Date, Verifier's Initials, Driving Time, Night Driving Time and Comments, so it is a cheap print.
  - dmv.nv.gov/driveeduteens.htm. Families must use RoadReady or DLD-130: "Other logs will not be accepted." A parent signs page 1 of DLD-130 even with the app. The DLD-130 PDF itself is still unopened.
  - VA VDOE guide (July 2024, school mirror) pp. 48-50. Columns are Date, Skills Practiced, Day/Night/Total Minutes, Parent Initials and Comments. The footer certifies 45 hours with 15 after sunset, plus the parent's licence number. This matches rules-2026 F1.
  - WI HS-303 7/2021. It says the form is "provided for your convenience" and names RoadReady.
  - gotimelog.com forms-by-state: 14/14/10/13 split, checked Oct 2026. It files WI and MI under "Any log".
  - GoTime's App Store page: says Pro fills the official form "in the states that have one".
  - SDL RSS: one 2026-09-04 review where the hours had to be copied onto paper for the Nevada DMV.
  - The MI PDF returned 403.
- **Pattern:** yes. CO, NV and MN accept only their own form, from primary or official pages.
- **Still true:** yes.
- **In this repo:** `FORMS` covers OH, CA, TX, MN, IN and FL, and the rest fall back to `genericLogHTML`. B38 marks VA as blocked, but the mirrored July 2024 text is now in hand. The choice of mirror versus an official VDOE copy is Nick's (B38 is needs-decision).
- **Order problem:** WI and MI accept other formats, so they belong after the hard gates. NC DL-4A is named by three rivals but is missing from C3's list. ME, VT, ID and NE rest on search snippets only.
- **Suggested order:** CO, NV, VA, then NC, VT, ME, ID, NE, then WI and MI, then the one-page certifications.
- **Value/Size:** 3. CO is S, VA is S, NV is M (the form still has to be opened). The whole list is L.

### C6 - Manual entry and quick add traps
- **Verdict:** weakened. Most of it already exists, and one real gap was found.
- **Reopened:**
  - RoadReady Ohio RSS page 1: 6 same-day-entry complaints (2026-01 to 2026-08), 1 about the time picker scrolling through AM slots, 1 "24 hours" complaint that is probably about total hours, and 0 about required miles or road type.
  - voice-paid-logs F10 text: "DMV requires actual start-stop times".
- **Pattern:** yes for same-day entry and pickers. No for miles and road type: neither the Ohio feed nor teen-ux F4 (about 5 reviews) supports them.
- **Still true:** yes, for rivals.
- **In this repo, already handled:**
  - `saveManualDrive` uses a native date input with no max, so today works. Only future times are refused.
  - `type=time` inputs give to-the-minute times.
  - The only cap is a 24 h sanity limit per drive.
  - Miles and road type are not required.
  - Road-type tags are multi-select checkboxes (`toggleChip`, B11).
  - Prints use `fmtFormTime` / `fmtTime`, which show the real minute.
- **The gap:** a manual drive with no start time (`timeUnknown`) is stored at local noon. `FORMS.OH`/`TX`/`FL` and `genericLogHTML` then print "12:00 PM" as if it were a real start time; no print reads `timeUnknown`. Quick add ("A drive that just ended") prints now minus the duration.
- **Value/Size:** 2, S. Fix only the `timeUnknown` print by leaving the cell blank and warning, as `missingLicenseNote` does.

### C9 - Storage and install safety
- **Verdict:** confirmed for `persist()` and the install guide. The PERMISSION_DENIED part is already handled.
- **Reopened:**
  - webkit.org/blog/14403. WebKit grants `persist()` "based on heuristics", and a persistent origin is excluded from eviction.
  - webkit.org/blog/10218. The 7-day cap applies to Safari use. Home Screen apps are "not part of Safari", and deleting their data would be a bug.
  - The iOS 26 denial report was not reopened. r2-screen-off-loss F11 already rates it unconfirmed.
- **Pattern:** some (two first-party WebKit pages).
- **Still true:** yes.
- **In this repo:**
  - No `navigator.storage` call anywhere.
  - No standalone/display-mode detection or install guide.
  - `backupLineHTML` (around line 3265) shows sync or export age only, with nothing about install state.
  - The watchPosition error path already handles `err.code===1` (around line 3824).
  - `checkGpsPermission` uses `permissions.query`, which is flaky. It only drives the warning banner from `gpsWarnHTML` and does not block a start.
- **Value/Size:** 2. `persist()` plus the "not installed" backup line is S. The iOS install guide is S-M. The real-device test is manual work for Nick.

### C12 - Second supervisor logs from their own phone
- **Verdict:** weakened.
- **Reopened:**
  - SDL RSS page 1: 1 review (2026-10-02, 2 stars) says parents can't share a log with each other.
  - GoTime App Store page: "Every parent and supervisor logs to the same log from their own phone."
- **Pattern:** no, and the round-3 notes cut against it. r3-two-phone-logging F1-F3 and F10: 33 of 1,421 reviews (2.3%) and 13 of 873 negatives (1.5%) mention it. None of the 33 asks for the second adult to start a drive as a separate need. 28 of 33 want one shared log, which the existing sync code already gives: a second phone is a full writer.
- **Still true:** rivals do ship it.
- **In this repo:** E2E sync (`connectSyncCode`, `mergeSyncData`). The parent link stays read-only except B37 approvals.
- **Value/Size:** 1, S. Only make "a second parent's phone can join with the sync code" visible. A parent-link write path should not be built without a new design approved by Nick.

### C15 - Duplicate or overlapping drive warning
- **Verdict:** confirmed.
- **Reopened:** Clocked's App Store page: "If parent and teen both log the same drive, Clocked helps catch possible duplicates." clockedlog.com itself does not say it. GoTime 1.5.2 (Aug 14) fixed duplicate driver profiles that made drives look missing.
- **Pattern:** single rival.
- **Still true:** yes.
- **In this repo:**
  - `mergeSyncData` and `applyImport` dedupe by `id` only.
  - `saveManualDrive` and `saveQuickDrive` have no overlap check.
  - The only overlap guard is `backfillStart`, which clamps a live drive's start to the previous drive's end; its `prevEnd` scan can be reused.
  - The co-parent-by-sync-code path makes two-phone double logging plausible.
- **Value/Size:** 2, M. Warn, never block (see D3.4).

### D3.1 - No native wrapper or background-location path; no "screen off" claim
- **Verdict:** confirmed.
- **Reopened:** WebKit bug 193946 was closed RESOLVED LATER on 2025-11-04, pending an agreed standard. A 2019 comment says screen-off background running "is not something WebKit supports on iOS".
- **Pattern:** yes, across 6 review feeds (16 of 1,290 negatives).
- **Still true:** yes.
- **In this repo:** no such claim found.

### D3.2 - No "state approved / DMV approved / GPS verified / all 50 states" claims
- **Verdict:** confirmed.
- **Reopened:**
  - DMV Driving Hours Log App Store page: "All 50 states supported", a record "your examiner will accept", and no DMV-affiliation disclaimer.
  - The NV page above: only the named form or RoadReady is accepted, and a parent signature is still required.
- **Pattern:** yes.
- **In this repo:** clean.
  - The only "state-approved" text is in `STATE_REQS` notes (AL, MN driver-ed courses).
  - `formNote` says the print is not the official form and to check acceptance.
  - Settings says requirements are "sourced from IIHS and state DMV sites".

### D3.3 - No Play TWA or App Store wrapper for now
- **Verdict:** confirmed.
- **Reopened:** Play help 14151465. Personal accounts created after 2023-11-13 need at least 12 testers opted in for 14 consecutive days, and an opt-out restarts the count.
- **Caveat:** "A TWA does not fix screen-off GPS" is an inference (how-built F11 is single-source). It rests on Chrome's foreground-only geolocation.

### D3.4 - No hard caps, tamper checks or upload gates
- **Verdict:** confirmed.
- **Reopened:**
  - myLearners AU RSS page 1: 2 one-star reviews (2026-06, 2026-11) saying drives can be logged only if the phone's date comes from the network.
  - Steer Clear RSS page 1: 1 review about the 30-minute frame. The 38-review count across 571 reviews was not recounted.
- **Pattern:** yes.
- **In this repo:** consistent with the claim.
  - The only cap is a 24 h per-drive sanity limit (manual and quick add, around lines 2349 and 5267). It is a sanity check, not a policy cap.
  - The TX print warns about over 2 h a day instead of blocking (around line 4914).
  - There is no clock check and no upload gate.

### D3.5 - No periodic background sync, iOS background sync or Web Push for non-installed iOS
- **Verdict:** confirmed.
- **Reopened:** Chrome's periodic-background-sync page. It needs an installed app and a site engagement score above zero, and the browser controls timing.
- **In this repo:** the page never registers sync or push. `rtr-service-worker.js` still has unused `sync` ('drive-sync') and `push` ("future use") listeners. These are dead stubs and could be removed.

### D3.6 - No unsourced safety statistics
- **Verdict:** confirmed.
- **Reopened:** zutobi.com/us/parents/tools says "50% less likely to crash" and names no study, only its own methodology page.
- **Wording to fix in the claim:** per parents-practice F1, the TDP 65% means 65% less likely to fail an on-road test, not fewer crashes. Ehsani's 39% is lower first-year crash risk in an observational study of 82 completers. Any copy must word them that way.
- **In this repo:** no safety statistics in the copy.
