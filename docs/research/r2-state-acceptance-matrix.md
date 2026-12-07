# r2-state-acceptance-matrix
Sonnet 5.5, 2026-12-07. About 50 tool calls: roughly 24 primary documents opened (PDFs read with pdftotext, statute and form text), 30 searches whose answers are snippet-level. Facts marked (snip) come from a search summary only, not an opened page. 51 jurisdictions were attempted; 14 have no form data (see Not reached).

## Findings
F1. The four open mismatches are resolved. KY: KRS 186.452(1)(c) text opened, "at least sixty (60) hours ... including at least ten (10) hours at night", effective March 25, 2025 (so the table's date is right; HB15's other part, permit at 15, is separate). The statement is signed by a parent and goes to Kentucky State Police, not the Cabinet. Strength: single, primary. S1.
F2. OH dates are both right and refer to different things. HB 54 (the log, eligible-adult attestation) took effect 2025-06-30 (statute 4507.21 version dated 6-30-2025, House status page, snip). The 2025-09-30 date is the 18-20 permit requirement; BMV 5791 was revised 9/25 to match. Form text opened: notary block, "eligible adult" is parent, guardian, custodian or a person over 21 in loco parentis, night = half hour after sunset to half hour before sunrise, log columns are date, supervisor name, supervisor licence #, start and end time, day and night hours and minutes, and the form says hours may be kept "manually ... or by using the RoadReady Ohio App". Strength: some. S2, S3.
F3. MI hold: the SOS page text (via search summary) says Level 1 held "at least three consecutive months" before Segment 2; six months is the Level 2 stage. The 3 vs 6 conflict is not in the SOS sources. The MI log PDF (opened, Rev. 08/2019) says the log and RoadReady "are the preferred formats. Other driving log formats will be accepted", and it is shown to the Segment 2 instructor (30 h, 2 night) and then the testing examiner (50 h, 10 night). Strength: some. S4, S5.
F4. CO: DR 2324 is the only log accepted "unless" it comes from a state-approved commercial driving school (2022 form text, snip); logs signed by a signer of the DR 2460 affidavit or by a driver-ed instructor (snip). The DMV page also says RoadReady can track and print the log for the license office (snip). Not opened: the PDF returned 403/404 to curl. Strength: single (snippets), plausible. S6, S7.
F5. "Own form or RoadReady only" is a real category: NV (DLD-130 or RoadReady; a 2016 Las Vegas Review-Journal item, snip; DLD-130 also rejects pencil and military time), MN (own template only, per earlier notes), CO (DR 2324 only). Most others say the state log is a convenience or that other formats are accepted: MI (opened), SC DL-008A ("optional ... provided for your convenience", opened), CA (optional, per state-requirements.md), KS ("will not require a log", snip), MO Form 4901 (not submitted at licensing, snip), WI HS-303 ("provided for your convenience", opened), NC (digital or printed accepted, snip). Strength: pattern. S4, S8, S9, S10, S11, S12.
F5b. Do not read NV as settled: the 2016 article is the only NV source found and the DMV pages were not opened. Strength: single.
F6. Many states need only a certification, not a per-drive log: NY MV-262 (opened; hours, 15 after sunset, parent signature, brought to the road test, includes a driver-ed hours table), NJ BA-CSD (opened; certification only, "print and sign by hand", fraud means six-month suspension), KY (statement), PA DL-180C (snip; also DL-180TD), VA (parent signs DL 1P / DTS-B at DMV; the log is in the VDOE guide for the driver-ed teacher), GA (DDS affidavit at DDS; "a driving log is not required", snip), OK Affidavit of Driver Training (notarised, snip), RI (notarised affidavit, snip), SD affidavit (notary or examiner, snip), AZ 96-0223 (witnessed by MVD agent or notary, snip), WA (the 50 h line sits on the Parental Authorization Affidavit DLE-520-003, snip), TN SF-1010 (snip), LA (DPS parent form, number not found, snip). Strength: pattern.
F7. States where the form carries a per-drive log and the statute or state names it: ID (ITD Drive Log Template dated 3/26/2026: date, time, location, skills, adult signature and licence #; supervisor must be DMV pre-approved; the log goes to ITD before the supervised period can start, snip), ME (MVE-21 Rev 5-22, form "prescribed by the Secretary of State", 70/10, parent, stepparent, guardian, spouse or employer certifies, snip), VT (VN-210, signed by a parent, submitted at application; RoadReady printout allowed but still brought to the road test, snip), NE (DMV 06-91 and poplog.pdf, snip), NH (DSMV 509 "Certification of Additional Supervised Driving (Log Sheet)", printed and signed, snip), NC (DL-4A, a 2011 copy; log for 60 h, 10 per week counted, supervisor licensed 5 years, snip), MT (form 21-1600 GDL Certification; OPI log suggested, RoadReady named, snip), DC (Certification of Eligibility for Provisional License, opened: date, tutor name, time span, hours, tutor licence copy, brought to road test), MA (RMV supervised driving log, 403 to curl; 40 h), WI HS-303 (7/2021, opened: date and time, environment, skills, conditions with Weather and Roadway columns, day and night hours/minutes, mentor code P/PD/QI and initials). Strength: pattern (each single or some).
F8. Wet signature or notary: notary or witness confirmed for OH (opened), RI, OK, SD, AZ (witness or notary), FL 71143 (notary or examiner, per state-requirements.md); wet signature on paper for NJ (opened), NY, PA; e-signature on a supervised-hours log was not found anywhere in my sample. Strength: pattern.
F9. Recipient varies: road-test examiner (NY, PA, DC, MI second review), DMV counter at application (NJ, VT, NH, ME, MT, VA parent certification), driver-ed teacher or school (VA log, MI Segment 2, DE log to the Department of Education per the 2025 booklet, snip), state police (KY), notary-fronted at licence office (OH, OK, RI, SD, AZ). Strength: pattern.
F10. DriveMint: 43 states + DC is DriveMint's own Play Store claim ("official DMV form ... signed and ready"), disclaimer says not affiliated with any DMV and to confirm with your DMV; the list of 43 is not given anywhere I could open. Strength: single (listing). S13.
F11. Rival form lists, from opened store listings: LaneUp names NC DL-4A and "CA, TX, FL, NY, VA, OH, PA, and more", free, says nothing on DMV acceptance. DMV Driving Hours Log (id6765655988) names NY MV-262 and VT VN-210 and says "stronger official forms in Colorado, Texas, New York, Kentucky, New Hampshire, and Wisconsin", claims "all 50 states supported", no disclaimer. PermitLog fills IN State Form 54706 and FL HSMV 71143, other states get a generic PDF plus CSV. Strength: some. S14, S15, S16.
F12. Per our FORMS (OH, CA, TX, MN, IN, FL), the closest per-drive forms not yet printed are CO DR2324, WI HS-303, MI log, VT VN-210, NV DLD-130, ME MVE-21, ID ITD template, NH DSMV509, NE 06-91, VA (VDOE log), DC. Rank below.
F13. Texas note: our TX print is DES150N (a driver-ed provider's 30 h log); the form the teen actually needs at licensing is not established in this sample. Strength: single, open question (not verified).
F14. Fact the table must carry: WA's 50 h line is a parental affidavit item (DLE-520-003 R/4/25 says the supervising driver has 3 years of experience; R/7/16 said 5), so prints must show the current copy. Strength: single (snip).

## Candidates
- Next form prints, ranked by (how much the state insists on its own form) times (complexity):
  1. Colorado DR2324: own log only except approved schools; per-drive columns with verifier initials and totals; DR 2460 signer (F4, F5). Partly exists (generic record).
  2. Wisconsin HS-303: per-drive, columns known (F7); instructor hours count double up to 5 h (F7 and state-requirements.md). New.
  3. Michigan log (Rev 08/2019): preferred format, other accepted; lesson numbers 1-13, weather, supervisor initials, subtotals; MI two checkpoints already in app (F3). New.
  4. Nevada DLD-130: RoadReady or DLD-130 only (single article, F5b), 50/10 versus rural 100 note; pencil and military-time warnings; verify on the DMV page first. New.
  5. Vermont VN-210 and Maine MVE-21 (statute-prescribed form, 70 h): per-drive logs signed by a parent (F7). New.
  6. Idaho ITD template (2026) and Nebraska DMV 06-91: per-drive with supervisor licence number; Idaho also needs pre-approved supervisors (F7). New.
  7. Virginia: use the VDOE log columns from rules-2026.md F1 plus a note that the DMV side is the parent's signature (F6, F9). Unblocks brief.md.
  8. NY MV-262, NJ BA-CSD, KY, PA DL-180C: totals-only certification, one page; cheap, low value (F6). Partly exists (generic record has totals).
  9. NH DSMV 509, DC, NC DL-4A, MT 21-1600, MA log. Lower priority (F7).
- Per-state "where it goes and who signs" line (examiner, DMV counter, teacher, police, notary) from F8 and F9; text only. New.
- Show a notary reminder where the state needs one (OH, OK, RI, SD, AZ, FL) (F8). New.
- Settings: say "prints the state layout; not the official form" and name the state's own URL (exists). Do not claim acceptance, because DriveMint and DMV Driving Hours Log claim it without a state source (F10, F11).
- Do not build e-signature or direct DMV submission (F8).
- Do not copy "all 50 states supported" form claims; the evidence for 43 or 50 is the app's own listing (F10, F11).

## Detail
Mismatch rows (primary source where noted):
| State | Question | Answer | Source |
|---|---|---|---|
| KY | 60/10 and date | 60 h incl 10 night, signed statement by parent, to Kentucky State Police, effective 2025-03-25 (statute page). The 180-day hold is in the same section. | S1 |
| OH | HB 54 date | 2025-06-30 for the log, attestation and penalty; 2025-09-30 for the 18-20 permit requirement; form rev 9/25. Whether 18-20 use the same BMV 5791 is not confirmed by the form. | S2, S3 |
| MI | Level 1 hold | three consecutive months (SOS page, search summary); six months belongs to Level 2. Log: 50/10 in the opened PDF. | S4, S5 |
| CO | Commercial log | DR 2324 "only log sheet acceptable ... unless" from a state-approved commercial school (2022 form, snippet). From 2027-01-01 a 30 h course is needed first (CDOT October 2026 news item, snippet). | S6, S7 |
| IN | Not re-opened this round; form State Form 54706 R5 8-24 confirmed in listing text of PermitLog and the search result for forms.in.gov. | | S16 |

Per-state matrix (form; own-form only?; recipient; wet sig or notary; per-drive log?). "snip" is search-summary only, "opened" is a page or PDF read.
| St | Form (revision) | Other formats | Goes to | Signature | Per-drive |
|---|---|---|---|---|---|
| AL | none found | - | - | - | not reached |
| AK | none found | - | - | - | not reached |
| AZ | 96-0223 Supervised Driving Practice Certificate (snip) | not stated | MVD at GDL application | witnessed by MVD agent or notary | cert only |
| AR | no hour requirement per state-requirements.md | - | - | - | - |
| CA | DMV Supervised Driving Log, last changed 2021-11-12 | optional | parent keeps; DMV may ask | per state-requirements.md | per-drive, optional |
| CO | DR 2324 (2022; 2008 earlier) (snip) | DR 2324 only, school log exempt, RoadReady print named (snip) | license office | parent or responsible adult | per-drive + totals |
| CT | parent/guardian Instruction Log; R-229 and CS-1 sign-offs (snip) | not stated | DMV | trainer signs R-229 | per-drive, tracked |
| DE | RoadReady-published booklet log (2025, snip); Sponsorship forms | RoadReady "in compliance" (snip) | driver-ed instructor / Dept of Education | parent signs booklet | per-drive |
| DC | Certification of Eligibility for Provisional License (opened) | not stated | road test | tutor and applicant | per-drive table |
| FL | HSMV 71143 rev 01/11 | per app notes | licence office | notary or examiner | cert only |
| GA | DDS Driving Experience Affidavit (DDS-7, snip) | "a driving log is not required" (snip) | DDS | at DDS | no |
| HI | no hour requirement found | - | - | - | - |
| ID | ITD Drive Log Template 3/26/2026 (snip) | not stated | ITD or county office before supervised period | adult signature and licence # | per-drive |
| IL | SOS 50 h log and parent certification, old copies 2006 and 2008 (snip) | "form prepared or approved by the SOS" | Driver Services | parent | per-drive + cert |
| IN | State Form 54706 R5 8-24 | per app notes | BMV | parent affirm | per-drive |
| IA | not reached | - | - | - | - |
| KS | KDOR DE 98 affidavit; log optional (DE-IB01 per dmv.org, snip) | log not required (KDOR FAQ, snip) | license office | parent | optional log |
| KY | statement to KSP (opened statute) | n/a | State Police | parent | no |
| LA | DPS parent/guardian 50 h form, number not found (snip) | not stated | OMV | parent | cert only |
| ME | MVE-21 Permittee Driving Log Rev 5-22 (snip) | statute: "form prescribed" | Secretary of State for road test | parent, stepparent, guardian, spouse or employer | per-drive |
| MD | RoadReady PDF or MVA log with certification page (snip) | RoadReady PDF printed, signed (snip) | branch before skills test | supervising driver | log + cert |
| MA | RMV supervised driving log (403) | strongly recommended (snip) | RMV | parent | per-drive |
| MI | Supervised Driving Log Rev 08/2019 (opened) | other formats accepted (opened) | Segment 2 instructor, examiner | none on form beyond initials | per-drive |
| MN | DVS log rev 06/2021 | own template only (earlier notes) | DVS | parent | per-drive |
| MS | affidavit per manual (state-requirements.md) | - | - | parent | cert only |
| MO | Form 4901 Driver Experience Log (snip) | log not submitted | license office signs 40 h on application | parent present | optional log |
| MT | 21-1600 GDL Certification; OPI log; RoadReady named (snip) | digital or paper (snip) | MVD, examiner sees log | parent | cert + log |
| NE | DMV 06-91 50 Hour Certification and POP log (snip) | not stated | DMV with POP application | supervising driver 21+ | per-drive |
| NV | DLD-130 (snip) | RoadReady or DLD-130 (2016 article, snip) | DMV | parent signs page 1 (earlier notes) | per-drive |
| NH | DSMV 509 Certification of Additional Supervised Driving (Log Sheet) (snip) | not stated | DMV, printed and signed | applicant and parent | per-drive |
| NJ | BA-CSD rev 1/25 (opened) | n/a | Agency | wet, by hand | cert only |
| NM | not reached | - | - | - | - |
| NY | MV-262 rev 3/25 (opened) | n/a | road test examiner | parent | cert + driver-ed table |
| NC | DL-4A (2011 copy, snip) | digital or printed accepted (snip) | DMV for Level 2 | supervisor licensed 5 years | per-drive |
| ND | not reached | - | - | - | - |
| OH | BMV 5791 rev 9/25 (opened) | manual log or RoadReady Ohio | BMV | eligible adult, notarised | per-drive |
| OK | Affidavit of Driver Training (snip) | not stated | Service Oklahoma | parent before notary | cert only |
| OR | not reached | - | - | - | - |
| PA | DL-180C (+ DL-180TD) (snip) | not stated | road test | parent | cert only |
| RI | notarised affidavit (snip) | not stated | before road test | notary (DMV can notarise) | cert only |
| SC | DL-008A rev 01/26 (opened); PDLA is the certification (snip) | log optional | PDLA at driver training school | signer qualified under 56-1-100 | per-drive, optional |
| SD | Affidavit of Completion of Required Supervised Driving (snip) | not stated | examiner | notary or examiner | cert only |
| TN | SF-1010 50 h certificate (snip; SF-1256 older) | not stated | Dept of Safety | parent, guardian or instructor | cert only |
| TX | not found this round (DES150N is a driver-ed log) | - | - | - | open |
| UT | DLD Affidavit (snip) | Zero Fatalities log suggested | DLD at skills test | parent signs off 40 h | cert only |
| VT | VN-210 (snip) | RoadReady printout accepted (snip) | DMV, road test | parent | per-drive |
| VA | VDOE guide log; DL 1P and DTS-B carry the parent certification (snip) | n/a | driver-ed teacher; DMV | parent | log in guide |
| WA | DLE-520-003 Parental Authorization Affidavit (snip) | not stated | licensing office | parent, notarised or in person | cert only |
| WV | not reached | - | - | - | - |
| WI | HS-303 7/2021 (opened) | RoadReady "to help track" | DMV application | parent certifies | per-drive |
| WY | not reached | - | - | - | - |

DriveMint, LaneUp, DMV Driving Hours Log, PermitLog form lists are in F10 and F11. GoTime Pro "state's official driving log form" claim was recorded in market-discovery.md and not re-opened.

## Not reached
- Colorado DR2324 PDF itself (dmv.colorado.gov and codot.gov both refused curl); the DMV Minor License page was a 404 for my URL guess.
- Massachusetts supervised-driving-log PDF and New Hampshire DSMV 509 PDF (403 to curl); Texas DL-91A (403).
- Nevada DMV forms page and DLD-130 PDF (the bonfire mirror would not connect); the DMV's own acceptance wording.
- Virginia VDOE guide (403); Virginia DMV forms were found only as search results.
- Michigan SOS page returned 403 to WebFetch; the 3-month hold is from a search summary of that page.
- Play Store descriptions for DriveMint, DriveLogs (title only). The 43-state list.
- States with no form data this round: AL, AK, IA, NM, ND, OR, WV, WY, HI, AR (the last two have no hour requirement).
- Ohio: whether 18-20 year olds use BMV 5791 for the same 50/10; Texas: which form the DPS asks for.
- The Ohio House status page was only in search results.

## Sources
S1 https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=55914 - KRS 186.452 (PDF) - eff. 2025-03-25 - opened 2026-12-07
S2 https://dam.assets.ohio.gov/image/upload/publicsafety.ohio.gov/bmv5791.pdf - BMV 5791 9/25 - 2025-09 - opened 2026-12-07
S3 https://ohiohouse.gov/legislation/136/hb54/status and https://codes.ohio.gov/assets/laws/revised-code/authenticated/45/4507/4507.21/6-30-2025/4507.21-6-30-2025.pdf - HB 54 / ORC 4507.21 - 2025 - search results only
S4 https://www.michigan.gov/documents/sos/Michigan_supervised_driving_log_572744_7.pdf - MI log Rev 08/2019 - opened 2026-12-07
S5 https://www.michigan.gov/sos/license-id/new-drivers-under-18 - MI SOS page - search summary only
S6 https://dmv.colorado.gov:443/sites/dmv/files/documents/DR2324_2022.pdf - DR 2324 (02/11/22) - search summary only
S7 https://www.codot.gov/news/2026/october-2026-news/new-young-drivers-education-law-begins-jan1-2027 - CDOT news - 2026-10 - search summary only
S8 https://dmv.sc.gov/sites/scdmv/files/2026-01/DL-008A.pdf - SC DL-008A Rev 01/26 - opened
S9 https://wisconsindot.gov/Documents/dmv/shared/hs303.pdf - HS-303 7/2021 - opened
S10 https://dmv.dc.gov/sites/default/files/dc/sites/dmv/publication/attachments/form_40_hours.pdf - DC certification - opened
S11 https://dmv.ny.gov/forms/mv262.pdf - NY MV-262 - opened; https://www.nj.gov/mvc/pdf/license/BA-CSD.pdf - NJ BA-CSD - opened
S12 https://www.ncdot.gov/dmv/downloads/Documents/adult-driving-log.pdf - NC adult log (opened; teen DL-4A is from search only)
S13 https://play.google.com/store/apps/details?id=com.drivemint.app - DriveMint listing - via search summary
S14 https://apps.apple.com/us/app/laneup/id6760084574 - LaneUp - opened
S15 https://apps.apple.com/us/app/-/id6765655988 - DMV Driving Hours Log - opened
S16 https://apps.apple.com/app/id6761863108 - PermitLog - opened
Search-summary-only state pages (not opened): itd.idaho.gov Drive-Log-Template 2026-03; maine.gov MVE-21 Rev 5-22; dmv.nh.gov dsmv509; dol.wa.gov/forms/view/520003; azdot.gov supervised-driving-practice-certificate; mvdmt.gov 21-1600; dmv.nebraska.gov pop50hrcert and poplog; tn.gov gdl50hrcertificate; dor.mo.gov/forms/4901.pdf; dmv.dc, dmv.ri.gov, dmv.de.gov; ksrevenue.gov dovteenfaq; Las Vegas Review-Journal 2016-07-30 (pressreader).
