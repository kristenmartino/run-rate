// Health scores (hs1), Customer success lane. Outline approved by Kristen Nov 28, 2026 (Phase 3 decisions, all A).
// Every lesson paragraph ends with its tier. Numbers come from math/numbers.js (group cs).
'use strict';
const D = 'Draft', DIR = 'director';
module.exports = {
  deck: { id: 'hs1', lane: 'customer-success', title: 'Health scores', prefix: 'hs1', qPrefix: 'HS1', cPrefix: 'HS1C' },
  lessons: [
    { id: 'hs1-1', title: 'What a health score is for', status: D, levels: [DIR], sources: ['gsHealth'], links: [], body: [
      'Gainsight describes a customer health score as a predictive metric that helps customer success estimate the chance of renewal, growth or churn. It combines several inputs into one score, shown as a color or on a numeric scale. (Read, Gainsight)',
      'A score earns its keep by changing what the team does: which accounts get a call this week, which renewals go on the risk list. A score nobody acts on is a dashboard, not a tool. (Inferred)',
      'Gainsight sells a platform that computes these scores, so read its guide as practice advice from a vendor. The ideas carry over to any tool; the platform features are not needed to use them. (Inferred)'
    ] },
    { id: 'hs1-2', title: 'Choosing the inputs', status: D, levels: [DIR], sources: ['gsHealth'], links: [], body: [
      'Gainsight groups inputs in five categories: behavioral (feature adoption, login frequency), support (ticket volume, resolution time), relationship (executive engagement, CS interactions), financial (renewals, invoice history, upsells) and feedback (NPS, CSAT, community activity). (Read, Gainsight)',
      'It advises four to six signals that correlate with success or risk. More inputs make a score harder to explain and easier to game. (Read, Gainsight; Inferred for the reason)',
      'Prefer signals that move before the renewal decision, such as falling usage or a sponsor leaving, over ones that only confirm it, such as a late payment. (Inferred)'
    ] },
    { id: 'hs1-3', title: 'Weights and bands', status: D, levels: [DIR], sources: ['gsHealth'], links: [], body: [
      'Gainsight\'s steps: pick the metrics, choose a display, weight each input, multiply and sum, then band the result. Its example weights usage {{cs.wu|%0}}, support {{cs.wsp|%0}}, sentiment {{cs.wse|%0}} and executive engagement {{cs.wex|%0}}, with bands Healthy 71–100, At Risk 31–70 and Critical 0–30. (Read, Gainsight)',
      'An invented account scoring {{cs.u}} on usage, {{cs.sp}} on support, {{cs.se}} on sentiment and {{cs.ex}} on executive engagement comes to {{cs.health}}: At Risk, though its usage alone looks healthy. (Computed)',
      'Gainsight treats red, yellow and green as a simple display and suggests weighted numeric scoring as the function matures. (Read, Gainsight)'
    ] },
    { id: 'hs1-4', title: 'Scoring by segment', status: D, levels: [DIR], sources: ['gsHealth'], links: [], body: [
      'Gainsight says one score for everyone does not work and suggests scoring by journey stage or engagement model. Onboarding accounts: milestones, login activation, support volume. Mature accounts: ROI delivered, product depth, NPS or CSAT, upsell activity. (Read, Gainsight)',
      'High-touch accounts: CSM sentiment, executive engagement, QBR cadence, roadmap fit. Digital accounts: in-app activity, help-content use, feature adoption trends. (Read, Gainsight)'
    ] },
    { id: 'hs1-5', title: 'Checking the score against what happened', status: D, levels: [DIR], sources: ['gsHealth'], links: [], body: [
      'Gainsight advises refining the model over time by which signals actually predict renewals and churn. (Read, Gainsight)',
      'Test it the simple way: take last year\'s renewals, look up each account\'s score a quarter before, and see whether Critical accounts churned more than Healthy ones. If they did not, change the inputs before trusting the bands. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'HS1-01', lesson: 'hs1-1', level: 'Remember', stem: 'How does Gainsight describe a customer health score?',
      options: ['A record of every support ticket', 'A survey score from the last QBR', 'A predictive metric for renewal, growth or churn', 'A finance measure of how late invoices are paid each month'], answer: 2,
      why: 'Gainsight calls it a predictive metric that helps CS estimate renewal, growth or churn risk.',
      whyNot: { 0: 'Tickets are one input, not the score.', 1: 'A survey score is one input at most.', 3: 'Invoice history is one financial input.' } },
    { id: 'HS1-02', lesson: 'hs1-1', level: 'Evaluate', stem: 'A team computes health weekly but nobody changes what they do. What is wrong?',
      options: ['The score does not drive any action', 'The score updates too often', 'The weights are too precise', 'The bands have the wrong colors'], answer: 0,
      why: 'A score earns its keep by changing which accounts get attention.',
      whyNot: { 1: 'Update frequency is not the problem.', 2: 'Precision is not the problem.', 3: 'Colors do not matter if nobody acts.' } },
    { id: 'HS1-03', lesson: 'hs1-1', level: 'Understand', stem: 'Why read Gainsight\'s health score guide with some care?',
      options: ['It predates health scores', 'It covers only consumer products', 'Its definitions are unusual', 'Gainsight sells the platform it describes'], answer: 3,
      why: 'The guide is practice advice from a vendor whose product computes the scores.',
      whyNot: { 0: 'It describes health scores directly.', 1: 'It is about B2B customer success.', 2: 'Nothing suggests its definitions are unusual.' } },
    { id: 'HS1-04', lesson: 'hs1-2', level: 'Remember', stem: 'Which is one of Gainsight\'s five input categories?',
      options: ['Pipeline stage', 'Relationship', 'Territory', 'Quota'], answer: 1,
      why: 'The five are behavioral, support, relationship, financial and feedback.',
      whyNot: { 0: 'Pipeline is a sales measure.', 2: 'Territory is a sales design choice.', 3: 'Quota is a sales target.' } },
    { id: 'HS1-05', lesson: 'hs1-2', level: 'Understand', stem: 'How many signals does Gainsight advise a score focus on?',
      options: ['One, to keep it simple', 'Every metric the team tracks', 'At least twenty, for accuracy', 'Four to six'], answer: 3,
      why: 'Gainsight advises four to six signals that correlate with success or risk.',
      whyNot: { 0: 'One signal misses most of the picture.', 1: 'Everything makes the score hard to explain.', 2: 'Twenty is far more than advised.' } },
    { id: 'HS1-06', lesson: 'hs1-2', level: 'Evaluate', stem: 'Which input warns earliest that a renewal is at risk?',
      options: ['Usage falling over two months', 'An invoice paid late at renewal', 'The renewal marked lost in the CRM', 'A cancellation notice'], answer: 0,
      why: 'Falling usage moves before the decision; the others confirm it.',
      whyNot: { 1: 'A late payment at renewal comes too late.', 2: 'A lost renewal is the outcome.', 3: 'A cancellation notice is the decision itself.' } },
    { id: 'HS1-07', lesson: 'hs1-3', level: 'Apply', stem: 'Usage {{cs.u}}, support {{cs.sp}}, sentiment {{cs.se}}, executive {{cs.ex}}, with Gainsight\'s example weights. What is the score?',
      options: ['{{cs.u}}', '{{cs.simple|1}}', '{{cs.health}}', '{{cs.sp}}'], answer: 2,
      why: '{{cs.u}} × {{cs.wu|2}} + {{cs.sp}} × {{cs.wsp|2}} + {{cs.se}} × {{cs.wse|2}} + {{cs.ex}} × {{cs.wex|2}} = {{cs.health}}.',
      whyNot: { 0: 'That is usage alone.', 1: 'That is the simple average of the four, ignoring the weights.', 3: 'That is support alone.' } },
    { id: 'HS1-08', lesson: 'hs1-3', level: 'Apply', stem: 'With Gainsight\'s example bands, where does a score of {{cs.health}} fall?',
      options: ['Healthy', 'At Risk', 'Critical', 'Between bands'], answer: 1,
      why: 'At Risk runs from 31 to 70.',
      whyNot: { 0: 'Healthy starts at 71.', 2: 'Critical stops at 30.', 3: 'The bands cover every score.' } },
    { id: 'HS1-09', lesson: 'hs1-4', level: 'Remember', stem: 'For accounts in onboarding, which signals does Gainsight suggest?',
      options: ['Milestones, login activation, support volume', 'ROI delivered, upsell activity and executive sponsorship', 'QBR cadence and roadmap fit', 'Community activity and NPS'], answer: 0,
      why: 'Gainsight lists milestone completion, login activation and support volume for onboarding accounts.',
      whyNot: { 1: 'Those are for mature accounts.', 2: 'Those are for high-touch accounts.', 3: 'Those are feedback inputs, not the onboarding set.' } },
    { id: 'HS1-10', lesson: 'hs1-4', level: 'Analyze', stem: 'Why might one health score for every customer mislead?',
      options: ['Scores cannot be averaged', 'Digital accounts have no usage', 'Different stages show health differently', 'Weights must be reset every week for every account'], answer: 2,
      why: 'A new account and a mature one show health through different signals, so Gainsight scores by segment.',
      whyNot: { 0: 'Averaging is not the issue.', 1: 'Digital accounts have in-app usage.', 3: 'Weekly reweighting is not advised.' } },
    { id: 'HS1-11', lesson: 'hs1-5', level: 'Evaluate', stem: 'How do you check whether a health score works?',
      options: ['Ask CSMs if they like it', 'See if Critical accounts churned more last year', 'Count how many accounts are green', 'Compare it with the sales team\'s forecast for the quarter'], answer: 1,
      why: 'Scores from before last year\'s renewals, against what happened, show whether the bands predict churn.',
      whyNot: { 0: 'Liking is not evidence.', 2: 'A count of green says nothing about prediction.', 3: 'The sales forecast is a different question.' } },
    { id: 'HS1-12', lesson: 'hs1-5', level: 'Analyze', stem: 'Healthy and Critical accounts churned at the same rate last year. What next?',
      options: ['Raise the Healthy threshold to 90', 'Keep trusting the score until next year\'s renewals are in', 'Hide the score from CSMs', 'Change the inputs before trusting the bands'], answer: 3,
      why: 'If the bands do not separate outcomes, the inputs are not predictive.',
      whyNot: { 0: 'Moving the threshold does not fix weak inputs.', 1: 'Waiting keeps using a score that does not predict.', 2: 'Hiding it does not fix it.' } }
  ],
  cards: [
    { id: 'HS1C-01', front: 'Customer health score (Gainsight)', back: 'A predictive metric combining several inputs to estimate renewal, growth or churn.' },
    { id: 'HS1C-02', front: 'Gainsight\'s five input categories', back: 'Behavioral, support, relationship, financial, feedback.' },
    { id: 'HS1C-03', front: 'How many signals?', back: 'Four to six that correlate with success or risk (Gainsight).' },
    { id: 'HS1C-04', front: 'Gainsight\'s example weights', back: 'Usage 40%, support 25%, sentiment 20%, executive engagement 15%.' },
    { id: 'HS1C-05', front: 'Gainsight\'s example bands', back: 'Healthy 71–100, At Risk 31–70, Critical 0–30.' },
    { id: 'HS1C-06', front: 'Traffic light or numeric?', back: 'Gainsight treats red-yellow-green as a simple display and suggests weighted numeric scoring as CS matures.' },
    { id: 'HS1C-07', front: 'Scoring by segment', back: 'Different signals for onboarding, mature, high-touch and digital accounts.' },
    { id: 'HS1C-08', front: 'Leading or confirming signals', back: 'Prefer signals that move before the renewal decision, such as falling usage.' },
    { id: 'HS1C-09', front: 'Testing a score', back: 'Score last year\'s renewals a quarter before; Critical should churn more than Healthy.' },
    { id: 'HS1C-10', front: 'A score nobody acts on', back: 'Is a dashboard; a score must change which accounts get attention.' }
  ]
};
