// Renewals and expansion (rn1), Customer success lane. Outline approved by Kristen Nov 28, 2026 (Phase 3 decisions,
// all A). Every lesson paragraph ends with its tier. Numbers come from math/numbers.js (group cs). Pricing and
// order-to-cash live in Going Concern; MRR movement definitions live in Dry Run.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp';
module.exports = {
  deck: { id: 'rn1', lane: 'customer-success', title: 'Renewals and expansion', prefix: 'rn1', qPrefix: 'RN1', cPrefix: 'RN1C' },
  lessons: [
    { id: 'rn1-1', title: 'Start the renewal early', status: D, levels: [DIR], sources: ['gsRenewal'], links: ['gc-o2c'], body: [
      'In Gainsight\'s own process, described in its renewals primer, the renewals and expansion manager gets a task 90 days before each renewal, the team reviews renewal strategy every week, and the manager checks the customer\'s full record before each call. (Read, Gainsight)',
      'The primer keeps a success plan for every customer and uses progress against it in the renewal conversation to show return on investment. (Read, Gainsight)',
      'Ninety days is when the work starts, not when risk first appears. Risk that is visible at 90 days was usually visible earlier, in usage, sponsor changes or support history, which is what the health score is for. (Inferred)'
    ] },
    { id: 'rn1-2', title: 'Who owns renewal and expansion', status: D, levels: [DIR, VP], sources: ['gsRenewal'], links: [], body: [
      'In the primer, a renewals and expansion manager who reports into customer success owns both renewals and upsell. CSMs focus on helping customers get value, tell that manager when another group could use licenses, and sell one-time and managed services. (Read, Gainsight)',
      'The exception: account executives keep the largest accounts, where selling into a new division looks like new business. (Read, Gainsight)',
      'Other companies give renewals to account management or to the account executive. Whatever the split, write it down per segment so a renewal never has two owners or none. (Inferred)'
    ] },
    { id: 'rn1-3', title: 'Paying for expansion', status: D, levels: [DIR, VP], sources: ['gsRenewal'], links: [], body: [
      'The primer sets the upsell quota as the variable pay allocated to upsell divided by the new-business commission rate, so upsell pays the same rate as new business. Accelerators raise the rate once quota is passed, and again at 150% of quota. (Read, Gainsight)',
      'An invented example: {{cs.upVar|$}} of variable pay on upsell at a {{cs.upRate|%0}} commission rate gives an upsell quota of {{cs.upQuota|$}}. (Computed)'
    ] },
    { id: 'rn1-4', title: 'Price at renewal', status: D, levels: [DIR, VP], sources: ['gsRenewal'], links: ['gc-pricing'], body: [
      'A renewal is a chance to move price: a contractual uplift, a move to current list price, or a new package. An invented {{cs.renew|$}} renewal with a {{cs.uplift|%0}} uplift renews at {{cs.renewNew|$}}. (Computed; Inferred for the options)',
      'Raise price only on accounts that see value, and say what the increase pays for. An uplift on an account at risk can turn a renewal into a churn. Pricing strategy itself lives in Going Concern\'s pricing deck. (Inferred)'
    ] },
    { id: 'rn1-5', title: 'Expansion, contraction and churn', status: D, levels: [DIR], sources: ['gsRenewal'], links: ['dr-lc-03', 'dr-lc-04'], body: [
      'Every change in an existing customer\'s recurring revenue is expansion, contraction, churn or reactivation; Dry Run\'s lifecycle cards give ChartMogul\'s definitions, including when a cancellation counts as contraction and when as churn: cancelling one of several subscriptions is contraction, cancelling the last one is churn. (Relayed, Dry Run LC-03 and LC-04)',
      'Report renewals as dollars renewed, dollars expanded and dollars lost, not only as a renewal rate. A 95% renewal rate can hide a large account that downgraded by half. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'RN1-01', lesson: 'rn1-1', level: 'Remember', stem: 'In Gainsight\'s primer, when does the renewals manager get the renewal task?',
      options: ['90 days before the renewal', '30 days before the renewal', 'On the renewal date', 'A year before the renewal'], answer: 0,
      why: 'The renewals and expansion manager receives a task 90 days ahead.',
      whyNot: { 1: '30 days is not the primer\'s timing.', 2: 'On the date is far too late.', 3: 'A year is not the primer\'s timing.' } },
    { id: 'RN1-02', lesson: 'rn1-1', level: 'Understand', stem: 'What does the primer use in renewal talks to show return on investment?',
      options: ['A discount offer', 'A competitor comparison', 'The original order form and pricing', 'Progress against the success plan'], answer: 3,
      why: 'The primer keeps a success plan for every customer and references progress against it.',
      whyNot: { 0: 'A discount is not evidence of ROI.', 1: 'A comparison is not the customer\'s results.', 2: 'The order form shows what was bought, not achieved.' } },
    { id: 'RN1-03', lesson: 'rn1-1', level: 'Analyze', stem: 'A renewal shows serious risk at the 90-day task. What does that usually mean?',
      options: ['The 90-day task should move to 30 days', 'Earlier signals were there and missed', 'The customer decided only that week', 'The price was set too low'], answer: 1,
      why: 'Risk visible at 90 days usually showed earlier in usage, sponsors or support history.',
      whyNot: { 0: 'Later tasks make it worse.', 2: 'Renewal decisions rarely form in one week.', 3: 'Price is not implied.' } },
    { id: 'RN1-04', lesson: 'rn1-2', level: 'Remember', stem: 'In the primer, who owns renewals and upsell?',
      options: ['The account executive on every account', 'The CSM on every account', 'A renewals and expansion manager in CS', 'Finance'], answer: 2,
      why: 'A renewals and expansion manager reporting into customer success owns both.',
      whyNot: { 0: 'AEs keep only the largest accounts.', 1: 'CSMs focus on value and flag license needs.', 3: 'Finance is not named as owner.' } },
    { id: 'RN1-05', lesson: 'rn1-2', level: 'Understand', stem: 'Why do account executives keep the largest accounts in the primer?',
      options: ['Selling to a new division there looks like new business', 'Large accounts never renew automatically', 'CSMs cannot see large accounts in the CRM', 'Finance requires it for revenue recognition'], answer: 0,
      why: 'In the largest accounts, selling into new divisions resembles new business.',
      whyNot: { 1: 'Auto-renewal is not the reason.', 2: 'Visibility is not the reason.', 3: 'Recognition is not the reason.' } },
    { id: 'RN1-06', lesson: 'rn1-2', level: 'Evaluate', stem: 'Renewals sometimes have two owners and sometimes none. What fixes it?',
      options: ['Paying both owners on every renewal', 'Letting the customer choose its contact', 'Moving all renewals to finance', 'A written owner for each segment'], answer: 3,
      why: 'A written split by segment gives every renewal exactly one owner.',
      whyNot: { 0: 'Paying twice keeps the overlap.', 1: 'The customer should not resolve internal ownership.', 2: 'Finance is not set up to run renewals.' } },
    { id: 'RN1-07', lesson: 'rn1-3', level: 'Apply', stem: '{{cs.upVar|$}} of variable pay on upsell, {{cs.upRate|%0}} commission. What is the upsell quota?',
      options: ['{{cs.upVar|$}}', '{{cs.upQuota|$}}', '{{cs.upMul|$}}', '{{cs.upAdd|$}}'], answer: 1,
      why: '{{cs.upVar|$}} ÷ {{cs.upRate|%0}} = {{cs.upQuota|$}}.',
      whyNot: { 0: 'That is the variable pay, not the quota.', 2: 'That multiplies instead of dividing.', 3: 'That adds the pay to the quota.' } },
    { id: 'RN1-08', lesson: 'rn1-3', level: 'Remember', stem: 'In the primer, where do upsell accelerators step up?',
      options: ['Only at 200% of quota', 'Below 50% of quota', 'Above quota and again at 150%', 'Never; the rate is flat'], answer: 2,
      why: 'Accelerators raise the rate past quota and again at 150% of quota.',
      whyNot: { 0: '200% is not the step.', 1: 'Below half of quota is not an accelerator.', 3: 'The primer uses accelerators.' } },
    { id: 'RN1-09', lesson: 'rn1-4', level: 'Apply', stem: 'A {{cs.renew|$}} renewal carries a {{cs.uplift|%0}} uplift. What does it renew at?',
      options: ['{{cs.renDown|$}}', '{{cs.renTenth|$}}', '{{cs.renTen|$}}', '{{cs.renewNew|$}}'], answer: 3,
      why: '{{cs.renew|$}} × {{cs.upliftF|2}} = {{cs.renewNew|$}}.',
      whyNot: { 0: 'That subtracts the uplift.', 1: 'That applies a tenth of the uplift.', 2: 'That applies ten times the uplift.' } },
    { id: 'RN1-10', lesson: 'rn1-4', level: 'Evaluate', stem: 'When is a renewal price increase most risky?',
      options: ['On an account already at risk', 'On an account seeing strong value', 'When the increase is in the contract', 'When the reason is explained'], answer: 0,
      why: 'An uplift on an at-risk account can turn a renewal into a churn.',
      whyNot: { 1: 'Value seen makes an increase easier.', 2: 'A contractual uplift is expected.', 3: 'Explaining it lowers the risk.' } },
    { id: 'RN1-11', lesson: 'rn1-5', level: 'Analyze', stem: 'Renewal rate is 95%, yet recurring revenue from renewing customers fell. How?',
      options: ['Renewal rates exclude all large accounts', 'Expansion was counted twice', 'A renewing account downgraded sharply', 'New customers churned first'], answer: 2,
      why: 'Accounts can renew at a lower amount; a rate of renewals hides contraction.',
      whyNot: { 0: 'Rates do not exclude large accounts.', 1: 'Double-counted expansion would raise revenue.', 3: 'New customers are not renewing customers.' } },
    { id: 'RN1-12', lesson: 'rn1-5', level: 'Understand', stem: 'A customer cancels one of three subscriptions. In ChartMogul\'s terms, what is it?',
      options: ['Churn', 'Contraction', 'Reactivation', 'New business'], answer: 1,
      why: 'Cancelling one of several subscriptions is contraction; cancelling the last is churn.',
      whyNot: { 0: 'Churn is cancelling the last one.', 2: 'Reactivation is a returning customer.', 3: 'New business is a first subscription.' } }
  ],
  cards: [
    { id: 'RN1C-01', front: 'When Gainsight\'s renewal task fires', back: '90 days before the renewal, with a weekly renewal review.' },
    { id: 'RN1C-02', front: 'Showing ROI at renewal (Gainsight primer)', back: 'Progress against the customer\'s success plan.' },
    { id: 'RN1C-03', front: 'Who owns renewal and upsell (Gainsight primer)', back: 'A renewals and expansion manager in CS; AEs keep the largest accounts.' },
    { id: 'RN1C-04', front: 'The CSM\'s part in expansion (primer)', back: 'Deliver value, flag license needs, sell one-time and managed services.' },
    { id: 'RN1C-05', front: 'Upsell quota (primer)', back: 'Variable pay allocated to upsell ÷ the new-business commission rate.' },
    { id: 'RN1C-06', front: 'Upsell accelerators (primer)', back: 'Rate rises above quota and again at 150% of quota.' },
    { id: 'RN1C-07', front: 'Price moves at renewal', back: 'Contractual uplift, move to list, or a new package; avoid on at-risk accounts.' },
    { id: 'RN1C-08', front: 'Contraction or churn?', back: 'Cancelling one of several subscriptions is contraction; the last one is churn (ChartMogul, via Dry Run).' },
    { id: 'RN1C-09', front: 'Reporting renewals', back: 'Dollars renewed, expanded and lost, not just a renewal rate.' },
    { id: 'RN1C-10', front: 'Renewal ownership', back: 'One written owner per segment: no renewal with two owners or none.' }
  ]
};
