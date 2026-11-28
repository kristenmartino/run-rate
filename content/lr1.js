// Lead routing and SLAs (lr1), RevOps lane. Outline approved by Kristen Nov 28, 2026 (Phase 2 decisions 1 and 2).
// Every lesson paragraph ends with its tier. Numbers come from math/numbers.js (group sl). Questions are original.
// The HBR speed-to-lead article is paywalled, so this deck cites it and states none of its figures.
'use strict';
const D = 'Draft', DIR = 'director';
module.exports = {
  deck: { id: 'lr1', lane: 'revops', title: 'Lead routing and SLAs', prefix: 'lr1', qPrefix: 'LR1', cPrefix: 'LR1C' },
  lessons: [
    { id: 'lr1-1', title: 'Round robin, load balancing and account matching', status: D, levels: [DIR], sources: ['msRouting'], links: [], body: [
      'Microsoft\'s Dynamics 365 assignment rules distribute records in one of two ways. Round robin gives the record to the qualifying seller who has waited longest for one, counting records assigned by hand too. Load balancing gives it to the qualifying seller who can take on more work. (Read, Microsoft Learn)',
      'A rule that puts load balancing first can still use round robin to break ties. Rules can also require that a seller be available within a set number of hours, or that a seller have spare capacity; when nobody qualifies, the record is left unassigned. (Read, Microsoft Learn)',
      'Account matching comes before either: a lead from a company that already has an owner goes to that owner, so two reps do not work the same account. Round robin then distributes what matching leaves. (Inferred)',
      'Territory rules (by region, industry or company size) decide which pool of reps a lead can go to; round robin or load balancing decides which rep in the pool. (Inferred)'
    ] },
    { id: 'lr1-2', title: 'Speed to lead', status: D, levels: [DIR], sources: ['hbrLeads', 'msRouting'], links: [], body: [
      'The study most often quoted on response time is Oldroyd, McElheran and Elkington\'s "The Short Life of Online Sales Leads" in Harvard Business Review (2011). It is paywalled; the figures that circulate from it come through secondary pages, so this deck states none of them. (Read, the catalog record only)',
      'Whatever the exact decay, routing time is part of response time: a lead that waits in a queue for an owner has not been answered. Measure from the moment the lead exists to the first human contact, not from assignment. (Inferred)',
      'Availability rules keep a lead away from sellers who are off shift or on leave. The cost: when nobody is available within the window, the record is left unassigned and waits, which is lost speed. (Read, Microsoft Learn, for the rule; Inferred for the cost)'
    ] },
    { id: 'lr1-3', title: 'The marketing and sales SLA', status: D, levels: [DIR], sources: ['hsSla'], links: [], body: [
      'A marketing and sales service level agreement is two-way: marketing commits to a number of leads, and sales commits to contact them within a set time. (Relayed, HubSpot)',
      'An invented month: {{sl.mqls}} MQLs, {{sl.inSla}} contacted within the SLA, {{sl.late}} contacted late and {{sl.never}} never contacted. Compliance is {{sl.rate|%0}}; {{sl.neverRate|%0}} were never touched at all. (Computed)',
      'Report both sides on one page every week: marketing\'s volume and quality against its commitment, sales\'s response against its own. An SLA reported on one side only becomes a weapon. (Inferred)'
    ] },
    { id: 'lr1-4', title: 'Recycling and nurture', status: D, levels: [DIR], sources: ['hsLifecycle', 'msRouting'], links: [], body: [
      'Decide in advance what happens to an unassigned or untouched lead: re-route it after a set time, escalate it to a manager, or send it to a shared queue. A record left unassigned by a rule is still a lead someone paid for. (Read, Microsoft Learn, that rules can leave records unassigned; Inferred for the fallbacks)',
      'A lead sales rejects or cannot reach goes back to marketing with a reason code and a date, not into a dead status. Recycled leads need a clear rule for when they return to sales. (Inferred)',
      'Watch the recycle loop itself: if the same lead bounces between teams three times, the routing rule or the definition is wrong for that segment. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'LR1-01', lesson: 'lr1-1', level: 'Remember', stem: 'In Dynamics 365, which seller does round robin give the next record to?',
      options: ['The seller with the fewest open records', 'The seller with the highest win rate', 'The seller who has waited longest for one', 'The seller who owned the last record'], answer: 2,
      why: 'Round robin gives the record to the qualifying seller who has waited longest, including records assigned by hand.',
      whyNot: { 0: 'That describes load balancing, which looks at who can take on more work.', 1: 'Win rate is not part of either distribution method.', 3: 'Round robin rotates away from the last owner.' } },
    { id: 'LR1-02', lesson: 'lr1-1', level: 'Understand', stem: 'What happens when a Dynamics 365 capacity rule finds no seller with spare capacity?',
      options: ['The record goes to the seller with most capacity', 'The record is left unassigned', 'The record goes to the rule\'s owner', 'The capacity limit is lifted for that one record'], answer: 1,
      why: 'When no seller qualifies under the capacity option, the record is left unassigned.',
      whyNot: { 0: 'No seller qualifies, so there is nobody with capacity to give it to.', 2: 'The page does not route it to the rule\'s owner.', 3: 'The limit is not lifted; the record waits unassigned.' } },
    { id: 'LR1-03', lesson: 'lr1-1', level: 'Apply', stem: 'A lead arrives from a company whose account already has an owner. What should routing do first?',
      options: ['Score the lead before any routing decision', 'Send it to the next rep in the round robin', 'Send it to the rep with the lightest load', 'Send it to the account\'s existing owner'], answer: 3,
      why: 'Account matching sends the lead to the existing owner so two reps do not work the same account.',
      whyNot: { 0: 'Scoring can happen, but it does not decide ownership of an owned account.', 1: 'Round robin handles what matching leaves, not owned accounts.', 2: 'Load balancing also comes after matching.' } },
    { id: 'LR1-04', lesson: 'lr1-2', level: 'Understand', stem: 'Why does this deck state no response-time figures from the HBR speed-to-lead article?',
      options: ['The article is paywalled and was not read', 'The figures were withdrawn by the authors', 'The study covered consumer leads only', 'The figures are too old to be useful'], answer: 0,
      why: 'Only the catalog record was opened; figures that circulate come through secondary pages.',
      whyNot: { 1: 'Nothing here says the figures were withdrawn.', 2: 'The deck makes no claim about who the study covered.', 3: 'Age is not the stated reason; not having read the article is.' } },
    { id: 'LR1-05', lesson: 'lr1-2', level: 'Analyze', stem: 'Reps answer within five minutes of assignment, yet buyers complain of slow replies. What is the likely gap?',
      options: ['Reps answer too fast and seem automated', 'Buyers measure from the email reply only', 'Leads wait in a queue before assignment', 'The CRM clock is set to the wrong time zone'], answer: 2,
      why: 'Response time runs from when the lead exists; time waiting for an owner counts.',
      whyNot: { 0: 'Speed is not the complaint.', 1: 'Buyers experience the whole wait, not the reply alone.', 3: 'A clock offset would not explain complaints of slowness across the board.' } },
    { id: 'LR1-06', lesson: 'lr1-2', level: 'Evaluate', stem: 'What does an "available within N hours" rule trade away?',
      options: ['Fair distribution across sellers', 'Some leads stay unassigned', 'Leads skip account matching', 'Records lose their lead source'], answer: 1,
      why: 'If nobody is available within the window, the record is left unassigned.',
      whyNot: { 0: 'Round robin still distributes among the available sellers.', 2: 'Availability does not remove matching.', 3: 'Lead source is unaffected by routing.' } },
    { id: 'LR1-07', lesson: 'lr1-3', level: 'Remember', stem: 'What does each side promise in a marketing and sales SLA?',
      options: ['Marketing a number of leads; sales contact within a set time', 'Marketing a budget; sales a quota', 'Marketing a lead score; sales a win rate', 'Marketing a campaign plan for the year; sales a weekly forecast'], answer: 0,
      why: 'Marketing commits to lead volume, and sales commits to contacting those leads within a set time.',
      whyNot: { 1: 'Budgets and quotas are set in planning, not in the SLA.', 2: 'Scores and win rates are measures, not the two commitments.', 3: 'Campaign plans and forecasts are separate processes.' } },
    { id: 'LR1-08', lesson: 'lr1-3', level: 'Apply', stem: '{{sl.mqls}} MQLs: {{sl.inSla}} within the SLA, {{sl.late}} late, {{sl.never}} never. What is SLA compliance?',
      options: ['{{sl.neverRate|%0}}', '{{sl.rate|%0}}', '{{sl.inSla}} MQLs', '82%'], answer: 1,
      why: '{{sl.inSla}} ÷ {{sl.mqls}} = {{sl.rate|%0}}.',
      whyNot: { 0: 'That is the share never contacted.', 2: 'That is the count, not the rate.', 3: '82% would count the late contacts as compliant.' } },
    { id: 'LR1-09', lesson: 'lr1-4', level: 'Apply', stem: 'A routing rule leaves a lead unassigned overnight. What should the fallback be?',
      options: ['Delete it to keep the queue clean', 'Leave it for whichever rep logs in first the next morning', 'Mark it as rejected by sales', 'Re-route or escalate it after a set time'], answer: 3,
      why: 'A set fallback, re-routing or escalation after a set time, keeps a paid-for lead from going cold.',
      whyNot: { 0: 'Deleting loses a lead someone paid for.', 1: 'Leaving it to chance is how leads go cold.', 2: 'Nobody in sales rejected it; nobody saw it.' } },
    { id: 'LR1-10', lesson: 'lr1-4', level: 'Evaluate', stem: 'The same leads bounce between marketing and sales three times. What does it suggest?',
      options: ['Reps need more cold-calling training', 'Marketing should send fewer leads overall', 'The rule or definition is wrong for that segment', 'The leads should be deleted after two bounces'], answer: 2,
      why: 'Repeated bouncing points at the rule or the qualification definition for that segment.',
      whyNot: { 0: 'Training does not fix a lead that should not reach sales.', 1: 'Fewer leads overall does not address the segment that bounces.', 3: 'Deleting hides the rule problem.' } }
  ],
  cards: [
    { id: 'LR1C-01', front: 'Round robin (Dynamics 365)', back: 'The record goes to the qualifying seller who has waited longest, counting hand assignments.' },
    { id: 'LR1C-02', front: 'Load balancing (Dynamics 365)', back: 'The record goes to the qualifying seller who can take on more work.' },
    { id: 'LR1C-03', front: 'When nobody qualifies under a capacity or availability rule', back: 'The record is left unassigned.' },
    { id: 'LR1C-04', front: 'Account matching', back: 'A lead from an owned account goes to that owner before any round robin.' },
    { id: 'LR1C-05', front: 'Speed to lead is measured from…', back: 'The moment the lead exists, not the moment it is assigned.' },
    { id: 'LR1C-06', front: 'The marketing and sales SLA', back: 'Marketing promises lead volume; sales promises contact within a set time.' },
    { id: 'LR1C-07', front: 'SLA compliance', back: 'Leads contacted within the SLA ÷ leads delivered.' },
    { id: 'LR1C-08', front: 'Recycling a rejected lead', back: 'A reason code and a date to return, not a dead status.' }
  ]
};
