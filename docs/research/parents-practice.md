# Supervising parents and effective practice (Q4)
Model Sonnet 5.5, 2026-12-07. About 25 pages opened (WebFetch or pdftotext), 5 App Store review pages (245 reviews), 14 searches, 1 HN query (nothing relevant). Reddit and forum threads did not open (see Not reached), so "parent voice" here is survey data, one app's reviews and instructor/parent articles, not forum threads.

## Findings
F1. Variety beats raw hours. In the CHOP randomised trial of TeenDrivingPlan (TDP), teens whose parents had it were 65% less likely to fail a hard on-road test (6% vs 15% terminated for unsafe driving); the 2014 mediation analysis found both quantity and diversity helped, but only diversity explained the effect. Strength: pattern (S1, S2, S3, S4).
F2. Real practice is narrow. Naturalistic Virginia data (90 teens): average 46.6 h over 10.6 months, only 45.6% hit the 45-h minimum and only 16.7% the 15 night hours; about 36.6 h daylight vs 10.1 night, 41.5 h dry vs 5.2 wet. Strength: some (S5, S6).
F3. Consistency beats cramming. Teens with more frequent permit-phase practice had 39% lower first-year crash risk (observational, 82 completers); a 2025 VTTI analysis found about 30% fewer crash/near-crash events with more supervised practice (17 vs 12 per 1,000 h) and fewer crashes after diverse supervised conditions incl. night. Strength: some (S6, S7); association only, small self-selected samples.
F4. Parent coaching is mostly reactive. Supervisor talk is mostly "functional" (fell 49.9% to 31.2% of observations), higher-order hazard instruction stayed near 13%; phone use while parents were in the car nearly doubled (5.8% to 9.9%). Strength: single (S5).
F5. Teens who made more errors in practice crashed less later (54% lower risk), read by the authors as chances for parents to coach. Argues against scoring that punishes errors. Strength: single (S7).
F6. Parents are stressed and under-equipped. Zutobi survey (n=1,000, May 2026, vendor-run): 57.8% of parents who taught a teen found it more stressful than expected. Lemonade/Talker (n=2,000, Sep 2025): parents rate stress 6.5/10, 51% argue with the teen about driving. NSC/Boden (n=1,000, May 2025): 79% want to learn more, 82% feel confident teaching, 55% call themselves knowledgeable, fathers named primary teacher 64% vs mothers 33%. Strength: pattern (S8, S9, S10), all commissioned surveys.
F7. Parents overrate their teen. Mott Poll (n=2,101, Feb 2026): 53% rate their child average, 43% better, 4% worse; 51% had seen unsafe driving yet rating did not drop. Mirman: parents' rating of skill vs peers tracked how fast they licensed the teen. Strength: some (S11, S12).
F8. What guidance converges on: start in an empty lot, one skill at a time, short sessions (Ohio: no more than an hour early on), start and end positive, use cues not panic, stop if either is upset, add a second teacher or a pro for hard skills, practise in rain, dusk and night, not only fair weather. Strength: pattern (S13, S14, S15, S16, S17).
F9. Official targets differ from state minimums: IIHS and CDC say 70 h as best practice, AAA 100 h, CHOP "at least 50 h varied", Ohio/CA/CO 50 h with 10 night. IIHS says quality matters more than quantity. NHTSA (search summary only) found no link between required hours and fatal crashes and low verification. Strength: pattern for the figures (S13, S15, S18, S19); the NHTSA claim is not opened.
F10. TDP's toolkit is the evidence-based benchmark: 54 short videos in three sections (basics, six environments, extra challenges), a Goal Guide, a free printable Logging and Rating Tool, and a "Pick Your Practice" skill picker (9 skills). Log fields: date, time, location code (six environments), extra challenge (darkness, bad weather), goals, overall drive rating 1 to 4 where 4 = no verbal help needed. Strength: single, primary (S3, S20, S21).
F11. Paper-vs-app evidence: IIHS/Hopkins Maryland study (about 150 app pairs vs 130 paper pairs, 6 months) found no difference in trips, hours or trip variety; over 9 in 10 app users would recommend it; self-reports exceeded app-recorded trips by about 1 trip a week. Strength: single (S22).
F12. Parent voice from RoadReady App Store reviews (245 reviews, 2026-08-29 to 2026-12-03; keyword tallies overlap): 183 are 1-2 stars. 94 of those 183 name login or password trouble; 42 of 245 report hours or accounts lost after the July 2026 overhaul; 63 of 245 mention the braking/acceleration score, mostly calling it wrong; 33 of 245 name ads; 43 of 245 say they went back to paper, Notes or a spreadsheet; 16 of 245 say support never answered; 6 of 245 mention fake or cheated hours; 7 of 245 say the state told them to use it. Strength: single product, high volume (S23).
F13. Specific parent asks in those reviews: a place for the parent to note why a brake was hard (potholes, other drivers); a reminder when a drive is started late; drives over 19 minutes capped; remove older siblings who are licensed; the app defaults to the parent's own log not the child's; one parent calls the coaching "telling me how to parent". Strength: single each (S23).
F14. Variety and checkpoints exist as lists in several state materials but nothing found shows a tool that tells a parent which environment, condition or skill is under-practised. Zutobi's parent page claims "night, highway and weather practice flagged and tracked separately" and 35 lessons but gives no price and no evidence (S24). Strength: single.
F15. Unsourced claims circulate: "50% less likely to crash" with involved parents appears on Zutobi and a CHOP health tip with no study linked. Do not repeat it. Strength: some (S24, search summary).

