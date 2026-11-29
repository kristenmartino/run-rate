# Next year's revenue plan from a board target

Halyard Analytics (fictional) is planning next year. The board has set an ending ARR target, finance has sent a first draft of the plan, and as Chief Revenue Officer you must bring the revenue side to the planning meeting with the CEO and CFO next week. Figures, companies and people are invented.

## Packet

### The board's target and finance's assumptions

| Item | Value |
|---|---|
| ARR at the start of the year | {{rt.bStart|$}} |
| Board's ending ARR target | {{rt.bEnd|$}} |
| Churn and contraction expected next year | {{rt.bChurn|$}} |
| Expansion as a share of gross new ARR | {{rt.bExpSh|%0}} |

Expansion is held at its {{rt.bExpSh|%0}} share of gross new ARR and is owned by account managers and customer success, as is churn; both sit outside this capacity model. New-logo ARR comes from the account executives.

### The account executive team

| Item | Value |
|---|---|
| Ramped account executives at the start of the year | {{rt.bAes}} |
| Annual quota | {{rt.bQuota|$}} |
| Average attainment, last two years | {{rt.bAtt|%0}} |
| Expected leavers, at the end of quarter 2 | {{rt.bLeavers}} |
| Hires starting on day one of quarter 1 | {{rt.bH1}} |
| Hires starting on day one of quarter 3 | {{rt.bH3}} |
| On-target earnings per account executive | {{rt.bOte|$}} |

A ramped rep's output is quota × average attainment. Hires start on day one of their quarter. A new hire produces {{rt.bR1|%0}}, {{rt.bR2|%0}}, {{rt.bR3|%0}} and {{rt.bR4|%0}} of that ramped output in their first, second, third and fourth quarter on staff.

### Finance's first draft

> New-logo target: net new ARR {{rt.bNet|$}} × {{rt.bNewSh|%0}} new-logo share = {{rt.bNewWrong|$}}.
>
> Capacity: ({{rt.bAes}} reps + {{rt.bH1}} + {{rt.bH3}} hires) × {{rt.bProd|$}} = {{rt.bCapWrong|$}}. Cushion over the new-logo target: {{rt.bCushWrong|$}}.
>
> Phasing: new logo split evenly across the four quarters.

### Task

Hand back four stages.

1. Work out the bookings needed by motion: gross new ARR, expansion and new logo.
2. Work out new-logo capacity for the year with ramp and attrition, and the gap against the new-logo number.
3. Lay out options to close the gap with their cost and risk, and say what you will ask finance.
4. Write the summary for the board: the number, the gap and the plan to close it.

Planted: a new-logo target split from net new ARR, so churn is left out, and hires counted at full productivity with no leavers.

## Key

### Bookings by motion

- Net new ARR: {{rt.bEnd|$}} − {{rt.bStart|$}} = {{rt.bNet|$}}, {{rt.bGrowth|%0}} growth.
- Churn of {{rt.bChurn|$}} ({{rt.bChurnPct|%0}} of starting ARR) must be replaced, so gross new ARR is {{rt.bNet|$}} + {{rt.bChurn|$}} = {{rt.bGross|$}}.
- Expansion at {{rt.bExpSh|%0}}: {{rt.bExp|$}}. New logo: {{rt.bNew|$}}.
- Finance's {{rt.bNewWrong|$}} splits net new and understates new logo by {{rt.bNewUnder|$}}.

### Capacity

- A ramped rep produces {{rt.bQuota|$}} × {{rt.bAtt|%0}} = {{rt.bProd|$}} a year.
- {{rt.bAes}} ramped reps: {{rt.bRamped|$}}. {{rt.bLeavers}} leavers lose half a year each: −{{rt.bLeaveLoss|$}}.
- Quarter 1 hires deliver {{rt.bH1yr|%0}} of a ramped year: {{rt.bH1}} × {{rt.bH1yr|%0}} × {{rt.bProd|$}} = {{rt.bH1add|$}}. Quarter 3 hires deliver {{rt.bH3yr|%0}}: {{rt.bH3add|$}}.
- Capacity: {{rt.bCap|$}}, {{rt.bRre|1}} ramped-rep years. Gap to the new-logo number: {{rt.bGap|$}}.
- Finance's {{rt.bCapWrong|$}} counts every hire at a full year and ignores the leavers.

