// The comp plan (RTN-3): engine. Rules approved by Kristen Nov 28, 2026 (Phase 2 decisions 4A and 8A).
// Twelve reps with a fixed year of results (data/comp.json). You pick a pay mix, an accelerator, what bookings below half
// of quota earn, a cap and a clawback window. Every plan pays exactly on-target earnings (OTE) at 100% of quota:
//   target incentive V = OTE × variable share; base = OTE − V; base rate r = V ÷ quota.
//   Bookings up to 50% of quota earn r × the low-band multiplier; bookings from 50% to 100% earn the rate that makes 100%
//   pay exactly V; bookings above quota earn r × the accelerator. A cap limits the incentive to a multiple of V.
//   A clawback recovers the incentive a cancelled deal earned, if it cancelled within the window: the incentive on full
//   bookings minus the incentive on bookings without that deal.
// Cost of sales = all pay ÷ net bookings (bookings less cancelled deals).
// Pay for performance = the average pay of the top three reps by attainment ÷ that of the bottom three, before clawbacks.
// Score (decision 4A): within the budget, 50 + 50 × (your pay-for-performance ÷ the best of any plan within budget);
// over budget, 50 × budget ÷ your cost of sales. Behavior flags are shown and not scored.
// No chance anywhere. Checked against math/comp.py on every build.
(function (root) {
  'use strict';
  const KEYS = ['mix', 'acc', 'low', 'cap', 'claw'];
  function opt(d, k, id) { return d.options[k].find(o => o.id === id); }
  function incentive(d, b, V, acc, low, cap) {
    const q = d.quota, r = V / q, h = q / 2;
    const rMid = (V - h * r * low) / h;
    let v = Math.min(b, h) * r * low + Math.max(0, Math.min(b, q) - h) * rMid + Math.max(0, b - q) * r * acc;
    if (cap !== null) v = Math.min(v, cap * V);
    return v;
  }
  // plan: { mix: '50', acc: '1.5', low: 'none', cap: 'none', claw: '365' }
  function play(d, plan) {
    const o = {}; for (const k of KEYS) { o[k] = opt(d, k, plan[k]); if (!o[k]) return { error: 'no choice for ' + k }; }
    const V = d.ote * o.mix.varPct / 100, base = d.ote - V;
    let booked = 0, cancelled = 0;
    const reps = d.reps.map((rep, i) => {
      const b = d.quota * rep.att / 100; booked += b;
      const v = incentive(d, b, V, o.acc.mult, o.low.mult, o.cap.mult);
      let back = 0;
      for (const c of d.cancels) if (c.rep === i && c.days <= o.claw.days) back += v - incentive(d, b - c.amount, V, o.acc.mult, o.low.mult, o.cap.mult);
      return { name: rep.name, att: rep.att, bookings: b, base, incentive: v, clawback: back, pay: base + v - back, capped: o.cap.mult !== null && v >= o.cap.mult * V - 1e-9 && b > d.quota };
    });
    for (const c of d.cancels) cancelled += c.amount;
    const net = booked - cancelled, comp = reps.reduce((a, x) => a + x.pay, 0), cos = comp / net;
    const byAtt = reps.slice().sort((a, b) => a.att - b.att), gross = x => x.base + x.incentive;
    const top = byAtt.slice(-3).reduce((a, x) => a + gross(x), 0) / 3, bottom = byAtt.slice(0, 3).reduce((a, x) => a + gross(x), 0) / 3;
    const curve = [25, 50, 75, 100, 125, 150, 200, 300].map(p => ({ att: p, pay: base + incentive(d, d.quota * p / 100, V, o.acc.mult, o.low.mult, o.cap.mult) }));
    return { error: null, V, base, reps, booked, net, comp, cos, ppr: top / bottom, top, bottom, curve, atQuota: base + incentive(d, d.quota, V, o.acc.mult, o.low.mult, o.cap.mult), within: cos <= d.budgetPct / 100 + 1e-12 };
  }
  function allPlans(d) {
    const out = [];
    for (const mix of d.options.mix) for (const acc of d.options.acc) for (const low of d.options.low) for (const cap of d.options.cap) for (const claw of d.options.claw)
      out.push({ mix: mix.id, acc: acc.id, low: low.id, cap: cap.id, claw: claw.id });
    return out;
  }
  // The best plan within budget: highest pay for performance, then lowest cost of sales; ties go to the first in order.
  function best(d) {
    let b = null, bp = null;
    for (const p of allPlans(d)) { const r = play(d, p); if (r.within && (!b || r.ppr > b.ppr + 1e-12 || (Math.abs(r.ppr - b.ppr) <= 1e-12 && r.cos < b.cos - 1e-12))) { b = r; bp = p; } }
    return { plan: bp, r: b };
  }
  function score(d, r, bestPpr) { return r.within ? 50 + 50 * r.ppr / bestPpr : 50 * (d.budgetPct / 100) / r.cos; }
  // Behavior flags: rules written for this sim (Inferred), except where a lesson cites a source. Shown, not scored.
  function flags(d, plan, r) {
    const f = [];
    if (plan.cap !== 'none') f.push({ id: 'cap', capped: r.reps.filter(x => x.capped).map(x => x.name) });
    if (plan.low === 'full') f.push({ id: 'low' });
    if (plan.acc === '3' && plan.cap === 'none') f.push({ id: 'windfall' });
    if (plan.claw === '0') f.push({ id: 'claw' });
    else if (plan.claw === '90') f.push({ id: 'claw90' });
    if (plan.acc === '1') f.push({ id: 'flat' });
    return f;
  }
  const REF_PLANS = {
    plain: { mix: '60', acc: '1', low: 'full', cap: 'none', claw: '0' },
    capped: { mix: '60', acc: '2', low: 'full', cap: '2', claw: '0' },
    rich: { mix: '50', acc: '3', low: 'full', cap: 'none', claw: '0' }
  };
  function refs(d) {
    const B = best(d), out = { best: Object.assign({ plan: B.plan, score: 100 }, B.r) };
    for (const k in REF_PLANS) { const r = play(d, REF_PLANS[k]); out[k] = Object.assign({ plan: REF_PLANS[k], score: score(d, r, B.r.ppr) }, r); }
    let beat = 0, within = 0; for (const p of allPlans(d)) { const r = play(d, p); if (r.within) within++; if (score(d, r, B.r.ppr) > 100 + 1e-9) beat++; }
    out.n = allPlans(d).length; out.within = within; out.beat = beat;
    return out;
  }
  const api = { KEYS, play, allPlans, best, score, flags, refs, incentive, REF_PLANS };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.CompEngine = api;
})(this);
