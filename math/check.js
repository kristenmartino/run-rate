// Runs the Python twins and compares. Called by build.js before anything is built.
//   numbers: every deck number within 1e-9 (relative), and every placeholder the content uses prints the same text.
//   forecast call: 400 seeded random plans (some cut short, some with a missing category) plus every reference plan;
//   every per-call value equal; the reference scores and per-rep rules equal; and the best plan in hindsight is checked
//   two ways: an exhaustive search over a slice of the board (Python, every category choice) and no random plan beats it.
//   capacity plan: all 2,401 hiring plans, quarter by quarter, and the four reference plans (Phase 2).
//   comp plan: all 324 plans (cost of sales, pay for performance, budget test, score) and the best plan within budget.
//   attribution puzzle: credit per model and channel, tops and margins; 600 seeded random answer sets and both references
//   scored in both engines (Phase 2b).
//   retention sim: all 616 plans, quarter by quarter, value, year-1 GRR and NRR, scores and the best plan (Phase 3a).
'use strict';
const { execFileSync } = require('child_process');
const path = require('path');
const NJ = require('./numbers.js'), F = require('./forecast.js'), CP = require('./capacity.js'), CM = require('./comp.js'), AT = require('./attribution.js'), RE = require('./retention.js');
const DATA = require('../data/forecast.json'), CPD = require('../data/capacity.json'), CMD = require('../data/comp.json'), ATD = require('../data/attribution.json'), RED = require('../data/retention.json');

function py(file, input, args) { return JSON.parse(execFileSync('python3', ['-I', path.join(__dirname, file)].concat(args || []), { input: input || '', maxBuffer: 1 << 28, timeout: 600000 }).toString()); }

