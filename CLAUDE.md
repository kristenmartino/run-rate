# Run Rate

Revenue study app: sales leadership (including Chief Sales Officer), revenue operations (RevOps), customer success (including Chief Customer Officer), marketing (including Chief Marketing Officer) and Chief Revenue Officer (CRO). Plan of record: `claude/revenue-cro-app-plan.md` in the claude.ai Project "Interview, Cert Exam, and Career Prep Apps". Status and handoffs: `claude/run-rate-status.md`. Shared rules: `claude/study-apps-index.md`. Shared module owners: `claude/c-suite-series-plan.md`.

## Rules
- Engines come from study-kit, pinned in `vendor/study-kit/VERSION` (v0.2.3, 0fd3156). Never edit `vendor/study-kit/` by hand: engine fixes go to study-kit, get a new tag, and are copied in. Kit changes this app needs are listed in the status doc for Kristen's approval.
- Routes use the dash form only (`#lane-sales`, `#stage-rt-1-1`, `#run-rtn-1`).
- Never rename or drop a published id. `build.js` refuses to build if an id in `published-ids.json` is missing. After a publish, run `node build.js --record`. Section ids are claimed only when a phase's outline is approved; until then a lane lists its topics as Planned, with no ids.
- Lane names and all text use full titles. No bare colliding acronyms (CDO, CRO, CPO, CCO): write "Chief Revenue Officer (CRO)", never "CRO" alone. The build checks lane names, blurbs and planned topics.
- Role-plays: rules `guarded`, `noCoaching`, `noUnpromptedOffer` and scoring `outcomeAgreesWithScore`, `verifiedQuotes` are on. Learner label 'revenue leader'.
- Id prefixes: Craft packets RT-n, runs RTN-n, role-plays RTL-n, drills RTD-n (Phase 2b, approved Nov 28). Routes `#drills-<lane>` and `#drill-rtd-n`. RR- is taken by Dry Run's requirements role-plays.
- Level tags Director / VP / C-level on every item in a leveled lane; the filter is the saved preference `levels`.
- Saving: study-kit's `save.createStore`; confirmations use the in-page dialog (`host.confirm`), never `window.confirm`.
- New content: helper drafts; sources opened before writing, every claim tagged Read, Relayed or Inferred; blind check by a second model (record and fixes in `docs/`); all arithmetic in `math/`, JS checked against an independently written Python twin, text gets numbers only through placeholders; Draft label until Kristen reviews. Practice-exam questions are never copied. Never copy Winning by Design's diagrams.
- Answer keys: the key is at most 1.3 × the longest distractor, strictly longest in at most 30% of a deck, and each letter is keyed 20–30% of the time.
- Boundaries (link, never copy; check each address exists in the other repo): metric formulas (win rate, CAC payback, LTV:CAC, NRR, GRR, pipeline coverage) live in Dry Run (Decision 22); pricing, gtm, revrec, contract and o2c and the negotiation cases live in Going Concern; operating cadence and S&OP live in Throughput (decks coo1 and coo3), and Run Rate covers the revenue side of the cadence; board communication is Blast Radius's module; procurement negotiation is Critical Path's.
- One branch per phase; open the pull request with `gh api` (`gh pr create` is refused); never push to main or force-push; publish from the branch; merge only on Kristen's word.

## Content (Phase 1, Draft)
- Decks: `content/fc1.js` (Sales forecasting, Sales leadership lane) and `content/rc1.js` (Revenue operating cadence, Chief Revenue Officer lane). Sources in `content/sources.js`; links into other apps in `content/outside.js` (each address checked in that repo).
- The forecast call RTN-1 (`#run-rtn-1`): data `data/forecast.json`, engine `math/forecast.js`, independent twin `math/forecast.py`, text `content/forecast.js`. `math/check.js` compares 400 random plans and every reference plan on every build; `build.js` asserts each debrief claim.
- Deck numbers: `math/numbers.js` with twin `math/numbers.py`.
- Blind check record: `docs/blind-check-phase1.md`.

