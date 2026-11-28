// Deal desk and quote-to-cash (dd1), RevOps lane. Outline approved by Kristen Nov 28, 2026 (Phase 2 decisions 1 and 2).
// Pricing, order-to-cash and revenue recognition live in Going Concern; this deck links them. Every lesson paragraph ends
// with its tier. Numbers come from math/numbers.js (group dk). Questions are original.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp';
module.exports = {
  deck: { id: 'dd1', lane: 'revops', title: 'Deal desk and quote-to-cash', prefix: 'dd1', qPrefix: 'DD1', cPrefix: 'DD1C' },
  lessons: [
    { id: 'dd1-1', title: 'What a deal desk does', status: D, levels: [DIR, VP], sources: ['sfDealDesk'], links: [], body: [
      'Salesforce\'s deal desk article defines it as a cross-functional team that speeds up complex and non-standard deals from quote through cash. It sits between sales, marketing, accounting, operations and legal, and handles approvals and contract compliance. Standard deals often skip it. (Read, Salesforce)',
      'It is staffed from sales operations, finance and legal, sometimes marketing, and works with product and customer success. The article notes an outsourced desk may not know internal policies. (Read, Salesforce)',
      'The article recommends a desk for businesses with custom solutions, multi-tier pricing, high-stakes negotiations, strict compliance, long cycles or heavy cross-functional work, and says frequent order-form errors or approval delays matter more than team size. (Read, Salesforce)'
    ] },
    { id: 'dd1-2', title: 'Intake, review, approval, hand-off', status: D, levels: [DIR], sources: ['sfDealDesk'], links: [], body: [
      'Intake: reps submit requests through the CRM or CPQ, or through email, forms or tickets where integration is limited. (Read, Salesforce)',
      'Review: the desk checks pricing against current guidelines; finance checks pricing structure, discount thresholds and revenue impact; product confirms feasibility; legal reviews terms and risk. (Read, Salesforce)',
      'Approval: CRM or CPQ rules route requests, dashboards track status, the desk approves within its authority and escalates high-value or non-standard deals. Hand-off: terms and decisions are documented, the deal goes to post-sales teams, and closed deals are reviewed to improve the process. (Read, Salesforce)',
      'Set an SLA for the desk itself: response times, priority and escalation triggers, with exceptions written down for ramp deals and urgent cases. (Read, Salesforce)'
    ] },
    { id: 'dd1-3', title: 'The approval matrix and discount bands', status: D, levels: [DIR, VP], sources: ['sfDealDesk'], links: ['gc-pricing'], body: [
      'The Salesforce article gives no formal matrix; it describes a desk with a defined approval scope, escalation above it, priority by deal size, customer type and urgency, and pre-set approvals for key accounts on pre-negotiated terms. (Read, Salesforce)',
      'An invented matrix: reps may discount up to 10%, managers up to 20%, a VP up to 30%, and the CFO above that. A {{dk.list|$}} deal at {{dk.disc|%0}} off nets {{dk.net|$}} and needs the VP. (Inferred for the matrix; Computed)',
      'Bands work when they are published, enforced in the quoting tool and reported on. A matrix nobody checks becomes a list of who to ask at quarter end. (Inferred)'
    ] },
    { id: 'dd1-4', title: 'Non-standard terms and ramped deals', status: D, levels: [DIR, VP], sources: ['sfDealDesk'], links: ['gc-revrec'], body: [
      'Legal reviews contract terms, flags high-risk clauses and adjusts terms for regulation; non-standard channel deals need legal and finance together before close. (Read, Salesforce)',
      'Ramp deals need checking against several discount thresholds, the article notes. An invented three-year ramp of {{dk.y1|$}}, {{dk.y2|$}} and {{dk.y3|$}} has a total contract value of {{dk.tcv|$}} and an average annual value of {{dk.acv|$}}; the first year is {{dk.y1Disc|%0}} below that average. (Read, Salesforce; Computed)',
      'Definitions of ACV vary between companies, and how a ramp is recognized as revenue is an accounting question; Going Concern\'s revenue recognition deck covers it. (Inferred)'
    ] },
    { id: 'dd1-5', title: 'Hand-off to finance, and the desk\'s metrics', status: D, levels: [DIR, VP], sources: ['sfDealDesk'], links: ['gc-o2c'], body: [
      'The metrics the article lists: deal cycle time, response and resolution time, win rate, average deal size, time to quote, approval accuracy, and customer and team satisfaction. (Read, Salesforce)',
      'The hand-off is where quote-to-cash meets order-to-cash: the signed terms have to reach billing as written. Going Concern\'s order-to-cash deck covers quote, billing, receivables, collections and renewals. (Read, Salesforce, for documenting terms; Inferred for the rest)',
      'Track discount by month in the quarter. Discount that rises in the last weeks shows the desk is being used to buy deals, not to structure them. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'DD1-01', lesson: 'dd1-1', level: 'Remember', stem: 'How does Salesforce\'s article define a deal desk?',
      options: ['A tool that builds quotes from price books', 'A finance team that approves every discount on every deal', 'A cross-functional team for complex and non-standard deals', 'A legal review queue for contracts'], answer: 2,
      why: 'It is a cross-functional team that speeds complex and non-standard deals from quote through cash.',
      whyNot: { 0: 'That describes CPQ software.', 1: 'Standard deals often skip the desk; it is not finance alone.', 3: 'Legal is one part of it.' } },
    { id: 'DD1-02', lesson: 'dd1-1', level: 'Understand', stem: 'Which deals often skip the deal desk?',
      options: ['Standard deals on pre-approved terms', 'Multi-year deals of any size', 'Channel deals through partners', 'Deals larger than the rep\'s quota'], answer: 0,
      why: 'Standard deals with pre-approved terms may bypass the desk.',
      whyNot: { 1: 'Multi-year deals often need review.', 2: 'Non-standard channel deals need legal and finance.', 3: 'Size relative to quota is not the test.' } },
    { id: 'DD1-03', lesson: 'dd1-1', level: 'Evaluate', stem: 'What does the article say matters more than team size in deciding to set up a desk?',
      options: ['The number of products the company sells', 'Frequent order-form errors or approval delays', 'Having a CPQ tool already in place for quoting', 'The company\'s annual revenue'], answer: 1,
      why: 'The article says order-form errors or approval delays matter more than team size.',
      whyNot: { 0: 'Product count is not the stated test.', 2: 'A tool helps but is not the trigger.', 3: 'Revenue is not the stated test.' } },
    { id: 'DD1-04', lesson: 'dd1-2', level: 'Remember', stem: 'In the review step, what does finance check?',
      options: ['Product feasibility and delivery dates for the deal', 'Contract risk clauses', 'Pricing structure, discount thresholds and revenue impact', 'Which rep owns the account'], answer: 2,
      why: 'Finance verifies pricing structure, discount thresholds and revenue impact.',
      whyNot: { 0: 'Product confirms feasibility.', 1: 'Legal reviews terms and risk.', 3: 'Ownership is not a review item.' } },
    { id: 'DD1-05', lesson: 'dd1-2', level: 'Understand', stem: 'What happens to a deal above the desk\'s approval authority?',
      options: ['It is rejected', 'It is escalated to leadership', 'It waits for the next quarter', 'The rep signs it alone'], answer: 1,
      why: 'The desk approves within its authority and escalates high-value or non-standard deals.',
      whyNot: { 0: 'It is escalated, not rejected.', 2: 'Waiting a quarter is not the process.', 3: 'Reps do not approve their own exceptions.' } },
    { id: 'DD1-06', lesson: 'dd1-2', level: 'Apply', stem: 'Reps complain the desk is slow. What should the desk have set up?',
      options: ['An SLA with response times and escalation triggers', 'A rule that only managers may submit deal requests', 'Approval by email only', 'A longer intake form'], answer: 0,
      why: 'The article recommends SLAs with response times, priority and escalation triggers.',
      whyNot: { 1: 'Restricting submitters adds a hop.', 2: 'Email-only loses tracking.', 3: 'A longer form slows intake.' } },
    { id: 'DD1-07', lesson: 'dd1-3', level: 'Apply', stem: 'Reps to 10%, managers to 20%, VP to 30%, CFO above. A {{dk.list|$}} deal at {{dk.disc|%0}} off needs whom?',
      options: ['The rep', 'The manager', 'The CFO', 'The VP'], answer: 3,
      why: '{{dk.disc|%0}} is above 20% and within 30%, so the VP; the deal nets {{dk.net|$}}.',
      whyNot: { 0: 'Reps stop at 10%.', 1: 'Managers stop at 20%.', 2: 'The CFO is needed only above 30%.' } },
    { id: 'DD1-08', lesson: 'dd1-3', level: 'Remember', stem: 'What does the Salesforce article say about a formal approval matrix?',
      options: ['It gives a standard four-level matrix', 'It does not give one', 'It says matrices slow deals and should be dropped', 'It says the CFO approves every discount'], answer: 1,
      why: 'The article gives no formal matrix; it describes approval scope, escalation and pre-set approvals.',
      whyNot: { 0: 'There is no matrix in the article.', 2: 'It does not argue against matrices.', 3: 'It does not say the CFO approves everything.' } },
    { id: 'DD1-09', lesson: 'dd1-4', level: 'Apply', stem: 'A three-year ramp of {{dk.y1|$}}, {{dk.y2|$}}, {{dk.y3|$}}. What is the total contract value?',
      options: ['{{dk.acv|$}}', '{{dk.tcv|$}}', '$240,000', '$360,000'], answer: 1,
      why: '{{dk.y1|$}} + {{dk.y2|$}} + {{dk.y3|$}} = {{dk.tcv|$}}.',
      whyNot: { 0: 'That is the average per year.', 2: '$240,000 is three times the first year.', 3: '$360,000 is three times the last year.' } },
    { id: 'DD1-10', lesson: 'dd1-4', level: 'Analyze', stem: 'Why check a ramp deal against more than one discount threshold?',
      options: ['A ramp can hide a deep first-year discount', 'Ramps always need CFO approval', 'Ramps cannot be quoted in CPQ', 'Ramped deals are always sold through channel partners'], answer: 0,
      why: 'The first year here is {{dk.y1Disc|%0}} below the average, a discount the total hides.',
      whyNot: { 1: 'Approval depends on the bands, not on being a ramp.', 2: 'CPQ can quote ramps.', 3: 'Ramps are not tied to channel.' } },
    { id: 'DD1-11', lesson: 'dd1-5', level: 'Remember', stem: 'Which is one of the deal desk metrics the article lists?',
      options: ['Pipeline coverage', 'Marketing qualified leads', 'Net revenue retention', 'Time to quote'], answer: 3,
      why: 'Time to quote is on the list, with cycle time, response time, win rate, deal size, approval accuracy and satisfaction.',
      whyNot: { 0: 'Coverage is a forecasting measure.', 1: 'MQLs are a marketing measure.', 2: 'Retention is a customer success measure.' } },
    { id: 'DD1-12', lesson: 'dd1-5', level: 'Evaluate', stem: 'Average discount rises sharply in the last two weeks of every quarter. What does it suggest?',
      options: ['The desk is being used to buy deals', 'Buyers prefer to sign at quarter end', 'List prices are too low', 'The approval matrix is working'], answer: 0,
      why: 'Discount that climbs at quarter end points at the desk buying deals rather than structuring them.',
      whyNot: { 1: 'Timing preference does not explain deeper discounts.', 2: 'Low list prices would lower discounts, not raise them.', 3: 'A working matrix would hold the line.' } }
  ],
  cards: [
    { id: 'DD1C-01', front: 'Deal desk (Salesforce)', back: 'A cross-functional team that speeds complex and non-standard deals from quote through cash.' },
    { id: 'DD1C-02', front: 'Who staffs a deal desk', back: 'Sales operations, finance and legal, sometimes marketing; works with product and customer success.' },
    { id: 'DD1C-03', front: 'The four steps', back: 'Intake, review, approval, hand-off.' },
    { id: 'DD1C-04', front: 'Finance\'s part in review', back: 'Pricing structure, discount thresholds, revenue impact.' },
    { id: 'DD1C-05', front: 'The desk\'s own SLA', back: 'Response times, priority and escalation triggers; exceptions for ramp and urgent deals.' },
    { id: 'DD1C-06', front: 'Approval matrix', back: 'Discount bands by approver, published, enforced in the quoting tool and reported on.' },
    { id: 'DD1C-07', front: 'Ramp deals', back: 'Check each year against the bands; a ramp can hide a deep first-year discount.' },
    { id: 'DD1C-08', front: 'TCV versus average annual value', back: 'Total of all years; total ÷ years. ACV definitions vary by company.' },
    { id: 'DD1C-09', front: 'Deal desk metrics (Salesforce)', back: 'Cycle time, response time, win rate, deal size, time to quote, approval accuracy, satisfaction.' },
    { id: 'DD1C-10', front: 'Quarter-end discount creep', back: 'A sign the desk is buying deals rather than structuring them.' }
  ]
};