function check(usedFormats) {
  const errs = []; let n = 0;
  // ---- deck numbers
  const J = NJ.flat(NJ.compute()), P = py('numbers.py');
  for (const k of new Set(Object.keys(J).concat(Object.keys(P)))) {
    n++;
    if (!(k in J) || !(k in P)) { errs.push('number ' + k + ' only in ' + (k in J ? 'JS' : 'Python')); continue; }
    if (Math.abs(J[k] - P[k]) > 1e-9 * Math.max(1, Math.abs(P[k]))) errs.push('number ' + k + ': JS ' + J[k] + ' vs Python ' + P[k]);
  }
  const fm = (usedFormats || []).filter(u => u[0] in J);
  if (fm.length) { const PF = py('numbers.py', JSON.stringify(fm), ['--fmt']);
    for (const [k, f] of fm) { n++; if (NJ.fmt(J[k], f) !== PF[k + '|' + f]) errs.push('number ' + k + '|' + f + ' prints ' + NJ.fmt(J[k], f) + ' in JS and ' + PF[k + '|' + f] + ' in Python'); } }

  // ---- forecast call
  const v = F.validate(DATA); if (v.length) errs.push('forecast data: ' + v.join('; '));
  let seed = 11; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  const plans = [];
  for (let k = 0; k < 400; k++) {
    const len = k % 9 === 0 ? k % 6 : 6, calls = [];
    for (let t = 0; t < len; t++) { const m = {}; for (const d of F.open(DATA, t)) if (!(k % 37 === 0 && rnd() < 0.2)) m[d.id] = F.CATS[Math.floor(rnd() * 4)]; calls.push(m); }
    plans.push({ calls });
  }
  const refs = F.refs(DATA), names = ['commitAll', 'commitNone', 'reps', 'perRep', 'signals', 'hindsight'];
  names.forEach(k => plans.push(refs[k].plan));
  const R = py('forecast.py', JSON.stringify({ plans, sliceDeals: ['D1', 'D2', 'D9'], sliceCalls: [0, 1, 2] }), ['--search']);
  let full = 0, beat = 0;
  plans.forEach((p, i) => {
    const a = F.play(DATA, p), b = R.plans[i];
    for (const key in a.h) { n += a.h[key].length; if (JSON.stringify(a.h[key]) !== JSON.stringify(b.h[key])) errs.push('forecast plan ' + i + ' ' + key + ' differs'); }
    if (a.waiting !== b.waiting || (a.error === null) !== (b.error === null)) errs.push('forecast plan ' + i + ' pause or error differs');
    if (a.error === null && a.waiting < 0) { full++; const s = F.stats(DATA, a), t = b.stats; n += 4;
      for (const key of ['err', 'err0', 'actual']) if (s[key] !== t[key]) errs.push('forecast plan ' + i + ' ' + key + ': JS ' + s[key] + ' vs Python ' + t[key]);
      if (Math.abs(s.score - t.score) > 1e-12) errs.push('forecast plan ' + i + ' score differs');
      if (s.err < refs.hindsight.err) beat++; }
  });
  if (full < 300) errs.push('forecast: only ' + full + ' plans ran to the end; the cross-check is too thin');
  if (beat) errs.push('forecast: ' + beat + ' plans beat the best plan in hindsight');
  for (const k of names) { n += 3; const a = refs[k], b = R.refs[k];
    if (a.err !== b.err || Math.abs(a.score - b.score) > 1e-12 || JSON.stringify(a.ceo) !== JSON.stringify(b.ceo)) errs.push('forecast reference ' + k + ' differs: JS ' + a.err + ' vs Python ' + b.err); }
  n++; if (JSON.stringify(refs.rules) !== JSON.stringify(R.refs.rules)) errs.push('forecast per-rep rules differ: ' + JSON.stringify(refs.rules) + ' vs ' + JSON.stringify(R.refs.rules));
  // Hindsight on the slice (3 deals × calls 1-3 = 9 cells, 4^9 = 262,144 choices in Python) must equal the error of the
  // hindsight plan on the same cells.
  let sliceJs = 0; for (const d of DATA.deals) if (['D1', 'D2', 'D9'].indexOf(d.id) !== -1) for (const t of [0, 1, 2]) if (F.isOpen(d, t)) sliceJs += F.cellErr(d, d.outcome === 'won' ? 'C' : 'D');
  n++; if (R.slice !== sliceJs) errs.push('forecast: exhaustive slice search found ' + R.slice + ', hindsight rule gives ' + sliceJs);

  // ---- capacity plan (RTN-2): every one of the 2,401 hiring plans in both engines, and the reference plans
  const cv = CP.validate(CPD); if (cv.length) errs.push('capacity data: ' + cv.join('; '));
  const cAll = CP.all(CPD), cRefs = CP.refs(CPD);
  const CR = py('capacity.py', JSON.stringify(cAll.map(p => p.hires)));
  if (CR.n !== cAll.length) errs.push('capacity: Python searched ' + CR.n + ' plans, JS ' + cAll.length);
  cAll.forEach((a, i) => { const b = CR.plans[i]; n += 6;
    for (const key of ['total', 'cost', 'meets', 'shortfall']) if (a[key] !== b[key]) errs.push('capacity plan ' + a.hires.join('') + ' ' + key + ': JS ' + a[key] + ' vs Python ' + b[key]);
    if (JSON.stringify(a.cap) !== JSON.stringify(b.cap) || JSON.stringify(a.heads) !== JSON.stringify(b.heads)) errs.push('capacity plan ' + a.hires.join('') + ': quarters differ');
    if (Math.abs(CP.score(CPD, a, cRefs.best.cost) - b.score) > 1e-9) errs.push('capacity plan ' + a.hires.join('') + ': score differs'); });
  for (const k of ['best', 'none', 'naive', 'q1only']) { n += 3; const a = cRefs[k], b = CR.refs[k];
    if (a.hires.join() !== b.hires.join() || a.cost !== b.cost || Math.abs(a.score - b.score) > 1e-9) errs.push('capacity reference ' + k + ': JS ' + a.hires.join('') + ' ' + a.cost + ' vs Python ' + b.hires.join('') + ' ' + b.cost); }
  n++; if (cRefs.naiveN !== CR.naiveN) errs.push('capacity: naive hires differ');
  if (cRefs.beat) errs.push('capacity: ' + cRefs.beat + ' plans score above 100');

  // ---- comp plan (RTN-3): every one of the 324 plans in both engines, and the best plan within budget
  const mPlans = CM.allPlans(CMD), mRefs = CM.refs(CMD);
  const MR = py('comp.py', JSON.stringify(mPlans));
  if (MR.n !== mPlans.length || MR.within !== mRefs.within) errs.push('comp: plan counts differ (JS ' + mPlans.length + '/' + mRefs.within + ', Python ' + MR.n + '/' + MR.within + ')');
  mPlans.forEach((p, i) => { const a = CM.play(CMD, p), b = MR.plans[i]; n += 6;
    for (const key of ['comp', 'net', 'cos', 'ppr', 'atQuota']) if (Math.abs(a[key] - b[key]) > 1e-6 * Math.max(1, Math.abs(b[key]))) errs.push('comp plan ' + JSON.stringify(p) + ' ' + key + ': JS ' + a[key] + ' vs Python ' + b[key]);
    if (a.within !== b.within || Math.abs(CM.score(CMD, a, mRefs.best.ppr) - b.score) > 1e-9) errs.push('comp plan ' + JSON.stringify(p) + ': budget test or score differs');
    if (Math.abs(a.atQuota - CMD.ote) > 1e-6) errs.push('comp plan ' + JSON.stringify(p) + ' does not pay OTE at 100% of quota'); });
  n++; if (JSON.stringify(mRefs.best.plan) !== JSON.stringify(MR.bestPlan)) errs.push('comp: best plan differs: JS ' + JSON.stringify(mRefs.best.plan) + ' vs Python ' + JSON.stringify(MR.bestPlan));
  if (mRefs.beat) errs.push('comp: ' + mRefs.beat + ' plans score above 100');
  // ---- attribution puzzle (RTN-4): credit in both engines; 600 random answer sets and the references scored in both
  const av = AT.validate(ATD); if (av.length) errs.push('attribution data: ' + av.join('; '));
  const AC = AT.credit(ATD), aRefs = AT.refs(ATD), chs = ATD.channels.map(c => c.id);
  let aseed = 7; const arnd = () => (aseed = (aseed * 1103515245 + 12345) % 2147483648) / 2147483648;
  const aAns = [];
  for (let k = 0; k < 600; k++) { const a = { predict: {}, pick: {} };
    for (const m of AT.MODELS) if (arnd() < 0.9) a.predict[m] = chs[Math.floor(arnd() * chs.length)];
    for (const q of ATD.questions) if (arnd() < 0.9) a.pick[q.id] = AT.MODELS[Math.floor(arnd() * AT.MODELS.length)];
    aAns.push(a); }
  aAns.push(aRefs.best.ans, aRefs.lastAll.ans);
  const AR = py('attribution.py', JSON.stringify(aAns));
  n++; if (Math.abs(AR.total - AC.total) > 1e-9) errs.push('attribution: totals differ');
  for (const m of AT.MODELS) { const a = AC.models[m], b = AR.models[m];
    for (const c of chs) { n++; if (Math.abs(a.credit[c] - b.credit[c]) > 1e-6) errs.push('attribution ' + m + ' ' + c + ': JS ' + a.credit[c] + ' vs Python ' + b.credit[c]); }
    n += 2; if (a.top !== b.top || Math.abs(a.margin - b.margin) > 1e-12) errs.push('attribution ' + m + ': top or margin differs (JS ' + a.top + ', Python ' + b.top + ')');
    const sum = chs.reduce((t, c) => t + a.credit[c], 0); n++; if (Math.abs(sum - AC.total) > 1e-6) errs.push('attribution ' + m + ': credit does not add up to revenue'); }
  aAns.forEach((a, i) => { n++; const s = AT.score(ATD, AC, a).score; if (s !== AR.scores[i]) errs.push('attribution answer set ' + i + ': JS ' + s + ' vs Python ' + AR.scores[i]); });
  if (aRefs.best.score !== aRefs.best.max) errs.push('attribution: the all-right answer set does not score the maximum');
  // ---- retention sim (RTN-5): every plan in both engines
  const rv = RE.validate(RED); if (rv.length) errs.push('retention data: ' + rv.join('; '));
  const rPlans = RE.all(RED), rRefs = RE.refs(RED), RR = py('retention.py', JSON.stringify(rPlans));
  if (RR.n !== rPlans.length) errs.push('retention: Python searched ' + RR.n + ' plans, JS ' + rPlans.length);
  rPlans.forEach((p, i) => { const a = RE.play(RED, p), b = RR.plans[i]; n += 13;
    a.quarters.forEach((q, t) => { if (Math.abs(q.arr - b.quarters[t]) > 1e-4) errs.push('retention plan ' + JSON.stringify(p) + ' quarter ' + (t + 1) + ': JS ' + q.arr + ' vs Python ' + b.quarters[t]); });
    for (const k of ['endArr', 'cost', 'value']) if (Math.abs(a[k] - b[k]) > 1e-4) errs.push('retention plan ' + JSON.stringify(p) + ' ' + k + ' differs');
    for (const k of ['grr1', 'nrr1']) if (Math.abs(a[k] - b[k]) > 1e-12) errs.push('retention plan ' + JSON.stringify(p) + ' ' + k + ' differs');
    if (Math.abs(RE.score(a, rRefs.v0, rRefs.vb) - b.score) > 1e-9) errs.push('retention plan ' + JSON.stringify(p) + ' score differs'); });
  n++; if (JSON.stringify(rRefs.best.plan) !== JSON.stringify(RR.best)) errs.push('retention: best plan differs: JS ' + JSON.stringify(rRefs.best.plan) + ' vs Python ' + JSON.stringify(RR.best));
  if (rRefs.beat || rRefs.ties !== 1) errs.push('retention: the best plan should be unique (' + rRefs.ties + ' at the top, ' + rRefs.beat + ' above 100)');
  return { errs, n, forecast: { refs, randomFull: full, slice: R.slice }, capacity: cRefs, comp: mRefs, attribution: { credit: AC, refs: aRefs }, retention: rRefs };
}
module.exports = { check };
if (require.main === module) { const r = check(); console.log(r.errs.length ? r.errs.join('\n') : 'ok, ' + r.n + ' values'); }
