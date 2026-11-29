// Marketing strategy (ms1), Marketing lane. Phase 3b, AMA PCM Marketing Management domain. Main source OpenStax,
// Principles of Marketing (2023), chapters 1 and 2. Every lesson paragraph ends with its tier. No computed numbers.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp';
const OS = 'https://openstax.org/books/principles-marketing/pages/';
module.exports = {
  deck: { id: 'ms1', lane: 'marketing', title: 'Marketing strategy', prefix: 'ms1', qPrefix: 'MS1', cPrefix: 'MS1C' },
  sources: {
    ms1a: ['OpenStax, Principles of Marketing (2023), 1.1 Marketing and the Marketing Process', OS + '1-1-marketing-and-the-marketing-process', 'Read'],
    ms1b: ['OpenStax, Principles of Marketing (2023), 1.2 The Marketing Mix and the 4Ps of Marketing', OS + '1-2-the-marketing-mix-and-the-4ps-of-marketing', 'Read'],
    ms1c: ['OpenStax, Principles of Marketing (2023), 1.4 Evolution of the Marketing Concept', OS + '1-4-evolution-of-the-marketing-concept', 'Read'],
    ms1d: ['OpenStax, Principles of Marketing (2023), 2.1 Developing a Strategic Plan', OS + '2-1-developing-a-strategic-plan', 'Read'],
    ms1e: ['OpenStax, Principles of Marketing (2023), 2.2 The Role of Marketing in the Strategic Planning Process', OS + '2-2-the-role-of-marketing-in-the-strategic-planning-process', 'Read'],
    ms1f: ['OpenStax, Principles of Marketing (2023), 2.3 Purpose and Structure of the Marketing Plan', OS + '2-3-purpose-and-structure-of-the-marketing-plan', 'Read']
  },
  lessons: [
    { id: 'ms1-1', title: 'The marketing concept and customer value', status: D, levels: [DIR, VP], sources: ['ms1a', 'ms1c'], links: [], body: [
      'OpenStax gives a needs-based definition of marketing: find and anticipate what customers need, then meet those needs at a profit. The marketing concept says a firm reaches its goals by satisfying customer needs and wants, so the research into needs comes before the product is built. (Read, OpenStax 1.1 and 1.4)',
      'The book traces five orientations. The production concept (after the Civil War to the 1920s) stressed availability and low cost. The product concept (1920s to 1950s) stressed quality and features, with the risk of marketing myopia: the railroads saw themselves in the railroad business and missed that customers wanted transportation. The selling concept (by the 1950s) assumed buyers had to be persuaded through advertising and personal selling. The marketing concept followed, and the societal marketing concept adds society\'s long-term interests to customer needs and company capability. (Read, OpenStax 1.4)',
      'Customer value is the benefit a customer perceives set against what it costs to get; OpenStax writes it as V = B/P. It names four kinds: functional (what it does), monetary (cost against perceived worth), social (connection with others) and psychological (how it makes the buyer feel). Value rises when benefits rise or price falls. (Read, OpenStax 1.1)',
      'In B2B software, a roadmap built from the team\'s own ideas with no customer discovery is the product concept in modern dress. Buying committees weigh functional and monetary value in the business case, while the champion also weighs the social and psychological value of backing the purchase. (Inferred)'
    ] },
    { id: 'ms1-2', title: 'The marketing mix', status: D, levels: [DIR, VP], sources: ['ms1b'], links: ['gc-pricing', 'gc-gtm'], body: [
      'OpenStax defines the marketing mix as the set of tactics a company uses to promote its offering and move buyers to purchase, also called the four Ps: product, price, place and promotion. (Read, OpenStax 1.2)',
      'Product is the good or service: which models and features to offer and which customer groups to aim at. Price is what buyers pay. It should sit between the lowest price that still makes a profit and the highest price that does not drive customers away, and it must reflect real or perceived benefits, costs, discounts and pricing across the product line. (Read, OpenStax 1.2)',
      'Place is about where the likely buyers are and how the product gets from storage to them. Promotion covers advertising, public relations, selling and other communication that builds awareness, explains why to buy and reaches the right buyers at the right time. (Read, OpenStax 1.2)',
      'For a software company, place is the route to market: direct sales, self-serve sign-up, cloud marketplaces and partners. Going Concern holds the pricing and go-to-market decks. (Inferred)'
    ] },
    { id: 'ms1-3', title: 'Mission, objectives and SWOT', status: D, levels: [DIR, VP], sources: ['ms1d', 'ms1e'], links: ['gc-strategy'], body: [
      'A mission statement says why the company exists, in one to three sentences: what it does, whom it serves and what sets it apart. OpenStax separates customer-oriented missions (built around solving customer needs) from product-oriented ones (built around the offering). A vision statement is forward-looking: a picture of what the organization wants to achieve in the longer term. (Read, OpenStax 2.1)',
      'Goals are broad outcomes over about three to five years that do not set methods. Objectives are specific, one year or less, and support a goal. Both should be SMART: specific, measurable, attainable, realistic and time-bound; the book notes variants such as relevant and achievable. Strategy runs at three levels: corporate, business and functional, with marketing at the functional level. (Read, OpenStax 2.1)',
      'SWOT lists strengths and weaknesses, which are internal, and opportunities and threats, which are external. Rank strengths and weaknesses by how much they matter against competitors, and opportunities and threats by likelihood and size. An opportunity only counts if the company can act on it. (Read, OpenStax 2.2)',
      'Gap analysis asks where the company is now, where it wants to be, what stands in the way and how to close the gap. Marketing supplies the first step: information on the current situation and trends in the environment. (Read, OpenStax 2.1 and 2.2)'
    ] },
    { id: 'ms1-4', title: 'Growth and portfolio decisions', status: D, levels: [DIR, VP], sources: ['ms1e'], links: [], body: [
      'A business portfolio is every product line, service and business unit a company owns. Large firms often split into strategic business units, each planned separately, because different markets usually need different strategies. (Read, OpenStax 2.2)',
      'The BCG matrix places each unit or line by relative market share and market growth rate. Stars have high share in a fast-growing market; cash cows have high share in a slow market and fund other bets; question marks (also called problem children) have low share in a fast market and need a decision to invest or divest; dogs have low share in a slow market and are candidates for divestiture. The book\'s description of the quadrants differs from the usual layout, so learn the four cells by their two axes. (Read, OpenStax 2.2; Inferred for the advice)',
      'OpenStax lists four growth strategies: market penetration (more share in existing markets), market development (existing products into new segments, uses or regions), product development (new or improved products for existing markets) and diversification (new products in new markets). Diversification can be concentric (similar products), horizontal (new, possibly unrelated products for existing customers) or conglomerate (largely unrelated businesses). The grid is usually called the Ansoff matrix, though the book does not use that name. (Read, OpenStax 2.2; Inferred for the name)',
      'In software, launching the same product in a new country is market development, and selling a new module to the installed base is product development. (Inferred)'
    ] },
    { id: 'ms1-5', title: 'The marketing plan', status: D, levels: [DIR, VP], sources: ['ms1f', 'ms1d'], links: [], body: [
      'The marketing plan shows lenders and investors how money will earn a return, tells the team the specific actions that reach target customers and build revenue, and assigns who does what. (Read, OpenStax 2.3)',
      'OpenStax uses twelve elements and notes that experts disagree on the structure: executive summary, mission statement, SWOT, objectives and issues, segmentation and target market, buyer personas, positioning, current marketing situation, marketing strategy, action programs, budget, and controls. (Read, OpenStax 2.3)',
      'The budget is a projected profit and loss statement: forecast units, average net price, and the costs of production, distribution and marketing. Controls set the metrics that track the action programs; when a result falls outside the desired range, the team looks for the root cause and adjusts. Marketing dashboards summarize the metrics and KPIs used to monitor progress. (Read, OpenStax 2.3 and 2.1)',
      'For a revenue leader, the action programs and budget are where marketing commits to the pipeline the sales plan depends on, so the Chief Revenue Officer (CRO) and finance should review those two sections first. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'MS1-01', lesson: 'ms1-1', level: 'Remember', stem: 'Which orientation assumed buyers had to be persuaded through advertising and personal selling?',
      options: ['The production concept', 'The product concept', 'The selling concept', 'The societal marketing concept'], answer: 2,
      why: 'The selling concept, standard by the 1950s, set out to sell what the company made.',
      whyNot: { 0: 'The production concept stressed output, low cost and availability.', 1: 'The product concept stressed quality and features.', 3: 'The societal concept adds society\'s long-term interests.' } },
    { id: 'MS1-02', lesson: 'ms1-1', level: 'Understand', stem: 'What does OpenStax mean by marketing myopia in the railroad example?',
      options: ['Defining the business by its product and missing the need it serves', 'Spending too little on advertising during a downturn', 'Setting prices too low to recover fixed costs', 'Ignoring the long-term needs of society and of future generations'], answer: 0,
      why: 'The railroads saw themselves in the railroad business and missed that customers wanted transportation.',
      whyNot: { 1: 'Myopia is about how the business defines itself.', 2: 'Pricing is not the issue in the example.', 3: 'That gap is what the societal concept addresses.' } },
    { id: 'MS1-03', lesson: 'ms1-1', level: 'Apply', stem: 'A software team interviews finance leaders about their close process before writing any product spec. Which orientation is this?',
      options: ['The production concept, since it plans output first', 'The selling concept, since it prepares the pitch the sales team will use', 'The product concept, since it aims for a better product', 'The marketing concept, since needs come before the product'], answer: 3,
      why: 'Under the marketing concept, research into customer needs comes before product development.',
      whyNot: { 0: 'Nothing here is about output volume or cost.', 1: 'The work happens before there is anything to sell.', 2: 'The product concept starts from the product, with the risk of myopia.' } },
    { id: 'MS1-04', lesson: 'ms1-2', level: 'Remember', stem: 'Which list gives the four Ps of the marketing mix as OpenStax names them?',
      options: ['People, process, product and price', 'Product, price, place and promotion', 'Product, positioning, place and profit', 'Price, promotion, partners and people'], answer: 1,
      why: 'The book names product, price, place and promotion.',
      whyNot: { 0: 'People and process are extensions the section does not use.', 2: 'Positioning and profit are not Ps of the mix.', 3: 'Partners and people are not in the book\'s list.' } },
    { id: 'MS1-05', lesson: 'ms1-2', level: 'Understand', stem: 'According to OpenStax, between which two limits should a price fall?',
      options: ['The lowest price that still profits and the highest that keeps customers', 'The cost of goods sold and the leading competitor\'s list price', 'The distributor discount and the seasonal discount', 'The price of the cheapest model and the price of the most expensive model in the line'], answer: 0,
      why: 'The book frames the target as the band between the lowest profitable price and the highest price that does not lose customers.',
      whyNot: { 1: 'Competitor price is one input; the book\'s upper limit is the highest price that keeps customers.', 2: 'Discounts are inputs to price.', 3: 'That describes a product line\'s range.' } },
    { id: 'MS1-06', lesson: 'ms1-2', level: 'Apply', stem: 'A software vendor starts selling through a cloud marketplace as well as its own sales team. Which P changed?',
      options: ['Product, because the software is packaged differently', 'Promotion, because the listing is a form of advertising', 'Place, because the route to the buyer changed', 'Price, because marketplace fees change the margin'], answer: 2,
      why: 'Place covers how the offering reaches the buyers most likely to purchase.',
      whyNot: { 0: 'The software itself is unchanged.', 1: 'The listing may help awareness, but the change is the channel.', 3: 'Fees affect margin; the decision is about the route to market.' } },
    { id: 'MS1-07', lesson: 'ms1-3', level: 'Remember', stem: 'How does OpenStax separate goals from objectives in a strategic plan?',
      options: ['Goals are set by marketing and objectives by finance', 'Goals are numeric targets and objectives are qualitative', 'Goals cover one quarter and objectives cover a full year, with the same methods', 'Goals are broad and long-term; objectives are specific and short-term'], answer: 3,
      why: 'Goals run about three to five years without methods; objectives are specific and short-term.',
      whyNot: { 0: 'The book does not split them by department.', 1: 'Objectives are the specific, measurable ones.', 2: 'The time frames are reversed and too short.' } },
    { id: 'MS1-08', lesson: 'ms1-3', level: 'Apply', stem: 'A well-funded rival announces a cheaper product aimed at your core segment. Where does it go in a SWOT?',
      options: ['Weakness, because your price is now higher than theirs', 'Threat, because it is an external factor that can hurt the business', 'Opportunity, because it proves there is real demand in the segment you serve', 'Strength, because your incumbent position is now tested'], answer: 1,
      why: 'New competitors are external factors that can affect the business negatively: a threat.',
      whyNot: { 0: 'Weaknesses are internal; the rival is external.', 2: 'The entry may confirm demand, but its direct effect is harmful.', 3: 'A rival\'s move is not an internal capability.' } },
    { id: 'MS1-09', lesson: 'ms1-3', level: 'Evaluate', stem: 'A SWOT lists fast demand growth in a region the company has no way to serve. How should it be treated?',
      options: ['As a weak opportunity, since it counts only if the firm can act on it', 'As a strength, because the company has spotted the trend first', 'As a top-ranked opportunity, because the market is growing fast', 'As a threat, because competitors may enter that region before the company can'], answer: 0,
      why: 'OpenStax says an opportunity is positive only if the company can capitalize on it; rank by likelihood and size.',
      whyNot: { 1: 'Noticing a trend is not an internal capability.', 2: 'Growth alone does not make it reachable.', 3: 'The listing is about demand; no rival has moved.' } },
    { id: 'MS1-10', lesson: 'ms1-4', level: 'Remember', stem: 'In the BCG matrix, what is a cash cow?',
      options: ['Low share in a fast-growing market', 'High share in a fast-growing market', 'High share in a slow-growing market', 'Low share in a slow-growing market'], answer: 2,
      why: 'Cash cows hold high share in low-growth markets and fund other initiatives.',
      whyNot: { 0: 'That is a question mark.', 1: 'That is a star.', 3: 'That is a dog.' } },
    { id: 'MS1-11', lesson: 'ms1-4', level: 'Apply', stem: 'A US payroll software firm launches its existing product, unchanged, in Canada. Which growth strategy is this?',
      options: ['Market penetration of the existing US customer base', 'Market development', 'Product development for a new set of buyers', 'Concentric diversification into a related line'], answer: 1,
      why: 'An existing product taken to a new geographic market is market development.',
      whyNot: { 0: 'Penetration grows share in existing markets.', 2: 'The product is unchanged.', 3: 'Diversification needs new products in new markets.' } },
    { id: 'MS1-12', lesson: 'ms1-4', level: 'Analyze', stem: 'A toothbrush maker starts selling home water filters to the same households. Which type of diversification is it?',
      options: ['Conglomerate, because the products are unrelated businesses', 'Market development, because the buyers are new', 'Concentric, because it adds similar versions of current products', 'Horizontal, because new products go to existing customers'], answer: 3,
      why: 'Horizontal diversification offers new, possibly unrelated products to existing customers.',
      whyNot: { 0: 'Conglomerate means largely unrelated businesses.', 1: 'The customers are existing ones.', 2: 'Water filters are not a similar version of toothbrushes.' } },
    { id: 'MS1-13', lesson: 'ms1-5', level: 'Remember', stem: 'Which element of the OpenStax marketing plan is a projected profit and loss statement?',
      options: ['The budget', 'The executive summary', 'The action programs', 'The current marketing situation'], answer: 0,
      why: 'The budget projects units, average net price and costs as a profit and loss statement.',
      whyNot: { 1: 'The summary is a one-to-two-page overview.', 2: 'Action programs list tasks, owners, dates and cost.', 3: 'That reviews the market, products and competitors.' } },
    { id: 'MS1-14', lesson: 'ms1-5', level: 'Understand', stem: 'What role does the executive summary play in the marketing plan?',
      options: ['It lists the tasks, owners and dates for each program', 'It sets the metrics used to track the action programs', 'It gives a short overview of the whole plan, like a pitch', 'It records the semi-fictional profiles of ideal buyers'], answer: 2,
      why: 'OpenStax describes a one-to-two-page overview written like an elevator pitch.',
      whyNot: { 0: 'That is the action programs.', 1: 'That is the controls.', 3: 'Those are buyer personas.' } },
    { id: 'MS1-15', lesson: 'ms1-5', level: 'Apply', stem: 'Mid-year, webinar sign-ups fall well below the range the plan set. What does the controls section call for?',
      options: ['Cut the program and move its budget to paid search at once', 'Find the root cause and adjust the program', 'Restate the objective so the result falls inside the range', 'Wait for the annual plan before making any change'], answer: 1,
      why: 'Controls track results; outside the range, investigate the root cause and adjust.',
      whyNot: { 0: 'Cutting before finding the cause skips the diagnosis.', 2: 'Moving the target hides the miss.', 3: 'Controls exist to act during the plan period.' } }
  ],
  cards: [
    { id: 'MS1C-01', front: 'The marketing concept', back: 'A firm meets its goals by satisfying customer needs and wants; research the needs before building the product.' },
    { id: 'MS1C-02', front: 'Five orientations (OpenStax)', back: 'Production, product, selling, marketing, societal marketing.' },
    { id: 'MS1C-03', front: 'Marketing myopia', back: 'Defining the business by its product and missing the need it serves (the railroads).' },
    { id: 'MS1C-04', front: 'Customer value (OpenStax)', back: 'Perceived benefits against cost, V = B/P; functional, monetary, social and psychological.' },
    { id: 'MS1C-05', front: 'The four Ps', back: 'Product, price, place, promotion.' },
    { id: 'MS1C-06', front: 'Goals vs objectives', back: 'Goals: broad, about three to five years. Objectives: specific, a year or less, SMART.' },
    { id: 'MS1C-07', front: 'SWOT', back: 'Strengths and weaknesses are internal; opportunities and threats are external.' },
    { id: 'MS1C-08', front: 'BCG matrix axes and cells', back: 'Relative market share by market growth: stars, cash cows, question marks, dogs.' },
    { id: 'MS1C-09', front: 'Four growth strategies', back: 'Market penetration, market development, product development, diversification.' },
    { id: 'MS1C-10', front: 'Marketing plan budget', back: 'A projected profit and loss: forecast units, average net price, costs.' }
  ]
};
