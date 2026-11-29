# About to miss the quarter

Halyard Analytics (fictional) sells analytics software to mid-market companies. It is week {{rt.aWeek}} of a {{rt.aWeeks}}-week quarter, and the reps' Commit plus Best case does not reach the new-business number. You run sales, and the CEO wants your view before the board deck goes out on Friday. Figures, companies and people are invented.

## Packet

### The quarter so far

| Measure | Amount |
|---|---|
| New-business number for the quarter | {{rt.aT|$}} |
| Closed won so far | {{rt.aClosed|$}} |
| Open deals the reps call Commit | {{rt.aCommit|$}} |
| Open deals the reps call Best case, on top of Commit | {{rt.aBest|$}} |
| Weeks left | {{rt.aLeft}} |

### Open pipeline closing this quarter, by stage

Every open deal dated this quarter is in this table, including those in Commit and Best case. The rate is the share of pipeline value in that stage at week {{rt.aWeek}} that closed won by quarter end, over the last eight quarters.

| Stage | Deals | Value | Historical rate to close this quarter |
|---|---|---|---|
| Discovery | {{rt.aDn}} | {{rt.aDv|$}} | {{rt.aDr|%0}} |
| Solution | {{rt.aSn}} | {{rt.aSv|$}} | {{rt.aSr|%0}} |
| Proposal | {{rt.aPn}} | {{rt.aPv|$}} | {{rt.aPr|%0}} |
| Negotiation | {{rt.aNn}} | {{rt.aNv|$}} | {{rt.aNr|%0}} |

### Deals the reps flagged this week

- Kestrel Logistics, {{rt.aKes|$}}, Negotiation, in Commit. The close date has moved twice and is now week 12. The buyer's procurement team has not started its review.
- Pinewood Clinics, {{rt.aPine|$}}, Proposal, in Best case. The champion left the company two weeks ago, and nobody on the buyer side has replied since.
- Arbor Mutual, {{rt.aArb|$}} before any discount, Proposal, in Best case. The buyer will sign this quarter for {{rt.aArbDisc|%0}} off. Halyard's deal desk policy sends any discount above {{rt.aDeskMax|%0}} to the CFO and does not allow a discount offered only for signing by quarter end.
- Sable Energy, {{rt.aSab|$}}, Proposal, and Quill Media, {{rt.aQuill|$}}, Negotiation, both dated for the first weeks of next quarter. They are not in the stage table, Commit or Best case. Both buyers have budget approved for this fiscal year.

### Draft board slide from revenue operations

> Stage-weighted forecast: {{rt.aDeck|$}}, {{rt.aDeckPct|%0}} of the number. Pipeline coverage: {{rt.aCovWrong|x1}}.
>
> Method: closed won plus every opportunity dated this quarter, weighted by its stage rate.

### Closed lost this quarter

{{rt.aLostN}} deals: {{rt.aL1n}} lost at Proposal ({{rt.aL1v|$}}) and {{rt.aL2n}} lost at Negotiation ({{rt.aL2v|$}}). Their close dates were left in this quarter.

### Task

Hand back four stages.

1. Size the gap between closed won and the number. Give a landing range from the reps' categories (closed plus Commit at the low end, plus Best case at the high end) and a most likely figure from the stage rates.
2. Say what is wrong with the board slide's numbers and where the gap comes from.
3. Lay out a recovery plan for the last {{rt.aLeft}} weeks: which deals to work or pull in, what you will not do, and owners.
4. Write the two- or three-sentence note to the CEO.

Planted: a stage-weighted forecast that still counts closed-lost deals, and a coverage ratio taken on the full quarter's number.

## Key

### Landing range

- Still to close: {{rt.aT|$}} − {{rt.aClosed|$}} = {{rt.aGap|$}}.
- Stage-weighted open pipeline: {{rt.aDw|$}} + {{rt.aSw|$}} + {{rt.aPw|$}} + {{rt.aNw|$}} = {{rt.aW|$}}. Expected landing: {{rt.aClosed|$}} + {{rt.aW|$}} = {{rt.aExp|$}}, {{rt.aExpPct|%0}} of the number and {{rt.aMiss|$}} short.
- Closed plus Commit is {{rt.aLow|$}}, {{rt.aLowShort|$}} short. Adding Best case gives {{rt.aHigh|$}}, still {{rt.aHighShort|$}} short.
- Range: {{rt.aLow|$}} to {{rt.aHigh|$}}, most likely about {{rt.aExp|$}}. The range uses the reps' own categories so the CEO can see what the reps stand behind; the stage rates give the most likely figure from history. A solver who also marks down the flagged deals (Kestrel, Pinewood, Arbor) gets a lower range; that is a fair second reading if it is stated.

