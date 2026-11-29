// Numbers printed in the Phase 1 decks. Lessons and questions get numbers only through {{key|format}} placeholders,
// filled from compute(). Checked against math/numbers.py on every build (math/check.js). All examples are invented.
// Boundary: metric formulas (win rate, coverage, MAPE, NRR, GRR, CAC payback, LTV:CAC) live in Dry Run; these are the
// forecasting arithmetic the lessons teach (rollups, expected value, category weighting, to-go coverage).
'use strict';
function compute() {
  // fc1-1: Salesforce-style rollups (Read, Trailhead). Single category vs cumulative.
  const r = { closed: 300000, commit: 250000, best: 150000, pipe: 400000 };
  r.openPipe = r.pipe + r.best + r.commit;            // Open Pipeline: Pipeline + Best Case + Commit (no Most Likely here)
  r.commitF = r.commit + r.closed;                    // Commit Forecast: Commit + Closed
  r.bestF = r.best + r.commit + r.closed;             // Best Case Forecast: Best Case + Commit + Closed
  r.all = r.closed + r.commit + r.best + r.pipe;      // every category added together (a wrong answer)
  // fc1-2: stage-weighted expected value. Four deals, stage probabilities 10/40/60/90%.
  const w = { a: 300000, pa: 0.10, b: 200000, pb: 0.40, c: 150000, pc: 0.60, d: 100000, pd: 0.90 };
  w.total = w.a + w.b + w.c + w.d;
  w.ev = w.a * w.pa + w.b * w.pb + w.c * w.pc + w.d * w.pd;
  w.evEarly = w.total * w.pa;                         // the same dollars, all in Discovery
  w.share = w.ev / w.total;
  w.avg = w.total / 4;
  // fc1-4: four views of one quarter. Category weights are the app's stated weights (0.90 / 0.50 / 0.15), as in RTN-1.
  const t = { repRoll: 820000, mgrRoll: 700000, commit: 400000, best: 300000, pipe: 600000, wc: 0.90, wb: 0.50, wp: 0.15 };
  t.catEv = t.commit * t.wc + t.best * t.wb + t.pipe * t.wp;
  t.gap = t.repRoll - t.mgrRoll;
  t.sum = t.commit + t.best + t.pipe;
  t.catEvK = t.commit * 0.9 + t.best * 0.7 + t.pipe * 0.3;   // Kellogg's illustrative 0.9 / 0.7 / 0.3 (a wrong answer here)
  // fc1-6: one call's miss.
  const a = { called: 700000, actual: 630000 };
  a.miss = a.called - a.actual;
  a.missPct = a.miss / a.actual;
  a.missOfCall = a.miss / a.called;
  a.ratio = a.actual / a.called;
  a.over = a.called / a.actual;
  // rc1-3: to-go coverage (Read, Kellogg): pipeline left to close ÷ what is left to sell to hit plan.
  const g = { plan: 1000000, startPipe: 3000000, closed: 400000, openPipe: 1500000 };
  g.start = g.startPipe / g.plan;
  g.left = g.plan - g.closed;
  g.toGo = g.openPipe / g.left;
  g.ofPlan = g.openPipe / g.plan;
  g.ofClosed = g.openPipe / g.closed;
  // rc1-5: the ARR leaky bucket (Read, Kellogg): starting ARR + new ARR - churned ARR = ending ARR.
  const b = { start: 10000000, add: 2400000, churn: 900000 };
  b.end = b.start + b.add - b.churn;
  b.allAdd = b.start + b.add + b.churn;
  b.noChurn = b.start + b.add;
  b.netOnly = b.add - b.churn;
  // ---- Phase 2a
  // tq1-1: capacity = reps × quota × attainment (Read, Salesforce). Annual figures.
  const c = { reps: 12, quota: 900000, att: 0.70, target: 8000000 };
  c.quotaSum = c.reps * c.quota;
  c.cap = c.reps * c.quota * c.att;
  c.gap = c.target - c.cap;
  c.noAtt = c.quotaSum - c.target;                    // how far quota alone overstates the plan against the target
  c.perRep = c.quota * c.att;
  c.addReps = Math.ceil(c.gap / c.perRep);           // fully ramped reps needed to close the gap (a full year each)
  // tq1-2: ramped-rep equivalents in one quarter. Hires count by their ramp share this quarter.
  const rr = { ramped: 10, newHires: 4, newPct: 0, secondQ: 3, secondPct: 0.4, thirdQ: 2, thirdPct: 0.8, leavers: 1 };
  rr.rre = rr.ramped + rr.newHires * rr.newPct + rr.secondQ * rr.secondPct + rr.thirdQ * rr.thirdPct;
  rr.heads = rr.ramped + rr.newHires + rr.secondQ + rr.thirdQ;
  rr.afterLeave = rr.rre - rr.leavers;
  // tq1-3: quota-to-OTE ratio for one role.
  const qo = { quota: 900000, ote: 180000 };
  qo.ratio = qo.quota / qo.ote;
  qo.inv = qo.ote / qo.quota;
  qo.bgQuota = 960000; qo.bgOte = 200000;              // Bridge Group 2026 medians (Read)
  qo.bgDiv = qo.bgQuota / qo.bgOte;                    // dividing the two medians; the report itself gives 4.6x
  // tq1-5: over-assignment: quota assigned so expected attainment still covers the target.
  const o = { target: 8000000, expAtt: 0.80, reps: 10 };
  o.quotaNeeded = o.target / o.expAtt;
  o.factor = o.quotaNeeded / o.target;
  o.perRep = o.quotaNeeded / o.reps;
  o.even = o.target / o.reps;
  // ic1: one rep's plan. OTE, 60/40 mix, quota; rate = target incentive ÷ quota.
  const ic = { ote: 180000, varShare: 0.40, quota: 900000, accel: 2, att: 1.20, capMult: 2, bigAtt: 2.50, deal: 50000, split: 0.60, splitDeal: 300000 };
  ic.base = ic.ote * (1 - ic.varShare);
  ic.target = ic.ote * ic.varShare;
  ic.rate = ic.target / ic.quota;
  ic.over = ic.quota * (ic.att - 1);
  ic.overPay = ic.over * ic.rate * ic.accel;
  ic.pay120 = ic.base + ic.target + ic.overPay;
  ic.inc120 = ic.target + ic.overPay;
  ic.inc120flat = ic.target + ic.over * ic.rate;
  ic.pay120flat = ic.base + ic.target + ic.over * ic.rate;
  ic.bigInc = ic.target + ic.quota * (ic.bigAtt - 1) * ic.rate * ic.accel;
  ic.capAmt = ic.capMult * ic.target;
  ic.bigCapped = Math.min(ic.bigInc, ic.capAmt);
  ic.capCut = ic.bigInc - ic.bigCapped;
  ic.claw = ic.deal * ic.rate;
  ic.splitA = ic.splitDeal * ic.split;
  ic.splitB = ic.splitDeal - ic.splitA;
  ic.doubleCredit = ic.splitDeal * 2;
  // dr: a recoverable draw over three months (Read, Salesforce: an advance repaid from later commission).
  const dr = { draw: 3000, m1: 1200, m2: 2500, m3: 5100 };
  dr.owed1 = dr.draw - dr.m1;
  dr.owed2 = dr.owed1 + (dr.draw - dr.m2);
  dr.repay3 = Math.min(dr.owed2, dr.m3 - dr.draw);   // commission earned above the draw repays the balance
  dr.left3 = dr.owed2 - dr.repay3;
  dr.take3 = dr.m3 - dr.repay3;
  dr.nonRec1 = Math.max(dr.draw, dr.m1);              // a non-recoverable draw tops month 1 up and is never repaid
  dr.nonRec3 = dr.m3;
  // ss1: cost to serve one account a year, by coverage model (invented, for the lesson).
  const ss = { fieldCost: 300000, fieldAccts: 40, insideCost: 150000, insideAccts: 150, acv: 12500 };
  ss.field = ss.fieldCost / ss.fieldAccts;
  ss.inside = ss.insideCost / ss.insideAccts;
  ss.ratio = ss.field / ss.inside;
  ss.fieldShare = ss.field / ss.acv;
  ss.insideShare = ss.inside / ss.acv;
  // Phase 2b (RevOps lane). lf1: one quarter's funnel (invented).
  const lf = { leads: 2000, mql: 400, sal: 240, sql: 120, won: 30 };
  lf.mqlRate = lf.mql / lf.leads; lf.salRate = lf.sal / lf.mql; lf.sqlRate = lf.sql / lf.sal; lf.wonRate = lf.won / lf.sql;
  lf.leadToWon = lf.won / lf.leads;
  lf.chain = lf.mqlRate * lf.salRate * lf.sqlRate * lf.wonRate;   // equals leadToWon
  lf.rejected = lf.mql - lf.sal; lf.rejRate = lf.rejected / lf.mql;
  // lr1: SLA compliance for one month (invented).
  const sl = { mqls: 300, inSla: 228, never: 18 };
  sl.rate = sl.inSla / sl.mqls; sl.late = sl.mqls - sl.inSla - sl.never; sl.neverRate = sl.never / sl.mqls;
  // dm1: a duplicate audit (invented).
  const dp = { contacts: 12000, dupes: 600 };
  dp.rate = dp.dupes / dp.contacts;
  // mt1: one $60,000 path with five touches: first, lead, two others, opportunity (U and W shares by HubSpot's rules).
  const mx = { amount: 60000, n: 5, half: 7, days: 14 };
  mx.wAnchor = 0.30 * mx.amount; mx.wOther = 0.10 * mx.amount / (mx.n - 3);
  mx.uAnchor = 0.40 * mx.amount; mx.uOther = 0.20 * mx.amount / (mx.n - 2);
  mx.linear = mx.amount / mx.n;
  mx.decayW = Math.pow(2, -mx.days / mx.half);                  // a touch 14 days out against one on close day
  // ap1: top-down target against bottom-up capacity (invented).
  const pl = { target: 24000000, capacity: 21600000, perRep: 800000 };
  pl.gap = pl.target - pl.capacity; pl.gapPct = pl.gap / pl.target; pl.reps = Math.ceil(pl.gap / pl.perRep);
  // dd1: discount bands and a ramped multi-year deal (invented).
  const dk = { list: 100000, disc: 0.22, y1: 80000, y2: 100000, y3: 120000 };
  dk.net = dk.list * (1 - dk.disc); dk.tcv = dk.y1 + dk.y2 + dk.y3; dk.acv = dk.tcv / 3; dk.y1Disc = 1 - dk.y1 / dk.acv;
  // Drills RTD-1..8 (invented data; each table and model answer reads only these).
  // RTD-1: win rate by segment, two quarters (closed = won + lost).
  const d1 = { s2c: 100, s2w: 20, m2c: 60, m2w: 21, e2c: 40, e2w: 19, s3c: 340, s3w: 58, m3c: 60, m3w: 20, e3c: 40, e3w: 18 };
  d1.t2c = d1.s2c + d1.m2c + d1.e2c; d1.t2w = d1.s2w + d1.m2w + d1.e2w; d1.t3c = d1.s3c + d1.m3c + d1.e3c; d1.t3w = d1.s3w + d1.m3w + d1.e3w;
  for (const q of ['2', '3']) for (const g of ['s', 'm', 'e', 't']) d1[g + q + 'r'] = d1[g + q + 'w'] / d1[g + q + 'c'];
  d1.drop = (d1.t2r - d1.t3r) * 100;                                   // in points
  d1.mixed = (d1.s2c * d1.s3r + d1.m2c * d1.m3r + d1.e2c * d1.e3r) / d1.t2c;   // Q3 rates at Q2's mix
  d1.rateEffect = (d1.t2r - d1.mixed) * 100; d1.mixEffect = (d1.mixed - d1.t3r) * 100;
  d1.mixed2 = (d1.s3c * d1.s2r + d1.m3c * d1.m2r + d1.e3c * d1.e2r) / d1.t3c;   // Q2 rates at Q3's mix
  d1.mixEffect2 = (d1.t2r - d1.mixed2) * 100; d1.rateEffect2 = (d1.mixed2 - d1.t3r) * 100;
  d1.smb2 = d1.s2c / d1.t2c; d1.smb3 = d1.s3c / d1.t3c;
  // RTD-2: MQLs up, pipeline flat.
  const d2 = { mql2: 1000, sal2: 600, opp2: 150, pipe2: 3000000, mql3: 1400, sal3: 610, opp3: 152, pipe3: 3040000, syn: 380, synSal: 12 };
  d2.mqlGrowth = d2.mql3 / d2.mql2 - 1; d2.pipeGrowth = d2.pipe3 / d2.pipe2 - 1; d2.acc2 = d2.sal2 / d2.mql2; d2.acc3 = d2.sal3 / d2.mql3;
  d2.synAcc = d2.synSal / d2.syn; d2.coreMql3 = d2.mql3 - d2.syn; d2.coreAcc3 = (d2.sal3 - d2.synSal) / d2.coreMql3;
  // RTD-3: discount by part of the quarter.
  const d3 = { b1: 600000, a1: 0.08, b2: 700000, a2: 0.09, b3: 800000, a3: 0.12, b4: 1900000, a4: 0.21 };
  d3.book = d3.b1 + d3.b2 + d3.b3 + d3.b4; d3.lastShare = d3.b4 / d3.book;
  d3.avg = (d3.b1 * d3.a1 + d3.b2 * d3.a2 + d3.b3 * d3.a3 + d3.b4 * d3.a4) / d3.book;
  d3.early = (d3.b1 * d3.a1 + d3.b2 * d3.a2 + d3.b3 * d3.a3) / (d3.b1 + d3.b2 + d3.b3);
  // RTD-4: commit against closed, by manager.
  const d4 = { c1: 1200000, w1: 1150000, c2: 900000, w2: 880000, c3: 1000000, w3: 800000, c4: 700000, w4: 720000 };
  d4.ct = d4.c1 + d4.c2 + d4.c3 + d4.c4; d4.wt = d4.w1 + d4.w2 + d4.w3 + d4.w4; d4.tErr = (d4.ct - d4.wt) / d4.wt;
  for (const i of [1, 2, 3, 4]) d4['e' + i] = (d4['c' + i] - d4['w' + i]) / d4['w' + i];
  d4.ex3 = (d4.ct - d4.c3 - (d4.wt - d4.w3)) / (d4.wt - d4.w3);
  // RTD-5: enterprise days in each stage, two quarters.
  const d5 = { q2: [25, 30, 20, 20], q3: [26, 31, 52, 21] };
  d5.t2 = d5.q2.reduce((a, b) => a + b, 0); d5.t3 = d5.q3.reduce((a, b) => a + b, 0); d5.added = d5.t3 - d5.t2;
  d5.neg2 = d5.q2[2]; d5.neg3 = d5.q3[2]; d5.negAdded = d5.neg3 - d5.neg2; d5.negShare = d5.negAdded / d5.added;
  for (const i of [0, 1, 2, 3]) { d5['p' + i] = d5.q2[i]; d5['n' + i] = d5.q3[i]; }
  delete d5.q2; delete d5.q3;
  // RTD-6: SLA by time of arrival.
  const d6 = { inN: 200, inOk: 188, outN: 100, outOk: 40 };
  d6.n = d6.inN + d6.outN; d6.ok = d6.inOk + d6.outOk; d6.rate = d6.ok / d6.n; d6.inRate = d6.inOk / d6.inN; d6.outRate = d6.outOk / d6.outN;
  d6.missOut = (d6.outN - d6.outOk) / (d6.n - d6.ok);
  // RTD-7: CRM bookings against billing.
  const d7 = { crm: 4200000, bill: 3900000, future: 180000, dup: 70000, multi: 50000 };
  d7.gap = d7.crm - d7.bill; d7.explained = d7.future + d7.dup + d7.multi; d7.left = d7.gap - d7.explained;
  // RTD-8: quota over-assignment.
  const d8 = { plan: 8000000, reps: 10, quota: 1000000, booked: 8200000, atQuota: 4 };
  d8.quotaSum = d8.reps * d8.quota; d8.over = d8.quotaSum / d8.plan - 1; d8.planAtt = d8.booked / d8.plan; d8.quotaAtt = d8.booked / d8.quotaSum;
  d8.share = d8.atQuota / d8.reps;
  // Phase 3a (Customer success lane; invented examples).
  const cs = { u: 80, sp: 60, se: 50, ex: 40, wu: 0.40, wsp: 0.25, wse: 0.20, wex: 0.15 };
  cs.health = cs.u * cs.wu + cs.sp * cs.wsp + cs.se * cs.wse + cs.ex * cs.wex;          // Gainsight's example weights
  cs.custStart = 400; cs.custLost = 30; cs.logo = cs.custLost / cs.custStart;
  cs.arrStart = 2000000; cs.arrLost = 100000; cs.rev = cs.arrLost / cs.arrStart;
  cs.cohort = 100; cs.cohort3 = 82; cs.ret3 = cs.cohort3 / cs.cohort; cs.left3 = 1 - cs.ret3; cs.lostN = cs.cohort - cs.cohort3;
  cs.smbAcc = 1200; cs.lowAvg = 144; cs.smbCsm = cs.smbAcc / cs.lowAvg; cs.entAcc = 40; cs.highAvg = 22; cs.entCsm = cs.entAcc / cs.highAvg;
  cs.smbNeed = Math.ceil(cs.smbCsm); cs.smbFloor = Math.floor(cs.smbCsm); cs.smbWrong = Math.ceil(cs.smbAcc / cs.highAvg); cs.entNeed = Math.ceil(cs.entCsm);
  cs.arrCsm = 1400000; cs.arrTop = 4200000; cs.book = 4800000; cs.bookMed = Math.ceil(cs.book / cs.arrCsm); cs.bookTop = Math.ceil(cs.book / cs.arrTop);
  cs.bookFloor = Math.floor(cs.book / cs.arrCsm); cs.bookSlip = Math.ceil(cs.book / (cs.arrCsm / 10)); cs.midAvg = 49;
  cs.upVar = 40000; cs.upRate = 0.10; cs.upQuota = cs.upVar / cs.upRate;
  cs.renew = 100000; cs.uplift = 0.07; cs.renewNew = cs.renew * (1 + cs.uplift);
  cs.t1 = 30; cs.t2 = 45; cs.t3 = 60; cs.t4 = 25; cs.ttvAvg = (cs.t1 + cs.t2 + cs.t3 + cs.t4) / 4; cs.ttvMed = (cs.t1 + cs.t2) / 2;   // sorted 25, 30, 45, 60
  cs.ttvSum = cs.t1 + cs.t2 + cs.t3 + cs.t4; cs.simple = (cs.u + cs.sp + cs.se + cs.ex) / 4;     // wrong answer: ignores weights
  cs.upMul = cs.upVar * cs.upRate; cs.upAdd = cs.upVar + cs.upQuota; cs.upliftF = 1 + cs.uplift;          // wrong answers and the factor
  cs.mo = 0.05; cs.yr = 1 - Math.pow(1 - cs.mo, 12); cs.naive = cs.mo * 12; cs.kept = 1 - cs.yr;   // monthly churn over a year
  cs.renDown = cs.renew * (1 - cs.uplift); cs.renTenth = cs.renew * (1 + cs.uplift / 10); cs.renTen = cs.renew * (1 + cs.uplift * 10);
  // Phase 3b (Marketing lane; invented examples). pr1: cost-plus, markup, break-even, elasticity, skimming vs penetration.
  const mk = { vc: 70, fixed: 120000, plan: 12000, mkup: 0.25, price: 100, p0: 100, p1: 90, q0: 1000, q1: 1250, skimP: 200, skimQ: 3000, penP: 120, penQ: 7000 };
  mk.cost = mk.vc + mk.fixed / mk.plan;                                   // full cost per unit at the planned volume
  mk.cpPrice = mk.cost * (1 + mk.mkup); mk.mkAmt = mk.cpPrice - mk.cost; mk.onPrice = mk.mkAmt / mk.cpPrice;
  mk.priceOnPrice = mk.cost / (1 - mk.mkup);                              // a 25% markup on selling price (a wrong answer for cost)
  mk.cpVar = mk.vc * (1 + mk.mkup);                                       // marking up variable cost only (a wrong answer)
  mk.cm = mk.price - mk.vc; mk.cmr = mk.cm / mk.price; mk.beU = mk.fixed / mk.cm; mk.beD = mk.fixed / mk.cmr;
  mk.beP = mk.fixed / mk.price; mk.beV = mk.fixed / mk.vc; mk.beDv = mk.beU * mk.vc;   // wrong answers
  mk.pctQ = (mk.q1 - mk.q0) / mk.q0; mk.pctP = (mk.p1 - mk.p0) / mk.p0; mk.el = mk.pctQ / mk.pctP; mk.elAbs = Math.abs(mk.el); mk.elInv = Math.abs(mk.pctP / mk.pctQ);
  mk.rev0 = mk.p0 * mk.q0; mk.rev1 = mk.p1 * mk.q1; mk.revChg = mk.rev1 - mk.rev0;
  mk.skimRev = mk.skimP * mk.skimQ; mk.penRev = mk.penP * mk.penQ; mk.skimCm = mk.skimQ * (mk.skimP - mk.vc); mk.penCm = mk.penQ * (mk.penP - mk.vc);
  mk.skimPer = mk.skimP - mk.vc; mk.penPer = mk.penP - mk.vc;
  // mi1: a customer survey and a stratified sample.
  mk.sent = 2000; mk.done = 360; mk.yes = 126; mk.n = 400; mk.shS = 0.60; mk.shM = 0.30; mk.shE = 0.10;
  mk.rr = mk.done / mk.sent; mk.rrWrong = mk.done / (mk.sent - mk.done); mk.prop = mk.yes / mk.done; mk.propWrong = mk.yes / mk.sent;
  mk.moe = 1.96 * Math.sqrt(mk.prop * (1 - mk.prop) / mk.done); mk.moeBig = 1.96 * Math.sqrt(mk.prop * (1 - mk.prop) / mk.sent);
  mk.lo = mk.prop - mk.moe; mk.hi = mk.prop + mk.moe;
  mk.nS = mk.n * mk.shS; mk.nM = mk.n * mk.shM; mk.nE = mk.n * mk.shE; mk.nEq = mk.n / 3;
  // cn1: one paid search campaign and a percent-of-sales budget.
  mk.spend = 6000; mk.imps = 400000; mk.clicks = 12000; mk.convs = 150; mk.order = 300; mk.margin = 0.10; mk.sales = 20000000; mk.pct = 0.04;
  mk.ctr = mk.clicks / mk.imps; mk.cpc = mk.spend / mk.clicks; mk.cpa = mk.spend / mk.convs; mk.cvr = mk.convs / mk.clicks;
  mk.cpaWrong = mk.clicks / mk.convs; mk.cpcWrong = mk.spend / mk.imps; mk.profit = mk.order * mk.margin; mk.gapOrder = mk.cpa - mk.profit;
  mk.budget = mk.sales * mk.pct; mk.budgetTenth = mk.budget / 10; mk.budgetSlip = mk.budget * 10; mk.budgetDiv = mk.sales / 4;   // wrong answers
  mk.costShare = mk.cost / mk.cpPrice;                                  // cost as a share of price (a wrong answer)
  // Phase 3c held-out mock pool (pr1, mi1; invented, values distinct from the deck examples).
  // pr1-2: a markup on selling price from full cost.
  const mp = { vc: 36, fixed: 96000, plan: 8000, up: 0.20 };
  mp.cost = mp.vc + mp.fixed / mp.plan;
  mp.onprice = mp.cost / (1 - mp.up); mp.oncost = mp.cost * (1 + mp.up);  // right; markup on cost (wrong)
  mp.vconprice = mp.vc / (1 - mp.up); mp.less = mp.cost * (1 - mp.up);    // variable cost only; subtracting the markup (wrong)
  // pr1-2: break-even in sales dollars.
  mp.bp = 80; mp.bvc = 50; mp.bfixed = 90000;
  mp.bcm = mp.bp - mp.bvc; mp.bcmr = mp.bcm / mp.bp; mp.beu = mp.bfixed / mp.bcm; mp.bed = mp.bfixed / mp.bcmr;
  mp.bevr = mp.bfixed / (mp.bvc / mp.bp); mp.bevc = mp.beu * mp.bvc;      // wrong: divides by the variable cost ratio; units × variable cost
  // pr1-3: a launch at a skim price or a penetration price.
  mp.lvc = 30; mp.skimp = 100; mp.skimq = 4000; mp.penp = 55; mp.penq = 10000;
  mp.skimcm = mp.skimq * (mp.skimp - mp.lvc); mp.pencm = mp.penq * (mp.penp - mp.lvc);
  mp.penrev = mp.penp * mp.penq; mp.penvc = mp.penq * mp.lvc; mp.penper = mp.penp - mp.lvc;
  // pr1-4: a price rise against inelastic demand.
  mp.ep0 = 80; mp.ep1 = 88; mp.eq0 = 5000; mp.eq1 = 4800;
  mp.epctp = (mp.ep1 - mp.ep0) / mp.ep0; mp.epctq = (mp.eq1 - mp.eq0) / mp.eq0; mp.el = mp.epctq / mp.epctp; mp.elabs = Math.abs(mp.el); mp.elinv = Math.abs(mp.epctp / mp.epctq);
  mp.erev0 = mp.ep0 * mp.eq0; mp.erev1 = mp.ep1 * mp.eq1; mp.erevold = mp.ep0 * mp.eq1; mp.erevflat = mp.ep1 * mp.eq0;
  // mi1-4: invitations needed for a target number of completes.
  mp.target = 300; mp.exprr = 0.15;
  mp.invites = mp.target / mp.exprr; mp.invmul = mp.target * mp.exprr; mp.invnon = mp.target / (1 - mp.exprr); mp.invadd = mp.target * (1 + mp.exprr);
  // mi1-5: a 95% range for a proportion, and the sample size that halves the margin.
  mp.n = 600; mp.yes = 240; mp.inv = 3000;
  mp.p = mp.yes / mp.n; mp.se = Math.sqrt(mp.p * (1 - mp.p) / mp.n); mp.moe = 1.96 * mp.se;
  mp.lo = mp.p - mp.moe; mp.hi = mp.p + mp.moe;
  mp.loz = mp.p - mp.se; mp.hiz = mp.p + mp.se;                           // wrong: leaves out the 1.96
  mp.moeinv = 1.96 * Math.sqrt(mp.p * (1 - mp.p) / mp.inv); mp.loinv = mp.p - mp.moeinv; mp.hiinv = mp.p + mp.moeinv;   // wrong: n = invited
  mp.lo2 = mp.p - 2 * mp.moe; mp.hi2 = mp.p + 2 * mp.moe;                 // wrong: doubles the margin
  mp.hn = 100; mp.hmoe = 1.96 * Math.sqrt(mp.p * (1 - mp.p) / mp.hn); mp.hhalf = mp.hmoe / 2;
  mp.hn4 = mp.hn * 4; mp.hn2 = mp.hn * 2; mp.hnr2 = mp.hn * Math.SQRT2; mp.hn16 = mp.hn * 16;
  // Phase 3b additions (cn1-5, Kristen Nov 29): cost per thousand impressions for an invented display campaign.
  const mc = { spend: 9000, imps: 1200000 };
  mc.cpm = mc.spend / mc.imps * 1000;                                     // right: cost per thousand impressions
  mc.cpi = mc.spend / mc.imps; mc.cph = mc.spend / mc.imps * 100; mc.cpmil = mc.spend / mc.imps * 1e6;   // wrong: per impression, per hundred, per million
  mc.kimps = mc.imps / 1000;                                              // impressions in thousands
  // Phase 4a (Chief Revenue Officer lane; invented examples). ar1: board target to bookings, capacity, stretch, phasing.
  const cr = { start: 50000000, end: 65000000, churn: 5000000, expsh: 0.35, renbase: 42000000 };
  cr.net = cr.end - cr.start; cr.gross = cr.net + cr.churn; cr.exp = cr.gross * cr.expsh; cr.newlogo = cr.gross - cr.exp;
  cr.renewed = cr.renbase - cr.churn; cr.renrate = cr.renewed / cr.renbase; cr.growth = cr.net / cr.start; cr.churnpct = cr.churn / cr.start;
  cr.newnet = cr.net * (1 - cr.expsh);                                     // wrong: splits net new, forgetting churn
  cr.aes = 18; cr.prod = 650000; cr.leavers = 3; cr.hires = 8; cr.hireyr = 0.45;
  cr.ramped = cr.aes * cr.prod; cr.leaveloss = cr.leavers * 0.5 * cr.prod; cr.hireadd = cr.hires * cr.hireyr * cr.prod;
  cr.cap = cr.ramped - cr.leaveloss + cr.hireadd; cr.capgap = cr.cap - cr.newlogo;
  cr.capnoattr = cr.ramped + cr.hireadd; cr.capfull = (cr.aes + cr.hires) * cr.prod;   // wrong: ignores leavers; hires at full output
  cr.stretch = 0.15; cr.stplan = cr.newlogo * (1 + cr.stretch); cr.stgap = cr.stplan - cr.cap;
  cr.sthires = Math.ceil(cr.stgap / (cr.hireyr * cr.prod)); cr.sthiresw = Math.ceil(cr.stgap / cr.prod);   // right; wrong (hires at full output)
  cr.cushion = 0.20; cr.quota = cr.newlogo * (1 + cr.cushion);
  cr.q1s = 0.15; cr.q2s = 0.22; cr.q3s = 0.25; cr.q4s = 0.38;
  cr.q1 = cr.newlogo * cr.q1s; cr.q2 = cr.newlogo * cr.q2s; cr.q3 = cr.newlogo * cr.q3s; cr.q4 = cr.newlogo * cr.q4s; cr.h2 = cr.q3s + cr.q4s;
  cr.even = cr.newlogo / 4; cr.q1act = 2000000; cr.q1even = cr.q1act / cr.even; cr.q1phase = cr.q1act / cr.q1;
  // ue1: segment against blended efficiency (Dry Run's definitions: payback on prior-quarter S&M and gross margin; magic number
  // = new ARR / prior-quarter S&M; burn multiple = net burn / net new ARR; Rule of 40 = ARR growth + FCF margin).
  cr.smbs = 720000; cr.smba = 1000000; cr.ents = 2250000; cr.enta = 1125000; cr.gm = 0.80;
  cr.smbpb = cr.smbs / cr.smba / cr.gm * 12; cr.entpb = cr.ents / cr.enta / cr.gm * 12;
  cr.blpb = (cr.smbs + cr.ents) / (cr.smba + cr.enta) / cr.gm * 12;
  cr.smbmn = cr.smba / cr.smbs; cr.entmn = cr.enta / cr.ents; cr.blmn = (cr.smba + cr.enta) / (cr.smbs + cr.ents);
  cr.blpbavg = (cr.smbpb + cr.entpb) / 2;                                   // wrong: averages the two paybacks
  cr.entpbnogm = cr.ents / cr.enta * 12; cr.entpbxgm = cr.ents / cr.enta * cr.gm * 12;   // wrong: no margin; multiplies by margin
  cr.gm2 = 0.70; cr.entpbgm = cr.ents / cr.enta / cr.gm2 * 12; cr.px = 0.10; cr.entpbpx = cr.ents / (cr.enta * (1 + cr.px)) / cr.gm * 12;
  cr.arrstart = 40000000; cr.grossnew = 13000000; cr.churned = 3000000; cr.burn = 12000000;
  cr.netnew = cr.grossnew - cr.churned; cr.bm = cr.burn / cr.netnew; cr.bmgross = cr.burn / cr.grossnew; cr.bminv = cr.netnew / cr.burn;
  cr.arrgrowth = cr.netnew / cr.arrstart;
  cr.ag = 0.50; cr.af = -0.15; cr.bg = 0.20; cr.bf = 0.25; cr.ar40 = cr.ag + cr.af; cr.br40 = cr.bg + cr.bf; cr.ar40w = cr.ag - cr.af;
  cr.mspend = 4000000; cr.marr = 1500000; cr.mbm = cr.mspend / cr.marr; cr.mmn = cr.marr / cr.mspend; cr.blgap = cr.blpb - 18;
  // Phase 4b Craft packets RT-1..3 (Halyard Analytics, invented). Keys start a (RT-1), b (RT-2), c (RT-3).
  const rt = {};
  // RT-1: week 7 of 13. Pipeline by stage (deals, value, historical rate of closing this quarter from week 7).
  Object.assign(rt, { aT: 1500000, aClosed: 420000, aWeek: 7, aWeeks: 13, aCommit: 560000, aBest: 380000,
    aDn: 14, aDv: 980000, aDr: 0.08, aSn: 9, aSv: 760000, aSr: 0.22, aPn: 6, aPv: 640000, aPr: 0.45, aNn: 4, aNv: 420000, aNr: 0.70,
    aL1n: 3, aL1v: 180000, aL2n: 2, aL2v: 120000, aKes: 210000, aPine: 150000, aArb: 180000, aArbDisc: 0.35, aDeskMax: 0.20, aSab: 140000, aQuill: 90000 });
  rt.aLeft = rt.aWeeks - rt.aWeek;
  rt.aGap = rt.aT - rt.aClosed;
  rt.aOpenN = rt.aDn + rt.aSn + rt.aPn + rt.aNn; rt.aOpen = rt.aDv + rt.aSv + rt.aPv + rt.aNv;
  rt.aDw = rt.aDv * rt.aDr; rt.aSw = rt.aSv * rt.aSr; rt.aPw = rt.aPv * rt.aPr; rt.aNw = rt.aNv * rt.aNr;
  rt.aW = rt.aDw + rt.aSw + rt.aPw + rt.aNw; rt.aExp = rt.aClosed + rt.aW; rt.aExpPct = rt.aExp / rt.aT; rt.aMiss = rt.aT - rt.aExp;
  rt.aLow = rt.aClosed + rt.aCommit; rt.aHigh = rt.aLow + rt.aBest; rt.aLowShort = rt.aT - rt.aLow; rt.aHighShort = rt.aT - rt.aHigh;
  rt.aLostN = rt.aL1n + rt.aL2n; rt.aLostV = rt.aL1v + rt.aL2v; rt.aLostW = rt.aL1v * rt.aPr + rt.aL2v * rt.aNr;   // the planted error
  rt.aDeck = rt.aExp + rt.aLostW; rt.aDeckPct = rt.aDeck / rt.aT;
  rt.aCovWrong = rt.aOpen / rt.aT; rt.aCovRight = rt.aOpen / rt.aGap;                                              // deck: full target; right: to go
  rt.aEarly = rt.aDv + rt.aSv; rt.aEarlyShare = rt.aEarly / rt.aOpen; rt.aEarlyW = rt.aDw + rt.aSw; rt.aLateW = rt.aPw + rt.aNw;
  rt.aCommitNoKes = rt.aLow - rt.aKes;
  rt.aArbNet = rt.aArb * (1 - rt.aArbDisc); rt.aArbGive = rt.aArb - rt.aArbNet;
  rt.aPull = rt.aSab + rt.aQuill; rt.aHighPull = rt.aHigh + rt.aPull; rt.aLowPull = rt.aLow + rt.aPull;
  // RT-2: board target to bookings by motion, capacity with ramp (0/40/80/100% by quarter) and mid-year leavers.
  Object.assign(rt, { bStart: 30000000, bEnd: 39000000, bChurn: 3600000, bExpSh: 0.40, bAes: 10, bQuota: 800000, bAtt: 0.75,
    bLeavers: 2, bH1: 4, bH3: 2, bR1: 0, bR2: 0.40, bR3: 0.80, bR4: 1, bOte: 200000, bAtt2: 0.80, bPrice: 0.05 });
  rt.bNet = rt.bEnd - rt.bStart; rt.bGrowth = rt.bNet / rt.bStart; rt.bChurnPct = rt.bChurn / rt.bStart;
  rt.bGross = rt.bNet + rt.bChurn; rt.bExp = rt.bGross * rt.bExpSh; rt.bNew = rt.bGross - rt.bExp;
  rt.bNewSh = 1 - rt.bExpSh; rt.bNewWrong = rt.bNet * (1 - rt.bExpSh); rt.bNewUnder = rt.bNew - rt.bNewWrong;                               // planted: splits net new
  rt.bProd = rt.bQuota * rt.bAtt; rt.bProdQ = rt.bProd / 4;
  rt.bH1yr = (rt.bR1 + rt.bR2 + rt.bR3 + rt.bR4) / 4; rt.bH3yr = (rt.bR1 + rt.bR2) / 4;
  rt.bRamped = rt.bAes * rt.bProd; rt.bLeaveLoss = rt.bLeavers * 0.5 * rt.bProd;
  rt.bH1add = rt.bH1 * rt.bH1yr * rt.bProd; rt.bH3add = rt.bH3 * rt.bH3yr * rt.bProd;
  rt.bCap = rt.bRamped - rt.bLeaveLoss + rt.bH1add + rt.bH3add; rt.bGap = rt.bNew - rt.bCap; rt.bRre = rt.bCap / rt.bProd;
  rt.bHeads = rt.bAes - rt.bLeavers + rt.bH1 + rt.bH3;
  rt.bCapWrong = (rt.bAes + rt.bH1 + rt.bH3) * rt.bProd; rt.bCushWrong = rt.bCapWrong - rt.bNewWrong;           // planted: hires at full output
  // quarterly capacity in ramped-rep equivalents (leavers go at the end of quarter 2)
  rt.bQ1 = (rt.bAes + rt.bH1 * rt.bR1) * rt.bProdQ;
  rt.bQ2 = (rt.bAes + rt.bH1 * rt.bR2) * rt.bProdQ;
  rt.bQ3 = (rt.bAes - rt.bLeavers + rt.bH1 * rt.bR3 + rt.bH3 * rt.bR1) * rt.bProdQ;
  rt.bQ4 = (rt.bAes - rt.bLeavers + rt.bH1 * rt.bR4 + rt.bH3 * rt.bR2) * rt.bProdQ;
  rt.bH1cap = rt.bQ1 + rt.bQ2; rt.bH1share = rt.bH1cap / rt.bCap; rt.bEven = rt.bNew / 4; rt.bQ1short = rt.bEven - rt.bQ1;
  rt.bPerHire = rt.bH1yr * rt.bProd; rt.bExtra = Math.ceil(rt.bGap / rt.bPerHire); rt.bExtraWrong = Math.ceil(rt.bGap / rt.bProd);
  rt.bExtraAdd = rt.bExtra * rt.bPerHire; rt.bExtraCost = rt.bExtra * rt.bOte; rt.bExtraSpare = rt.bExtraAdd - rt.bGap;
  rt.bProd2 = rt.bQuota * rt.bAtt2; rt.bProdLift = rt.bRre * (rt.bProd2 - rt.bProd);
  rt.bPriceAdd = rt.bCap * rt.bPrice;
  rt.bExpNew = rt.bExp + rt.bGap; rt.bExpUp = rt.bGap / rt.bExp;
  // RT-3: comp redesign. Old plan, the draft plans for hunters and account managers, expected attainment by rep.
  Object.assign(rt, { cAes: 16, cHunt: 10, cAm: 6, cOldOte: 200000, cOldVar: 0.50, cOldQuota: 800000, cAccel: 2, cKick: 0.01,
    cRenewed: 13500000, cHOte: 200000, cHVar: 0.50, cHQuota: 900000, cMOte: 160000, cMVar: 0.30, cMQuota: 600000, cBudget: 0.26,
    cDrawPct: 0.60, cInFlight: 90 });
  rt.cOldTi = rt.cOldOte * rt.cOldVar; rt.cOldRate = rt.cOldTi / rt.cOldQuota; rt.cKickPaid = rt.cRenewed * rt.cKick;
  rt.cHBase = rt.cHOte * (1 - rt.cHVar); rt.cHTi = rt.cHOte * rt.cHVar; rt.cHRate = rt.cHTi / rt.cHQuota; rt.cHRatio = rt.cHQuota / rt.cHOte;
  rt.cMBase = rt.cMOte * (1 - rt.cMVar); rt.cMTi = rt.cMOte * rt.cMVar; rt.cMRate = rt.cMTi / rt.cMQuota; rt.cMRatio = rt.cMQuota / rt.cMOte;
  const inc = (ti, att) => att <= 1 ? ti * att : ti * (1 + rt.cAccel * (att - 1));   // straight line to quota, accelerator above
  const hunt = [[3, 0.60], [4, 0.90], [2, 1.20], [1, 1.60]], am = [[2, 0.70], [3, 1.00], [1, 1.30]];
  hunt.forEach(([n, at], i) => { rt['cHn' + i] = n; rt['cHa' + i] = at; rt['cHp' + i] = rt.cHBase + inc(rt.cHTi, at); });
  am.forEach(([n, at], i) => { rt['cMn' + i] = n; rt['cMa' + i] = at; rt['cMp' + i] = rt.cMBase + inc(rt.cMTi, at); });
  rt.cHPay = hunt.reduce((s, [n, at]) => s + n * (rt.cHBase + inc(rt.cHTi, at)), 0);
  rt.cHBook = hunt.reduce((s, [n, at]) => s + n * at * rt.cHQuota, 0);
  rt.cMPay = am.reduce((s, [n, at]) => s + n * (rt.cMBase + inc(rt.cMTi, at)), 0);
  rt.cMBook = am.reduce((s, [n, at]) => s + n * at * rt.cMQuota, 0);
  rt.cHAtt = rt.cHBook / (rt.cHunt * rt.cHQuota); rt.cMAtt = rt.cMBook / (rt.cAm * rt.cMQuota);
  rt.cHCos = rt.cHPay / rt.cHBook; rt.cMCos = rt.cMPay / rt.cMBook;
  rt.cPay = rt.cHPay + rt.cMPay; rt.cBook = rt.cHBook + rt.cMBook; rt.cCos = rt.cPay / rt.cBook;
  rt.cCosDraft = (rt.cPay + rt.cKickPaid) / rt.cBook; rt.cRoom = rt.cBudget * rt.cBook - rt.cPay; rt.cOver = rt.cKickPaid - rt.cRoom;
  rt.cHQtrTi = rt.cHTi / 4; rt.cDraw = rt.cHQtrTi * rt.cDrawPct; rt.cDrawMax = rt.cDraw * rt.cHunt; rt.cLowQ = rt.cHQtrTi * rt.cHa0;   // quarter-1 incentive at the lowest expected attainment
  // Phase 4b role-plays RTL-1..4 (Halyard Analytics, invented; inputs from .scratch/rl-numbers.md).
  const rl = { f1plan: 2000000, f1week: 10, f1weeks: 13, f1closed: 1150000, f1aldine: 300000, f1kestrel: 200000, f1best: 600000, f1corvane: 250000, f1cfo: 1600000,
    f1slipA: 200000, f1slipB: 150000,
    d2amt: 240000, d2slips: 2, d2weeks: 5, d2review: 6, d2disc: 0.25, d2band: 0.10,
    r3seats: 200, r3price: 900, r3active: 120, r3floor: 170, r3days: 60, r3comp: 0.30, r3target: 0.15,
    l4sla: 24,
    // RTL-4 leads by source: MQLs, never contacted, opportunities. Totals are summed from these rows.
    l4demoM: 120, l4demoN: 6, l4demoO: 24, l4webM: 240, l4webN: 54, l4webO: 6, l4contM: 180, l4contN: 50, l4contO: 12, l4evtM: 60, l4evtN: 10, l4evtO: 6 };
  rl.f1commit = rl.f1aldine + rl.f1kestrel; rl.f1slipped = rl.f1slipA + rl.f1slipB;
  rl.l4mqls = rl.l4demoM + rl.l4webM + rl.l4contM + rl.l4evtM; rl.l4never = rl.l4demoN + rl.l4webN + rl.l4contN + rl.l4evtN; rl.l4opps = rl.l4demoO + rl.l4webO + rl.l4contO + rl.l4evtO;
  if (rl.l4mqls !== 600 || rl.l4never !== 120 || rl.l4opps !== 48) throw new Error('rl: RTL-4 source rows do not total 600 MQLs, 120 never contacted, 48 opportunities');
  for (const x of ['demo', 'web', 'cont', 'evt']) rl['l4' + x + 'Rate'] = rl['l4' + x + 'O'] / (rl['l4' + x + 'M'] - rl['l4' + x + 'N']);
  rl.f1commitF = rl.f1closed + rl.f1commit; rl.f1gap = rl.f1plan - rl.f1commitF; rl.f1hi = rl.f1commitF + rl.f1corvane; rl.f1gapHi = rl.f1plan - rl.f1hi;
  rl.d2net = rl.d2amt * (1 - rl.d2disc);
  rl.r3arr = rl.r3seats * rl.r3price; rl.r3floorArr = rl.r3floor * rl.r3price; rl.r3cut = 1 - rl.r3floor / rl.r3seats; rl.r3use = rl.r3active / rl.r3seats;
  rl.l4worked = rl.l4mqls - rl.l4never; rl.l4allRate = rl.l4opps / rl.l4mqls; rl.l4oppRate = rl.l4opps / rl.l4worked; rl.l4neverRate = rl.l4never / rl.l4mqls;
  return { r, w, t, a, g, b, c, rr, qo, o, ic, dr, ss, lf, sl, dp, mx, pl, dk, cs, mk, mp, mc, cr, rt, rl, d1, d2, d3, d4, d5, d6, d7, d8 };
}
function flat(o, pre, out) {
  out = out || {};
  for (const k in o) { const key = pre ? pre + '.' + k : k; if (o[k] && typeof o[k] === 'object') flat(o[k], key, out); else out[key] = o[k]; }
  return out;
}
const group = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
function fmt(v, f) {
  if (typeof v === 'string') return v;
  if (f === '$') return '$' + group(Math.round(v).toString());
  if (f === '$k') return '$' + group(Math.round(v / 1000).toString()) + 'K';
  if (f === '$m') return '$' + (v / 1e6).toFixed(1) + 'M';
  const pct = /^%(\d)$/.exec(f || ''); if (pct) return (v * 100).toFixed(+pct[1]) + '%';
  const x = /^x(\d)$/.exec(f || ''); if (x) return v.toFixed(+x[1]) + 'x';
  const d = /^(\d)$/.exec(f || ''); if (!d) throw new Error('bad format ' + f);
  const s = v.toFixed(+d[1]), parts = s.split('.'); return group(parts[0]) + (parts[1] ? '.' + parts[1] : '');
}
// Replaces {{key|format}}. An unknown key or format is an error, so a typo never reaches the page.
function fill(text, FL) {
  return String(text).replace(/\{\{([a-z0-9.]+)(?:\|([^}]+))?\}\}/gi, (m, k, f) => { if (!(k in FL)) throw new Error('unknown number ' + m); return fmt(FL[k], f || '0'); });
}
module.exports = { compute, flat, fill, fmt };
