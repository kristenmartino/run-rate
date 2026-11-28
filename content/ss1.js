// Sales strategy (ss1), Sales leadership lane. Outline approved by Kristen Nov 28, 2026 (Phase 2 decisions 1 and 2).
// Every lesson paragraph ends with its tier. Numbers come from math/numbers.js through {{key|format}} placeholders.
// Boundary: go-to-market motions and channels are Going Concern's (gtm deck); strategic account management is Dry Run's
// (SAV cards). Both are linked, not restated. Questions are original.
'use strict';
const D = 'Draft', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'ss1', lane: 'sales', title: 'Sales strategy', prefix: 'ss1', qPrefix: 'SS1', cPrefix: 'SS1C' },
  lessons: [
    { id: 'ss1-1', title: 'Coverage models: field, inside, hybrid and partners', status: D, levels: [VP, C], sources: ['sfInOut'], links: ['gc-gtm'], body: [
      'Inside reps sell by phone, email and video; outside, or field, reps travel to meet buyers. Salesforce describes inside sales as lower overhead, with smaller deals, higher volume and shorter cycles, and outside sales as suited to larger accounts and complex, high-value deals. (Read, Salesforce)',
      'Many teams run a hybrid: inside reps make first contact and qualify, then hand promising deals to field reps, with in-person visits kept for the meetings that matter most. (Read, Salesforce)',
      'Partners and resellers are a third route: they extend reach into markets you cannot staff, at the cost of margin and control over the customer. Going Concern\'s go-to-market deck, linked below, covers motions and channels. (Inferred)',
      'A coverage model is a decision about cost to serve: put expensive coverage where the deal size and complexity pay for it. (Inferred)'
    ] },
    { id: 'ss1-2', title: 'Cost to serve', status: D, levels: [VP, C], sources: ['sfInOut'], links: [], body: [
      'Cost to serve, as used here, is the sales cost of covering one account for a year: a rep\'s fully loaded cost divided by the accounts they can cover well. Finance and customer success teams often add support and onboarding to the term. (Inferred)',
      'Example: a field rep costing {{ss.fieldCost|$}} covers {{ss.fieldAccts}} accounts, {{ss.field|$}} each. An inside rep costing {{ss.insideCost|$}} covers {{ss.insideAccts}} accounts, {{ss.inside|$}} each, {{ss.ratio|x1}} less per account. (Computed)',
      'On an account paying {{ss.acv|$}} a year, field coverage spends {{ss.fieldShare|%0}} of the contract on sales; inside coverage spends {{ss.insideShare|%1}}. Field coverage pays off only on larger or more complex accounts. (Computed)',
      'Salesforce describes inside sales as lower overhead, suited to smaller deals at higher volume. The numbers above are invented; the point is the comparison. (Read, Salesforce; Inferred for the example)'
    ] },
    { id: 'ss1-3', title: 'Segmentation', status: D, levels: [VP], sources: ['sfTerritory'], links: [], body: [
      'Segmentation sorts accounts into groups that need different coverage. Salesforce\'s territory guide suggests segmenting on overlapping firmographics such as industry, revenue and employee count, after auditing historical data for your most profitable customers. (Read, Salesforce)',
      'Common segments are by company size (enterprise, mid-market, small business), by industry, and by region. Size usually decides the coverage model; industry decides what reps need to know. (Inferred)',
      'Set financial goals for each segment and work back to the pipeline it needs; Salesforce lists that as a step before carving territories. (Read, Salesforce)'
    ] },
    { id: 'ss1-4', title: 'Account tiering', status: D, levels: [VP], sources: ['sfTerritory'], links: ['dr-sav-07', 'dr-sav-08', 'dr-sav-20'], body: [
      'Tiering ranks accounts within a segment by potential, so the best coverage goes where the money is. A tier 1 account might get a named rep, an account plan and executive sponsorship; a tier 3 account might get pooled inside coverage. (Inferred)',
      'Salesforce\'s territory guide suggests matching your strongest sellers with complex, high-value accounts and newer reps with lower-tier segments. (Read, Salesforce)',
      'Tiers should move: an account that expands or shows buying signals moves up, and one that stalls moves down, with coverage following. Dry Run\'s strategic account cards, linked below, cover account planning for top-tier accounts. (Inferred)'
    ] },
    { id: 'ss1-5', title: 'Territories: geographic, named, vertical and hybrid', status: D, levels: [VP, C], sources: ['sfTerritory'], links: [], body: [
      'Salesforce describes several territory types: geographic (cities, states or zip codes, suited to field teams), named accounts (reserved for high-priority enterprise targets), industry or vertical, product, and hybrids that combine them. (Read, Salesforce)',
      'Balance matters more than shape. Reps with too many accounts ignore high-potential prospects, and reps with too few struggle to hit targets; Salesforce suggests reviewing the map quarterly and keeping compensation fair so every territory has a realistic path to target. (Read, Salesforce)',
      'Moving accounts between reps costs relationships and pipeline, so change territories on a schedule, explain why, and decide in advance who gets credit for deals in flight. (Read, Salesforce, for explaining the reasoning; Inferred for the rest)'
    ] }
  ],
  questions: [
    { id: 'SS1-01', lesson: 'ss1-1', level: 'Remember', stem: 'How does Salesforce describe inside sales compared with outside sales?',
      options: ['Lower overhead, smaller deals, higher volume, shorter cycles', 'Higher overhead, larger deals, lower volume and much longer cycles', 'Used only for renewals of existing customers', 'Limited to companies that sell physical products'], answer: 0,
      why: 'Salesforce describes inside sales as lower overhead, with smaller deals, higher volumes and shorter cycles.',
      whyNot: { 1: 'That describes outside, or field, sales.', 2: 'Inside reps sell new business too.', 3: 'Inside sales is common in software.' } },
    { id: 'SS1-02', lesson: 'ss1-1', level: 'Apply', stem: 'In a hybrid model, how do inside and field reps usually split the work?',
      options: ['Field reps qualify; inside reps close the largest deals', 'Each rep picks the accounts they prefer', 'Inside reps qualify and hand promising deals to the field', 'Inside and field reps both call every account in parallel'], answer: 2,
      why: 'Salesforce describes inside reps handling first contact and qualification, then passing high-potential leads to outside reps.',
      whyNot: { 0: 'That reverses the usual split.', 1: 'Coverage follows the model, not rep preference.', 3: 'Double coverage costs twice and confuses the buyer.' } },
    { id: 'SS1-03', lesson: 'ss1-1', level: 'Evaluate', stem: 'Your product sells for $8,000 a year to small businesses nationwide. Which coverage fits best?',
      options: ['A field team with regional offices', 'Inside sales, with partners for reach', 'Named-account executives for every customer', 'Executive sponsorship for each new account'], answer: 1,
      why: 'Small contracts spread nationally cannot carry field costs; inside coverage, plus partners where they add reach, fits the deal size.',
      whyNot: { 0: 'Field costs would eat most of an $8,000 contract.', 2: 'Named coverage is for high-priority enterprise accounts.', 3: 'Executive sponsorship is for the top tier, not every small account.' } },
    { id: 'SS1-04', lesson: 'ss1-2', level: 'Apply', stem: 'A field rep costs {{ss.fieldCost|$}} a year and covers {{ss.fieldAccts}} accounts. What is the cost to serve one account?',
      options: ['{{ss.inside|$}}', '{{ss.fieldCost|$}}', '{{ss.acv|$}}', '{{ss.field|$}}'], answer: 3,
      why: '{{ss.fieldCost|$}} ÷ {{ss.fieldAccts}} = {{ss.field|$}} per account.',
      whyNot: { 0: 'That is the inside rep\'s cost per account.', 1: 'That is the rep\'s whole cost, not per account.', 2: 'That is the contract value, not the cost to serve.' } },
    { id: 'SS1-05', lesson: 'ss1-2', level: 'Analyze', stem: 'Accounts pay {{ss.acv|$}} a year. Field coverage costs {{ss.field|$}} per account; inside coverage costs {{ss.inside|$}}. What follows?',
      options: ['Field coverage is cheaper because each account gets more time', 'The two models cost the same once travel is removed', 'Coverage cost does not affect which model to choose', 'Field coverage spends {{ss.fieldShare|%0}} of the contract; inside fits better'], answer: 3,
      why: '{{ss.field|$}} ÷ {{ss.acv|$}} = {{ss.fieldShare|%0}} of the contract on sales, against {{ss.insideShare|%1}} for inside coverage.',
      whyNot: { 0: 'More time per account is exactly what makes field coverage expensive.', 1: 'The example costs already differ by {{ss.ratio|x1}}.', 2: 'Cost to serve is the core of the coverage decision.' } },
    { id: 'SS1-06', lesson: 'ss1-2', level: 'Understand', stem: 'What does cost to serve measure?',
      options: ['The price the customer pays each year', 'What it costs to cover one account for a year', 'A rep\'s base salary before commission', 'The marketing spend to create one lead'], answer: 1,
      why: 'Cost to serve is the cost of covering one account, found by dividing a rep\'s fully loaded cost by the accounts they cover.',
      whyNot: { 0: 'That is the contract value.', 2: 'Base salary is one part of a rep\'s cost, not cost per account.', 3: 'That is cost per lead, a marketing measure.' } },
    { id: 'SS1-07', lesson: 'ss1-3', level: 'Remember', stem: 'Which firmographics does Salesforce\'s territory guide suggest combining for segmentation?',
      options: ['Rep tenure, quota and region', 'Deal stage and forecast category', 'Industry, revenue and employee count', 'Website visits and email opens'], answer: 2,
      why: 'Salesforce suggests segmenting on overlapping firmographics such as industry, revenue and employee count.',
      whyNot: { 0: 'Those describe reps, not accounts.', 1: 'Those describe deals, not accounts.', 3: 'Those are engagement signals, not firmographics.' } },
    { id: 'SS1-08', lesson: 'ss1-3', level: 'Apply', stem: 'You have segments by size and by industry. Which usually decides the coverage model?',
      options: ['Company size', 'Industry', 'Region', 'Rep preference'], answer: 0,
      why: 'Size drives deal value and complexity, which decide what coverage the account can pay for; industry decides what reps need to know.',
      whyNot: { 1: 'Industry shapes expertise, not usually the coverage model.', 2: 'Region matters for field travel, but size comes first.', 3: 'Coverage follows the accounts, not preference.' } },
    { id: 'SS1-09', lesson: 'ss1-4', level: 'Apply', stem: 'Per Salesforce\'s territory guide, who should cover your most complex, high-value accounts?',
      options: ['Your newest reps, so they learn faster', 'Your strongest sellers', 'Whoever has the fewest accounts today', 'A rotating pool of reps'], answer: 1,
      why: 'Salesforce suggests matching the strongest sellers with complex, high-value accounts and newer reps with lower tiers.',
      whyNot: { 0: 'That is the reverse of the guidance.', 2: 'Account count is not the matching rule.', 3: 'Rotation breaks the relationship these accounts need.' } },
    { id: 'SS1-10', lesson: 'ss1-4', level: 'Evaluate', stem: 'A tier 3 account doubled its usage and is asking about an enterprise plan. What should happen to its coverage?',
      options: ['Move it up a tier and review its coverage', 'Leave it alone; tiers are set once a year', 'Move it down to save rep time', 'Hand it to marketing automation only'], answer: 0,
      why: 'Tiers should move with potential; an account showing buying signals moves up and gets coverage to match.',
      whyNot: { 1: 'Static tiers leave growing accounts under-covered.', 2: 'Growth is a reason for more coverage, not less.', 3: 'An account asking about an enterprise plan needs a person.' } },
    { id: 'SS1-11', lesson: 'ss1-5', level: 'Remember', stem: 'Which territory type does Salesforce describe as suited to field teams that meet buyers in person?',
      options: ['Product territories', 'Named-account territories', 'Geographic territories', 'Round-robin assignment'], answer: 2,
      why: 'Geographic territories assign cities, states or zip codes and suit field teams that travel.',
      whyNot: { 0: 'Product territories follow product lines that need specialist knowledge.', 1: 'Named accounts are for high-priority enterprise targets, wherever they are.', 3: 'Round robin spreads leads evenly; it is not tied to location.' } },
    { id: 'SS1-12', lesson: 'ss1-5', level: 'Analyze', stem: 'One rep has 400 accounts and misses quota; another has 60 and also misses. What is the most likely pattern?',
      options: ['Both reps need a new methodology', 'Quota should be cut for everyone', 'The CRM is counting some accounts twice for both reps', 'Territories are unbalanced in both directions'], answer: 3,
      why: 'Too many accounts means high-potential ones get ignored; too few means not enough opportunity. Both are signs of unbalanced territories.',
      whyNot: { 0: 'The pattern points at territory design, not selling skill.', 1: 'Cutting quota hides the imbalance instead of fixing it.', 2: 'Nothing suggests a data error.' } }
  ],
  cards: [
    { id: 'SS1C-01', front: 'Inside sales', back: 'Selling by phone, email and video: lower overhead, smaller deals, higher volume, shorter cycles.' },
    { id: 'SS1C-02', front: 'Field (outside) sales', back: 'Selling in person: larger accounts, complex high-value deals, longer cycles.' },
    { id: 'SS1C-03', front: 'Hybrid coverage', back: 'Inside reps qualify and hand promising deals to field reps.' },
    { id: 'SS1C-04', front: 'Partner coverage', back: 'Resellers and partners extend reach at the cost of margin and control.' },
    { id: 'SS1C-05', front: 'Cost to serve', back: 'A rep\'s fully loaded cost ÷ the accounts they cover well.' },
    { id: 'SS1C-06', front: 'Segmentation', back: 'Grouping accounts by firmographics (industry, revenue, employee count) for different coverage.' },
    { id: 'SS1C-07', front: 'Account tiering', back: 'Ranking accounts by potential so the best coverage goes where the money is.' },
    { id: 'SS1C-08', front: 'Named-account territory', back: 'A list of high-priority enterprise accounts reserved for one rep or team.' },
    { id: 'SS1C-09', front: 'Territory balance', back: 'Too many accounts and reps ignore high-potential ones; too few and they cannot reach target.' },
    { id: 'SS1C-10', front: 'Changing territories', back: 'On a schedule, with the reasoning explained and credit for deals in flight decided in advance.' }
  ]
};
