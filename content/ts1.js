// The revenue tech stack (ts1), RevOps lane. Outline approved by Kristen Nov 28, 2026 (Phase 2 decisions 1 and 2).
// Vendor ownership and product status were checked on Nov 28, 2026 on the vendors' own pages or in search results of
// them; each is tagged. Every lesson paragraph ends with its tier. Questions are original.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp';
module.exports = {
  deck: { id: 'ts1', lane: 'revops', title: 'The revenue tech stack', prefix: 'ts1', qPrefix: 'TS1', cPrefix: 'TS1C' },
  lessons: [
    { id: 'ts1-1', title: 'The CRM as system of record', status: D, levels: [DIR, VP], sources: ['sfObjects', 'hsLifecycle'], links: [], body: [
      'The CRM, such as Salesforce or HubSpot, holds the accounts, contacts, leads and opportunities every other revenue tool reads from or writes to. (Read, Trailhead, for the objects; Inferred for the role)',
      'Decide which system owns each field. If the engagement tool, the data provider and the CRM can all write a contact\'s title, the last sync wins and nobody knows which value is right. (Inferred)',
      'Lifecycle, stage and ownership rules live in the CRM; the other tools should follow them, not define their own. (Read, HubSpot, for lifecycle rules; Inferred for the principle)'
    ] },
    { id: 'ts1-2', title: 'Quoting: CPQ and what replaced it at Salesforce', status: D, levels: [DIR, VP], sources: ['sfCpqEos'], links: ['gc-o2c'], body: [
      'Configure-price-quote (CPQ) software builds quotes from the product catalog, price books and discount rules, and routes discounts for approval. (Inferred)',
      'Salesforce describes Salesforce CPQ as end of sale, not end of life: existing customers keep support and critical fixes, new product work goes to Revenue Cloud Advanced, and there is no forced migration. (Relayed, Salesforce)',
      'A CPQ change touches quoting, approvals, contracts and billing at once, so plan it with finance and the deal desk; the order-to-cash steps after the quote are in Going Concern. (Inferred)'
    ] },
    { id: 'ts1-3', title: 'Engagement and conversation intelligence', status: D, levels: [DIR], sources: ['slMerger', 'outreachSn', 'gongArr'], links: [], body: [
      'Sales engagement tools run sequences of emails, calls and tasks; conversation intelligence records and transcribes calls and surfaces deal risk. The categories have been merging into broader platforms. (Inferred)',
      'Clari and Salesloft completed their merger on December 3, 2025, as Clari + Salesloft, with Steve Cox as chief executive. Salesloft\'s site lists Cadence, Conversation Intelligence and Clari Forecast under one platform. (Read, Salesloft)',
      'Outreach, founded in 2014, calls itself an agentic AI platform for revenue teams and announced a ServiceNow integration in May 2026. Gong said in May 2026 that its annual recurring revenue topped $500 million. (Relayed, the companies\' press releases)'
    ] },
    { id: 'ts1-4', title: 'Data providers and forecasting tools', status: D, levels: [DIR, VP], sources: ['ziGtm', 'slMerger'], links: [], body: [
      'Data providers such as ZoomInfo enrich accounts and contacts with firmographics and contact details. ZoomInfo changed its Nasdaq ticker from ZI to GTM on May 13, 2025. (Relayed, ZoomInfo investor relations)',
      'Forecasting tools read pipeline and activity from the CRM and engagement tools and produce a forecast and deal-risk view; Clari\'s forecast product now sits in the Clari + Salesloft platform. (Read, Salesloft; Inferred for the description)',
      'Enrichment is only as good as its match rate and freshness. Measure both before renewing, on a sample of your own records. (Inferred)'
    ] },
    { id: 'ts1-5', title: 'Build versus buy, and integration', status: D, levels: [VP], sources: ['slMerger'], links: [], body: [
      'Buy what is a commodity and the vendor will keep improving; build what encodes how your company sells and would change if you changed the motion. (Inferred)',
      'Every tool added is another sync to maintain and another place a field can be overwritten. Map where each object\'s data lives and which direction it flows before signing. (Inferred)',
      'Vendors merge and rename. Check each vendor\'s current owner and product names on its own pages before a renewal or an interview; the Clari and Salesloft merger is a recent example. (Read, Salesloft; Inferred for the advice)'
    ] }
  ],
  questions: [
    { id: 'TS1-01', lesson: 'ts1-1', level: 'Understand', stem: 'Why should one system own each field in the revenue stack?',
      options: ['Several writers mean the last sync wins', 'Only the CRM can store contact titles', 'Vendors charge per field that is synced', 'Reports can read one system only'], answer: 0,
      why: 'If several tools write the same field, the last sync wins and nobody knows which value is right.',
      whyNot: { 1: 'Other tools can store titles; the problem is several writers.', 2: 'Pricing per field is not the reason.', 3: 'Reports can join systems; ownership is about writes.' } },
    { id: 'TS1-02', lesson: 'ts1-1', level: 'Apply', stem: 'An engagement tool sets its own lead stages. What should RevOps do?',
      options: ['Keep both sets for flexibility', 'Make it follow the CRM\'s stages', 'Move all stages into the engagement tool', 'Let each rep choose a set'], answer: 1,
      why: 'Stage and lifecycle rules live in the CRM; other tools follow them.',
      whyNot: { 0: 'Two stage sets give two funnels.', 2: 'The CRM is the system of record.', 3: 'Rep choice makes the funnel unreadable.' } },
    { id: 'TS1-03', lesson: 'ts1-1', level: 'Analyze', stem: 'Contact titles change every night with no one editing them. What is the likely cause?',
      options: ['A validation rule firing at night', 'Reps editing from mobile apps', 'Two tools syncing the same field', 'Field history tracking being off'], answer: 2,
      why: 'Two tools writing one field overwrite each other on every sync.',
      whyNot: { 0: 'Validation rules block saves; they do not change values.', 1: 'The prompt says no one is editing.', 3: 'History tracking records changes; it does not cause them.' } },
    { id: 'TS1-04', lesson: 'ts1-2', level: 'Remember', stem: 'How does Salesforce describe Salesforce CPQ\'s status?',
      options: ['End of life, with a forced migration', 'End of sale, not end of life', 'Merged into HubSpot', 'Renamed Revenue Cloud Billing'], answer: 1,
      why: 'Salesforce calls it end of sale, not end of life; existing customers keep support and there is no forced migration.',
      whyNot: { 0: 'It is not end of life, and migration is not forced.', 2: 'HubSpot is a separate company.', 3: 'Revenue Cloud Billing is a separate product for billing.' } },
    { id: 'TS1-05', lesson: 'ts1-2', level: 'Understand', stem: 'Where does Salesforce say new quote-to-cash product work now goes?',
      options: ['Salesforce CPQ', 'Revenue Cloud Advanced', 'Sales Cloud Starter', 'Field Service'], answer: 1,
      why: 'Salesforce says innovation is focused on Revenue Cloud Advanced (and Revenue Cloud Billing).',
      whyNot: { 0: 'CPQ is in maintenance.', 2: 'Starter is not the quote-to-cash product.', 3: 'Field Service is unrelated to quoting.' } },
    { id: 'TS1-06', lesson: 'ts1-2', level: 'Evaluate', stem: 'Who should be in the room for a CPQ replacement?',
      options: ['Sales operations alone', 'IT and the vendor only', 'Finance, deal desk, sales operations and IT', 'Marketing, product management and the vendor'], answer: 2,
      why: 'Quoting touches approvals, contracts and billing, so finance and the deal desk have to plan it with sales operations and IT.',
      whyNot: { 0: 'Sales operations alone misses billing and approvals.', 1: 'IT and the vendor miss the business rules.', 3: 'Marketing and product are not the main owners of quoting.' } },
    { id: 'TS1-07', lesson: 'ts1-3', level: 'Remember', stem: 'When did Clari and Salesloft complete their merger?',
      options: ['August 7, 2025', 'May 13, 2025', 'March 4, 2026', 'December 3, 2025'], answer: 3,
      why: 'Salesloft\'s release dated December 3, 2025 announced the completed merger.',
      whyNot: { 0: 'August 2025 was the announcement of the agreement.', 1: 'May 13, 2025 is when ZoomInfo\'s new ticker took effect.', 2: 'March 2026 is unrelated to the merger.' } },
    { id: 'TS1-08', lesson: 'ts1-3', level: 'Understand', stem: 'What does a conversation intelligence tool do?',
      options: ['Sends email sequences and call tasks on a schedule', 'Enriches contacts with phone numbers', 'Builds quotes from a price book', 'Records and transcribes calls, flags deal risk'], answer: 3,
      why: 'Conversation intelligence records and analyses calls.',
      whyNot: { 0: 'That is sales engagement.', 1: 'That is a data provider.', 2: 'That is CPQ.' } },
    { id: 'TS1-09', lesson: 'ts1-4', level: 'Apply', stem: 'A data provider is up for renewal. What should RevOps measure first?',
      options: ['Match rate and freshness on a sample of your records', 'The number of data fields and filters the vendor offers you', 'The vendor\'s total customer count', 'How many reps log in each week'], answer: 0,
      why: 'Enrichment is worth what it matches and how current it is, measured on your own data.',
      whyNot: { 1: 'Field count says nothing about accuracy.', 2: 'Customer count says nothing about your records.', 3: 'Logins measure use, not data quality.' } },
    { id: 'TS1-10', lesson: 'ts1-4', level: 'Remember', stem: 'What is ZoomInfo\'s Nasdaq ticker since May 13, 2025?',
      options: ['ZI', 'ZOOM', 'GTM', 'ZINF'], answer: 2,
      why: 'ZoomInfo changed its ticker from ZI to GTM.',
      whyNot: { 0: 'ZI was the old ticker.', 1: 'ZOOM is not ZoomInfo\'s ticker.', 3: 'ZINF is not its ticker.' } },
    { id: 'TS1-11', lesson: 'ts1-5', level: 'Evaluate', stem: 'Which tool is the better candidate to build in-house?',
      options: ['Email delivery infrastructure', 'Logic that encodes how your company sells', 'Call recording, transcription and their storage', 'Contact data enrichment'], answer: 1,
      why: 'Build what encodes your own motion; buy commodities that vendors keep improving.',
      whyNot: { 0: 'Email delivery is a commodity.', 2: 'Recording and transcription are commodities.', 3: 'Enrichment needs data you cannot build.' } },
    { id: 'TS1-12', lesson: 'ts1-5', level: 'Analyze', stem: 'Before an interview, why check a revenue vendor\'s current owner on its own site?',
      options: ['Owners change often and names follow', 'Interviewers ask for stock tickers', 'Vendors hide pricing otherwise', 'Old names are trademarks you cannot use'], answer: 0,
      why: 'Vendors merge and rename, as Clari and Salesloft did, and stale names date an answer.',
      whyNot: { 1: 'Tickers are rarely the point.', 2: 'Ownership is unrelated to pricing.', 3: 'Using an old name is not a trademark problem.' } }
  ],
  cards: [
    { id: 'TS1C-01', front: 'System of record in the revenue stack', back: 'The CRM: accounts, contacts, leads, opportunities.' },
    { id: 'TS1C-02', front: 'One owner per field', back: 'Otherwise the last sync wins.' },
    { id: 'TS1C-03', front: 'CPQ', back: 'Configure-price-quote: builds quotes from catalog, price books and discount rules.' },
    { id: 'TS1C-04', front: 'Salesforce CPQ status', back: 'End of sale, not end of life; new work goes to Revenue Cloud Advanced (Relayed, Salesforce).' },
    { id: 'TS1C-05', front: 'Clari and Salesloft', back: 'Merger completed December 3, 2025, as Clari + Salesloft; CEO Steve Cox.' },
    { id: 'TS1C-06', front: 'Sales engagement versus conversation intelligence', back: 'Sequences of emails, calls and tasks; recording, transcription and deal risk.' },
    { id: 'TS1C-07', front: 'ZoomInfo\'s ticker', back: 'GTM, from May 13, 2025 (was ZI).' },
    { id: 'TS1C-08', front: 'Judging a data provider', back: 'Match rate and freshness on a sample of your own records.' },
    { id: 'TS1C-09', front: 'Build versus buy', back: 'Buy commodities; build what encodes how you sell.' },
    { id: 'TS1C-10', front: 'Before adding a tool', back: 'Map where each object\'s data lives and which way it flows.' }
  ]
};
