// The capacity plan (RTN-2): engine. Rules approved by Kristen Nov 28, 2026 (Phase 2 decisions 3A and 8A).
// One fiscal year, four quarters (data/capacity.json). You choose how many account executives to hire at the start of
// each quarter (0 to maxHires). A ramped rep produces quota × attainment each quarter; a new hire produces rampPct[t] percent
// of that in their t-th quarter on staff (t = 0 in the quarter they start). Ramped reps listed in `leave` go at the end of
// that quarter and are not replaced unless you hire. Cost = reps on staff each quarter × costQ (on-target earnings as a
// planning cost; recruiting and management costs are left out).
// Capacity is kept in whole dollars: units are in percent of a ramped rep, and quotaQ × attainmentPct / 10,000 is a whole
// number of dollars per percent.
// Score (decision 3A): a plan that meets the target scores 50 + 50 × (cheapest cost that meets it ÷ your cost), so the
// cheapest such plan scores 100; a plan that misses scores 50 × capacity ÷ target, below every plan that meets.
// No chance anywhere. Checked against math/capacity.py on every build.
(function (root) {
  'use strict';
  function validate(d) {
    const e = [], n = d.quarters;
    if (n !== 4 || d.rampPct.length !== n || d.leave.length !== n) e.push('four quarters, a ramp and a leave entry per quarter');
    if (!d.rampPct.every((x, i) => Number.isInteger(x) && x >= 0 && x <= 100 && (i === 0 || x >= d.rampPct[i - 1])) || d.rampPct[n - 1] !== 100) e.push('ramp rises to 100');
    if ((d.quotaQ * d.attainmentPct) % 10000) e.push('quota × attainment per percent must be whole dollars');
    if (d.leave.reduce((a, b) => a + b, 0) >= d.start) e.push('more leavers than starting reps');
    for (const k of ['target', 'start', 'quotaQ', 'costQ', 'maxHires']) if (!(Number.isInteger(d[k]) && d[k] > 0)) e.push(k + ' must be a positive whole number');
    return e;
  }
  const perPct = d => d.quotaQ * d.attainmentPct / 10000;   // dollars per percent of a ramped rep, per quarter
  // hires: [q1, q2, q3, q4]
  function play(d, hires) {
    const n = d.quarters, cap = [], heads = [], units = [];
    let ramped = d.start, cost = 0;
    for (let q = 0; q < n; q++) {
      let u = ramped * 100;
      for (let j = 0; j <= q; j++) u += (hires[j] || 0) * d.rampPct[q - j];
      let h = ramped; for (let j = 0; j <= q; j++) h += hires[j] || 0;
      units.push(u); cap.push(u * perPct(d)); heads.push(h); cost += h * d.costQ;
      ramped -= d.leave[q];
    }
    const total = cap.reduce((a, b) => a + b, 0);
    return { cap, heads, units, total, cost, meets: total >= d.target, shortfall: Math.max(0, d.target - total), hires: hires.slice(0, n) };
  }
  function all(d) {
    const out = [], m = d.maxHires + 1;
    for (let code = 0; code < Math.pow(m, d.quarters); code++) {
      const h = []; let c = code; for (let q = 0; q < d.quarters; q++) { h.unshift(c % m); c = Math.floor(c / m); }
      out.push(play(d, h));
    }
    return out;   // in order: first quarter's hires change slowest
  }
  // The cheapest plan that meets the target; ties go to the first in search order.
  function cheapest(plans) { let b = null; for (const p of plans) if (p.meets && (!b || p.cost < b.cost)) b = p; return b; }
  function score(d, r, cheapCost) { return r.meets ? 50 + 50 * cheapCost / r.cost : 50 * r.total / d.target; }
  function refs(d) {
    const plans = all(d), best = cheapest(plans);
    const none = play(d, [0, 0, 0, 0]);
    // The naive plan: fill the gap as if every hire were fully productive all year, all hired in the first quarter.
    const naiveN = Math.ceil((d.target - none.total) / (d.quarters * 100 * perPct(d)));
    const naive = play(d, [naiveN, 0, 0, 0]);
    const q1only = cheapest(plans.filter(p => p.hires[1] === 0 && p.hires[2] === 0 && p.hires[3] === 0));
    const S = r => Object.assign({ score: score(d, r, best.cost) }, r);
    let beat = 0; for (const p of plans) if (score(d, p, best.cost) > 100 + 1e-9) beat++;
    return { best: S(best), none: S(none), naive: S(naive), q1only: S(q1only), naiveN, n: plans.length, beat, perPct: perPct(d) };
  }
  const api = { validate, play, all, cheapest, score, refs, perPct };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.CapacityEngine = api;
})(this);
