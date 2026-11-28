// Churn analysis (ch1), Customer success lane. Outline approved by Kristen Nov 28, 2026 (Phase 3 decisions, all A).
// Every lesson paragraph ends with its tier. Numbers come from math/numbers.js (group cs). Churn and retention formulas
// live in Dry Run (Decision 22); this deck links them and works examples.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp';
module.exports = {
  deck: { id: 'ch1', lane: 'customer-success', title: 'Churn analysis', prefix: 'ch1', qPrefix: 'CH1', cPrefix: 'CH1C' },
  lessons: [
    { id: 'ch1-1', title: 'Logo churn and revenue churn', status: D, levels: [DIR, VP], sources: ['cmCohort'], links: ['dr-lc-07', 'dr-sm-05'], body: [
      'Logo churn counts customers; revenue churn counts dollars. Dry Run\'s cards define both, and note that customer counts weigh a small customer and a large one the same. (Relayed, Dry Run LC-07)',
      'An invented quarter: {{cs.custLost}} of {{cs.custStart}} customers left, {{cs.logo|%1}} logo churn, but they held {{cs.arrLost|$}} of {{cs.arrStart|$}} ARR, {{cs.rev|%0}} revenue churn. The leavers were smaller than average. (Computed)',
      'Report both. A board that sees only revenue churn can miss a small-customer problem that may spread to larger segments; one that sees only logo churn panics over accounts that barely move revenue. (Inferred)'
    ] },
    { id: 'ch1-2', title: 'Cohorts', status: D, levels: [DIR], sources: ['cmCohort'], links: [], body: [
      'ChartMogul groups customers into cohorts by the period in which they first became paying, and a customer stays in its first cohort even after expanding, churning or returning. (Read, ChartMogul)',
      'Its cohort reports include customer churn and retention, net MRR churn and net MRR retention. ChartMogul says cohorts show when in the lifecycle churn peaks, whether retention is improving, and how a release or campaign affected one group. (Read, ChartMogul)',
      'An invented cohort: {{cs.cohort}} customers start in January and {{cs.cohort3}} are still paying three months later, {{cs.ret3|%0}} retention. Read the same column across cohorts to see whether newer customers stay longer. (Computed; Inferred for the reading)'
    ] },
    { id: 'ch1-3', title: 'Gross and net retention', status: D, levels: [DIR, VP], sources: ['cmCohort'], links: ['dr-lc-05', 'dr-lc-06', 'dr-lc-08'], body: [
      'Gross retention leaves expansion out, so it shows what existing customers kept and cannot exceed 100%. Net retention adds expansion and reactivation, so it can. Net churn turns negative when existing customers grow faster than they leave. Dry Run\'s cards give the formulas and ChartMogul\'s examples. (Relayed, Dry Run LC-05, LC-06 and LC-08)',
      'Read the two together. High net retention with falling gross retention means a few customers are expanding while more are leaving: growth that hides a churn problem. (Inferred)'
    ] },
    { id: 'ch1-4', title: 'Monthly churn over a year', status: D, levels: [DIR], sources: ['cmCohort'], links: ['dr-sm-14'], body: [
      'Churn compounds. At {{cs.mo|%0}} a month with no new customers, {{cs.kept|%1}} of customers remain after twelve months, so the year loses {{cs.yr|%1}}, not {{cs.naive|%0}}. (Computed)',
      'State the period with every churn number. "Churn is {{cs.mo|%0}}" means one thing monthly and another annually, and teams mix them more often than they admit. (Inferred)'
    ] },
    { id: 'ch1-5', title: 'Why customers leave', status: D, levels: [DIR, VP], sources: ['cmCohort', 'gsHealth'], links: [], body: [
      'Record a reason for every churned account, from a short fixed list (no value seen, budget cut, acquired, moved to a competitor, champion left), plus a note. Free text alone cannot be counted. (Inferred)',
      'Look for the signals that came before the reasons: falling usage, an unanswered QBR invite, a sponsor who left. Those belong in the health score. (Inferred; Read, Gainsight, for the health score inputs)'
    ] }
  ],
  questions: [
    { id: 'CH1-01', lesson: 'ch1-1', level: 'Apply', stem: '{{cs.custLost}} of {{cs.custStart}} customers left, holding {{cs.arrLost|$}} of {{cs.arrStart|$}} ARR. What are logo and revenue churn?',
      options: ['{{cs.rev|%0}} logo and {{cs.logo|%1}} revenue', '{{cs.logo|%1}} logo and {{cs.rev|%0}} revenue', '{{cs.logo|%1}} for both', '{{cs.rev|%0}} for both'], answer: 1,
      why: '{{cs.custLost}} ÷ {{cs.custStart}} = {{cs.logo|%1}}; {{cs.arrLost|$}} ÷ {{cs.arrStart|$}} = {{cs.rev|%0}}.',
      whyNot: { 0: 'That swaps the two.', 2: 'Revenue churn uses dollars, not customers.', 3: 'Logo churn uses customers, not dollars.' } },
    { id: 'CH1-02', lesson: 'ch1-1', level: 'Analyze', stem: 'Logo churn is above revenue churn. What does that suggest about the leavers?',
      options: ['They were larger than average', 'They were mostly reactivations', 'They were smaller than average', 'They were all on annual plans'], answer: 2,
      why: 'A higher share of customers than of dollars left, so the leavers held less ARR each.',
      whyNot: { 0: 'Larger leavers would push revenue churn above logo churn.', 1: 'Reactivations are returns, not churn.', 3: 'Plan length does not follow from the gap.' } },
    { id: 'CH1-03', lesson: 'ch1-1', level: 'Evaluate', stem: 'Why show the board both logo and revenue churn?',
      options: ['Each hides problems the other shows', 'Boards require two numbers by law', 'Revenue churn is always wrong', 'Logo churn includes expansion'], answer: 0,
      why: 'Revenue churn can hide a small-customer problem; logo churn can overstate accounts that barely move revenue.',
      whyNot: { 1: 'No law requires it.', 2: 'Revenue churn is not wrong, just partial.', 3: 'Logo churn counts customers, not expansion.' } },
    { id: 'CH1-04', lesson: 'ch1-2', level: 'Remember', stem: 'How does ChartMogul assign a customer to a cohort?',
      options: ['By its current plan', 'By the period it first became paying', 'By the date of its most recent renewal', 'By its CSM'], answer: 1,
      why: 'Cohorts group customers by when they first became paying, and they stay there.',
      whyNot: { 0: 'Plans change; cohorts do not.', 2: 'Renewal date is not the cohort key.', 3: 'CSM is not the cohort key.' } },
    { id: 'CH1-05', lesson: 'ch1-2', level: 'Understand', stem: 'A January customer doubles its plan in June. Which cohort is it in?',
      options: ['It moves to a June cohort', 'It leaves the cohort analysis', 'January, still', 'Both cohorts, split by revenue'], answer: 2,
      why: 'ChartMogul keeps a customer in its first cohort even after expanding.',
      whyNot: { 0: 'Expansion does not move a customer.', 1: 'It stays in the analysis.', 3: 'A customer sits in one cohort.' } },
    { id: 'CH1-06', lesson: 'ch1-2', level: 'Apply', stem: '{{cs.cohort}} customers start in January; {{cs.cohort3}} still pay in April. What is three-month retention?',
      options: ['{{cs.ret3|%0}}', '{{cs.left3|%0}}', '{{cs.cohort3}} customers', '{{cs.lostN}} customers'], answer: 0,
      why: '{{cs.cohort3}} ÷ {{cs.cohort}} = {{cs.ret3|%0}}.',
      whyNot: { 1: 'That is the share that left.', 2: 'That is the count still paying, not a rate.', 3: 'That is the count that left.' } },
    { id: 'CH1-07', lesson: 'ch1-3', level: 'Understand', stem: 'Why can net retention exceed 100% while gross retention cannot?',
      options: ['Net retention counts new customers', 'Gross retention ignores churn', 'Net retention adds expansion', 'Gross retention uses logos'], answer: 2,
      why: 'Net adds expansion and reactivation; gross leaves them out.',
      whyNot: { 0: 'Neither counts new customers.', 1: 'Gross retention subtracts churn.', 3: 'Both are revenue measures here.' } },
    { id: 'CH1-08', lesson: 'ch1-3', level: 'Analyze', stem: 'Net retention rose while gross retention fell. What is happening?',
      options: ['Fewer customers are leaving', 'Prices fell across the board', 'New customers are churning less', 'A few expand while more leave'], answer: 3,
      why: 'Rising net with falling gross means expansion from some covers growing losses from others.',
      whyNot: { 0: 'Falling gross means more is leaving.', 1: 'Price cuts would lower net retention.', 2: 'New customers are outside both measures.' } },
    { id: 'CH1-09', lesson: 'ch1-4', level: 'Apply', stem: '{{cs.mo|%0}} of customers churn each month, with none added. What share is lost in a year?',
      options: ['{{cs.naive|%0}}', '{{cs.yr|%1}}', '{{cs.mo|%0}}', '{{cs.kept|%1}}'], answer: 1,
      why: '1 − {{cs.kept|%1}} kept = {{cs.yr|%1}} lost; monthly losses compound on a shrinking base.',
      whyNot: { 0: 'Twelve times the monthly rate ignores compounding.', 2: 'That is one month.', 3: 'That is the share kept.' } },
    { id: 'CH1-10', lesson: 'ch1-4', level: 'Evaluate', stem: 'A manager reports "churn is {{cs.mo|%0}}". What is the first question?',
      options: ['Which CSM owns it?', 'Is that gross or net?', 'Is it a cohort?', 'Over what period?'], answer: 3,
      why: 'A churn rate means little without its period; monthly and annual differ widely.',
      whyNot: { 0: 'Ownership comes after understanding the number.', 1: 'Worth asking, but the period changes the number most.', 2: 'Worth asking, but the period comes first.' } },
    { id: 'CH1-11', lesson: 'ch1-5', level: 'Apply', stem: 'How should churn reasons be recorded?',
      options: ['Free text only', 'Only for large accounts', 'Only when the customer explains', 'A short fixed list plus a note'], answer: 3,
      why: 'A fixed list can be counted; the note keeps the detail.',
      whyNot: { 0: 'Free text alone cannot be counted.', 1: 'Small accounts churn too.', 2: 'Silent churn still needs a reason.' } },
    { id: 'CH1-12', lesson: 'ch1-5', level: 'Analyze', stem: 'Churned accounts often had an unanswered QBR invite first. What should change?',
      options: ['Add QBR engagement to the health score', 'Stop sending QBR invites', 'Hold QBRs only in the quarter of renewal', 'Ask sales to run QBRs'], answer: 0,
      why: 'A signal that comes before churn belongs in the health score.',
      whyNot: { 1: 'The invite is not the cause.', 2: 'Waiting for renewal loses the warning.', 3: 'Who runs it does not use the signal.' } }
  ],
  cards: [
    { id: 'CH1C-01', front: 'Logo churn and revenue churn', back: 'Customers lost ÷ customers at start; ARR lost ÷ ARR at start.' },
    { id: 'CH1C-02', front: 'Logo churn above revenue churn means…', back: 'The customers who left were smaller than average.' },
    { id: 'CH1C-03', front: 'ChartMogul cohort', back: 'Customers grouped by the period they first became paying; they stay in it.' },
    { id: 'CH1C-04', front: 'What cohorts show (ChartMogul)', back: 'When churn peaks, whether retention improves, how a release or campaign changed one group.' },
    { id: 'CH1C-05', front: 'Gross retention', back: 'Leaves expansion out; cannot exceed 100% (formula in Dry Run LC-06).' },
    { id: 'CH1C-06', front: 'Net retention', back: 'Adds expansion and reactivation; can exceed 100% (formula in Dry Run LC-05).' },
    { id: 'CH1C-07', front: 'Net up, gross down', back: 'A few customers expand while more leave.' },
    { id: 'CH1C-08', front: '{{cs.mo|%0}} a month for a year', back: 'About {{cs.yr|%0}} lost, not {{cs.naive|%0}}: churn compounds.' },
    { id: 'CH1C-09', front: 'Every churn number needs…', back: 'Its period: monthly and annual differ widely.' },
    { id: 'CH1C-10', front: 'Recording churn reasons', back: 'A short fixed list plus a note, for every churned account.' }
  ]
};
