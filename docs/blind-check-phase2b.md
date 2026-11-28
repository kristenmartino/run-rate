# Blind check, Phase 2b (RevOps lane), Nov 28, 2026

Checker: Claude Sonnet, as a separate agent that opened only the packet (`.scratch/blind2b/decks.md`, `sim.md`, `drills.md`; built from the bank in `build/index.html`), never the answer key or the source files.

## Questions
- 78 of 78 answered; every answer equals the key (Measured: diff of the checker's answers against `answers.txt` is empty).
- One marked ambiguous: DD1-12 (the checker chose the key, A, and called B plausible). Kept: B ("buyers prefer to sign at quarter end") explains timing, not deeper discounts, and its why-not says so.

## Attribution puzzle (RTN-4)
- The checker wrote its own Python from the briefing. First pass read L and O as 1-based positions and crowned Organic search under U-shaped and W-shaped. The packet did not state the index base; that was the packet's error. `data/attribution.json` now says lead and opp are 0-based (the page marks them L and O, so learners never see indices).
- Second pass, 0-based: all six tops and shares equal the engine (Measured): Paid search 40.5%, Events 72.5%, Organic search 31.1%, Webinars 26.3%, Outbound (SDR) 27.3%, Email nurture 59.1%. U-shaped and W-shaped rows equal the engine's to one decimal. Totals sum to $1,545,000.
- Model picks for the five questions: all five equal the key.

## Lesson flags (11) and what changed
1. lf1-2 Lead Status as SQL sub-stages: kept. HubSpot's page says the Lead Status property holds the sub-stages of Sales Qualified Lead (Read, Nov 28).
2. lf1-3 conversion with or without the opportunity: both lines now say which Trailhead page says what.
3. dm1-1 / DM1C-01 opportunity definition: reworded; opportunities can also be created without a lead.
4. lr1-2 availability rules: the cost is now stated as the record left unassigned, matching LR1-06.
5. mt1-2 "contact creation" against "lead creation": a paragraph now says HubSpot's wording differs and this app treats both as the lead touch.
6. mt1-2 report restrictions for W-shaped and full path: kept; HubSpot's page states both (Read).
7. mt1-4 "safe to fund": now "a stronger candidate to fund".
8. ts1-4 ZoomInfo date: kept. ZoomInfo's release says it trades under GTM starting May 13, 2025 (Relayed, as tagged).
9. ts1-3 Relayed vendor facts: no question keys rest on them.
10. ap1-1 "4% higher": now says Forrester does not state relative or points. AP1-03 kept (the lesson's working-back paragraph is Inferred and tagged).
11. dm1-2 retention figures: kept as Relayed, now saying the module describes standard tracking's limits.

## Drill flags (9) and what changed
All drill numbers recomputed correctly (Measured by the checker).
1. RTD-1: now gives both bases (2.5 and 5.7 points, or 2.7 and 5.5); new numbers `d1.mixed2`, `d1.rateEffect2`, `d1.mixEffect2` with the Python twin. "Small slips" replaced: every segment fell, small business most.
2. RTD-2: "both sides partly right" removed; the data supports sales's reading.
3. RTD-2: the untested "keep the program if its leads convert later" stays, stated as a condition.
4. RTD-3: now "consistent with" the desk buying deals, naming the alternatives.
5. RTD-3: says the averages are bookings-weighted.
6. RTD-4: base stated (closed); "one submitter, not the process" softened to most of the miss, one quarter.
7. RTD-6: the after-hours SLA is reported alongside the creation-based measure, never in place of it.
8. RTD-7: standard duplicate rules cover accounts, contacts and leads (Read, Trailhead); the opportunity check is now a report of our own. The table row says the duplicate is counted in the CRM total.
9. RTD-8: "expected" softened to likely, depending on the spread; the table says the ten reps booked it.

After the fixes: build passes; Playwright 1,285 of 1,285 (Measured).
