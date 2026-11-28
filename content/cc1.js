// The Chief Customer Officer (cc1), Customer success lane. Outline approved by Kristen Nov 28, 2026 (Phase 3 decisions,
// all A). Every lesson paragraph ends with its tier. Naming rule: CCO is a colliding acronym (compliance, communication,
// commercial, client), so it appears only in brackets after the full title.
'use strict';
const D = 'Draft', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'cc1', lane: 'customer-success', title: 'The Chief Customer Officer', prefix: 'cc1', qPrefix: 'CC1', cPrefix: 'CC1C' },
  lessons: [
    { id: 'cc1-1', title: 'What the Chief Customer Officer owns', status: D, levels: [VP, C], sources: ['ttCco'], links: [], body: [
      'TechTarget lists the Chief Customer Officer (CCO)\'s responsibilities as customer research, customer experience metrics, retention, getting more value from the existing base, voice-of-the-customer programs, joining up channels, leading support and success teams, and showing the return on customer experience work. (Read, TechTarget, Jan 25, 2023)',
      'The same letters stand for chief compliance, communication, commercial or client officer, so check which one a job posting means before preparing. (Read, TechTarget)',
      'The common thread is one executive accountable for the customer after the sale, with retention as the number the board watches. (Inferred)'
    ] },
    { id: 'cc1-2', title: 'Where the role reports', status: D, levels: [VP, C], sources: ['ttCco'], links: [], body: [
      'TechTarget describes three reporting lines: to the Chief Marketing Officer when marketing owns customer experience, to the head of a business unit, or to the CEO or COO when customer success stands alone. (Read, TechTarget)',
      'The article is unclear on level: it calls the role C-suite and also says it may report to another executive. Read the title in a posting together with its reporting line. (Read, TechTarget; Inferred for the advice)',
      'The reporting line shows what the company wants: under marketing, experience and brand; under the CEO, retention as an equal to new business. (Inferred)'
    ] },
    { id: 'cc1-3', title: 'Beside the Chief Revenue Officer', status: D, levels: [VP, C], sources: ['ttCco'], links: [], body: [
      'Where both exist, the Chief Revenue Officer (CRO) usually owns new business and the revenue number, and the Chief Customer Officer owns retention and the customer experience. Who owns expansion is the line to settle first. (Inferred)',
      'Some companies put customer success under the Chief Revenue Officer, so one leader owns the whole number from first deal to renewal; the risk is that new business crowds out retention in a hard quarter. (Inferred)'
    ] },
    { id: 'cc1-4', title: 'The first 90 days', status: D, levels: [C], sources: ['ttCco'], links: [], body: [
      'Start with the numbers the board will ask about: gross and net retention, churn by segment, and the renewals due in the next two quarters. (Inferred)',
      'Then meet the largest customers and the ones at risk, and agree with the Chief Revenue Officer who owns expansion before the first quarter closes. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'CC1-01', lesson: 'cc1-1', level: 'Remember', stem: 'Which responsibility does TechTarget list for a Chief Customer Officer?',
      options: ['Setting new-logo quotas', 'Running the general ledger and close', 'Voice-of-the-customer programs', 'Owning the product roadmap'], answer: 2,
      why: 'Voice-of-the-customer programs are on TechTarget\'s list.',
      whyNot: { 0: 'New-logo quotas sit with sales.', 1: 'The ledger is finance.', 3: 'The roadmap is product.' } },
    { id: 'CC1-02', lesson: 'cc1-1', level: 'Understand', stem: 'A posting uses only the three-letter abbreviation. Why check what it means?',
      options: ['Other chiefs use the same letters', 'The role is always part-time', 'The title is never a C-suite role', 'Recruiters avoid full titles by law'], answer: 0,
      why: 'TechTarget notes the same letters stand for chief compliance, communication, commercial or client officer.',
      whyNot: { 1: 'Nothing suggests part-time.', 2: 'It can be C-suite.', 3: 'There is no such law.' } },
    { id: 'CC1-03', lesson: 'cc1-1', level: 'Analyze', stem: 'Which number is the Chief Customer Officer\'s board likely to watch most?',
      options: ['Marketing qualified leads', 'Retention', 'Gross margin', 'Headcount'], answer: 1,
      why: 'The role is accountable for customers after the sale, so retention is the headline number.',
      whyNot: { 0: 'Leads are marketing\'s.', 2: 'Margin is finance\'s.', 3: 'Headcount is an input.' } },
    { id: 'CC1-04', lesson: 'cc1-2', level: 'Remember', stem: 'When does TechTarget say the role reports to the Chief Marketing Officer?',
      options: ['When it is a new company', 'When sales owns renewals', 'When finance runs billing and collections', 'When marketing owns customer experience'], answer: 3,
      why: 'TechTarget ties that line to marketing owning customer experience.',
      whyNot: { 0: 'Company age is not the condition.', 1: 'Renewal ownership is not the condition.', 2: 'Billing is not the condition.' } },
    { id: 'CC1-05', lesson: 'cc1-2', level: 'Understand', stem: 'When does the role report to the CEO or COO?',
      options: ['When customer success stands alone', 'When the company has just gone public', 'When support is outsourced', 'Always'], answer: 0,
      why: 'TechTarget gives that line when customer success is its own function.',
      whyNot: { 1: 'Listing status is not the condition.', 2: 'Outsourcing is not the condition.', 3: 'TechTarget gives three possible lines.' } },
    { id: 'CC1-06', lesson: 'cc1-2', level: 'Evaluate', stem: 'Two postings both say Chief Customer Officer. How do you compare the jobs?',
      options: ['By the title alone', 'By the reporting line beside the title', 'By the salary band listed in each posting', 'By the office location'], answer: 1,
      why: 'The level and remit vary; the reporting line shows what the company wants from the role.',
      whyNot: { 0: 'The same title covers different roles.', 2: 'Pay alone misses the remit.', 3: 'Location does not show the remit.' } },
    { id: 'CC1-07', lesson: 'cc1-3', level: 'Analyze', stem: 'Both a Chief Revenue Officer (CRO) and a Chief Customer Officer exist. Which line should be settled first?',
      options: ['Who owns marketing events', 'Who owns support tooling', 'Who owns expansion', 'Who owns hiring'], answer: 2,
      why: 'Expansion sits between new business and retention, so it is the first overlap.',
      whyNot: { 0: 'Events are marketing\'s.', 1: 'Tooling follows ownership.', 3: 'Hiring is shared and secondary.' } },
    { id: 'CC1-08', lesson: 'cc1-3', level: 'Evaluate', stem: 'What is the main risk of putting customer success under the Chief Revenue Officer (CRO)?',
      options: ['Renewals stop being forecast', 'New business crowds out retention', 'Marketing loses its budget', 'Support costs double'], answer: 1,
      why: 'In a hard quarter, one leader owning both may favor the new-business number.',
      whyNot: { 0: 'Renewals are still forecast.', 2: 'Marketing budget is unaffected.', 3: 'No cost change follows.' } },
    { id: 'CC1-09', lesson: 'cc1-4', level: 'Apply', stem: 'What should a new Chief Customer Officer look at first?',
      options: ['Retention, churn by segment and near renewals', 'Office layout', 'Brand guidelines', 'Next year\'s product roadmap and its release dates'], answer: 0,
      why: 'These are the numbers the board will ask about.',
      whyNot: { 1: 'Layout is not a customer number.', 2: 'Brand is marketing\'s.', 3: 'The roadmap is product\'s.' } },
    { id: 'CC1-10', lesson: 'cc1-4', level: 'Apply', stem: 'Which customers should a new Chief Customer Officer meet first?',
      options: ['The newest small accounts', 'Only reference customers', 'Customers chosen by sales', 'The largest and those at risk'], answer: 3,
      why: 'The largest and at-risk accounts carry the most retention at stake.',
      whyNot: { 0: 'They carry least at stake.', 1: 'References are the happiest customers, so they show the least risk.', 2: 'Sales picks for new business; this is about retention.' } }
  ],
  cards: [
    { id: 'CC1C-01', front: 'Chief Customer Officer (CCO) responsibilities (TechTarget)', back: 'Customer research, CX metrics, retention, value from the base, voice of the customer, support and success teams.' },
    { id: 'CC1C-02', front: 'Other titles abbreviated like Chief Customer Officer (CCO)', back: 'Chief compliance, communication, commercial or client officer.' },
    { id: 'CC1C-03', front: 'Reports to the Chief Marketing Officer when…', back: 'Marketing owns customer experience.' },
    { id: 'CC1C-04', front: 'Reports to the CEO or COO when…', back: 'Customer success stands alone.' },
    { id: 'CC1C-05', front: 'Comparing two postings', back: 'Read the reporting line beside the title.' },
    { id: 'CC1C-06', front: 'Chief Revenue Officer (CRO) and Chief Customer Officer overlap', back: 'Settle who owns expansion first.' },
    { id: 'CC1C-07', front: 'CS under the Chief Revenue Officer (CRO): the risk', back: 'New business crowds out retention in a hard quarter.' },
    { id: 'CC1C-08', front: 'First 90 days', back: 'Retention numbers, near renewals, the largest and at-risk customers, the expansion split.' }
  ]
};