## Content (Phase 2a, Draft): the Sales leadership lane complete
- Decks (outline `claude/run-rate-phase2-proposal.md`, approved Nov 28): `content/qf1.js` stages, exit criteria and qualification; `sm1.js` sales methodology; `ss1.js` sales strategy; `tq1.js` territory, quota and capacity; `ic1.js` compensation plans; `dv1.js` deal reviews, enablement and hiring; `ld1.js` the Chief Sales Officer.
- The capacity plan RTN-2 (`#run-rtn-2`): data `data/capacity.json`, engine `math/capacity.js`, twin `math/capacity.py` (walks reps by tenure; the engine sums hires by quarter). All 2,401 hiring plans are compared on every build. Score: misses below 50 by shortfall; plans that meet the target 50 + 50 × cheapest cost ÷ cost.
- The comp plan RTN-3 (`#run-rtn-3`): data `data/comp.json`, engine `math/comp.js`, twin `math/comp.py` (builds each plan as a rate schedule). All 324 plans are compared on every build. Score: within the 24.5% budget, 50 + 50 × pay for performance ÷ the best within budget; over budget, 50 × budget ÷ cost of sales. Behavior flags are shown and not scored.
- Saved documents: `cp` and `cm` (draft, last, best), beside `prefs`, `decks` and `fc`.
- Blind check record: `docs/blind-check-phase2a.md`.

## Content (Phase 2b, Draft): the RevOps lane
- Decks (same approved outline): `content/lf1.js` lifecycle and funnel stages; `lr1.js` lead routing and SLAs; `dm1.js` CRM data model and hygiene; `mt1.js` attribution for the revenue org; `ts1.js` the revenue tech stack; `ap1.js` annual planning and the forecast process; `dd1.js` deal desk and quote-to-cash.
- The attribution puzzle RTN-4 (`#run-rtn-4`): data `data/attribution.json` (20 closed-won deals and their touch paths), engine `math/attribution.js`, twin `math/attribution.py` (role weights as exact fractions). Predict the top channel under first touch, last touch, linear, U-shaped, W-shaped and time decay (10 points each), then pick a model for five questions (8 each). HubSpot's percentages; "the rest" means every touch without a role (this sim's rule). The build asserts six different winners, each at least 5 points of revenue ahead.
- Drills RTD-1..8 (`#drills-revops`, `#drill-rtd-1`): data table, written answer, model answer and a four-line self-score (0/1/2 a line). Numbers from `math/numbers.js` groups d1..d8. Behavioral questions link Dry Run B-124, B-125, B-127, B-128.
- Saved documents: `at` (draft, last, best) and `dr` (per drill: answer, model shown, marks).
- Going Concern's `#deck-contract` covers contractor work, not sales contracts, so the deal desk deck links `#deck-o2c`, `#deck-pricing` and `#deck-revrec` only.
- Blind check record: `docs/blind-check-phase2b.md`.

## Content (Phase 3a, Draft): the Customer success lane
- Decks (outline `claude/run-rate-phase3-proposal.md`, approved Nov 28): `content/ob1.js` onboarding and time to value; `hs1.js` health scores; `rn1.js` renewals and expansion; `ch1.js` churn analysis; `qb1.js` QBRs and executive engagement; `cv1.js` CS coverage models and team design; `cc1.js` the Chief Customer Officer. Numbers from `math/numbers.js` group `cs`.
- The retention sim RTN-5 (`#run-rtn-5`): data `data/retention.json`, engine `math/retention.js`, twin `math/retention.py` (closed-form base, cohort products). Choose CSMs per segment and the onboarding program; all 616 plans are compared quarter by quarter on every build. Score: 100 × (value − value of doing nothing) ÷ (best value − that), value = ARR after quarter 8 − cost. The best plan (ent 2, mid 3, smb 0, program on) is unique.
- Saved document: `rt` (draft, last, best).
- Blind check record: `docs/blind-check-phase3a.md`.

