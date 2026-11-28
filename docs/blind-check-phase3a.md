# Blind check, Phase 3a (Customer success lane), Nov 28, 2026

Checker: Claude Sonnet, as a separate agent that opened only the packet (`.scratch/blind3a/decks.md`, `sim.md`, then `debrief.md` after writing its numbers; built from the bank in `build/index.html`), never the answer key or the source files.

## Questions
- 80 of 80 answered; every answer equals the key (Measured: diff of the checker's answers against `answers.txt` is empty).
- Two marked ambiguous:
  - RN1-12 (contraction or churn): the lesson only pointed to Dry Run. Fixed: rn1-5 now states the rule (Relayed, Dry Run LC-03 and LC-04).
  - CH1-10 (first question about "churn is 5%"): the checker chose the key, D (period), and called B (gross or net) reasonable. Kept: the why-not for B says it is worth asking, but the period changes the number most.

## Retention sim (RTN-5)
- The checker wrote its own Python from the briefing. Every number equals the engine (Measured):
  - best plan ent 2, mid 3, smb 0 with the program, ending ARR $22,024,054, cost $2,000,000;
  - none $17,109,573 (score 0.0); every segment at the maximum −22.9; full coverage 32.0; enterprise only 69.9;
  - year-1 GRR and NRR 88.4% and 97.8% (best), 81.8% and 85.0% (none).
- It also recomputed the debrief's other figures (the 4th mid-market CSM, one small-business CSM, the plan without the program at 92.0) and found no contradiction.
- Briefing ambiguity: whether new ARR also expands and whether its extra churn adds to the segment's. Its reading matched the engine. Fixed anyway: the briefing now states the quarter order and both rules.

## Content flags (7) and what changed
1. rn1-5 lacked the contraction rule that RN1-12 and RN1C-08 use: added.
2. ob1-5 Dry Run cross-reference tagged Inferred: now Relayed, Dry Run EN-01.
3. cc1-2 "contradicts itself": now "is unclear on level".
4. cv1-1 coverage definitions tagged Read, HubSpot: the definitions are now tagged Inferred; HubSpot's three factors stay Read.
5. hs1-1 "The definitions are standard": replaced with "The ideas carry over to any tool"; the HS1-03 why-not no longer repeats it.
6. cv1-5 against rn1-2 (CSMs sell services, the manager earns upsell pay): cv1-5, CV1-12 and CV1C-10 now say license upsell, and services the CSM sells can still carry a CSM commission.
7. ch1-1 prediction stated as fact: softened to "may spread to larger segments".

Arithmetic in the decks: all checked correct by the checker. Bare colliding acronyms: none.

After the fixes: build passes (40,239 values cross-checked); Playwright 1,748 of 1,748 (Measured).
