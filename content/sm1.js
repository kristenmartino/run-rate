// Sales methodology (sm1), Sales leadership lane. Outline approved by Kristen Nov 28, 2026 (Phase 2 decisions 1 and 2).
// Every lesson paragraph ends with its tier. Huthwaite's own page was not opened (a permission prompt went unanswered), so
// SPIN rests on Salesforce's account of Rackham's research; solution selling's history is Relayed from search results.
// Questions are original.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp';
module.exports = {
  deck: { id: 'sm1', lane: 'sales', title: 'Sales methodology', prefix: 'sm1', qPrefix: 'SM1', cPrefix: 'SM1C' },
  lessons: [
    { id: 'sm1-1', title: 'Methodology, process and qualification', status: D, levels: [DIR, VP], sources: ['meddicc', 'sfSpin'], links: [], body: [
      'Three things get called "the methodology". A sales process is the stages a deal moves through. A qualification framework, such as MEDDPICC, is a checklist of what you must learn to judge a deal. A selling methodology is how reps run the conversations: what they ask, teach and propose. (Inferred)',
      'They answer different questions. Qualification asks whether to pursue a deal and how likely it is; methodology asks how to win it. Many teams pair one of each, for example MEDDPICC for deal reviews and Challenger or SPIN for the conversations. (Inferred)',
      'SPIN and Challenger both came out of research on what successful sellers do in complex sales: SPIN from observed sales calls, Challenger from profiling reps. Solution selling grew out of one practitioner\'s work at Xerox. (Read, Salesforce and Challenger Inc.; Relayed for solution selling)'
    ] },
    { id: 'sm1-2', title: 'SPIN: four kinds of question', status: D, levels: [DIR], sources: ['sfSpin'], links: [], body: [
      'SPIN comes from Neil Rackham\'s research, which Salesforce describes as more than 35,000 sales calls studied over 12 years. (Read, Salesforce)',
      'The letters are four kinds of question. Situation questions gather facts about how the buyer works today. Problem questions draw out difficulties and frustrations. Implication questions help the buyer see what the problem costs. Need-payoff questions let the buyer state the value of solving it. (Read, Salesforce)',
      'The order matters. Asking many situation questions wastes the buyer\'s time, and jumping from a problem straight to your product skips the step where the buyer feels the cost. Implication questions are where a small annoyance becomes a project worth funding. (Inferred)',
      'SPIN is a questioning discipline, which makes it easy to coach from call recordings: count the kinds of question a rep asked. (Inferred)'
    ] },
    { id: 'sm1-3', title: 'Challenger: teach, tailor, take control', status: D, levels: [DIR, VP], sources: ['challenger'], links: [], body: [
      'The Challenger research sorted sellers into five profiles: Problem Solver (14% of sellers in the original study), Lone Wolf (18%), Hard Worker (21%), Relationship Builder (21%) and Challenger (27%); the shares are rounded and sum to 101. Relationship Builders performed worst in complex sales. (Read, Challenger Inc.)',
      'Challengers teach (bring an insight the customer has not considered that challenges the status quo), tailor (adapt the message to what matters to each stakeholder) and take control (guide the conversation, including discussing money and pressing for commitment). (Read, Challenger Inc.)',
      'Challenger Inc. calls the result constructive tension, and lays out a six-step teaching sequence: the Warmer, the Reframe, Rational Drowning, Emotional Impact, A New Way, and Your Solution. The insight comes before the product. (Read, Challenger Inc.)',
      'It asks more of the company than of one rep: someone has to build insights worth teaching. A rep who takes control without an insight is just pushy. (Inferred)'
    ] },
    { id: 'sm1-4', title: 'Solution selling and Command of the Message', status: D, levels: [DIR, VP], sources: ['solWiki', 'fmCom'], links: [], body: [
      'Solution selling grew out of Mike Bosworth\'s work at Xerox; he founded a training company under that name in 1983 and published Solution Selling in 1994. Its rule is to diagnose the buyer\'s pain before you prescribe a product. (Relayed, search results including Wikipedia)',
      'Command of the Message, from Force Management, is about value messaging. Force Management defines it as being "audible-ready" to describe your solutions to customer problems in a way that sets you apart and lets you charge a premium. (Read, Force Management)',
      'Its vocabulary includes value drivers, a before scenario, positive business outcomes and required capabilities, and it leans on customer proof points. Force Management describes differentiation as showing how your solution fits the customer\'s problem, not attacking competitors. (Read, Force Management)',
      'Both start from the buyer\'s problem. Solution selling is a discovery discipline for the rep; Command of the Message is a shared message the whole company uses, from marketing to customer success. (Relayed for solution selling; Inferred for the comparison)'
    ] },
    { id: 'sm1-5', title: 'Choosing a methodology for your motion', status: D, levels: [VP], sources: ['challenger', 'sfSpin', 'fmCom'], links: ['gc-negotiate'], body: [
      'Match the methodology to how your buyers buy. Where buyers already know they have a problem and compare vendors, discovery and value messaging do most of the work. Where buyers do not yet see the problem, a teaching approach such as Challenger creates the project. (Inferred)',
      'Short, high-volume sales gain little from a long questioning sequence; SPIN and solution selling were built for large, complex sales. (Inferred, from the sources\' focus on complex sales)',
      'Whatever you choose, it only works if managers coach to it in deal reviews and call reviews, and if the CRM records the evidence it asks for. A methodology on a slide and nowhere else changes nothing. (Inferred)',
      'Negotiating the final terms is its own skill; Going Concern\'s negotiation deck, linked below, covers sales negotiation. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'SM1-01', lesson: 'sm1-1', level: 'Understand', stem: 'What is the difference between a qualification framework and a selling methodology?',
      options: ['A framework is for marketing and a methodology for sales', 'They are two names for the same set of stages', 'A framework judges the deal; a methodology guides the conversation', 'A methodology is mandatory for every rep and a framework is optional'], answer: 2,
      why: 'Qualification asks whether to pursue a deal and how likely it is; methodology asks how to run the conversations that win it.',
      whyNot: { 0: 'Both are sales tools; neither belongs to marketing.', 1: 'Stages are the sales process, a third thing.', 3: 'Neither is mandatory by nature; teams choose both.' } },
    { id: 'SM1-02', lesson: 'sm1-1', level: 'Apply', stem: 'A team uses MEDDPICC fields in its CRM. Which of these do the fields leave open?',
      options: ['How reps should run discovery and buyer conversations', 'What the buyer\'s decision criteria are on each deal', 'What paper process takes each deal to signature', 'Who the economic buyer is on each deal'], answer: 0,
      why: 'MEDDPICC says what to learn about a deal; it does not tell reps how to run the conversations. That is the methodology choice.',
      whyNot: { 1: 'Decision criteria are one of MEDDPICC\'s own elements.', 2: 'The paper process is the P in MEDDPICC.', 3: 'Identifying the economic buyer is one of MEDDPICC\'s own elements.' } },
    { id: 'SM1-03', lesson: 'sm1-1', level: 'Remember', stem: 'What do SPIN and Challenger have in common?',
      options: ['Both were designed for high-volume e-commerce sales', 'Both are qualification checklists for the CRM', 'Both were written by the same pair of authors', 'Both came from research on successful sellers'], answer: 3,
      why: 'SPIN came from observed sales calls and Challenger from profiling reps; both are research on what successful sellers do in complex sales.',
      whyNot: { 0: 'Both were built for complex B2B sales.', 1: 'They are selling methodologies, not checklists.', 2: 'SPIN is Rackham\'s; Challenger is Dixon and Adamson\'s.' } },
    { id: 'SM1-04', lesson: 'sm1-2', level: 'Remember', stem: 'Which SPIN question type helps the buyer see what a problem costs them?',
      options: ['Situation', 'Implication', 'Problem', 'Need-payoff'], answer: 1,
      why: 'Implication questions help the buyer see the effects and costs of the problem.',
      whyNot: { 0: 'Situation questions gather facts about how the buyer works today.', 2: 'Problem questions draw out the difficulty itself.', 3: 'Need-payoff questions let the buyer state the value of solving it.' } },
    { id: 'SM1-05', lesson: 'sm1-2', level: 'Apply', stem: '"How would cutting month-end close by three days help your team?" Which SPIN type is this?',
      options: ['Situation', 'Need-payoff', 'Problem', 'Implication'], answer: 1,
      why: 'It asks the buyer to state the value of a solved problem, which is a need-payoff question.',
      whyNot: { 0: 'It does not gather facts about today.', 2: 'It does not ask about a difficulty.', 3: 'It asks about the value of solving, not the cost of the problem.' } },
    { id: 'SM1-06', lesson: 'sm1-2', level: 'Analyze', stem: 'A call recording shows twenty situation questions and then a product demo. What is missing, in SPIN terms?',
      options: ['More situation questions to finish the picture', 'A discount offer before the demo', 'A shorter demo that shows fewer features and screens', 'Problem and implication questions before the demo'], answer: 3,
      why: 'The rep went from facts straight to the product, skipping the questions that make the buyer feel the problem and its cost.',
      whyNot: { 0: 'Twenty is already too many; situation questions waste the buyer\'s time when overused.', 1: 'Price is not the missing step.', 2: 'The demo length is not the problem; the missing questions are.' } },
    { id: 'SM1-07', lesson: 'sm1-3', level: 'Remember', stem: 'In the original Challenger research, which profile performed worst in complex sales?',
      options: ['Relationship Builder, whom customers request', 'Lone Wolf, who trusts their own instincts', 'Hard Worker, who seeks feedback and persists', 'Problem Solver, who follows up after the sale'], answer: 0,
      why: 'Challenger Inc. reports that Relationship Builders performed worst in complex sales.',
      whyNot: { 1: 'Lone Wolves are confident and resist coaching, but the research did not single them out as worst.', 2: 'Hard Workers are persistent and seek feedback.', 3: 'Problem Solvers focus on solving customer issues; they were not singled out as worst.' } },
    { id: 'SM1-08', lesson: 'sm1-3', level: 'Understand', stem: 'In Challenger\'s teaching sequence, why does the insight come before the product?',
      options: ['Showing the product first makes buyers ask about price before value is set', 'Teaching first lets the rep skip discovery questions entirely', 'It reframes the buyer\'s thinking so the product answers a new problem', 'The product is only shown once a champion has been found'], answer: 2,
      why: 'The sequence moves from a reframe to the cost of the old way to a new way, and only then to your solution.',
      whyNot: { 0: 'Price timing is not the reason; the reframe is.', 1: 'The method still relies on understanding the customer\'s business to tailor the insight.', 3: 'The sequence is about the buyer\'s thinking, not about finding a champion.' } },
    { id: 'SM1-09', lesson: 'sm1-4', level: 'Remember', stem: 'How does Force Management describe having Command of the Message?',
      options: ['Being audible-ready to describe solutions to customer problems', 'Reading the same approved script word for word on every sales call', 'Leading every call with the product roadmap', 'Discounting to match the lowest competitor'], answer: 0,
      why: 'Force Management\'s definition is being audible-ready to describe your solutions to customer problems in a way that sets you apart.',
      whyNot: { 1: 'Audible-ready means able to adapt, not read a script.', 2: 'The approach starts from customer problems, not the roadmap.', 3: 'It aims to support a premium price, not match the lowest.' } },
    { id: 'SM1-10', lesson: 'sm1-4', level: 'Understand', stem: 'What is solution selling\'s core rule?',
      options: ['Lead every first call with a product demo', 'Diagnose the buyer\'s pain before proposing', 'Qualify on budget before any discovery', 'Teach an insight before asking questions'], answer: 1,
      why: 'Solution selling\'s principle is to diagnose the buyer\'s problem before proposing the product.',
      whyNot: { 0: 'A demo first is what solution selling replaced.', 2: 'Budget checks are qualification, not the selling rule.', 3: 'Teaching first is Challenger\'s approach.' } },
    { id: 'SM1-11', lesson: 'sm1-5', level: 'Evaluate', stem: 'Buyers in a new market do not yet see the problem your product solves. Which approach fits best?',
      options: ['BANT, to filter out buyers without budget', 'Pure discount-led selling to lower the risk', 'Shortening discovery to a single question', 'A teaching approach such as Challenger'], answer: 3,
      why: 'Where buyers do not yet see the problem, teaching an insight is what creates the project.',
      whyNot: { 0: 'Buyers who do not see the problem have no budget yet; BANT would filter out the whole market.', 1: 'A discount does not create a problem worth solving.', 2: 'Less discovery makes the problem harder to surface.' } },
    { id: 'SM1-12', lesson: 'sm1-5', level: 'Analyze', stem: 'A company trained every rep in a methodology a year ago, but win rates did not move. What is the most likely gap?',
      options: ['The methodology was too recent to work', 'The reps needed a second methodology on top of the first', 'Managers do not coach to it in deal and call reviews', 'Win rate cannot be measured by stage'], answer: 2,
      why: 'A methodology changes results only when managers reinforce it and the CRM records what it asks for.',
      whyNot: { 0: 'A year is enough time to see adoption if it is reinforced.', 1: 'Adding another method without reinforcement repeats the problem.', 3: 'Win rate by stage is measurable; this does not explain the flat result.' } }
  ],
  cards: [
    { id: 'SM1C-01', front: 'Process, framework, methodology', back: 'Stages a deal moves through; a checklist to judge a deal; how reps run the conversations.' },
    { id: 'SM1C-02', front: 'SPIN', back: 'Situation, Problem, Implication, Need-payoff: four kinds of question (Rackham).' },
    { id: 'SM1C-03', front: 'Implication question', back: 'Helps the buyer see what the problem costs; turns an annoyance into a project.' },
    { id: 'SM1C-04', front: 'Need-payoff question', back: 'Lets the buyer state, in their own words, the value of solving the problem.' },
    { id: 'SM1C-05', front: 'Challenger: teach, tailor, take control', back: 'Bring an insight; adapt it to each stakeholder; guide the conversation, including money.' },
    { id: 'SM1C-06', front: 'Challenger\'s five profiles', back: 'Problem Solver, Lone Wolf, Hard Worker, Relationship Builder, Challenger.' },
    { id: 'SM1C-07', front: 'Constructive tension', back: 'Pushing the buyer to think differently even when they do not agree at once (Challenger Inc.).' },
    { id: 'SM1C-08', front: 'Solution selling', back: 'Diagnose before you prescribe; from Mike Bosworth\'s Xerox work, book in 1994.' },
    { id: 'SM1C-09', front: 'Command of the Message', back: 'Force Management\'s value-messaging approach: audible-ready, differentiated, worth a premium.' },
    { id: 'SM1C-10', front: 'Choosing a methodology', back: 'Fit it to how buyers buy, then coach to it; untaught methods change nothing.' }
  ]
};
