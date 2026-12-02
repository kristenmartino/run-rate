// The Chief Sales Officer (ld1), Sales leadership lane. Outline approved by Kristen Nov 28, 2026 (Phase 2 decisions 1 and 2).
// Every lesson paragraph ends with its tier. Naming rule: the colliding acronym appears only in brackets after the full
// title; "CSO" is not one of the four colliding acronyms the build checks, but full titles are used throughout.
// Boundary: board communication is Blast Radius's (bd-1..6); rc1-5 holds the revenue slides and is referred to here.
'use strict';
const D = 'Draft', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'ld1', lane: 'sales', title: 'The Chief Sales Officer', prefix: 'ld1', qPrefix: 'LD1', cPrefix: 'LD1C' },
  lessons: [
    { id: 'ld1-1', title: 'What a Chief Sales Officer owns', status: D, levels: [VP, C], sources: ['treeline', 'sfCso'], links: [], body: [
      'Treeline, an executive search firm, describes the Chief Sales Officer as owning direct new-business sales: account executives, inside and outside reps, enterprise, mid-market and strategic sales, and sales development. (Read, Treeline)',
      'The role also owns pipeline development and funnel metrics, headcount plans and sales compensation with HR, territories and how sales resources are deployed, and input on the ideal customer profile and positioning with marketing and product. (Read, Treeline)',
      'Salesforce describes the role as setting sales goals, managing the sales team, evaluating sales metrics and market trends, and keeping marketing, finance and operations aligned with sales, with KPIs such as sales targets, conversion rates and pipeline growth. (Read, Salesforce)'
    ] },
    { id: 'ld1-2', title: 'Chief Sales Officer or Chief Revenue Officer, and who reports to whom', status: D, levels: [VP, C], sources: ['treeline', 'sfCso'], links: [], body: [
      'The difference is scope. Salesforce puts it this way: the Chief Sales Officer focuses on sales performance, pipeline and revenue from direct sales; the Chief Revenue Officer (CRO) oversees every revenue-generating function, including sales, marketing and customer success. (Read, Salesforce)',
      'Treeline adds renewals, upsell and expansion, account management and client services alignment, and, in smaller companies without a marketing chief, marketing itself to the Chief Revenue Officer\'s mandate. (Read, Treeline)',
      'Treeline says a Chief Sales Officer most often reports to the CEO, less often to a business-unit president, and rarely to the board in smaller companies. When a company has both roles, the Chief Sales Officer most often reports to the Chief Revenue Officer. (Read, Treeline)',
      'Salesforce\'s own page is not consistent: one passage says the Chief Revenue Officer oversees finance, which its comparison table contradicts. Read job descriptions, not titles. (Read, Salesforce; Inferred for the advice)'
    ] },
    { id: 'ld1-3', title: 'The sales section of the board update', status: D, levels: [C], sources: ['sacks', 'binch'], links: [], body: [
      'The board revenue slides are covered in the operating cadence deck in the Chief Revenue Officer lane (lesson rc1-5). Board communication as a whole is Blast Radius\'s board module, linked from that lesson. (Inferred)',
      'From the sales chair, two parts carry the most weight: rep performance, which Sacks gives its own place in the head of sales\'s board time, and a waterfall of what was promised against what was delivered. (Read, Sacks)',
      'Binch includes sales-team health among his five slides: the share of account executives at quota against the hiring plan. A board reads a falling share as a capacity problem before it shows in bookings. (Read, Binch for Battery, for the slide; Inferred for the reading)'
    ] },
    { id: 'ld1-4', title: 'When a company has both roles', status: D, levels: [VP, C], sources: ['treeline', 'sfCso'], links: [], body: [
      'Treeline\'s view is that a company or business unit large enough to sustain both roles usually puts the Chief Sales Officer under the Chief Revenue Officer, and that the Chief Revenue Officer is more likely to be the external face, in press and at speaking events. (Read, Treeline)',
      'Salesforce notes that a VP of Sales typically reports to the Chief Sales Officer when both roles exist. (Read, Salesforce)',
      'With both roles, agree in writing who owns the number, the forecast, comp design and territory changes; two executives each assuming the other owns the forecast is the failure to avoid. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'LD1-01', lesson: 'ld1-1', level: 'Remember', stem: 'According to Treeline, which of these does a Chief Sales Officer usually own?',
      options: ['The company\'s audit and tax functions', 'Headcount plans and sales compensation, with HR', 'Product roadmap and engineering hiring priorities', 'Customer support ticket queues'], answer: 1,
      why: 'Treeline lists headcount plans, sales compensation and performance measures, with HR, among the role\'s responsibilities.',
      whyNot: { 0: 'Audit and tax belong to finance.', 2: 'The role gives input on positioning but does not own the roadmap.', 3: 'Support is not in the description.' } },
    { id: 'LD1-02', lesson: 'ld1-1', level: 'Remember', stem: 'Which KPIs does Salesforce list for a Chief Sales Officer?',
      options: ['Sales targets, conversion rates and pipeline growth', 'Customer lifetime value and go-to-market efficiency', 'Gross margin and inventory turns', 'Net promoter score and support resolution time'], answer: 0,
      why: 'Salesforce lists sales targets, conversion rates and pipeline growth for the role.',
      whyNot: { 1: 'Salesforce gives those for the Chief Revenue Officer, for comparison.', 2: 'Those are finance and operations measures.', 3: 'Those are customer experience measures.' } },
    { id: 'LD1-03', lesson: 'ld1-1', level: 'Understand', stem: 'What scope does Treeline describe for the Chief Sales Officer\'s team?',
      options: ['Marketing, product management and customer success', 'Customer success and renewals only', 'Finance, legal and procurement', 'Direct new-business sales and sales development'], answer: 3,
      why: 'Treeline describes direct new-business sales, including account executives and sales development, as the role\'s team.',
      whyNot: { 0: 'That is closer to a Chief Revenue Officer\'s wider scope.', 1: 'Renewals and expansion sit with the Chief Revenue Officer in Treeline\'s description.', 2: 'Those are not sales functions.' } },
    { id: 'LD1-04', lesson: 'ld1-2', level: 'Remember', stem: 'Per Treeline, when a company has both a Chief Sales Officer and a Chief Revenue Officer, who usually reports to whom?',
      options: ['Both report to the board directly', 'The Chief Revenue Officer reports to the Chief Sales Officer', 'The Chief Sales Officer reports to the Chief Revenue Officer', 'They report to different business units'], answer: 2,
      why: 'Treeline says the Chief Sales Officer most often reports into the Chief Revenue Officer when both exist.',
      whyNot: { 0: 'Board reporting is rare, and only for the sales role in smaller companies.', 1: 'That reverses the usual line.', 3: 'Treeline describes one line, not separate units.' } },
    { id: 'LD1-05', lesson: 'ld1-2', level: 'Understand', stem: 'What is the core difference between the two roles?',
      options: ['Scope: sales alone, or every revenue function', 'Seniority: one is always a vice president, not an officer', 'Industry: one exists only in software', 'Location: one is always field-based'], answer: 0,
      why: 'The Chief Sales Officer owns sales; the Chief Revenue Officer owns all revenue functions, with sales as one of them.',
      whyNot: { 1: 'Both are executive roles.', 2: 'Both appear across industries.', 3: 'Neither is defined by location.' } },
    { id: 'LD1-06', lesson: 'ld1-2', level: 'Analyze', stem: 'A job posting titled Chief Revenue Officer covers only new-business sales and sales development. What does that suggest?',
      options: ['The posting must contain an error', 'A Chief Sales Officer job in scope; read duties, not titles', 'The company must have no customer success function at all', 'The role reports to the board by definition'], answer: 1,
      why: 'Titles vary; the duties described match the sales-only scope that Treeline gives the Chief Sales Officer.',
      whyNot: { 0: 'Companies use titles loosely; it is not necessarily an error.', 2: 'Customer success may sit elsewhere, such as under a customer officer.', 3: 'The title does not set the reporting line.' } },
    { id: 'LD1-07', lesson: 'ld1-3', level: 'Apply', stem: 'Which slide does Sacks give the head of sales that most directly shows forecast credibility?',
      options: ['The product roadmap for the next four quarters', 'A competitor feature comparison', 'Promised against delivered, as a waterfall', 'Marketing campaign results'], answer: 2,
      why: 'A promised-against-delivered waterfall shows the board how the quarter closed against what was forecast.',
      whyNot: { 0: 'The roadmap is product\'s update.', 1: 'Competitor detail is not one of the parts Sacks lists.', 3: 'Campaign results belong to marketing.' } },
    { id: 'LD1-08', lesson: 'ld1-3', level: 'Analyze', stem: 'The share of account executives at quota fell from 60% to 45% while bookings held. Why does a board care?',
      options: ['It shows commission costs are rising faster than bookings', 'It proves the pricing is too high', 'It means the target is too low', 'It warns of a capacity problem before bookings show it'], answer: 3,
      why: 'Fewer reps at quota while bookings hold usually means a few reps are carrying the number, a risk that shows in bookings later.',
      whyNot: { 0: 'Fewer reps at quota usually lowers commission costs.', 1: 'Nothing here points to pricing.', 2: 'Falling attainment suggests the target is harder, not easier, to reach.' } },
    { id: 'LD1-09', lesson: 'ld1-4', level: 'Remember', stem: 'Per Salesforce, who does a VP of Sales typically report to when a company has both executive roles?',
      options: ['The Chief Financial Officer', 'The Chief Sales Officer', 'The board', 'The head of marketing'], answer: 1,
      why: 'Salesforce notes a VP of Sales typically reports to the Chief Sales Officer when both roles exist.',
      whyNot: { 0: 'Sales leaders do not usually report into finance.', 2: 'A VP of Sales does not report to the board.', 3: 'Marketing is a peer function.' } },
    { id: 'LD1-10', lesson: 'ld1-4', level: 'Evaluate', stem: 'A company adds a Chief Revenue Officer above its Chief Sales Officer. What should they settle first?',
      options: ['Who owns the number, the forecast, comp and territories', 'Whose name appears first on press releases and at events', 'Which of them sits on the board', 'Who chooses the CRM vendor'], answer: 0,
      why: 'With two executives over sales, unclear ownership of the number and the forecast is the failure to avoid.',
      whyNot: { 1: 'Press credit matters less than who owns the number.', 2: 'Board seats are not the operating question.', 3: 'Tooling is secondary to ownership.' } }
  ],
  cards: [
    { id: 'LD1C-01', front: 'Chief Sales Officer\'s team', back: 'Direct new-business sales and sales development (Treeline).' },
    { id: 'LD1C-02', front: 'Chief Sales Officer\'s KPIs', back: 'Sales targets, conversion rates, pipeline growth (Salesforce).' },
    { id: 'LD1C-03', front: 'Sales chief or revenue chief?', back: 'Scope: sales alone, or every revenue function including marketing and customer success.' },
    { id: 'LD1C-04', front: 'Chief Sales Officer reports to', back: 'Usually the CEO; to the Chief Revenue Officer when both exist (Treeline).' },
    { id: 'LD1C-05', front: 'Titles vary', back: 'Read the duties, not the title; one company\'s revenue chief is another\'s sales chief.' },
    { id: 'LD1C-06', front: 'Promised against delivered', back: 'The waterfall Sacks gives the head of sales: forecast credibility in one slide.' },
    { id: 'LD1C-07', front: 'Sales-team health slide', back: 'Share of account executives at quota against the hiring plan (Binch).' },
    { id: 'LD1C-08', front: 'Two chiefs over sales', back: 'Settle in writing who owns the number, forecast, comp and territories.' }
  ]
};
