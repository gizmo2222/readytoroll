# how-built (PWA capabilities, open-source loggers, native wrapper)
Model Sonnet 5.5, 2026-12-07. About 40 pages opened (WebFetch), 13 searches. Reddit not tried (blocked per sources.md).
Many fetches went through a summarising model; where a page did not say something, that is stated, not filled in.

## Findings
F1. Screen-off GPS is impossible for a PWA on both platforms, and no standard is coming. WebKit closed the background-geolocation request on 2025-11-04 as LATER "till an agreed standard"; its engineer said in 2019 WebKit does not run sites in the background with the screen off on iOS. Chromium's 2016 proposal never got an owner. Pattern (S1, S2, S3, S4).
F2. Chrome/Android: `watchPosition` works only while the page is visible and the screen is unlocked; Chrome does not keep it alive in the background (MDN-style guidance via S4/S5: "may stop reporting ... when the screen ... is turned off"). Some (S4, S5; the sources are anecdotes and a mailing-list reading, no first-party Chrome statement found).
F3. Screen Wake Lock now works for installed iOS web apps (fixed in iOS 18.4, March 2025; bug 254545 open 2023-03 to 2025-03). Chrome 84, Firefox 126, Safari 16.4 in the browser. The lock is released whenever the page is hidden (app switch, minimise) and must be re-requested on `visibilitychange`; the Chrome page does not say about screen-off. So "keep the screen on, app in front" is the only PWA drive mode on both OSes. Pattern (S6, S7, S8).
F4. iOS PWA gaps still open: no Background Sync, no Periodic Sync, no Background Fetch, no `beforeinstallprompt` (no install banner). Web Push works only for Home Screen installs (16.4+), Declarative Web Push since 18.4 needs no service worker. Pattern (S9, S8, S10).
F5. iOS 26 (Sept 2025): every site added to the Home Screen opens as a web app by default, even without a manifest; users can opt out. One developer thread says adding takes "at least five taps" (single, unofficial). Separately one dev thread reports geolocation read as denied in an iOS 26.0.1 PWA that worked on iOS 17, no answer posted. Some (S9, S11, S12). Worth a real-device test of the permission flow on iOS 26.
F6. iOS storage: the old 7-day eviction cap does not apply to Home Screen apps (WebKit: Apple would treat deletion of first-party data there as a serious bug). In the Safari tab it does apply (7 days of Safari use without interaction). Quota is 60% of disk per origin for both; eviction is LRU under pressure; `persist()` is granted by heuristic, such as being a Home Screen app. Pattern (S13, S14). Teens who never "install" are exposed; the backup-health line matters.
F7. Android PWA extras: Periodic Background Sync works only in an installed Chrome PWA, gated by a site engagement score, and the browser decides timing. It cannot be used for anything time-critical. Single (S15).
F8. Native logging done well is a known recipe: GPSLogger exposes a time interval, a distance filter (also kills stationary drift), an accuracy filter, "duration to match accuracy", an absolute timeout, and warns that Android Doze and vendor battery managers stop logging unless the user picks "Allow all the time" and disables battery optimisation. Single detailed (S16); consistent with S17.
F9. OpenTracks' hardest user problem is auto-pause: its idle threshold, GPS accuracy and distance interval together produce gaps and distance that differs between app and export; a user's fix was a longer idle threshold (30 s) and a shorter distance interval. The maintainer's answer was "tune the settings". Some (S17, S18 snippets). Lesson: show gaps visibly instead of silently pausing; ReadyToRoll's gap handling already does this.
F10. A thin native wrapper is the only route to screen-off logging. Capacitor core Geolocation explicitly "does not support background geolocation"; the community plugin does (iOS and Android, MIT, v1.2.27 supports Capacitor 8). Catches on Android: a mandatory persistent notification, `POST_NOTIFICATIONS` on 13+, updates stop after about 5 minutes without a legacy-bridge flag, and WebView HTTP is throttled after 5 minutes (S19). Transistorsoft's paid SDK adds motion detection that switches GPS off when stationary but needs a licence for Android release builds; price not found (S20).
F11. A TWA does not help: it renders in the user's Chrome, so Chrome's foreground-only geolocation applies, and the host app cannot touch web storage. Single (S21); the page does not address geolocation, so this is inference from F2.
F12. Store cost and friction. Apple Developer Program 99 USD/year (fee waiver only for nonprofits, schools, government) (S22). Google Play 25 USD once (search-result sources, not Google's page; S23). New personal Play accounts (after 2023-11-13) need a closed test with 12 testers opted in for 14 continuous days before production; organisation accounts are exempt (S24, S23). Play background location needs a declaration form with a video, a prominent in-app disclosure, and approval for one core feature; "safety" qualifies, convenience does not; foreground-service location must stop when the user action ends (S25). Apple 4.2 rejects "repackaged websites" so a wrapper needs native value; background location is a legitimate native feature but no approval report was found for this case (S26, S27).
F13. Android developer verification: from 2026-09-30 in Brazil, Indonesia, Singapore, Thailand, global in 2027, apps from unverified developers get an advanced sideload flow; Play distribution registers you automatically; "limited distribution" for hobbyists is capped at 50 devices (S28). It does not affect a Play release; it would affect an APK link on metacrystal.com.
F14. Competitors already ship the screen-off piece natively: LaneUp's listing says background GPS keeps recording when the phone is locked; RoadReady warns background GPS "can dramatically decrease battery life", is 3.1 of 5 from about 21K ratings with recent login and logout complaints, and has ads; DriveLogs charges a one-time 4.99 USD after 2 free hours. All three are store apps; none has a visible review base on the pages opened (S29, S30, S31). RoadReady's public review feed returned nothing via the RSS endpoint (S32).
F15. Open-source teen loggers are almost absent. The only one found (Drive Logger, iOS, Apache-2.0, ronan18) has 3 stars, 11 commits, last update May 2024, stores everything on device, and starts/stops by a one-tap timer with manual entry; no GPS route. A reviewer of it complained it cannot pause (a stop for food makes two entries). Single (S33, S34).

## Candidates
- Keep PWA-only for now; do not wrap. The screen-off gap is real (F1, F2, F10) but the cost is a second codebase, store review, background-location declaration, a persistent notification and licence risks (F10, F12). Revisit only if the counted user voice from the other workers names screen-off loss as a top-three reason families leave.
- If a wrapper is ever built: Capacitor plus the community background-geolocation plugin, Android first (25 USD one time, but 12-tester closed test for 14 days; F12), iOS only if Apple 4.2 can be met with native location plus push. Budget about 99 USD/year for iOS. (F10, F12)
- Drive screen: make the "screen must stay on and app in front" fact explicit before Start, re-request the wake lock on `visibilitychange`, and on return show how long the page was hidden and offer a one-tap gap fill. Wake lock is "exists" (CLAUDE.md `wakeLock`); the explicit pre-start guidance and gap-on-return prompt are "partly" (forgotten-start backfill and GPS gaps exist). (F3, F9)
- Treat a hidden page as a known failure state, not an error: the `rtr_active` checkpoint exists; add a visible "tracking paused while hidden" marker so no fake distance appears. "partly" (F2, F9)
- iOS install help: since there is no install prompt, add a short Add-to-Home-Screen guide for iOS 26 (default-web-app behaviour, opt-out toggle) and test geolocation permission on a real iOS 26 device. (F4, F5)
- Storage: prompt Safari-tab users to install (7-day cap applies in the tab) and call `navigator.storage.persist()`; backup-health line exists, so extend it to say "not installed: data can be cleared". "partly" (F6)
- Do not build periodic sync or iOS background sync; they are unavailable or unreliable (F4, F7). Do not build a TWA (F11).
- Do not rely on Web Push on iOS for reminders unless the app is Home Screen installed; `.ics` reminders and the in-app nudge exist and are the safer path. (F4)
- Gaps: show a gap marker and let the parent or teen choose to fill it, rather than silently auto-pausing; tune stop detection conservatively (it currently warns at 5 minutes and stops at 10). "exists" (F9)

## Detail

### iOS / WebKit capabilities (S8 firt.dev notes, S9)
- Web Push: iOS/iPadOS 16.4, Home Screen apps only. Declarative Web Push: 18.4, Home Screen only, no service worker needed (S10 WebKit 18.4 post).
- Background Sync, Periodic Sync, Background Fetch: listed not supported.
- Wake Lock: 16.4 in Safari; 18.4 for Home Screen apps (S7). Bug open 2023-03-27, fixed 2025-03-31 per Jen Simmons; a 2025-12-04 "regression" on 26.1 was retracted as a browser detection bug.
- Storage Quota API since 17; Persistent storage since 15.2.
- No `beforeinstallprompt`.
- iOS 26: every added site opens as a web app by default; SVG manifest icons.
- EU: Apple announced in Feb 2024 it would remove Home Screen web apps in the EU under the DMA, then reversed it on 2024-03-01 before iOS 17.4 shipped (S35 search only; MacRumors page not opened). Nothing found on iOS 26 EU status.
- Geolocation: Forrester lists background geolocation as not available to iOS web apps (search snippet, page not opened).

### Background geolocation standards trail
- Chromium-dev 2016-11-24: "Background Geolocation for Progressive Web-Apps" (service worker, distance/interval/accuracy/loiter filters). Proposer did not plan to implement; no bug filed; thread ends 2016-11-29 (S3).
- WebKit bug 193946: reported 2019-01-28, privacy objection and no iOS screen-off execution 2019-06, closed LATER 2025-11-04 (S2).
- W3C geolocation-sensor thread 2025-11: a participant's reading is that location is unavailable when the screen is off or locked (S36). It is a reader's understanding, not a spec statement.

### Open-source loggers
- GPSLogger (mendhak): interval is a suggestion not a promise; distance filter discards stationary drift; accuracy filter; absolute timeout so a search indoors ends; "choose best accuracy in duration"; Doze guidance quoted above; advice to keep the app foreground before locking (S16). Auto-stop not covered on the page.
- OpenTracks: needs only fine and background location, no Internet, no analytics; idle threshold, accuracy and distance interval are settings; issue 1865 shows in-app distance far below exported GPX near pause markers; issue 1756 says idle detection can fail with only non-GPS sensors (S17, S18; search snippets and one opened discussion). Repo archived on GitHub, moved to Codeberg; Codeberg page did not describe settings.
- Capacitor community background-geolocation: `distanceFilter` default 0, `stale` default false, required notification text on Android, cannot pause a watcher, only add or remove (S19).
- Transistorsoft: motion-detector toggles GPS off when stationary; licence for Android release builds; 30-day trial; iOS terms and price not read (S20).

### Store rules and costs
- Apple: 99 USD/year, nonprofit/school/government waiver (S22). Guideline 4.2: "elevate it beyond a repackaged website"; 2.5.4 lists location as a valid background service; 5.1.5 requires purpose and consent; Kids Category (1.3) rules would not apply to a 16-17 audience unless the app presents as "for kids" (S26; page truncated at 100000 characters, the last part not read).
- Apple wrapper reports: a June 2026 forum thread has no Apple reply (S27); a vendor blog ranks risk: raw WKWebView high, PWABuilder medium, Capacitor with native features lower, with push the strongest single addition (S37). Vendor view, not Apple policy.
- Google: 25 USD one time (search-result sources only); personal accounts created after 2023-11-13: 12 testers x 14 days closed test (S24, quoted from Google's page); one Android Authority snippet said 20, treated as stale. Background location declaration details in F12 (S25). Organisation accounts need a D-U-N-S number (S38).
- Android developer verification dates: 2026-06 early access, 2026-08 advanced flow and Console API, 2026-09-30 four-country enforcement, 2027 global (S28).

### Competitor listings opened (all free-to-read store pages)
- LaneUp (iOS, Jorvik Labs LLC, 2026): background GPS while locked; one rating, 5.0; free, one account covers all; version notes 1.1.46 and 1.1.54 mention a level feature (S30).
- RoadReady (iOS, Safe Roads Alliance): 3.1 of 5, about 21K ratings; version 3.4.16; notes "Fixed the logout issue", "Signup issues fixed"; Face ID added in 3.4.12; manual entry 15-minute steps and required distance said by some reviewers; contains ads (S29).
- DriveLogs (iOS id6761263598): "tracks every minute automatically", one-tap timer with automatic day/night, manual backfill; free for the first 2 hours then 4.99 USD one time; too few ratings to display (S31). Its Trustpilot page has 0 reviews (S39).
- Drive Logger (iOS): reviews opened via RSS, 7 returned, 2 relevant: no pause (2025-03) and positive 2020 (S32).
- RoadReady Ohio (iOS): 10 recent reviews returned; one 1-star (2025-09-29) says the app froze when adding a son; one 5-star (2025-10-06). Too few to count (S32).
- Play Store pages for DriveLogs and DriveMint opened but returned only titles; no detail (S40, S41).

### What I could not confirm
- Whether Chrome on Android stops `watchPosition` after the screen turns off in 2026 on a current build; evidence is anecdote and mailing-list text. A 10-minute test on a real phone would settle it for both OSes.
- Whether iOS 26 broke PWA geolocation (one unresolved forum report).
- Battery cost of continuous web geolocation versus a native foreground service; no measurements found.

## Not reached
- https://discussions.apple.com/thread/256167096 (redirected to support.apple.com): the iOS 26 geolocation thread replies; developer.apple.com thread 804381 returned 429.
- https://support.google.com/googleplay/android-developer/answer/9799150 answered a different page (location policy); Play's registration-fee page not opened, so 25 USD rests on search-result sources.
- https://play.google.com/store/apps/details?id=app.drivelogs and `com.drivemint.app`: only titles came back.
- https://codeberg.org/OpenTracksApp/OpenTracks settings and README_API.md: wanted idle, accuracy and gap defaults.
- docs.transistorsoft.com/purchase: wanted the licence price. docs.transistorsoft.com/capacitor/BackgroundGeolocation: stop detection and odometer.
- Apple's guideline page was cut off after 100000 characters (the last 14387 characters unread).
- MacRumors/Register articles on the EU reversal were not opened (search summary only).
- Reddit and Stack Overflow threads on "PWA GPS screen off" were not searched (403 on Reddit per sources.md; budget used on primary pages).
- Chrome's own release notes and chromestatus for any 2026 background-location feature were not checked.

## Sources
S1 https://bugs.webkit.org/show_bug.cgi?id=193946 - WebKit bug "Background Geolocation", closed LATER 2025-11-04 - 2019/2025 - opened 2026-12-07
S2 same as S1 (privacy and iOS screen-off comments 2019-06)
S3 https://groups.google.com/a/chromium.org/g/chromium-dev/c/kDq4t93zbpA - Chromium intent to implement background geolocation - 2016-11 - 2026-12-07
S4 https://lists.w3.org/Archives/Public/public-device-apis-log/2025Nov/0012.html - W3C geolocation-sensor thread - 2025-11 - 2026-12-07
S5 https://progressier.com/pwa-capabilities/geolocation - PWA capability page, screen-off warning - n.d. - 2026-12-07
S6 https://developer.chrome.com/docs/capabilities/web-apis/wake-lock - Chrome wake lock doc - n.d. - 2026-12-07
S7 https://bugs.webkit.org/show_bug.cgi?id=254545 - wake lock in Home Screen apps, fixed 18.4 - 2023-2025 - 2026-12-07
S8 https://firt.dev/notes/pwa-ios/ - iOS PWA compatibility notes - 2026 - 2026-12-07
S9 same as S8 (iOS 26 default web app)
S10 https://webkit.org/blog/16574/webkit-features-in-safari-18-4/ - Safari 18.4 features - 2025-03 - 2026-12-07
S11 https://developer.apple.com/forums/thread/801602 - forum, "five taps" claim - 2025-09 - 2026-12-07
S12 https://developer.apple.com/forums/thread/804381 - "Did iOS 26 break geolocation for PWAs?" - 429, only the search summary used - 2026-12-07
S13 https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/ - 7-day cap and Home Screen exemption - 2020-03 - 2026-12-07
S14 https://webkit.org/blog/14403/updates-to-storage-policy/ - quotas, eviction, persist - 2023-09 - 2026-12-07
S15 https://developer.chrome.com/docs/capabilities/periodic-background-sync - periodic sync requirements - n.d. - 2026-12-07
S16 https://gpslogger.app/ - GPSLogger settings and Doze guidance - n.d. - 2026-12-07
S17 https://www.github.com/OpenTracksApp/OpenTracks/discussions/1870 - idle settings and gaps - n.d. - 2026-12-07
S18 https://www.github.com/OpenTracksApp/OpenTracks/issues/1865 and /1756 - search-result snippets only, pages not opened
S19 https://github.com/capacitor-community/background-geolocation - plugin README - n.d. - 2026-12-07 (also https://capacitorjs.com/docs/apis/geolocation)
S20 https://github.com/transistorsoft/capacitor-background-geolocation - paid SDK README - n.d. - 2026-12-07
S21 https://developer.chrome.com/docs/android/trusted-web-activity/overview - TWA overview - n.d. - 2026-12-07
S22 https://developer.apple.com/programs/whats-included/ - Apple Developer Program price - n.d. - 2026-12-07
S23 search results for Play registration fee (cybernews, gitconnected, androidauthority snippets) - not opened
S24 https://support.google.com/googleplay/android-developer/answer/14151465 - 12-tester rule - n.d. - 2026-12-07
S25 https://support.google.com/googleplay/android-developer/answer/9799150 - Play background location policy - n.d. - 2026-12-07
S26 https://developer.apple.com/app-store/review/guidelines/ - App Review Guidelines - n.d. - 2026-12-07
S27 https://developer.apple.com/forums/thread/829592 - WebView-wrapped PWA review question - 2026-06 - 2026-12-07
S28 https://developer.android.com/developer-verification/guides - Android developer verification - 2026 - 2026-12-07
S29 https://apps.apple.com/us/app/roadready/id699534935?uo=2 - RoadReady listing - 2026 - 2026-12-07
S30 https://apps.apple.com/us/app/laneup/id6760084574 - LaneUp listing - 2026 - 2026-12-07
S31 https://apps.apple.com/us/app/id6761263598 - DriveLogs listing - 2026 - 2026-12-07
S32 https://itunes.apple.com/us/rss/customerreviews/page=N/id=<699534935|6748363429|1533511069>/sortby=mostrecent/json - RoadReady returned 0 entries; RoadReady Ohio 10; Drive Logger 7 - 2026-12-07
S33 https://github.com/ronan18/DriveLogger - Drive Logger source - 2024 - 2026-12-07
S34 https://alternativeto.net/software/drive-logger/about - Drive Logger listing - 2025 - 2026-12-07
S35 search results MacRumors/Register on EU web apps - not opened
S36 same as S4
S37 https://vp0.com/blogs/convert-pwa-to-ios-app-fast-2026.md - vendor blog on wrapper approval - 2026 - 2026-12-07
S38 https://support.google.com/googleplay/android-developer/answer/10788890 - Play account verification - n.d. - 2026-12-07
S39 https://www.trustpilot.com/review/drivelogsusa.com - 0 reviews - 2026-07 claim - 2026-12-07
S40 https://play.google.com/store/apps/details?id=app.drivelogs - title only
S41 https://play.google.com/store/apps/details?id=com.drivemint.app - title only
