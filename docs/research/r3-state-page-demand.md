# Round 3: state form page demand (follow-up to r2-referral-channels F1/F13, r2-forum-voice F9, market-discovery F7/C2)
Model Sonnet 5.5, 2026-12-07. Pages opened: 9 (gotimelog.com sitemap, VA, CA and RoadReady-alternative pages, state-driving-hours; passrates.uk CA; topdriver.com; the VDOE and Trends fetches failed). 17 web searches (the search tool, which is not Google; see limits). One free Google Autocomplete run: 102 queries (34 states x 3 phrasings, run 2026-12-07 from this machine). About 40 tool calls.

## Limits first (read before trusting the ranking)
- Google Trends answered 429 and Pinterest/TikTok returned no page text, so there are NO relative-interest numbers by state. The only demand proxy is Google Autocomplete: whether a state-specific suggestion exists, and its position. That shows a query is common enough to be suggested, not how large it is. One machine, one day, possibly personalised.
- The search tool is not a Google SERP. Its results are ranked, with snippets, but it is not the first page a family would see. Treat "who ranks" as a lead and recheck in a browser on a clean profile before building.
- The "RoadReady alternative" query was run as written and as a sentence; no state dimension exists for it.

## Findings
F1 (some) In search results, official state PDFs sit first for every state that publishes its own log. Official first for: MI, MN, FL, IN (State Form 54706), CA (optional DMV log), TX (TDLR DES150N), OH (BMV 5791 affidavit, then school copies). Form-filler sites (signNow, pdfFiller, DocHub, formspal) fill places 3 to 8. A no-install page does not beat the official PDF in these states; at best it is the "how to fill it in" page below it. S1-S8, S14.
F2 (some) Illinois is the open slot. No current official log PDF surfaced in 3 searches: results are a 2006 SOS "50 Hour Certification" sheet hosted by schools or a driving school (topdriver.com), plus signNow, pdfFiller, DocHub and an engineerfix.com "how to fill out" page. Autocomplete has "illinois 50 hour driving log" with sheet, pdf, example and "secretary of state" variants. The SOS tells people to go to cyberdriveillinois.com for the form, but that did not appear. S9, S10, S11.
F3 (some) Virginia's query is almost state-owned. Autocomplete for "45 hour driving log" suggests Virginia first, then "dmv", "filled out example", "pdf", "app". VDOE's 45-Hour Parent/Teen Driving Guide (rev July 2024) and DMV pages rank, but the guide is a PDF with the log inside and VDOE's pages 403 automated fetches (so a third-party how-to is unrelated to access). GoTime's Virginia page says "nothing to print at home" and sends people to a DMV page: it has no PDF, no printable form. Fits r2-forum-voice F9 ("45 hour driving log filled out example Virginia" on TikTok and Pinterest). S12, S13, S15, S19.
F4 (some) New Jersey is a new gap. Law in force 2025-02-01 (permits issued after that), MVC checks the signed Certification of Supervised Driving (BA-CSD) since 2025-08-01; no log is required, a log from the Share the Keys guide is only recommended. The results are news (nj1015, WHYY, News12, Patch) and MVC pages; no third-party form page. Autocomplete has "new jersey 50 hours driving log" but nothing for "supervised driving log". S16.
F5 (some) States with only a certification and no state log (NY MV-262, TN SF-1010 "GDL 50 hour certificate", GA affidavit DDS-7, NJ BA-CSD) leave people looking for a log to keep before the signature. NY: results are the MV-262 PDF plus school and Justia copies; autocomplete only "50 hour driving log sheet ny" (position 10 in the generic query). TN: "tn 50 hour driving log" and "50 hour driving log sheet tn" appear at positions 1 and 4 of the generic query. GA says no log needed (DDS), yet the search result set mixes in paid course pages that say otherwise. S17, S18, S20, S21.
F6 (some) GoTime's state pages did not show up for any of the 17 generic form queries. They appeared only when gotimelog.com was named (domain filter) or in the query as "GoTime". Its "RoadReady alternative" page also did not appear for "RoadReady alternative" (results were Capterra's fleet products) nor for a sentence query (App Store listings, appshunter, the IIHS study). That is consistent with the pages being 2 to 3 months old (sitemap 2026-09-01 to 2026-11-24, 50 state pages lastmod 2026-10-18), but it is absence in one non-Google tool, so single. S22, S23, S24.
F7 (some) What a GoTime state page contains, from two opened (VA, CA): hours, a "checked on" date (2026-10-18), a link to the state's DMV page (not a PDF for VA), a one-paragraph pitch ("GoTime counts driving and night hours ... free PDF"), no fillable form. For CA it says the DMV log is optional and quotes the Fast Facts sheet. It does not mention a no-install or web option; the RoadReady page links only to the two stores and claims RoadReady PDF import. S19, S22, S23.
F8 (single) Generic "50 hour driving log" autocomplete names these states, in this order: example, filled out, printable, then TN, OH, IL, IN, NY (positions 4 to 10). "supervised driving log" names MN, OH, CA, IN, NM (in that order). Not in either list: VA (it owns the 45-hour variant), TX (it has no "50 hour" suggestions; it uses "30 hour"), PA (65 hours; nothing suggested), NC, GA, MA, WI. Autocomplete order is a popularity signal but a weak one. S25.
F9 (single) State-name suggestions with no official log in my set: WA, NV, KS, NM, CO also show "50 hour driving log sheet <state>" in autocomplete. Colorado's only official sheet is DR 2324 (r2-referral F8), so CO is likely an official-first state; WA, NV, KS, NM were not searched for who ranks. S25.
F10 (some) Neutral third parties hold the "what is required" pages and carry no app pitch: PassRates (practice-test site, per-state "supervised driving hours, and whether the log is turned in", "checked against sources 2026-09-25", cites statutes, no app pitch), with ads or other revenue unknown. Competing page types are form-fillers (signNow etc.; one Indiana signNow URL redirected to a "20-hour driving log form", so their match to the state is poor), driving schools (topdriver, idrivesafely, aceable: selling courses) and DMV-style SEO sites (dmv.org, driving-tests.org). S26, S27.

