// QBRs and executive engagement (qb1), Customer success lane. Outline approved by Kristen Nov 28, 2026 (Phase 3
// decisions, all A). Every lesson paragraph ends with its tier. The internal sales QBR is rc1-4; this deck is the
// customer-facing review. Executive sponsor and QBR cards live in Dry Run (SAV-10, SAV-11).
'use strict';
const D = 'Draft', DIR = 'director';
module.exports = {
  deck: { id: 'qb1', lane: 'customer-success', title: 'QBRs and executive engagement', prefix: 'qb1', qPrefix: 'QB1', cPrefix: 'QB1C' },
  lessons: [
    { id: 'qb1-1', title: 'What a customer QBR is', status: D, levels: [DIR], sources: ['gsQbr'], links: ['dr-sav-11'], body: [
      'Gainsight\'s guide calls a quarterly business review a strategic meeting held every three months with a customer to review results, align on goals and plan next steps. It is not a status update. (Read, Gainsight)',
      'The guide separates it from an executive business review, which is held once or twice a year with more senior people and looks further ahead. (Read, Gainsight)',
      'The customer QBR is a different meeting from the internal sales QBR in the Chief Revenue Officer lane, where a sales leader reviews a team\'s quarter. (Inferred)'
    ] },
    { id: 'qb1-2', title: 'The agenda and the value review', status: D, levels: [DIR], sources: ['gsQbr'], links: [], body: [
      'The guide\'s agenda has seven parts: an executive summary, KPIs, return on investment, progress against goals, benchmarks, a health update, and actions with owners. (Read, Gainsight)',
      'Lead with the customer\'s outcomes in the customer\'s terms (hours saved, revenue protected), then the product numbers behind them. A slide of logins proves activity, not value. (Inferred)',
      'The guide says to book the next QBR before the meeting ends. (Read, Gainsight)'
    ] },
    { id: 'qb1-3', title: 'Who should be in the room', status: D, levels: [DIR], sources: ['gsQbr'], links: ['dr-sav-10'], body: [
      'The guide wants both the day-to-day users and the strategic stakeholders who decide on renewal and investment. (Read, Gainsight)',
      'The executive sponsor is the person on the customer\'s side whose goals the product serves and who can speak for the renewal; Dry Run\'s card covers the role. If no executive will attend, treat that as a risk signal for the health score. (Relayed, Dry Run SAV-10; Inferred for the signal)'
    ] },
    { id: 'qb1-4', title: 'When to skip one', status: D, levels: [DIR], sources: ['gsQbr'], links: [], body: [
      'A quarterly review for every account does not scale. Small accounts can get an annual or automated review, and some customers prefer a short written report. (Inferred)',
      'Skip or shorten a QBR when there is nothing new to decide. Hold one early when something has changed: a new sponsor, a missed goal, a renewal at risk. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'QB1-01', lesson: 'qb1-1', level: 'Remember', stem: 'How often does Gainsight\'s guide say a QBR is held?',
      options: ['Every month', 'Every three months', 'Once a year', 'Only in the quarter of renewal'], answer: 1,
      why: 'A QBR is held every three months.',
      whyNot: { 0: 'Monthly is a check-in cadence.', 2: 'Once a year fits an executive business review.', 3: 'Renewal timing is not the QBR cadence.' } },
    { id: 'QB1-02', lesson: 'qb1-1', level: 'Understand', stem: 'How does an executive business review differ from a QBR in the guide?',
      options: ['It is weekly and tactical', 'It is run by support', 'It is senior and less frequent', 'It replaces the renewal conversation entirely'], answer: 2,
      why: 'An EBR is held once or twice a year with more senior people.',
      whyNot: { 0: 'It is less frequent and more strategic.', 1: 'Support does not run it.', 3: 'It does not replace the renewal.' } },
    { id: 'QB1-03', lesson: 'qb1-1', level: 'Analyze', stem: 'A CSM\'s QBR deck lists open tickets and feature releases only. What is wrong?',
      options: ['It is a status update', 'It has too few slides', 'It should come from sales', 'Tickets belong in the EBR'], answer: 0,
      why: 'The guide says a QBR is not a status update; it reviews results and plans next steps.',
      whyNot: { 1: 'Length is not the issue.', 2: 'Who builds it is not the issue.', 3: 'Tickets do not belong in an EBR either.' } },
    { id: 'QB1-04', lesson: 'qb1-2', level: 'Remember', stem: 'Which item is part of the guide\'s seven-part agenda?',
      options: ['A product roadmap pitch', 'A price increase notice', 'A competitor comparison', 'Actions with owners'], answer: 3,
      why: 'The agenda ends with actions and owners.',
      whyNot: { 0: 'A roadmap pitch is not one of the seven parts.', 1: 'Pricing is not one of the seven parts.', 2: 'A competitor comparison is not one of them.' } },
    { id: 'QB1-05', lesson: 'qb1-2', level: 'Apply', stem: 'Which opening slide best fits a value review?',
      options: ['Logins per user this quarter', 'Hours saved against the goal set', 'New features shipped since the last review', 'Open support tickets'], answer: 1,
      why: 'Lead with outcomes in the customer\'s terms, measured against their goal.',
      whyNot: { 0: 'Logins show activity, not value.', 2: 'Features are your output.', 3: 'Tickets are support detail.' } },
    { id: 'QB1-06', lesson: 'qb1-2', level: 'Remember', stem: 'What does the guide say to do before the QBR ends?',
      options: ['Send the invoice', 'Ask for a referral', 'Book the next QBR', 'Show the renewal price'], answer: 2,
      why: 'Schedule the next QBR before the meeting ends.',
      whyNot: { 0: 'Invoicing is not part of it.', 1: 'Referrals are not the guide\'s step.', 3: 'Pricing is not the guide\'s step.' } },
    { id: 'QB1-07', lesson: 'qb1-3', level: 'Understand', stem: 'Who does the guide want in the room?',
      options: ['Day-to-day users and strategic stakeholders', 'Only the executive sponsor', 'Only the admins and power users who use it daily', 'Your sales team and finance'], answer: 0,
      why: 'Both users and the stakeholders who decide on renewal and investment.',
      whyNot: { 1: 'The sponsor alone misses the users.', 2: 'Users alone miss the decision makers.', 3: 'This is the customer\'s room.' } },
    { id: 'QB1-08', lesson: 'qb1-3', level: 'Evaluate', stem: 'The customer\'s executive declines the QBR for the second quarter running. What should change?',
      options: ['Cancel future QBRs', 'Send the deck by email only', 'Ask sales to call instead', 'Flag it as a health score risk'], answer: 3,
      why: 'An executive who stops engaging is a risk signal that belongs in the health score.',
      whyNot: { 0: 'Cancelling hides the signal.', 1: 'Email alone ignores the signal.', 2: 'A sales call does not record the signal.' } },
    { id: 'QB1-09', lesson: 'qb1-4', level: 'Apply', stem: 'A team covers {{cs.smbAcc}} small accounts. What review fits most of them?',
      options: ['A quarterly in-person QBR', 'An annual or automated review', 'A monthly executive review', 'No review at all'], answer: 1,
      why: 'Quarterly reviews for every small account do not scale; annual or automated ones do.',
      whyNot: { 0: 'In-person quarterly reviews do not scale.', 2: 'Monthly executive reviews scale even worse.', 3: 'Small accounts still need value shown.' } },
    { id: 'QB1-10', lesson: 'qb1-4', level: 'Evaluate', stem: 'When should a QBR move earlier than planned?',
      options: ['When the CSM is new', 'When the quarter ends early', 'When a renewal is at risk', 'When a feature ships'], answer: 2,
      why: 'Something that changes the account (a new sponsor, a missed goal, renewal risk) calls for an early review.',
      whyNot: { 0: 'A new CSM is an internal change.', 1: 'Quarters do not end early.', 3: 'A release can wait for the regular review.' } }
  ],
  cards: [
    { id: 'QB1C-01', front: 'Customer QBR (Gainsight)', back: 'A strategic review every three months: results, goals, next steps. Not a status update.' },
    { id: 'QB1C-02', front: 'Executive business review', back: 'Once or twice a year, more senior, further ahead.' },
    { id: 'QB1C-03', front: 'The guide\'s QBR agenda', back: 'Executive summary, KPIs, ROI, progress against goals, benchmarks, health, actions with owners.' },
    { id: 'QB1C-04', front: 'Lead a value review with…', back: 'Outcomes in the customer\'s terms, against the goal they set.' },
    { id: 'QB1C-05', front: 'Before the QBR ends', back: 'Book the next one.' },
    { id: 'QB1C-06', front: 'Who attends', back: 'Day-to-day users and the strategic stakeholders who decide on renewal.' },
    { id: 'QB1C-07', front: 'Executive keeps declining', back: 'A risk signal for the health score.' },
    { id: 'QB1C-08', front: 'Skip or move a QBR', back: 'Shorten when nothing needs deciding; move up when the account changes.' }
  ]
};
