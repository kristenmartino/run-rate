// The attribution puzzle (RTN-4): engine. Design approved by Kristen Nov 28, 2026 (Phase 2 decisions 5A and 8A).
// Twenty closed-won opportunities (data/attribution.json), each with its touches in time order. Days count back from the
// close date. Every path has a first touch (index 0), a lead touch (the one that created the contact), an opportunity
// touch (the one after which sales opened the opportunity) and a last touch, in that order and all different.
// Shares per path (HubSpot's attribution reports page, read Nov 28, 2026, gives the percentages; how "the rest" is read
// is this sim's rule, Inferred):
//   first   100% to the first touch
//   last    100% to the last touch before close
//   linear  equal shares
//   u       40% first, 40% lead touch, 20% split evenly over every other touch
//   w       30% first, 30% lead touch, 30% opportunity touch, 10% split evenly over every other touch
//   decay   weight 2^(-days ÷ half-life), half-life 7 days, normalized to 100%
// A channel's credit under a model is the sum over paths of amount × the shares of its touches.
// The learner predicts the top channel under each model (10 points each) and picks a model for each of five business
// questions (8 points each): 100 in all. No chance. Checked against math/attribution.py on every build.
(function (root) {
  'use strict';
  const MODELS = ['first', 'last', 'linear', 'u', 'w', 'decay'];
  function validate(d) {
    const e = [], ch = new Set(d.channels.map(c => c.id));
    if (d.models.map(m => m.id).join() !== MODELS.join()) e.push('models are ' + MODELS.join());
    for (const o of d.opps) {
      const n = o.touches.length;
      if (!(n >= 4 && o.lead >= 1 && o.opp > o.lead && o.opp < n - 1)) e.push(o.id + ': first, lead, opportunity and last touches must be four different touches in that order');
      for (let i = 0; i < n; i++) { if (!ch.has(o.touches[i][0])) e.push(o.id + ': unknown channel ' + o.touches[i][0]); if (i && !(o.touches[i][1] < o.touches[i - 1][1])) e.push(o.id + ': days must fall toward the close'); }
      if (!(o.touches[n - 1][1] >= 1 && o.amount > 0)) e.push(o.id + ': last touch at least a day before close, positive amount');
    }
    for (const q of d.questions) if (MODELS.indexOf(q.answer) === -1) e.push(q.id + ': unknown answer');
    return e;
  }
  // Share of each touch in one path under one model.
  function shares(d, o, m) {
    const n = o.touches.length, s = new Array(n).fill(0);
    if (m === 'first') s[0] = 1;
    else if (m === 'last') s[n - 1] = 1;
    else if (m === 'linear') s.fill(1 / n);
    else if (m === 'u' || m === 'w') {
      const anchors = m === 'u' ? [0, o.lead] : [0, o.lead, o.opp], each = m === 'u' ? 0.4 : 0.3, restShare = m === 'u' ? 0.2 : 0.1;
      const rest = []; for (let i = 0; i < n; i++) if (anchors.indexOf(i) === -1) rest.push(i);
      for (const i of anchors) s[i] = each;
      for (const i of rest) s[i] = restShare / rest.length;
    } else if (m === 'decay') {
      let t = 0; for (let i = 0; i < n; i++) { s[i] = Math.pow(2, -o.touches[i][1] / d.halfLifeDays); t += s[i]; }
      for (let i = 0; i < n; i++) s[i] /= t;
    }
    return s;
  }
  // credit[model][channel] in dollars, plus the ranking and the total.
  function credit(d) {
    const out = {}, total = d.opps.reduce((a, o) => a + o.amount, 0);
    for (const m of MODELS) {
      const c = {}; for (const ch of d.channels) c[ch.id] = 0;
      for (const o of d.opps) { const s = shares(d, o, m); o.touches.forEach((t, i) => { c[t[0]] += o.amount * s[i]; }); }
      const rank = d.channels.map(ch => ch.id).sort((a, b) => c[b] - c[a]);
      out[m] = { credit: c, rank, top: rank[0], margin: (c[rank[0]] - c[rank[1]]) / total };
    }
    return { total, models: out };
  }
  // answers: { predict: { first: 'paid', ... }, pick: { q1: 'first', ... } }
  function score(d, C, ans) {
    const p = (ans && ans.predict) || {}, k = (ans && ans.pick) || {};
    const predict = MODELS.map(m => ({ m, said: p[m] || null, top: C.models[m].top, ok: p[m] === C.models[m].top }));
    const pick = d.questions.map(q => ({ q: q.id, said: k[q.id] || null, answer: q.answer, ok: k[q.id] === q.answer }));
    const pts = predict.filter(x => x.ok).length * d.points.predict + pick.filter(x => x.ok).length * d.points.pick;
    return { predict, pick, score: pts, max: MODELS.length * d.points.predict + d.questions.length * d.points.pick };
  }
  // Reference answers: everything right; and "last touch everywhere" (predict the last-touch winner for every model and
  // pick last touch for every question), the habit the puzzle is built to break.
  function refs(d) {
    const C = credit(d), best = { predict: {}, pick: {} }, lastAll = { predict: {}, pick: {} };
    for (const m of MODELS) { best.predict[m] = C.models[m].top; lastAll.predict[m] = C.models.last.top; }
    for (const q of d.questions) { best.pick[q.id] = q.answer; lastAll.pick[q.id] = 'last'; }
    return { best: Object.assign({ ans: best }, score(d, C, best)), lastAll: Object.assign({ ans: lastAll }, score(d, C, lastAll)), distinctTops: new Set(MODELS.map(m => C.models[m].top)).size };
  }
  const api = { MODELS, validate, shares, credit, score, refs };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.AttributionEngine = api;
})(this);