## Ranked: five states where a no-install page is most likely to be found
1. Illinois. No current official PDF found; school copies and form-fillers rank; "50 hour driving log" with sheet, pdf, example is suggested (F2, F8). Weak spot: the evidence is a search tool, not a Google SERP.
2. Virginia. Owns the "45 hour" query and its "filled out example" and "app" variants; the official guide is a long PDF; TikTok and Pinterest hubs exist (F3). Blocked item: ReadyToRoll's Virginia print is not built (brief: VDOE 403), so the page can describe the rules, not reproduce the form.
3. New Jersey. New 50-hour rule, a certification only, no log, and news pages for results (F4). Demand will come from permits issued since 2025-02-01, so it grows with each cohort; NJ is the likeliest for a page that explains what to keep and what to sign.
4. New York. Certification only (MV-262), no state log; autocomplete "sheet ny" appears; large permit population (F5). Counterweight: NY has the least reason to keep a log, the form is one page.
5. Tennessee. Certification only (SF-1010); "tn 50 hour driving log" is suggested at position 1 for the generic query (F5, F8).
Runners-up, unchecked for who ranks: Washington, Nevada, Kansas, New Mexico (all autocomplete-listed; F9).

## States where the official PDF always outranks third parties (in this tool)
Michigan, Minnesota (the state says other documents are not accepted), Florida, Indiana, California, Texas, Ohio, plus Colorado (by the DR 2324-only rule, unverified here). For these, a page can only win on "how to fill this in" and "the app printout is accepted" (Michigan says app printouts are accepted; Minnesota says no).

## Candidates
- A public per-state page for IL, VA, NJ first, in that order, each with the official sources, a checked-on date and a plain "what to bring" section (F2-F4, F7). New; GoTime has the pattern, so ReadyToRoll's difference should be a no-install log opened from the page (r2-referral C1, partly, since no pages exist yet).
- A fillable, printable Illinois 50-hour sheet matching the SOS columns (date, day or night, weather, time, adult initials) is a likely good match for the unmet query (F2). Exists: ReadyToRoll prints OH, CA, TX, MN, IN, FL only; IL, VA, NJ, NY, TN are not built. Build only after fetching the current SOS form in a browser.
- NJ and NY pages should say "no log is required; the signed certification is" and link BA-CSD or MV-262 (F4, F5); a "keep a log first" printout is then optional.
- Do not build pages for MI, MN, FL, IN, CA, TX, OH aiming at the form query; the official PDF wins and GoTime already covers all 51 (F1, F6, F7).
- Do not claim ranking or traffic to Nick for any page until it has been checked in Search Console after launch (Limits).
- Recheck "gotimelog.com" ranking in a plain Google window in 2 months, since this tool may not index it yet (F6).

