// Attribution for the revenue org (mt1), RevOps lane. Outline approved by Kristen Nov 28, 2026 (Phase 2 decisions 1, 2
// and 5: definitions of GA4's models link Dry Run's AT cards). Every lesson paragraph ends with its tier. Numbers come
// from math/numbers.js (group mx). Questions are original.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp';
module.exports = {
  deck: { id: 'mt1', lane: 'revops', title: 'Attribution for the revenue org', prefix: 'mt1', qPrefix: 'MT1', cPrefix: 'MT1C' },
  lessons: [
    { id: 'mt1-1', title: 'Choosing a model for the question', status: D, levels: [DIR, VP], sources: ['hsAttribution'], links: ['dr-at-01'], body: [
      'An attribution model is a rule for splitting a deal\'s value across the touches before it. Each rule answers a different question, so the choice starts with the question. (Inferred)',
      'First touch asks what introduced the account. Last touch asks what came right before the conversion. Linear gives every touch an equal share. U-shaped weights the introduction and the lead creation; W-shaped adds the opportunity creation. Time decay favours the touches closest to the conversion. (Read, HubSpot, for the rules; Inferred for the questions)',
      'Google Analytics 4 now offers data-driven attribution and two last-click models; Dry Run\'s cards cover those. A revenue team that reports from the CRM and from GA4 is often comparing different models without saying so. (Relayed, Dry Run AT-01; Inferred)'
    ] },
    { id: 'mt1-2', title: 'The rule-based models, side by side', status: D, levels: [DIR], sources: ['hsAttribution'], links: ['dr-at-05'], body: [
      'HubSpot\'s splits: U-shaped 40% first, 40% lead conversion, 20% to the rest; W-shaped 30% first, 30% contact creation, 30% deal creation, 10% to the rest; full path 22.5% each to first, lead creation, deal creation and last, 10% to the rest; J-shaped 20% first, 60% conversion; inverse J-shaped 60% first, 20% conversion. (Read, HubSpot)',
      'HubSpot words U-shaped\'s middle anchor as the lead conversion and W-shaped\'s as the contact creation; this app treats both as the lead touch, the touch that made the person a known contact. (Read, HubSpot; Inferred for the equivalence)',
      'HubSpot\'s time decay uses a 7-day half-life: a touch 8 days before the conversion gets half the credit of one 1 day before. W-shaped exists only in deal create and revenue attribution reports, and full path only in revenue reports. (Read, HubSpot)',
      'A worked path: a {{mx.amount|$}} deal with {{mx.n}} touches (first, lead, two others, opportunity). W-shaped gives {{mx.wAnchor|$}} to each of the three anchors and {{mx.wOther|$}} to each of the others. U-shaped gives {{mx.uAnchor|$}} each to first and lead and {{mx.uOther|$}} to each of the other three. Linear gives {{mx.linear|$}} each. (Computed)',
      'At a {{mx.half}}-day half-life, a touch {{mx.days}} days out weighs {{mx.decayW|%0}} of a touch on the conversion day. Long B2B cycles push nearly all time-decay credit into the last few weeks. (Computed; Inferred for the reading)'
    ] },
    { id: 'mt1-3', title: 'Self-reported attribution', status: D, levels: [DIR, VP], sources: ['callrailSra'], links: [], body: [
      'Self-reported attribution is the original kind: ask the buyer how they heard about you. (Read, CallRail)',
      'CallRail argues it catches influences tracked attribution misses, including dark social, word of mouth and referrals, and brand marketing, and that its weakness is collection: answers scattered across forms and memories that someone has to add up by hand. (Read, CallRail)',
      'CallRail recommends combining self-reported answers with software-based attribution. When the two disagree, the gap is a finding about which channels tracking cannot see, not a reason to pick the one you like. (Read, CallRail; Inferred for the reading)'
    ] },
    { id: 'mt1-4', title: 'Settling credit disputes', status: D, levels: [VP], sources: ['hsAttribution', 'callrailSra'], links: ['dr-at-06'], body: [
      'Agree the question and the model before the results come in, write both down, and keep them for the year. A model chosen after the numbers is a vote for a channel. (Inferred)',
      'Rule-based attribution assigns credit; it does not show that a channel caused a deal. Data-driven attribution compares converting and non-converting paths against a counterfactual, which Dry Run\'s AT-06 explains; an experiment such as a holdout is the stronger test of cause. (Inferred; Relayed, Dry Run AT-06)',
      'For budget decisions show two models side by side, one early-funnel and one late-funnel, plus the self-reported view. A channel that ranks high on all three is a stronger candidate to fund; one that ranks high on one only needs a test first. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'MT1-01', lesson: 'mt1-1', level: 'Understand', stem: 'Why does choosing an attribution model start with the question?',
      options: ['Each model answers a different question', 'Only one model gives the true answer', 'HubSpot requires a question for each report', 'Questions decide how many touches are counted'], answer: 0,
      why: 'Each model is a rule that answers a different question about the path.',
      whyNot: { 1: 'No rule-based model is the true answer; each answers its own question.', 2: 'HubSpot does not require a question; the choice is the team\'s.', 3: 'The touches counted are the same; the split differs.' } },
    { id: 'MT1-02', lesson: 'mt1-1', level: 'Apply', stem: 'The CMO asks which channels introduce new accounts. Which model answers that?',
      options: ['Last touch', 'Time decay', 'First touch', 'Linear'], answer: 2,
      why: 'First touch credits only the introduction.',
      whyNot: { 0: 'Last touch credits the touch before conversion.', 1: 'Time decay favours the latest touches.', 3: 'Linear spreads credit over every touch.' } },
    { id: 'MT1-03', lesson: 'mt1-1', level: 'Analyze', stem: 'Marketing\'s GA4 report and sales\'s CRM report crown different channels for the same deals. Why might that be?',
      options: ['GA4 cannot count paid search', 'The CRM counts only won deals by default', 'They may be using different models', 'One of the systems must have lost data'], answer: 2,
      why: 'GA4 offers data-driven and last-click models; a CRM report may use another rule, so the two can differ with no error.',
      whyNot: { 0: 'GA4 counts paid search.', 1: 'Both can report on the same deals; the model is the likelier gap.', 3: 'Lost data is possible but not required to explain different winners.' } },
    { id: 'MT1-04', lesson: 'mt1-2', level: 'Remember', stem: 'Which split does HubSpot use for its W-shaped model?',
      options: ['40% first, 40% lead, 20% to the rest', '30% each to first, contact and deal creation; 10% the rest', '22.5% each to first, lead, deal and last touch; 10% the rest', '20% first, 60% conversion, 20% the rest'], answer: 1,
      why: 'W-shaped gives 30% to each of three anchors and splits 10% over the rest.',
      whyNot: { 0: 'That is U-shaped.', 2: 'That is full path.', 3: 'That is J-shaped.' } },
    { id: 'MT1-05', lesson: 'mt1-2', level: 'Apply', stem: 'A {{mx.amount|$}} deal has {{mx.n}} touches. Under W-shaped, what does each non-anchor touch get?',
      options: ['{{mx.wAnchor|$}}', '{{mx.linear|$}}', '{{mx.uOther|$}}', '{{mx.wOther|$}}'], answer: 3,
      why: '10% of {{mx.amount|$}} split over the two non-anchor touches is {{mx.wOther|$}} each.',
      whyNot: { 0: 'That is what each anchor gets.', 1: 'That is the linear share.', 2: 'That is the U-shaped share for the other touches.' } },
    { id: 'MT1-06', lesson: 'mt1-2', level: 'Understand', stem: 'With HubSpot\'s 7-day half-life, how does a touch 8 days before conversion compare with one 1 day before?',
      options: ['It gets half the credit', 'It gets the same credit', 'It gets a quarter of the credit', 'It gets no credit'], answer: 0,
      why: 'Seven days apart at a 7-day half-life is one halving.',
      whyNot: { 1: 'Time decay always gives older touches less.', 2: 'A quarter would be two half-lives, 14 days apart.', 3: 'Older touches get less, not none.' } },
    { id: 'MT1-07', lesson: 'mt1-3', level: 'Remember', stem: 'What does CallRail say self-reported attribution catches that tracking misses?',
      options: ['Paid search clicks and the keywords behind them', 'Referrals, word of mouth and brand', 'Email opens', 'Ad impressions'], answer: 1,
      why: 'CallRail names dark social, word of mouth and referrals, and brand marketing.',
      whyNot: { 0: 'Paid search clicks are tracked.', 2: 'Email opens are tracked.', 3: 'Impressions are tracked by ad platforms.' } },
    { id: 'MT1-08', lesson: 'mt1-3', level: 'Evaluate', stem: 'Buyers often say "a colleague told me," but tracking credits paid search. What should the team do?',
      options: ['Ignore the answers as unreliable', 'Treat the gap as a finding about untracked channels', 'Drop tracked attribution and rely on the answers alone', 'Remove the question from the form'], answer: 1,
      why: 'The disagreement shows a channel tracking cannot see; CallRail recommends combining the two.',
      whyNot: { 0: 'Ignoring it throws away the one view of referrals.', 2: 'CallRail recommends combining, not replacing.', 3: 'Removing the question removes the evidence.' } },
    { id: 'MT1-09', lesson: 'mt1-4', level: 'Evaluate', stem: 'What does rule-based attribution not show?',
      options: ['Which touches came before a deal', 'How credit splits under a rule', 'That a channel caused the deal', 'Which channel was first'], answer: 2,
      why: 'It assigns credit by rule; causation needs a comparison, such as a holdout test.',
      whyNot: { 0: 'It does list the touches.', 1: 'That is exactly what it shows.', 3: 'First touch is part of every path.' } },
    { id: 'MT1-10', lesson: 'mt1-4', level: 'Evaluate', stem: 'Marketing and sales fight over credit every quarter. What prevents the fight?',
      options: ['Changing the model each quarter', 'Letting each team pick its own model', 'Reporting only last touch', 'Agreeing the question and model in advance'], answer: 3,
      why: 'A model agreed and written down before the results stops a model being chosen to favour a channel.',
      whyNot: { 0: 'Changing models invites the fight each quarter.', 1: 'Two models give two answers and keep the fight.', 2: 'One late-funnel model ignores the early work.' } }
  ],
  cards: [
    { id: 'MT1C-01', front: 'An attribution model is…', back: 'A rule for splitting a deal\'s value across the touches before it.' },
    { id: 'MT1C-02', front: 'U-shaped (HubSpot)', back: '40% first, 40% lead conversion, 20% to the rest.' },
    { id: 'MT1C-03', front: 'W-shaped (HubSpot)', back: '30% each to first, contact creation, deal creation; 10% to the rest. Deal and revenue reports only.' },
    { id: 'MT1C-04', front: 'Full path (HubSpot)', back: '22.5% each to first, lead creation, deal creation and last; 10% to the rest. Revenue reports only.' },
    { id: 'MT1C-05', front: 'J-shaped and inverse J-shaped (HubSpot)', back: 'J: 20% first, 60% conversion. Inverse J: 60% first, 20% conversion. 20% to the rest in both.' },
    { id: 'MT1C-06', front: 'HubSpot time decay half-life', back: '7 days.' },
    { id: 'MT1C-07', front: 'Self-reported attribution', back: 'Ask how they heard about you; catches referrals and brand; combine it with tracked data (CallRail).' },
    { id: 'MT1C-08', front: 'Credit versus cause', back: 'Rule-based attribution assigns credit; a holdout or other experiment tests cause.' }
  ]
};
