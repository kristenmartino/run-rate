// Links into the other study apps. Link, never copy (Decision 22 and the topic homes in claude/study-apps-index.md).
// Each address was checked in that app's repo (Measured, Nov 27, 2026): Throughput lesson ids in its published-ids.json
// (main bb7e826); Dry Run card and item ids in decks/*.py and stats/stats.json (582f9a5) with routes #dk-<id> and #sx-<id>.
// build.js refuses a lesson link whose key is not here.
'use strict';
const TP = 'https://claude.ai/artifact/GrsGQNfo6gq52VaAbfGViN', DR = 'https://claude.ai/artifact/1kZMmGtxwBPidFEo3Uwfea', GC = 'https://claude.ai/artifact/FA9wJXoytrZgYyirLzyhtC';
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
  'gc-pricing': ['Going Concern: Pricing deck (approaches, value metrics, tiers, price tests)', GC + '#deck-pricing']
};
