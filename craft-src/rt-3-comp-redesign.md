# Redesigning the sales comp plan after a reorg

Halyard Analytics (fictional) is splitting its account executives into two roles on January 1, and customer success is taking over renewals. Sales operations has drafted the new plans. As Chief Revenue Officer you must sign them off, show the CFO what they cost, and announce them to the team. Figures, companies and people are invented.

## Packet

### The reorg

- Today {{rt.cAes}} account executives sell new logos, sell expansion into their own accounts and look after renewals.
- From January 1, {{rt.cHunt}} of them become new-logo account executives and {{rt.cAm}} become account managers, who sell expansion into existing accounts.
- Customer success takes over renewals on the same date. Its pay plan is set by the Chief Customer Officer and paid from the customer success budget.

### This year's plan (one role)

| Term | Value |
|---|---|
| On-target earnings | {{rt.cOldOte|$}} |
| Incentive share of on-target earnings | {{rt.cOldVar|%0}} |
| Quota | {{rt.cOldQuota|$}} of new ARR, new logo and expansion together |
| Incentive rate | {{rt.cOldRate|%1}} of new ARR |
| Accelerator above quota | {{rt.cAccel}}× the rate |
| Renewal commission | {{rt.cKick|%0}} of renewed ARR on accounts the rep owns |

This year {{rt.cRenewed|$}} of ARR renewed, so the renewal commission paid {{rt.cKickPaid|$}}.

### Sales operations' draft plans for next year

| Term | New-logo account executive | Account manager |
|---|---|---|
| On-target earnings | {{rt.cHOte|$}} | {{rt.cMOte|$}} |
| Incentive share of on-target earnings | {{rt.cHVar|%0}} | {{rt.cMVar|%0}} |
| Quota | {{rt.cHQuota|$}} of new-logo ARR | {{rt.cMQuota|$}} of expansion ARR |
| Incentive rate (target incentive ÷ quota) | {{rt.cHRate|%1}} | {{rt.cMRate|%1}} |
| Accelerator above quota | {{rt.cAccel}}× the rate | {{rt.cAccel}}× the rate |
| Renewal commission | None | {{rt.cKick|%0}} of renewed ARR in the book |

Below quota the incentive is paid at the plan rate on every dollar. There is no cap.

### Expected attainment next year

Sales operations' estimate against the new quotas, based on this year's results of the reps moving into each role.

| Role | Reps | Attainment |
|---|---|---|
| New-logo account executive | {{rt.cHn0}} | {{rt.cHa0|%0}} |
| New-logo account executive | {{rt.cHn1}} | {{rt.cHa1|%0}} |
| New-logo account executive | {{rt.cHn2}} | {{rt.cHa2|%0}} |
| New-logo account executive | {{rt.cHn3}} | {{rt.cHa3|%0}} |
| Account manager | {{rt.cMn0}} | {{rt.cMa0|%0}} |
| Account manager | {{rt.cMn1}} | {{rt.cMa1|%0}} |
| Account manager | {{rt.cMn2}} | {{rt.cMa2|%0}} |

### The CFO's budget

Cost of sales for these {{rt.cAes}} roles must stay at or below {{rt.cBudget|%1}}: all base and incentive the sales plans pay, including any commission they pay, divided by new-logo plus expansion ARR booked. Customer success pay is in the customer success budget and is not counted here. The account managers' books renew the same {{rt.cRenewed|$}} next year.

### Task

Hand back four stages.

1. Say what the reorg breaks in this year's plan.
2. Set the new plans by role: measures, mix, quota and rate, and what changes from the draft.
3. Work out the cost at expected attainment against the CFO's budget, for the draft and for your plans.
4. Write the rollout message to the team, with the transition terms: draws and protection for deals in flight.

Planted: a renewal commission carried into the account manager plan for renewals customer success now owns, and a total cost that breaks the budget only because of it.

## Key

### What breaks

- One quota mixes new logo and expansion, which now belong to two roles.
- The renewal commission paid {{rt.cKickPaid|$}} this year for work customer success owns from January 1.
- New-logo account executives give up the expansion and renewal income from their accounts, so their pay in the first months is at risk.
- Deals open on January 1 need a written crediting rule.

### Rates and ratios

- New-logo account executive: base {{rt.cHBase|$}}, target incentive {{rt.cHTi|$}}, rate {{rt.cHTi|$}} ÷ {{rt.cHQuota|$}} = {{rt.cHRate|%1}}; quota is {{rt.cHRatio|x1}} on-target earnings.
- Account manager: base {{rt.cMBase|$}}, target incentive {{rt.cMTi|$}}, rate {{rt.cMRate|%1}}; quota is {{rt.cMRatio|x2}} on-target earnings.

### Cost at expected attainment

