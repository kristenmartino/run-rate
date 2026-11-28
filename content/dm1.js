// CRM data model and hygiene (dm1), RevOps lane. Outline approved by Kristen Nov 28, 2026 (Phase 2 decisions 1 and 2).
// Every lesson paragraph ends with its tier. Numbers come from math/numbers.js (group dp). Questions are original.
'use strict';
const D = 'Draft', DIR = 'director';
module.exports = {
  deck: { id: 'dm1', lane: 'revops', title: 'CRM data model and hygiene', prefix: 'dm1', qPrefix: 'DM1', cPrefix: 'DM1C' },
  lessons: [
    { id: 'dm1-1', title: 'The core objects', status: D, levels: [DIR], sources: ['sfObjects'], links: [], body: [
      'Trailhead\'s core Salesforce objects: accounts are the companies you do business with; contacts are the people who work at an account; leads are prospects not yet qualified; opportunities are the deals being worked, which Trailhead introduces as qualified leads that have been converted. Opportunities can also be created directly, without a lead. Person accounts handle business with individuals. (Read, Trailhead; Inferred for direct creation)',
      'Custom objects extend the standard ones; Trailhead\'s example is a Projects object for work requests from sales managers. (Read, Trailhead)',
      'Most orgs also use campaigns to tie leads and contacts to marketing programs, opportunity products to record what was sold, and tasks and events to log activity. Check your own org\'s schema before relying on any of them. (Inferred)',
      'Revenue reporting depends on the joins: opportunity to account for segment, opportunity to contact roles for buying groups, campaign to contact for attribution. A broken join shows up as a number nobody can reconcile. (Inferred)'
    ] },
    { id: 'dm1-2', title: 'Stage history and field history', status: D, levels: [DIR], sources: ['sfHistory'], links: [], body: [
      'Field history tracking records changes to up to 20 standard or custom fields on an object: the date and time, who made the change, and the old and new values. (Relayed, Trailhead)',
      'Trailhead\'s Field Audit Trail module, describing the limits of standard tracking before its paid add-on, says field history is kept for 18 months in the interface and up to 24 months through the API. Copy history out to a warehouse if you need longer trends. (Relayed, Trailhead)',
      'Stage history is what conversion, time-in-stage and slippage reports read. A report built on the current stage alone cannot show how a deal got there or how often its close date moved. (Inferred)'
    ] },
    { id: 'dm1-3', title: 'Required fields and validation rules', status: D, levels: [DIR], sources: ['sfValid'], links: [], body: [
      'Trailhead\'s validation rule practices: give each rule an error code with an object prefix and a number, such as OPP001; write an error message that says what triggered it and how to fix it; show the error on the field itself; cover one scenario per rule. (Read, Trailhead)',
      'A new rule can block edits to existing records that already break it, even when the user is changing a different field. Scope rules with ISNEW() and ISCHANGED() so they fire only when they matter. (Read, Trailhead)',
      'PRIORVALUE() returns a field\'s previous value; Trailhead\'s example uses it to stop an opportunity leaving Closed Won. (Read, Trailhead)',
      'Require what a report or a hand-off needs, at the stage it is needed. A required field at creation that nobody can know yet gets filled with junk. (Inferred)'
    ] },
    { id: 'dm1-4', title: 'Duplicates', status: D, levels: [DIR], sources: ['sfDup'], links: [], body: [
      'Salesforce splits duplicate management in two. Matching rules find potential duplicates by comparing fields; duplicate rules decide what happens to them, and a matching rule does nothing until a duplicate rule uses it. (Read, Trailhead)',
      'A duplicate rule can block reps from creating duplicates, alert them and let them proceed, and report the duplicates created after a warning. A duplicate rule can use up to three matching rules, and an object can have up to five active matching rules. (Read, Trailhead)',
      'Fuzzy matching tolerates variations in names, acronyms and addresses; Trailhead\'s example catches "SW Barnes Ave" and "Southwest Barnes Avenue." An invented audit: {{dp.dupes}} duplicates among {{dp.contacts}} contacts is {{dp.rate|%1}}. (Read, Trailhead; Computed)'
    ] },
    { id: 'dm1-5', title: 'Ownership and stewardship', status: D, levels: [DIR], sources: ['sfDup', 'sfHistory'], links: [], body: [
      'Every record needs one accountable owner, and every field that drives a report needs one team that owns its definition. Shared ownership of a field means nobody fixes it. (Inferred)',
      'Write ownership rules down: who owns an account when a rep leaves, when an account moves segment, and when a subsidiary is bought. Track the owner field\'s history so moves can be audited. (Inferred; Relayed, Trailhead, for history tracking)',
      'Run hygiene as a cadence, not a project: a weekly exceptions list (no next step, past close date, no amount at a late stage), owned by the rep, reviewed by the manager. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'DM1-01', lesson: 'dm1-1', level: 'Remember', stem: 'In Trailhead\'s description, what is a contact?',
      options: ['A company you do business with', 'A person who works at an account', 'A prospect not yet qualified', 'A qualified lead that was converted'], answer: 1,
      why: 'Contacts are the people who work at an account.',
      whyNot: { 0: 'That is an account.', 2: 'That is a lead.', 3: 'That is an opportunity.' } },
    { id: 'DM1-02', lesson: 'dm1-1', level: 'Understand', stem: 'Why does Salesforce offer person accounts?',
      options: ['To store contacts with no email address', 'To merge leads and contacts into one record', 'To do business with individuals, not companies', 'To give each sales rep a personal account list'], answer: 2,
      why: 'Person accounts handle business with individuals, such as solo contractors.',
      whyNot: { 0: 'Missing email has nothing to do with person accounts.', 1: 'Leads and contacts stay separate objects.', 3: 'Account lists are views, not person accounts.' } },
    { id: 'DM1-03', lesson: 'dm1-1', level: 'Analyze', stem: 'Revenue by segment does not match finance. Which join should an analyst check first?',
      options: ['Opportunity to account, where segment lives', 'Contact to campaign, for program touches', 'Lead to campaign, for lead source', 'Task to contact, for activity counts'], answer: 0,
      why: 'Segment usually sits on the account, so revenue by segment depends on the opportunity-to-account join.',
      whyNot: { 1: 'Campaign joins drive attribution, not segment revenue.', 2: 'Lead source does not set segment.', 3: 'Activity counts do not affect revenue totals.' } },
    { id: 'DM1-04', lesson: 'dm1-2', level: 'Remember', stem: 'What does field history tracking record for each change?',
      options: ['The value only, overwritten each day', 'A count of edits per user per week', 'The new value and the page it came from', 'Date and time, user, old and new values'], answer: 3,
      why: 'Tracking logs when, who, and the old and new values.',
      whyNot: { 0: 'History keeps each change, not one overwritten value.', 1: 'It records each change, not counts.', 2: 'It records the old value too, not the page.' } },
    { id: 'DM1-05', lesson: 'dm1-2', level: 'Understand', stem: 'A VP wants close-date slippage over three years. What is the risk with standard history?',
      options: ['Close date cannot be tracked at all', 'History older than about two years is gone', 'History counts only changes made by admins', 'Slippage needs a custom object to compute'], answer: 1,
      why: 'Standard history is kept for 18 months in the interface and up to 24 months through the API, so older changes need a copy elsewhere.',
      whyNot: { 0: 'Close date can be tracked like other fields.', 2: 'History records every user\'s changes.', 3: 'Slippage can be computed from history; the problem is retention.' } },
    { id: 'DM1-06', lesson: 'dm1-2', level: 'Analyze', stem: 'Why can\'t a report on current stage show time-in-stage?',
      options: ['The current stage field has no date stored on it at all', 'Stages are renamed every quarter', 'It shows where deals are, not how they got there', 'Time-in-stage needs line items'], answer: 2,
      why: 'Time-in-stage and slippage need the history of changes, not just today\'s value.',
      whyNot: { 0: 'Stages have dates in history; the current value alone does not show them.', 1: 'Renaming is not the reason.', 3: 'Line items record products, not stage timing.' } },
    { id: 'DM1-07', lesson: 'dm1-3', level: 'Apply', stem: 'A new rule blocks edits to old deals with past close dates. What does Trailhead suggest?',
      options: ['Scope it with ISNEW() and ISCHANGED()', 'Delete the old deals first', 'Turn the rule off at quarter end', 'Give the rule a longer error message'], answer: 0,
      why: 'Firing the rule only for new records or a changed close date stops it blocking unrelated edits.',
      whyNot: { 1: 'Deleting history to fit a rule loses data.', 2: 'Switching it off removes the protection.', 3: 'A clearer message does not stop the block.' } },
    { id: 'DM1-08', lesson: 'dm1-3', level: 'Evaluate', stem: 'Which validation rule follows Trailhead\'s practices best?',
      options: ['One rule checking amount, next step and close reason', 'OPP003, on the Amount field, saying what to enter', 'A rule with a generic "invalid data" message', 'A rule that fires on every save of every record'], answer: 1,
      why: 'An error code, the error on the field, and a message saying how to fix it are the recommended practices.',
      whyNot: { 0: 'Trailhead recommends one scenario per rule.', 2: 'The message should say what triggered it and how to fix it.', 3: 'Rules should be scoped to fire only when relevant.' } },
    { id: 'DM1-09', lesson: 'dm1-4', level: 'Understand', stem: 'What does a matching rule do on its own, without a duplicate rule?',
      options: ['It merges the duplicates it finds', 'It blocks reps from saving duplicates', 'It reports duplicates every night', 'Nothing; a duplicate rule must use it'], answer: 3,
      why: 'A matching rule does nothing until a duplicate rule uses it.',
      whyNot: { 0: 'Matching rules do not merge records.', 1: 'Blocking is a duplicate rule action.', 2: 'Reporting is a duplicate rule action.' } },
    { id: 'DM1-10', lesson: 'dm1-4', level: 'Apply', stem: 'An audit finds {{dp.dupes}} duplicates among {{dp.contacts}} contacts. What is the duplicate rate?',
      options: ['0.5%', '{{dp.rate|%1}}', '20%', '0.05%'], answer: 1,
      why: '{{dp.dupes}} ÷ {{dp.contacts}} = {{dp.rate|%1}}.',
      whyNot: { 0: '0.5% is ten times too small.', 2: '20 is contacts per duplicate, the ratio inverted.', 3: '0.05% is a hundred times too small.' } },
    { id: 'DM1-11', lesson: 'dm1-5', level: 'Evaluate', stem: 'A rep leaves and her accounts sit with no owner. What prevents this next time?',
      options: ['Assigning all of them to the manager forever', 'Deleting accounts with no recent activity', 'A written ownership rule for departures', 'Asking reps to give notice earlier'], answer: 2,
      why: 'A written rule for departures says who takes over, so no account is left without an owner.',
      whyNot: { 0: 'A manager holding accounts forever is not coverage.', 1: 'Deleting accounts loses history and customers.', 3: 'Notice periods do not say who owns the accounts.' } },
    { id: 'DM1-12', lesson: 'dm1-5', level: 'Apply', stem: 'What belongs on a weekly CRM exceptions list?',
      options: ['Deals with no next step or a past close date', 'Every opportunity created by any rep during this week', 'Reps ranked by number of logins', 'Accounts sorted by name'], answer: 0,
      why: 'Exceptions are records breaking a hygiene rule: no next step, past close date, no amount late in the cycle.',
      whyNot: { 1: 'New deals are not exceptions by default.', 2: 'Logins are not data hygiene.', 3: 'Sorting is not an exception rule.' } }
  ],
  cards: [
    { id: 'DM1C-01', front: 'Account, contact, lead, opportunity', back: 'Company; person at the company; unqualified prospect; a deal being worked (often from a converted lead).' },
    { id: 'DM1C-02', front: 'Person accounts', back: 'For doing business with individuals rather than companies.' },
    { id: 'DM1C-03', front: 'Field history tracking', back: 'Up to 20 fields per object: when, who, old and new value.' },
    { id: 'DM1C-04', front: 'How long standard field history is kept', back: '18 months in the interface, up to 24 months through the API (Relayed, Trailhead).' },
    { id: 'DM1C-05', front: 'Trailhead\'s validation rule naming', back: 'An error code with an object prefix and number, such as OPP001.' },
    { id: 'DM1C-06', front: 'ISNEW(), ISCHANGED(), PRIORVALUE()', back: 'New record; this field changed; the field\'s previous value.' },
    { id: 'DM1C-07', front: 'Matching rule versus duplicate rule', back: 'The matching rule finds candidates; the duplicate rule decides block, alert or report.' },
    { id: 'DM1C-08', front: 'Duplicate rule limits', back: 'Up to three matching rules per duplicate rule; up to five active matching rules per object.' },
    { id: 'DM1C-09', front: 'Fuzzy matching', back: 'Tolerates variations, such as "SW Barnes Ave" and "Southwest Barnes Avenue."' },
    { id: 'DM1C-10', front: 'Hygiene as a cadence', back: 'A weekly exceptions list owned by reps and reviewed by managers.' }
  ]
};