## Content (Phase 3b, Draft): the Marketing lane
- Decks (same approved outline): the eight AMA PCM Marketing Management domains, with questions per deck from AMA's weights over 150 (largest remainder):
  - `content/ms1.js` marketing strategy (15 questions);
  - `ge1.js` global, ethical and sustainable marketing (16);
  - `mi1.js` managing information for marketing insights (23);
  - `bm1.js` buyers and markets (26);
  - `of1.js` the offering (32);
  - `pr1.js` pricing (10);
  - `dl1.js` delivering the value offering (12);
  - `cn1.js` communicating the value offering (16);
  - `xm1.js` the Chief Marketing Officer (10, not on the exam).
- Sources: AMA does not publish its Body of Knowledge subtopics, so lessons come from OpenStax *Principles of Marketing* (Kristen's choice, Nov 28). Each deck carries its own `sources` (keys prefixed with the deck id); the build merges them and refuses a duplicate key.
- Numbers: `math/numbers.js` group `mk`.
- `DECKCHECK=<id,...> node build.js` checks draft decks before they are placed in a lane, and writes nothing.
- The timed mock (`#mock-marketing`): adapted from Throughput's mock. All 150 exam-deck questions, in a new order each run, in three hours.
  - The result marks AMA's 70% line from the certification page and notes the catalog page's 80%.
  - Section rows carry `weight`; the build checks the draw against the weights.
  - Saved in `mock` (run, last).
- Additions (Kristen, Nov 29): gray markets and dumping, ethics in pricing, channel levels, reverse logistics, salesperson types, CPM and owned/paid/earned media. These are lesson paragraphs, cards and 16 practice questions with `mock: false`; the mock draws only mock-eligible questions, so its 150 still follow the weights.
- Blind check record: `docs/blind-check-phase3b.md` (with an addendum for the additions).

## Content (Phase 3c, Draft): the held-out mock pool
- `content/pool/<deck>.js`: 150 original questions, mock only, in the same counts per domain as the decks. They never appear in lessons, practice or cards.
- Item format: `[lesson, level, stem, right, [three wrong], why, [three why-nots]]`. The build places the right answer from a fixed cycle, started at a different point in each deck. Ids are `RTM-<DECK>-NN`.
- `POOLCHECK=<id,...> node build.js` checks drafts. The build refuses a stem that repeats a deck stem.
- Numbers: `math/numbers.js` group `mp`.
- The mock defaults to the held-out pool; deck questions stay a choice.
- Blind check record: `docs/blind-check-phase3c.md`.

## Content (Phase 4a, Draft): the Chief Revenue Officer lane decks
- Decks (outline `claude/run-rate-phase4-proposal.md`, approved Nov 29): `content/ar1.js` building the annual revenue plan; `gm1.js` choosing a go-to-market motion; `al1.js` aligning sales, marketing and customer success; `ue1.js` unit economics for the revenue leader; `og1.js` org design and span of control. Sections `chief-revenue-officer-plan`, `-gtm`, `-alignment`, `-unit-economics`, `-org`.
- ue1 teaches reading and acting on the metrics; every formula stays in Dry Run (FN-06..08, SM-08, SM-10..12; decision 4A).
- Numbers: `math/numbers.js` group `cr`.
- Blind check record: `docs/blind-check-phase4a.md`.

## Content (Phase 4b, Draft): Craft packets and role-plays
- Craft packets RT-1..3 (`craft-stages.js`, `craft-src/rt-*.md`; section `chief-revenue-officer-cases`): about to miss the quarter, next year's revenue plan from a board target, comp redesign after a reorg. Numbers from `math/numbers.js` group `rt`.
- Role-plays RTL-1..4 (`sims-roleplay.js`; section `chief-revenue-officer-role-plays`): the CEO challenges the forecast, a rep defends a slipping deal, an at-risk renewal with the economic buyer, marketing and sales dispute lead quality. Numbers group `rl`.
- Both on study-kit's engines, validated by `loadCraft` and `validateSims`, as in Throughput. Halyard Analytics throughout.
- Blind check record: `docs/blind-check-phase4b.md`.

## Build and test
```sh
node build.js        # build/index.html (runs the JS/Python cross-check, under a second)
node test.js         # Playwright: every screen at 360/390/414 px in light and dark, decks, keyed answers, all five sims' runs against their engines, the timed mock, drills, level filter, confirm dialog, idle-write check
```
