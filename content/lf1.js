// Lifecycle and funnel stages (lf1), RevOps lane. Outline approved by Kristen Nov 28, 2026 (Phase 2 decisions 1 and 2).
// Every lesson paragraph ends with its tier. Numbers come from math/numbers.js (group lf). Questions are original.
'use strict';
const D = 'Draft', DIR = 'director';
module.exports = {
  deck: { id: 'lf1', lane: 'revops', title: 'Lifecycle and funnel stages', prefix: 'lf1', qPrefix: 'LF1', cPrefix: 'LF1C' },
  lessons: [
    { id: 'lf1-1', title: 'Lifecycle stages', status: D, levels: [DIR], sources: ['hsLifecycle'], links: [], body: [
      'HubSpot\'s default lifecycle stages, in order: Subscriber, Lead, Marketing Qualified Lead, Sales Qualified Lead, Opportunity, Customer and Evangelist. Records that fit none of them can be set to Other. (Read, HubSpot)',
      'Automatic updates only move a record forward. To set an earlier stage, someone has to clear the current value first, by hand or in a workflow. (Read, HubSpot)',
      'Each stage has a "Date entered" property, filled from the stage history, which is what makes time-in-stage and cohort reporting possible. (Read, HubSpot)',
      'A lifecycle stage describes the relationship with a person or company. A deal stage describes one opportunity. One customer can have several open deals at different stages while staying a Customer. (Inferred)'
    ] },
    { id: 'lf1-2', title: 'MQL, SAL and SQL', status: D, levels: [DIR], sources: ['hsLifecycle', 'hsSla'], links: [], body: [
      'A marketing qualified lead (MQL) is one marketing judges ready for sales. A sales qualified lead (SQL) is one sales has decided to pursue. (Relayed, HubSpot INBOUND talk)',
      'Many teams add a sales accepted lead (SAL) between them: sales has looked at the MQL and agreed to work it. The SAL step is where marketing and sales find out whether they agree on what qualified means. (Inferred)',
      'In HubSpot the Lead Status property holds the sub-stages of a Sales Qualified Lead: New, Open, In Progress, Open Deal, Unqualified, Attempted to Contact, Connected and Bad Timing. (Read, HubSpot)',
      'Write each definition as a rule a system can apply, such as a score threshold and a fit check, and write down who may move a record backward. A definition that lives in people\'s heads drifts. (Inferred)'
    ] },
    { id: 'lf1-3', title: 'Lead conversion in Salesforce', status: D, levels: [DIR], sources: ['sfObjects', 'sfLeadsQuick'], links: [], body: [
      'In Salesforce a lead is a prospect whose readiness to buy has not been qualified. Using leads is optional; Trailhead says they help when prospects and qualified buyers follow different processes. (Read, Trailhead)',
      'Trailhead\'s introduction to Salesforce says converting a lead creates an account and a contact along with the opportunity. (Read, Trailhead)',
      'Another Trailhead unit says the opportunity is optional at conversion, so a converted lead can become an account and contact with no opportunity. (Relayed, Trailhead)',
      'Conversion is the hand-off point in the data: after it, the person lives on the contact and the deal on the opportunity, and lead reports stop counting them. Funnel reports that span the hand-off have to join lead and opportunity history. (Inferred)'
    ] },
    { id: 'lf1-4', title: 'Stage conversion reporting', status: D, levels: [DIR], sources: ['hsLifecycle'], links: ['dr-fn-03', 'dr-fn-05'], body: [
      'One quarter at an invented company: {{lf.leads}} leads, {{lf.mql}} MQLs, {{lf.sal}} SALs, {{lf.sql}} SQLs and {{lf.won}} closed-won deals. Stage to stage, that is {{lf.mqlRate|%0}}, {{lf.salRate|%0}}, {{lf.sqlRate|%0}} and {{lf.wonRate|%0}}. (Computed)',
      'Multiplying the stage rates gives lead to won: {{lf.chain|%1}}, the same as {{lf.won}} ÷ {{lf.leads}}. A drop at any one stage moves the end result by the same proportion. (Computed)',
      'Measure conversion on a cohort, the records that entered a stage in a period, and follow them forward. Dividing this quarter\'s SQLs by this quarter\'s MQLs mixes records that entered in different quarters. The "Date entered" properties make the cohort view possible. (Inferred; Read, HubSpot, for the properties)',
      'The win rate and sales cycle definitions live in Dry Run\'s funnel cards; this deck covers the stages they are measured across. (Inferred)'
    ] },
    { id: 'lf1-5', title: 'Rejected, recycled and stuck records', status: D, levels: [DIR], sources: ['hsLifecycle'], links: [], body: [
      'In the example, sales accepted {{lf.sal}} of {{lf.mql}} MQLs and turned down {{lf.rejected}}, {{lf.rejRate|%0}}. A high rejection rate is a disagreement about the definition, not only a lead quality problem. (Computed; Inferred for the reading)',
      'Give rejected and stalled leads somewhere to go: a reason code, then back to nurture with a date to look again. A lead parked in an open status forever inflates the funnel and hides the real conversion rate. (Inferred)',
      'Because automatic updates in HubSpot only move forward, recycling a lead back to an earlier stage needs a deliberate step that clears the stage; build that into the recycle workflow. (Read, HubSpot; Inferred for the workflow)'
    ] }
  ],
  questions: [
    { id: 'LF1-01', lesson: 'lf1-1', level: 'Remember', stem: 'Which list gives HubSpot\'s default lifecycle stages in their order?',
      options: ['Lead, Subscriber, Opportunity, MQL, SQL, Customer, Evangelist', 'Subscriber, Lead, MQL, SQL, Opportunity, Customer, Evangelist', 'Subscriber, MQL, Lead, SQL, Customer, Opportunity, Evangelist', 'Lead, MQL, SAL, SQL, Opportunity, Customer, Advocate'], answer: 1,
      why: 'HubSpot\'s order is Subscriber, Lead, Marketing Qualified Lead, Sales Qualified Lead, Opportunity, Customer, Evangelist, with Other for records that fit none.',
      whyNot: { 0: 'Subscriber comes before Lead, and MQL and SQL come before Opportunity.', 2: 'Lead comes before MQL, and Opportunity before Customer.', 3: 'SAL and Advocate are not HubSpot default stages; Subscriber and Evangelist are.' } },
    { id: 'LF1-02', lesson: 'lf1-1', level: 'Understand', stem: 'A workflow tries to set a Customer back to Lead automatically in HubSpot. What happens by default?',
      options: ['The stage moves back and the old date is erased', 'HubSpot pauses the workflow and asks the record owner to approve', 'The stage stays, because automatic updates only move forward', 'The record is copied, one at each stage, until merged'], answer: 2,
      why: 'Default automatic updates only move the lifecycle stage forward; an earlier stage needs the value cleared first.',
      whyNot: { 0: 'Automatic updates do not move the stage backward.', 1: 'HubSpot does not route the change for approval; it needs the value cleared first.', 3: 'HubSpot does not create copies of the record.' } },
    { id: 'LF1-03', lesson: 'lf1-1', level: 'Analyze', stem: 'An account is a Customer and has two open expansion deals. Which statement is right?',
      options: ['It stays a Customer while each deal has its own stage', 'Its lifecycle stage should drop to Opportunity again', 'The newer deal\'s stage becomes its lifecycle stage', 'It can have only one open deal while a Customer'], answer: 0,
      why: 'Lifecycle stage describes the relationship; deal stages describe each opportunity, so both coexist.',
      whyNot: { 1: 'Moving a customer back to Opportunity would misstate the relationship and break customer counts.', 2: 'Deal stage does not set the lifecycle stage of the company.', 3: 'Nothing limits a customer to one open deal.' } },
    { id: 'LF1-04', lesson: 'lf1-2', level: 'Remember', stem: 'Which property holds the sub-stages of a Sales Qualified Lead in HubSpot?',
      options: ['Lifecycle stage', 'Deal stage', 'Lead source', 'Lead status'], answer: 3,
      why: 'HubSpot\'s Lead Status property holds the SQL sub-stages, such as New, Attempted to Contact and Connected.',
      whyNot: { 0: 'Lifecycle stage is the parent value, Sales Qualified Lead itself.', 1: 'Deal stage belongs to the deal, not the contact.', 2: 'Lead source records where the lead came from.' } },
    { id: 'LF1-05', lesson: 'lf1-2', level: 'Understand', stem: 'What does a sales accepted lead (SAL) step add between MQL and SQL?',
      options: ['A second marketing score from a separate, stricter scoring model', 'A record that sales reviewed the MQL and agreed to work it', 'An automatic conversion into account and contact', 'A check that the lead came from a paid channel'], answer: 1,
      why: 'The SAL step records sales accepting the lead, which shows whether the two teams agree on what qualified means.',
      whyNot: { 0: 'The SAL step is a sales decision, not another marketing score.', 2: 'Conversion into account and contact is a Salesforce lead conversion, a separate event.', 3: 'Acceptance has nothing to do with the channel.' } },
    { id: 'LF1-06', lesson: 'lf1-2', level: 'Evaluate', stem: 'Two regions count MQLs differently and argue over the numbers. What fixes it first?',
      options: ['A higher MQL target for the region that counts fewer', 'A new dashboard that shows both regions\' MQL counts side by side', 'A written rule a system applies, with an owner for exceptions', 'Letting each regional manager define MQL locally'], answer: 2,
      why: 'A definition written as a rule the system applies, with someone who owns exceptions, ends the dispute about what is counted.',
      whyNot: { 0: 'A target does not settle what counts as an MQL.', 1: 'Showing two definitions side by side keeps both.', 3: 'Local definitions are the cause of the disagreement.' } },
    { id: 'LF1-07', lesson: 'lf1-3', level: 'Remember', stem: 'What does converting a lead create in Salesforce?',
      options: ['A campaign member and a case', 'An account and a contact, with an optional opportunity', 'A contract and a quote, with an optional order and invoice', 'A person account only, whatever the lead holds'], answer: 1,
      why: 'Conversion creates an account and a contact, and the opportunity can be created with them or skipped.',
      whyNot: { 0: 'Campaign members and cases are not what conversion creates.', 2: 'Contracts, quotes and orders come later in the deal.', 3: 'A person account is created only in orgs that use them, for leads with no company.' } },
    { id: 'LF1-08', lesson: 'lf1-3', level: 'Analyze', stem: 'Lead-to-opportunity conversion looks low in a lead report. What should an analyst check first?',
      options: ['Whether reps convert leads without creating an opportunity', 'Whether the lead form has too many required fields', 'Whether the campaign budget fell in the quarter', 'Whether the opportunity stages were renamed'], answer: 0,
      why: 'Because the opportunity is optional at conversion, leads converted without one show up as converted but not as opportunities.',
      whyNot: { 1: 'Form fields affect lead volume, not the conversion ratio the report shows.', 2: 'Budget changes the number of leads, not the share that convert to opportunities.', 3: 'Renaming stages does not stop opportunities from being created.' } },
    { id: 'LF1-09', lesson: 'lf1-4', level: 'Apply', stem: '{{lf.leads}} leads become {{lf.mql}} MQLs, {{lf.sal}} SALs, {{lf.sql}} SQLs and {{lf.won}} wins. What is lead to won?',
      options: ['{{lf.mqlRate|%1}}', '{{lf.chain|%1}}', '{{lf.wonRate|%1}}', '{{lf.salRate|%1}}'], answer: 1,
      why: '{{lf.won}} ÷ {{lf.leads}} is {{lf.leadToWon|%1}}, and so is the product of the four stage rates.',
      whyNot: { 0: 'That is lead to MQL only.', 2: 'That is SQL to won only.', 3: 'That is MQL to SAL only.' } },
    { id: 'LF1-10', lesson: 'lf1-4', level: 'Evaluate', stem: 'Why measure MQL-to-SQL conversion on a cohort rather than dividing this quarter\'s counts?',
      options: ['Cohorts are required by HubSpot reports', 'Quarterly counts leave out deals that closed lost in the period', 'Cohorts always show a higher conversion rate', 'This quarter\'s SQLs may have entered as MQLs earlier'], answer: 3,
      why: 'Records cross stages at different times, so a period ratio mixes MQLs from one quarter with SQLs from another.',
      whyNot: { 0: 'HubSpot does not require cohorts; it makes them possible with Date entered properties.', 1: 'Closed-lost deals are not part of an MQL-to-SQL ratio.', 2: 'A cohort can show a lower or higher rate; it is more accurate, not higher.' } },
    { id: 'LF1-11', lesson: 'lf1-5', level: 'Apply', stem: 'Sales accepted {{lf.sal}} of {{lf.mql}} MQLs. What share did it reject?',
      options: ['{{lf.salRate|%0}}', '{{lf.mqlRate|%0}}', '{{lf.rejRate|%0}}', '{{lf.sqlRate|%0}}'], answer: 2,
      why: '{{lf.rejected}} ÷ {{lf.mql}} = {{lf.rejRate|%0}}.',
      whyNot: { 0: 'That is the share accepted.', 1: 'That is lead to MQL.', 3: 'That is SAL to SQL.' } },
    { id: 'LF1-12', lesson: 'lf1-5', level: 'Evaluate', stem: 'Hundreds of leads sit in an open status for a year. What is the best fix?',
      options: ['Reason codes and a dated return to nurture', 'Deleting every lead older than ninety days', 'Assigning all of them to the newest reps', 'Leaving them, since they may still buy'], answer: 0,
      why: 'A reason code and a dated recycle keep the funnel honest and keep the lead reachable later.',
      whyNot: { 1: 'Deleting loses history and people who may buy later.', 2: 'Reassigning without a reason or rule repeats the problem with new owners.', 3: 'Leaving them inflates the funnel and hides the conversion rate.' } }
  ],
  cards: [
    { id: 'LF1C-01', front: 'HubSpot\'s default lifecycle stages', back: 'Subscriber, Lead, Marketing Qualified Lead, Sales Qualified Lead, Opportunity, Customer, Evangelist; Other for the rest.' },
    { id: 'LF1C-02', front: 'Can an automatic update move a HubSpot lifecycle stage backward?', back: 'No. Clear the value first, by hand or in a workflow.' },
    { id: 'LF1C-03', front: '"Date entered" properties', back: 'One per lifecycle stage, filled from stage history; they make time-in-stage and cohorts possible.' },
    { id: 'LF1C-04', front: 'MQL, SAL, SQL', back: 'Marketing judges it ready; sales accepts it; sales decides to pursue it.' },
    { id: 'LF1C-05', front: 'Lead Status in HubSpot', back: 'The sub-stages of a Sales Qualified Lead, such as New, Attempted to Contact, Connected, Bad Timing.' },
    { id: 'LF1C-06', front: 'What lead conversion creates in Salesforce', back: 'An account and a contact, and the opportunity unless it is skipped.' },
    { id: 'LF1C-07', front: 'Lead to won from stage rates', back: 'Multiply the stage-to-stage rates; it equals wins ÷ leads.' },
    { id: 'LF1C-08', front: 'Cohort conversion', back: 'Follow the records that entered a stage in a period; do not divide one period\'s counts.' },
    { id: 'LF1C-09', front: 'A high MQL rejection rate means…', back: 'Marketing and sales disagree on the definition, as well as possibly on lead quality.' },
    { id: 'LF1C-10', front: 'Lifecycle stage versus deal stage', back: 'Lifecycle describes the relationship; deal stage describes one opportunity.' }
  ]
};
