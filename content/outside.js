// Links into the other study apps. Link, never copy (Decision 22 and the topic homes in claude/study-apps-index.md).
// Each address was checked in that app's repo (Measured, Nov 27, 2026): Throughput lesson ids in its published-ids.json
// (main bb7e826); Dry Run card and item ids in decks/*.py and stats/stats.json (582f9a5) with routes #dk-<id> and #sx-<id>.
// build.js refuses a lesson link whose key is not here.
'use strict';
const BR = 'https://claude.ai/artifact/QbeJDU4G7k8QAM4pEM5DJw', TP = 'https://claude.ai/artifact/GrsGQNfo6gq52VaAbfGViN', DR = 'https://claude.ai/artifact/1kZMmGtxwBPidFEo3Uwfea', GC = 'https://claude.ai/artifact/FA9wJXoytrZgYyirLzyhtC';
module.exports = {
  'tp-coo1-1': ['Throughput: The operating rhythm (coo1-1)', TP + '#lesson-coo1-1'],
  'tp-coo1-5': ['Throughput: The operations update for the CEO and board (coo1-5)', TP + '#lesson-coo1-5'],
  'tp-coo3-1': ['Throughput: The monthly S&OP cycle and what the executive meeting decides (coo3-1)', TP + '#lesson-coo3-1'],
  'dr-fn-01': ['Dry Run: Sales velocity (FN-01)', DR + '#dk-fn-01'],
  'dr-fn-03': ['Dry Run: Win rate (FN-03)', DR + '#dk-fn-03'],
  'dr-sav-02': ['Dry Run: Pipeline coverage ratio (SAV-02)', DR + '#dk-sav-02'],
  'dr-sav-04': ['Dry Run: Forecast accuracy and MAPE (SAV-04)', DR + '#dk-sav-04'],
  'dr-sav-11': ['Dry Run: Customer quarterly business review (SAV-11)', DR + '#dk-sav-11'],
  'dr-sm-04': ['Dry Run: Net and gross retention, worked example (SM-04)', DR + '#sx-sm-04'],
  'dr-sm-13': ['Dry Run: Net revenue retention, defined (SM-13)', DR + '#sx-sm-13'],
  // Phase 2a (checked Nov 28, 2026): Dry Run card ids in decks/decks.json (582f9a5) and its #dk-(sav|fn)-NN route in
  // app/index.html; Going Concern deck keys in its published-ids.json (618f26f) and its #deck-<key> route in src/app.js.
  'dr-sav-01': ['Dry Run: What makes pipeline qualified? (SAV-01)', DR + '#dk-sav-01'],
  'dr-sav-07': ['Dry Run: What is strategic account management? (SAV-07)', DR + '#dk-sav-07'],
  'dr-sav-08': ['Dry Run: What goes in a strategic account plan? (SAV-08)', DR + '#dk-sav-08'],
  'dr-sav-20': ['Dry Run: Key account or strategic account? (SAV-20)', DR + '#dk-sav-20'],
  'gc-gtm': ['Going Concern: Go-to-market deck (motions and channels)', GC + '#deck-gtm'],
  'gc-negotiate': ['Going Concern: Negotiation deck (sales negotiation)', GC + '#deck-negotiate'],
  'gc-revrec': ['Going Concern: Revenue recognition deck (including capitalized sales commissions)', GC + '#deck-revrec'],
  // Phase 2b (checked Nov 28, 2026): Dry Run card ids in decks/decks.json (dbe6654) with its #dk-(at|fn)-NN route and its
  // story prompts B-123..128 in story/room.py with the #st-b-NNN route (app/index.html line 638); Going Concern deck keys
  // o2c and pricing in its published-ids.json (a8707ae). Its contract deck covers contractor work (rate math, classification,
  // payroll taxes; tools/decks.py), not sales contracts, so the deal desk deck does not link it.
  'dr-at-01': ['Dry Run: GA4\'s attribution models (AT-01)', DR + '#dk-at-01'],
  'dr-at-05': ['Dry Run: The retired rule-based models (AT-05)', DR + '#dk-at-05'],
  'dr-at-06': ['Dry Run: How data-driven credit is assigned (AT-06)', DR + '#dk-at-06'],
  'dr-fn-05': ['Dry Run: Average sales cycle length (FN-05)', DR + '#dk-fn-05'],
  'dr-b-125': ['Dry Run: Story prompt B-125, a revenue metric you owned', DR + '#st-b-125'],
  'dr-b-127': ['Dry Run: Story prompt B-127, two systems that did not agree', DR + '#st-b-127'],
  'dr-b-128': ['Dry Run: Story prompt B-128, changing a commercial leader\'s mind', DR + '#st-b-128'],
  'dr-b-124': ['Dry Run: Story prompt B-124, recommending what sales or finance did not want to hear', DR + '#st-b-124'],
  'gc-o2c': ['Going Concern: Order-to-cash deck (quote and contract, billing, receivables, collections, renewals)', GC + '#deck-o2c'],
  'gc-pricing': ['Going Concern: Pricing deck (approaches, value metrics, tiers, price tests)', GC + '#deck-pricing'],
  // Phase 3b (marketing lane): deck keys Measured in going-concern tools/decks.py (a8707ae, Nov 28).
  'gc-strategy': ['Going Concern: Strategy deck (five forces, generic strategies, moats, network effects, build or buy)', GC + '#deck-strategy'],
  'gc-discovery': ['Going Concern: Customer discovery deck (problem interviews, validation, MVP scope)', GC + '#deck-discovery'],
  'gc-gtm': ['Going Concern: Go-to-market deck (segments and ICP, positioning, channels, launch sequencing)', GC + '#deck-gtm'],
  'gc-inbound': ['Going Concern: Inbound deck (methodology, personas and journeys, conversion paths, nurturing)', GC + '#deck-inbound'],
  'gc-content': ['Going Concern: Content marketing deck (strategy, topic clusters, distribution, quality)', GC + '#deck-content'],
  'gc-seo': ['Going Concern: SEO deck (how search works, keywords and intent, on-page and technical SEO)', GC + '#deck-seo'],
  'gc-social': ['Going Concern: Social media deck (strategy, calendar, community, measurement, disclosures)', GC + '#deck-social'],
  // Phase 3a (checked Nov 28, 2026): Dry Run card ids in decks/decks.json and items in stats/stats.json (dbe6654), routes
  // #dk-(lc|sav|en)-NN and #sx-sm-NN in app/index.html.
  'dr-lc-03': ['Dry Run: The six MRR movement types (LC-03)', DR + '#dk-lc-03'],
  'dr-lc-04': ['Dry Run: Cancellations, contraction or churn? (LC-04)', DR + '#dk-lc-04'],
  'dr-lc-05': ['Dry Run: Net MRR retention (LC-05)', DR + '#dk-lc-05'],
  'dr-lc-06': ['Dry Run: Gross MRR retention (LC-06)', DR + '#dk-lc-06'],
  'dr-lc-07': ['Dry Run: Customer churn rate and retention rate (LC-07)', DR + '#dk-lc-07'],
  'dr-lc-08': ['Dry Run: Net MRR churn and net negative churn (LC-08)', DR + '#dk-lc-08'],
  'dr-sav-10': ['Dry Run: The executive sponsor (SAV-10)', DR + '#dk-sav-10'],
  'dr-en-01': ['Dry Run: Activation rate (EN-01)', DR + '#dk-en-01'],
  'dr-sm-05': ['Dry Run: Logo churn against revenue churn (SM-05)', DR + '#sx-sm-05'],
  // Phase 4a (unit economics; formulas stay in Dry Run, decision 4A): ids Measured in dry-run-app decks/pa_cards.py
  // (FN-06..08) and stats/gc/saas.json (SM-08, SM-10..12), Nov 29.
  'dr-fn-06': ['Dry Run: Fully loaded CAC (FN-06)', DR + '#dk-fn-06'],
  'dr-fn-07': ['Dry Run: LTV and the LTV:CAC ratio (FN-07)', DR + '#dk-fn-07'],
  'dr-fn-08': ['Dry Run: CAC payback (FN-08)', DR + '#dk-fn-08'],
  'dr-sm-08': ['Dry Run: CAC payback in the SaaS deck (SM-08)', DR + '#sx-sm-08'],
  'dr-sm-10': ['Dry Run: The Rule of 40 (SM-10)', DR + '#sx-sm-10'],
  'dr-sm-11': ['Dry Run: Burn multiple (SM-11)', DR + '#sx-sm-11'],
  'dr-sm-12': ['Dry Run: Magic number (SM-12)', DR + '#sx-sm-12'],
  'gc-ma': ['Going Concern: Management accounting deck (budgeting and variances)', GC + '#deck-ma'],
  'dr-sm-14': ['Dry Run: Monthly churn compounded over a year (SM-14)', DR + '#sx-sm-14'],
  // Shared board module (Dec 1, 2026): ids Measured in blast-radius content/board.js and published-ids.json (4c71d3e),
  // route #lesson-<id> in its index.src.html.
  'br-bd-1': ['Blast Radius: Oversight and management: what the board needs from you (bd-1)', BR + '#lesson-bd-1'],
  'br-bd-3': ['Blast Radius: The quarterly board update (bd-3)', BR + '#lesson-bd-3'],
  'br-bd-6': ['Blast Radius: Hard board questions (bd-6)', BR + '#lesson-bd-6']
};
