// Aligning sales, marketing and customer success (al1), Chief Revenue Officer lane. Phase 4a, outline approved by
// Kristen Nov 29, 2026. Every lesson paragraph ends with its tier. Sources opened Nov 29, 2026. No computed numbers.
// Points to lf1, lr1, ob1 and rn1 by lesson; board communication is Blast Radius's module; rc1-5 keeps the revenue slides.
'use strict';
const D = 'Draft', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'al1', lane: 'chief-revenue-officer', title: 'Aligning sales, marketing and customer success', prefix: 'al1', qPrefix: 'AL1', cPrefix: 'AL1C' },
  sources: {
    al1a: ['HubSpot blog, E. Mirman, How to create a service level agreement for better sales and marketing alignment (updated Jan 31, 2025)', 'https://blog.hubspot.com/blog/tabid/6307/bid/34212/how-to-create-a-service-level-agreement-sla-for-better-sales-marketing-alignment.aspx', 'Read'],
    al1b: ['Foundry blog, Is the MQL undermining marketing? (Jun 28, 2023)', 'https://foundryco.com/blog/is-the-mql-undermining-marketing/', 'Read'],
    al1c: ['Forrester blog, K. Cunningham, Why we have a new waterfall for 2021 (Apr 27, 2021)', 'https://www.forrester.com/blogs/why-we-have-a-new-waterfall-for-2021-and-why-you-should-care', 'Read'],
    al1d: ['Gainsight blog, N. Mehta, 5 step playbook for nailing pre to post-sales outcomes handoff (Aug 4, 2020)', 'https://www.gainsight.com/blog/5-step-playbook-for-nailing-pre-to-post-sales-outcomes-handoff/', 'Read'],
    al1e: ['Forrester blog, A. Hawthorne, Reconfiguring reporting lines is no quick fix (Mar 20, 2023)', 'https://www.forrester.com/blogs/reconfiguring-reporting-lines-is-no-quick-fix-insights-from-our-b2b-marketing-predictions-webinar', 'Read'],
    al1f: ['Winning by Design, The Bowtie (page modified Oct 30, 2026)', 'https://winningbydesign.com/bowtie', 'Read'],
    al1g: ['McKinsey, A bigger, bolder vision: how chief revenue officers are propelling growth from the C-suite (Jul 21, 2023)', 'https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/a-bigger-bolder-vision-how-CROs-are-propelling-growth-from-the-C-suite', 'Read']
  },
  lessons: [
    { id: 'al1-1', title: 'Shared targets and shared definitions', status: D, levels: [VP], sources: ['al1a', 'al1b', 'al1c'], links: [], body: [
      'HubSpot derives marketing\'s lead goal from the sales quota: take the share of revenue that comes from marketing leads, divide by the average deal size to get the customers needed, then divide by the lead-to-customer close rate to get the leads needed. Marketing\'s target is then a slice of the sales number. (Read, HubSpot, 2025)',
      'Write the definitions down once and use them in every report: lead, MQL, SQL, opportunity and churn. The funnel deck (lf1-2) covers MQL, SAL and SQL. Churn needs the same care with customer success: whether a downgrade counts, and whether a lost customer leaves the books on the notice date or at the end of the term. (Inferred)',
      'Definitions drift without this. A Foundry poll of more than 130 marketers in 2023 found no single MQL definition: hand-raisers who book a demo were the top answer at 37%, activity such as downloads 30% and intent scores 22%. Foundry calls the poll informal. (Read, Foundry, 2023)',
      'Forrester moved its waterfall from leads to opportunities because several people from one buying group become leads while usually only one lead attaches to the opportunity. Counted by leads, conversion looks low even when opportunities close at a healthy rate. (Read, Forrester, 2021)'
    ] },
    { id: 'al1-2', title: 'The handoffs and their SLAs', status: D, levels: [VP], sources: ['al1a', 'al1d'], links: [], body: [
      'Three handoffs carry the revenue: lead to opportunity, closed-won to onboarding, and renewal and expansion. Each needs one owner, an entry rule, a time limit and a record of what passes across. (Inferred)',
      'For lead to opportunity, HubSpot\'s SLA has marketing commit to a lead number and sales commit to how fast and how persistently reps follow up. Sales reports speed (average time to first follow-up) and depth (follow-up attempts on leads not yet reached). The routing deck (lr1-3) covers the two-way SLA. (Read, HubSpot, 2025)',
      'For closed-won to onboarding, Gainsight\'s Nick Mehta argued in 2020 that a bare handoff fails. Agree a company-wide list of customer outcomes, have reps record the buyer\'s goals during the sale, and map them to a success plan so CSMs do not chase reps for the reason the customer bought. The onboarding deck (ob1-3) covers the handoff meeting. (Read, Gainsight, 2020)',
      'For renewal and expansion, the renewals deck (rn1-2) shows Gainsight\'s split and the alternatives. The revenue leader writes the owner per segment and defines, for comp, where expansion ends and new business begins. (Inferred)'
    ] },
    { id: 'al1-3', title: 'One funnel and one revenue number', status: D, levels: [VP, C], sources: ['al1c', 'al1e', 'al1f', 'al1g'], links: ['dr-sm-13'], body: [
      'Forrester\'s 2021 revenue waterfall counts three opportunity types: new logo, cross-sell and upsell to existing customers, and retention. Each converts at its own rate and pace, so the mix shapes how the whole engine performs. (Read, Forrester, 2021)',
      'Forrester\'s Amy Hawthorne wrote in 2023 that about 77% of the average B2B organization\'s revenue comes from existing customers, yet only 42% of B2B marketers run demand programs across the customer lifecycle. (Read, Forrester, 2023)',
      'Winning by Design\'s bowtie is one name for the idea: a single lifecycle view that joins acquisition to onboarding, impact and expansion after the sale. (Read, Winning by Design)',
      'McKinsey\'s 2023 article describes the Chief Revenue Officer\'s core task as building a single revenue engine, with targets cascading from company goals to activity levels through conversion rates and revenue per deal (Read, McKinsey, 2023). In practice, one report shows new, expansion and renewal bookings together, each team\'s target is a slice of it, and retention measures sit beside it on the definitions in Dry Run. (Inferred)'
    ] },
    { id: 'al1-4', title: 'Settling lead-quality disputes with data', status: D, levels: [VP], sources: ['al1a', 'al1e'], links: [], body: [
      'The usual dispute: sales says the leads are poor, and marketing says sales does not follow up. Both claims can be checked with data both teams already accept. (Inferred)',
      'Check follow-up first with HubSpot\'s speed and depth measures. A lead nobody worked says nothing about its quality (Read, HubSpot, for the measures; Inferred for the order). Then compare conversion to opportunity and to closed-won by source and segment, for worked leads only, over the same period for both teams, which HubSpot also asks for. (Read, HubSpot, for the same period; Inferred for the comparison)',
      'Forrester reports that organizations that moved from MQLs to opportunities talk about the deal: which opportunities were found, validated and engaged across the buying group. That moves the argument to whether opportunities progressed. The routing deck (lr1-3) adds the rule to report both sides on one page. (Read, Forrester, 2023; Inferred for the effect on disputes)'
    ] }
  ],
  questions: [
    { id: 'AL1-01', lesson: 'al1-1', level: 'Remember', stem: 'In HubSpot\'s SLA method, what does marketing\'s lead goal work back from?',
      options: ['The sales quota, through deal size and close rate', 'Last year\'s lead volume plus a growth factor', 'The marketing budget divided by cost per lead', 'The number of SDRs times each one\'s monthly capacity'], answer: 0,
      why: 'HubSpot starts from the quota, takes marketing\'s share, divides by deal size and then by the close rate.',
      whyNot: { 1: 'Last year\'s volume ignores what the quota needs.', 2: 'Budget sets cost, and the goal comes from revenue.', 3: 'SDR capacity limits follow-up; it does not set the goal.' } },
    { id: 'AL1-02', lesson: 'al1-1', level: 'Apply', stem: 'Sales counts a downgrade at renewal as churn and customer success counts only lost logos. What should the revenue leader do first?',
      options: ['Let each team keep its own figure in its own reports', 'Write one churn definition both teams report against', 'Use the customer success figure, since it owns renewal', 'Average the two figures in the board deck'], answer: 1,
      why: 'Churn is one of the definitions to write once and use in every report.',
      whyNot: { 0: 'Two figures for one measure is the problem itself.', 2: 'Ownership of renewal does not settle the definition.', 3: 'An average of two definitions measures nothing.' } },
    { id: 'AL1-03', lesson: 'al1-1', level: 'Analyze', stem: 'Marketing reports a low lead-to-close rate while opportunities close at a healthy rate. Per Forrester, what explains it?',
      options: ['Sales reps are quietly ignoring most of the leads marketing passes', 'Opportunities are being created before leads are qualified', 'Several leads from one buying group attach to one opportunity', 'Marketing\'s scoring weights form fills too heavily'], answer: 2,
      why: 'Forrester notes that several people in a buying group become leads, while usually only one lead attaches to the opportunity.',
      whyNot: { 0: 'Possible, but the healthy opportunity close rate points to counting.', 1: 'That would lower the opportunity close rate.', 3: 'Scoring affects volume; it does not explain the counting gap.' } },
    { id: 'AL1-04', lesson: 'al1-2', level: 'Remember', stem: 'In HubSpot\'s SLA, which two measures report the sales side?',
      options: ['Win rate and average deal size', 'Lead score and form-fill volume each week', 'Pipeline coverage and forecast accuracy by week', 'Speed to first follow-up and depth of attempts'], answer: 3,
      why: 'HubSpot has sales report speed (time to first follow-up) and depth (attempts on leads not yet reached).',
      whyNot: { 0: 'Those are later-stage sales measures.', 1: 'Those describe marketing\'s side.', 2: 'Those belong to the forecast, outside the SLA.' } },
    { id: 'AL1-05', lesson: 'al1-2', level: 'Apply', stem: 'CSMs keep chasing account executives after close to learn why the customer bought. What does Gainsight\'s playbook suggest?',
      options: ['Capture the buyer\'s goals in the CRM during the sale', 'Add a longer kickoff call after the contract is signed', 'Have the account executive run onboarding for a quarter', 'Pay account executives a bonus for on-time onboarding'], answer: 0,
      why: 'Gainsight has reps record desired outcomes during the sale, mapped to a success plan, so the reason travels with the record.',
      whyNot: { 1: 'A longer call still depends on memory after the fact.', 2: 'That moves the work without capturing the goals.', 3: 'A bonus does not record what the customer wanted.' } },
    { id: 'AL1-06', lesson: 'al1-2', level: 'Evaluate', stem: 'At a software company, customer success assumes account executives own enterprise renewals, and they assume the reverse. What is the best fix?',
      options: ['Give each renewal to whichever team flags it first', 'Let both teams work every renewal and split the credit evenly', 'Write the renewal and expansion owner for each segment', 'Move renewals to finance, which sends the invoices'], answer: 2,
      why: 'Each handoff needs one written owner; per segment, because the split often differs for the largest accounts.',
      whyNot: { 0: 'First to flag rewards speed and still leaves gaps.', 1: 'Shared credit keeps two owners, which is the failure.', 3: 'Invoicing is not account work.' } },
    { id: 'AL1-07', lesson: 'al1-3', level: 'Understand', stem: 'Which opportunity types does Forrester\'s 2021 revenue waterfall count?',
      options: ['Inbound, outbound and partner-sourced deals', 'New logo, cross-sell and upsell, and retention', 'Small, mid-market and enterprise segments', 'Marketing-sourced, sales-sourced and SDR-sourced deals'], answer: 1,
      why: 'Forrester added existing-customer cross-sell and upsell and retention to new-logo opportunities.',
      whyNot: { 0: 'Those are sources, a different cut.', 2: 'Those are segments, a different cut.', 3: 'Those are sourcing credits, a different cut.' } },
    { id: 'AL1-08', lesson: 'al1-3', level: 'Apply', stem: 'A new Chief Revenue Officer wants one revenue number for the whole team. Which report fits?',
      options: ['Separate monthly decks from marketing, sales and customer success teams', 'Marketing-sourced pipeline as the headline figure for all teams', 'New-logo bookings alone, because renewals are predictable', 'New, expansion and renewal bookings in one view, each team a slice'], answer: 3,
      why: 'One number covers all three motions, and each team\'s target is a part of it.',
      whyNot: { 0: 'Separate decks give three numbers.', 1: 'Sourced pipeline is one input and leaves out existing customers.', 2: 'Most B2B revenue comes from existing customers, per Forrester.' } },
    { id: 'AL1-09', lesson: 'al1-4', level: 'Apply', stem: 'Sales says this quarter\'s marketing leads are poor. Which check comes first?',
      options: ['Whether the leads were worked within the SLA', 'Whether marketing spent its full budget', 'Whether the lead score threshold moved up', 'Whether a competitor launched a new product this quarter'], answer: 0,
      why: 'A lead nobody worked says nothing about its quality, so follow-up is checked before conversion.',
      whyNot: { 1: 'Spend does not tell you how leads converted.', 2: 'Worth checking later; it comes after follow-up.', 3: 'A market shift is a guess until the data is checked.' } },
    { id: 'AL1-10', lesson: 'al1-4', level: 'Analyze', stem: 'Worked leads from source A convert as well as source B, but far more of A\'s leads were never worked. What does that show?',
      options: ['Source A leads are lower quality and should be cut', 'The gap is follow-up, and source A quality holds up', 'Source B leads are being over-scored by marketing', 'Both sources should pause until the SLA is rewritten'], answer: 1,
      why: 'Equal conversion among worked leads means quality is similar; the shortfall is leads never followed up.',
      whyNot: { 0: 'The worked-lead comparison shows similar quality.', 2: 'Nothing here points to B\'s scoring.', 3: 'Pausing stops pipeline without fixing follow-up.' } }
  ],
  cards: [
    { id: 'AL1C-01', front: 'Marketing\'s lead goal (HubSpot)', back: 'Work back from the sales quota: marketing\'s share, then deal size, then close rate.' },
    { id: 'AL1C-02', front: 'Definitions to write once', back: 'Lead, MQL, SQL, opportunity and churn, used the same way in every report.' },
    { id: 'AL1C-03', front: 'Why lead conversion looks low (Forrester)', back: 'Several leads from one buying group; usually one attaches to the opportunity.' },
    { id: 'AL1C-04', front: 'The three revenue handoffs', back: 'Lead to opportunity, closed-won to onboarding, renewal and expansion. One owner each.' },
    { id: 'AL1C-05', front: 'Sales side of the SLA (HubSpot)', back: 'Speed to first follow-up and depth of attempts.' },
    { id: 'AL1C-06', front: 'Closed-won to onboarding (Gainsight)', back: 'Capture the buyer\'s goals during the sale and map them to a success plan.' },
    { id: 'AL1C-07', front: 'One revenue number', back: 'New, expansion and renewal bookings in one view; each team\'s target is a slice.' },
    { id: 'AL1C-08', front: 'Lead-quality dispute: first check', back: 'Were the leads worked within the SLA? Then compare conversion of worked leads by source.' }
  ]
};
