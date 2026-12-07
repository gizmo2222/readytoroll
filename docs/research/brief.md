# Research brief - ReadyToRoll, refresh of 2026-12-07

Every worker reads this first. Previous report: `docs/research/previous-report.md` (2026-11-08, phase 8,
six agents, 180 sources, no forum voice because Reddit blocked reads). Do not repeat its landscape tables;
deepen them: counted user voice, leavers, makers, the dead, rule changes.

## The product
A free, no-ads, no-account PWA (one HTML file, works offline) for US teens (16-17) logging supervised
driving hours toward a licence; the parent or supervisor is the second user. Live at metacrystal.com.
No app-store listing; installed from the browser. A PWA cannot run GPS with the screen off.

## Already built (do not "discover" these)
GPS route, speed and elevation, replay, share card (no route drawn); weather per drive and inclement hours;
sun-based day/night split per minute (Ohio's 30-min offset); all 50 states + DC requirements, MI checkpoints,
TX observation/instruction categories; quick add, manual entry, forgotten-start backfill, GPS gaps; tags
(road type, pro lesson); supervisor list with licence numbers; state-form prints for OH, CA, TX, MN, IN, FL,
generic record elsewhere; completion certificate; hours logged before the app ("starting hours");
milestones, confetti, daily and weekly streak with a freeze, pace and projected finish against a test date;
26-skill checklist with tips, 8-step lesson plan; post-drive reflection; parent-teen driving agreement;
opt-in on-device smoothness coaching (hard brakes/starts, never sent); late-night count and curfew warning;
`.ics` reminders and in-app nudge; backup-health line; JSON/CSV export and import; E2E-encrypted sync
between devices; read-only parent link (totals only, no routes or places) where the parent can approve each
drive; several teen profiles on one phone; six themes, WCAG AA, 44px targets.

## Planned or blocked
- Virginia form print: blocked, the VDOE guide answers 403 to automated fetches.
- RoadReady import: blocked, no public description of RoadReady's export format (columns, CSV, PDF).

## Questions Nick most needs answered
1. Q1 What do users of the direct and government log apps praise and complain about, counted by theme?
   Which complaints would ReadyToRoll still lose on today?
2. Q2 Why do families leave a log app, and what do they make for themselves instead (spreadsheets,
   printable logs, Notes, Google Forms)? What do those homemade tools have that apps lack?
3. Q3 What changed in 2025-2026 in US state supervised-hour rules, accepted log formats, e-signatures or
   digital log acceptance? Anything public on RoadReady's export format or Virginia's 45-hour log?
4. Q4 What do supervising parents want (guidance, what to practise, stress, proof for the DMV), and what
   does the research (CHOP, IIHS, NHTSA, AAA) say makes supervised practice effective?
5. Q5 How do families find a log app (DMV pages, driving schools, school driver's ed, Reddit, search)?
   What would make a driving school or DMV point families at one?
6. Q6 Which teen log apps died or went stale, and why? What did the makers say they got wrong?

## Comparables
- Direct: RoadReady (Safe Roads Alliance) and RoadReady Ohio; LaneUp; GoTime; Clocked; PermitLog;
  DMV Driving Hours Log; Zutobi's parent driving system; Aceable/DriversEd parent-taught logs.
- Adjacent: Australian government logbooks (NSW Roundtrip and other approved apps, VIC myLearners,
  QLD Logbook app, SA/WA/TAS); learner apps in Canada, NZ and the UK; Life360 driving and insurer teen
  programmes (State Farm Steer Clear, Drivewise); Strava (streaks, privacy zones).
- Classics: paper logs (state forms, AAA log, AAA/CDC parent-teen agreements), NSC DriveitHOME.
- Dead: Verizon Hum (closed 2025-12-31), apps that left the stores or stopped updating (find them).

## Choices for this run (chained session, nothing asked)
About 24 workers: 14 in round one (Sonnet), up to 6 gap workers in round two (Sonnet), 3 checkers (Opus),
1 writer (Opus). No paid scrapers. Notes go in `docs/research/<angle>.md`, format in the skill's
`references/researcher.md`.
