// The Chief Marketing Officer (xm1), Marketing lane. Phase 3b. Not OpenStax: public pages from Gartner, The CMO Survey
// (Duke Fuqua), Spencer Stuart, Forrester and Kellblog, each opened Nov 29, 2026. Every budget and tenure figure carries
// its tier, source and year. No computed numbers. Metric formulas live in Dry Run (Decision 22).
'use strict';
const D = 'Draft', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'xm1', lane: 'marketing', title: 'The Chief Marketing Officer', prefix: 'xm1', qPrefix: 'XM1', cPrefix: 'XM1C' },
  sources: {
    xm1a: ['Gartner press release, Gartner 2026 CMO Spend Survey (May 11, 2026)', 'https://gartner.com/en/newsroom/press-releases/2026-05-11-gartner-2026-cmo-spend-survey-finds-cmos-allocate-15-point-3-percent-of-marketing-budgets-to-ai-but-only-30-percent-are-ready-to-scale-ai-capabilities', 'Read'],
    xm1b: ['Gartner press release, Gartner 2025 CMO Spend Survey (May 12, 2025)', 'https://www.gartner.com/en/newsroom/press-releases/2025-05-12-gartner-2025-cmo-spend-survey-reveals-marketing-budgets-have-flatlined-at-seven-percent-of-overall-company-revenue', 'Read'],
    xm1c: ['Duke Fuqua Insights, CMOs Face Headwinds Even as Marketing Value and AI Impact Grow (The CMO Survey, Mar 31, 2026)', 'https://www.fuqua.duke.edu/duke-fuqua-insights/CMOs-Face-Headwinds-Even-as-Marketing-Value-and-AI-impact-grow', 'Read'],
    xm1d: ['Spencer Stuart, CMO Tenure 2026: Snapshot of an Expanding Role for Marketing Leaders (Jan 2026)', 'https://www.spencerstuart.com/research-and-insight/cmo-tenure-2026-snapshot-of-an-expanding-role-for-marketing-leaders', 'Read'],
    xm1e: ['Spencer Stuart, CMO Tenure Study 2025: The Evolution of Marketing Leadership (Mar 2025)', 'https://spencerstuart.com/research-and-insight/cmo-tenure-study-2025-the-evolution-of-marketing-leadership', 'Read'],
    xm1f: ['Forrester blog, B. Kahnke, Don\'t Set Yourself Up To Fail: Move Away From Marketing Sourcing Metrics (Mar 11, 2022)', 'https://www.forrester.com/blogs/marketing-sourcing-a-metric-built-to-get-a-cmo-fired', 'Read'],
    xm1g: ['Kellblog, D. Kellogg, on the working relationship of the Chief Marketing Officer and the Chief Revenue Officer (CRO) (Jul 20, 2022)', 'https://www.kellblog.com/the-parable-of-the-amicable-cmo-cro-relationship/', 'Read'],
    xm1h: ['Gartner press release, New CMOs Must Bridge the Expectations Gap (Jun 2, 2025)', 'https://www.gartner.com/en/newsroom/press-releases/2025-06-02-new-cmos-must-bridge-the-expectations-gap-by-aligning-marketing-with-c-suite-priorities', 'Read'],
    xm1i: ['Spencer Stuart, The CMO Playbook: Getting Off to a Strong Start as a New Chief Marketing Officer (Aug 2021)', 'https://spencerstuart.com/research-and-insight/the-cmo-playbook', 'Read']
  },
  lessons: [
    { id: 'xm1-1', title: 'What the Chief Marketing Officer owns', status: D, levels: [VP, C], sources: ['xm1e', 'xm1d', 'xm1c'], links: [], body: [
      'The title is less common than the job. In Spencer Stuart\'s Fortune 500 data (as of June 30, 2024), 66% of companies had a C-suite marketing leader; of those leaders, 40% held the title Chief Marketing Officer, 16% had marketing plus another function in the title, and 11% had no "marketing" in the title at all, using words such as growth, commercial or customer. (Read, Spencer Stuart, 2025)',
      'Spencer Stuart\'s January 2026 snapshot of the S&P 500 found 31% of companies without an enterprise CMO. It describes "CMO-plus" roles that add sales, omnichannel activation or the in-store experience, under titles such as chief commercial officer, chief customer officer or Chief Revenue Officer (CRO), the last common in software. (Read, Spencer Stuart, 2026)',
      'The CMO Survey (fielded January 2026, US for-profit firms) reports that marketing\'s responsibilities have widened to include revenue growth, customer insight and public relations. (Read, Duke Fuqua, Mar 2026)',
      'A working list of the core remit: brand, demand generation, product marketing, customer insight and marketing operations. Where sales sits under a Chief Revenue Officer (CRO), the Chief Marketing Officer usually keeps those five and shares the pipeline number; in a CMO-plus role, sales or customer experience moves under marketing too. (Inferred)'
    ] },
    { id: 'xm1-2', title: 'The marketing budget and how it is reported', status: D, levels: [VP, C], sources: ['xm1a', 'xm1b', 'xm1c'], links: [], body: [
      'Gartner\'s 2026 CMO Spend Survey put marketing budgets at 7.8% of company revenue, against 7.7% in 2025. The sample was 401 marketing leaders in North America, the UK and Europe, most at companies above $1 billion in revenue, surveyed January to March 2026. On average 15.3% of the marketing budget went to AI, and 56% of CMOs said they lacked the budget to deliver their 2026 strategy. (Read, Gartner, 2026)',
      'Gartner\'s 2025 survey found paid media was the largest line at 30.6% of the marketing budget, and 39% of CMOs planned to cut labor spending and 39% to cut agency spending. (Read, Gartner, 2025)',
      'The CMO Survey\'s 2026 edition (308 US for-profit marketing leaders, January 2026) put marketing at 9.0% of company revenue and 9.6% of the overall company budget. (Read, Duke Fuqua, Mar 2026)',
      'The two surveys differ because their samples and denominators differ: large firms across three regions against US firms of all sizes, and share of revenue against share of total budget. When you quote a benchmark, give the source, the year, the sample and the denominator, and say whether your own figure includes marketing headcount. (Inferred)'
    ] },
    { id: 'xm1-3', title: 'Marketing\'s number and the Chief Revenue Officer (CRO)', status: D, levels: [VP, C], sources: ['xm1f', 'xm1g'], links: ['dr-at-01'], body: [
      'Marketing usually reports three things: sourced pipeline (opportunities whose first recorded touch came from marketing), influenced pipeline (opportunities marketing touched at any point) and brand measures such as awareness and consideration. Attribution models decide how credit is split; Dry Run covers them. (Inferred)',
      'Forrester\'s Brett Kahnke argued in 2022 that marketing-sourced pipeline is a poor headline metric: it ignores brand and customer work, assumes one moment of credit in long buying cycles with many buyers, and shrinks as a company grows because most B2B revenue comes from existing customers. (Read, Forrester, 2022)',
      'Dave Kellogg\'s 2022 parable of a Chief Revenue Officer (CRO) and Chief Marketing Officer frames weak pipeline and a weak close rate as two shared problems. His advice: measure conversion from one agreed handoff, such as the sales-accepted opportunity; let sales and marketing budgets move together; and take one root-cause story to the CEO. (Read, Kellblog, 2022)',
      'In practice, agree with the Chief Revenue Officer (CRO) on stage definitions and the handoff before the year starts, set a shared pipeline target with marketing\'s sourced share as one input, and report influence and brand beside it. (Inferred)'
    ] },
    { id: 'xm1-4', title: 'Tenure and the first year', status: D, levels: [C], sources: ['xm1d', 'xm1e', 'xm1h', 'xm1i'], links: [], body: [
      'Spencer Stuart\'s 2026 snapshot put average CMO tenure at the S&P 500 at 4.1 years, against 5.0 years for the C-suite as a whole; 73% were first-time CMOs and 62% were promoted from within. Its 2025 Fortune 500 study put average tenure at 4.3 years in 2024, up from 4.2 in 2023. Older pieces, such as Spencer Stuart\'s 2021 playbook and Forrester in 2022, cite about 40 months; the samples and years differ, so the figures are not a trend line. (Read, Spencer Stuart, 2026 and 2025; Read, Spencer Stuart, 2021, and Forrester, 2022)',
      'Gartner surveyed 125 CEOs and CFOs in August and September 2024: only 22% said their CMO had given them clarity on marketing\'s roles and responsibilities. Its advice to new CMOs is to set priorities fast, build relationships and allies, look for blind spots, and focus on the few objectives that matter most. (Read, Gartner, 2025)',
      'Spencer Stuart\'s playbook advises a listening tour before day one, a written agreement with the CEO on what success looks like, and early care for the CFO relationship, since CMOs lose support through overspending or no data on marketing\'s value. Pitfalls it names include unrealistic promises, analysis paralysis and criticizing a predecessor. (Read, Spencer Stuart, 2021)'
    ] }
  ],
  questions: [
    { id: 'XM1-01', lesson: 'xm1-1', level: 'Remember', stem: 'In Spencer Stuart\'s 2025 Fortune 500 study, what share of C-suite marketing leaders held the Chief Marketing Officer title?',
      options: ['About two-thirds, the same share as had any marketing leader', 'About 40%, with the rest under other titles', 'All of them, since the study counted only that title', 'About 11%, the share with no marketing word in the title'], answer: 1,
      why: '40% held the CMO title (Read, Spencer Stuart, 2025).',
      whyNot: { 0: 'Two-thirds of companies had a C-suite marketing leader; that is a different figure.', 2: 'The study counted leaders under many titles.', 3: '11% had no "marketing" in the title.' } },
    { id: 'XM1-02', lesson: 'xm1-1', level: 'Understand', stem: 'What does Spencer Stuart mean by a "CMO-plus" role?',
      options: ['A CMO who also sits on the company\'s board as a voting director', 'A CMO paid above the median for the rest of the C-suite', 'A CMO who reports to the Chief Revenue Officer (CRO)', 'A marketing leader whose remit adds sales or omnichannel'], answer: 3,
      why: 'CMO-plus roles widen the remit beyond classic marketing.',
      whyNot: { 0: 'Board seats are not the definition.', 1: 'Pay is not the definition.', 2: 'Reporting line is not the definition.' } },
    { id: 'XM1-03', lesson: 'xm1-1', level: 'Apply', stem: 'A software company hires a Chief Revenue Officer (CRO) who owns sales and customer success. What does the CMO most likely keep?',
      options: ['Brand, demand, product marketing, insight and marketing operations', 'Sales quotas and compensation plans for account executives', 'Renewals, expansion and customer health scores', 'Nothing, since marketing moves entirely under the new revenue leader\'s sales team'], answer: 0,
      why: 'With sales and success under the Chief Revenue Officer (CRO), the CMO keeps the core marketing remit and shares the pipeline number (Inferred).',
      whyNot: { 1: 'Quotas and pay sit with sales.', 2: 'Customer success sits with the Chief Revenue Officer (CRO) here.', 3: 'Marketing remains a function with its own leader.' } },
    { id: 'XM1-04', lesson: 'xm1-2', level: 'Remember', stem: 'What did Gartner\'s 2026 CMO Spend Survey report for marketing budgets as a share of company revenue?',
      options: ['9.0%, up sharply from the prior year', '15.3%, the share spent on AI', '7.8%, against 7.7% in 2025', '30.6%, the share spent on paid media'], answer: 2,
      why: 'Gartner reported 7.8% in 2026 against 7.7% in 2025 (Read, Gartner, 2026).',
      whyNot: { 0: '9.0% is The CMO Survey\'s 2026 figure.', 1: '15.3% is the AI share of the marketing budget.', 3: '30.6% is the paid media share of the budget (Gartner, 2025).' } },
    { id: 'XM1-05', lesson: 'xm1-2', level: 'Analyze', stem: 'Gartner reports 7.8% of revenue and The CMO Survey 9.0% for 2026. What best explains the gap?',
      options: ['Different samples and denominators in the two surveys', 'One survey made an arithmetic error in its totals', 'Marketing budgets rose sharply between January and March', 'The CMO Survey counts only paid media in its figure'], answer: 0,
      why: 'Large firms in three regions against US firms of all sizes, and the surveys define the base differently (Inferred).',
      whyNot: { 1: 'No error is reported; the designs differ.', 2: 'Both were fielded in early 2026.', 3: 'Nothing says it counts only media.' } },
    { id: 'XM1-06', lesson: 'xm1-2', level: 'Evaluate', stem: 'A CFO says your marketing spend is above benchmark. Which reply holds up best?',
      options: ['Quote the lower survey, since it makes your spend look average', 'Name the source, year, sample and denominator, and compare like with like', 'Argue that published benchmarks never apply to a company in your industry', 'Cut spend to the lowest published benchmark at once'], answer: 1,
      why: 'A benchmark only means something with its source, year, sample and base stated (Inferred).',
      whyNot: { 0: 'Picking the flattering survey invites the CFO to distrust both.', 2: 'Dismissing benchmarks avoids the question.', 3: 'Cutting before comparing like with like may cut the wrong thing.' } },
    { id: 'XM1-07', lesson: 'xm1-3', level: 'Understand', stem: 'Why did Forrester\'s 2022 post call marketing-sourced pipeline a risky headline metric?',
      options: ['It counts the same brand campaign twice in every quarterly report', 'Sales teams cannot see the sourced figure anywhere in the CRM', 'Regulators restrict how companies may use it in public filings', 'It assumes one moment of credit and shrinks as existing customers bring most revenue'], answer: 3,
      why: 'Kahnke points to single-touch credit in long, multi-buyer cycles and a decline built in as the customer base grows.',
      whyNot: { 0: 'He says it leaves brand work out, the opposite.', 1: 'Visibility in the CRM is not his argument.', 2: 'Regulation is not his argument.' } },
    { id: 'XM1-08', lesson: 'xm1-3', level: 'Apply', stem: 'Marketing and the Chief Revenue Officer (CRO) argue over whose fault the pipeline gap is. What does Kellogg advise?',
      options: ['Raise the pipeline coverage target until the gap closes', 'Let marketing set its own stage definitions and report them separately each month', 'Measure conversion from one agreed handoff and share both problems', 'Freeze marketing\'s budget while sales headcount grows'], answer: 2,
      why: 'Kellogg treats pipeline and close rate as shared problems measured from one agreed handoff.',
      whyNot: { 0: 'He reads a higher coverage target as pushing the problem onto marketing.', 1: 'Separate definitions keep the argument going.', 3: 'He says the two budgets should generally move together.' } },
    { id: 'XM1-09', lesson: 'xm1-4', level: 'Remember', stem: 'What average CMO tenure did Spencer Stuart report for the S&P 500 in its 2026 snapshot?',
      options: ['4.1 years, against 5.0 for the C-suite', '5.0 years, the same as the C-suite', 'About 40 months, the figure cited in 2021 and 2022', '3.3 years, down from the 2025 study'], answer: 0,
      why: '4.1 years for CMOs against 5.0 for the C-suite as a whole (Read, Spencer Stuart, 2026).',
      whyNot: { 1: '5.0 years is the C-suite average.', 2: 'About 40 months is an older figure cited in 2021 and 2022.', 3: '3.3 years is the COO figure in the snapshot.' } },
    { id: 'XM1-10', lesson: 'xm1-4', level: 'Evaluate', stem: 'A new CMO plans to spend the first quarter launching a rebrand. What would Gartner and Spencer Stuart put first?',
      options: ['Launch fast to show impact, then explain the plan to the CEO', 'Agree roles and success with the CEO and CFO in writing, then set priorities', 'Replace the marketing leadership team before learning how the culture works', 'Promise a large pipeline increase to win early trust'], answer: 1,
      why: 'Only 22% of CEOs and CFOs had clarity from their CMO (Gartner, 2025); the playbook says to agree success in writing.',
      whyNot: { 0: 'Acting before aligning is the gap Gartner describes.', 2: 'The playbook says to learn the culture and networks first.', 3: 'Unrealistic promises are a named pitfall.' } }
  ],
  cards: [
    { id: 'XM1C-01', front: 'CMO title share (Spencer Stuart, Fortune 500, 2025 study)', back: '40% of C-suite marketing leaders held the CMO title; 11% had no "marketing" in the title.' },
    { id: 'XM1C-02', front: 'CMO-plus role', back: 'A marketing leader whose remit adds sales, omnichannel or customer experience.' },
    { id: 'XM1C-03', front: 'Marketing budget, Gartner 2026', back: '7.8% of company revenue (7.7% in 2025); large firms, North America, UK and Europe.' },
    { id: 'XM1C-04', front: 'Marketing budget, The CMO Survey 2026', back: '9.0% of company revenue, 9.6% of company budget; US for-profit firms.' },
    { id: 'XM1C-05', front: 'Quoting a budget benchmark', back: 'Give the source, year, sample and denominator; compare like with like.' },
    { id: 'XM1C-06', front: 'Sourced vs influenced pipeline', back: 'First recorded touch from marketing vs any marketing touch on the opportunity.' },
    { id: 'XM1C-07', front: 'CMO tenure (Spencer Stuart)', back: 'S&P 500: 4.1 years in the 2026 snapshot. Fortune 500: 4.3 years in 2024.' },
    { id: 'XM1C-08', front: 'New CMO, first move', back: 'Agree roles and success with the CEO and CFO; only 22% of CEOs and CFOs had that clarity (Gartner, 2025).' }
  ]
};
