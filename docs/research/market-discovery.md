# Market and discovery: how US families find a driving log app (serves Q5)
Model Sonnet 5.5, 2026-12-07. Pages opened: 22 readable (App Store listings, state PDFs, press releases, IIHS, mwm.ai) plus 10 iTunes Search API calls (8 terms by curl, 2 by fetch). Searches run: 14. About 50 tool calls. Reddit and YouTube could not be read.

## Findings
F1 (pattern) The only proven reach channel for a log app is a state partnership, not search or the store. RoadReady (Safe Roads Alliance, since 2013) is named on state pages and forms: Wisconsin HS-303 says "or use the RoadReady mobile app", Michigan's log lists it as a preferred format, Delaware hands out a printed guide at DMV permit counters, Ohio built its own variant with the state. Sources S1, S2, S6, S7, S9, S14, S17.
F2 (some) RoadReady is large but weak: 21,018 iOS ratings at 3.06 stars; mwm.ai estimates 2.5M+ downloads and 1.4/5 on 4,708 written reviews (editorial estimate, not an official figure). Latest release 3.4.16 (2026-11-18) moves partner content and changes "how ads display on Home and during takeovers". A GoTime reviewer says they switched from RoadReady. S2, S10, S13.
F3 (some) Ohio shows what a state wants: RoadReady Ohio (launched 2025-09-29 with a law covering all under-21 applicants) can sync with the BMV database to produce the BMV affidavit and log after 50 hours, but paper is explicitly still accepted. 1,815 iOS ratings at 4.67 after about 14 months. The state's parent site had 69,000 visitors but only about 340 completed the free orientation. No third party can offer that sync. S3, S8, S18.
F4 (pattern) No state gate for app approval was found. What states actually require is a parent-signed certification on the state's own log: NY MV-262 (50 h, 15 after sunset, signed, felony warning), MN (50 h, or 40 h with a parent class; "logs completed on any other document will not be accepted"), CO (DR2324 only, unless a state-approved commercial log is used, per a search summary), WI (parent certifies; instructor hours count double, max 5). Michigan says other formats are accepted. So the thing that decides "will it be accepted" is the printed form, not the app. S4, S5, S6, S15, S16.
F5 (pattern) The 2026 iOS store is flooded and new entrants stall. In 8 search terms I found 64 log-like apps (test-prep and mileage apps removed); 46 were released in 2026 and 35 of those have 10 ratings or fewer; only 4 have 100+. Best new one: GoTime (2026-02-23, 393 ratings, 4.81). The older leader is Student Driving Logger (2020, 6,543 ratings, 4.67). A PWA with no listing starts below all of them in store search. S11, S12.
F6 (pattern) Price is "free to log, pay for the PDF or after two hours". GoTime Pro $3.99/mo or $19.99/yr; DMV Driving Hours Log Pro $2.99/wk, $17.99/3 mo, $29.99/6 mo, $19.99 Pro, $39.99 lifetime (free for the first 2 hours); DriveLogs $4.99 one-time after 2 hours; Clocked $4.99 one-time PDF unlock; Student Driving Logger $3.99 remove ads; Teen Driving Log $1.99 paid; LaneUp free, no purchases. RoadReady is free with ads. Free, ad-free and free PDF export is a real difference. S19, S20, S21, S22, S23, S24.
F7 (some) Families search by form, not by app. Web results for generic "driving log" queries were all state PDFs and app listings; no web-only (no install) tool appeared in any result. TikTok topic pages that exist are form-shaped: "Indiana log of supervised driving practice", "how to fill out Aceable driving log". Single-source and indirect (search-result pages only, no view counts). S25, S26.
F8 (some) Driving schools are makers or bundlers, not referrers. Safeway Driving School (MN) made its own log app (38 ratings, last updated 2020); 207 Driving School LLC published one on 2026-12-01 (0 ratings); Aceable and Zutobi put a log inside the paid course's parent portal. No school page recommending a third-party app was found. S11, S27, S28.
F9 (single) Evidence an agency can cite: IIHS and Johns Hopkins (2022) compared about 150 Maryland teen-parent pairs using an app with about 130 on paper over six months. No significant difference in trips or hours; over 9 in 10 would recommend the app; self-reported trips ran about one a week above app-recorded trips. It shows an app is no worse than paper, not that it adds practice. S29.
F10 (some) Launch timing follows rule changes and awareness weeks: Delaware's app was timed to National Teen Driver Safety Week (2013); Ohio's to the 2025-09-30 law. Funding came from sponsors (Ford for Delaware, State Farm for Wyoming). S3, S14, S17.
F11 (single, lead) A free PWA can be listed on Google Play as a Trusted Web Activity (Bubblewrap or PWABuilder), if it meets the install criteria and Play policy; offline failures count as crashes. From a search summary only, not opened. S30.

