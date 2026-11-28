// Retention over eight quarters (RTN-5): engine. Design approved by Kristen Nov 28, 2026 (Phase 3 decisions, all A: 3A
// scoring is ending ARR minus CS cost). Data: data/retention.json. No chance anywhere.
// You choose CSM headcount for each segment (held for all eight quarters) and whether to run an onboarding program.
//   coverage x = min(1, CSMs × capacity ÷ starting accounts); benefit b = 1 − (1 − x)², so the first CSMs help most.
//   quarterly churn = techChurn − (techChurn − coveredChurn) × b;  quarterly expansion = techExp + (coveredExp − techExp) × b.
//   The starting base moves each quarter by (1 − churn + expansion). New ARR arrives at the end of every quarter; for its
//   first four quarters it churns an extra newPenalty (4 points a quarter without the program, 1 point with it).
//   Cost = CSMs × csmCostQ × 8 + program cost × 8. Value = ending ARR (after quarter 8) − total cost.
//   Score = 100 × (value − value of the plan with no CSMs and no program) ÷ (best value − that), so doing nothing is 0
//   and the best plan is 100; a plan worse than doing nothing scores below 0.
//   GRR and NRR here cover the starting customers only: year-1 GRR = 1 − ARR they churned in quarters 1–4 ÷ starting ARR;
//   year-1 NRR = their ARR after quarter 4 ÷ starting ARR. (Definitions of the metrics themselves live in Dry Run.)
// Checked against math/retention.py on every build.
(function (root) {
  'use strict';
  function validate(d) {
    const e = [];
    if (d.quarters !== 8) e.push('eight quarters');
    for (const s of d.segments) {
      if (!(s.techChurn > s.coveredChurn && s.coveredExp > s.techExp)) e.push(s.id + ': coverage must lower churn and raise expansion');
      if (!(s.capacity * s.maxCsm >= s.accounts)) e.push(s.id + ': the maximum headcount must reach full coverage');
    }
    return e;
  }
  function rates(s, csm) {
    const x = Math.min(1, csm * s.capacity / s.accounts), b = 1 - (1 - x) * (1 - x);
    return { x, b, churn: s.techChurn - (s.techChurn - s.coveredChurn) * b, exp: s.techExp + (s.coveredExp - s.techExp) * b };
  }
  // plan: { ent: 2, mid: 3, smb: 0, program: true }
  function play(d, plan) {
    const segs = d.segments.map(s => ({ s, csm: plan[s.id] | 0, r: rates(s, plan[s.id] | 0), base: s.arr, cohorts: [], churned1: 0 }));
    const pen = plan.program ? d.newPenalty.with : d.newPenalty.without, quarters = [];
    for (let t = 0; t < d.quarters; t++) {
      for (const g of segs) {
        if (t < 4) g.churned1 += g.base * g.r.churn;
        g.base *= 1 - g.r.churn + g.r.exp;
        g.cohorts = g.cohorts.map(c => ({ age: c.age + 1, arr: c.arr * (1 - g.r.churn - (c.age < d.newAgeQuarters ? pen : 0) + g.r.exp) }));
        g.cohorts.push({ age: 0, arr: g.s.newArrQ });
        if (t === 3) g.base4 = g.base;
      }
      const bySeg = segs.map(g => g.base + g.cohorts.reduce((a, c) => a + c.arr, 0));
      quarters.push({ arr: bySeg.reduce((a, b) => a + b, 0), bySeg });
    }
    const start = d.segments.reduce((a, s) => a + s.arr, 0);
    const csmCost = segs.reduce((a, g) => a + g.csm, 0) * d.csmCostQ * d.quarters, progCost = plan.program ? d.programCostQ * d.quarters : 0;
    const endArr = quarters[d.quarters - 1].arr, cost = csmCost + progCost;
    return { start, quarters, endArr, cost, csmCost, progCost, value: endArr - cost,
      grr1: 1 - segs.reduce((a, g) => a + g.churned1, 0) / start, nrr1: segs.reduce((a, g) => a + g.base4, 0) / start,
      seg: segs.map(g => ({ id: g.s.id, csm: g.csm, coverage: g.r.x, churn: g.r.churn, exp: g.r.exp, end: quarters[d.quarters - 1].bySeg[segs.indexOf(g)] })) };
  }
  function all(d) {
    const out = [], [a, b, c] = d.segments;
    for (let i = 0; i <= a.maxCsm; i++) for (let j = 0; j <= b.maxCsm; j++) for (let k = 0; k <= c.maxCsm; k++) for (const p of [false, true]) {
      const plan = {}; plan[a.id] = i; plan[b.id] = j; plan[c.id] = k; plan.program = p; out.push(plan);
    }
    return out;
  }
  const NONE = d => { const p = { program: false }; for (const s of d.segments) p[s.id] = 0; return p; };
  // Highest value; ties go to the cheaper plan, then the first in order.
  function best(d) {
    let b = null, bp = null;
    for (const p of all(d)) { const r = play(d, p); if (!b || r.value > b.value + 1e-6 || (Math.abs(r.value - b.value) <= 1e-6 && r.cost < b.cost)) { b = r; bp = p; } }
    return { plan: bp, r: b };
  }
  function score(r, v0, vb) { return 100 * (r.value - v0) / (vb - v0); }
  function refs(d) {
    const B = best(d), v0 = play(d, NONE(d)).value, vb = B.r.value, out = { best: Object.assign({ plan: B.plan, score: 100 }, B.r) };
    const max = { program: true }, full = { program: true }, ent = NONE(d);
    for (const s of d.segments) { max[s.id] = s.maxCsm; full[s.id] = Math.ceil(s.accounts / s.capacity); }
    ent[d.segments[0].id] = Math.ceil(d.segments[0].accounts / d.segments[0].capacity);
    const R = { none: NONE(d), everyone: max, full, entOnly: ent };
    for (const k in R) { const r = play(d, R[k]); out[k] = Object.assign({ plan: R[k], score: score(r, v0, vb) }, r); }
    let beat = 0, ties = 0; for (const p of all(d)) { const r = play(d, p), sc = score(r, v0, vb); if (sc > 100 + 1e-9) beat++; if (Math.abs(r.value - vb) <= 1e-6) ties++; }
    out.n = all(d).length; out.beat = beat; out.ties = ties; out.v0 = v0; out.vb = vb;
    return out;
  }
  const api = { validate, rates, play, all, best, score, refs, NONE };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.RetentionEngine = api;
})(this);
