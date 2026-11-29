// Lanes, levels and planned topics. Ids are link ids: once published they never change (published-ids.json).
// Lane names use full titles (naming rule, claude/c-suite-series-plan.md); acronyms appear only in brackets.
// Lane order is the build order in claude/revenue-cro-app-plan.md (Read, Nov 25): sales leadership and RevOps first,
// then customer success, marketing and the Chief Revenue Officer.
'use strict';
module.exports = {
  // Level tags, the same three as Blast Radius and Throughput. Items in leveled lanes carry one or more.
  levels: [
    { id: 'director', name: 'Director', scope: 'Runs the team, the pipeline or the program' },
    { id: 'vp', name: 'VP', scope: 'Owns the number, the budget and the org' },
    { id: 'c-level', name: 'C-level', scope: 'Owns the revenue plan and the board update' }
  ],
  lanes: [
    { id: 'sales', name: 'Sales leadership (including Chief Sales Officer)', short: 'Sales leadership', active: true, leveled: true, color: '--s-sky',
      blurb: 'Pipeline stages, qualification, sales methodology, coverage and segmentation, forecasting, territory and quota, capacity, compensation, deal reviews.' },
    { id: 'revops', name: 'Revenue operations (RevOps)', short: 'RevOps', active: true, leveled: true, color: '--s-mint',
      blurb: 'Funnel and lifecycle stages, CRM data model and hygiene, routing, attribution, the revenue tech stack, annual planning, deal desk.' },
    { id: 'customer-success', name: 'Customer success (including Chief Customer Officer)', short: 'Customer success', active: true, leveled: true, color: '--s-orange',
      blurb: 'Onboarding and time to value, health scores, renewals and expansion, churn, QBRs, coverage models.' },
    { id: 'marketing', name: 'Marketing (including Chief Marketing Officer)', short: 'Marketing', active: true, leveled: true, color: '--s-pink',
      blurb: 'The eight AMA PCM Marketing Management domains with a timed mock, and the executive marketing chair: brand, budget, board reporting.' },
    { id: 'chief-revenue-officer', name: 'Chief Revenue Officer (CRO)', short: 'Chief Revenue Officer', active: true, leveled: true, color: '--s-lilac',
      blurb: 'Revenue operating cadence, the annual revenue plan, go-to-market motion, aligning sales, marketing and customer success, unit economics, org design.' }
  ],
  // Built sections, by lane. Section ids are link ids (lane-section) and never change once published. Ids are claimed when
  // a phase's outline is approved. Phase 1 (approved Nov 28, decisions 2 and 6): sales-forecasting, sales-forecast-call,
  // chief-revenue-officer-cadence, chief-revenue-officer-forecast-call. Phase 2a (approved Nov 28, Phase 2 decision 2):
  // sales-qualification, -methodology, -strategy, -capacity, -capacity-plan, -comp, -comp-plan, -deal-reviews,
  // -chief-sales-officer. The order on screen follows the topics, not the phase.
  sections: {
    sales: [
      { id: 'qualification', title: 'Stages, exit criteria and qualification', kind: 'Deck', phase: 2, deck: 'qf1' },
      { id: 'methodology', title: 'Sales methodology', kind: 'Deck', phase: 2, deck: 'sm1' },
      { id: 'forecasting', title: 'Sales forecasting', kind: 'Deck', phase: 1, deck: 'fc1' },
      { id: 'forecast-call', title: 'The forecast call', kind: 'Simulation', phase: 1, route: '#run-rtn-1' },
      { id: 'strategy', title: 'Sales strategy', kind: 'Deck', phase: 2, deck: 'ss1' },
      { id: 'capacity', title: 'Territory, quota and capacity', kind: 'Deck', phase: 2, deck: 'tq1' },
      { id: 'capacity-plan', title: 'The capacity plan', kind: 'Simulation', phase: 2, route: '#run-rtn-2' },
      { id: 'comp', title: 'Compensation plans', kind: 'Deck', phase: 2, deck: 'ic1' },
      { id: 'comp-plan', title: 'The comp plan', kind: 'Simulation', phase: 2, route: '#run-rtn-3' },
      { id: 'deal-reviews', title: 'Deal reviews, enablement and hiring', kind: 'Deck', phase: 2, deck: 'dv1' },
      { id: 'chief-sales-officer', title: 'The Chief Sales Officer', kind: 'Deck', phase: 2, deck: 'ld1' }
    ],
    // Phase 2b outline approved Nov 28, 2026 (sections revops-lifecycle .. revops-drills).
    revops: [
      { id: 'lifecycle', title: 'Lifecycle and funnel stages', kind: 'Deck', phase: 2, deck: 'lf1' },
      { id: 'routing', title: 'Lead routing and SLAs', kind: 'Deck', phase: 2, deck: 'lr1' },
      { id: 'crm', title: 'CRM data model and hygiene', kind: 'Deck', phase: 2, deck: 'dm1' },
      { id: 'attribution', title: 'Attribution for the revenue org', kind: 'Deck', phase: 2, deck: 'mt1' },
      { id: 'attribution-puzzle', title: 'The attribution puzzle', kind: 'Simulation', phase: 2, route: '#run-rtn-4' },
      { id: 'stack', title: 'The revenue tech stack', kind: 'Deck', phase: 2, deck: 'ts1' },
      { id: 'planning', title: 'Annual planning and the forecast process', kind: 'Deck', phase: 2, deck: 'ap1' },
      { id: 'deal-desk', title: 'Deal desk and quote-to-cash', kind: 'Deck', phase: 2, deck: 'dd1' },
      { id: 'drills', title: 'Sales ops diagnosis drills', kind: 'Drills', phase: 2, route: '#drills-revops' }
    ],
    // Phase 3a outline approved Nov 28, 2026 (claude/run-rate-phase3-proposal.md).
    'customer-success': [
      { id: 'onboarding', title: 'Onboarding and time to value', kind: 'Deck', phase: 3, deck: 'ob1' },
      { id: 'health', title: 'Health scores', kind: 'Deck', phase: 3, deck: 'hs1' },
      { id: 'renewals', title: 'Renewals and expansion', kind: 'Deck', phase: 3, deck: 'rn1' },
      { id: 'churn', title: 'Churn analysis', kind: 'Deck', phase: 3, deck: 'ch1' },
      { id: 'qbr', title: 'QBRs and executive engagement', kind: 'Deck', phase: 3, deck: 'qb1' },
      { id: 'coverage', title: 'CS coverage models and team design', kind: 'Deck', phase: 3, deck: 'cv1' },
      { id: 'retention-sim', title: 'Retention over eight quarters', kind: 'Simulation', phase: 3, route: '#run-rtn-5' },
      { id: 'chief-customer-officer', title: 'The Chief Customer Officer', kind: 'Deck', phase: 3, deck: 'cc1' }
    ],
    // Phase 3b (same approval): the eight AMA PCM Marketing Management domains with AMA's weights, the timed mock and the
    // Chief Marketing Officer deck. Source: OpenStax Principles of Marketing (Kristen's choice, Nov 28).
    marketing: [
      { id: 'strategy', title: 'Marketing strategy', kind: 'Deck', phase: 3, deck: 'ms1', weight: 10 },
      { id: 'global', title: 'Global, ethical and sustainable marketing', kind: 'Deck', phase: 3, deck: 'ge1', weight: 11 },
      { id: 'insights', title: 'Managing information for marketing insights', kind: 'Deck', phase: 3, deck: 'mi1', weight: 15 },
      { id: 'buyers', title: 'Buyers and markets', kind: 'Deck', phase: 3, deck: 'bm1', weight: 17 },
      { id: 'offering', title: 'The offering: products and services', kind: 'Deck', phase: 3, deck: 'of1', weight: 21 },
      { id: 'pricing', title: 'Pricing decisions', kind: 'Deck', phase: 3, deck: 'pr1', weight: 7 },
      { id: 'delivery', title: 'Delivering the value offering', kind: 'Deck', phase: 3, deck: 'dl1', weight: 8 },
      { id: 'communication', title: 'Communicating the value offering', kind: 'Deck', phase: 3, deck: 'cn1', weight: 11 },
      { id: 'mock', title: 'PCM timed mock (150 questions, 3 h)', kind: 'Mock exam', phase: 3, route: '#mock-marketing' },
      { id: 'chief-marketing-officer', title: 'The Chief Marketing Officer', kind: 'Deck', phase: 3, deck: 'xm1' }
    ],
    'chief-revenue-officer': [
      { id: 'cadence', title: 'Revenue operating cadence', kind: 'Deck', phase: 1, deck: 'rc1' },
      { id: 'forecast-call', title: 'The forecast call', kind: 'Simulation', phase: 1, route: '#run-rtn-1' },
      { id: 'plan', title: 'Building the annual revenue plan', kind: 'Deck', phase: 4, deck: 'ar1' },
      { id: 'gtm', title: 'Choosing a go-to-market motion', kind: 'Deck', phase: 4, deck: 'gm1' },
      { id: 'alignment', title: 'Aligning sales, marketing and customer success', kind: 'Deck', phase: 4, deck: 'al1' },
      { id: 'unit-economics', title: 'Unit economics for the revenue leader', kind: 'Deck', phase: 4, deck: 'ue1' },
      { id: 'org', title: 'Org design and span of control', kind: 'Deck', phase: 4, deck: 'og1' },
      { id: 'cases', title: 'Craft packets', kind: 'Craft packets', phase: 4 },
      { id: 'role-plays', title: 'Role-plays', kind: 'Role-plays', phase: 4 }
    ]
  },
  // Planned topics shown on a lane screen until they are built. Text only: no link ids. From the plan's lane list and
  // phases (Read, claude/revenue-cro-app-plan.md). Built topics move to sections.
  planned: {
    'chief-revenue-officer': []
  },
  exam: {
    marketing: 'AMA PCM Marketing Management: 150 multiple-choice questions in three hours, 70% overall to pass with no minimum per domain; exam only $249 for members, $349 otherwise (AMA certification page, Read Nov 28). AMA\'s eLearning catalog page states 80% (Read Nov 28). Decks follow the eight domain weights; lessons are drawn from OpenStax Principles of Marketing, since AMA does not publish its Body of Knowledge subtopics.'
  }
};
