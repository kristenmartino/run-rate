# Blind check, Phase 3c (held-out mock pool), Nov 29, 2026

Two Claude Sonnet agents checked the 150 held-out questions separately, each with the lesson texts the questions test:
- `.scratch/blind3c/pool-a.md` held 64 questions: ms1, ge1, mi1, pr1;
- `pool-b.md` held 86 questions: bm1, of1, dl1, cn1.

Both packets were built from the bank in `build/index.html`. The checkers never saw the answer key.

## Questions
- 150 of 150 answered; every answer equals the key (Measured: both diffs against `answers.txt` are empty).
- Three were marked ambiguous, all in pool A, and the checker chose the key each time:
  - **RTM-MS1-12** (concentric or conglomerate): the stem now has the new grinder built on the same motor and parts.
  - **RTM-MS1-13** (action programs or budget): "a cost" was removed from the stem, so the budget no longer looks partly right.
  - **RTM-GE1-06** (infrastructure under economic or technological): kept. The lesson puts infrastructure under economic.

## Numbers
Every computed number was recomputed by the checkers and is correct:
- invitations needed;
- the 95% range and halving the margin;
- markup on selling price;
- break-even in sales dollars;
- skimming against penetration;
- the inelastic price rise.

## Flags and what changed
1. **The same key-letter sequence in every deck.** The right answer was placed from one fixed cycle starting at the same point in every deck. Letter shares were balanced, but the sequence repeated. The build now starts the cycle at a different point in each deck. The mock also shuffles within each domain, so a learner never sees the order.
2. **BM1 selective distortion.** The lesson named it without a definition. bm1-2 now defines selective attention, distortion and retention, checked on OpenStax 3.2 (Read, Nov 29).
3. **RTM-DL1-10 and -12 (warehouse club, direct selling).** dl1-4 now defines both. The drafting helper checked them on OpenStax 18.2.
4. **CN1 unaided recall.** cn1-3 now says aided recall gives cues and unaided recall gives no hints, checked on OpenStax 14.2 (Read, Nov 29).
5. **Kept with no change:**
   - DL1-03 credit terms: the lesson puts financing under facilitating.
   - BM1-16's parenthetical: it matches the lesson's term.
6. **No duplicates and no bare colliding acronyms.** No held-out stem repeats a deck stem; the build checks this.

## After the fixes
The build passes, with 40,465 values cross-checked. Playwright passes 2,380 of 2,380 (Measured).
