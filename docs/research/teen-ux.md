# Teen-facing UX: expectations, streak fatigue, dark patterns, teen voice on log apps
Model Sonnet 5.5, 2026-12-07. About 30 pages opened or fetched, 17 searches, about 38 tool calls. Serves Q1 and fit.
Caveat: WebFetch answers through a small summarising model, so counts taken from its tables are my tallies of its summaries, not of raw reviews. Reddit was not reachable (see Not reached).

## Findings
F1. Teen-authored voice on log apps is thin and mostly lives in the RoadReady App Store feed. In the 50 most-helpful RoadReady reviews, 10 read as written by a teen or student (about 20%); 38 of 50 are from parents. Teens' complaints are about losing hours before the road test, not about design. Strength: some (S1, S2).
F2. The dominant RoadReady grievance is account fragility, not features: about 22 of 50 most-helpful and about 20 of 50 most-recent reviews cite logouts, lockouts, failed password resets, or Face ID loops; about 13 of 50 report lost or altered hours (teens quote 27, 35, 41 and 50 hours lost). Several say they went back to paper. A no-account, local-first app answers this directly. Strength: pattern (S1, S2).
F3. A cluster of RoadReady reviews rebels against the behaviour-scoring layer (phone-use warnings that fire for a passenger, identical 2/10 acceleration scores for a smooth teen, wrong badges, battery drain): about 6 of 50 most-helpful, 5 of 50 most-recent. Scoring a teen with a noisy score is a net negative. Relevant to the opt-in coaching feature. Strength: some (S1, S2).
F4. The other recurring teen/parent complaints: ads before or after a drive (6 of 50 in each feed), 15-minute time increments and mandatory miles/road type on manual entry (about 5), "only one drive per day, second overwrote the first", no per-driver hours for siblings. Multi-driver, no-ads, import-from-RoadReady are the praise points for the newer rival GoTime (11 of 12 recent reviews are 5-star; 3 say they switched from RoadReady and imported logs). Strength: some (S1, S2, S3).
F5. Switching from RoadReady is already happening and is the live acquisition channel: GoTime reviews cite imports; this makes the blocked RoadReady import (brief, Q3) a real competitive gap. Strength: single feed, 3 reviews (S3).
F6. Streaks work (intact logged streaks raise later engagement; broken ones raise abandonment, and a self-blamed break hurts most), but the harm is in the break. Peer-reviewed, 7 studies; I read the abstract-level coverage only. Strength: some (S4, S5).
F7. Teens report streak-for-streak's-sake: students in a school paper say they keep the streak, not the learning. Duolingo's own data: under 5% of 13-17 learners reach a 1-year streak vs nearly 30% of 60+. Teens' streaks are structurally interrupted by summer break, graduation, school. Anecdotal plus one company statistic. Strength: some (S6, S7).
F8. Duolingo's own experiment lessons that transfer: make the user choose their goal ("good friction"), one action a day not an XP target, a streak freeze/repair reduces damage. 600+ experiments; the published numbers are vague. Strength: single (S8).
F9. Notification load is already extreme for teens: median 237 per day, about 23% during school hours, over two-thirds of 11-17s find it hard to stop using devices (Common Sense, 2023, about 200 participants). Teens use do-not-disturb and prefer personal pings over frivolous ones. A driving log should be near-silent. Strength: some (S9, S10).
F10. Pew: 45% of US teens say they spend too much time on social media (2024 survey; 27% in 2023); but about six in ten say the right amount on each platform. Teens are not a monolith on screen-time guilt. Strength: some (S11).
F11. BeReal: a once-a-day random ping drove a spike then decline; only 11% of Gen Z say they use it daily (YPulse, via search snippet; the peer-reviewed paper would not open). Lesson: a required daily prompt decays. Strength: single, weak (S12).
F12. Law: no federal teen-specific rule on streaks exists. FTC June 2025 attention-economy workshop announced no new rule or guidance. COPPA is under 13 only. Strength: some (S13, S14).
F13. Vermont's Age-Appropriate Design Code (statute plus AG rules, effective 2027-01-01, NetChoice sued 2026-11-24) is the sharpest teen design law: push notifications off by default and banned midnight to 6 a.m. for under-18s; final rules prohibit streaks and similar features only where they lead to compulsive use or impair autonomy; points and badges tied to user-chosen activity are not banned per se; transactional/safety/account and user-requested notices are allowed. Coverage is not limited to social media (any business with at least 2% audience age 2-17 or "reasonably likely" accessed by minors, online-revenue test). Strength: some (S15, S16; law-firm summaries, not the rule text).
F14. Colorado (in force 2025-10-01), Connecticut and Montana bar design features that significantly increase or extend minors' use (social platform scope varies by state). Status: moving fast and litigated; ReadyToRoll is out of scope on revenue/social tests but the direction is clear. Strength: some (S17).
F15. UK Children's Code (ICO) asks that badges and "smart notifications" not be used excessively on children and favours nudges toward breaks; the ICO page says it is under review after the Data (Use and Access) Act. It names no streaks. Strength: single (S18).
F16. Strava's under-18 defaults (private-ish profile, start/end of activities hidden on maps, DMs off) are the norm teen-route apps are judged against; a route-based driving log for minors should default private and never share start/end. ReadyToRoll's parent summary excludes routes and the share card draws no route: exists. Strength: single (S19).
F17. iOS PWA limits are real: web push only for Home Screen apps on 16.4+ and only after a user tap; no widgets, no Live Activities, no background geolocation. WebKit says Home Screen web apps are exempt from the 7-day storage deletion (one third-party guide claims otherwise; I believe WebKit). Strength: some (S20, S21).
F18. Direct competitors' listings show the pitch teens and parents respond to: no login, no location access, lock-screen reminders, multi-driver, import. Strength: some (S3, S22).

