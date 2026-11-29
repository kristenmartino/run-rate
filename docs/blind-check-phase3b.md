# Blind check, Phase 3b (Marketing lane), Nov 29, 2026

Two Claude Sonnet agents checked the decks separately. Each opened only its packet: `.scratch/blind3b/decks-a.md` held ms1, ge1, mi1, pr1 and xm1, and `decks-b.md` held bm1, of1, dl1 and cn1. Both packets were built from the bank in `build/index.html`. They could open the cited source pages and never saw the answer key.

## Questions
- 160 of 160 answered; every answer equals the key (Measured: both diffs against `answers.txt` are empty).
- Six were marked ambiguous, and each checker still chose the key:

  | Question | Ambiguity | Fix |
  |---|---|---|
  | MS1-12 | Reused the book's example; concentric arguable | Stem rewritten with a new example (water filters) |
  | GE1-03 | Mild | Kept |
  | BM1-25 | Rested on reasoning no lesson sentence stated | bm1-6 now has the sentence (Inferred); stem says "the lesson" |
  | OF1-12 | Line extension arguable | Stem moved to a new category (snack bars) |
  | OF1-14 | Loyalty groups named but not defined | of1-3 defines all four (Read, OpenStax 9.6, as the checker confirmed); stem reworded |
  | CN1-07 | "For its partners" settles it | Kept |

  OF1-15 was also noted as loosely supported. It was kept, because the packaging roles are named in the lesson.

## Numbers
The checkers recomputed every computed figure; all are correct:
- response rate, stratified sample and margin of error;
- cost-plus and markup;
- break-even;
- skimming against penetration;
- elasticity;
- click-through rate, cost per click, cost per acquisition and percent-of-sales budget.

## Content flags and what changed
1. **ge1-1 and GE1C-01, "least to most involved".** The order contradicted the licensing note. The lesson now names only the two endpoints, and the card marks exporting as least involved and direct investment as most involved.
2. **mi1-2, "most failed studies…".** Softened to "a vague first step weakens every step after it".
3. **mi1-3, "only a causal design…".** Now "a causal design, such as a randomized test, gives the cleanest support".
4. **MI1-15 option formats.** The key was the only option without a decimal. All four now print one decimal.
5. **MI1-12 option D.** It described a legitimate reading of the data. Replaced with a plainly false statement.
6. **pr1-2 break-even tag.** Kept. The drafting helper reports OpenStax 12.4 carries the break-even example, and 12.4 is the lesson's cited page.
7. **ms1-1, V = B/P.** Confirmed on OpenStax 1.1, with the four value types (Read, Nov 29).
8. **xm1-4 tenure figures.** Now says the samples and years differ, so the figures are not a trend line.
9. **dl1-1 tag cited 17.3 without listing it.** 17.3 added to the lesson's sources.
10. **dl1-2 channel conflict.** Checked on OpenStax 17.4: conflict comes from a competitive mindset, and driving down costs at the customer's expense is the book's example. Reworded to match.
11. **cn1-2 "top down" as a method.** Checked on OpenStax 13.4: it lists five methods with top down as its own, and calls objective and task perhaps the best but least used. Kept.
12. **cn1-1, 7 to 10 exposures.** Checked on OpenStax 13.2, which says this is what is typically believed. Reworded to "commonly believed".
13. **Bare colliding acronyms.** None in deck text. The page tests found one in an xm1 source title; it is fixed, and the build now checks deck source titles.

## Style pass
One "not lower" contrast in a why-not was rewritten. No "rather than", "instead of" or "not X but Y" remain in the new decks (Measured, grep).

## After the fixes
The build passes, with 40,396 values cross-checked. Playwright passes 2,371 of 2,371 (Measured).

## Addendum, Nov 29: Kristen's additions
Kristen asked for five topics the OpenStax sections had not covered (13:08 ET). They were added as lesson paragraphs, cards and 16 practice questions marked `mock: false`, so the mock's 150 stay on AMA's weights:

| Topic | Lesson | Practice questions | Cards |
|---|---|---|---|
| Gray markets and dumping | ge1-1 | 4 | 2 |
| Ethics and law in pricing | pr1-4 | 3 | 1 |
| Channel levels | dl1-1 | 2 | 1 |
| Reverse logistics | dl1-3 | 2 | 1 |
| Salesperson types | cn1-4 | 2 | 1 |
| CPM and owned, paid and earned media | cn1-5 | 3 | 2 |

Sources opened:
- the WTO's anti-dumping pages;
- the International Trademark Association's (INTA) parallel imports fact sheet;
- OpenStax 12.6 and 15.2;
- the FTC's price-fixing and Robinson-Patman guides;
- Google Ads Help on CPM;
- Wikipedia (Distribution, Reverse logistics, Cost per impression, Earned media);
- Lumen open-textbook pages.

Wikipedia pages are tagged Read where they were opened. Where Wikipedia relays another author, the claim is tagged Relayed.

## Blind check of the additions
One Sonnet agent checked them, opening only `.scratch/blind3b-add/add.md`.
- 16 of 16 answers equal the key (Measured).
- The legal claims were checked against the WTO, FTC, INTA and OpenStax 12.6 pages; none is wrong.
- CPM recomputed: $9,000 ÷ 1,200,000 × 1,000 = $7.50.

Flags and what changed:
1. **Channel levels.** The source relays Kotler, Keller and Burton, so the tag is now Relayed, with all three names.
2. **cn1-5 cited OpenStax 14.4** without listing it. The source was added.
3. **ge1-1 exhaustion.** Reworded so rights end once goods are first sold inside the country or region.
4. **Predatory pricing.** "Often below cost" and "raised again" are not on OpenStax 12.6. The lesson and card now say prices so low rivals cannot compete, aiming at monopoly.
5. **Reverse logistics.** "Roughly twice" is now "two to two and a half times", matching the source's 8–10% against about 20%.
6. **Kept:**
   - the "Computed" tier, which the build has always accepted for arithmetic;
   - the optional FTC scope detail on leases and two purchasers.

After the fixes: Playwright passes 2,381 of 2,381 (Measured).
