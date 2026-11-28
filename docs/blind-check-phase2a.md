# Blind check, Phase 2a (Nov 28, 2026)

Second model: Claude Sonnet, run as a separate agent. It was given only a packet built from the page data (`.scratch/blind/`, not committed): the seven new decks' lessons, questions (options A–D, no keys, no explanations) and cards, and the two sims' briefings, data and rules, with no scores or reference results. It was told not to open any other file in the repo and not to browse. Claim tags: Measured, Read.

## Keys (Measured)
- **First pass:** 88 of 88 answers agree with the keys (qf1 15, sm1 12, ss1 12, tq1 15, ic1 12, dv1 12, ld1 10). Compared with a script against the built page's keys.
- **Re-check:** a fresh Sonnet run re-answered the 11 questions changed after the first pass (QF1-09, QF1-13, SM1-02, SM1-03, SM1-05, SM1-08, SM1-10, SS1-12, TQ1-08, IC1-04, DV1-09). 11 of 11 agree; on IC1-04 it first listed B, then settled on D, the key, in its own notes.

## Sims (Measured, its own Python from the stated rules)
- **RTN-2:**
  - 2,401 hiring plans, of which 1,526 meet the target.
  - The cheapest plan that meets it is unique: 4·1·0·0, $5,700,000 for $2,350,000, score 100.
  - Everyone in Q1: 5·0·0·0, score 98.96. The naive plan: 3·0·0·0, $5,190,000, score 46.34. No hires: $4,200,000, score 37.5.
  - Quarter by quarter, every capacity figure equals the engine.
- **RTN-3:**
  - 144 of 324 plans within budget.
  - Best within budget: 50/50, 1.5×, nothing below half, no cap, 12-month clawback; 24.15%, 2.700.
  - Plain plan 24.57%, 1.607, score 49.85. Capped plan 24.97%, 1.656, score 49.05, with Kit and Lou at the cap. Rich plan 29.72%, 2.804, score 41.22.
  - Ada under the plain plan earns $148,000. Dev earns 60% of target incentive in the best plan against 80% at full rate.
  - Clawback recovered: $35,000 with a 12-month window, $12,500 with 90 days.
  - All equal to the engine.

## Flags and what was done
**Fixed (20):**
- **SM1-02:** two distractors were defensible; replaced with MEDDPICC elements.
- **SM1-05:** stem reworded to a plain need-payoff question.
- **sm1-1 and SM1-03:** the lesson overstated solution selling as research. It now says SPIN and Challenger came from research and solution selling from practitioner work; SM1-03 asks about SPIN and Challenger only.
- **SM1-10:** "compared to medicine" gave the answer away; stem and distractors rewritten.
- **SM1-08:** weak distractors rewritten (and one lengthened after the re-check).
- **sm1-3:** the five rep-profile shares sum to 101; the lesson now says they are rounded.
- **QF1-09:** stem now asks which element MEDDICC adds.
- **QF1-13:** distractor B softened; distractor A lengthened after the re-check.
- **qf1-3:** "the same ideas" changed to "similar ideas".
- **qf1-6:** removed "for this reason", which went beyond the source, and fixed the article.
- **ss1-2:** cost to serve now stated as the sales cost only, noting the wider finance use.
- **SS1-12:** stem asks for the most likely pattern.
- **tq1-2:** "a quarter before" changed to "months before", to match the ramp.
- **TQ1-08:** stem asks for the most likely reason, matching the lesson's "presumably".
- **tq1-4 and TQ1-11:** separated raising quotas to fit a capacity gap from over-assignment in tq1-6.
- **tq1-6:** the 48% sentence no longer claims a plan without buffer must miss; article fixed.
- **ic1-2:** the cap example now states it uses the 2× accelerator.
- **IC1-04:** article fixed.
- **IC1C-02:** the card no longer suggests division.
- **dv1-4, DV1-09 and DV1C-08:** "a month cut from ramp is a month of quota-level output" was overstated; reworded.
- **dv1-5:** "costs the territory a year" changed to "months of coverage".

**Kept (3), each supported by a page opened Nov 28:**
- **SS1C-02:** field sales have longer cycles. Salesforce's inside/outside page says outside sales has longer cycles (Read).
- **dv1-5:** experience at hire rose as ramp costs rose. The Bridge Group page says companies increasingly want experienced account executives as ramp costs rise (Read).
- **ld1-2:** Salesforce's page is inconsistent about the Chief Revenue Officer and finance. The fetched page showed the conflicting passage (Read).

**Left as is from the re-check (minor):**
- SM1-02 identifiable by category;
- TQ1-08 easy by elimination;
- SS1-12 wording.

## After the fixes (Measured)
- `node build.js` passes: answer-key rules hold in every deck (key longest at most 3 per deck); 31,000+ values JS = Python.
- `node test.js`: 801 passed, 0 failed.
