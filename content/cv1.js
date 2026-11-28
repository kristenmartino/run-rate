// CS coverage models and team design (cv1), Customer success lane. Outline approved by Kristen Nov 28, 2026 (Phase 3
// decisions, all A). Every lesson paragraph ends with its tier. Numbers come from math/numbers.js (group cs). RTN-5 links
// cv1-1.
'use strict';
const D = 'Draft', VP = 'vp';
module.exports = {
  deck: { id: 'cv1', lane: 'customer-success', title: 'CS coverage models and team design', prefix: 'cv1', qPrefix: 'CV1', cPrefix: 'CV1C' },
  lessons: [
    { id: 'cv1-1', title: 'Coverage models: high-touch, pooled and tech-touch', status: D, levels: [VP], sources: ['hsOnboarding', 'hsCsModel'], links: [], body: [
      'High-touch gives each account a named CSM; low-touch or pooled coverage shares a team across many accounts; tech-touch runs on automated email, in-product guides and help content. HubSpot ties the choice to product complexity, deal size and customer maturity. (Inferred for the three definitions; Read, HubSpot, for the factors)',
      'A HubSpot article seen only in search results puts high-touch at about 10 to 25 accounts per CSM and low-touch at 50 to 150. (Relayed, HubSpot)',
      'Most companies mix the three by segment, and tech-touch also runs underneath the human models: the largest customers still get the help center. (Inferred)'
    ] },
    { id: 'cv1-2', title: 'Accounts and ARR per CSM', status: D, levels: [VP], sources: ['gsRatio'], links: [], body: [
      'Gainsight\'s first findings from its own customers\' data: CSMs on accounts above $100,000 a year average {{cs.highAvg}} accounts each, on $10,000 to $100,000 accounts {{cs.midAvg}}, and below $10,000, {{cs.lowAvg}}. Median ARR per CSM is {{cs.arrCsm|$m}}, and the top quarter carry {{cs.arrTop|$m}} or more. (Read, Gainsight, Jul 29, 2022)',
      'These are initial findings from Gainsight users only, a vendor\'s sample, so treat them as a starting range rather than a standard. (Read, Gainsight; Inferred for the caution)',
      'An invented book: {{cs.smbAcc}} small accounts at {{cs.lowAvg}} per CSM needs {{cs.smbNeed}} CSMs, rounding up; {{cs.entAcc}} enterprise accounts at {{cs.highAvg}} per CSM needs {{cs.entNeed}}. (Computed)'
    ] },
    { id: 'cv1-3', title: 'Accounts or dollars?', status: D, levels: [VP], sources: ['gsRatio'], links: [], body: [
      'Account counts measure workload; ARR per CSM measures the money at stake. A {{cs.book|$m}} book needs {{cs.bookMed}} CSMs at the median ARR per CSM and {{cs.bookTop}} at the top-quarter figure. (Computed)',
      'Plan with both: accounts per CSM sets how many conversations a person can hold, and ARR per CSM tells finance what the team costs against what it protects. (Inferred)'
    ] },
    { id: 'cv1-4', title: 'CS operations', status: D, levels: [VP], sources: ['gsHealth'], links: [], body: [
      'A CS operations role owns the health score, the playbooks that fire on it, the renewal calendar and the reporting. Without it, every CSM builds a spreadsheet of their own. (Inferred)',
      'It is the CS counterpart of revenue operations, and the two should share one customer record and one definition of ARR. (Inferred)'
    ] },
    { id: 'cv1-5', title: 'Paying CSMs for retention', status: D, levels: [VP], sources: ['gsRenewal'], links: [], body: [
      'Tie part of CSM variable pay to gross retention or renewal rate for the book, so the team is paid for the outcome it controls most. (Inferred)',
      'Pay for license expansion only where the CSM owns it. In Gainsight\'s primer a renewals manager owns upsell and CSMs flag license needs, so license upsell pay goes to that manager; services the CSM sells can still carry a CSM commission. (Read, Gainsight, for the primer\'s split; Inferred for the pay rule)'
    ] }
  ],
  questions: [
    { id: 'CV1-01', lesson: 'cv1-1', level: 'Remember', stem: 'What does HubSpot tie the choice of CS model to?',
      options: ['Product complexity, deal size and customer maturity', 'The CSM\'s tenure and quota', 'The region where the customer has its headquarters office', 'Only the customer\'s industry'], answer: 0,
      why: 'HubSpot names product complexity, deal size and customer maturity.',
      whyNot: { 1: 'CSM tenure does not decide the model.', 2: 'Region is not one of HubSpot\'s factors.', 3: 'Industry alone is not HubSpot\'s rule.' } },
    { id: 'CV1-02', lesson: 'cv1-1', level: 'Understand', stem: 'In HubSpot\'s terms, what is tech-touch coverage?',
      options: ['A named CSM for each account', 'A shared team of CSMs across many accounts', 'Automated email, guides and help content', 'Sales covering renewals'], answer: 2,
      why: 'Tech-touch runs on automation and self-service content.',
      whyNot: { 0: 'That is high-touch.', 1: 'That is pooled or low-touch.', 3: 'That is a renewal owner choice, not a coverage model.' } },
    { id: 'CV1-03', lesson: 'cv1-1', level: 'Analyze', stem: 'Why does tech-touch also reach high-touch accounts?',
      options: ['High-touch CSMs are part-time', 'It runs underneath the human models', 'Large customers ask for less help', 'It replaces the CSM after a year'], answer: 1,
      why: 'Help content and in-product guides serve every customer, whatever human coverage they get.',
      whyNot: { 0: 'CSMs are not part-time by model.', 2: 'Large customers do not ask for less.', 3: 'It does not replace the CSM.' } },
    { id: 'CV1-04', lesson: 'cv1-2', level: 'Remember', stem: 'In Gainsight\'s findings, how many accounts do CSMs on accounts above $100,000 a year average?',
      options: ['{{cs.lowAvg}}', '{{cs.midAvg}}', '{{cs.highAvg}}', '{{cs.entAcc}}'], answer: 2,
      why: 'High-touch CSMs average {{cs.highAvg}} accounts.',
      whyNot: { 0: 'That is the low-touch average.', 1: 'That is the $10,000 to $100,000 average.', 3: 'That is not one of the findings.' } },
    { id: 'CV1-05', lesson: 'cv1-2', level: 'Apply', stem: '{{cs.smbAcc}} small accounts at {{cs.lowAvg}} per CSM. How many CSMs?',
      options: ['{{cs.smbFloor}}', '{{cs.lowAvg}}', '{{cs.smbWrong}}', '{{cs.smbNeed}}'], answer: 3,
      why: '{{cs.smbAcc}} ÷ {{cs.lowAvg}} is {{cs.smbCsm|2}}; round up to {{cs.smbNeed}}.',
      whyNot: { 0: 'Rounding down leaves accounts uncovered.', 1: 'That is the ratio, not the headcount.', 2: 'That uses the high-touch ratio.' } },
    { id: 'CV1-06', lesson: 'cv1-2', level: 'Evaluate', stem: 'How much weight should Gainsight\'s ratio findings carry?',
      options: ['A starting range from a vendor\'s sample', 'An industry standard to hit exactly', 'A legal staffing minimum', 'None; ratios cannot be measured'], answer: 0,
      why: 'They are initial findings from Gainsight users only.',
      whyNot: { 1: 'They are not a standard.', 2: 'They have no legal force.', 3: 'Ratios can be measured; these were.' } },
    { id: 'CV1-07', lesson: 'cv1-3', level: 'Apply', stem: 'A {{cs.book|$m}} book at a median {{cs.arrCsm|$m}} ARR per CSM. How many CSMs?',
      options: ['{{cs.bookTop}}', '{{cs.bookMed}}', '{{cs.bookFloor}}', '{{cs.bookSlip}}'], answer: 1,
      why: '{{cs.book|$m}} ÷ {{cs.arrCsm|$m}} rounds up to {{cs.bookMed}}.',
      whyNot: { 0: 'That uses the top-quarter figure.', 2: 'Rounding down leaves part of the book uncovered.', 3: 'That slips a decimal place in the ARR per CSM.' } },
    { id: 'CV1-08', lesson: 'cv1-3', level: 'Analyze', stem: 'Why plan CS headcount with both accounts and ARR per CSM?',
      options: ['Finance forbids using one alone', 'Accounts set workload; ARR sets money at stake', 'ARR per CSM already includes new business bookings', 'Account counts include churn'], answer: 1,
      why: 'One measures the conversations a CSM can hold; the other what the team protects.',
      whyNot: { 0: 'There is no such rule.', 2: 'ARR per CSM is existing customers.', 3: 'Counts are at a point in time.' } },
    { id: 'CV1-09', lesson: 'cv1-4', level: 'Understand', stem: 'What does a CS operations role own?',
      options: ['Customer contracts, legal terms and order form approvals', 'New business quotas', 'Health score, playbooks, renewal calendar, reporting', 'Product roadmap'], answer: 2,
      why: 'CS operations owns the systems and data the CSMs work from.',
      whyNot: { 0: 'Legal owns terms.', 1: 'Sales owns new business.', 3: 'Product owns the roadmap.' } },
    { id: 'CV1-10', lesson: 'cv1-4', level: 'Evaluate', stem: 'CS ops and RevOps report different ARR. What fixes it?',
      options: ['One customer record and one ARR definition', 'Each team keeps its own number and explains the gap', 'Report the higher figure', 'Average the two'], answer: 0,
      why: 'Shared records and definitions remove the disagreement at the source.',
      whyNot: { 1: 'Two numbers keep the problem.', 2: 'Picking the higher one hides it.', 3: 'Averaging hides it.' } },
    { id: 'CV1-11', lesson: 'cv1-5', level: 'Apply', stem: 'Which measure best ties CSM pay to what CSMs control?',
      options: ['New-logo bookings', 'Gross retention of the book', 'Company revenue for the whole year', 'Product releases'], answer: 1,
      why: 'Retention of the CSM\'s book is the outcome the CSM most controls.',
      whyNot: { 0: 'CSMs do not sell new logos.', 2: 'Company revenue is too far from the CSM.', 3: 'Releases are product\'s.' } },
    { id: 'CV1-12', lesson: 'cv1-5', level: 'Evaluate', stem: 'In the primer\'s model, who should earn commission on license upsell?',
      options: ['Every CSM equally', 'Support agents', 'The account executive on all accounts', 'The renewals and expansion manager'], answer: 3,
      why: 'Pay for expansion goes to whoever owns it; in the primer, that manager.',
      whyNot: { 0: 'CSMs flag needs; they do not own upsell there.', 1: 'Support does not own upsell.', 2: 'AEs keep only the largest accounts.' } }
  ],
  cards: [
    { id: 'CV1C-01', front: 'High-touch coverage', back: 'A named CSM for each account.' },
    { id: 'CV1C-02', front: 'Pooled or low-touch coverage', back: 'A shared CS team across many accounts.' },
    { id: 'CV1C-03', front: 'Tech-touch coverage', back: 'Automated email, in-product guides and help content.' },
    { id: 'CV1C-04', front: 'Choosing a model (HubSpot)', back: 'Product complexity, deal size, customer maturity.' },
    { id: 'CV1C-05', front: 'Accounts per CSM (Gainsight findings)', back: 'About {{cs.highAvg}} above $100K a year, {{cs.midAvg}} in between, {{cs.lowAvg}} below $10K.' },
    { id: 'CV1C-06', front: 'ARR per CSM (Gainsight findings)', back: 'Median {{cs.arrCsm|$m}}; top quarter {{cs.arrTop|$m}} or more.' },
    { id: 'CV1C-07', front: 'Accounts or dollars?', back: 'Both: accounts set workload, ARR sets money at stake.' },
    { id: 'CV1C-08', front: 'CS operations owns…', back: 'Health score, playbooks, renewal calendar, reporting.' },
    { id: 'CV1C-09', front: 'CSM variable pay', back: 'Tie part to gross retention of the book.' },
    { id: 'CV1C-10', front: 'Upsell pay', back: 'License upsell pay goes to whoever owns expansion.' }
  ]
};
