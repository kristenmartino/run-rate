// Craft packet definitions (study-kit loadCraft), Phase 4b, outline approved by Kristen Nov 29, 2026. Each entry also
// carries lane, section and levels; each stage carries the level it practises. Checklist text uses {{placeholders}} from
// math/numbers.js group rt. Markdown sources are in craft-src/; build.js fills the numbers and writes build/craft/.
// Halyard Analytics and its people are fictional. Draft until Kristen reviews.
'use strict';
const FACTS = 'Every figure used traces to the packet or is labelled an assumption';
const L = 'chief-revenue-officer', S = 'cases';
module.exports = [
  { id: 'RT-1', file: 'rt-1-quarter-recovery.md', status: 'Draft', lane: L, section: S, levels: ['director', 'vp'], kind: 'Forecast case', title: 'About to miss the quarter: pipeline diagnosis to a recovery plan', role: 'VP of Sales',
    stages: [
      { id: 'RT-1.1', level: 'director', title: 'Size the gap', parts: [1], model: ['Stage 1', 'Landing range'], lessons: ['fc1-2', 'fc1-1'],
        checklist: ['Gap from closed won to the number: {{rt.aGap|$}} in {{rt.aLeft}} weeks', 'Stage-weighted open pipeline is {{rt.aW|$}}', 'Expected landing {{rt.aExp|$}}, {{rt.aExpPct|%0}} of the number', 'Range from {{rt.aLow|$}} (closed plus Commit) to {{rt.aHigh|$}} (plus Best case), or a lower range that marks down the flagged deals, with the method stated', 'Says both ends of the range miss the number', FACTS] },
      { id: 'RT-1.2', level: 'director', title: 'Read the board slide', parts: [2], model: ['Stage 2', 'Board slide', 'Where the gap comes from'], lessons: ['rc1-3', 'fc1-5'],
        checklist: ['Finds the {{rt.aLostN}} closed-lost deals in the weighted forecast, worth {{rt.aLostW|$}}', 'Corrects the slide from {{rt.aDeckPct|%0}} to {{rt.aExpPct|%0}} before the board sees it', 'Gives to-go coverage of {{rt.aCovRight|x1}} on the remaining gap', 'Says {{rt.aEarlyShare|%0}} of open pipeline is early stage and worth {{rt.aEarlyW|$}}', 'Names Kestrel in Commit as the biggest single risk', FACTS] },
      { id: 'RT-1.3', level: 'vp', title: 'Recovery plan', parts: [3], model: ['Stage 3', 'Pull-ins'], lessons: ['fc1-3', 'dd1-3'],
        checklist: ['Gives Kestrel a date to start procurement or move to Best case', 'Keeps Arbor within the {{rt.aDeskMax|%0}} deal desk limit and refuses a discount for timing', 'Works the Pinewood buyer through a new contact before counting it', 'Pursues the two pull-ins worth {{rt.aPull|$}} with mutual plans', 'Names an owner for each action', 'Sets a weekly review until quarter end', FACTS] },
      { id: 'RT-1.4', level: 'vp', title: 'CEO note', parts: [4], model: ['Stage 4'],
        checklist: ['Gives the range and a most likely figure', 'Corrects the board slide and says why', 'Names the deals being worked', 'Promises no discounting outside policy', 'Fits in three sentences', FACTS] }
    ] },
  { id: 'RT-2', file: 'rt-2-revenue-plan.md', status: 'Draft', lane: L, section: S, levels: ['vp', 'c-level'], kind: 'Planning case', title: 'Next year\'s revenue plan and capacity model from a board target', role: 'Chief Revenue Officer',
    stages: [
      { id: 'RT-2.1', level: 'vp', title: 'Bookings by motion', parts: [1], model: ['Stage 1', 'Bookings by motion'], lessons: ['ar1-1'],
        checklist: ['Net new ARR is {{rt.bNet|$}}', 'Adds churn of {{rt.bChurn|$}} for gross new ARR of {{rt.bGross|$}}', 'Expansion {{rt.bExp|$}} and new logo {{rt.bNew|$}}', 'Says finance\'s {{rt.bNewWrong|$}} splits net new and is {{rt.bNewUnder|$}} short', 'Names who owns each motion', FACTS] },
      { id: 'RT-2.2', level: 'vp', title: 'Capacity and the gap', parts: [2], model: ['Stage 2', 'Capacity', 'Phasing'], lessons: ['ar1-2', 'tq1-2', 'ar1-4'],
        checklist: ['A ramped rep produces {{rt.bProd|$}} a year', 'Counts quarter 1 hires at {{rt.bH1yr|%0}} and quarter 3 hires at {{rt.bH3yr|%0}} of a ramped year', 'Takes {{rt.bLeaveLoss|$}} off for the leavers', 'Capacity {{rt.bCap|$}}, gap {{rt.bGap|$}}', 'Says finance\'s {{rt.bCapWrong|$}} counts hires at full output and ignores leavers', 'Phases the plan to capacity, {{rt.bH1share|%0}} in the first half', FACTS] },
      { id: 'RT-2.3', level: 'c-level', title: 'Options and the ask of finance', parts: [3], model: ['Stage 3', 'Options'], lessons: ['ar1-3', 'ar1-5'],
        checklist: ['{{rt.bExtra}} more quarter 1 hires close the gap at {{rt.bExtraCost|$}}', 'Says counting hires at full output would suggest only {{rt.bExtraWrong}}', 'Prices productivity ({{rt.bProdLift|$}}) and price ({{rt.bPriceAdd|$}}) as upside with their risk', 'Does not push the gap onto expansion without account management capacity', 'Recommends one option', 'Asks finance for the budget, the revenue lag and a downside case', FACTS] },
      { id: 'RT-2.4', level: 'c-level', title: 'Board summary', parts: [4], model: ['Stage 4'],
        checklist: ['States gross new ARR by motion', 'States capacity and the gap', 'Names the recommended fix and its cost', 'Mentions phasing to capacity', 'Fits in three sentences', FACTS] }
    ] },
  { id: 'RT-3', file: 'rt-3-comp-redesign.md', status: 'Draft', lane: L, section: S, levels: ['vp', 'c-level'], kind: 'Comp plan case', title: 'Redesigning the sales comp plan after a reorg', role: 'Chief Revenue Officer',
    stages: [
      { id: 'RT-3.1', level: 'vp', title: 'What the reorg breaks', parts: [1], model: ['Stage 1', 'What breaks'], lessons: ['og1-3', 'rn1-2'],
        checklist: ['Splits the single quota into new logo and expansion', 'Finds the renewal commission, {{rt.cKickPaid|$}} this year, paying for work customer success owns', 'Sees that new-logo account executives lose book income', 'Asks for a crediting rule for deals open at the cut-over', 'Agrees renewal pay with the Chief Customer Officer so no renewal is paid twice', FACTS] },
      { id: 'RT-3.2', level: 'vp', title: 'The new plans', parts: [2], model: ['Stage 2', 'Rates and ratios'], lessons: ['ic1-1', 'ic1-5'],
        checklist: ['New-logo account executive measured on new-logo ARR only', 'Rate {{rt.cHRate|%1}} on a {{rt.cHQuota|$}} quota, {{rt.cHRatio|x1}} on-target earnings', 'Account manager measured on expansion ARR', 'Account manager rate {{rt.cMRate|%1}} at {{rt.cMVar|%0}} incentive', 'Drops the account manager\'s renewal commission', 'Explains what the lower expansion rate tells the team', FACTS] },
      { id: 'RT-3.3', level: 'vp', title: 'Cost against budget', parts: [3], model: ['Stage 3', 'Cost at expected attainment'], lessons: ['ic1-2'],
        checklist: ['Works pay rep by rep at expected attainment, with the accelerator', 'New-logo account executives {{rt.cHCos|%1}}, account managers {{rt.cMCos|%1}}', 'Total {{rt.cCos|%1}} against the {{rt.cBudget|%1}} budget', 'Draft with the renewal commission is {{rt.cCosDraft|%1}}, over budget', 'Says the {{rt.cRoom|$}} of room is thin: attainment below plan would use it', 'Sees that non-recoverable draws, up to {{rt.cDrawMax|$}}, would exceed the room', FACTS] },
      { id: 'RT-3.4', level: 'c-level', title: 'Rollout and transition', parts: [4], model: ['Stage 4', 'Transition'], lessons: ['ic1-3', 'ic1-4'],
        checklist: ['Says who is paid for what from January 1', 'Offers a first-quarter draw of {{rt.cDraw|$}}, recoverable against commission, so it fits the budget', 'Protects deals in flight with a dated crediting rule', 'Says renewals signed before January 1 pay under this year\'s plan', 'Sets when each rep sees and signs the plan', FACTS] }
    ] }
];