## Candidates
- A "variety gap" panel for the parent: hours by the six CHOP environments plus night, rain, highway, shown against what is logged, with the next suggested environment (F1, F2, F10). Partly exists: road-type tags, night split, weather flags, 8-step lesson plan; no per-environment gap view or "next drive" suggestion.
- A per-drive 1-4 supervisor rating on the TDP scale (how much verbal help was needed), recorded by the parent, never inferred from sensors (F5, F10, F12). Partly: skills checklist and post-drive reflection; no rating of the drive by the supervisor.
- Keep smoothness coaching opt-in and never score errors as failures; RoadReady's accel/brake score is its most-disputed feature (F5, F12). Exists (B35, opt-in, on-device). Add a parent note field explaining a hard brake (F13): not built.
- Lesson plan wording built on one skill per drive, positive start and end, "stop if either is upset" and a second-supervisor prompt (F8). Partly exists in lesson plan and tips; check for the stop-and-swap prompt.
- Surface "consistency" in streak and pace copy: steady weekly practice matters more than a late burst (F3). Partly: weekly streak and pace card exist; the message about cramming does not.
- Late-start reminder or "did you forget to log?" nudge (F13). Exists as forgotten-start backfill; a nudge when GPS shows motion with no active drive is not possible in a PWA with the screen off.
- Hours target beyond the state minimum: offer an optional personal goal of 70 h (IIHS/CDC) next to the legal minimum (F9). Not built; check goalSentence.
- Print or export the log in TDP column form (location code, darkness, weather, rating) for families who want paper (F10). Not built.
- Do not build: sensor-based "driving score" shown as a grade, in-app ads, accounts that expire sessions; these are what RoadReady reviewers hate (F12).
- Do not claim safety statistics in copy unless sourced; use the 65% (TDP trial) or 39% (Ehsani) with the study named, not "50% fewer crashes" (F15).

## Detail

### Research base
- TeenDrivingPlan trial (CHOP, State Farm funded). CHOP page (S3): web program with Learn (54 videos), Plan (practice planner), Practice, Log & Rate; 24-week randomised trial after five years of formative research; 65% less likely to fail a rigorous on-road assessment, 6% vs 15% terminated for unsafe driving; families reported more varied practice, night, bad weather; parents more engaged. Search summary of the 2014 paper (S4, PubMed page itself would not open): 151 teen permit holders, blinded evaluators at 24 weeks, five mediators tested, only diversity mediated. One press piece said "65% more likely to pass"; CHOP says 65% less likely to fail; I use CHOP. UAB (S12): intervention did not change time to licence. The CHOP cornerstone blog page returned 403, so the quantity-and-variety paper's own numbers are not read.
- Mirman et al, Accident Analysis & Prevention 2017, "Naturalistic assessment of the learner license period" (S5): 90 teens, 131 parents, 2011-14 southwest Virginia, self-selected and more affluent than average. Numbers in F2/F4. 2.6% of trips had no adult in the front seat and those trips had a g-force event rate nearly 5 times higher. Mirman argues hours alone miss diversity and instructional quality; practice clustered on familiar low-challenge routes.
- Ehsani et al, JAMA Pediatrics 2020, via NICHD (S7): 82 completers, 49 crashes, more than 1,200 miles over 89 days average in the permit period; more frequent practice 39% lower first-year crash risk; more practice errors 54% lower risk and 56% longer to first crash. Sources disagree on n (82 vs 90 enrolled); I use 82 completers from the NICHD page.
- VTTI/NASEM 2025 (S6): 82 teens, 22 months, four cameras, about 110,000 permit-phase miles and 380,000 independent miles; 30% fewer crash/near-crash with more practice; many did not reach Virginia's 45 h. Same Virginia sample family as Mirman and Ehsani, so these are not three independent studies; count them as one data set analysed three ways.
- IIHS/Hopkins Maryland logbook study, 13 Oct 2022 (S22): details in F11. Absolute hours, night share not reported in the release.
- CDC (S18): 70 supervised hours in best-practice GDL; parent-teen driving agreement; in-vehicle monitors helped when feedback went to both teen and parent; apps "may have the potential" but need more research.
- IIHS (search summary, page not opened): 70 h, quality over quantity (Mirman 2014), a skills checklist tool. Listed under Not reached for the page text.
- Mott Poll 16 Mar 2026 (S11): the Ipsos report notes driver's ed formats have shifted so parents play a larger role.