| Role and attainment | Reps | Pay per rep |
|---|---|---|
| New-logo account executive at {{rt.cHa0|%0}} | {{rt.cHn0}} | {{rt.cHp0|$}} |
| New-logo account executive at {{rt.cHa1|%0}} | {{rt.cHn1}} | {{rt.cHp1|$}} |
| New-logo account executive at {{rt.cHa2|%0}} | {{rt.cHn2}} | {{rt.cHp2|$}} |
| New-logo account executive at {{rt.cHa3|%0}} | {{rt.cHn3}} | {{rt.cHp3|$}} |
| Account manager at {{rt.cMa0|%0}} | {{rt.cMn0}} | {{rt.cMp0|$}} |
| Account manager at {{rt.cMa1|%0}} | {{rt.cMn1}} | {{rt.cMp1|$}} |
| Account manager at {{rt.cMa2|%0}} | {{rt.cMn2}} | {{rt.cMp2|$}} |

- New-logo account executives: pay {{rt.cHPay|$}} on {{rt.cHBook|$}} booked, {{rt.cHCos|%1}}. Account managers: {{rt.cMPay|$}} on {{rt.cMBook|$}}, {{rt.cMCos|%1}}.
- Together: {{rt.cPay|$}} on {{rt.cBook|$}}, {{rt.cCos|%1}}, inside the {{rt.cBudget|%1}} budget with {{rt.cRoom|$}} of room.
- The draft adds the renewal commission, {{rt.cKickPaid|$}}: cost of sales {{rt.cCosDraft|%1}}, {{rt.cOver|$}} over budget.

### Transition

A non-recoverable draw of {{rt.cDrawPct|%0}} of the quarterly target incentive, {{rt.cDraw|$}}, for each new-logo account executive could cost up to {{rt.cDrawMax|$}}, more than the {{rt.cRoom|$}} of room. Make it recoverable against commission earned in the first two quarters. At the lowest expected attainment, {{rt.cHa0|%0}}, a quarter's incentive is {{rt.cLowQ|$}}, which covers the draw, so its expected cost is close to zero. Up to {{rt.cDrawMax|$}} is advanced and owed back; a rep who leaves before repaying is the remaining cost.

## Model answer

### Stage 1

- Two roles cannot share one new-ARR quota: split it into new logo and expansion.
- The renewal commission pays for renewals customer success now owns: {{rt.cKickPaid|$}} this year. It goes.
- New-logo account executives lose their book income, so they need transition terms.
- Write the crediting rule for deals open at the cut-over before January 1.
- Customer success's retention pay is agreed with the Chief Customer Officer, so no renewal is paid twice or by nobody.

### Stage 2

- New-logo account executive: one measure, new-logo ARR. {{rt.cHOte|$}} on-target earnings at {{rt.cHVar|%0}} incentive, quota {{rt.cHQuota|$}} ({{rt.cHRatio|x1}} on-target earnings), rate {{rt.cHRate|%1}}, {{rt.cAccel}}× above quota.
- Account manager: one measure, expansion ARR in the book. {{rt.cMOte|$}} at {{rt.cMVar|%0}} incentive, quota {{rt.cMQuota|$}}, rate {{rt.cMRate|%1}}, {{rt.cAccel}}× above quota. More base fits a role that works with customer success on the same accounts.
- Change from the draft: drop the account manager's renewal commission.
- The lower expansion rate tells the team a new logo is worth more per dollar. Say so in the plan document.

### Stage 3

- New-logo account executives {{rt.cHCos|%1}}, account managers {{rt.cMCos|%1}}, together {{rt.cCos|%1}} against {{rt.cBudget|%1}}: inside, with {{rt.cRoom|$}} of room.
- The draft is {{rt.cCosDraft|%1}} because of the {{rt.cKickPaid|$}} renewal commission.
- The room is thin. If attainment falls below the expected spread, base pay is spread over fewer bookings and cost of sales rises.
- A non-recoverable draw of {{rt.cDraw|$}} for every new-logo account executive could cost {{rt.cDrawMax|$}}, more than the room. Make it recoverable against first- and second-quarter commission: at the lowest expected attainment a quarter's incentive is {{rt.cLowQ|$}}, so the expected cost is close to zero.

### Stage 4

- "From January 1 we have two selling roles. New-logo account executives are paid on new-logo ARR; account managers are paid on expansion ARR; customer success owns renewals and is paid for retention under its own plan."
- "Transition: each new-logo account executive gets a recoverable draw of {{rt.cDraw|$}} in the first quarter, repaid from commission earned in the first two quarters. An expansion deal at Proposal or later on January 1 stays credited to the account executive who opened it if it closes within {{rt.cInFlight}} days. Renewals signed before January 1 pay under this year's plan."
- "Your manager will walk you through your plan and your accounts this month, and each of you signs the plan before January 1."

## Grading notes

- A strong hand-back finds the renewal commission and ties it to the budget breach.
- Each role has one or two measures it controls, with mix, quota and rate stated.
- The cost is worked at expected attainment, rep by rep, against the budget, for the draft and the fix.
- The draw fits the budget, and the rollout names it, the crediting rule for deals in flight and the date renewals move.