## Detail
Autocomplete queries per state (T1 supervised driving log, T2 50 hour driving log, T3 driving log); counts are number of suggestions returned, first 3 listed:
- OH T1 6 (ohio bmv supervised driving log; filled out); T2 9 (ohio 50 hours driving sheet; bmv); T3 10 (app; form; affidavit).
- IL T1 1 (illinois driving practice log); T2 9 (sheet; pdf; example; secretary of state); T3 10 (sheet; for new drivers; example; app).
- IN T1 4 (indiana bmv; log of supervised driving practice); T2 7 (sheet; filled out); T3 10 (form; sheet; example; requirements).
- CA T1 4; T2 5 (sheet; example; how to fill out); T3 10 (mostly mileage and record).
- TX T1 3 (texas driving practice log; 30 hour example; how to log driving hours); T2 0; T3 10 (for teens; sheet; 30 hours).
- VA T1 0; T2 0; T3 10 (log; sheet; app). The 45-hour phrasing: virginia, virginia dmv, filled out example, pdf, app.
- NY, PA, NC, GA, MO, AZ, UT, CT, SC, AL, LA, IA, OK: T1 0 and T2 0; T3 mostly "driving record" noise (PA has "pa driving log app"; NC "north carolina driving log app"; GA "driving log sheet").
- TN T2 5 (tn; sheet tn). FL T2 6; MI T2 5 and T1 3 (a local file path is suggested, a sign of how many people save the PDF); MN T1 6 (mn dvs; mn dmv; requirements) T2 0; WI T1 2; CO T1 2, T2 6; WA T2 5; NV T2 5; KS T2 5; NM T1 4, T2 5; MD T1 4 (maryland practice driving log); OR T1 5; KY T1 3; MA T1 3; NJ T2 4.
- Generic: "supervised driving log" suggests mn, ohio, california, indiana, new mexico. "50 hour driving log" suggests tn, ohio, illinois, indiana, ny. "roadready app" suggests "not working", "login", "issues", "customer service", "phone number", "down", "not loading", "error 500": the query is dominated by complaints, which matches r2-referral F3. "roadready alternative" suggests only "road ready alternative", so very little direct search for alternatives.
- Pages read: GoTime sitemap (51 form pages, 8 road-test pages; log-forms categories on /driving-log-forms-by-state/ not read), GoTime VA and CA pages, GoTime RoadReady alternative page, GoTime state-driving-hours (no category table), PassRates CA page, topdriver.com. Content notes: VA page says no printable form; CA page quotes the state's "optional" wording.
- Claims from search summaries (not opened): Indiana State Form 54706 and its submission at licence application; Michigan log and RoadReady as preferred formats; Minnesota only the DPS form accepted; Tennessee SF-1010; Georgia DDS-7; NJ BA-CSD and its dates; Ohio BMV 5791 notarised, edition 9/25; Illinois 2006 SOS sheet.

## Not reached
- Google Trends (HTTP 429): wanted state-by-state interest for the five query phrasings. Try again from a normal browser; ask for "Interest by subregion", past 12 months, US.
- Pinterest and TikTok search pages: returned no text, so r2-forum-voice F9 remains snippet-level; pin and view counts unseen.
- A real Google SERP for each query, with and without gotimelog.com; Search Console data does not exist yet.
- Illinois SOS current form on cyberdriveillinois.com (never surfaced); Virginia VDOE parent-resources page (403).
- GoTime "driving log forms by state" hub (the 4-way categories, r2-referral F13) and the other 49 state pages.
- Reddit threads on any of these queries (blocked, as in round two).

