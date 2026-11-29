# Blind check, Phase 4a (Chief Revenue Officer lane decks), Nov 29, 2026

Checkers: two Claude Sonnet agents, each of which opened only its packet (`.scratch/blind4a/a.md` for ar1 and ue1, `b.md` for gm1, al1 and og1; built from the bank in `build/index.html`), never the answer key or the source files. Neither opened a cited source.

## Questions
- 54 of 54 answered; every answer equals the key (Measured: `diff` of each checker's answers against the key is empty).
- No question had two defensible answers. Questions whose keys rested on inference the lesson did not state are listed under the flags below and fixed.

## Arithmetic
- The ar1/ue1 checker recomputed every number by hand (bookings split, renewal rate, capacity, stretch hires, phasing, paybacks, magic numbers, burn multiple, Rule of 40). All correct.
- The b packet has no computed numbers; its benchmarks agree across lessons, questions and cards.

## Flags and what changed
ar1 and ue1:
1. ue1-3 called the 21.0-month blended payback "a passing mid-market figure"; Bessemer's mid-market target is under 18. Fixed: it misses that target by 3.0 months (placeholder `cr.blgap`) and would pass an enterprise one. UE1-05's why-not for D updated.
2. ue1-3 gave no gross margin for the segment paybacks. Fixed: "both at 80% gross margin".
3. ue1-4 and UE1-07 compared incremental sales and marketing spend per net new ARR (2.67x) with the company's burn multiple, two different ratios. Fixed: the increment is now read on the magic number's measure, 0.38x of new ARR per dollar (`cr.mmn`), against Scale's 0.7x baseline.
4. ar1-2 applied Kellogg's 80%-of-notional-capacity test next to a capacity figure that is already net of ramp and attrition. Fixed: the lesson now says the two are different numbers and to run the test on notional capacity.
5. Claims to verify against sources. Checked by me (Read, Nov 29): Kellogg made plan in about 90% of 24 quarters, and advises arguing for a different EBITDA or cash flow goal (kellblog.com, Make a Plan That You Can Beat); McKinsey's Rule of 40 figures, more than 200 companies from 2011 to 2021, above the rule 16% of the time, top quartile at nearly three times the multiples (McKinsey, SaaS and the Rule of 40, via search results of the page). Not rechecked: Tunguz's 2014 seasonality figure and Kellogg's 2021 and 2023 cushion figures; the drafting agent read them.
6. UE1-02 used Tunguz's below-1 rule, taught only in ue1-4. Fixed: ue1-1 now states it and points to ue1-4.

gm1, al1 and og1:
1. GM1-03's mechanism (the partner holds the relationship) was not in gm1-1. Added as an Inferred sentence; the why no longer says "less accurate".
2. GM1-05's step (offer one agreement) was not taught. Added to gm1-2, tagged Inferred.
3. GM1C-09 named a signal ("enterprise buyers asking") that gm1-2 does not give. Card now lists the lesson's signals.
4. GM1C-07 dropped the $5,000 qualifier and stated the edge more strongly than the lesson. Card now matches the lesson.
5. og1-2 credited four factors to "both sources". Checked both pages (Read, Nov 29): Alexander Group lists all four; SBI covers complexity and tenure and does not address quota-carrying managers. Attribution split.
6. og1-1 "leaves execution to those heads and works on strategy": checked, McKinsey says the role delegates tactical execution to department heads and focuses on strategy (Read). Kept.
7. gm1-2 McKinsey figures: checked (Read): 65% of buyers "strongly prefer" both experiences; 59% of enterprise infrastructure buyers prioritized a free trial, 10% a pilot; growth teams of about seven to nine; at least a year to build the motion. Kept.
8. gm1-3 "without a study behind them" claimed an absence. Now "neither source cites a study".
9. GM1-12 asked what a pipeline review should add, which no lesson says. Stem now asks for the measures from McKinsey's growth teams and the weight on expansion, which gm1-5 teaches.
10. al1 HubSpot citations now carry the year (2025).
11. gm1-3 sentence missing its article and verb fixed.
Kept with no change: OG1-02's "usually" (about 65%); al1's Inferred checking order (already tagged); the Winning by Design citation carries no year because the page shows only a modified date.

Bare colliding acronyms: none. "Not X but Y", "X rather than Y", "instead of": none.

After the fixes: deck check clean on all five; key-length limits met (longest key ar1 2/12, gm1 2/12, ue1 1/10, al1 0/10, og1 0/10); build cross-check 40,647 values JS = Python; Playwright 2,679 of 2,679 (Measured).
