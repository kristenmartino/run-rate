// Global, ethical and sustainable marketing (ge1), Marketing lane. Phase 3b, AMA PCM Marketing Management domain.
// Main source OpenStax, Principles of Marketing (2023), chapters 7, 8 and 19, with 1.7 and 2.5 for ethics. The AMA
// Statement of Ethics is read on ama.org: the OpenStax sections opened (1.7, 2.5, 8.6, 13.5, 19.2, 19.4) do not list
// its norms and values. Every lesson paragraph ends with its tier. No computed numbers.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp';
const OS = 'https://openstax.org/books/principles-marketing/pages/';
module.exports = {
  deck: { id: 'ge1', lane: 'marketing', title: 'Global, ethical and sustainable marketing', prefix: 'ge1', qPrefix: 'GE1', cPrefix: 'GE1C' },
  sources: {
    ge1a: ['OpenStax, Principles of Marketing (2023), 7.2 Assessment of Global Markets for Opportunities', OS + '7-2-assessment-of-global-markets-for-opportunities', 'Read'],
    ge1b: ['OpenStax, Principles of Marketing (2023), 7.3 Entering the Global Arena', OS + '7-3-entering-the-global-arena', 'Read'],
    ge1c: ['OpenStax, Principles of Marketing (2023), 7.4 Marketing in a Global Environment', OS + '7-4-marketing-in-a-global-environment', 'Read'],
    ge1d: ['OpenStax, Principles of Marketing (2023), 1.7 Ethical Marketing', OS + '1-7-ethical-marketing', 'Read'],
    ge1e: ['American Marketing Association, AMA Statement of Ethics (read Nov 29, 2026)', 'https://ama.org/ama-statement-of-ethics', 'Read'],
    ge1f: ['OpenStax, Principles of Marketing (2023), 8.2 Diversity and Inclusion Marketing', OS + '8-2-diversity-and-inclusion-marketing', 'Read'],
    ge1g: ['OpenStax, Principles of Marketing (2023), 8.6 Ethical Issues in Diversity Marketing', OS + '8-6-ethical-issues-in-diversity-marketing', 'Read'],
    ge1h: ['OpenStax, Principles of Marketing (2023), 19.2 Traditional Marketing versus Sustainable Marketing', OS + '19-2-traditional-marketing-versus-sustainable-marketing', 'Read'],
    ge1i: ['OpenStax, Principles of Marketing (2023), 19.4 Sustainable Marketing Principles', OS + '19-4-sustainable-marketing-principles', 'Read'],
    ge1j: ['OpenStax, Principles of Marketing (2023), 2.5 Ethical Issues in Developing a Marketing Strategy', OS + '2-5-ethical-issues-in-developing-a-marketing-strategy', 'Read']
  },
  lessons: [
    { id: 'ge1-1', title: 'Entering global markets: entry modes and standardize or adapt', status: D, levels: [DIR, VP], sources: ['ge1b', 'ge1c'], links: [], body: [
      'OpenStax lists six entry methods: exporting, franchising, licensing, joint venture, strategic alliance and direct foreign investment. Exporting needs the least investment and risk; direct investment, such as building a factory abroad, is the most involved and the riskiest. (Read, OpenStax 7.3)',
      'Franchising lets a franchisee run the whole business on the franchisor\'s brand and system for a fee. Licensing is narrower: another firm may use the name, brand or trademark on its own goods, with low financial risk but loss of brand control. A joint venture creates a new enterprise whose risks the partners share; a strategic alliance pools resources across countries without creating a new enterprise. (Read, OpenStax 7.3)',
      'A standardized global strategy uses the same approach everywhere and spreads marketing cost across regions; an adapted strategy varies it by market at a higher cost in each. For the product, OpenStax names straight product extension (the same product abroad), product adaptation (modified for local culture) and product invention (a new product built for the foreign market). Most promotion needs some local adaptation even when the core message stays. (Read, OpenStax 7.4)',
      'Software firms often enter a region through resellers or a marketplace first, then open a local entity once revenue justifies it: low-commitment modes before direct investment. Localization of language, data residency and payment terms is product adaptation. (Inferred)'
    ] },
    { id: 'ge1-2', title: 'The global marketing environment', status: D, levels: [DIR, VP], sources: ['ge1a'], links: [], body: [
      'OpenStax assesses a foreign market on four fronts. Economic: infrastructure, income, purchasing power, inflation and exchange rates. Political-legal: stability, trade rules, ownership limits and corruption. Sociocultural: values, customs, language and lifestyle. Technological: what buyers can access and what the firm can produce locally. (Read, OpenStax 7.2)',
      'Trade barriers include tariffs (taxes on imports), quotas (limits on units imported or exported) and embargoes (bans on trade with a country). Trade blocs such as the USMCA and the EU remove barriers among members. (Read, OpenStax 7.2)',
      'The book draws a useful line: economic and political factors largely decide whether a firm can enter a market, and sociocultural factors largely decide whether its products will succeed there. It also stresses internal readiness before external conditions. (Read, OpenStax 7.2)'
    ] },
    { id: 'ge1-3', title: 'Marketing ethics and the AMA Statement of Ethics', status: D, levels: [DIR, VP], sources: ['ge1d', 'ge1e'], links: [], body: [
      'OpenStax treats ethical marketing as a philosophy: weigh how society benefits from the offering and bring fairness, honesty and responsibility to all marketing. Its dos are transparency, respect for data privacy and a prompt response to consumer concerns; its don\'ts are exaggeration (puffery), false or unverified claims and false comparisons with competitors. (Read, OpenStax 1.7)',
      'The current AMA Statement of Ethics sets three ethical norms: do no harm, foster and maintain integrity, and embrace ethical values. (Read, AMA Statement of Ethics, Nov 2026)',
      'It names five ethical values: honesty, responsibility, equity, transparency and citizenship. Equity covers inclusive practice, protecting vulnerable groups and avoiding demeaning stereotypes; citizenship covers economic, legal, philanthropic and societal duties. Older study guides list six values (with fairness and respect), so check which version an exam uses. (Read, AMA Statement of Ethics, Nov 2026; Inferred for the version caution)',
      'For a revenue team, the most common ethical failures sit in claims: unverified ROI figures in a deck, a competitor comparison that cannot be supported, or data used beyond what the buyer agreed to. (Inferred)'
    ] },
    { id: 'ge1-4', title: 'Diversity and inclusion in marketing', status: D, levels: [DIR, VP], sources: ['ge1f', 'ge1g'], links: [], body: [
      'OpenStax defines diversity marketing as a strategy that finds diverse subsegments in a market and makes deliberate efforts to reach audiences mainstream advertising often overlooks. It splits the field into multicultural marketing (racial, ethnic and cultural identity) and sociodemographic marketing (traits such as gender, age, income or disability). The two terms are often used interchangeably, and the book treats them as different. (Read, OpenStax 8.2)',
      'Good practice in the book: a customer-centric focus, research that treats diversity as a core factor, segments built on shared traits with tailored products, messages and channels, and authentic messaging. It reports that diversity efforts can raise satisfaction and loyalty, and that oversimplified segments can hurt sales and reputation. (Read, OpenStax 8.2)',
      'Three ethical risks: tokenism (including someone from an underrepresented group mainly to deflect criticism), stereotyping and unconscious bias (assuming a group shares the same traits), and insensitive language or translation. The fixes are deep segment research, review of campaigns for bias before launch, and checking terms with the audience. (Read, OpenStax 8.6)'
    ] },
    { id: 'ge1-5', title: 'Sustainable marketing', status: D, levels: [DIR, VP], sources: ['ge1h', 'ge1i', 'ge1j'], links: [], body: [
      'OpenStax contrasts traditional marketing, a customer approach built on the four Ps for a target audience, with sustainable marketing, a stakeholder approach that considers customers, shareholders, employees, vendors, interest groups, media and the public. Traditional strategy holds that shareholder return is the main duty; sustainable strategy adds corporate social responsibility (CSR) to improve the world and avoid harm. ESG holds companies to account with metrics. (Read, OpenStax 19.2)',
      'The book\'s five sustainable marketing principles: consumer-oriented marketing (built on the customer\'s need), customer-value marketing (more value than competitors), innovative marketing (new media to win attention), mission marketing (the company\'s purpose at the center of its marketing) and societal marketing (social responsibility while meeting customer needs). (Read, OpenStax 19.4)',
      'OpenStax ties ethics to growth through loyalty, credibility and brand, and names the three Ps of sustainability: people, planet and profits. It also warns that companies must show their social impact with authenticity and transparency; claims alone do not count. (Read, OpenStax 2.5)'
    ] }
  ],
  questions: [
    { id: 'GE1-01', lesson: 'ge1-1', level: 'Remember', stem: 'Which entry method does OpenStax call the most involved and the riskiest?',
      options: ['Exporting through an agent', 'Direct foreign investment', 'Licensing a trademark', 'A strategic alliance with a local firm'], answer: 1,
      why: 'Setting up operations inside a foreign country carries the most investment and risk.',
      whyNot: { 0: 'Exporting needs the least investment and risk.', 2: 'Licensing carries low financial risk.', 3: 'An alliance shares resources without a new enterprise.' } },
    { id: 'GE1-02', lesson: 'ge1-1', level: 'Understand', stem: 'How does licensing differ from franchising in the OpenStax description?',
      options: ['Licensing always needs a jointly owned new company in the target country', 'Licensing has higher financial risk than direct investment, since fees are fixed', 'Licensing is limited to exporting finished goods', 'Licensing covers one aspect, such as a trademark; franchising covers all operations'], answer: 3,
      why: 'A license grants use of a name, brand or trademark; a franchise covers all operations.',
      whyNot: { 0: 'A new jointly owned enterprise is a joint venture.', 1: 'Licensing carries lower financial risk.', 2: 'Exporting is a separate method.' } },
    { id: 'GE1-03', lesson: 'ge1-1', level: 'Apply', stem: 'A firm sells a model built only for one country, where most homes lack power. Which product strategy is this?',
      options: ['Product invention', 'Straight product extension of the home model', 'Product adaptation of an existing model', 'Standardized global marketing in every region'], answer: 0,
      why: 'A new product created for a foreign market is product invention.',
      whyNot: { 1: 'Extension sells the same product abroad.', 2: 'Adaptation modifies an existing product.', 3: 'Standardization uses one approach everywhere.' } },
    { id: 'GE1-04', lesson: 'ge1-1', level: 'Evaluate', stem: 'A software firm wants to test a new region with little capital at risk. Which first step fits the OpenStax ladder?',
      options: ['Buy a local competitor and run it as a subsidiary', 'Form a joint venture with a new shared local entity', 'Export: sell into the region from home, often via resellers', 'Build a local data center and office before signing any customers'], answer: 2,
      why: 'Exporting needs the least investment and risk and lets managers learn the market.',
      whyNot: { 0: 'An acquisition is direct investment, the riskiest mode.', 1: 'A joint venture creates a new enterprise and shares heavier commitment.', 3: 'Local facilities are direct investment before any proof of demand.' } },
    { id: 'GE1-05', lesson: 'ge1-2', level: 'Remember', stem: 'Which trade barrier limits the number of units that can be imported?',
      options: ['A tariff', 'An embargo', 'A quota', 'A trade bloc'], answer: 2,
      why: 'A quota caps the units imported or exported.',
      whyNot: { 0: 'A tariff is a tax on imports.', 1: 'An embargo bans trade with a country.', 3: 'A trade bloc removes barriers among members.' } },
    { id: 'GE1-06', lesson: 'ge1-2', level: 'Understand', stem: 'According to OpenStax, which factors largely decide whether a product will succeed in a foreign market?',
      options: ['Sociocultural factors', 'Economic factors such as exchange rates and income levels', 'Political factors such as stability and trade rules', 'Membership of a trade bloc'], answer: 0,
      why: 'The book says sociocultural factors largely decide product success; economic and political ones decide entry.',
      whyNot: { 1: 'Economic factors mostly decide whether a firm can enter.', 2: 'Political factors mostly decide whether a firm can enter.', 3: 'Bloc membership lowers barriers to entry.' } },
    { id: 'GE1-07', lesson: 'ge1-2', level: 'Apply', stem: 'A country has stable politics and low tariffs, but local buyers distrust foreign brands. What does the analysis flag?',
      options: ['An economic barrier to entry', 'A political-legal barrier to entry', 'A technological gap in local production', 'A sociocultural risk to product success'], answer: 3,
      why: 'Attitudes and values are sociocultural, and they bear on whether the product will sell.',
      whyNot: { 0: 'Nothing here concerns income, infrastructure or currency.', 1: 'Politics and trade rules are favorable.', 2: 'Nothing here concerns technology access or production.' } },
    { id: 'GE1-08', lesson: 'ge1-3', level: 'Remember', stem: 'Which three ethical norms does the current AMA Statement of Ethics set?',
      options: ['Honesty, fairness and respect for every stakeholder', 'Do no harm, foster and maintain integrity, embrace ethical values', 'Transparency, privacy and prompt response to complaints', 'People, planet and profits, the three Ps of the statement'], answer: 1,
      why: 'Those are the statement\'s three norms; the values sit underneath them.',
      whyNot: { 0: 'These are values from an older version of the statement.', 2: 'These are OpenStax\'s ethical dos.', 3: 'People, planet and profits are the three Ps of sustainability in OpenStax.' } },
    { id: 'GE1-09', lesson: 'ge1-3', level: 'Understand', stem: 'Under the AMA statement, avoiding demeaning stereotypes and protecting vulnerable groups fall under which value?',
      options: ['Transparency', 'Citizenship', 'Honesty', 'Equity'], answer: 3,
      why: 'Equity covers inclusive practice, protecting vulnerable groups and avoiding demeaning stereotypes.',
      whyNot: { 0: 'Transparency covers open communication and disclosure.', 1: 'Citizenship covers economic, legal, philanthropic and societal duties.', 2: 'Honesty covers truthfulness and keeping commitments.' } },
    { id: 'GE1-10', lesson: 'ge1-3', level: 'Apply', stem: 'A sales deck claims a customer saved a large sum, but nobody can trace the figure. What does OpenStax call this?',
      options: ['A false or unverified claim to remove', 'Acceptable puffery, since the source is a customer', 'A false comparison under the Lanham Act', 'A data privacy breach under the AMA statement'], answer: 0,
      why: 'Claims must be true and supportable; an untraceable figure is an unverified claim.',
      whyNot: { 1: 'Exaggeration is on the book\'s list of don\'ts.', 2: 'A false comparison involves a competitor\'s product.', 3: 'No personal data is involved.' } },
    { id: 'GE1-11', lesson: 'ge1-4', level: 'Remember', stem: 'What does OpenStax call targeting by traits such as age, gender, income or disability?',
      options: ['Multicultural marketing', 'Societal marketing for social causes', 'Sociodemographic marketing', 'Mission marketing'], answer: 2,
      why: 'Sociodemographic marketing targets shared social and demographic traits.',
      whyNot: { 0: 'Multicultural marketing targets racial, ethnic and cultural identity.', 1: 'Societal marketing is a sustainable marketing principle.', 3: 'Mission marketing centers the company\'s purpose.' } },
    { id: 'GE1-12', lesson: 'ge1-4', level: 'Understand', stem: 'How does OpenStax define tokenism in advertising?',
      options: ['Paying influencers with tokens or vouchers', 'Including someone from an underrepresented group mainly to deflect criticism', 'Translating an ad into a second language for a single market without checking terms', 'Giving every segment the same message and channel mix'], answer: 1,
      why: 'Tokenism gives the appearance of representation without real commitment.',
      whyNot: { 0: 'That is a payment method; the book uses tokenism for representation.', 2: 'Translation risk is a separate issue.', 3: 'That is undifferentiated messaging.' } },
    { id: 'GE1-13', lesson: 'ge1-4', level: 'Analyze', stem: 'A campaign for the Asia Pacific region uses red throughout on the belief that all buyers there react to it alike. What went wrong?',
      options: ['Stereotyping: it assumes one region shares the same cultural meanings', 'Tokenism: it shows one group mainly to deflect criticism', 'Puffery: it overstates what the product can deliver', 'Insensitive translation: the brand name reads badly in local languages'], answer: 0,
      why: 'The book uses this example of stereotyping: the region holds many cultures with different meanings of color.',
      whyNot: { 1: 'No group is shown to deflect criticism.', 2: 'No product claim is involved.', 3: 'The issue is what a color means.' } },
    { id: 'GE1-14', lesson: 'ge1-5', level: 'Remember', stem: 'Which approach does OpenStax say sustainable marketing takes?',
      options: ['A customer approach built on the four Ps', 'A production approach built on low unit cost', 'A selling approach built on persuasion', 'A stakeholder approach'], answer: 3,
      why: 'Sustainable marketing considers customers, shareholders, employees, vendors, interest groups, media and the public.',
      whyNot: { 0: 'That is how the book describes traditional marketing.', 1: 'That is the production concept.', 2: 'That is the selling concept.' } },
    { id: 'GE1-15', lesson: 'ge1-5', level: 'Apply', stem: 'A nonprofit builds all its marketing around its founding purpose and founder\'s story. Which principle is this?',
      options: ['Customer-value marketing', 'Innovative marketing', 'Mission marketing', 'Consumer-oriented marketing'], answer: 2,
      why: 'Mission marketing puts the organization\'s core purpose at the center of its marketing.',
      whyNot: { 0: 'Customer-value marketing aims to give more value than competitors.', 1: 'Innovative marketing uses new media to win attention.', 3: 'Consumer-oriented marketing starts from the customer\'s need.' } },
    { id: 'GE1-16', lesson: 'ge1-5', level: 'Evaluate', stem: 'A company publishes a sustainability pledge with no metrics or reporting behind it. How would OpenStax judge it?',
      options: ['Sufficient, because a public pledge builds credibility by itself', 'Weak: impact must be shown with authenticity and transparency', 'Strong, because ESG asks only for a statement of intent', 'Irrelevant, because shareholder return is the main duty'], answer: 1,
      why: 'The book says companies must demonstrate social impact; ESG develops metrics to measure it.',
      whyNot: { 0: 'The book warns that claims alone do not count.', 2: 'ESG holds companies accountable with metrics.', 3: 'That is the traditional view the chapter contrasts.' } }
  ],
  cards: [
    { id: 'GE1C-01', front: 'Global entry methods (OpenStax)', back: 'Exporting (least involved), franchising, licensing, joint venture, strategic alliance, direct foreign investment (most involved).' },
    { id: 'GE1C-02', front: 'Licensing vs franchising', back: 'Licensing: use of a name or trademark on one\'s own goods. Franchising: the whole business on the franchisor\'s system.' },
    { id: 'GE1C-03', front: 'Global product strategies', back: 'Straight product extension, product adaptation, product invention.' },
    { id: 'GE1C-04', front: 'Tariff, quota, embargo', back: 'Tax on imports; cap on units; ban on trade with a country.' },
    { id: 'GE1C-05', front: 'Entry vs success abroad', back: 'Economic and political factors decide entry; sociocultural factors decide product success.' },
    { id: 'GE1C-06', front: 'AMA ethical norms', back: 'Do no harm; foster and maintain integrity; embrace ethical values.' },
    { id: 'GE1C-07', front: 'AMA ethical values (current statement)', back: 'Honesty, responsibility, equity, transparency, citizenship.' },
    { id: 'GE1C-08', front: 'Multicultural vs sociodemographic marketing', back: 'Identity (race, ethnicity, culture) vs shared traits (age, gender, income, disability).' },
    { id: 'GE1C-09', front: 'Tokenism', back: 'Including someone from an underrepresented group mainly to deflect criticism.' },
    { id: 'GE1C-10', front: 'Five sustainable marketing principles', back: 'Consumer-oriented, customer-value, innovative, mission, societal.' }
  ]
};
