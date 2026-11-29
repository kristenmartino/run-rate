// Pricing decisions (pr1), Marketing lane (AMA PCM domain). Phase 3b outline approved by Kristen Nov 28, 2026. Main
// source: OpenStax, Principles of Marketing (2023), chapter 12, sections opened Nov 29, 2026. Going Concern owns pricing
// strategy (gc-pricing); this deck teaches the textbook terms the exam uses. Numbers come from math/numbers.js (group mk).
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp';
const OS = 'https://openstax.org/books/principles-marketing/pages/';
module.exports = {
  deck: { id: 'pr1', lane: 'marketing', title: 'Pricing decisions', prefix: 'pr1', qPrefix: 'PR1', cPrefix: 'PR1C' },
  sources: {
    pr1a: ['OpenStax, Principles of Marketing (2023), 12.1 Pricing and Its Role in the Marketing Mix', OS + '12-1-pricing-and-its-role-in-the-marketing-mix', 'Read'],
    pr1b: ['OpenStax, Principles of Marketing (2023), 12.2 The Five Critical Cs of Pricing', OS + '12-2-the-five-critical-cs-of-pricing', 'Read'],
    pr1c: ['OpenStax, Principles of Marketing (2023), 12.3 The Five-Step Procedure for Establishing Pricing Policy', OS + '12-3-the-five-step-procedure-for-establishing-pricing-policy', 'Read'],
    pr1d: ['OpenStax, Principles of Marketing (2023), 12.4 Pricing Strategies for New Products', OS + '12-4-pricing-strategies-for-new-products', 'Read'],
    pr1e: ['OpenStax, Principles of Marketing (2023), 12.5 Pricing Strategies and Tactics for Existing Products', OS + '12-5-pricing-strategies-and-tactics-for-existing-products', 'Read'],
    pr1f: ['OpenStax, Principles of Marketing (2023), 12.6 Ethical Considerations in Pricing', OS + '12-6-ethical-considerations-in-pricing', 'Read'],
    pr1g: ['Federal Trade Commission, Guide to Antitrust Laws: Price Fixing (read Nov 29, 2026)', 'https://www.ftc.gov/advice-guidance/competition-guidance/guide-antitrust-laws/dealings-competitors/price-fixing', 'Read'],
    pr1h: ['Federal Trade Commission, Guide to Antitrust Laws: Price Discrimination: Robinson-Patman Violations (read Nov 29, 2026)', 'https://www.ftc.gov/advice-guidance/competition-guidance/guide-antitrust-laws/price-discrimination-robinson-patman-violations', 'Read']
  },
  lessons: [
    { id: 'pr1-1', title: 'Price, the five Cs and pricing objectives', status: D, levels: [DIR, VP], sources: ['pr1a', 'pr1b', 'pr1c'], links: ['gc-pricing'], body: [
      'OpenStax defines price as the value a seller receives for what it offers, and calls price the only element of the marketing mix that directly produces revenue. Buyers judge value as quality relative to price. (Read, OpenStax 12.1)',
      'The five Cs of pricing: cost (fixed and variable; buyers neither know nor care about it, so cost alone should not set the price), customers (what they expect and are willing to pay), channels (each intermediary needs its margin), competition (the alternatives buyers compare) and compatibility (the price must fit the firm\'s other objectives and the segment\'s ability to pay). (Read, OpenStax 12.2)',
      'OpenStax lists seven pricing objectives, and firms often hold several at once: customer value, cost, sales orientation (more units), market share, target return (a set profit in a set time), competition, and customer-driven (what buyers will pay). (Read, OpenStax 12.3)',
      'Its five-step procedure: determine objectives, estimate demand, estimate costs, analyze the external environment (competitors, PESTLE factors, life-cycle stage, the economy), then select strategies or tactics. Going Concern\'s pricing deck covers SaaS pricing strategy, value metrics and tiers; this deck covers the textbook terms the exam tests. (Read, OpenStax 12.3; Inferred for the split)'
    ] },
    { id: 'pr1-2', title: 'Cost-based, value-based and competition-based pricing, and break-even', status: D, levels: [DIR, VP], sources: ['pr1c', 'pr1d'], links: ['gc-pricing'], body: [
      'Cost-plus pricing adds a markup to the unit cost; OpenStax\'s smartphone example adds 10% to the full unit cost. Its warning: buyers do not care what the product cost to make, so a cost-plus price can land too high or too low. (Read, OpenStax 12.3)',
      'An invented product: variable cost {{mk.vc|$}} a unit, fixed costs {{mk.fixed|$}} a year and {{mk.plan}} units planned, so full cost is {{mk.cost|$}} a unit. A {{mk.mkup|%0}} markup on cost gives a price of {{mk.cpPrice|$}}. The same {{mk.mkAmt|$}} markup is {{mk.onPrice|%0}} of the selling price. A {{mk.mkup|%0}} markup on selling price would mean a price of ${{mk.priceOnPrice|2}}. (Computed)',
      'Value-based pricing sets the price by the value the product gives buyers; OpenStax\'s example is GoToMeeting choosing a flat rate after many customer interviews. Competition-based pricing sets it at, below or above rivals; its example is Amazon pricing just under competitors. (Read, OpenStax 12.3)',
      'Break-even units = fixed costs ÷ (unit price − variable unit cost). At a {{mk.price|$}} price the unit contribution is {{mk.cm|$}}, so break-even is {{mk.beU}} units, or {{mk.beD|$}} in sales. Fixed costs ÷ the {{mk.cmr|%0}} contribution margin ratio gives the same dollar figure. (Read, OpenStax 12.4, for the formula; Computed for the numbers)'
    ] },
    { id: 'pr1-3', title: 'New-product pricing: skimming and penetration', status: D, levels: [DIR, VP], sources: ['pr1d'], links: [], body: [
      'Price skimming launches at a high price and lowers it over time to reach the next segments; it helps recover research and development costs sooner. OpenStax\'s example is a game console launched high and cut each year. (Read, OpenStax 12.4)',
      'Penetration pricing launches at the lowest workable price to win customers across segments and gain share early, and buyers can try the product at little risk. OpenStax\'s example is Netflix\'s early flat monthly rental plan. (Read, OpenStax 12.4)',
      'An invented launch with variable cost {{mk.vc|$}}: skimming at {{mk.skimP|$}} sells {{mk.skimQ}} units, {{mk.skimRev|$}} of revenue and {{mk.skimCm|$}} of contribution; penetration at {{mk.penP|$}} sells {{mk.penQ}} units, {{mk.penRev|$}} of revenue and {{mk.penCm|$}} of contribution. Penetration wins on revenue and loses on contribution. (Computed)',
      'Skimming suits a product with little early competition and buyers who pay to be first. Penetration suits markets where share, network effects or switching costs reward the early leader, as in many self-serve SaaS products. (Inferred)'
    ] },
    { id: 'pr1-4', title: 'Psychological pricing, existing-product tactics and elasticity', status: D, levels: [DIR, VP], sources: ['pr1a', 'pr1c', 'pr1e', 'pr1f', 'pr1g', 'pr1h'], links: [], body: [
      'Psychological tactics in OpenStax: anchoring (the first price seen becomes the reference), artificial time limits, price appearance (shorter prices read as cheaper), odd pricing that suggests value ($19.95), even pricing that suggests quality ($50.00), and prestige pricing, a high price that raises perceived value. (Read, OpenStax 12.1, 12.3 and 12.5)',
      'Tactics for existing products: product line pricing (price points across related products), captive product pricing (a cheap printer and paid ink), bundle pricing and economy pricing for store brands. A temporary cut to lift volume, which many texts call promotional pricing, appears in OpenStax as a sales-oriented price cut on a smartphone. (Read, OpenStax 12.5 and 12.3; Inferred for the promotional pricing label)',
      'Price elasticity of demand = % change in quantity demanded ÷ % change in price. Demand is elastic when quantity moves a lot with price and inelastic when it barely moves; substitutes, income, time to adjust and cross-elasticity with similar goods shape it. (Read, OpenStax 12.3)',
      'An invented cut from {{mk.p0|$}} to {{mk.p1|$}} ({{mk.pctP|%0}}) lifts units from {{mk.q0}} to {{mk.q1}} ({{mk.pctQ|%0}}), so elasticity is {{mk.el|1}}: {{mk.elAbs|1}} in absolute terms, above 1, so elastic. Revenue rises from {{mk.rev0|$}} to {{mk.rev1|$}}. With elastic demand a price cut raises revenue; with inelastic demand it lowers revenue. (Computed for the numbers; Inferred for the revenue rule)',
      'OpenStax 12.6 names five pricing practices that cost trust and can bring legal action. Price fixing: competitors agree to hold prices at a set level; the FTC adds that the agreement may be unwritten or inferred from conduct, may cover discounts, credit or shipping terms, and is almost always illegal. Deceptive price advertising: a reference price the product never sells at, or a price raised just before a buy-one-get-one-free sale. Predatory pricing: prices so low that rivals cannot compete, with the aim of a monopoly, which antitrust law bars. (Read, OpenStax 12.6 and FTC)',
      'Price discrimination charges each customer what the seller believes that customer will pay; OpenStax says it is legal unless it causes specific economic harm. The FTC\'s Robinson-Patman guidance bars different prices to competing buyers of goods of like grade and quality where competition may be injured, allows defenses for real cost differences and for meeting a competitor\'s price, and does not reach services. Monopoly gouging raises prices to unfair levels where buyers lack substitutes; utilities are regulated for this reason, and many states ban gouging once a disaster is declared. A parts maker that gives two competing distributors different prices on the same item, with no cost reason, carries the textbook risk. (Read, OpenStax 12.6 and FTC; Inferred for the last sentence)'
    ] }
  ],
  questions: [
    { id: 'PR1-01', lesson: 'pr1-1', level: 'Remember', stem: 'Which marketing mix element does OpenStax call the only one that directly produces revenue?',
      options: ['Product', 'Price', 'Place', 'Promotion'], answer: 1,
      why: 'Price is the only element of the mix that directly brings in revenue.',
      whyNot: { 0: 'The product creates value; price captures it.', 2: 'Place is distribution, a cost.', 3: 'Promotion is a cost.' } },
    { id: 'PR1-02', lesson: 'pr1-1', level: 'Understand', stem: 'Which of the five Cs asks whether a price fits the firm\'s other objectives and the segment\'s ability to pay?',
      options: ['Cost', 'Channels', 'Compatibility', 'Competition'], answer: 2,
      why: 'Compatibility checks the price against the firm\'s objectives and the segment.',
      whyNot: { 0: 'Cost covers fixed and variable costs.', 1: 'Channels covers intermediaries\' margins.', 3: 'Competition covers the alternatives buyers compare.' } },
    { id: 'PR1-03', lesson: 'pr1-1', level: 'Apply', stem: 'A software firm prices low in year one to win accounts before a rival enters. Which objective is this?',
      options: ['Target return', 'Cost', 'Customer value', 'Market share'], answer: 3,
      why: 'Pricing to gain share ahead of a rival is a market share objective.',
      whyNot: { 0: 'Target return aims at a set profit in a set time.', 1: 'A cost objective prices from production cost.', 2: 'A customer value objective prices from the value added for buyers.' } },
    { id: 'PR1-04', lesson: 'pr1-2', level: 'Apply', stem: 'Full cost is {{mk.cost|$}} a unit and the firm adds a {{mk.mkup|%0}} markup on cost. What is the price?',
      options: ['${{mk.priceOnPrice|2}}', '{{mk.cpPrice|$}}', '${{mk.cpVar|2}}', '{{mk.mkAmt|$}}'], answer: 1,
      why: '{{mk.cost|$}} × (1 + {{mk.mkup|%0}}) = {{mk.cpPrice|$}}.',
      whyNot: { 0: 'That treats the markup as a share of the selling price.', 2: 'That marks up variable cost only.', 3: 'That is the markup amount alone.' } },
    { id: 'PR1-05', lesson: 'pr1-2', level: 'Apply', stem: 'Price {{mk.price|$}}, variable cost {{mk.vc|$}}, fixed costs {{mk.fixed|$}}. How many units break even?',
      options: ['{{mk.beP}}', '{{mk.beV|0}}', '{{mk.beU}}', '{{mk.beD|$}}'], answer: 2,
      why: '{{mk.fixed|$}} ÷ ({{mk.price|$}} − {{mk.vc|$}}) = {{mk.beU}} units.',
      whyNot: { 0: 'That divides fixed costs by the price and ignores variable cost.', 1: 'That divides fixed costs by the variable cost.', 3: 'That is break-even in sales dollars.' } },
    { id: 'PR1-06', lesson: 'pr1-2', level: 'Analyze', stem: 'A product sells for {{mk.cpPrice|$}} after a {{mk.mkAmt|$}} markup on a {{mk.cost|$}} cost. What is the markup on selling price?',
      options: ['{{mk.onPrice|%0}}', '{{mk.mkup|%0}}', '{{mk.costShare|%0}}', '{{mk.cmr|%0}}'], answer: 0,
      why: '{{mk.mkAmt|$}} ÷ {{mk.cpPrice|$}} = {{mk.onPrice|%0}}.',
      whyNot: { 1: 'That is the markup on cost.', 2: 'That is cost as a share of price.', 3: 'That is the break-even example\'s contribution margin ratio.' } },
    { id: 'PR1-07', lesson: 'pr1-3', level: 'Analyze', stem: 'Variable cost {{mk.vc|$}}. Skim at {{mk.skimP|$}} for {{mk.skimQ}} units, or penetrate at {{mk.penP|$}} for {{mk.penQ}}. Which is true?',
      options: ['Skimming earns more contribution; penetration more revenue', 'Penetration earns more revenue and also more contribution', 'Skimming earns more revenue and more contribution', 'Both options earn the same total contribution over the year'], answer: 0,
      why: 'Revenue: {{mk.skimRev|$}} vs {{mk.penRev|$}}. Contribution: {{mk.skimCm|$}} vs {{mk.penCm|$}}.',
      whyNot: { 1: 'Penetration\'s contribution is lower: {{mk.penCm|$}}.', 2: 'Skimming\'s revenue is lower: {{mk.skimRev|$}}.', 3: 'They differ: {{mk.skimCm|$}} against {{mk.penCm|$}}.' } },
    { id: 'PR1-08', lesson: 'pr1-3', level: 'Understand', stem: 'Which strategy launches at a high price and lowers it over time to reach new segments?',
      options: ['Penetration pricing', 'Captive product pricing', 'Economy pricing', 'Price skimming'], answer: 3,
      why: 'Skimming starts high and steps down to reach later segments.',
      whyNot: { 0: 'Penetration starts at the lowest workable price.', 1: 'Captive pricing sells a cheap core product and a required add-on.', 2: 'Economy pricing is low pricing for store brands.' } },
    { id: 'PR1-09', lesson: 'pr1-4', level: 'Apply', stem: 'Price falls from {{mk.p0|$}} to {{mk.p1|$}} and units rise from {{mk.q0}} to {{mk.q1}}. What is the elasticity\'s absolute value?',
      options: ['{{mk.elInv|1}}', '{{mk.elAbs|1}}', '{{mk.pctQ|%0}}', '1.0'], answer: 1,
      why: '{{mk.pctQ|%0}} ÷ {{mk.pctP|%0}} = {{mk.el|1}}; the absolute value is {{mk.elAbs|1}}.',
      whyNot: { 0: 'That divides the price change by the quantity change.', 2: 'That is the change in quantity alone.', 3: 'That would be unit elastic; quantity moved more than price here.' } },
    { id: 'PR1-10', lesson: 'pr1-4', level: 'Apply', stem: 'A brand prices its premium tier at $500.00 where rivals use $499. Which tactic is it using?',
      options: ['Odd pricing to signal a bargain value', 'Captive product pricing', 'Penetration pricing', 'Even pricing to signal quality'], answer: 3,
      why: 'Round, even prices suggest quality; OpenStax notes luxury items often use them.',
      whyNot: { 0: 'The rivals use odd pricing; the brand does the opposite.', 1: 'There is no cheap core product and required add-on.', 2: 'Penetration means the lowest workable price.' } },
    { id: 'PR1-11', lesson: 'pr1-4', mock: false, level: 'Remember', stem: 'What does OpenStax call competitors agreeing to hold prices at a set level?',
      options: ['Price fixing', 'Predatory pricing', 'Price discrimination', 'Monopoly gouging'], answer: 0,
      why: 'An agreement among competitors on price level is price fixing.',
      whyNot: { 1: 'Predatory pricing is one firm pricing low to drive rivals out.', 2: 'Price discrimination is one seller charging customers different prices.', 3: 'Monopoly gouging is unfair prices where buyers lack substitutes.' } },
    { id: 'PR1-12', lesson: 'pr1-4', mock: false, level: 'Apply', stem: 'A store shows a "was" price for a jacket that it never charged in any market, beside its sale price. Which practice is this?',
      options: ['Price discrimination by customer segment', 'Predatory pricing against nearby rivals', 'Deceptive price advertising', 'Prestige pricing to raise perceived value'], answer: 2,
      why: 'A reference price the product never sells at misleads buyers about the bargain.',
      whyNot: { 0: 'Every buyer sees the same price.', 1: 'Nothing suggests below-cost pricing aimed at rivals.', 3: 'Prestige pricing is a high actual price.' } },
    { id: 'PR1-13', lesson: 'pr1-4', mock: false, level: 'Evaluate', stem: 'A parts maker charges two competing distributors different prices for identical parts, with no cost difference and no rival offer to match. What concern applies?',
      options: ['None, because OpenStax says price discrimination is always legal', 'Price fixing, because two prices were agreed between the distributors', 'Predatory pricing, because one distributor pays below the seller\'s cost', 'Unlawful price discrimination, if competition may be injured'], answer: 3,
      why: 'Robinson-Patman bars different prices to competing buyers of like goods where competition may suffer, and neither defense applies here.',
      whyNot: { 0: 'OpenStax says it is legal unless it causes specific economic harm.', 1: 'Price fixing is an agreement among competitors; the distributors agreed nothing.', 2: 'Nothing says either price is below cost or aimed at driving rivals out.' } }
  ],
  cards: [
    { id: 'PR1C-01', front: 'The five Cs of pricing', back: 'Cost, customers, channels, competition, compatibility.' },
    { id: 'PR1C-02', front: 'OpenStax\'s seven pricing objectives', back: 'Customer value, cost, sales orientation, market share, target return, competition, customer-driven.' },
    { id: 'PR1C-03', front: 'Markup on cost vs markup on price', back: 'A {{mk.mkAmt|$}} markup on a {{mk.cost|$}} cost is {{mk.mkup|%0}} of cost and {{mk.onPrice|%0}} of the {{mk.cpPrice|$}} price.' },
    { id: 'PR1C-04', front: 'Break-even', back: 'Units = fixed costs ÷ (price − variable cost). Dollars = fixed costs ÷ contribution margin ratio. {{mk.fixed|$}} ÷ {{mk.cm|$}} = {{mk.beU}} units, {{mk.beD|$}}.' },
    { id: 'PR1C-05', front: 'Price skimming', back: 'Launch high, lower over time to reach the next segments; recovers development costs sooner.' },
    { id: 'PR1C-06', front: 'Penetration pricing', back: 'Launch at the lowest workable price to win share early across segments; low-risk trial for buyers.' },
    { id: 'PR1C-07', front: 'Price elasticity of demand', back: '% change in quantity ÷ % change in price. Above 1 in absolute terms is elastic: a cut raises revenue. Below 1 is inelastic: a cut lowers revenue.' },
    { id: 'PR1C-08', front: 'Odd, even, prestige, captive, bundle', back: 'Odd ($19.95) signals value; even ($50.00) signals quality; prestige prices high to raise perceived value; captive sells the core cheap and the add-on dear; bundle sells items together for one price.' },
    { id: 'PR1C-09', front: 'Unethical pricing practices (OpenStax 12.6)', back: 'Price fixing (competitors agree a price); deceptive price advertising; predatory pricing (so low rivals cannot compete, aiming at monopoly); price discrimination (legal unless it causes specific harm; Robinson-Patman covers competing buyers of goods); monopoly gouging (unfair prices where buyers lack substitutes).' }
  ]
};
