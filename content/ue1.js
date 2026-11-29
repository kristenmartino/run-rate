// Unit economics for the revenue leader (ue1), Chief Revenue Officer lane. Outline approved by Kristen Nov 29, 2026
// (Phase 4). Every lesson paragraph ends with its tier. Formulas stay in Dry Run (decision 4A): each lesson says what a
// metric measures and links the Dry Run card; worked numbers come from math/numbers.js (group cr), computed with Dry Run's
// definitions. Board communication is Blast Radius's module; rc1-5 stands in and is referred to, not repeated.
'use strict';
const D = 'Draft', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'ue1', lane: 'chief-revenue-officer', title: 'Unit economics for the revenue leader', prefix: 'ue1', qPrefix: 'UE1', cPrefix: 'UE1C' },
  sources: {
    ue1a: ['Bessemer Venture Partners, Mary D\'Onofrio and Ethan Ding, Scaling to $100 Million (about 2021)', 'https://www.bvp.com/assets/uploads/2021/09/scaling-to-100-million-by-mary-d-onofrio.pdf', 'Read'],
    ue1b: ['McKinsey & Company, SaaS and the Rule of 40: Keys to the critical value creation metric (Aug 3, 2021)', 'https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/saas-and-the-rule-of-40-keys-to-the-critical-value-creation-metric', 'Read'],
    ue1c: ['Scale Venture Partners, Dale Chang, The Magic Number (Sep 11, 2020)', 'https://www.scalevp.com/blog/the-magic-number', 'Read'],
    ue1d: ['Tomasz Tunguz, Magic numbers (Oct 10, 2013)', 'https://tomtunguz.com/magic-numbers/', 'Read'],
    ue1e: ['Andreessen Horowitz, 16 Startup Metrics (Aug 21, 2015)', 'https://a16z.com/16-startup-metrics/', 'Read'],
    ue1f: ['Andreessen Horowitz, Why do investors care so much about LTV:CAC? (Aug 22, 2023)', 'https://a16z.com/why-do-investors-care-so-much-about-ltvcac/', 'Read'],
    ue1g: ['David Sacks, The Burn Multiple (Apr 23, 2020)', 'https://sacks.substack.com/p/the-burn-multiple-51a7e43cb200', 'Read'],
    ue1h: ['Scale Venture Partners, M.G. Thibaut, Finance council: How to create an annual plan that actually works (2025)', 'https://www.scalevp.com/wp-content/uploads/2025/12/Finance-council_-How-to-create-an-annual-plan-that-actually-works-1.pdf', 'Read']
  },
  lessons: [
    { id: 'ue1-1', title: 'CAC payback, LTV:CAC and the magic number at board level', status: D, levels: [VP, C], sources: ['ue1a', 'ue1b', 'ue1c', 'ue1d', 'ue1f'], links: ['dr-fn-06', 'dr-fn-08', 'dr-sm-08', 'dr-fn-07', 'dr-sm-12'], body: [
      'CAC payback is how many months of gross profit from new customers it takes to earn back what was spent to win them. LTV:CAC sets a customer\'s lifetime gross profit against the cost of acquiring them. The magic number is new ARR for each dollar of the previous quarter\'s sales and marketing spend. The formulas are on the Dry Run cards linked below. (Inferred for the plain-language definitions)',
      'Bessemer sets CAC payback targets by segment: under 12 months for SMB, under 18 for mid-market and under 24 for enterprise. McKinsey found top-quartile SaaS payback at 16 months against 47 for the bottom quartile. (Read, Bessemer and McKinsey)',
      'Bessemer calls an LTV:CAC of 1x breakeven and says to invest in acquisition at 3x or higher. Andreessen Horowitz cites about 3x, with lifetime measured over five years, as a rough health sign for consumer companies. (Read, Bessemer and Andreessen Horowitz)',
      'Scale Venture Partners, where the magic number started, treats 0.7x as a fairly healthy baseline and reports private medians around 0.7x over a decade. Tunguz put most public SaaS companies near 0.8 in 2013; below 1, with paybacks lengthening, he says to revisit the sales and marketing approach (ue1-4 has his full rule). (Read, Scale Venture Partners and Tunguz)'
    ] },
    { id: 'ue1-2', title: 'What moves each lever', status: D, levels: [VP, C], sources: ['ue1g', 'ue1d', 'ue1e'], links: ['dr-fn-08', 'dr-sm-14'], body: [
      'The levers are price, gross margin, churn, sales efficiency and mix. Sacks lists poor gross margins, weak sales efficiency, churn, and growth bought with heavy marketing or discounts as what drives a company\'s burn up. (Read, Sacks; Inferred for the list of levers)',
      'An invented enterprise segment spent {{cr.ents|$}} on sales and marketing last quarter and booked {{cr.enta|$}} of new ARR this quarter at {{cr.gm|%0}} gross margin: payback of {{cr.entpb|1}} months. If gross margin falls to {{cr.gm2|%0}}, payback stretches to {{cr.entpbgm|1}} months; if the same deals close at {{cr.px|%0}} higher prices, it shortens to {{cr.entpbpx|1}}. The payback card in Dry Run has the formula. (Computed)',
      'Churn does not appear in payback, yet it cuts lifetime value. Tunguz notes that contract length and churn strongly affect the magic number and that the single figure hides both. Andreessen Horowitz says lifetime value should be built on contribution margin; using revenue overstates what you can afford to spend. (Read, Tunguz and Andreessen Horowitz)',
      'Mix moves the blended figures on its own: shift spend toward the segment that pays back faster and the company number improves while no segment does. (Inferred)'
    ] },
    { id: 'ue1-3', title: 'Blended against segment and channel views', status: D, levels: [VP, C], sources: ['ue1e', 'ue1a', 'ue1c'], links: ['dr-fn-06', 'dr-sm-12'], body: [
      'Andreessen Horowitz accepts blended CAC, which counts organic customers too, as a valid figure that cannot show whether paid acquisition works. Investors want paid CAC and cost by channel, and costs tend to rise as a channel is pushed to larger audiences. (Read, Andreessen Horowitz)',
      'Two invented segments, both at {{cr.gm|%0}} gross margin. SMB: {{cr.smbs|$}} of spend, {{cr.smba|$}} of new ARR, payback {{cr.smbpb|1}} months, magic number {{cr.smbmn|x2}}. Enterprise: {{cr.ents|$}} of spend, {{cr.enta|$}} of new ARR, payback {{cr.entpb|1}} months, magic number {{cr.entmn|x2}}. Blended: payback {{cr.blpb|1}} months, magic number {{cr.blmn|x2}}. (Computed)',
      'Against Bessemer\'s targets, SMB passes and enterprise is well past 24 months. The blended payback misses the 18-month mid-market target by {{cr.blgap|1}} months and would pass an enterprise one, and the blended magic number sits at Scale\'s 0.7x baseline, so the company view hides the enterprise problem. Averaging the two paybacks gives {{cr.blpbavg|1}}, which is wrong too: the blended figure weights each segment by its spend. (Read, Bessemer and Scale Venture Partners, for the benchmarks; Computed for the averages and the gap; Inferred for the reading)'
    ] },
    { id: 'ue1-4', title: 'When growth spend pays and when to slow it', status: D, levels: [C], sources: ['ue1d', 'ue1a', 'ue1c', 'ue1g'], links: ['dr-sm-12', 'dr-fn-07'], body: [
      'Tunguz\'s rule: a magic number above 1 says invest more in sales and marketing; below 1 with lengthening paybacks says revisit the sales and marketing approach or look to upsell. Bessemer says to invest in acquisition at 3x LTV:CAC and, well below that, to keep experimenting until unit economics improve. (Read, Tunguz and Bessemer)',
      'Judge the next dollar of spend on its own. Finance estimates the next {{cr.mspend|$}} of sales and marketing would add {{cr.marr|$}} of net new ARR: {{cr.mmn|x2}} of new ARR per dollar, the magic number\'s measure, well under Scale\'s 0.7x baseline. The company\'s burn multiple of {{cr.bm|x2}} (ue1-5) looks healthy; the increment does not. (Computed; Inferred for the reading)',
      'Scale Venture Partners reports that private magic numbers fall when public valuations are high and blames premature scaling; companies that must become efficient later can face valuation discounts. Sacks treats a burn multiple that rises as the company grows as a warning sign. (Read, Scale Venture Partners and Sacks)'
    ] },
    { id: 'ue1-5', title: 'Burn multiple and Rule of 40: the board\'s frame', status: D, levels: [C], sources: ['ue1g', 'ue1h', 'ue1b', 'ue1a'], links: ['dr-sm-11', 'dr-sm-10'], body: [
      'The burn multiple measures how much cash a company burns for each new dollar of net new ARR; the formula is on Dry Run\'s burn multiple card. Sacks calls about 2x reasonable early on, 3x or more a sign of a deeper problem and about 5x terrible, and expects the multiple to fall as a company matures. Scale Venture Partners\' finance deck gives 0.6 to 1.5 as a top-quartile range. (Read, Sacks and Scale Venture Partners)',
      'Example: ARR starts at {{cr.arrstart|$m}}, the year adds {{cr.grossnew|$m}} of new ARR and loses {{cr.churned|$m}}, and net burn is {{cr.burn|$m}}. The burn multiple is {{cr.bm|x2}} and ARR growth is {{cr.arrgrowth|%0}}. (Computed)',
      'The Rule of 40 adds growth and free cash flow margin and asks for 40% or more. McKinsey found barely a third of software companies achieve it, and across more than 200 companies from 2011 to 2021 they exceeded it only 16% of the time; top-quartile companies earned nearly three times the revenue multiples of the bottom quartile. Bessemer cites it beside its own efficiency score. (Read, McKinsey and Bessemer)',
      'Company A grows {{cr.ag|%0}} at a {{cr.af|%0}} free cash flow margin: {{cr.ar40|%0}}. Company B grows {{cr.bg|%0}} at {{cr.bf|%0}}: {{cr.br40|%0}}, and passes with slower growth. The board revenue slides themselves are in the operating cadence deck (rc1-5). (Computed; Inferred for the pointer)'
    ] }
  ],
  questions: [
    { id: 'UE1-01', lesson: 'ue1-1', level: 'Remember', stem: 'Which CAC payback target does Bessemer give for enterprise-focused companies?',
      options: ['Under 12 months', 'Under 18 months', 'Under 24 months', 'Under 36 months'], answer: 2,
      why: 'Bessemer sets under 24 months for enterprise, 18 for mid-market and 12 for SMB.',
      whyNot: { 0: 'That is the SMB target.', 1: 'That is the mid-market target.', 3: 'Bessemer gives no 36-month target.' } },
    { id: 'UE1-02', lesson: 'ue1-1', level: 'Apply', stem: 'A company\'s magic number is 0.55 and its paybacks are lengthening. What do the benchmarks suggest?',
      options: ['Revisit sales and marketing before adding spend', 'Add capacity now, since anything above 0.5 is healthy', 'Ignore it, since the measure applies only to SMB', 'Raise prices, since the measure tracks price alone'], answer: 0,
      why: 'It sits below Scale\'s 0.7x baseline and Tunguz\'s 1, and Tunguz says lengthening paybacks call for revisiting the approach.',
      whyNot: { 1: 'Neither source treats 0.5 as healthy.', 2: 'The magic number applies across segments.', 3: 'It measures new ARR per dollar of spend, which price is only one part of.' } },
    { id: 'UE1-03', lesson: 'ue1-2', level: 'Apply', stem: 'Enterprise payback is {{cr.entpb|1}} months at {{cr.gm|%0}} gross margin. If gross margin falls to {{cr.gm2|%0}} with spend and new ARR unchanged, what happens?',
      options: ['It shortens, since lower margin means lower CAC', 'It stays at {{cr.entpb|1}}, since margin is a finance lever', 'It falls to {{cr.entpbnogm|1}} months, as margin drops out', 'It lengthens to {{cr.entpbgm|1}} months'], answer: 3,
      why: 'Payback is earned back from gross profit; less profit per dollar of ARR means more months.',
      whyNot: { 0: 'CAC is the spend; margin changes how fast it is earned back.', 1: 'Payback uses gross margin, whoever owns it.', 2: 'That is payback with no margin adjustment at all.' } },
    { id: 'UE1-04', lesson: 'ue1-2', level: 'Analyze', stem: 'Blended payback improved two quarters running, yet neither segment\'s payback changed. What most likely happened?',
      options: ['Gross margin rose in both segments over the period', 'The mix shifted toward the faster-payback segment', 'The board changed how CAC payback is defined', 'Churn fell, which shortens payback directly'], answer: 1,
      why: 'With each segment flat, only the weighting can move the blended figure.',
      whyNot: { 0: 'Higher margin would have shortened each segment\'s payback too.', 2: 'Nothing points to a definition change.', 3: 'Churn does not enter payback.' } },
    { id: 'UE1-05', lesson: 'ue1-3', level: 'Apply', stem: 'SMB payback is {{cr.smbpb|1}} months, enterprise is {{cr.entpb|1}} and blended is {{cr.blpb|1}}. Against Bessemer\'s targets, what does the blended figure hide?',
      options: ['Enterprise is well past its 24-month target', 'SMB is over its 12-month target', 'Both segments miss their targets widely', 'Nothing, since blended meets the mid-market target'], answer: 0,
      why: 'Enterprise at {{cr.entpb|1}} months is far past 24; the blended figure looks passable only because SMB pulls it down.',
      whyNot: { 1: 'SMB at {{cr.smbpb|1}} months is under 12.', 2: 'SMB passes.', 3: 'Blended misses the 18-month mid-market target, and the company has no mid-market segment; the blend hides the enterprise miss.' } },
    { id: 'UE1-06', lesson: 'ue1-3', level: 'Understand', stem: 'Why do investors, in Andreessen Horowitz\'s account, ask for paid CAC as well as blended CAC?',
      options: ['Blended CAC leaves out sales salaries and all commissions', 'Paid CAC is always lower and flatters the company', 'Organic wins in blended hide whether paid spend works', 'Paid CAC is the only version allowed under GAAP'], answer: 2,
      why: 'Blended counts organic customers, so it cannot show whether paid acquisition is profitable.',
      whyNot: { 0: 'Both versions should carry full acquisition cost.', 1: 'Paid CAC is usually higher, since it leaves out free organic customers.', 3: 'CAC is a management metric with no GAAP definition.' } },
    { id: 'UE1-07', lesson: 'ue1-4', level: 'Apply', stem: 'The burn multiple is {{cr.bm|x2}}. The next {{cr.mspend|$}} of sales and marketing would add {{cr.marr|$}} of net new ARR. How should this be read?',
      options: ['Spend it, since the company multiple is under 2x', 'The increment returns {{cr.mmn|x2}} of ARR per dollar, too little', 'Spend it, since new ARR always raises the Rule of 40', 'Cut all growth spend until the multiple is under 1x'], answer: 1,
      why: 'The average hides the increment: {{cr.marr|$}} for {{cr.mspend|$}} is {{cr.mmn|x2}} per dollar, well under Scale\'s 0.7x baseline.',
      whyNot: { 0: 'The company average says nothing about the next dollar.', 2: 'Burn lowers free cash flow margin, which is half the Rule of 40.', 3: 'The company figure is healthy; only the increment is in question.' } },
    { id: 'UE1-08', lesson: 'ue1-4', level: 'Evaluate', stem: 'LTV:CAC is 1.4x and the board asks to double acquisition spend. What does Bessemer\'s guidance suggest?',
      options: ['Double it, since anything above 1x is profitable', 'Double it, but only in the enterprise segment', 'Hold spend flat and stop all the experiments', 'Keep experimenting until unit economics improve'], answer: 3,
      why: 'Bessemer says to invest at 3x or higher and, well below that, to keep experimenting.',
      whyNot: { 0: '1x is breakeven, well short of the 3x Bessemer looks for.', 1: 'Nothing here says enterprise is better.', 2: 'Bessemer says to keep experimenting.' } },
    { id: 'UE1-09', lesson: 'ue1-5', level: 'Apply', stem: 'ARR starts at {{cr.arrstart|$m}}; the year adds {{cr.grossnew|$m}}, loses {{cr.churned|$m}} and burns {{cr.burn|$m}} net. What is the burn multiple?',
      options: ['{{cr.bmgross|x2}}, using new ARR before churn', '{{cr.bminv|x2}}, net new ARR per dollar burned', '{{cr.bm|x2}}', '{{cr.arrgrowth|%0}}, the growth rate of ARR'], answer: 2,
      why: 'Net new ARR is {{cr.netnew|$m}}, and {{cr.burn|$m}} of burn against it gives {{cr.bm|x2}}, under the 2x Sacks calls reasonable early.',
      whyNot: { 0: 'The measure uses net new ARR, after churn.', 1: 'That is the inverse.', 3: 'That is ARR growth.' } },
    { id: 'UE1-10', lesson: 'ue1-5', level: 'Analyze', stem: 'Company A grows {{cr.ag|%0}} at a {{cr.af|%0}} free cash flow margin; B grows {{cr.bg|%0}} at {{cr.bf|%0}}. Which meets the Rule of 40?',
      options: ['Only B, at {{cr.br40|%0}}', 'Only A, at {{cr.ar40w|%0}}', 'Both, as each passes one part', 'Neither, as both fall under it'], answer: 0,
      why: 'A scores {{cr.ar40|%0}} and B {{cr.br40|%0}}; only B reaches 40%.',
      whyNot: { 1: 'A negative margin subtracts from growth.', 2: 'The rule adds the two parts.', 3: 'B scores {{cr.br40|%0}}.' } }
  ],
  cards: [
    { id: 'UE1C-01', front: 'CAC payback measures', back: 'Months of gross profit from new customers to earn back what winning them cost. Formula: Dry Run FN-08.' },
    { id: 'UE1C-02', front: 'Bessemer CAC payback targets', back: 'Under 12 months SMB, 18 mid-market, 24 enterprise.' },
    { id: 'UE1C-03', front: 'LTV:CAC benchmarks', back: '1x is breakeven; invest at 3x or higher (Bessemer).' },
    { id: 'UE1C-04', front: 'Magic number baseline', back: 'About 0.7x is fairly healthy (Scale Venture Partners); above 1, invest more (Tunguz).' },
    { id: 'UE1C-05', front: 'The levers', back: 'Price, gross margin, churn, sales efficiency and mix.' },
    { id: 'UE1C-06', front: 'Why blended hides problems', back: 'A fast segment or organic wins pull the average to a passing figure while one segment fails.' },
    { id: 'UE1C-07', front: 'Paid against blended CAC', back: 'Investors want paid CAC and cost by channel; blended cannot show whether paid spend works (Andreessen Horowitz).' },
    { id: 'UE1C-08', front: 'Judge growth spend', back: 'On the next dollar: what the increment of spend buys in net new ARR.' },
    { id: 'UE1C-09', front: 'Burn multiple markers (Sacks)', back: 'About 2x reasonable early; 3x or more a problem; about 5x terrible. Should fall with maturity.' },
    { id: 'UE1C-10', front: 'Rule of 40 in practice', back: 'Growth plus free cash flow margin of 40% or more; barely a third of software companies reach it (McKinsey).' }
  ]
};
