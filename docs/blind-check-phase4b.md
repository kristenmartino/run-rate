# Blind check, Phase 4b (Craft packets RT-1..3 and role-plays RTL-1..4), Nov 29, 2026

Checkers: two Claude Sonnet agents.
- Packets: opened only the three filled packets up to the Key (`.scratch/blind4b/rt-*.md`, built from `build/craft/`, with the "Planted:" lines removed), never the key, model answer, grading notes or source.
- Role-plays: opened only `.scratch/blind4b/roleplays.md` (each role-play's brief, persona, hidden facts, walkaway, opening, good outcome, rubric and lesson ids, from the bank in `build/index.html`).

## Packets: numbers reproduced (Measured: checker's worked files against the key)
- RT-1: gap $1,080,000; stage-weighted open pipeline $827,600; expected landing $1,247,600 (83%); the slide's $1,412,600 overstated by the $165,000 of closed-lost deals; coverage 1.9x on the full number against 2.6x on the gap. All equal the key; all planted errors found.
- RT-2: gross new $12.6M, expansion $5.04M, new logo $7.56M; capacity $6,840,000; gap $720,000; three more quarter-1 hires. Both planted errors (net new split; hires at full output) found.
- RT-3: new plans 25.3% (checker 25.25%) against 26.0%, $88,800 of room; draft 26.4%, $46,200 over, from the account manager renewal commission. Planted error found.

## Packet flags and what changed
1. RT-1: whether Sable and Quill sit in the stage table, and their category. Now stated: dated next quarter, outside the table, Commit and Best case.
2. RT-1: Arbor's $180,000 now says "before any discount".
3. RT-1: Best case now says "on top of Commit".
4. RT-1: "gap" now means closed won to the number, and the task states the range method (low closed plus Commit, high plus Best case, most likely by stage rates). The key and checklist also accept a range that marks down the flagged deals when the method is stated.
5. RT-2: expansion now held at its 40% share, owned by account managers and customer success, outside the capacity model.
6. RT-2: a ramped rep's output is defined as quota × attainment, and ramp applies to it; hires start on day one of their quarter.
7. RT-2: finance's line corrected to "net new ARR × 60% new-logo share".
8. RT-3: the draft's incentive rates are now in the packet.
9. RT-3: the CFO's 26.0% covers all base and incentive the sales plans pay; customer success pay sits in its own budget.
10. RT-3: expected attainment labelled as sales operations' estimate for the new quotas.
11. RT-3: a non-recoverable $15,000 draw for ten hunters ($150,000) exceeded the $88,800 of room. The draw is now recoverable against the first two quarters' commission (one quarter at the lowest expected attainment pays $15,000), and the checklist and model answer say why.
Open for Kristen's review: the checker thinks a 30% incentive share is low for account managers. ic1 relays Salesforce's 70/30 for more complex sales roles (Read); applying it to account managers is the packet's choice (Inferred). Not changed.

## Role-plays
- Arithmetic: every number agreed across brief, hidden facts, walkaway and good outcome.
- Flags fixed:
  1. RTL-1 gave the learner no deal list. The brief now carries pipeline notes (Aldine, Kestrel, Corvane, one fact each); the gap's cause is stated (two deals slipped); Best case is additional to Commit; the walkaway states the gap at both ends; the persona states when she accepts a range; the top end holds only if Corvane is confirmed.
  2. RTL-2: the walkaway moves Fenwick to next quarter's pipeline, since the security review cannot finish in the 5 weeks left; the persona says when Marcus concedes; the sponsor call is tied to the CFO meeting; the competitor pilot has an outcome.
  3. RTL-3: the opening's "barely half" contradicted 60% in use (fixed); a two-year term is now an allowed offer; the walkaway brings the new VP to a relaunch session within 60 days with a 170-active-seat target matching the 170 seats; rubric 3 reworded.
  4. RTL-4: a source table (demo, webinar, content, events) that sums to 600 MQLs, 120 never contacted and 48 opportunities, with the totals asserted in JS and Python; a follow-up SLA added to the offers; a webinar review unlocked by the by-source data; the MQL-volume bonus moves to the shared target at the next planning cycle; win rate checked at the 30-day review.

Bare colliding acronyms: none. "Not X but Y", "X rather than Y", "instead of": none.

After the fixes: `math/check.js` ok (40,366 values); build cross-check 40,895 values JS = Python; Playwright 2,739 of 2,739 (Measured).