## Candidates
- Keep streak mechanics, but make a break soft: a visible freeze (exists), a "repair" path and no "you broke your streak" copy; show best streak and total, not only the current run (F6, F7, F8). Partly exists (freeze, daily and weekly streak); copy and repair are the open part.
- Make streaks and nudges one-switch off for a teen: single "quiet mode" that turns off streak display, celebrations and nudges while keeping hours (F6, F12, F13, F14). Not in brief; cheap.
- Never send a notification between midnight and 6 a.m. and keep any nudge transactional (a drive reminder the user set), default off, opt-in by tap (F9, F13, F17). `.ics` reminders exist; in-app nudge exists; there is no web push, so say nothing and build nothing.
- Do not build a driving score or phone-use scoring. Keep coaching opt-in, on-device, counts not grades (F3). Exists as opt-in; protect that stance.
- State the "no account, no login, nothing to lose" pitch where families look (store copy of rivals, DMV pages) with a visible local-backup line (F2, F4, F18). Backup-health line exists.
- Per-driver hours, no ads, free time entry to the minute (not 15-minute steps) are table stakes; confirm manual entry has no mandatory miles or road type (F4). Profiles and quick add exist; audit required fields.
- RoadReady import is the single most likely switching feature (F5); blocked by an undocumented format. Look for a sample export (Q3 worker).
- Do not build: Live Activities, widgets, background GPS promise, leaderboards or social streaks between teens, daily random prompts, streak wagers, loss-framed notifications (F11, F12, F13, F17).
- Parent-facing copy should present the teen's streak as the teen's, not a parent lever; do not add a parent view of streak breaks (F6, F13).

## Detail

