# r2-screen-off-loss (does screen-off / background tracking loss rank as a top-three leaver reason?)
Model Sonnet 5.5, 2026-12-07. Pages opened: 6 App Store review feeds x (mostrecent + mosthelpful) x 10 pages = 120 feed pages (about 2,000 unique reviews), plus 4 web pages and 3 searches. Notes files read: Findings and Candidates of how-built, voice-paid-logs, makers, voice-australia, voice-roadready, voice-course-providers.
Counts are regex tallies over review title plus body, hand-checked for the screen, battery and interruption hits; the loss-cause ranks are approximate (a review can be in several causes).

## Findings
F1. Answer to the brief: NO. Screen-off, phone-sleep, background and interruption loss is not a top-three reason to leave in any app checked. Pooled it is 16 of 1,290 negative (1-2 star) reviews (1.2%); with battery drain 26 of 1,290 (2.0%). Pattern (S1-S6).
F2. RoadReady US (749 negative of 944 reviews, 2017-10 to 2026-12): screen/lock/background loss 8 (1.1%), battery or overheating 11 (1.5%), union about 16 (2%). Rank of about 10th of 12 causes. Top causes: login/account/verify 397 (53%), forced-update or update-loop 334 (44%), lost or deleted hours 209 (27%), crash/blank/freeze 158 (21%), not recording/saving 106 (14%), ads/privacy 77 (10%), score accuracy 58 (7%). Pattern (S1).
F3. The RoadReady screen and battery complaints are almost all new in 2026 and caused by v3.4 itself: 7 of the 8 are dated 2026-04 to 2026-09 and say the update now "requires the phone to be on/unlocked, screen on", with battery drain "50% to 0% in under an hour". RoadReady has moved to the same screen-on model a PWA has, and teens complain of the battery cost. Some (S1).
F4. RoadReady Ohio (31 negative of 60 reviews, 2025-09 to 2026-11): 0 screen/battery/interruption mentions. Top: login 15 (48%), crash/blank 6 (19%), not recording 2. Single feed (S2).
F5. Steer Clear (299 negative of 555, 2018-09 to 2026-12): 1 call/music interruption (2023-06), 0 screen-lock, 1 battery. Rank last. Top: score/motion accuracy 135 (45%), 30-minute trip cap 35 (11%), not recording 28 (9%). Corrects voice-course-providers F1: of the "62 not recording", at most 1 names a call or music; the rest are generic. Pattern (S3).
F6. QLD Learner Logbook (152 negative of 220, 2016-2026-11): background loss 3 (2.0%): 2021-11 phone locked, app closed, trip lost; 2025-08 app resets mid-trip; 2025-09 app "refreshes in the background", trip lost. Rank about 8th. Top: crash/blank 54 (35%), lost hours 28 (18%), update 26 (17%), login 17 (11%). Some (S4); the cause is the app being killed, not the user's screen.
F7. Student Driving Logger (59 negative of 191, 2021-2026-11) is the only app where screen-off is a visible named cause: 4 of 59 (7%): "if your phone goes to sleep the app disconnects" (2022-02), "every time the screen goes dark the app stops recording" (2021-10), "if you leave screen drive is lost" (2021-02), a phone-off wipe (2022-07). Rank about 4th (ads 27%, not recording 25%, lost hours 11%, crash 11%, screen 7%). All four are 2021-2022; none since. Some (S5).
F8. GoTime (App Store feed returned 12 reviews, all 2026-07 to 2026-12, 0 negative): no signal. The single review about screen dimming (makers F14) did not appear; GoTime's 1.5.0 fix is the only evidence. Single (S6).
F9. The cause behind most "stopped recording" is software failure, not screen state: login loss, forced-update loops, crash, migration deleting hours. Those lost-hours and login counts (RoadReady 27% and 53%) are where ReadyToRoll's local-first, no-login design competes; screen-off is not. Pattern (S1, S2, S4).
F10. Who says it: the screen/battery reviewers are mostly caregivers with an active, long-running job (RoadReady 2026 parents mid-log). They quit or go to paper; none says the lack of background tracking is why they left, only that the new screen-on mode drains battery. Some (S1).
F11. iOS 26 PWA geolocation-denied report (how-built F5): NOT confirmed and NOT answered. The Apple Developer Forums thread "Did iOS 26 break geolocation for PWAs?" (2025-10) shows no reply in search extracts; the page itself answered 429 twice, so replies could not be read. Related and acknowledged: WebKit bug 275950 (permissions.query reports the wrong state; marked duplicate of 293089, fixed 2025-05/06) and a 2026-11-26 comment that Home Screen web apps still show "prompt" after reload when "Other Websites" is Ask, tracked in new bug 333241. A separate 2025-03 forum thread (no replies) says a WebView-hosted PWA is re-prompted about daily while a Home Screen PWA prompts once. Net: permission-state reporting is flaky; no confirmed denial-on-launch regression on a Home Screen app. Some (S7, S8, S9).
F12. What is still left against the "no": every review feed is only the newest and most-helpful 500 per app, so it is a sample; the US Play Store reviews, RoadReady's own v3.4 changelog and reddit were not read. Single.