### Phasing

Capacity by quarter is {{rt.bQ1|$}}, {{rt.bQ2|$}}, {{rt.bQ3|$}} and {{rt.bQ4|$}}; the first half carries {{rt.bH1share|%0}}. An even split asks for {{rt.bEven|$}} in quarter 1, {{rt.bQ1short|$}} above that quarter's capacity.

### Options

- More quarter 1 hires: each adds {{rt.bPerHire|$}} this year. {{rt.bExtra}} close the gap with {{rt.bExtraSpare|$}} to spare, at {{rt.bExtraCost|$}} of on-target earnings. Counting hires at full output would suggest {{rt.bExtraWrong}}, too few.
- Productivity: attainment from {{rt.bAtt|%0}} to {{rt.bAtt2|%0}} on {{rt.bRre|1}} ramped-rep years adds {{rt.bProdLift|$}}. Higher quotas do not create it; only better win rates, deal sizes or ramp do.
- Price: {{rt.bPrice|%0}} more on new-logo deals adds about {{rt.bPriceAdd|$}} if win rates hold.
- Expansion: moving the gap to expansion makes it {{rt.bExpNew|$}}, {{rt.bExpUp|%0}} more, owned by account management with its own capacity check.

## Model answer

### Stage 1

- Net new {{rt.bNet|$}} plus churn {{rt.bChurn|$}}: gross new ARR {{rt.bGross|$}}.
- Expansion {{rt.bExp|$}}, new logo {{rt.bNew|$}}.
- Finance's draft splits net new and is {{rt.bNewUnder|$}} short on new logo.

### Stage 2

- Capacity {{rt.bCap|$}}: ramped reps {{rt.bRamped|$}}, less {{rt.bLeaveLoss|$}} for leavers, plus {{rt.bH1add|$}} and {{rt.bH3add|$}} from hires.
- Gap {{rt.bGap|$}} against {{rt.bNew|$}}.
- Finance's {{rt.bCapWrong|$}} counts hires at full output and drops the leavers. Phase the plan to capacity: {{rt.bH1share|%0}} in the first half.

### Stage 3

- Recommend {{rt.bExtra}} more quarter 1 hires, {{rt.bExtraCost|$}} of on-target earnings, which close the gap with {{rt.bExtraSpare|$}} to spare. Recruiting has to start now for day-one starts.
- Treat a productivity gain ({{rt.bProdLift|$}} at {{rt.bAtt2|%0}} attainment) and a {{rt.bPrice|%0}} price rise (about {{rt.bPriceAdd|$}}) as upside, unless enablement or pricing work already shows the gain.
- Do not move the gap to expansion without the account management capacity to carry it.
- Ask finance: approve the extra on-target earnings and recruiting fees; model the lag from bookings to recognized revenue; build a downside case with one fewer hire and two more leavers; and say whether the board would accept a lower profit goal if hiring slips.

### Stage 4

- "The {{rt.bEnd|$}} target needs {{rt.bGross|$}} of gross new ARR: {{rt.bExp|$}} of expansion and {{rt.bNew|$}} of new logo. Current hiring gives {{rt.bCap|$}} of new-logo capacity, {{rt.bGap|$}} short. We propose {{rt.bExtra}} more account executives in quarter 1 at {{rt.bExtraCost|$}}, with the plan phased to capacity: {{rt.bH1share|%0}} in the first half."

## Grading notes

- A strong hand-back adds churn back before splitting by motion.
- It counts capacity with ramp and leavers and phases the plan to it.
- Each option carries a number, a cost and a risk, and the recommendation picks one.
- The questions to finance are specific: budget, revenue lag, a downside case and the profit trade-off.