### Parent and instructor voice
- Zutobi survey (S9): stressed learners later delay licensing (60.1% vs 23.8%) and 87.0% of stressed learners who later taught a teen found it harder than expected. Zutobi sells a 33-level parent system, so the survey is marketing.
- Lemonade (S10): conflict topics speeding 60%, staying out late 52%, gas 50%, reporting whereabouts 45%, where teen drives 41%; parents average 4.2 driving disagreements a month; about $540 a month spent. Not specific to the permit phase.
- NSC DriveitHOME (S8, deck, May 2025): 75% prefer practising together, 67% direct conversations, 48% enlist a driving school; 79% worry in bad weather, 63% in heavy traffic, 60% late at night; 61% want tips from websites, 51% email, 45% apps. Parents worry most about conditions the logs show they practise least (F2).
- AOL/Good Housekeeping Jan 2024 (S14): psychologist calls parent-and-teen car time a "perfect storm"; tips list empty lots, staying calm, phones away.
- Vanderbilt Health (S15): two or more teachers; swap or bring a pro if heated; stop for the day at yelling or tears; a month without practice meant relearning signalling.
- Ohio Teach Your Teen to Drive guide (S16, PDF): 50 h with 10 night, the log plus a notarised Fifty-Hour Affidavit (BMV 5791) or the RoadReady Ohio app; sessions up to an hour; cues such as "Let off the gas and begin to brake" over "Slow down!"; eight-plus lesson guide from parking lot to quiet streets.
- TopDriver (S17): six common parent mistakes, including practising only in good weather and stopping coaching too soon. Commercial blog, no sources.
- Seattle's Child (S25): expect stress; cites advice not to say "you're going to get us killed".
- Maryland note from search summary: 91% of Maryland parents used the state-provided log (NHTSA, not opened).

### RoadReady App Store reviews (S23), tally method
Pulled pages 1-5 of the most-recent feed for id 699534935 (245 reviews, 151 one-star, 32 two, 29 three, 16 four, 17 five). Regex theme counts, so a review can sit in several themes and counts are lower bounds. Reviewer is often the parent, sometimes the teen; I did not separate them. Reviews tie the break to a July 2026 overhaul (versions around 3.4) that added accounts, skill rating and ads. Quotes (each under 15 words): "better off writing out my times" (2026-11-29); "there needs to be a section where the parent can note" (2026-11-22); "so many ways to fake the hours" (2026-11-18); "Our Secretary of State recommends this app" (2026-09-22, complaint). One review says Virginia needs 15 night hours while the app said 10 (2026-09-15): a state-rule mismatch. Several parents with a third child say the app was fine for the first two.

### Disagreements
- Hours: IIHS/CDC 70, AAA 100, CHOP "at least 50", states 40-60; NHTSA says required hours do not track fatal crashes. I believe "quality and spread matter more than the number" because the TDP trial and the naturalistic data both point that way, but all of it is observational or from one sponsor.
- Errors: "errors predict fewer crashes" (Ehsani) conflicts with RoadReady-style scoring that treats hard events as bad. The reading that errors are coaching chances is the authors' suggestion, not tested.

## Not reached
- Reddit threads and any forum voice: reddit.com refused (search tool and fetch); old.reddit.com blocked. Wanted: r/Parenting, r/teenagers, r/driving threads on practice and logging.
- https://www.research.chop.edu/cornerstone-blog/new-teen-drivers-benefit-from-practice-quantity-variety (403): quantity-and-variety paper numbers.
- https://www.nhtsa.gov/staticfiles/traffic_tech/811598.pdf (403) and 811550: 32% of parents knew the required hours; 91% Maryland parents used the log. Only seen as search-tool summaries.
- https://www.iihs.org/topics/teenagers/navigate-to-safety and the IIHS skills checklist tool: only seen in search summaries.
- https://www.nationalacademies.org/read/29066/chapter/3 (bot wall): the 2025 report itself.
- https://pubmed.ncbi.nlm.nih.gov/24925492/ (cookie wall): abstract.
- https://grownandflown.com/advice-parents-teaching-teens-drive/ (403) and https://www.theday.com/?p=93473 (no article text): parent and instructor articles.
- https://injury.research.chop.edu/.../tdp_goal_guide.pdf: not opened (Goal Guide text and the exact goals per environment).
- TeenDriveSafe / TeenDrive365: searched, no results found for either name; nothing to report.
- Google Play reviews for DriveLogs, DriveMint, LaneUp parents: not pulled (other angles likely cover them).
- Mott Poll, NSC and Lemonade methodology beyond the first pages.