## Candidates
- Do not build a native wrapper or background-location path for leaver reasons: the verdict is no (F1-F5, F9). Keep how-built's "PWA only, revisit later" rule, and the revisit trigger is not met.
- Say plainly before Start and on the drive screen that the screen must stay on and the app in front; RoadReady, now screen-on too, is paying in battery complaints (F3). Partly exists (wake lock); the plain pre-start line is new. Also tell people to plug in or use a car charger, since the 2026 battery complaints are about this. (F2, F3)
- Keep a low-power feel: do not add continuous high-rate GPS or sensor sampling beyond what drives need; RoadReady's v3.4 sensor use drew battery and overheating complaints (F3). Coaching is opt-in (exists); check its cost on a one-hour drive on a mid phone.
- Resume after a hidden page: show hidden time and offer a one-tap gap fill; this answers QLD and Student Driving Logger cases (F6, F7). Partly exists (`rtr_active`, GPS gaps).
- Lead with what actually drives leaving: no login, no forced update, never lose hours, offline (F2, F9). Exists; make it the headline in landing copy aimed at RoadReady leavers (voice-paid-logs C6).
- Optionally real-device test geolocation permission in an iOS 26 Home Screen install (fresh install, after reload, "Other Websites" set to Ask); handle `PERMISSION_DENIED` from the actual call, not `permissions.query` (F11). Partly: one test before any claim.
- Do not claim "tracks with the screen off" anywhere; do not promise anything the PWA cannot do (F1, F7).

## Detail
Feeds: `itunes.apple.com/<cc>/rss/customerreviews/page=1..10/id=<id>/sortby=mostrecent|mosthelpful/json`, merged and de-duplicated by review id, kept in the scratchpad.
| App (id) | Unique reviews | Negative (1-2) | Date range | Screen/bg | Battery | Call/music/other app |
|---|---|---|---|---|---|---|
| RoadReady US (699534935) | 944 | 749 | 2017-10..2026-12 | 8 | 11 | 2 |
| RoadReady Ohio (6748363429) | 60 | 31 | 2025-09..2026-11 | 0 | 0 | 0 |
| Steer Clear (1434324487) | 555 | 299 | 2018-09..2026-12 | 0 | 1 | 1 |
| QLD Learner Logbook AU (1094522699) | 220 | 152 | 2016-06..2026-11 | 3 | 0 | 0 |
| Student Driving Logger (1535395757) | 191 | 59 | 2021-01..2026-11 | 4 | 0 | 0 |
| GoTime (6759268978) | 12 | 0 | 2026-07..2026-12 | 0 | 0 | 0 |
Pooled negatives 1,290 (GoTime counts 0); screen/bg 15 plus 1 other-app = 16; battery adds 10 distinct beyond the overlap, to about 26.
Loss-cause shares (of negatives, multi-label, approximate):
- RoadReady US: login 53, update loop 44, lost hours 27, crash 21, not saving 14, ads/privacy 10, score 7, forgot/manual start 4, battery 1.5, screen 1.
- Ohio: login 48, crash 19, not saving 6, lost hours 6.
- Steer Clear: score 45, 30-min cap 11, not saving 9, crash 5, login 2, lost 2.
- QLD: crash 35, lost hours 18, update 17, login 11, not saving 5, screen 2.
- Student Driving Logger: ads 27, not saving 25, lost 11, crash 11, login 6, screen 7.
Separation of causes asked in the brief: login (RoadReady 397, Ohio 15, QLD 17, Steer Clear 6, SDL 4), crash or update (RoadReady 158 crash plus 334 update-loop, QLD 54 plus 26, Steer Clear 15 plus 5, SDL 7 plus 1) were each 5 to 50 times more common than screen loss.
Short quotes (verbatim, under 15 words):
- RoadReady 2026-09: "Having to keep the screen on for all new drives is ridiculous" (S1)
- RoadReady 2026-04: "Eventually the phone goes to sleep" and the timer reset (S1)
- Student Driving Logger 2021-10: "Every time the screen goes dark the app stops recording." (S5)
- Student Driving Logger 2022-02: "if your phone goes to sleep the app disconnects" (S5)
- Steer Clear 2023-06: "the app stops working if you play music or if someone calls" (S3)
- QLD 2025-09: "it will often refresh the app in the background" (S4)
Reconciling earlier counts: voice-roadready F16 (34 "auto-timer not saving / stopped tracking" of 80 pre-2026 negatives) and voice-course-providers F1 (62 "not recording") are both generic failure counts. Re-reading the same live feeds finds 1 named call or music cause among Steer Clear's not-recording reviews; for RoadReady the pre-2026 reviews were not separated by cause, so the 34 is not re-checked. Stops are mostly unexplained or tied to login, update, crash.
iOS 26 PWA thread: developer.apple.com/forums/thread/804381 ("Did iOS 26 break geolocation for PWAs?", 2025-10-17); WebKit bug 275950 (2024-06 report, confirmed 2025-05-27, duplicate 2025-06-06, new comment 2026-11-26 filing bug 333241); thread 775716 (2025-03, 0 replies, 636 views).