### Board slide

- The lost deals add {{rt.aL1v|$}} × {{rt.aPr|%0}} + {{rt.aL2v|$}} × {{rt.aNr|%0}} = {{rt.aLostW|$}} to the weighted forecast. Without them it is {{rt.aExp|$}}, {{rt.aExpPct|%0}}, against the slide's {{rt.aDeckPct|%0}}.
- Coverage on the full number is {{rt.aOpen|$}} ÷ {{rt.aT|$}} = {{rt.aCovWrong|x1}}. To-go coverage, open pipeline over what is still to sell, is {{rt.aOpen|$}} ÷ {{rt.aGap|$}} = {{rt.aCovRight|x1}}. The ratio needs the remaining gap and the stage mix beside it to mean anything.

### Where the gap comes from

- {{rt.aEarly|$}} of the {{rt.aOpen|$}} open pipeline, {{rt.aEarlyShare|%0}}, sits in Discovery and Solution, and it is worth {{rt.aEarlyW|$}} at stage rates. Proposal and Negotiation are worth {{rt.aLateW|$}}.
- Commit carries Kestrel, whose date has moved twice with no procurement started. Without it, closed plus Commit is {{rt.aCommitNoKes|$}}.
- Pinewood has lost its champion. Arbor wants a discount the policy does not allow for timing: {{rt.aArbDisc|%0}} off nets {{rt.aArbNet|$}} and gives away {{rt.aArbGive|$}}.

### Pull-ins

Sable and Quill add {{rt.aPull|$}} if both close this quarter. Best case plus both is {{rt.aHighPull|$}}; Commit plus both is {{rt.aLowPull|$}}. Even the best case leaves little room, so the plan cannot rest on pull-ins alone.

## Model answer

### Stage 1

- {{rt.aGap|$}} still to close in {{rt.aLeft}} weeks.
- Stage rates give {{rt.aExp|$}}, {{rt.aExpPct|%0}} of the number, {{rt.aMiss|$}} short.
- Range {{rt.aLow|$}} (closed plus Commit) to {{rt.aHigh|$}} (plus Best case). Both ends miss.

### Stage 2

- The slide's {{rt.aDeck|$}} includes {{rt.aLostW|$}} from {{rt.aLostN}} closed-lost deals. Correct it to {{rt.aExp|$}} before the board sees it, and fix the report filter.
- Report to-go coverage, {{rt.aCovRight|x1}} on the {{rt.aGap|$}} still to sell, with the stage mix beside it.
- The gap comes from mix: {{rt.aEarlyShare|%0}} of open pipeline is early stage and worth {{rt.aEarlyW|$}}. Kestrel in Commit is the biggest single risk.

### Stage 3

- Kestrel: the rep and the regional manager get the buyer to confirm a signing date and start procurement this week. If procurement does not start by week 9, move it to Best case. Owner: regional manager.
- Pinewood: find the new decision maker through the executive sponsor; leave it in Best case until someone on the buyer side confirms a date. Owner: rep, with the VP calling the sponsor.
- Arbor: offer what the deal desk allows, up to {{rt.aDeskMax|%0}}, tied to a multi-year term or a larger first order. No discount for timing alone. If the buyer refuses, it closes next quarter. Owner: deal desk.
- Pull in Sable and Quill, {{rt.aPull|$}}: ask each buyer whether signing this fiscal year helps them, and give each a mutual plan with dates. Owner: their reps, reviewed in the weekly call.
- Weekly deal review on the top ten deals by value until quarter end. Early-stage pipeline goes to next quarter's plan.

### Stage 4

- "We will land between {{rt.aLow|$}} and {{rt.aHigh|$}}, most likely about {{rt.aExp|$}}, against {{rt.aT|$}}. The draft board slide showed {{rt.aDeckPct|%0}} because it counted lost deals; the corrected figure is {{rt.aExpPct|%0}}. We are working Kestrel, Arbor and two pull-ins worth {{rt.aPull|$}} within deal desk policy, and I will update you each Friday."

## Grading notes

- A strong hand-back sizes the gap from closed and stage rates before it reads the slide.
- It catches the closed-lost deals in the weighted forecast and the coverage taken on the full number.
- It names the deals, owners and dates, and it keeps Arbor inside deal desk policy.
- The CEO note gives a range and a most likely figure, corrects the slide, and says what is being done.
