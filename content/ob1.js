// Onboarding and time to value (ob1), Customer success lane. Outline approved by Kristen Nov 28, 2026 (Phase 3
// decisions, all A). Every lesson paragraph ends with its tier. Numbers come from math/numbers.js (group cs).
'use strict';
const D = 'Draft', DIR = 'director';
module.exports = {
  deck: { id: 'ob1', lane: 'customer-success', title: 'Onboarding and time to value', prefix: 'ob1', qPrefix: 'OB1', cPrefix: 'OB1C' },
  lessons: [
    { id: 'ob1-1', title: 'Onboarding and time to value', status: D, levels: [DIR], sources: ['hsOnboarding'], links: [], body: [
      'HubSpot defines customer onboarding as guiding a new customer from buying or signing up to getting real value from the product. Its main goal is to cut time to value, how long it takes the customer to reach a first meaningful win. (Read, HubSpot)',
      'The article argues that customers who reach a first win sooner are more likely to stay. Treat that as the reason onboarding gets measured, and check it against your own renewals. (Read, HubSpot; Inferred for the check)',
      'Define the start and the win before measuring. An invented example: four customers reached their first win {{cs.t1}}, {{cs.t2}}, {{cs.t3}} and {{cs.t4}} days after signing; the average is {{cs.ttvAvg}} days and the median {{cs.ttvMed|1}}. A few slow accounts pull the average up, so report both. (Computed; Inferred for the advice)'
    ] },
    { id: 'ob1-2', title: 'High-touch, low-touch and tech-touch onboarding', status: D, levels: [DIR], sources: ['hsOnboarding'], links: [], body: [
      'HubSpot describes three models. High-touch: personal guidance from a CSM or onboarding specialist, with kickoff calls, custom setup and live training, for complex products and high-value accounts. Low-touch: mostly self-serve, with light human help when a customer stalls. Tech-touch: almost entirely automated, through in-app tutorials, emails and help centers. (Read, HubSpot)',
      'The choice depends on product complexity, deal size and customer maturity, and most teams mix models. (Read, HubSpot)',
      'Match the model to the segment, not to the loudest customer. Giving every small account a kickoff call costs more than the accounts are worth, the trade the retention simulation in this lane makes visible. (Inferred)'
    ] },
    { id: 'ob1-3', title: 'The hand-off from sales', status: D, levels: [DIR], sources: ['hsOnboarding'], links: [], body: [
      'When the deal closes, sales passes the customer\'s goals, the outcomes it promised and the account details to onboarding, so the customer does not have to repeat themselves. (Read, HubSpot)',
      'Put the promised outcomes in writing at the hand-off. A promise only the account executive heard becomes a surprise in the first renewal conversation. (Inferred)',
      'A short hand-off meeting with the customer present, where sales restates what was bought and why, catches gaps while the deal is still fresh. (Inferred)'
    ] },
    { id: 'ob1-4', title: 'Who owns onboarding', status: D, levels: [DIR], sources: ['hsOnboarding'], links: [], body: [
      'Customer success usually owns onboarding from start to finish. Sales starts the hand-off, implementation or solutions teams handle technical setup and integrations, support answers questions, product and education teams build self-serve material, and leaders check in on large accounts. (Read, HubSpot)',
      'Shared work still needs one owner per customer and a dated plan with milestones the customer agreed to. Without an owner, every team assumes another one is driving. (Inferred)'
    ] },
    { id: 'ob1-5', title: 'Measuring onboarding', status: D, levels: [DIR], sources: ['hsOnboarding'], links: ['dr-en-01'], body: [
      'HubSpot lists seven measures: time to first value, onboarding completion rate, product adoption, early engagement, satisfaction after onboarding, early churn, and qualitative context from surveys, CSM notes and tickets. (Read, HubSpot)',
      'Activation rate, the share of new users who reach the key action, is defined in Dry Run\'s engagement cards. (Relayed, Dry Run EN-01)',
      'Early churn is the measure leadership will ask about. Track it by onboarding cohort so a change to the program shows up in the cohorts that went through it. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'OB1-01', lesson: 'ob1-1', level: 'Remember', stem: 'How does HubSpot define time to value?',
      options: ['Days from first meeting to signature', 'How long until a customer\'s first meaningful win', 'How long until the first contract comes up for renewal', 'Hours of training a customer completes'], answer: 1,
      why: 'HubSpot defines time to value as how long it takes a customer to reach a first meaningful win.',
      whyNot: { 0: 'That is the sales cycle.', 2: 'Renewal timing is a contract term.', 3: 'Training hours are an input, not the measure.' } },
    { id: 'OB1-02', lesson: 'ob1-1', level: 'Apply', stem: 'First wins came after {{cs.t1}}, {{cs.t2}}, {{cs.t3}} and {{cs.t4}} days. What are the average and median?',
      options: ['{{cs.ttvMed|1}} days and {{cs.ttvAvg}} days', '{{cs.ttvAvg}} days and {{cs.ttvAvg}} days', '{{cs.ttvAvg}} days and {{cs.ttvMed|1}} days', '{{cs.t3}} days and {{cs.t4}} days'], answer: 2,
      why: 'The sum is {{cs.ttvSum}}, so the average is {{cs.ttvAvg}}; sorted, the middle two are {{cs.t1}} and {{cs.t2}}, so the median is {{cs.ttvMed|1}}.',
      whyNot: { 0: 'That swaps the two.', 1: 'The median is not equal to the average here.', 3: 'Those are the slowest and fastest customers.' } },
    { id: 'OB1-03', lesson: 'ob1-1', level: 'Understand', stem: 'Why report the median time to value as well as the average?',
      options: ['A few slow accounts pull the average up', 'The median always runs higher than the average', 'Averages cannot be computed for days', 'HubSpot requires the median in its reports'], answer: 0,
      why: 'Slow outliers inflate an average; the median shows the typical customer.',
      whyNot: { 1: 'With slow outliers the median is usually lower.', 2: 'Days average like any number.', 3: 'Nothing here says HubSpot requires it.' } },
    { id: 'OB1-04', lesson: 'ob1-2', level: 'Remember', stem: 'Which model does HubSpot say suits complex products and high-value accounts?',
      options: ['Tech-touch', 'Low-touch', 'Self-serve only', 'High-touch'], answer: 3,
      why: 'High-touch, with kickoff calls, custom setup and live training, suits complex products and high-value accounts.',
      whyNot: { 0: 'Tech-touch is almost entirely automated.', 1: 'Low-touch is mostly self-serve with light help.', 2: 'Self-serve only is not one of HubSpot\'s three.' } },
    { id: 'OB1-05', lesson: 'ob1-2', level: 'Understand', stem: 'What does HubSpot say decides the onboarding model?',
      options: ['The CSM\'s preference and calendar', 'Product complexity, deal size and customer maturity', 'Which region signed the deal', 'Whether the customer asked for extra training sessions at signing'], answer: 1,
      why: 'HubSpot names product complexity, deal size and customer maturity.',
      whyNot: { 0: 'The CSM\'s preference is not a criterion.', 2: 'Region is not one of the factors.', 3: 'A request alone does not set the model.' } },
    { id: 'OB1-06', lesson: 'ob1-2', level: 'Evaluate', stem: 'A team gives every small account a kickoff call and live training. What is the risk?',
      options: ['Small accounts will refuse the calls', 'Tech-touch tools stop working at scale', 'It costs more than the accounts are worth', 'Live training is not allowed for small plans'], answer: 2,
      why: 'High-touch effort on low-value accounts can cost more than they bring back.',
      whyNot: { 0: 'Refusal is not the main risk.', 1: 'Tech-touch tools are built for scale.', 3: 'Nothing forbids it; it is a cost question.' } },
    { id: 'OB1-07', lesson: 'ob1-3', level: 'Remember', stem: 'What does HubSpot say sales passes to onboarding at the hand-off?',
      options: ['Goals, promised outcomes and account details', 'The commission statement and payout schedule for the deal', 'Only the signed order form', 'The rep\'s forecast category history'], answer: 0,
      why: 'Sales passes the customer\'s goals, promised outcomes and account details.',
      whyNot: { 1: 'Commission is internal to sales.', 2: 'The order form alone misses goals and promises.', 3: 'Forecast history does not help onboarding.' } },
    { id: 'OB1-08', lesson: 'ob1-3', level: 'Analyze', stem: 'At the first renewal, a customer cites a promise onboarding never heard of. What failed?',
      options: ['The health score weights', 'The renewal pricing', 'The support ticket routing', 'The written hand-off from sales'], answer: 3,
      why: 'A promise not written into the hand-off reaches CS first at renewal.',
      whyNot: { 0: 'Weights do not record promises.', 1: 'Pricing did not lose the promise.', 2: 'Routing tickets is unrelated.' } },
    { id: 'OB1-09', lesson: 'ob1-4', level: 'Remember', stem: 'Who usually owns onboarding from start to finish, per HubSpot?',
      options: ['Sales', 'Product management', 'Customer success', 'Customer support'], answer: 2,
      why: 'Customer success usually owns onboarding end to end.',
      whyNot: { 0: 'Sales starts the hand-off.', 1: 'Product builds self-serve material.', 3: 'Support answers questions.' } },
    { id: 'OB1-10', lesson: 'ob1-4', level: 'Evaluate', stem: 'Implementation, support and CS all work an onboarding. What is most needed?',
      options: ['A weekly meeting for every team', 'One owner and a dated plan the customer agreed', 'A separate survey and kickoff call from each team involved', 'Moving onboarding back to sales'], answer: 1,
      why: 'Shared work needs one owner and agreed milestones, or each team assumes another is driving.',
      whyNot: { 0: 'Meetings without an owner do not drive the plan.', 2: 'Three surveys burden the customer.', 3: 'Sales hands off; it does not run onboarding.' } },
    { id: 'OB1-11', lesson: 'ob1-5', level: 'Remember', stem: 'Which is one of HubSpot\'s seven onboarding measures?',
      options: ['Pipeline coverage', 'Win rate', 'Sales cycle length', 'Early churn'], answer: 3,
      why: 'Early churn is on HubSpot\'s list, with time to first value, completion, adoption, engagement, satisfaction and qualitative context.',
      whyNot: { 0: 'Coverage is a forecasting measure.', 1: 'Win rate is a sales measure.', 2: 'Cycle length is a sales measure.' } },
    { id: 'OB1-12', lesson: 'ob1-5', level: 'Analyze', stem: 'Onboarding changed in March. How do you see whether early churn improved?',
      options: ['Compare onboarding cohorts before and after', 'Compare this year\'s total churn to last year\'s', 'Ask the CSMs whether it feels better', 'Count support tickets in April'], answer: 0,
      why: 'Cohorts that went through the new program, against those before, isolate its effect.',
      whyNot: { 1: 'Total churn mixes old and new customers.', 2: 'Impressions are not measurement.', 3: 'Tickets in one month are a weak proxy.' } }
  ],
  cards: [
    { id: 'OB1C-01', front: 'Customer onboarding (HubSpot)', back: 'Guiding a new customer from buying or signing up to getting real value.' },
    { id: 'OB1C-02', front: 'Time to value (HubSpot)', back: 'How long it takes a customer to reach a first meaningful win.' },
    { id: 'OB1C-03', front: 'High-touch onboarding', back: 'Personal guidance: kickoff calls, custom setup, live training. Complex products, high-value accounts.' },
    { id: 'OB1C-04', front: 'Low-touch onboarding', back: 'Mostly self-serve, with light human help when a customer stalls.' },
    { id: 'OB1C-05', front: 'Tech-touch onboarding', back: 'Almost entirely automated: in-app tutorials, emails, help centers.' },
    { id: 'OB1C-06', front: 'What decides the model (HubSpot)', back: 'Product complexity, deal size, customer maturity. Most teams mix models.' },
    { id: 'OB1C-07', front: 'The sales hand-off', back: 'Goals, promised outcomes and account details, so the customer does not repeat themselves.' },
    { id: 'OB1C-08', front: 'Who owns onboarding', back: 'Usually customer success, with sales, implementation, support, product and leaders contributing.' },
    { id: 'OB1C-09', front: 'HubSpot\'s seven onboarding measures', back: 'Time to first value, completion, adoption, early engagement, satisfaction, early churn, qualitative context.' },
    { id: 'OB1C-10', front: 'Average or median time to value?', back: 'Both: slow outliers pull the average up.' }
  ]
};