## Not reached
- developer.apple.com/forums/thread/804381 - returned 429 twice; wanted the replies, if any. Treat "no answer" as unverified.
- discussions.apple.com/thread/256167096 - redirected to support.apple.com home.
- WebKit bugs 293089 and 333241 - not opened; known only from 275950's text.
- US Play Store reviews for RoadReady and LaneUp - no free endpoint tried; wanted screen-off and battery counts on Android, where background GPS is available.
- Reddit threads for "keeps stopping when screen locks" - blocked per sources.md; not tried.
- RoadReady v3.4 release notes - not opened; wanted the stated reason for the keep-screen-on requirement.

## Sources
S1. https://itunes.apple.com/us/rss/customerreviews/page=1/id=699534935/sortby=mostrecent/json (pages 1-10, both sorts) - RoadReady US reviews - 2017-10 to 2026-12-04 - 2026-12-07
S2. https://itunes.apple.com/us/rss/customerreviews/page=1/id=6748363429/sortby=mostrecent/json (pages 1-10, both sorts) - RoadReady Ohio reviews - 2025-09 to 2026-11 - 2026-12-07
S3. https://itunes.apple.com/us/rss/customerreviews/page=1/id=1434324487/sortby=mostrecent/json (pages 1-10, both sorts) - Steer Clear reviews - 2018-09 to 2026-12-04 - 2026-12-07
S4. https://itunes.apple.com/au/rss/customerreviews/page=1/id=1094522699/sortby=mostrecent/json (pages 1-10, both sorts) - QLD Learner Logbook reviews - 2016-06 to 2026-11 - 2026-12-07
S5. https://itunes.apple.com/us/rss/customerreviews/page=1/id=1535395757/sortby=mostrecent/json (pages 1-10, both sorts) - Student Driving Logger reviews - 2021-01 to 2026-11 - 2026-12-07
S6. https://itunes.apple.com/us/rss/customerreviews/page=1/id=6759268978/sortby=mostrecent/json - GoTime reviews (12 returned) - 2026-07 to 2026-12-05 - 2026-12-07
S7. https://bugs.webkit.org/show_bug.cgi?id=275950 - WebKit bug, Permissions API geolocation state - 2024-06-27, last comment 2026-11-26 - 2026-12-07
S8. https://developer.apple.com/forums/thread/775716 - location permission re-prompt in WebView-hosted PWA, 0 replies - 2025-03 - 2026-12-07
S9. https://developer.apple.com/forums/thread/804381 - "Did iOS 26 break geolocation for PWAs?" - 2025-10-17 - seen only in search results, page 429