## Candidates
C1 Add state-form prints where the state accepts only its own sheet: Colorado DR2324 first, then Wisconsin HS-303, New York MV-262 (certification, totals only), Michigan, South Carolina DL-008A, Kentucky, Montana MV-TD. Brief says forms exist for OH, CA, TX, MN, IN, FL only. F4, F7. Partly exists.
C2 One public page per state ("print the [state] supervised driving log, prefilled") that works without installing the app, so a search for the state's form lands on ReadyToRoll. F7, F4. New.
C3 Show in the app, per state, what the state requires and whether its own form is needed or paper is accepted, with the official page linked. F3, F4. Partly (state requirements and form buttons exist).
C4 Keep it free with the PDF and state form included; say so on the page. F6. Exists.
C5 Do not chase a state "approval" process; none was found. Offer instead a one-page note for a DMV or school: what the printout contains, that the parent signs the state form, the IIHS/JHU result. F4, F9. New (document only).
C6 Do not build a Play Store or App Store wrapper yet; test the Play route only after the form pages show search traffic. F5, F11.
C7 Do not build ad-supported or paywalled export. F2, F6.
C8 Time any push to National Teen Driver Safety Week (third week of October) and to state law changes. F10.

## Detail
### iOS search tallies (iTunes Search API, country us, 2026-12-07)
Terms: "driving log", "permit hours", "teen driving log", "driving hours", "learner permit log", "supervised driving log", "permit driving log", "practice driving hours tracker". Results de-duplicated by app id, then filtered by name (log/hours/tracker/permit with driv/permit/road; excluding test, mileage, dash, daily, cdl, trip): 64 apps. Release year: 2026 = 46. Of the 46, 35 have 10 or fewer ratings and 4 have 100 or more (GoTime 393, DMV Driving Hours Log 44 is below; Enroad 6,740, Wheelz 5,220 and Open Road 831 are drive trackers, not permit logs). Counts are approximate; the filter is mine.
Top of "driving log": Student Driving Logger (6,543), RoadReady (21,018), Student Driving Log (156), Safeway Driving Log (38), DMV Driving Hours Log (44). Top of "permit hours": a 0-rating newcomer, then RoadReady, Student Driving Logger, then a 2019 app (16 ratings, 2.69, never updated). Search order is Apple's, not strictly ratings.
Zutobi (permit prep, 239,577 ratings, 4.73) shows up under "learner permit log": test-prep apps hold the audience that has the permit intent.
### Pricing notes
DMV Driving Hours Log and DriveLogs share a wording pattern (free first 2 hours, lifetime unlock), so they may be the same template. GoTime Pro fills "your state's official driving log form" (paid). Clocked says day/night classification, unlimited logging and sync are free; only PDF is paid. LaneUp lists NC, CA, TX, FL logs for free; 1 rating.
### State pages
- Ohio: BMV 5791 affidavit is the form; 50 h with 10 night; app optional.
- MN form text (rev 06/2021): 40 h with a parent class certificate or 50 h without; 15 night; own template only.
- WI HS-303 (7/2021): 50 h, 10 night; qualified instructor hour counts as 2, max 5 hours counted that way; footer names RoadReady.
- NY MV-262 (3/25): 50 h, 15 after sunset; handed to the examiner at every road test.
- MA RMV: parents responsible for 40 h; printable log plus RoadReady promoted. Delaware 2013: app log "can be delivered to the teen's Driver Education instructor".
### Wider channel notes
- Parent's Supervised Driving Program is run by state DMVs and DOTs (WY, RI, NH, NE, KS, IA, NV, MA, DE, ME, DC listed in results); count of states differs by year (21st state in Nevada's launch, "more than 24", "all 50" per MA). Not opened beyond search summaries.
- The Ohio campaign (S3) is the one number on adoption funnels: 69,000 site visitors, 340 course completions.
- One Hilliard (OH) driving school owner is quoted saying the state app does not replace lessons but builds supervisor confidence (via search summary, S18).