## Sources
S1 https://www.research.chop.edu/cornerstone-blog/new-teen-drivers-benefit-from-practice-quantity-variety - CHOP blog, not opened (403), search snippet only - n/d - 2026-12-07
S2 https://pubmed.ncbi.nlm.nih.gov/24925492/ - TDP effectiveness paper, 2014, not opened, search summary only - 2014 - 2026-12-07
S3 https://injury.research.chop.edu/research/young-driver-safety-research/completed-and-foundational-projects/teen-driving-plan - CHOP TDP page - n/d - 2026-12-07
S4 https://www.npr.org/blogs/health/2014/06/23/324862635/parents-get-some-help-in-teaching-their-teens-to-drive - NPR, search summary only - 2014-06-23 - 2026-12-07
S5 https://pmc.ncbi.nlm.nih.gov/articles/PMC5610634 - Mirman et al, naturalistic learner period, AAP 2017 - 2017 - 2026-12-07
S6 https://news.vt.edu/articles/2025/05/vtti-research-teen-driving-practice.html - VTTI study news - 2025-05 - 2026-12-07
S7 https://www.nichd.nih.gov/newsroom/news/041020-teen-driving - NICHD on Ehsani 2020 - 2020-04-10 - 2026-12-07
S8 https://www.nsc.org/getmedia/55d86fde-1b8e-4bfa-a10d-eea6fd4e7e87/nsc-driveithome-english-survey-findings.pdf - NSC DriveitHOME/Boden parent survey deck - 2025-06 - 2026-12-07
S9 https://zutobi.com/us/driver-guides/why-teaching-a-teen-to-drive-is-harder-than-american-parents-expect-new-survey-reveals-a-generational-anxiety-cycle - Zutobi survey - updated 2026-08-05 - 2026-12-07
S10 https://www.lemonade.com/car/explained/the-great-parent-teen-driving-wars/ - Lemonade/Talker survey - 2025-11-10 - 2026-12-07
S11 https://www.mottpoll.org/sites/default/files/documents/031626_Driving.pdf - Mott Poll report - 2026-03-16 - 2026-12-07
S12 https://www.uab.edu/cas/news/announcements/study-finds-parents-perceptions-play-key-role-in-teens-driving-preparedness - UAB on Mirman, Health Psychology - 2017-03-27 - 2026-12-07
S13 https://www.iihs.org/news/detail/smartphone-app-shows-promise-for-logging-teens-practice-drives - see S22; IIHS 70-hour guidance is from the search summary of https://www.iihs.org/topics/teenagers - 2022-10-13 - 2026-12-07
S14 https://www.aol.com/free-drivers-ed-programs-disappearing-130000832.html - Good Housekeeping via AOL - 2024-01 - 2026-12-07
S15 https://my.vanderbilthealth.com/teaching-teens-to-drive - Vanderbilt Health parent advice - 2023-11-26 - 2026-12-07
S16 https://dam.assets.ohio.gov/image/upload/otso.ohio.gov/driver-training/dto0171.pdf - Ohio Teach Your Teen to Drive guide - n/d - 2026-12-07
S17 https://topdriver.com/education-blog/what-not-to-do-when-teaching-your-teen-to-drive/ - TopDriver blog - n/d - 2026-12-07
S18 https://www.cdc.gov/teen-drivers/prevention/index.html - CDC teen driver prevention - n/d - 2026-12-07
S19 https://www.nhtsa.gov/staticfiles/traffic_tech/811598.pdf - NHTSA, not opened (403) - 2012 - 2026-12-07
S20 https://teendriversource.research.chop.edu/node/16 and /node/15 and /learning-to-drive/pick-your-practice/i-want-to-learn-how - Teen Driver Source pages - n/d - 2026-12-07
S21 https://injury.research.chop.edu/sites/default/files/documents/tdp_logging_tool.pdf and https://teendriversource.research.chop.edu/node/496 - TDP Logging and Rating Tool PDF, Practice Guide page - n/d - 2026-12-07
S22 https://www.iihs.org/news/detail/smartphone-app-shows-promise-for-logging-teens-practice-drives - IIHS/Hopkins Maryland app vs paper - 2022-10-13 - 2026-12-07
S23 https://itunes.apple.com/us/rss/customerreviews/page=1/id=699534935/sortby=mostrecent/json (pages 1-5) - RoadReady App Store reviews, 245 reviews 2026-08-29 to 2026-12-03 - 2026-12-07
S24 https://zutobi.com/us/parents/tools - Zutobi parent toolkit page - n/d - 2026-12-07
S25 https://www.seattleschild.com/drivers-ed-learners-permit-license-what-to-know-about-teen-driving-in-wa/ - Seattle's Child - n/d - 2026-12-07