## Sources
S1 https://www.michigan.gov/documents/sos/Michigan_supervised_driving_log_572744_7.pdf - MI official log, search result - n.d. - 2026-12-07
S2 https://dps.mn.gov/divisions/dvs/forms-documents/Documents/SupervisedDrivingLog.pdf - MN official log, search result - n.d. - 2026-12-07
S3 https://www.flhsmv.gov/pdf/teen/drivinglog.pdf - FL log, search result - 2017 per summary - 2026-12-07
S4 https://forms.in.gov/Download.aspx?id=9758 - IN State Form 54706, search result - n.d. - 2026-12-07
S5 https://www.dmv.ca.gov/portal/file/supervised-driving-log-pdf - CA optional log, search result - n.d. - 2026-12-07
S6 https://license.state.tx.us/driver/files/DES150N-Texas-30-Hour-Behind-the-Wheel-Log.pdf - TX log rev 2024-12, search result - 2024-12 - 2026-12-07
S7 https://dam.assets.ohio.gov/image/upload/publicsafety.ohio.gov/bmv5791.pdf - OH affidavit, search result - 2025-09 - 2026-12-07
S8 https://www.signnow.com/info-forms/95060-what-is-the-indiana-50-hour-driving-log-form-and-how-to-fill-it-out - form-filler page, redirected to a 20-hour log page - n.d. - 2026-12-07
S9 https://topdriver.com/wp-content/uploads/2023/04/50-hour-log-2023.pdf - school-hosted Illinois log, search result - 2023-04 - 2026-12-07
S10 https://forms-library.signnow.com/456735-50-hours-practice-driving-log - form-filler, search result - n.d. - 2026-12-07
S11 https://engineerfix.com/how-to-properly-fill-out-a-50-hour-driving-log/ - how-to page, search result - n.d. - 2026-12-07
S12 https://doe.virginia.gov/home/showpublisheddocument/79044/639231821520930000 - VDOE 45-hour guide, search result - 2024-07 - 2026-12-07
S13 https://www.doe.virginia.gov/teaching-learning-assessment/k-12-standards-instruction/driver-education/parent-resources - VDOE parent resources, 403 - n.d. - 2026-12-07
S14 https://www.aceable.com/dmv/ohio/forms - Ohio forms page, search result - n.d. - 2026-12-07
S15 https://vahomeschoolers.org/?p=3533 - VA homeschool "45-Hours Requirement", search result only - n.d. - 2026-12-07
S16 https://www.nj.gov/mvc/press/archives/2025/01312025.htm - MVC press release, search result - 2025-01-31 - 2026-12-07
S17 https://dmv.ny.gov/forms/mv262s.pdf - NY MV-262, search result - rev 3/25 - 2026-12-07
S18 https://TN.Gov/content/dam/tn/safety/documents/gdl50hrcertificate.pdf - TN certificate, search result - n.d. - 2026-12-07
S19 https://gotimelog.com/driving-log-forms-by-state/virginia/ - GoTime VA page - checked 2026-10-18 - 2026-12-07
S20 https://dds.georgia.gov/node/3571 - GA Joshua's Law page, search result - n.d. - 2026-12-07
S21 https://dmvsearch.webnycdn.ny.gov/document/mv-262 - NY form search, search result - n.d. - 2026-12-07
S22 https://gotimelog.com/driving-log-forms-by-state/california/ - GoTime CA page - checked 2026-10-18 - 2026-12-07
S23 https://gotimelog.com/road-ready-alternative/ - GoTime RoadReady alternative, undated - 2026 - 2026-12-07
S24 https://gotimelog.com/sitemap.xml - GoTime sitemap - lastmod 2026-09 to 2026-11 - 2026-12-07
S25 https://suggestqueries.google.com/complete/search?client=firefox&q=... - Google Autocomplete, 102 queries, results in the working notes only - 2026-12-07 - 2026-12-07
S26 https://passrates.uk/us/california/supervised-driving-hours - PassRates CA page, checked 2026-09-25 - 2026-09-25 - 2026-12-07
S27 https://driving-tests.org/indiana/drivers-license-guide/ - DMV-style SEO page, search result - 2026 - 2026-12-07
