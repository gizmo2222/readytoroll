# US state rules and accepted log formats, late 2026
Sonnet 5.5, 2026-12-07. Pages opened: 33 web pages (plus 9 PDFs read as text through pdftotext; 3 of those PDFs were saved by sibling workers' fetches and I read them locally, see Sources). Searches run: 14. Nothing paid. Angle: Q3.

## Findings
F1. Virginia's 45-hour log is now known (VDOE guide, July 2024, pp. 48-50). Columns: Date, Skills Practiced, Total Daytime Minutes, Total Nighttime Minutes, Total Minutes, Parent/Guardian Initials, Comments. Header carries total day and total night hours. Footer: "I certify that [teen] has completed 45 hours of guided practice, 15 of which were after sunset", parent signature, date, parent's driver licence or DMV ID number. Strength: some (2024 edition from a school mirror, plus 2008 edition). S3, S4.
F2. The Virginia log goes to the in-car driver-ed teacher (BTW instructor), not to the DMV; the DMV side is a parent signature at DMV certifying 45/15. The 2008 edition had different columns (session #, minutes, mileage, night, inclement weather, signature), so mirrors disagree by year; the July 2024 text is the one to build to. Strength: some. S3, S4, S5.
F3. No US DMV in my sample publicly accepts an arbitrary third-party app export. Accepted routes are: the state's own form, or a named official app. Ohio's BMV 5791 (rev. 9/25) says hours may be logged "manually... or by using the RoadReady Ohio App"; Michigan's log (per search text) names RoadReady as a preferred format and says other formats are accepted; Wisconsin HS-303 and Delaware's guide point to RoadReady; Minnesota says logs on any other document "will not be accepted". Strength: pattern. S9, S12, S16, S17, S22.
F4. RoadReady is the de-facto endorsed app: Maryland (2019), Massachusetts (2019 and June 2026 upgrade adding telematics), Ohio, Delaware, Wisconsin, Michigan. Safe Roads Alliance claims "state-approved log" in all 50 states; the iOS listing shows 21K ratings at 3.1. Strength: pattern. S10, S11, S13, S19, S24.
F5. RoadReady's export format is still not publicly described. Known: it can "download and email the official state affidavit and completed driving log" (Ohio listing), version notes mention "Driving logs and driver report export" fixes; no columns, no CSV/PDF statement. Best proxy: the printed log in Delaware's RoadReady-published guide (2025): Date, Location of Practice, Day/Night, Weather, Skills Practiced, Driving Time, Adult's Initials. Strength: some. S11, S13, S19.
F6. Ohio's affidavit is notarized (BMV 5791 has a notary block; "personally appeared before me"). The governor in 2025 said the app can generate the affidavit and log after 50 hours; a search snippet (not opened) says direct sharing to BMV needs a law change. So e-signature and notarization are not yet replaced anywhere I found. Strength: some. S9, S12.
F7. Paper and wet signature remain the norm: NJ BA-CSD (rev. 1/25) says "print and sign by hand prior to visiting an Agency"; NY MV-262 (rev. 3/25) is brought to the road test and signed by a parent; PA DL-180C and others likewise. No state announcement of e-signature acceptance for a supervised-hours log found in 2025-2026. Strength: pattern. S14, S15, S26, S27.
F8. Hour-count rule changes in 2025-26 are few. NJ: 50/10 for under-21 permits issued on or after 2025-02-01. OH: since 2025-09-30, 18-20 year olds need a permit and the same 50/10. Arizona HB2003 (30 to 50 hours, night 10 to 20) was vetoed 2026-06-19 per LegiScan snippet. Strength: some (NJ, OH solid; AZ veto single). S6, S12, S20, S21.
F9. Most 2025-26 changes are about driver education or permit age, not logs. CO: 30-hour course before permit from 2027-01-01, 50-hour log unchanged. FL: 6-hour live course from 2025-08-01. IN HB1200: licence at 16 from 2026-07-01, 180-day permit hold and log stay. KY HB15 and UT SB22: permit at 15; UT permit valid 18 months. Strength: pattern. S7, S18, S23, S25, S8.
F10. UT SB22 (2026): "parent" now includes stepparent and foster parent as the supervising adult. Supervisor-eligibility rules are the thing that is changing in 2026 (IN also). Strength: some. S8, S23.
F11. Night definitions still vary and the app's rule is right for OH only: OH is sunset+30 min to sunrise-30 min (BMV 5791 p.1). NJ says "darkness", NY "after sunset", VA "after sunset", UT "after sunset". Wisconsin's log adds Weather and Roadway condition columns; SC log is optional and has a Skills-needing-practice column. Strength: pattern. S9, S8, S14, S15, S3, S22, S16.
F12. Bad-weather hours: PA (5 h) is the only state with a counted requirement I confirmed again; logs elsewhere (WI HS-303, VA 2008, Delaware) capture weather as a column or checkbox without requirement. Strength: some. S1 (PA search text), S22, S5.
F13. Electronic logs work as well as paper in research: Maryland RCT (about 150 app pairs vs 130 paper, IIHS 2022): no significant difference in reported practice; app caught about one fewer trip a week than people self-reported; more than 9 in 10 would recommend. Strength: single but primary. S28.

## Candidates
- Build the Virginia print (FORMS entry): the log is fully known now (F1, F2). Columns: date, skills, day min, night min, total min, parent initials (blank), comments; header totals; certification text; signature, date, licence number blank. Print a note that it goes to the driver-ed teacher. Unblocks the "blocked" item in brief.md.
- Add NJ print of BA-CSD-style certification (a one-page statement, no hour log), since NJ requires 50/10 and the form is print-and-sign (F7, F8). Low effort. Maybe also NY MV-262 (hours and 15 night certification, driver-ed school table) and SC DL-008A (day, night, skills practised, skills needing practice, adult initials) (F7, F11).
- Add a "taken to DMV" line per state: where the log goes (teacher, road test, DMV counter) (F2, F7). New text, small.
- Ohio 18-20 permit rule: update copy and the state row (F8). Mismatch below.
- RoadReady import: stay blocked; no public format (F5). Better cheaper bet: a CSV/PDF export that mirrors the Delaware printed columns (date, location, day/night, weather, skills, time, initials), so a family can bring either (F5). Partly exists (CSV export).
- Do not claim DMV endorsement or "state-approved" in copy; claim "prints the state's own layout" (F3, F4). Exists as print disclaimers.
- Add a Supervisor eligibility hint per state (stepparent/foster in UT; supervisor age and licence years elsewhere) (F10). Partly exists (supervisor list, licence numbers).
- Not to build: direct submission to a DMV or e-signature of the affidavit; no state accepts it and Ohio's notary block rules it out (F6, F7).
- Weather column on printed logs where the state log has one (WI, DE style) (F11, F12). Partly exists (weather per drive in app).

## Mismatches against docs/state-requirements.md
Compared with the "All states" table and the extra-rules table (checked 2026-11-05 / 12-04). Hour counts: none of the 2025-26 enacted changes alter a total/night figure that the table already holds, except the age scope in OH.
| State | Table says | Found | Action |
|---|---|---|---|
| OH | "Under 18: 50 hrs... 6-month permit hold" | Since 2025-09-30, 18-, 19-, 20-year-olds must also hold a permit and meet the same standards (governor's bulletin 2025-09-29). Whether their log is the same 50/10 form (BMV 5791) is likely but I did not confirm. | Add a note that 18-20 now need a permit and the 50-hour affidavit; verify the permit hold for adults on bmv.ohio.gov. |
| CO | 50/10, 12-month hold, 6 BTW hrs under 16.5 | From 2027-01-01 a 30-hour approved course is needed before any permit (ages 15-17); log and 12-month hold unchanged. Applies only to permits issued from that date. | Add a dated note ("from 2027-01-01"). Not a mismatch yet. |
| UT | 40/10, no note on supervisors | SB22 enrolled copy: "parent" includes stepparent or foster parent; permit valid 18 months from age 15; 19+ exempt path stays (40 h, 10 night after sunset, 3-month permit). | Add supervisor note. Hours match. |
| IN | 50/10, daylight-only permit exemption | HB1200: licence at 16 from 2026-07-01, no extra 90-day wait; 180-day hold and log kept (WIBC article, bill number not stated in it; LegiScan snippet confirms HB1200 signed 2026-03-12). Supervisor age and relationship rules also changed (one search snippet, unverified). | Re-check supervisor rules on in.gov/bmv. Hours match. |
| AZ | 30/10 (ARS 28-3174), alt 20/6 | HB2003 would have made 50/20 plus a 9-month hold; vetoed 2026-06-19 (LegiScan snippet, azleg.gov analysis labelled VETOED). Table is right for now. | Keep; re-check after next session (Jan 2027). |
| KY | 60/10 "eff. 2025-03-25" | HB15 signed 2025-03-25 lowers permit age to 15 (Yahoo/news article, hours not stated there). The table cites KRS 186.452(1)(c); I could not confirm the 60/10 from a page I opened. | Verify KRS 186.452 text. Possible mislabel of the date (signing, not effective date). |
| NJ | 50/10, BA-CSD | BA-CSD rev 1/25 is print-and-sign by hand; penalty text: licence suspended six months for a fraudulent certification. | None for hours; useful for print copy. |
| NY | 50/15 | MV-262 rev 3/25 matches (50, 15 after sunset, parent signs, brought to road test, driver-ed hours certified by school in a table). | None. |
| SC | 40/10 | DL-008A rev 01/26 matches: log is optional ("provided for your convenience"); supervised practice cannot be done by a driving school, another relative or friend. | None; the note about driving school hours is consistent. |
| PA | 65/10/5 | PennDOT page confirms 65 incl. 10 night, 5 bad weather; DL-180C at the road test. | None. |
| MA | 40/0 | RMV guidance (search text): 40 hours minimum, "strongly recommended" more; RoadReady upgrade June 2026 adds telematics. | None. |
| VA | print "not built; guide blocked" | The log is readable via school mirrors (F1). Permit hold 9 months confirmed on DMV FAQ. | Update the VA row: layout known, build it. |
| MI | checkpoints from search text | Michigan log PDF says RoadReady and its own log are preferred; other formats accepted (search text only; PDF itself 403). Also one SOS document seems to say 6 months for Level 1 before Segment 2 while the main page says 3 months. | Re-check the Level 1 hold (3 vs 6 months) when a Michigan page opens. |

## Detail

### Virginia 45-hour log (what I could actually read)
- July 2024 edition, hosted by a school district (Hampton City Schools, "45hrlogsheet.pdf"), pages 48-50 of the VDOE guide, three identical log pages with "Please photocopy log sheets as necessary".
- Each log page: totals at the top as hours ("Total Daytime Safe Driving Practice Hours", "Total Nighttime Safe Driving Practice Hours"); row columns in minutes. Seven columns. Parent initials per row; comments column free text.
- Certification: "has completed 45 hours of guided practice, 15 of which were after sunset. It is illegal for anyone to give false information in connection with obtaining a driver's license... anyone who certifies to a false statement may be prosecuted." Signature of parent, foster parent or guardian; date; parent's driver's licence or DMV-issued ID number.
- Same document's road map page: after permit, drive 45 hours (15 after sunset) with a parent; "see your Driver Education teacher for a 45-hour log"; BTW after 9 months of permit, classroom driver ed and the hours done; BTW instructor issues the TDL-180.
- July 2008 edition (Newport News mirror, file re-tagged 2025): 45 numbered session rows, columns: session, date(s), total minutes driven, total mileage, night driving, inclement weather, parent/guardian or mentor's signature; footer certifying 45/15 with signature, DMV licence or ID no, date. A reason the 2024 columns are the right target: mileage and inclement columns were dropped.
- The DMV page (dmv.virginia.gov FAQ) mentions only the parent signing a form at DMV; no log, no electronic option on that page.
- Not verified: the official VDOE URL; it answered 403 to every fetch. A "July 2020" and "July 2021" edition also circulate, from search results only.

### Other state logs and acceptance (read as text)
- OH BMV 5791 rev 9/25: eligible adult signs before a notary; night = 30 min after sunset to 30 min before sunrise; log columns: date, supervising licensed driver name, supervising adult's Ohio licence #, start and end time with AM/PM, day hours and minutes, night hours and minutes; "40 hours of day time driving and 10 hours of night time". Footer says the log may be filled in by hand "or by using the RoadReady Ohio App". This is the only state form I read that names an app as an alternative.
- RoadReady Ohio (iOS listing): 4.7 stars, 1.8K ratings; versions 1.0 (2025-09-25) to 1.0.11 (May 2026), mostly bug-fix notes; "Download and email the official BMV affidavit and completed driving log" once hours are complete; four visible reviews: one praises auto-tracking, two cite logouts, manual-entry bugs (cannot log today's date), telematics errors, speed scores. Governor's bulletin: app scores sessions on braking, acceleration, turning and speed.
- RoadReady (national, iOS listing): 21K ratings, 3.1 average, latest 3.4.16 (Nov), listing says "only app endorsed by state driving agencies all around the country", "produces a state-approved log", can download and email the official state affidavit and completed log; Face ID fixed in 3.4.11; "changes ad placement" in 3.4.16 (so ads exist). No export columns stated.
- MA RMV release (2026-06-27 coverage on iBerkshires): app updated 2026-06-01, adds telematics, short animated videos, "state approved log upon completion", available in all 50 states. No price.
- DE Parent's Supervised Driving Program guide (2025, Safe Roads Alliance and Delaware DMV): "Turn in your teen's log when applying for your license." Printed log columns above (F5); parent certifies 50 hours in first six months. Shows the app's printout sits alongside a paper log.
- WI HS-303 rev 7/2021: columns: date and time, driving environment, skills practiced, conditions (weather and roadway), driving time (day, night), mentor (P parent, PD parent designee, QI qualified instructor) and initials; sub-totals and total; instructor hours count double up to 5. Footer: print more, "or use the RoadReady mobile app".
- MN DVS log: template only ("logs completed on any other document will not be accepted"); 3,000 min (2,400 with the parent class) with 900 night; primary supervisor signs.
- SC DL-008A rev 01/26: optional log, 40/10; columns: date, skills practiced, driving time day/night, skills needing more practice, adult initials; abbreviation list by level.
- NJ BA-CSD rev 1/25: one-page certification, no hour table; "print and sign by hand".
- NY MV-262 rev 3/25: one page, brought to every road test, parent signs; driving-school hours certified in a table.
- Maryland MVA 2019 (search text only): stored RoadReady records exported as PDF, printed, signed, taken to a branch before the skills test.

### Digital acceptance, what exists and what does not
- No state page I opened says an e-signature on a supervised hours log is accepted. Ohio's affidavit needs a notary. NJ wants ink.
- Research: IIHS 2022, Maryland trial (S28) found electronic logs as reliable as paper; ~150 app pairs vs ~130 paper; app not named in the article.
- Other 2025-26 apps (DriveLogs, DriveMint, Drive Experience Log, DMV Driving Hours Log, Modern Driving Log, Student Driving Recorder, Driving Hours Log: Trainee) all claim DMV-ready PDFs; I read only the search digests, not the pages. One claims official forms for 43 states and DC; another says its "DMV-ready" log is required only by Texas and New Mexico among its supported states. These are marketing claims. The number of new listings is itself a finding for Q6.

### 2025-2026 changes by kind
- Hours: NJ (new, 2025-02-01, 50/10, ages under 21). AZ attempted (vetoed). OH age scope widened (2025-09-30).
- Permit age or validity: KY age 15 (2025), UT age 15 and 18-month validity (2026), AZ attempted age 15 (vetoed), IN licence at 16 from 2026-07-01.
- Driver education before permit: FL (2025-08-01, six hours live), CO (2027-01-01, thirty hours), WA (expansion toward age 21 by 2030, search digest only), OH (drivers-ed for under 21, Yahoo digest).
- Supervisors: UT stepparent and foster parent (2026). IN supervisor rules reported changed.
- Logs: no change found in required format; OH, MI, WI, DE reference an app on the form or guide.

## Not reached
- doe.virginia.gov guide (https://www.doe.virginia.gov/home/showpublisheddocument/79044/639231821520930000 and 1994/...): 403 to WebFetch. Wanted: confirm July 2024 is current. Content came from the school mirror instead.
- mass.gov supervised-driving-log and RMV pages (403); michigan.gov log PDF and SOS pages (403); wdrb Kentucky article (redirect); newsfromthestates node 440608 (403).
- A direct check of KRS 186.452 and Indiana HB1200's text: not opened, so supervisor-rule changes there are a lead.
- RoadReady help centre or support pages for export: a search found nothing; roadreadyapp.com not opened. Wanted: export format and columns.
- Utah SB22 effective date line, Ohio 18-20 permit-hold length, Washington expansion, Michigan 2026-01-21 SOS release: not read.
- Texas, California, Florida, Illinois 2026 form revisions: not checked this run.
- Which states list RoadReady on DMV pages beyond OH, MI, WI, DE, MA, MD: only the developer's claim.

## Sources
S1 https://www.pa.gov/agencies/penndot/traveling-in-pa/safety/traffic-safety-driver-topics/young-driver - PennDOT young driver page, search text only (not opened) - undated - 2026-12-07.
S2 https://www.dmv.virginia.gov/safety/programs/teens/faqs - Virginia DMV FAQ (opened) - undated - 2026-12-07.
S3 https://www.hampton.k12.va.us/departments/btw/45hrlogsheet.pdf - VDOE 45-Hour Parent/Teen Driving Guide pp. 48-51, July 2024 (opened, PDF read locally) - 2024-07 - 2026-12-07.
S4 https://sbo.nn.k12.va.us/driver/doc/45_driving_log08.pdf - Virginia 45-hour driving log, July 2008 edition (opened, PDF read locally) - 2008-07 - 2026-12-07.
S5 https://www.scribd.com/document/857785166/log - Scribd copy of the 45-hour log (opened, only a summary shown) - undated - 2026-12-07.
S6 https://www.azleg.gov/legtext/57leg/2R/summary/H.HB2003_040826_SENATEENGROSSED.DOCX.htm - Arizona HB2003 Senate engrossed summary (opened) - 2026-04-08 - 2026-12-07. Veto status from LegiScan and azleg.gov analysis titles in search results (not opened): https://legiscan.com/AZ/bill/HB2003.
S7 https://dmv.colorado.gov/press-release/new-2027-colorado-driving-laws-targeting-teen-safety - Colorado DMV, 2027 changes (opened) - 2026-10 - 2026-12-07.
S8 https://le.utah.gov/Session/2026/bills/enrolled/SB0022.pdf - Utah SB22 enrolled copy (opened, PDF read locally) - 2026-02 - 2026-12-07.
S9 https://dam.assets.ohio.gov/image/upload/publicsafety.ohio.gov/bmv5791.pdf - Ohio BMV 5791 rev 9/25 (opened, PDF read locally) - 2025-09 - 2026-12-07.
S10 https://www.iberkshires.com/story/83045/MassDOT-RMV-Announces-Enhanced-RoadReady-App.html - MassDOT/RMV RoadReady upgrade coverage (opened) - 2026-06-27 - 2026-12-07.
S11 https://apps.apple.com/us/app/roadready/id699534935 - RoadReady iOS listing (opened) - Nov (year not shown) - 2026-12-07.
S12 https://content.govdelivery.com/accounts/OHIOGOVERNOR/bulletins/3f34868 - Ohio governor's app bulletin (opened) - 2025-09-29 - 2026-12-07.
S13 https://apps.apple.com/us/app/-/id6748363429 - RoadReady Ohio iOS listing (opened) - 2026 - 2026-12-07.
S14 https://nj.gov/mvc/pdf/license/BA-CSD.pdf - NJ MVC certification of supervised driving rev 1/25 (opened, PDF read locally) - 2025-01 - 2026-12-07.
S15 https://dmv.ny.gov/driver-license/complete-pre-licensing-requirements - NY DMV pre-licensing page (opened) - undated - 2026-12-07. MV-262 text read from https://dmv.ny.gov/forms/mv262s.pdf via a sibling worker's saved fetch.
S16 https://dmv.sc.gov/sites/scdmv/files/2026-01/DL-008A.pdf - SC DMV supervised driving log rev 01/26 (opened, PDF read locally) - 2026-01 - 2026-12-07.
S17 Michigan supervised driving log PDF, https://www.michigan.gov/documents/sos/Michigan_supervised_driving_log_572744_7.pdf - 403; statement "RoadReady is preferred, other formats accepted" is from search-result text only.
S18 https://www.yahoo.com/news/articles/florida-law-teen-drivers-now-172356414.html - Florida SB 994 coverage (opened) - 2025-08 - 2026-12-07.
S19 Delaware "The Parent's Supervised Driving Program" guide (2025, Safe Roads Alliance), read locally from a PDF saved by a sibling worker's fetch; source URL not recorded. Treat as a lead-quality copy.
S20 https://6abc.com/post/new-law-requires-student-drivers-jersey-log-50-practice-hours/15860251/ - NJ 50-hour law coverage (opened) - 2025-02-03 - 2026-12-07.
S21 https://www.nj.gov/mvc/press/archives/2025/01312025.htm - NJ MVC press release, search text only.
S22 Wisconsin HS-303 7/2021 and Minnesota DVS Supervised Driving Log, read locally from PDFs saved by sibling workers' fetches; the official URLs are listed in docs/state-requirements.md.
S23 https://www.heraldextra.com/news/2026/mar/16/new-rules-of-the-road-what-utah-drivers-need-to-know-about-the-2026-legislative-session/ - Utah 2026 session (opened) - 2026-03-16 - 2026-12-07.
S24 https://apps.apple.com/us/app/-/id6742055027 and other app listings (DriveLogs, DriveMint, DMV Driving Hours Log) - search digests only, not opened.
S25 https://wibc.com/888784/indiana-adjusts-when-teens-can-get-licensed/ - Indiana licence at 16 (opened) - 2026 - 2026-12-07.
S26 https://www.dmv.pa.gov/ pages - PA DL-180C, search digest only.
S27 NJ BA-CSD and NY MV-262 listed above under S14 and S15.
S28 https://www.iihs.org/news/detail/smartphone-app-shows-promise-for-logging-teens-practice-drives - IIHS on the Maryland logbook trial (opened) - 2022-10-13 - 2026-12-07.
