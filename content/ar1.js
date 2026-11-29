// Building the annual revenue plan (ar1), Chief Revenue Officer lane. Outline approved by Kristen Nov 29, 2026 (Phase 4).
// Every lesson paragraph ends with its tier. Numbers come from math/numbers.js (group cr). The Sales leadership lane's
// capacity deck (tq1), the RevOps lane's annual planning deck (ap1) and the capacity plan RTN-2 carry the mechanics; ar1 is
// the Chief Revenue Officer's version: the whole number across new, expansion and renewal, and the negotiation with the
// CEO and CFO. Board communication is Blast Radius's module; rc1-5 stands in and is referred to, not repeated.
'use strict';
const D = 'Draft', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'ar1', lane: 'chief-revenue-officer', title: 'Building the annual revenue plan', prefix: 'ar1', qPrefix: 'AR1', cPrefix: 'AR1C' },
  sources: {
    ar1a: ['OnlyCFO, Sales Capacity Model | Annual Planning (Part 2) (Nov 14, 2025)', 'https://www.onlycfo.io/p/sales-capacity-model-annual-planning', 'Read'],
    ar1b: ['Scale Venture Partners, M.G. Thibaut, Finance council: How to create an annual plan that actually works (2025)', 'https://www.scalevp.com/wp-content/uploads/2025/12/Finance-council_-How-to-create-an-annual-plan-that-actually-works-1.pdf', 'Read'],
    ar1c: ['Kellblog, Dave Kellogg, The Holy Grail of Enterprise Sales: Proving a Repeatable Sales Process (Jan 14, 2021)', 'https://www.kellblog.com/the-holy-grail-of-enterprise-sales-proving-a-repeatable-sales-process/', 'Read'],
    ar1d: ['Kellblog, Dave Kellogg, Lessons from Playing with a Simple Quota Attainment Model (Dec 14, 2023)', 'https://www.kellblog.com/lessons-from-playing-with-a-simple-quota-attainment-model/', 'Read'],
    ar1e: ['Kellblog, Dave Kellogg, Make a Plan That You Can Beat (Nov 5, 2014)', 'https://www.kellblog.com/make-a-plan-that-you-can-beat/', 'Read'],
    ar1f: ['Tomasz Tunguz, Predictability and ambition (Nov 26, 2012)', 'https://tomtunguz.com/predictability-and-ambition/', 'Read'],
    ar1g: ['Tomasz Tunguz, SaaS seasonality (Jan 9, 2014)', 'https://tomtunguz.com/saas-seasonality/', 'Read'],
    ar1h: ['Engineered.at, copy of Kellblog: How to present an operating plan to your board (Nov 23, 2022)', 'https://engineered.at/articles/how-to-present-an-operating-plan-to-your-board', 'Relayed']
  },
  lessons: [
    { id: 'ar1-1', title: 'From the board target to bookings: new, expansion and renewal', status: D, levels: [VP, C], sources: ['ar1a', 'ar1b'], links: ['dr-sm-13'], body: [
      'The board agrees an ending ARR or a growth rate; the Chief Revenue Officer turns it into bookings by motion. Scale Venture Partners\' finance deck runs the top-down chain from ARR through revenue, gross margin and burn to the expense envelope and headcount, then checks it bottom-up against sales capacity, the funnel and the hiring plan. (Read, Scale Venture Partners)',
      'An invented company starts the year at {{cr.start|$m}} of ARR and the board wants {{cr.end|$m}}, {{cr.growth|%0}} growth. It expects {{cr.churn|$m}} of churn and contraction, {{cr.churnpct|%0}} of starting ARR, so the plan must book {{cr.gross|$m}} of gross new ARR. With expansion planned at {{cr.expsh|%0}} of that, expansion is {{cr.exp|$m}} and new logo is {{cr.newlogo|$m}}. (Computed)',
      'Renewal is the same assumption seen from the other side. If {{cr.renbase|$m}} of contracts come up for renewal and all the churn lands there, {{cr.renewed|$m}} renews, a renewal rate of {{cr.renrate|%1}}. A renewal target and a churn assumption that do not agree are a plan that does not add up. (Computed for the rate; Inferred for the check)',
      'OnlyCFO gives new business to the Chief Revenue Officer through the sales capacity model and churn to customer success through its churn analysis. Expansion is often a joint target, sales is still held to total bookings, and every ARR line needs a named owner. (Read, OnlyCFO)'
    ] },
    { id: 'ar1-2', title: 'Capacity and productivity assumptions', status: D, levels: [VP, C], sources: ['ar1a', 'ar1b', 'ar1c'], links: [], body: [
      'Plan on productive capacity. OnlyCFO points out that raising quotas does not raise productivity, that ramp should start from your own history, and that any assumed improvement in ramp should be small and well argued. The capacity deck in the Sales leadership lane (tq1-1 and tq1-2) and the capacity plan RTN-2 work the mechanics through. (Read, OnlyCFO; Inferred for the pointers)',
      'Sources disagree on normal attrition. OnlyCFO calls about 30% a year normal for sales reps; Kellogg wants no more than 20% a year per hiring cohort. Scale Venture Partners suggests new reps may reach 25 to 50% of quota in their first three months. Use the company\'s own history and treat these as a range check. (Read, OnlyCFO, Kellogg and Scale Venture Partners; Inferred for the advice)',
      'Example: {{cr.aes}} ramped account executives produce {{cr.prod|$}} each, {{cr.ramped|$}} in all. {{cr.leavers}} are expected to leave at mid-year, losing {{cr.leaveloss|$}}. {{cr.hires}} first-quarter hires deliver {{cr.hireyr|%0}} of a ramped year, adding {{cr.hireadd|$}}. Capacity is {{cr.cap|$}} against the {{cr.newlogo|$}} new-logo target: {{cr.capgap|$}} to spare. (Computed)',
      'Kellogg\'s test: absent late hiring or surprise attrition, about 80% of notional sales capacity should roughly equal the operating plan. Notional capacity counts every seat at full productivity for the year; the example above is already net of ramp and attrition, so it is a different number. Run his test on the notional figure. A plan that lands only if every hire starts on time and every rep stays has no room for the year as it happens. (Read, Kellogg; Inferred for the last three sentences)'
    ] },
    { id: 'ar1-3', title: 'Plan against stretch, and how much stretch is sane', status: D, levels: [C], sources: ['ar1e', 'ar1f', 'ar1c', 'ar1d'], links: [], body: [
      'Tunguz describes two plans: a board plan held at about 90% confidence, which management commits to and is judged against, and a company plan at about 70% confidence that rolls up team goals and stretches. He notes Apple runs a third, a street plan, at about 99%. (Read, Tunguz)',
      'Kellogg\'s rule is to make a plan you can beat. His team at MarkLogic made plan in about 90% of 24 quarters. He advises settling growth disagreements in planning, before missed quarters, and setting revenue first with expenses following from it. (Read, Kellogg)',
      'Quotas sit above the plan as a cushion. Kellogg puts the typical over-assignment cushion at around 20% in 2021 and describes 20 to 30% in 2023. A 20% cushion on this plan\'s new logo means {{cr.quota|$}} of quota. Over-assignment is covered in the capacity deck (tq1-6). (Read, Kellogg; Computed for the quota)',
      'A {{cr.stretch|%0}} stretch on new logo is {{cr.stplan|$}}, {{cr.stgap|$}} above capacity. At {{cr.hireyr|%0}} of a ramped year, that takes {{cr.sthires}} more first-quarter hires; counting them as fully ramped would suggest {{cr.sthiresw}}. A sane stretch is one the company can still hire, ramp and fund this year. (Computed; Inferred for the test)'
    ] },
    { id: 'ar1-4', title: 'Seasonality and phasing by quarter', status: D, levels: [VP, C], sources: ['ar1a', 'ar1g'], links: [], body: [
      'OnlyCFO says enterprise software books 60% or more in the second half, weighted to the fourth quarter and to January for companies with that fiscal year-end. He warns against counting buying-cycle seasonality and rep ramp timing on top of each other, since both push bookings later. (Read, OnlyCFO)',
      'Tunguz found public SaaS revenue only mildly seasonal in 2014, with the fourth quarter about 28% above the first on average. Recurring revenue smooths the quarters; bookings, which are new contracts, are lumpier. (Read, Tunguz; Inferred for bookings)',
      'Phase the {{cr.newlogo|$m}} new-logo plan {{cr.q1s|%0}}, {{cr.q2s|%0}}, {{cr.q3s|%0}} and {{cr.q4s|%0}}: {{cr.q1|$}}, {{cr.q2|$}}, {{cr.q3|$}} and {{cr.q4|$}}, with {{cr.h2|%0}} in the second half. A first quarter of {{cr.q1act|$}} is {{cr.q1phase|%0}} of the phased plan and {{cr.q1even|%0}} of an even split of {{cr.even|$}}. (Computed)',
      'Phase from your own bookings history and the hiring dates. The board judges each quarter against the phased number, so an even split manufactures a first-quarter miss. (Inferred)'
    ] },
    { id: 'ar1-5', title: 'Sign-off with finance, and what the board sees', status: D, levels: [C], sources: ['ar1b', 'ar1e', 'ar1h'], links: ['gc-ma'], body: [
      'Scale Venture Partners frames planning as an eight-week sprint that starts in the fourth quarter for a January start: frame the goals and trade-offs, build the model top-down and check it bottom-up, then align. Sign-off runs from executive alignment through model review to board approval, with a preview for key board members and downside scenarios with a contingency. (Read, Scale Venture Partners)',
      'Its list of common pitfalls: overestimating ramp or sales productivity, assuming bookings growth with no go-to-market inputs behind it, ignoring churn or overestimating expansion, missing the lag from bookings to recognized revenue, and having no contingency plan. (Read, Scale Venture Partners)',
      'A copy of a Kellogg post shows the plan to the board on two slides: an ARR leaky bucket with new ARR, new logo plus expansion, against churn; and a SaaS profit and loss with gross margin, CAC ratio, Rule of 40 and ending cash, across baseline, growth and profit scenarios. The board revenue slides are in the operating cadence deck (rc1-5). (Relayed, Kellogg via Engineered.at; Inferred for the pointer)',
      'With the CEO and CFO, the Chief Revenue Officer brings capacity and names which levers close any gap; the annual planning deck (ap1-2) lists them. When the revenue number is out of reach, Kellogg advises arguing for a different profit goal. (Read, Kellogg, for the advice; Inferred for the rest)'
    ] }
  ],
  questions: [
    { id: 'AR1-01', lesson: 'ar1-1', level: 'Apply', stem: 'ARR is {{cr.start|$m}} and the board wants {{cr.end|$m}} next year, with {{cr.churn|$m}} of churn expected. How much gross new ARR must the plan book?',
      options: ['{{cr.net|$m}}, the gap between the two ARR figures', '{{cr.gross|$m}}, the gap plus the expected churn', '{{cr.end|$m}}, the whole target booked again from zero', '{{cr.newlogo|$m}}, the new-logo share of the total'], answer: 1,
      why: 'Net new ARR is the gap; churn must be replaced too, so gross new ARR is the gap plus churn.',
      whyNot: { 0: 'That is net new ARR; it forgets the churn that has to be replaced.', 2: 'Existing ARR that renews does not have to be booked again as new.', 3: 'That is one part of gross new ARR after expansion is split out.' } },
    { id: 'AR1-02', lesson: 'ar1-1', level: 'Apply', stem: 'Gross new ARR needed is {{cr.gross|$m}} and expansion is planned at {{cr.expsh|%0}} of it. What is the new-logo target?',
      options: ['{{cr.exp|$m}}, the expansion share of the bookings', '{{cr.newnet|$}}, from the net change in ARR', '{{cr.newlogo|$m}}', '{{cr.gross|$m}}, since expansion belongs to customer success'], answer: 2,
      why: 'New logo is gross new ARR less the expansion share.',
      whyNot: { 0: 'That is the expansion share.', 1: 'Splitting net new ARR leaves out the churn that must be replaced.', 3: 'Expansion is still part of gross new ARR, whoever carries it.' } },
    { id: 'AR1-03', lesson: 'ar1-1', level: 'Understand', stem: 'In OnlyCFO\'s split of the ARR plan, who usually owns the churn number?',
      options: ['Customer success, through its churn analysis', 'The Chief Revenue Officer, through the capacity model', 'Finance, as part of the company expense envelope', 'Marketing, through the pipeline it builds for sales'], answer: 0,
      why: 'OnlyCFO gives churn to customer success and new business to the Chief Revenue Officer through the capacity model.',
      whyNot: { 1: 'The capacity model carries new business.', 2: 'Finance sets the expense envelope; churn sits with customer success.', 3: 'Pipeline feeds new business.' } },
    { id: 'AR1-04', lesson: 'ar1-2', level: 'Apply', stem: '{{cr.aes}} ramped reps produce {{cr.prod|$}} each; {{cr.leavers}} leave at mid-year and {{cr.hires}} first-quarter hires deliver {{cr.hireyr|%0}} of a ramped year. What capacity should the plan use?',
      options: ['{{cr.capfull|$}}, every head at full output', '{{cr.capnoattr|$}}, hires added and nobody leaving', '{{cr.ramped|$}}, the ramped team alone', '{{cr.cap|$}}'], answer: 3,
      why: 'Ramped output, less half a year for each leaver, plus each hire at their first-year share.',
      whyNot: { 0: 'New hires are not ramped and leavers stop producing.', 1: 'It leaves out the half year lost to each leaver.', 2: 'It leaves out the hires and the leavers.' } },
    { id: 'AR1-05', lesson: 'ar1-2', level: 'Evaluate', stem: 'A VP proposes raising every quota to close the gap between capacity and the target. What is the main problem?',
      options: ['Quota changes have to wait until the second half', 'Higher quotas add no productive capacity to the team', 'Reps always sell less once their quotas go up', 'Finance cannot count quota until it is attained'], answer: 1,
      why: 'Capacity comes from reps, ramp and productivity; a bigger quota changes none of them.',
      whyNot: { 0: 'The change adds no capacity at any point in the year.', 2: 'There is no such rule; the problem is that capacity is unchanged.', 3: 'True but beside the point: the plan still lacks capacity.' } },
    { id: 'AR1-06', lesson: 'ar1-2', level: 'Analyze', stem: 'Two sources give different normal rep attrition: about 30% a year and at most 20% per cohort. How should the plan set its assumption?',
      options: ['From its own history, using both as a range check', 'At zero, since leavers are replaced as soon as they go', 'At 30%, since the higher figure is always the safer one', 'At 20%, since that figure comes from enterprise software'], answer: 0,
      why: 'The two figures disagree; the company\'s own attrition history is the better base, checked against both.',
      whyNot: { 1: 'Replacements start at the bottom of the ramp, so output is still lost.', 2: 'Too high an assumption over-hires and overstates cost.', 3: 'One source is not a reason to ignore the company\'s own data.' } },
    { id: 'AR1-07', lesson: 'ar1-3', level: 'Remember', stem: 'In Tunguz\'s two-plan approach, which plan goes to the board?',
      options: ['The stretch plan, at about 70% confidence', 'A street plan, at about 99% confidence', 'The conservative plan, at about 90% confidence', 'Whichever plan the team goals roll up into'], answer: 2,
      why: 'Tunguz holds the board plan at about 90% confidence; it is what management is judged against.',
      whyNot: { 0: 'The 70% plan is the company plan for employees.', 1: 'The street plan is the Apple example for investors.', 3: 'Team goals roll up into the stretch plan.' } },
    { id: 'AR1-08', lesson: 'ar1-3', level: 'Apply', stem: 'Capacity is {{cr.cap|$}} and the CEO wants the {{cr.newlogo|$}} plan stretched {{cr.stretch|%0}}. Hires deliver {{cr.hireyr|%0}} of a ramped {{cr.prod|$}} in year one. How many extra first-quarter hires close the gap?',
      options: ['{{cr.sthiresw}}, counting each hire as fully ramped', 'None, because the quotas can absorb the stretch', '{{cr.hires}}, the number the hiring plan already holds', '{{cr.sthires}}'], answer: 3,
      why: 'The gap is {{cr.stgap|$}}; each hire adds {{cr.hireyr|%0}} of {{cr.prod|$}} this year, so round up to {{cr.sthires}}.',
      whyNot: { 0: 'First-year hires produce only part of a ramped year.', 1: 'Quota adds no capacity.', 2: 'Those hires are already counted in capacity.' } },
    { id: 'AR1-09', lesson: 'ar1-4', level: 'Apply', stem: 'The {{cr.newlogo|$}} plan is phased {{cr.q1s|%0}} in the first quarter, which closes at {{cr.q1act|$}}. How should the quarter be reported?',
      options: ['Slightly ahead of the phased plan for the quarter', 'Well behind, at {{cr.q1even|%0}} of a quarter\'s share', 'On track only if the second quarter matches it', 'Behind, since each quarter should carry a quarter of the year'], answer: 0,
      why: 'The phased first-quarter plan is {{cr.q1|$}}, so {{cr.q1act|$}} is {{cr.q1phase|%0}} of it.',
      whyNot: { 1: 'That compares with an even split the plan did not use.', 2: 'The second quarter has its own phased number.', 3: 'The plan is phased, so an even split is the wrong yardstick.' } },
    { id: 'AR1-10', lesson: 'ar1-4', level: 'Understand', stem: 'Why does OnlyCFO warn against stacking buying-cycle seasonality on top of rep ramp timing?',
      options: ['Ramp matters only for renewals, which are not seasonal', 'Seasonality applies to revenue and never to bookings', 'Both push bookings later, so using both double-counts', 'Boards reject phased plans that are built from two inputs'], answer: 2,
      why: 'Each effect already pushes bookings toward the back of the year; adding both overstates the shift.',
      whyNot: { 0: 'Ramp affects new-business reps most.', 1: 'Bookings are the more seasonal of the two.', 3: 'There is no such board rule.' } },
    { id: 'AR1-11', lesson: 'ar1-5', level: 'Remember', stem: 'Which of these does Scale Venture Partners list as a common annual planning pitfall?',
      options: ['Starting the plan in the fourth quarter of the year', 'Previewing the plan with key board members first', 'Modeling revenue top-down and checking it bottom-up', 'Overestimating ramp speed or sales productivity'], answer: 3,
      why: 'Overestimating ramp or productivity is first on its pitfall list.',
      whyNot: { 0: 'It recommends starting in the fourth quarter.', 1: 'It recommends the preview.', 2: 'It recommends both views.' } },
    { id: 'AR1-12', lesson: 'ar1-5', level: 'Evaluate', stem: 'The CFO\'s expense envelope assumes a new-logo number the capacity model cannot reach. What does Kellogg advise?',
      options: ['Accept it and close the gap with over-assignment', 'Argue for a different profit goal during planning', 'Agree now and revisit the number at mid-year', 'Raise the bookings target so the expenses can stay'], answer: 1,
      why: 'When the revenue target is too high, Kellogg says to argue for a different profit goal, and to have the argument in planning.',
      whyNot: { 0: 'Over-assignment is a cushion above plan; it adds no capacity.', 2: 'He says to settle it in planning, before quarters are missed.', 3: 'He warns against inflating bookings to justify expenses.' } }
  ],
  cards: [
    { id: 'AR1C-01', front: 'Gross new ARR the plan must book', back: 'Target ending ARR less starting ARR, plus expected churn and contraction.' },
    { id: 'AR1C-02', front: 'Three motions in the number', back: 'New logo and expansion add ARR; renewal keeps it. Churn and renewal are one assumption.' },
    { id: 'AR1C-03', front: 'Who owns which ARR line (OnlyCFO)', back: 'New business: Chief Revenue Officer. Churn: customer success. Expansion: often joint. Every line has an owner.' },
    { id: 'AR1C-04', front: 'Productive capacity', back: 'Plan on reps, ramp and history; raising quota adds no capacity (OnlyCFO).' },
    { id: 'AR1C-05', front: 'Rep attrition benchmarks', back: 'About 30% a year normal (OnlyCFO); at most 20% per cohort (Kellogg). Use your own history.' },
    { id: 'AR1C-06', front: 'Two plans (Tunguz)', back: 'Board plan at about 90% confidence; company stretch plan at about 70%.' },
    { id: 'AR1C-07', front: 'Over-assignment cushion (Kellogg)', back: 'Around 20% above plan; 20 to 30% in his 2023 post.' },
    { id: 'AR1C-08', front: 'A sane stretch', back: 'One the company can still hire, ramp and fund in the year.' },
    { id: 'AR1C-09', front: 'Phasing', back: 'From your own bookings history and hiring dates; enterprise software books 60%+ in the second half (OnlyCFO).' },
    { id: 'AR1C-10', front: 'Planning pitfalls (Scale Venture Partners)', back: 'Fast ramp, bookings with no go-to-market inputs, ignored churn, the bookings-to-revenue lag, no contingency.' }
  ]
};
