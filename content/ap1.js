// Annual planning and the forecast process (ap1), RevOps lane. Outline approved by Kristen Nov 28, 2026 (Phase 2
// decisions 1 and 2). Operating cadence and S&OP live in Throughput; this deck covers the revenue side. Every lesson
// paragraph ends with its tier. Numbers come from math/numbers.js (group pl). Questions are original.
'use strict';
const D = 'Draft', VP = 'vp', CL = 'c-level';
module.exports = {
  deck: { id: 'ap1', lane: 'revops', title: 'Annual planning and the forecast process', prefix: 'ap1', qPrefix: 'AP1', cPrefix: 'AP1C' },
  lessons: [
    { id: 'ap1-1', title: 'The planning calendar', status: D, levels: [VP, CL], sources: ['fPlan'], links: ['tp-coo1-1'], body: [
      'Forrester\'s sequence: align with marketing, product and customer success on objectives and growth priorities first, and set initial revenue goals by segment and channel; then have sales operations build a performance analysis of the current year and a capacity and productivity model. (Read, Forrester)',
      'Forrester says to finish the plan on schedule even while closing the current year, then deliver the comp plan, quotas and territories. It reports that complete comp packages delivered before the end of the first month of the fiscal year yield 4% higher quota attainment than later delivery; it does not say whether that is relative or in points. (Read, Forrester)',
      'Work back from that date: comp packages out in the first weeks of the year means quotas and territories set before year-end, which means the capacity model and target agreed in the autumn. (Inferred)'
    ] },
    { id: 'ap1-2', title: 'Top-down target against bottom-up capacity', status: D, levels: [VP, CL], sources: ['fPlan', 'sfCapacity'], links: [], body: [
      'The board\'s target comes top-down; capacity comes bottom-up from reps, ramp, quota and attainment (the capacity deck in the Sales leadership lane works it through). The plan is the reconciliation of the two. (Read, Salesforce, for the capacity formula; Inferred for the reconciliation)',
      'An invented example: a target of {{pl.target|$}} against capacity of {{pl.capacity|$}} leaves a gap of {{pl.gap|$}}, {{pl.gapPct|%0}} of the target. At {{pl.perRep|$}} of productivity per ramped rep, closing it with hires alone takes {{pl.reps}} reps who are fully ramped all year, which new hires are not. (Computed; Inferred for the caution)',
      'The other levers are productivity, price, retention and expansion. Write down which lever closes how much of the gap, and who owns it; a gap closed by raising quotas alone has not been closed. (Inferred)'
    ] },
    { id: 'ap1-3', title: 'RevOps in the forecast process', status: D, levels: [VP], sources: ['fPlan'], links: [], body: [
      'RevOps owns the machinery of the forecast: category definitions, the submission calendar, the data and the reports. Sales leaders own the call. Keeping the two apart keeps the numbers neutral. (Inferred; the forecasting deck and the operating cadence deck cover the call itself)',
      'Forrester puts sales operations in charge of the performance analysis and the capacity model that feed the plan; the same models feed the in-year forecast, so build them once. (Read, Forrester; Inferred for the reuse)',
      'Track forecast accuracy by submitter and by category over time and report it back. A forecast process nobody scores does not improve. (Inferred)'
    ] },
    { id: 'ap1-4', title: 'Re-planning in the year', status: D, levels: [VP, CL], sources: ['fPlan'], links: ['tp-coo1-5'], body: [
      'Revisit the plan each quarter against what happened: capacity actually hired and ramped, attainment, and pipeline created. Change quotas mid-year rarely and for a stated reason, because each change resets reps\' trust in the plan. (Inferred)',
      'When the gap grows, re-plan the levers, not only the number: which hires, which segments, which programs. The board update should show the original plan, the latest view and what changed. (Inferred; Throughput covers the operations update to the board)'
    ] }
  ],
  questions: [
    { id: 'AP1-01', lesson: 'ap1-1', level: 'Remember', stem: 'What does Forrester say to do before sales-specific planning?',
      options: ['Set every rep\'s quota and territory for the new year', 'Align with marketing, product and customer success', 'Finish the year-end close before anything else', 'Pick a new CRM'], answer: 1,
      why: 'Forrester starts by aligning with the other revenue leaders on objectives and growth priorities.',
      whyNot: { 0: 'Quotas come after the plan.', 2: 'Forrester says to plan while closing the year, not after.', 3: 'Tools are not the first step.' } },
    { id: 'AP1-02', lesson: 'ap1-1', level: 'Understand', stem: 'What did Forrester\'s survey link to 4% higher quota attainment?',
      options: ['Quotas set bottom-up by each manager', 'Fewer territories per rep', 'Complete comp packages before the first month ends', 'A sales kickoff held in the first week of the year'], answer: 2,
      why: 'Delivering complete comp packages before the end of the first month was linked to 4% higher attainment.',
      whyNot: { 0: 'The survey point was about timing of comp packages.', 1: 'Territory count was not the finding.', 3: 'Kickoff timing was not the finding.' } },
    { id: 'AP1-03', lesson: 'ap1-1', level: 'Apply', stem: 'Comp packages must reach reps in the first weeks of the year. When must the capacity model be agreed?',
      options: ['In the first month of the new year', 'After the first quarter closes', 'In the autumn before', 'At the board meeting after year-end'], answer: 2,
      why: 'Working back: packages need quotas and territories, which need the capacity model and target, so autumn.',
      whyNot: { 0: 'Too late to set quotas before packages go out.', 1: 'Far too late.', 3: 'Year-end is after the date quotas are needed.' } },
    { id: 'AP1-04', lesson: 'ap1-2', level: 'Apply', stem: 'Target {{pl.target|$}}, capacity {{pl.capacity|$}}. What is the gap as a share of target?',
      options: ['{{pl.gapPct|%0}}', '11%', '90%', '{{pl.gap|$}}'], answer: 0,
      why: '{{pl.gap|$}} ÷ {{pl.target|$}} = {{pl.gapPct|%0}}.',
      whyNot: { 1: '11% divides by capacity, not target.', 2: '90% is capacity as a share of target.', 3: 'That is the gap in dollars, not a share.' } },
    { id: 'AP1-05', lesson: 'ap1-2', level: 'Analyze', stem: 'The gap is {{pl.gap|$}} and a ramped rep produces {{pl.perRep|$}}. Why are {{pl.reps}} hires not enough?',
      options: ['Ramped reps produce more than that', 'Quota already covers the gap', 'Attrition is counted twice', 'New hires are not ramped all year'], answer: 3,
      why: '{{pl.reps}} reps close the gap only if each produces a full year at ramped productivity; new hires ramp.',
      whyNot: { 0: 'The figure is the ramped productivity.', 1: 'Quota is not capacity.', 2: 'Nothing here counts attrition twice.' } },
    { id: 'AP1-06', lesson: 'ap1-2', level: 'Evaluate', stem: 'Leadership closes the gap by raising every quota by the shortfall. What is wrong?',
      options: ['Quotas cannot change during planning', 'The gap is moved to reps, not closed', 'Raising quota lowers the target', 'It double-counts the hires'], answer: 1,
      why: 'Raising quotas without a lever behind it shifts the gap onto reps.',
      whyNot: { 0: 'Quotas are set during planning.', 2: 'Quota does not change the target.', 3: 'No hires were added.' } },
    { id: 'AP1-07', lesson: 'ap1-3', level: 'Understand', stem: 'In the forecast process, what does RevOps own?',
      options: ['The final forecast call to the CEO', 'Which deals each rep commits', 'The board\'s revenue target for the year', 'Definitions, calendar, data and reports'], answer: 3,
      why: 'RevOps runs the machinery; sales leaders own the call.',
      whyNot: { 0: 'The call belongs to sales leadership.', 1: 'Reps and managers make commits.', 2: 'The board and CEO set the target.' } },
    { id: 'AP1-08', lesson: 'ap1-3', level: 'Evaluate', stem: 'What makes a forecast process improve over time?',
      options: ['More categories each year', 'Scoring accuracy by submitter and category', 'Weekly submissions in place of monthly ones', 'A new forecasting tool'], answer: 1,
      why: 'Accuracy tracked and reported back by submitter and category shows who and what to fix.',
      whyNot: { 0: 'More categories add noise.', 2: 'Frequency alone does not improve accuracy.', 3: 'A tool without scoring changes little.' } },
    { id: 'AP1-09', lesson: 'ap1-4', level: 'Evaluate', stem: 'Why change quotas mid-year only rarely?',
      options: ['Each change resets reps\' trust in the plan', 'Comp systems cannot be edited mid-year', 'Boards forbid mid-year changes', 'Quotas are fixed by law'], answer: 0,
      why: 'Frequent changes make reps doubt any plan, so change rarely and for a stated reason.',
      whyNot: { 1: 'Systems can be edited; trust is the cost.', 2: 'Boards do not forbid it.', 3: 'No law fixes quotas.' } },
    { id: 'AP1-10', lesson: 'ap1-4', level: 'Apply', stem: 'Halfway through the year the gap has grown. What should the board update show?',
      options: ['Only the latest forecast, with no history', 'Each rep\'s attainment against quota so far', 'The original plan, the latest view and what changed', 'Next year\'s target'], answer: 2,
      why: 'Original, latest and the bridge between them lets the board see what moved.',
      whyNot: { 0: 'The latest number alone hides what changed.', 1: 'Rep detail is not a board view.', 3: 'Next year is not the question.' } }
  ],
  cards: [
    { id: 'AP1C-01', front: 'Forrester\'s first planning step', back: 'Align with marketing, product and customer success on objectives and segment goals.' },
    { id: 'AP1C-02', front: 'What sales operations builds for the plan (Forrester)', back: 'A current-year performance analysis and a capacity and productivity model.' },
    { id: 'AP1C-03', front: 'Comp packages and attainment (Forrester survey)', back: 'Complete packages before the first month ends: 4% higher quota attainment.' },
    { id: 'AP1C-04', front: 'Top-down versus bottom-up', back: 'The board\'s target against capacity from reps, ramp, quota and attainment.' },
    { id: 'AP1C-05', front: 'Gap levers', back: 'Hires, productivity, price, retention, expansion: each with an amount and an owner.' },
    { id: 'AP1C-06', front: 'RevOps in the forecast', back: 'Owns definitions, calendar, data and reports; sales leaders own the call.' },
    { id: 'AP1C-07', front: 'Improving the forecast', back: 'Score accuracy by submitter and category, and report it back.' },
    { id: 'AP1C-08', front: 'Mid-year re-plan', back: 'Re-plan the levers; show original plan, latest view and what changed.' }
  ]
};