## Not reached
- reddit.com: search tool refuses the domain. Wanted: "what do you use to log hours" threads.
- YouTube and TikTok video pages: only topic pages in search; no view counts or comments. Wanted: how parents describe finding an app.
- AppBrain (403), AppGoblin, Sensor Tower: not opened. Wanted: Android install bands for the competitors. Google Play detail pages return 404 or no text to the fetch tool.
- mass.gov RMV press release and log, Michigan SOS log PDF (403): Michigan wording is from a search summary only.
- highways.dot.gov noteworthy practice, reviewjournal.com Nevada article (403): wanted PSDP reach and cost per state.
- Maryland MVA 2019 release and NC DOT supervised-driving PDF (404).
- Virginia DMV 45-hour log page; Colorado DR2324 text (wording taken from a search summary).
- Google SERP ranking itself (no way to read real result order); Play TWA 2026 policy pages.

## Sources
S1 https://apps.apple.com/us/app/roadready/id699534935 - RoadReady listing, v3.4.16, 21K ratings - opened 2026-12-07
S2 https://mwm.ai/apps/roadready/699534935 - editorial stats page, 2.5M+ downloads, 1.4/5 reviews - opened 2026-12-07
S3 https://content.govdelivery.com/accounts/OHIOGOVERNOR/bulletins/3f34868 - Ohio governor release - 2025-09-29 - opened 2026-12-07
S4 https://assets.dps.mn.gov/files/dvs/dvs-supervised-driving-log.pdf - MN log, rev 06/2021 (pdftotext) - opened 2026-12-07
S5 https://dmv.ny.gov/forms/mv262.pdf - NY MV-262 (3/25) - opened 2026-12-07
S6 https://wisconsindot.gov:443/Documents/dmv/shared/hs303.pdf - WI HS-303 7/2021 - opened 2026-12-07
S7 https://www.michigan.gov/documents/sos/Michigan_supervised_driving_log_572744_7.pdf - MI log, search summary only (403)
S8 https://woub.org/2025/10/02/new-law-hits-ohio-rolls-out-roadready-app-help-teens-learn-safe-driving/ - Ohio app optional, paper allowed - 2025-10-02 - opened 2026-12-07
S9 https://news.delaware.gov/2013/10/18/delaware-dmv-launches-new-mobile-app-in-support-of-the-parents-supervised-driving-program - Delaware release - 2013-10-18 - opened 2026-12-07
S10 https://apps.apple.com/us/app/id6759268978 - GoTime listing and prices - opened 2026-12-07
S11 https://itunes.apple.com/search?term=driving+log&country=us&entity=software (and 7 other terms) - iTunes Search API - opened 2026-12-07
S12 https://itunes.apple.com/search?term=permit+driving+hours+tracker&country=us&entity=software - opened 2026-12-07
S13 https://apps.apple.com/app/id1535395757 - Student Driving Logger listing - opened 2026-12-07
S14 Web search "Safe Roads Alliance RoadReady states partners" - state pages WY, RI, NH, NE, KS, IA, NV, MA, DC listed - snippets only
S15 Web search "printable teen driving log pdf" - CO DR2324 "only log sheet accepted" claim, KY, SC, MT forms - snippets only
S16 Web search "supervised driving log mobile app state agency" - NY, MN, CA, MA - snippets only
S17 Web search "RoadReady app teen driving log state DMV" - DE, MD, MA, OH pages - snippets only
S18 https://apps.apple.com/us/app/-/id6748363429 - RoadReady Ohio listing, 1.8K ratings 4.7 - opened 2026-12-07; plus search "driving school Ohio ... RoadReady" snippets
S19 https://apps.apple.com/us/app/id6765655988 - DMV Driving Hours Log prices - opened 2026-12-07
S20 https://apps.apple.com/us/app/id6761263598 - DriveLogs $4.99 - opened 2026-12-07
S21 https://apps.apple.com/us/app/laneup/id6760084574 - LaneUp free - opened 2026-12-07
S22 https://apps.apple.com/app/id6764368827 - Clocked $4.99 PDF - opened 2026-12-07
S23 https://apps.apple.com/us/app/id1535395757 - same as S13
S24 Search-result listing data for Teen Driving Log ($1.99) and PermitLog (one-time unlock) - snippets only
S25 Web search limited to youtube.com/tiktok.com - TikTok topic pages - snippets only
S26 Web search "free online driving log web app" - no web-only tool found - snippets only
S27 https://zutobi.com/us/parents/practice-log - Zutobi parent log - opened 2026-12-07
S28 Web search "Aceable OR Zutobi OR DriversEd parent-taught" - Aceable parent portal log - snippets only
S29 https://www.iihs.org/news/detail/smartphone-app-shows-promise-for-logging-teens-practice-drives - IIHS/JHU Maryland trial - 2022-10-13 - opened 2026-12-07
S30 Web search "Google Play PWA Trusted Web Activity" - snippets only
