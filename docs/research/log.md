# Research log

One entry per `/research` run, newest first. A later session reads only the newest entry.

## 2026-12-07 - full run
14 round-one, 6 round-two and 3 round-three Sonnet workers; 2 Opus planners, 3 Opus checkers, 1 Opus writer
(29 workers). Three rounds. About 710 pages and endpoints opened, about 270 searches; the checkers re-opened about 40
more. About 5,000 App Store reviews counted across 20 apps.

### Before this run
Last full run 2026-11-08 (phase 8), 29 days ago. 17 ranked rows: 17 in the backlog (17 done), 15 built, 2 partly
(R1 state forms: Virginia is B38, needs-decision; R6 RoadReady import: B39, needs-decision), 0 neither. Nothing fell through.

### Found
1. Login is why families leave RoadReady: 320 of 666 negatives since its June 2026 rebuild (checker 270/667); myLearners
   258/447. Pattern. [voice-roadready F2], [voice-australia F2], check.md C1.
2. Lost hours is second (191/666) but fell to 3 of 47 in November while login stayed 19 of 47: lead with "no login".
   Pattern. [voice-roadready F3], check.md C1.
3. People pay for the state form, not for logging; CO, NV and MN accept only their own sheet; CO DR 2324 is a cheap
   five-column print and Virginia's July 2024 log columns are now known. Pattern. [r2-state-acceptance-matrix F4-F5], [rules-2026 F1].
4. Drive scores are the strongest do-not-build: Steer Clear 155 of 307 negatives, RoadReady 78-85/666, Motability's
   scheme scrapped. Pattern. [voice-course-providers F3], [dead F9].
5. Screen-off loss is 16 of 1,290 negatives (1.2%): not a leaver reason, no native wrapper. Pattern. [r2-screen-off-loss F1].
6. The check found a bug: the wake lock is requested once and never again after the page hides. Code read, check.md C13.
7. RoadReady's export is partly described (GoTime reads its Affidavit Report PDF: date, day/night, weather, duration);
   no sample seen. Some. [r2-roadready-import F1-F2].
8. `manual`/`quick` are stored on drives but never shown; `backfillMin` is deleted at stop. Code read, check.md C14.
9. Two-parent logging is 2.3% of reviews, and the sync code already makes a second phone a full writer. Pattern. [r3-two-phone-logging].
Surprise: a shop stop with the phone locked counts in full as drive time (stop detection skips while hidden, check.md C11).
Changed since the last report: counted user voice (none before), RoadReady's collapse, 13+ new 2026 indie apps with
only GoTime gaining traction, Virginia unblocked, all six printed forms confirmed current.

### Added to the backlog
| B id | R id | item | value | size | why |
|---|---|---|---|---|---|
| B40 | R18 | "No account, no login, no ads, hours stay on this phone" copy on first run, home, Settings | 3 | S | 12+ files; login is the top complaint everywhere; check confirmed, lead with "no login" |
| B41 | R1 | More state-form prints: CO, NV, then NC, VT, ME, ID, NE, WI, MI, certifications | 3 | L | 6 files; the form is what people pay for; checker opened CO, NV, VA, WI. **L: split per state** |
| B42 | R34 | Re-request the wake lock on return to the page during a drive | 2 | S | bug found by the checker's code read; native rivals keep the screen on |
| B43 | R6 | "Moving from RoadReady?" help text into starting hours | 2 | S | 5 files; GoTime's guide and roadreadyapp.com re-opened; importer stays B39 |
| B44 | R19 | Show how each drive was recorded on detail, prints and certificate | 2 | S | 5 files incl. IIHS/JHU app-vs-report study and NSW practice; confirmed |
| B45 | R20 | Night-split golden-fixture test and the night rule on detail and print | 2 | S | 4 files; Aceable and RoadReady updates lost or flipped night hours; confirmed |
| B46 | R21 | "What's new" list and a feedback line (address is Nick's call) | 2 | S | 5 files; RoadReady no-reply 97/667, GoTime praised for founder replies; confirmed |
| B47 | R22 | `navigator.storage.persist()`, not-installed warning, iOS install guide | 2 | S | 3 files; WebKit storage policy re-opened; confirmed |
| B48 | R24 | Warn on overlapping drives from manual entry, import and sync | 2 | M | Clocked ships it, GoTime fixed a duplicate bug; single rival, confirmed |

### Not added
- Weakened by the check: R35 save-a-copy prompt (pre-update prompt not buildable), R23 blank start time (most of the
  manual-entry audit already exists), R36 per-state where-it-goes (facts mostly snippets), R25 stopped-while-hidden
  prompt (pause evidence mixed; real gap, needs Nick's call), R26 state pages (traffic unproven), R27 second-parent copy (2.3%).
- Not checked (below the top fifteen): R28-R33, R37-R40.
- Already in the backlog: Virginia form (B38, needs-decision), RoadReady PDF importer (B39, needs-decision).
- Already built: R1-R17 except the parts above.

### Do not build
Drive score or grade; accounts or forced pairing; a native wrapper or screen-off claim; Live Activity or widget; ads,
paywalls or subscriptions; "state/DMV approved" or "GPS verified" claims; e-signature or DMV submission; applying for
endorsement; a Play/App Store wrapper for now; a RoadReady PDF importer before a sample, or any server or AI parse;
an email import service; hard caps or tamper checks; insurer sharing or arrival alerts; leaderboards, social or
loss-framed streaks; periodic sync or iOS web push; mock theory tests; unsourced safety numbers; a reskin without a
tested migration; seasonal mini-games.

### Not reached
Reddit, Quora, CollegeConfidential, TikTok, Pinterest; Google Trends; US Play reviews; web.archive.org; the official
VDOE site, MI log PDF, NV DLD-130 PDF and MA RMV log (403); the FTC GM order page; any real RoadReady PDF.
Unanswered: Q3 (RoadReady layout unseen), Q4 (no parent forum voice in volume), Q5 (no teacher statement of need),
Q6 (no maker post-mortem).

### Next
`/backlog` works B40 onward. Nick's calls first: Virginia from the school mirror or the official copy (B38); a real
RoadReady PDF (B39); a contact address for B46; whether a landing page and state pages may ship (R18, R26); the
"stopped for X min, take it off?" prompt (R25). The ten open questions are in docs/research.md.
