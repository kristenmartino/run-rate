// Territory, quota and capacity (tq1), Sales leadership lane. Outline approved by Kristen Nov 28, 2026 (Phase 2 decisions
// 1 and 2). Every lesson paragraph ends with its tier. Numbers come from math/numbers.js through {{key|format}}
// placeholders. Boundary: coverage and velocity formulas are Dry Run's (linked). Questions are original.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp';
module.exports = {
  deck: { id: 'tq1', lane: 'sales', title: 'Territory, quota and capacity', prefix: 'tq1', qPrefix: 'TQ1', cPrefix: 'TQ1C' },
  lessons: [
    { id: 'tq1-1', title: 'Capacity: reps × quota × attainment', status: D, levels: [DIR, VP], sources: ['sfCapacity'], links: ['dr-fn-01'], body: [
      'Sales capacity is what the team you have, or plan to have, can be expected to sell. Salesforce\'s basic formula is the number of reps times each rep\'s quota times average quota attainment. (Read, Salesforce)',
      'Example: {{c.reps}} ramped reps with an annual quota of {{c.quota|$}} carry {{c.quotaSum|$}} of quota. At {{c.att|%0}} average attainment they are expected to sell {{c.cap|$}}. Against a target of {{c.target|$}} that is {{c.gap|$}} short, even though quota alone overstates the target by {{c.noAtt|$}}. (Computed)',
      'Closing the gap with fully ramped reps takes {{c.gap|$}} ÷ {{c.perRep|$}} per rep, rounded up: {{c.addReps}} more. New hires are not fully ramped, which is the next lesson. (Computed)',
      'Plan on attainment, not quota. Quota is the goal you assign; attainment is what history says reps deliver. A plan that adds up quotas to the target has assumed every rep makes 100%. (Inferred)',
      'The capacity plan simulation in this lane asks you to hire for a target with ramp and leavers included. (Inferred)'
    ] },
    { id: 'tq1-2', title: 'Ramp, attrition and ramped-rep equivalents', status: D, levels: [DIR, VP], sources: ['sfCapacity', 'bridge2026'], links: [], body: [
      'A new rep is not productive on day one. Salesforce\'s refined capacity count takes starting reps, adds new hires at a ramp weighting (it counts them at 50% in its example) and subtracts reps who leave. (Read, Salesforce)',
      'The Bridge Group\'s 2026 report puts average account executive ramp at 6.2 months, the highest in its study history, and links the rise to deal complexity and larger buying committees. (Read, Bridge Group)',
      'Ramped-rep equivalents count each rep by the share of a ramped rep\'s output they produce this quarter. With {{rr.ramped}} ramped reps, {{rr.newHires}} hires in their first quarter at 0%, {{rr.secondQ}} in their second at {{rr.secondPct|%0}} and {{rr.thirdQ}} in their third at {{rr.thirdPct|%0}}, the team has {{rr.heads}} people but {{rr.rre|1}} ramped-rep equivalents. If one ramped rep leaves, that falls to {{rr.afterLeave|1}}. (Computed)',
      'Headcount answers "how many people"; ramped-rep equivalents answer "how much selling". Report both, or a hiring surge looks like a capacity gain months before it is one. (Inferred)',
      'Attrition costs twice: the leaver\'s output stops, and the replacement starts at the bottom of the ramp. Salesforce notes that cutting turnover can be a cheaper way to add capacity than hiring. (Read, Salesforce)'
    ] },
    { id: 'tq1-3', title: 'Quota-to-OTE and what quota should be', status: D, levels: [DIR, VP], sources: ['bridge2026'], links: [], body: [
      'The quota-to-OTE ratio compares a rep\'s annual quota with their on-target earnings. A rep with a {{qo.quota|$}} quota and {{qo.ote|$}} OTE has a ratio of {{qo.ratio|x1}}: on-target pay is {{qo.inv|%0}} of the quota they carry. (Computed)',
      'The Bridge Group\'s 2026 survey of 158 B2B companies reports a median account executive quota of $960K, a median OTE of $200K and a quota-to-OTE ratio of 4.6×, up from 4.2× in 2024. SaaS companies reported a median quota of $875K. (Read, Bridge Group)',
      'Dividing the two medians gives {{qo.bgDiv|x1}}, not 4.6×. A ratio of medians is not the median of each company\'s ratio, which is presumably how the report computed its figure. (Computed for the division; Inferred for the method)',
      'The same report found 48% of reps at quota, down from 51% in 2024. A ratio that keeps rising while attainment falls suggests quotas are outrunning what reps can sell. (Read, Bridge Group, for the figures; Inferred for the reading)'
    ] },
    { id: 'tq1-4', title: 'Top-down and bottom-up quota setting', status: D, levels: [VP], sources: ['sfTerritory', 'sfCapacity'], links: ['dr-sav-02'], body: [
      'Top-down starts from the company target and splits it across teams and reps. Bottom-up starts from each territory\'s potential and each rep\'s capacity and adds up. Good plans do both and argue about the gap. (Inferred)',
      'Salesforce\'s territory guide suggests setting financial goals for each segment and working backward to the pipeline required. (Read, Salesforce)',
      'If bottom-up capacity falls short of the top-down target, there are only a few honest moves: hire earlier, raise productivity, shift the mix, or lower the target. Raising quotas until they add up to the target adds no capacity, so it is not one of them. Over-assignment (lesson tq1-6) is different: it adds a buffer above the target when capacity already covers it. (Inferred)',
      'Pipeline coverage tests the plan as the year runs; the coverage formula is in Dry Run\'s cards, linked below. (Inferred)'
    ] },
    { id: 'tq1-5', title: 'Balancing territories and quotas', status: D, levels: [DIR, VP], sources: ['sfTerritory'], links: [], body: [
      'A quota is fair when every territory has a realistic path to it. Salesforce\'s territory guide warns that reps with too many accounts ignore high-potential prospects, while reps with too few struggle to hit targets, and suggests reviewing the map quarterly. (Read, Salesforce)',
      'Set quota from territory potential, not only from last year\'s result. A rep who beat quota in a rich territory and a rep who missed in a thin one tell you more about the territories than the reps. (Inferred)',
      'When you move accounts, move quota with them, and decide credit for deals already in flight before the change. (Inferred)'
    ] },
    { id: 'tq1-6', title: 'Over-assignment', status: D, levels: [VP], sources: ['bridge2026'], links: [], body: [
      'Over-assignment means the quotas you assign add up to more than the company target, as a buffer for reps who will miss. (Inferred)',
      'Example: to cover the {{o.target|$}} target when reps are expected to attain {{o.expAtt|%0}} of quota on average, assign {{o.target|$}} ÷ {{o.expAtt|%0}} = {{o.quotaNeeded|$}}, {{o.factor|x2}} the target. Across {{o.reps}} reps that is {{o.perRep|$}} each, against {{o.even|$}} if you split the target evenly. (Computed)',
      'With only 48% of account executives at quota in the Bridge Group\'s 2026 survey, a plan with no buffer leaves little room for the reps who miss. (Read, Bridge Group, for the figure; Inferred for the conclusion)',
      'Too much buffer has its own cost: if most reps miss an inflated quota, morale and retention suffer, and the plan has hidden a capacity gap instead of fixing it. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'TQ1-01', lesson: 'tq1-1', level: 'Apply', stem: '{{c.reps}} ramped reps each carry a {{c.quota|$}} quota and attain {{c.att|%0}} on average. What capacity should you plan on?',
      options: ['{{c.quotaSum|$}}', '{{c.target|$}}', '{{c.perRep|$}}', '{{c.cap|$}}'], answer: 3,
      why: '{{c.reps}} × {{c.quota|$}} × {{c.att|%0}} = {{c.cap|$}}.',
      whyNot: { 0: 'That is total quota, which assumes everyone attains 100%.', 1: 'That is the target, not what the team can sell.', 2: 'That is one rep\'s expected output.' } },
    { id: 'TQ1-02', lesson: 'tq1-1', level: 'Apply', stem: 'Capacity is {{c.cap|$}} against an {{c.target|$}} target, and a ramped rep delivers {{c.perRep|$}} a year. How many fully ramped reps close the gap?',
      options: ['0', '{{c.addReps}}', '3', '5'], answer: 1,
      why: 'The gap is {{c.gap|$}}; {{c.gap|$}} ÷ {{c.perRep|$}}, rounded up, is {{c.addReps}}.',
      whyNot: { 0: 'Capacity is below target, so the gap is real.', 2: 'That over-hires for a {{c.gap|$}} gap.', 3: 'That divides the gap by too small a number.' } },
    { id: 'TQ1-03', lesson: 'tq1-1', level: 'Understand', stem: 'Why should a capacity plan use attainment rather than quota?',
      options: ['Attainment is what history says reps deliver', 'Quota is not stored in most CRMs', 'Finance sets attainment and sales sets quota', 'Attainment is always higher than quota'], answer: 0,
      why: 'Quota is the goal; attainment is what reps actually deliver. Planning on quota assumes everyone makes 100%.',
      whyNot: { 1: 'Quota is routinely stored and reported.', 2: 'Attainment is measured, not set by finance.', 3: 'Average attainment is usually below 100%.' } },
    { id: 'TQ1-04', lesson: 'tq1-2', level: 'Apply', stem: '{{rr.ramped}} ramped reps, {{rr.newHires}} hires in their first quarter (0%), {{rr.secondQ}} in their second ({{rr.secondPct|%0}}) and {{rr.thirdQ}} in their third ({{rr.thirdPct|%0}}). How many ramped-rep equivalents?',
      options: ['{{rr.heads}}', '{{rr.ramped}}', '{{rr.rre|1}}', '{{rr.afterLeave|1}}'], answer: 2,
      why: '{{rr.ramped}} + {{rr.secondQ}} × {{rr.secondPct|%0}} + {{rr.thirdQ}} × {{rr.thirdPct|%0}} = {{rr.rre|1}}.',
      whyNot: { 0: 'That is headcount, counting ramping reps as full.', 1: 'That leaves out the partly ramped hires.', 3: 'That subtracts a leaver the question does not include.' } },
    { id: 'TQ1-05', lesson: 'tq1-2', level: 'Remember', stem: 'What average account executive ramp time did the Bridge Group\'s 2026 report find?',
      options: ['3.0 months', '6.2 months', '4.5 months', '9.0 months'], answer: 1,
      why: 'The 2026 report put average ramp at 6.2 months, the highest in its study history.',
      whyNot: { 0: 'Shorter than the reported figure.', 2: 'Shorter than the reported figure.', 3: 'Longer than the reported figure.' } },
    { id: 'TQ1-06', lesson: 'tq1-2', level: 'Analyze', stem: 'Headcount rose from 12 to 18 this quarter, but bookings capacity barely moved. What is the most likely reason?',
      options: ['Quota was set too low for the new reps', 'The CRM counts new hires twice', 'Attainment always falls whenever headcount grows quickly', 'The six new hires are still early in their ramp'], answer: 3,
      why: 'New hires produce little in their first quarters; ramped-rep equivalents rise later than headcount.',
      whyNot: { 0: 'Quota does not change what a ramping rep produces.', 1: 'Nothing points to a data error.', 2: 'There is no rule that attainment falls with growth.' } },
    { id: 'TQ1-07', lesson: 'tq1-3', level: 'Apply', stem: 'A rep carries a {{qo.quota|$}} quota with {{qo.ote|$}} OTE. What is the quota-to-OTE ratio?',
      options: ['{{qo.ratio|x1}}', '{{qo.inv|%0}}', '{{qo.bgDiv|x1}}', '4.6x'], answer: 0,
      why: '{{qo.quota|$}} ÷ {{qo.ote|$}} = {{qo.ratio|x1}}.',
      whyNot: { 1: 'That is OTE as a share of quota, the inverse.', 2: 'That divides the Bridge Group\'s medians, a different pair of numbers.', 3: 'That is the Bridge Group\'s 2026 survey figure, not this rep\'s ratio.' } },
    { id: 'TQ1-08', lesson: 'tq1-3', level: 'Analyze', stem: 'The Bridge Group reports medians of $960K quota and $200K OTE, yet a 4.6× quota-to-OTE ratio. What is the most likely reason it isn\'t {{qo.bgDiv|x1}}?',
      options: ['The report contains an arithmetic error in its summary', 'OTE excludes base salary in the survey', 'A median of ratios differs from a ratio of medians', 'Quota is quarterly and OTE is annual'], answer: 2,
      why: 'Dividing two medians does not give the median of each company\'s ratio; the report presumably computed the ratio company by company.',
      whyNot: { 0: 'The two numbers can both be right; they measure different things.', 1: 'OTE includes base pay.', 3: 'Both figures are annual.' } },
    { id: 'TQ1-09', lesson: 'tq1-3', level: 'Evaluate', stem: 'Quota-to-OTE ratios rose from 4.2× to 4.6× while reps at quota fell from 51% to 48%. What does that suggest?',
      options: ['Reps are being paid too much for their quotas', 'Attainment will rise next year on its own', 'Ratios and attainment are unrelated measures', 'Quotas may be outrunning what reps can sell'], answer: 3,
      why: 'More quota per dollar of pay, with fewer reps reaching it, points to quotas growing faster than selling capacity.',
      whyNot: { 0: 'A higher ratio means more quota per dollar of pay, not more pay.', 1: 'Nothing in the data predicts a rebound.', 2: 'Both measure how hard quota is to reach relative to pay and capacity.' } },
    { id: 'TQ1-10', lesson: 'tq1-4', level: 'Understand', stem: 'What does bottom-up quota setting start from?',
      options: ['Territory potential and rep capacity', 'The board\'s company target', 'Last year\'s top performer', 'The finance budget for commissions'], answer: 0,
      why: 'Bottom-up adds up what each territory and rep can deliver; top-down splits the company target.',
      whyNot: { 1: 'That is the starting point for top-down.', 2: 'One rep\'s result is not a plan.', 3: 'The commission budget follows quota; it does not set it.' } },
    { id: 'TQ1-11', lesson: 'tq1-4', level: 'Evaluate', stem: 'Bottom-up capacity is $1.5M below the top-down target. Which response is NOT an honest move?',
      options: ['Hire earlier in the year', 'Raise every quota until the sum matches', 'Lower the target with the board', 'Raise productivity per rep or shift the deal mix'], answer: 1,
      why: 'Raising quotas until they add up hides the gap without adding any selling capacity.',
      whyNot: { 0: 'Hiring earlier adds capacity the plan can use.', 2: 'Lowering the target is honest if capacity cannot be found.', 3: 'Productivity and mix changes can close a real gap.' } },
    { id: 'TQ1-12', lesson: 'tq1-5', level: 'Apply', stem: 'Rep A beat quota in a territory with twice the potential of Rep B\'s, where B missed. What should next year\'s quotas reflect?',
      options: ['Last year\'s results only, so A\'s quota rises most', 'An equal quota for both reps', 'Each territory\'s potential', 'A cut for B and no change for A'], answer: 2,
      why: 'Setting quota from territory potential keeps it fair; last year\'s results partly measure the territory, not the rep.',
      whyNot: { 0: 'That punishes A for the territory and ignores B\'s thin patch.', 1: 'Equal quotas on unequal territories are unfair to B.', 3: 'That repeats last year\'s imbalance.' } },
    { id: 'TQ1-13', lesson: 'tq1-5', level: 'Remember', stem: 'How often does Salesforce\'s territory guide suggest reviewing the territory map?',
      options: ['Quarterly', 'Every three years', 'Only when a rep leaves', 'Never during the fiscal year'], answer: 0,
      why: 'The guide suggests a quarterly review, shifting boundaries when workload or opportunity is clearly imbalanced.',
      whyNot: { 1: 'Too rare to catch imbalance.', 2: 'Departures are one trigger, not the schedule.', 3: 'The guide recommends reviewing during the year.' } },
    { id: 'TQ1-14', lesson: 'tq1-6', level: 'Apply', stem: 'The target is {{o.target|$}} and reps attain {{o.expAtt|%0}} of quota on average. How much quota should you assign in total?',
      options: ['{{o.target|$}}', '{{o.perRep|$}}', '{{o.even|$}}', '{{o.quotaNeeded|$}}'], answer: 3,
      why: '{{o.target|$}} ÷ {{o.expAtt|%0}} = {{o.quotaNeeded|$}}, so expected attainment still covers the target.',
      whyNot: { 0: 'Assigning only the target assumes 100% attainment.', 1: 'That is one rep\'s share of the over-assigned total.', 2: 'That is one rep\'s share of the target split evenly.' } },
    { id: 'TQ1-15', lesson: 'tq1-6', level: 'Evaluate', stem: 'Leadership over-assigns quota by 60% so the plan feels safe. What is the main risk?',
      options: ['It guarantees the company beats its target', 'Most reps miss, and the capacity gap stays hidden', 'Commission costs fall too low to retain anyone', 'The board sees a lower target than planned'], answer: 1,
      why: 'A large buffer makes most reps miss, which hurts morale and retention, and covers a capacity shortfall instead of fixing it.',
      whyNot: { 0: 'Over-assignment does not add capacity; it only shifts quota.', 2: 'Commission falls with misses, but the bigger risk is morale and the hidden gap.', 3: 'The board target does not change.' } }
  ],
  cards: [
    { id: 'TQ1C-01', front: 'Sales capacity', back: 'Reps × quota × average attainment (Salesforce\'s basic formula).' },
    { id: 'TQ1C-02', front: 'Quota or attainment?', back: 'Quota is the goal you assign; attainment is what reps deliver. Plan on attainment.' },
    { id: 'TQ1C-03', front: 'Ramp', back: 'The time a new rep takes to reach full productivity. Bridge Group 2026: 6.2 months on average.' },
    { id: 'TQ1C-04', front: 'Ramped-rep equivalent', back: 'Each rep counted by the share of a ramped rep\'s output they produce this period.' },
    { id: 'TQ1C-05', front: 'Attrition\'s double cost', back: 'The leaver\'s output stops, and the replacement starts at the bottom of the ramp.' },
    { id: 'TQ1C-06', front: 'Quota-to-OTE ratio', back: 'Annual quota ÷ on-target earnings. Bridge Group 2026: 4.6×, up from 4.2×.' },
    { id: 'TQ1C-07', front: 'Reps at quota (Bridge Group 2026)', back: '48%, down from 51% in 2024.' },
    { id: 'TQ1C-08', front: 'Top-down quota', back: 'Split the company target across teams and reps.' },
    { id: 'TQ1C-09', front: 'Bottom-up quota', back: 'Add up territory potential and rep capacity.' },
    { id: 'TQ1C-10', front: 'Fair quota', back: 'Every territory has a realistic path to it; set from potential, not only last year.' },
    { id: 'TQ1C-11', front: 'Over-assignment', back: 'Assigned quota above the target, as a buffer: target ÷ expected attainment.' },
    { id: 'TQ1C-12', front: 'Too much over-assignment', back: 'Most reps miss, morale falls, and the capacity gap stays hidden.' }
  ]
};