### RoadReady App Store counts (id 699534935, US)
Most-helpful feed, 50 reviews, dates mostly 2026-06 to 2026-10 with some 2018-2025. Tallies from the fetch summary:
- Reviewer type: 38 parents, 10 teen or student (about 3 five-or-four star, rest low), 2 unclear.
- Login/logout/lockout/reset/invites: about 22. Lost, deleted or mismatched hours: about 13. Ads/crash/freeze: about 10. Manual entry friction: about 5. Behaviour score or phone-use warnings: about 6. Support never answered: 8 or more.
- Teen examples: lost 50 hours the day of the road test (2026-06); student lost 27 hours and switched to paper (2026-06); teen lost 35 hours after logout and reset failed (2025-04); 15-year-old could not log in and calls the login required (2026-07); 18-year-old logging own hours likes the tool but must log in each time (2026-07).
- Older feedback (2018-2022) asked for pause, weather/night totals, route maps, multiple road types, task tracking for maneuvers; praised simple mileage tracking, weekly reports, printable logs. Reviewers say a later redesign (3.4) made things worse.
- Wishes teens made that ReadyToRoll already has: pause-like control, weather and night totals, skills tracking, route maps.
Most-recent feed, 50 reviews, 2026-11-07 to 2026-12-04: 1-star 24, 2-star 9, 3-star 6, 4-star 3, 5-star 8. Themes: logouts and passwords first, ads second, hours changing or lost, update-caused drive limits (a 19-minute cap forcing manual entry for a teen), AI driving ratings that do not change (identical 2/10 acceleration for a "smooth" teen, twice), hours that can be faked while someone else drives (1 review), no export/back-up (2). 12 of 50 mention a teen or child; they are all parent voices. A 5-star review asks for a reminder because they forget to log drives.
Confidence: medium. Counts are mine from model-summarised tables; the shape (account fragility first) is consistent across the two feeds.

### Other apps
- Modern Driving Log (id 1378720308, 8 reviews, 2018-2022): crashes, state restrictions undisclosed (paid then found it unsupported), no multi-observer sync. One self-described 15-year-old 3-star liked the printable DMV log.
- GoTime (id 6759268978, 12 reviews 2026-07 to 2026-12): 11 five-star; 1 teen (first-time permit driver; dad can log too), 7 parents; praise: clean, no ads, syncs, no location access, lock-screen reminders, import, support responsive after a font-size bug.
- PermitLog (1 review) asks for car pairing for auto-record then mark as permit time. LaneUp feed returned no entries.
- Not much to learn about teen taste from DriveMint or DriveTimeTracker (pages would not open).

