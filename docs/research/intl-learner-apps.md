# International learner-driver apps (Canada, UK, Ireland, N. Ireland, Germany, Netherlands, France/Quebec)
Model: Sonnet 5.5. Date: 2026-12-07. Pages opened: about 20 (gov and store pages) plus App Store review/lookup endpoints for 12 apps (about 1,900 reviews pulled, counted below). Searches: 14. About 55 tool calls.

## Findings
F1. Outside the US, the hour count is rare. Canada (ON, BC, AB, QC), UK, Ireland, Germany set time, lessons or sign-off, not logged hours. What they ask for is a signed syllabus: UK 27 skills x 5 levels, NI 14 modules, Ireland 12 instructor sessions. Strength: pattern (S1,S2,S3,S4,S5,S6,S7).
F2. The big new thing is Northern Ireland GDL, live 1 Oct 2026: a government app and web logbook, 14 mandatory car modules each signed off by a supervising driver (21+, licence held 3+ years, checked against DVA records) or an instructor, a 6-month minimum, and the logbook feeds the DVA test-booking system. Costs 17 GBP per learner. iOS app listed 5 Oct 2026, 5 ratings, 2.4 stars, no review text. Strength: some (S1,S2,S3,S8).
F3. Parent/supervisor sign-off as a gate is the recurring feature US apps lack. NI (module sign-off), Ireland (ADI signs every EDT session, 12 needed before a test can be booked), UK (instructor agrees readiness). ReadyToRoll already has per-drive parent approval (B37) but it gates nothing; NI/Ireland gate the test. Strength: pattern (S1,S2,S4,S9).
F4. Government digital logbooks fail at the plumbing, not the idea. Ireland Jan 2025: RSA's EDT portal could not take 7-digit logbook numbers, so instructors could not upload lessons and learners could not book tests; RSA said the limit "was not foreseen". NI app reached iOS days after launch. Lesson for us: a logbook that gates something must never depend on one fragile upload. Strength: some (S4,S8).
F5. Instructor-linked apps get the sync complaint: the learner never sees what the instructor entered. Total Drive: 14 of 68 reviews mention progress; one says instructor updates "don't come through". RED: a reviewer says not all instructors use the app consistently. Counted, 99 RED reviews: 42 mention instructor/lateness/cancellation (the school, not the app), 8 progress/tracking, 11 video/sound, 14 money. Strength: some (S10,S11).
F6. The UK government tried a private-practice tracker (PaceNotes, 2019, Trak Global with DVSA and Highways England): logs lessons and private practice by road type, night, rain, badges, instructor code dashboard, insurance discount at 40 hours. Comment thread: forced third-party data consent (a bug), one instructor says all pupils refused over data privacy, registration trouble, insurers unnamed. I found no current store listing; fate unknown. Strength: single (S12,S13); the privacy objection matches our no-account stance.
F7. Insurer-built is a working distribution model. Coach AAC (France, Covea, GPS auto-log, tips from driving-school staff, school can watch progress, "recommended by 1000+ driving schools") has 653 ratings at 4.29. Of 241 reviews read: 25 one-star, 19 two, 25 three. Among the 69 at 3 stars or less: 23 name bugs/freezes, 17 account/login (forced account in 2023 lost a user's data), 9 trips not saved or lost. Strength: single app, but the failure mode is the one our local-first design avoids (S14).
F8. UK learner apps are mostly theory plus mock tests; practice logging is a side feature. DVSA official theory kit: 500 reviews, 53 one-star, 15 two; 24 mention price/subscription/upsell, 69 mention hazard clips, and several say the questions did not match the exam. Zutobi UK: 79 of 270 reviews name subscription or billing. 4-in-1 Kit (Driving Test Success): 460 of 500 five-star, 310 say "passed", but its 500 reviews span one month so it is prompted. Strength: pattern (S15,S16,S17).
F9. The 2026 newcomers combine the pieces: DriveNotes Go (UK, May 2026): instructor-updated skill ratings and readiness score, learner's own practice log between lessons, mock test with score history, local test-centre practice routes with CarPlay, 5.99 GBP/month for navigation. Driving Practice (UK, Jul 2026): full mock driving test with fault categories. FourFive: free, route tracking, streaks, but the 4 of 29 negative reviews are tracking that will not start or stops. Strength: some (S18,S19,S20).
F10. Trajeo (BE/FR, May 2026): log a drive in 10 seconds (duration + distance), conditions tags (city, motorway, night, rain, manoeuvres), supervisor note, PDF and CSV, local-only data, subscription for multi-driver and sharing between two supervisors on two phones. Same product shape as ReadyToRoll but with a paywall at drive 11. Zero ratings yet. Strength: single (S21).
F11. UK official guidance has no hour target, but quotes a rule of thumb: about 45 hours lessons plus 22 hours private practice, 50% more likely to pass with private practice, DVSA 27-skill record with 5 levels (level 5 = "reflection"), readiness criteria (no prompts, no serious faults, passes mock tests, nerve management, instructor agrees). Strength: pattern (S5,S6,S22).
F12. Germany's reform (Bundesrat 20 Nov 2026) drops the fixed 12 special drives, ends mandatory classroom theory, and trials supervised practice with a close person after the theory exam plus an instructor observation drive; each state decides. Darkness, country road and Autobahn drives stay required. The practice-with-family trial is the closest foreign mirror of the US permit model and will need a log. Strength: single (S23).
F13. Test booking and test-date features: UK apps list theory/practical test booking guidance (4-in-1 starter kit) and one RED reviewer complains it cannot set the practical test date in the app. NI and Ireland tie the logbook to booking. We have a test date for pace only. Strength: some (S1,S4,S11).

## Candidates
- Skills/lesson plan: add a readiness check beside the 26 skills (no-prompt, no serious fault, supervisor agrees), after DVSA 5-level scale. Partly exists (skills checklist, 8-step lesson plan). F1,F11.
- Per-skill supervisor "signed off" mark (not just per drive), exportable on the certificate. Partly exists (B37 approvals). F2,F3.
- Make the test-date reminder carry a pre-test checklist (hours met, skills signed, forms printed) rather than only pace. Partly exists (`.ics`, pace, certificate). F3,F13.
- Do not add a mandatory server upload gate; keep the local record authoritative. Exists (E2E sync, offline). F4,F7.
- Short conditions tags and a one-line supervisor note per drive. Exists (tags, notes). F10.
- Mock-test or theory content: not worth building here, US permit knowledge tests are a separate market and review themes show subscription anger. F8.
- Instructor/driving-school view (read-only progress like Coach AAC's school follow). Partly exists (parent link). Needs Q5 evidence before building. F5,F7.
- Insurance-discount hook (PaceNotes) is not buildable without an insurer; record only. F6.
- Public pitch line: no account, data stays on the phone. Matches the PaceNotes privacy objection. Exists. F6,F7.
- Watch NI GDL reviews after launch; if 14-module sign-off works, copy the module idea into the 8-step lesson plan as signable steps. F2.

## Detail
Rules by country (all checked on official pages unless marked):
- Ontario: G1 minimum 12 months, 8 with an approved course (20 h classroom, 10 h in-car, search snippet only); no logbook found (S24, not opened). BC: learner stage 12 months under 25 (9 if 25+), no log found (S25, search only). Alberta: 12 months, no hours (S26, search only). Quebec: SAAQ publishes an "accompanied driving log" PDF (could not read it; a binary PDF); accompanist must hold a licence 2+ years (search only).
- UK: no minimum. DVSA "Record your private driving practice" form (published 11 Feb 2020) covers dark, road types, weather, route planning; instructor records lessons on a different form (S6). DVSA driver's record: 27 skills, 5 levels (S5).
- Ireland: 12 EDT sessions with an ADI; logbook signed, stamped and dated; ADI uploads; MyEDT shows progress; lost-logbook form; test cannot be booked until all 12 uploaded (S4, RSA pages themselves returned 403, so these come from search summaries of RSA pages plus thejournal.ie).
- NI GDL: 4 sections, car 14 mandatory modules + 1 optional motorway module (sources disagree on module numbering); test earliest 6 months after provisional entitlement (1 Oct 2026 -> 1 Apr 2027); from 1 Apr 2027 programme and logbook required before booking (S1,S2,S3,S8).
- France: AAC needs 1 year and 3,000 km with a named accompanist, 2 or 3 instructor meetings, accompanist fills the livret after each trip (search summary only; not opened).

Review tallies (App Store, most recent first, read 2026-12-07):
- RED Learn to Drive (UK, 99 reviews, 2024-01 to 2026-12): 60 five-star, 32 one-star. Themes: instructor/late/cancel 42, theory 27, money 14, video/sound 11, progress/track 8.
- Total Drive (UK instructor-side + pupil app, 68): 42 five, 15 one. Progress 14, bugs/updates 16, notifications 6, privacy 2.
- Learner Driver Starter Kit UK (22): 17 five, 3 one (audio, charged for a "free" app).
- DVSA theory kit (500, 2024-12 to 2026-12): 366 five, 53 one. Price/upsell 24, hazard 69, crash/bug 8.
- Zutobi UK (270, 2018 to 2026): 169 five, 67 one. Subscription/billing 79, crash 8.
- FourFive (29 read, 2022-2026): 17 five. Four 1-star: practice drive will not record/load (2023), password rule, prize not paid.
- Coach AAC (241, 2017-07 to 2024-11): 116 five. 69 at 3 stars or less, see F7.
- Instructor - Learner Progress (16, UK): 8 one-star, 7 five. Not read in detail. Pocket Instructor (35): progress 0 mentions.
Quotes: "Awful Experience. The app is terrible, the important features are simply a hyperlink" (RED, 2026-06-02, 1 star, same review says no way to reschedule). Trajeo listing: "The paper logbook is still in the glovebox, half empty."
Disagreements: BC supervisor age 22 vs 25 across ICBC sources (S25); NI module numbering 14+1 vs 10+1 (the 10+1 is the motorcycle count, so I believe 14+1 for cars); Auto Express 47 hours vs DVSA 45 (I use 45).
Weights: the RED and Total Drive complaints are about the driving school's service more than the app, so I did not count them as app complaints. The 4-in-1 Kit reviews are prompt-driven and skew positive.
Caveats: App Store only (no Google Play, no Reddit, no Trustpilot). iOS reviews are per-country storefront; NI GDL app has no review text yet.

## Not reached
- https://rsa.ie/services/learner-drivers/my-edt-portal, /faqs-for-car-learner-drivers, /the-driving-test/faqs, rsa.ie EDT pages, citizensinformation.ie EDT page, ontario.ca G licence page: all 403 to automated fetch. Wanted: EDT session topics, what MyEDT shows, Ontario requirements.
- https://www.itv.com/news/utv/2026-10-01/new-restrictions-for-young-drivers-introduced: timed out. Wanted: launch coverage and any complaints.
- https://www.aol.com/articles/industry-given-no-information-driving-062145934.html: 404. Wanted: NI instructor's quote on GDL communication.
- SAAQ accompanied-driving-log PDF and the Dutch LVS document (blg-1198967.pdf): binary PDFs the fetcher could not read. Wanted: log fields; what Netherlands lesson tracking records.
- bmv.de reform page: connection refused. Used the bundesregierung page instead.
- Google Play listings (NI GDL app, Coach AAC, DriveNotes), Trustpilot, Reddit r/drivingUK, r/NorthernIreland, r/ireland, r/Quebec threads: not searched with a working fetch. Wanted: NI GDL post-launch user complaints (most valuable next step).
- Netherlands: only vendor listings (PlanGo, RijbewijsApp with no reviews, DriveRoda QR-code lesson start); no learner voice.
- PaceNotes current status: no store listing found.

## Sources
S1 https://www.nidirect.gov.uk/gdl - NI GDL overview - 2026 - 2026-12-07
S2 https://www.nidirect.gov.uk/articles/programme-training-and-logbook - NI logbook, 15 modules - 2026 - 2026-12-07
S3 https://www.nidirect.gov.uk/articles/what-graduated-driver-licensing-means-learner-drivers - test booking gate, 6 month minimum - 2026 - 2026-12-07
S4 https://www.thejournal.ie/problems-uploading-lessons-to-rsa-learner-driver-portal-6601109-Jan2025/ - EDT portal 7-digit bug - Jan 2025 - 2026-12-07
S5 https://readytopass.campaign.gov.uk/keeping-track-of-your-progress-when-learning-to-drive/ - DVSA record, 27 skills - n.d. - 2026-12-07
S6 https://www.gov.uk/government/publications/drivers-record-for-learner-drivers and https://www.gov.uk/dvsa/record-private-driving-practice - DVSA forms - 2020-02-11 - 2026-12-07
S7 https://www.nidirect.gov.uk/articles/guidance-parents-and-supervising-drivers - supervisor rules - 2026 - 2026-12-07
S8 https://www.infrastructure-ni.gov.uk/articles/graduated-driver-licensing-faqs - GDL FAQ: app, 17 GBP, DVA booking link - 2026 - 2026-12-07
S9 Search summaries of rsa.ie EDT pages (not opened, 403) - 2026-12-07
S10 https://itunes.apple.com/gb/rss/customerreviews/.../id=1446269375 - Total Drive reviews - 2019 to 2026-11 - 2026-12-07
S11 same endpoint, id=6467118069 - RED app reviews - 2024-01 to 2026-12 - 2026-12-07
S12 https://despatch.blog.gov.uk/2019/08/01/developing-a-smartphone-app-to-help-learner-drivers/ - PaceNotes - 2019-08-01 - 2026-12-07
S13 https://despatch.blog.gov.uk/2019/08/02/an-instructors-view-of-the-pacenotes-app/ - PaceNotes instructor view and comments - 2019-08-02 - 2026-12-07
S14 https://apps.apple.com/fr/app/id1188626853 plus fr RSS reviews - Coach AAC - 2017 to 2024-11 - 2026-12-07
S15 RSS id=463295925 (gb) - DVSA Official Theory Test Kit - 2024-12 to 2026-12 - 2026-12-07
S16 RSS id=1394069110 (gb) - Zutobi UK - 2018 to 2026-07 - 2026-12-07
S17 RSS id=829581836 (gb) - 4-in-1 Kit - 2026-11 to 12 - 2026-12-07
S18 https://apps.apple.com/gb/app/id6761749779 via iTunes lookup - DriveNotes Go - 2026-05-11 - 2026-12-07
S19 https://apps.apple.com/gb/app/fourfive-learn-to-drive/id1536951736 plus RSS - FourFive - 2020 to 2026 - 2026-12-07
S20 iTunes lookup id=6785455287 (Driving Practice, mock test) - 2026-07-18 - 2026-12-07
S21 iTunes lookup id=6774171035 (Trajeo) - 2026-05-30 - 2026-12-07
S22 https://www.confused.com and DVSA Ready to Pass 45h/22h figure via search - n.d. - 2026-12-07
S23 https://www.bundesregierung.de/breg-de/service/fragen-und-anworten/kabinett-startet-reform-fahrschulausbildung-2431088 - German reform - 2026-11-20 - 2026-12-07
S24 Search results for Ontario G1 (rates.ca, mychoice.ca; not opened) - 2026-12-07
S25 Search results for ICBC pages (not opened) - 2026-12-07
S26 Search results for Alberta pages (not opened) - 2026-12-07
S27 https://apps.apple.com/us/app/-/id6742055027 - Drive Experience Log (US, 1.99 USD, 1 review) - 2025-05 - 2026-12-07
S28 https://apps.apple.com/DE/app/id1568455846 - Fahren Lernen (DE), 83,367 ratings 4.7 - 2026-12-07
S29 https://apps.apple.com/gb/app/rijbewijsapp/id806221403 - RijbewijsApp (NL), no reviews - 2026-12-07