### Streaks, gamification, teens
- Silverman and Barasch, Journal of Consumer Research 2023, 49(6): across seven studies a logged intact streak raised later engagement relative to a broken one regardless of actual past behaviour; stronger when the break is blamed on oneself, weaker when the streak can be repaired. Press quotes the author suggesting apps avoid "you broke your streak" messages and that people sometimes switch topic instead of restarting. Source: university pages, not the paper.
- Mogavi et al. (arXiv 2022): content analysis of Duolingo forum data over about nine years plus 15 interviews; "gamification misuse" causes named: competitiveness, excessive playfulness, herding; effects on learning, wellbeing and ethics. Adults, small sample.
- Student voice, U-High Midway, 2023-11-10: three juniors/senior with 119, 572 and 843-day streaks. One: "I'm just keeping up my streak and not learning so much." Another says without the streak she would not use the app.
- Duolingo blog 2023-07-24: under 5% of 13-17 learners hold a 1-year streak; nearly 30% of 60+ do. The blog attributes teens' gap to summer breaks, graduation and a wider spread of habits.
- Parent-guide sites (Screenwise) describe tears or panic over streaks. Advice, not data; not counted.
- Duolingo retention lead (Lenny's Podcast, 2024-12): "commit to my goal" wording and letting users choose streak length raised retention; tying streaks to XP confused people, one action a day worked better; first seven days are the fragile period. No percentages given; page was an episode summary.
- Engagement-prolonging designs on 33 very large platforms (arXiv 2411.12083): 583 instances; apps average 20.9 per app; streaks, recapture notifications and intermittent rewards are named; recommended for minors: one-click removal of streaks and daily rewards, one-click notification shutoff, notification off by default. A research recommendation, not law.

### Notifications and teen attention
- Common Sense Media, 2023, about 200 participants 11-17 with a tracking app: median 237 notifications a day, about 23% in school hours, over 100 phone checks a day, TikTok about 2 hours a day; teens block frivolous pings and keep personal ones; it suggests apps cut alerts in school hours and at night.
- Push opt-in benchmarks (vendors, all-age apps): iOS about 56-58%, Android fell near parity after Android 13. Nothing teen-specific found.
- Pew 2025-07-10: 90% of teens use YouTube; 45% feel they spend too much time on social media; 45% say it hurts sleep. Pew 2026-04: most teens say the right amount on TikTok, Instagram, Snapchat; parents are the ones more likely to say too much (44% of TikTok teens' parents vs 28% of teens).
- Common Sense 2025: 64% of 1,045 teens aged 13-18 say tech companies cannot be trusted to care about their well-being. Read from a search snippet only.
- BeReal: reported figure 19% of Gen Z use it, 11% daily (YPulse via snippet). The academic paper (New Media & Society, 2025) did not open.

### Law and regulation (all US unless noted), as of 2026-12-07
- FTC: workshop 2025-06-04 on kids and the attention economy; panelists criticised autoplay, infinite scroll, push notifications; no new enforcement, rulemaking or guidance announced. The 2022 Fairplay-led rulemaking petition to ban engagement-maximising features for minors remains a petition. COPPA covers under 13 only; for teens the FTC uses Section 5.
- Vermont AADC: effective 2027-01-01, NetChoice suit filed 2026-11-24. Statute: push notifications off by default and not between midnight and 6 a.m. Proposed rules (comment to 2026-10-02) barred streaks as "social pressure features" and variable rewards; final rules softened to a compulsive-use test, allow badges and points tied to user-chosen activity, and let the AG weigh internal A/B tests. The Attorney General can look at what a company's own testing showed.
- Colorado amendment in force 2025-10-01 (design features that significantly increase minors' use); Connecticut under-18 amendments in force 2025-07-01; Maryland Kids Code litigated; Arkansas Act 901 (under 16) preliminarily enjoined 2025-12-15; California AADC enjoined; Texas SB 2420 app-store age law enjoined 2025-12-23; Utah, Louisiana, Alabama and California app-store age laws enacted. App-store age rules do not reach a browser-installed PWA but show where the market is heading.
- Practical read for ReadyToRoll: it is free, no ads, no account, collects nothing server-side in the clear, so it sits outside most revenue-based tests. Design hygiene that would pass the Vermont reading anyway: opt-in notifications, nothing at night, no loss-framed copy, streak mechanics that are user-chosen and can be turned off.
- UK ICO Children's Code: badges and smart notifications "not used in an excessive way"; encourages break nudges. Under review.

### What teens expect (inferred; no direct survey found)
Duolingo and Strava set the pattern: visible progress, a streak that can be frozen, share cards. Strava's teen defaults hide activity start and end and keep profiles to followers. Widgets and Live Activities are common in native apps; a PWA cannot do them on iOS. The brief says the PWA already has the share card, themes and milestones.

### Accessibility and onboarding norms
Search for teen-app onboarding benchmarks returned only all-age push-notification vendor reports; nothing teen-specific was found. The product already meets WCAG AA and 44px targets (brief). No new finding.

## Not reached
- Reddit (r/learnerdrivers-style threads, r/teenagers, r/Parenting): search with site: returned no Reddit results; direct reads are refused. Wanted: teens' own words on log apps and paper vs app.
- Google Play reviews for RoadReady, DriveMint, GoTime (page shells without reviews). Wanted: Android review counts.
- DriveTimeTracker (403). Wanted: it is a free offline web app, the closest architectural twin.
- Bournemouth BeReal paper (Anubis block) and Michigan Medicine study page (403, covered via Common Sense page instead).
- Primary text of Silverman and Barasch (JCR) and the Vermont final rule PDF; I used abstracts and law-firm summaries.
- LaneUp reviews (feed empty); Zutobi, Aceable parent-taught logs, Australian logbook app reviews (not in this angle's budget).
- Teen-written TikTok or YouTube comment threads about permit hour logs: not searched.

## Sources
S1 https://itunes.apple.com/us/rss/customerreviews/page=1/id=699534935/sortby=mosthelpful/json - RoadReady App Store reviews, 50 most helpful - 2018 to 2026-10 - opened 2026-12-07
S2 https://itunes.apple.com/us/rss/customerreviews/page=1/id=699534935/sortby=mostrecent/json - same, 50 most recent - 2026-11-07 to 2026-12-04 - opened 2026-12-07
S3 https://itunes.apple.com/us/rss/customerreviews/page=1/id=6759268978/sortby=mostrecent/json - GoTime App Store reviews (12) - 2026-07 to 2026-12 - opened 2026-12-07
S4 https://www.colorado.edu/business/faculty-research/2023/04/19/or-track-how-broken-streaks-affect-consumer-decisions - coverage of Silverman and Barasch JCR 2023 - 2023-04 - seen in search results only
S5 https://udspace.udel.edu/items/42ce576b-8e1f-429a-8541-e29e48dbcfbb - paper record and abstract - 2023 - seen in search results only
S6 https://uhighmidway.com/?p=22290 - school paper, students on Duolingo streaks - 2023-11-10 - opened 2026-12-07
S7 https://blog.duolingo.com/which-generation-most-serious-about-streak - Duolingo streak by generation - 2023-07-24 - opened 2026-12-07
S8 https://lennysnewsletter.com/p/behind-the-product-duolingo-streaks - Duolingo retention PM episode summary - 2024-12 - opened 2026-12-07
S9 https://about.commonsensemedia.org/press-room/press-releases/teens-are-bombarded-with-hundreds-of-notifications-a-day - Common Sense notification study - 2023 - opened 2026-12-07
S10 https://michiganmedicine.org/health-lab/study-average-teen-received-more-200-app-notifications-day - same study via Michigan Medicine - 2023 - 403, snippet only
S11 https://www.pewresearch.org/short-reads/2025/07/10/10-facts-about-teens-and-social-media/ - Pew, 10 facts about teens and social media - 2025-07-10 - opened 2026-12-07
S12 https://www.ypulse.com/?p=94095 - YPulse BeReal usage figure - undated - search snippet only
S13 https://search.ftc.gov/news-events/events/2025/06/attention-economy-tech-firms-exploit-children - FTC workshop page, plus McCarter summary https://www.mccarter.com/insights/ftcs-attention-economy-workshop-spotlights-tech-platform-practices-affecting-children-and-potential-regulatory-implications/ - 2025-06 - search results only
S14 https://news.bloomberglaw.com/business-and-practice/companies-wrestle-with-federal-state-rules-on-kids-privacy - FTC and COPPA vs state rules - 2025-12 - search snippet only
S15 https://mayerbrown.com/en/insights/publications/2026/11/vermonts-final-aadc-rules-what-changes-on-january-1-2027 - Vermont final AADC rules - 2026-11-25 - opened 2026-12-07
S16 https://www.mayerbrown.com/en/insights/publications/2026/09/vermonts-proposed-aadc-rules-would-force-a-redesign-of-how-online-services-present-content-to-minors-reaching-far-beyond-social-media-companies - Vermont proposed rules - 2026-09-11 - opened 2026-12-07
S17 https://www.khlaw.com/insights/kids-and-teens-privacy-2025-look-back-and-2026-predictions-part-ii-state-privacy-patchwork - state teen privacy and design laws - 2026 - opened 2026-12-07
S18 https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/13-nudge-techniques/ - ICO standard 13 - undated - opened 2026-12-07
S19 https://support.strava.com/en-us/articles/15401723-your-privacy-control-defaults-when-you-re-under-18-on-strava - Strava under-18 defaults - undated - search results only
S20 https://www.magicbell.com/blog/pwa-ios-limitations-safari-support-complete-guide - PWA iOS limits (third party) - undated - opened 2026-12-07
S21 https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/ - WebKit ITP 7-day cap and Home Screen exemption - 2020 - opened 2026-12-07
S22 https://itunes.apple.com/us/rss/customerreviews/page=1/id=1378720308/sortby=mostrecent/json - Modern Driving Log reviews (8) - 2018-2022 - opened 2026-12-07
S23 https://arxiv.org/html/2411.12083v2 - engagement-prolonging designs teens meet on large platforms - 2024 - opened 2026-12-07
S24 https://arxiv.org/abs/2203.16175 - Duolingo gamification misuse study - 2022 - opened 2026-12-07
S25 https://itunes.apple.com/us/rss/customerreviews/page=1/id=6761863108/sortby=mostrecent/json - PermitLog reviews (1) - 2026-10 - opened 2026-12-07
