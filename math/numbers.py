"""Independent Python twin of math/numbers.js: the numbers the Phase 1 decks print. Prints a flat JSON map."""
import json


def values():
    out = {}
    # fc1-1 rollups: Open Pipeline = Pipeline + Best Case + Commit; Commit Forecast = Commit + Closed;
    # Best Case Forecast = Best Case + Commit + Closed.
    closed, commit, best, pipe = 300000, 250000, 150000, 400000
    out.update({"r.closed": closed, "r.commit": commit, "r.best": best, "r.pipe": pipe,
                "r.openPipe": pipe + best + commit, "r.commitF": closed + commit, "r.bestF": closed + commit + best,
                "r.all": closed + commit + best + pipe})
    # fc1-2 stage-weighted expected value
    deals = [("a", 300000, 0.10), ("b", 200000, 0.40), ("c", 150000, 0.60), ("d", 100000, 0.90)]
    total = 0
    ev = 0.0
    for key, amt, p in deals:
        out["w." + key] = amt
        out["w.p" + key] = p
        total += amt
        ev += amt * p
    out.update({"w.total": total, "w.ev": ev, "w.evEarly": total * 0.10, "w.share": ev / total, "w.avg": total / 4})
    # fc1-4 four views
    rep, mgr, c, b, p = 820000, 700000, 400000, 300000, 600000
    out.update({"t.repRoll": rep, "t.mgrRoll": mgr, "t.commit": c, "t.best": b, "t.pipe": p,
                "t.wc": 0.90, "t.wb": 0.50, "t.wp": 0.15, "t.catEv": c * 0.90 + b * 0.50 + p * 0.15, "t.gap": rep - mgr,
                "t.sum": c + b + p, "t.catEvK": c * 0.9 + b * 0.7 + p * 0.3})
    # fc1-6 one call's miss
    called, actual = 700000, 630000
    out.update({"a.called": called, "a.actual": actual, "a.miss": called - actual, "a.missPct": (called - actual) / actual,
                "a.missOfCall": (called - actual) / called, "a.ratio": actual / called, "a.over": called / actual})
    # rc1-3 to-go coverage
    plan, start_pipe, done, open_pipe = 1000000, 3000000, 400000, 1500000
    out.update({"g.plan": plan, "g.startPipe": start_pipe, "g.closed": done, "g.openPipe": open_pipe,
                "g.start": start_pipe / plan, "g.left": plan - done, "g.toGo": open_pipe / (plan - done),
                "g.ofPlan": open_pipe / plan, "g.ofClosed": open_pipe / done})
    # rc1-5 ARR leaky bucket
    s0, add, churn = 10000000, 2400000, 900000
    out.update({"b.start": s0, "b.add": add, "b.churn": churn, "b.end": s0 + add - churn, "b.allAdd": s0 + add + churn,
                "b.noChurn": s0 + add, "b.netOnly": add - churn})
    # ---- Phase 2a
    # tq1-1 capacity: reps x quota x attainment
    reps, quota, att, target = 12, 900000, 0.70, 8000000
    cap = reps * quota * att
    out.update({"c.reps": reps, "c.quota": quota, "c.att": att, "c.target": target, "c.quotaSum": reps * quota,
                "c.cap": cap, "c.gap": target - cap, "c.noAtt": reps * quota - target, "c.perRep": quota * att,
                "c.addReps": -(-(target - cap) // (quota * att))})
    # tq1-2 ramped-rep equivalents: list every rep with this quarter's share
    shares = [1.0] * 10 + [0.0] * 4 + [0.4] * 3 + [0.8] * 2
    out.update({"rr.ramped": 10, "rr.newHires": 4, "rr.newPct": 0, "rr.secondQ": 3, "rr.secondPct": 0.4,
                "rr.thirdQ": 2, "rr.thirdPct": 0.8, "rr.leavers": 1, "rr.rre": sum(shares), "rr.heads": len(shares),
                "rr.afterLeave": sum(shares) - 1})
    # tq1-3 quota-to-OTE
    out.update({"qo.quota": 900000, "qo.ote": 180000, "qo.ratio": 900000 / 180000, "qo.inv": 180000 / 900000,
                "qo.bgQuota": 960000, "qo.bgOte": 200000, "qo.bgDiv": 960000 / 200000})
    # tq1-5 over-assignment
    need = 8000000 / 0.80
    out.update({"o.target": 8000000, "o.expAtt": 0.80, "o.reps": 10, "o.quotaNeeded": need, "o.factor": need / 8000000,
                "o.perRep": need / 10, "o.even": 8000000 / 10})
    # ic1: one rep's plan, built as a schedule of rates
    ote, var_share, q = 180000, 0.40, 900000
    tgt = ote * var_share
    rate = tgt / q

    def incentive(bookings, accel):
        return min(bookings, q) * rate + max(0, bookings - q) * rate * accel
    big = incentive(2.50 * q, 2)
    out.update({"ic.ote": ote, "ic.varShare": var_share, "ic.quota": q, "ic.accel": 2, "ic.att": 1.20, "ic.capMult": 2,
                "ic.bigAtt": 2.50, "ic.deal": 50000, "ic.split": 0.60, "ic.splitDeal": 300000,
                "ic.base": ote - tgt, "ic.target": tgt, "ic.rate": rate, "ic.over": 0.20 * q,
                "ic.overPay": incentive(1.20 * q, 2) - tgt, "ic.pay120": (ote - tgt) + incentive(1.20 * q, 2),
                "ic.pay120flat": (ote - tgt) + incentive(1.20 * q, 1), "ic.inc120": incentive(1.20 * q, 2), "ic.inc120flat": incentive(1.20 * q, 1), "ic.bigInc": big, "ic.capAmt": 2 * tgt,
                "ic.bigCapped": min(big, 2 * tgt), "ic.capCut": big - min(big, 2 * tgt), "ic.claw": 50000 * rate,
                "ic.splitA": 300000 * 0.60, "ic.splitB": 300000 * 0.40, "ic.doubleCredit": 600000})
    # recoverable draw: month by month balance
    draw, earned = 3000, [1200, 2500, 5100]
    balance = 0
    owed = []
    for m in earned[:2]:
        balance += max(0, draw - m)
        owed.append(balance)
    out.update({"dr.draw": draw, "dr.m1": 1200, "dr.m2": 2500, "dr.m3": 5100, "dr.owed1": owed[0], "dr.owed2": owed[1],
                "dr.repay3": min(balance, earned[2] - draw), "dr.left3": balance - min(balance, earned[2] - draw),
                "dr.take3": earned[2] - min(balance, earned[2] - draw), "dr.nonRec1": max(draw, earned[0]),
                "dr.nonRec3": earned[2]})
    # ss1 cost to serve
    field, inside = 300000 / 40, 150000 / 150
    out.update({"ss.fieldCost": 300000, "ss.fieldAccts": 40, "ss.insideCost": 150000, "ss.insideAccts": 150, "ss.acv": 12500,
                "ss.field": field, "ss.inside": inside, "ss.ratio": field / inside, "ss.fieldShare": field / 12500,
                "ss.insideShare": inside / 12500})
    # Phase 2b, written separately from the JS: funnel as a list of stage counts, rates from neighbours.
    stages = [("leads", 2000), ("mql", 400), ("sal", 240), ("sql", 120), ("won", 30)]
    for k, v in stages:
        out["lf." + k] = v
    rates = [b[1] / a[1] for a, b in zip(stages, stages[1:])]
    for name, r in zip(["mqlRate", "salRate", "sqlRate", "wonRate"], rates):
        out["lf." + name] = r
    prod = 1.0
    for r in rates:
        prod *= r
    out.update({"lf.leadToWon": stages[-1][1] / stages[0][1], "lf.chain": prod, "lf.rejected": 400 - 240, "lf.rejRate": (400 - 240) / 400})
    out.update({"sl.mqls": 300, "sl.inSla": 228, "sl.never": 18, "sl.rate": 228 / 300, "sl.late": 300 - 18 - 228, "sl.neverRate": 18 / 300})
    out.update({"dp.contacts": 12000, "dp.dupes": 600, "dp.rate": 600 / 12000})
    shares_w = [0.3, 0.3, 0.3] + [0.1 / 2] * 2
    shares_u = [0.4, 0.4] + [0.2 / 3] * 3
    out.update({"mx.amount": 60000, "mx.n": 5, "mx.half": 7, "mx.days": 14, "mx.wAnchor": 60000 * shares_w[0], "mx.wOther": 60000 * shares_w[3],
                "mx.uAnchor": 60000 * shares_u[0], "mx.uOther": 60000 * shares_u[2], "mx.linear": 60000 / 5, "mx.decayW": 0.5 ** (14 / 7)})
    gap = 24000000 - 21600000
    out.update({"pl.target": 24000000, "pl.capacity": 21600000, "pl.perRep": 800000, "pl.gap": gap, "pl.gapPct": gap / 24000000,
                "pl.reps": -(-gap // 800000)})
    years = [80000, 100000, 120000]
    out.update({"dk.list": 100000, "dk.disc": 0.22, "dk.y1": years[0], "dk.y2": years[1], "dk.y3": years[2], "dk.net": 100000 - 100000 * 0.22,
                "dk.tcv": sum(years), "dk.acv": sum(years) / len(years), "dk.y1Disc": (sum(years) / len(years) - years[0]) / (sum(years) / len(years))})
    # Drills, written separately: segment tables as dicts, sums with sum(), rates in a loop.
    seg = {"2": {"s": (100, 20), "m": (60, 21), "e": (40, 19)}, "3": {"s": (340, 58), "m": (60, 20), "e": (40, 18)}}
    for q, rows in seg.items():
        tc = sum(c for c, _ in rows.values())
        tw = sum(w for _, w in rows.values())
        rows_t = dict(rows, t=(tc, tw))
        for g, (c, w) in rows_t.items():
            out["d1.%s%sc" % (g, q)] = c
            out["d1.%s%sw" % (g, q)] = w
            out["d1.%s%sr" % (g, q)] = w / c
    mixed = sum(seg["2"][g][0] * (seg["3"][g][1] / seg["3"][g][0]) for g in "sme") / out["d1.t2c"]
    mixed2 = sum(seg["3"][g][0] * (seg["2"][g][1] / seg["2"][g][0]) for g in "sme") / out["d1.t3c"]
    out.update({"d1.mixed2": mixed2, "d1.mixEffect2": 100 * (out["d1.t2r"] - mixed2), "d1.rateEffect2": 100 * (mixed2 - out["d1.t3r"])})
    out.update({"d1.drop": 100 * (out["d1.t2r"] - out["d1.t3r"]), "d1.mixed": mixed, "d1.rateEffect": 100 * (out["d1.t2r"] - mixed),
                "d1.mixEffect": 100 * (mixed - out["d1.t3r"]), "d1.smb2": 100 / out["d1.t2c"], "d1.smb3": 340 / out["d1.t3c"]})
    q2 = {"mql": 1000, "sal": 600, "opp": 150, "pipe": 3000000}
    q3 = {"mql": 1400, "sal": 610, "opp": 152, "pipe": 3040000}
    for k in q2:
        out["d2.%s2" % k] = q2[k]
        out["d2.%s3" % k] = q3[k]
    out.update({"d2.syn": 380, "d2.synSal": 12, "d2.mqlGrowth": (q3["mql"] - q2["mql"]) / q2["mql"], "d2.pipeGrowth": (q3["pipe"] - q2["pipe"]) / q2["pipe"],
                "d2.acc2": q2["sal"] / q2["mql"], "d2.acc3": q3["sal"] / q3["mql"], "d2.synAcc": 12 / 380, "d2.coreMql3": 1400 - 380,
                "d2.coreAcc3": (610 - 12) / (1400 - 380)})
    parts = [(600000, 0.08), (700000, 0.09), (800000, 0.12), (1900000, 0.21)]
    for i, (b, a) in enumerate(parts, 1):
        out["d3.b%d" % i] = b
        out["d3.a%d" % i] = a
    book = sum(b for b, _ in parts)
    out.update({"d3.book": book, "d3.lastShare": parts[3][0] / book, "d3.avg": sum(b * a for b, a in parts) / book,
                "d3.early": sum(b * a for b, a in parts[:3]) / sum(b for b, _ in parts[:3])})
    mgr = [(1200000, 1150000), (900000, 880000), (1000000, 800000), (700000, 720000)]
    for i, (c, w) in enumerate(mgr, 1):
        out["d4.c%d" % i] = c
        out["d4.w%d" % i] = w
        out["d4.e%d" % i] = (c - w) / w
    ct, wt = sum(c for c, _ in mgr), sum(w for _, w in mgr)
    rest = [m for i, m in enumerate(mgr) if i != 2]
    out.update({"d4.ct": ct, "d4.wt": wt, "d4.tErr": (ct - wt) / wt,
                "d4.ex3": (sum(c for c, _ in rest) - sum(w for _, w in rest)) / sum(w for _, w in rest)})
    s2, s3 = [25, 30, 20, 20], [26, 31, 52, 21]
    for i in range(4):
        out["d5.p%d" % i] = s2[i]
        out["d5.n%d" % i] = s3[i]
    out.update({"d5.t2": sum(s2), "d5.t3": sum(s3), "d5.added": sum(s3) - sum(s2), "d5.neg2": s2[2], "d5.neg3": s3[2],
                "d5.negAdded": s3[2] - s2[2], "d5.negShare": (s3[2] - s2[2]) / (sum(s3) - sum(s2))})
    hours = {"in": (200, 188), "out": (100, 40)}
    n = sum(v[0] for v in hours.values())
    ok = sum(v[1] for v in hours.values())
    out.update({"d6.inN": 200, "d6.inOk": 188, "d6.outN": 100, "d6.outOk": 40, "d6.n": n, "d6.ok": ok, "d6.rate": ok / n,
                "d6.inRate": 188 / 200, "d6.outRate": 40 / 100, "d6.missOut": (100 - 40) / (n - ok)})
    items = {"future": 180000, "dup": 70000, "multi": 50000}
    out.update({"d7.crm": 4200000, "d7.bill": 3900000, "d7.gap": 300000, "d7.explained": sum(items.values()),
                "d7.left": 4200000 - 3900000 - sum(items.values())})
    for k, v in items.items():
        out["d7." + k] = v
    out.update({"d8.plan": 8000000, "d8.reps": 10, "d8.quota": 1000000, "d8.booked": 8200000, "d8.atQuota": 4, "d8.quotaSum": 10 * 1000000,
                "d8.over": (10 * 1000000 - 8000000) / 8000000, "d8.planAtt": 8200000 / 8000000, "d8.quotaAtt": 8200000 / 10000000, "d8.share": 4 / 10})
    # Phase 3a, written separately.
    scores = {"u": (80, 0.40), "sp": (60, 0.25), "se": (50, 0.20), "ex": (40, 0.15)}
    for k, (v, wt) in scores.items():
        out["cs." + k] = v
        out["cs.w" + k] = wt
    out["cs.health"] = sum(v * wt for v, wt in scores.values())
    out.update({"cs.custStart": 400, "cs.custLost": 30, "cs.logo": 30 / 400, "cs.arrStart": 2000000, "cs.arrLost": 100000, "cs.rev": 100000 / 2000000,
                "cs.cohort": 100, "cs.cohort3": 82, "cs.ret3": 0.82, "cs.left3": (100 - 82) / 100, "cs.lostN": 100 - 82, "cs.smbAcc": 1200, "cs.lowAvg": 144, "cs.smbCsm": 1200 / 144,
                "cs.entAcc": 40, "cs.highAvg": 22, "cs.entCsm": 40 / 22, "cs.upVar": 40000, "cs.upRate": 0.10, "cs.upQuota": 40000 / 0.10,
                "cs.renew": 100000, "cs.uplift": 0.07, "cs.renewNew": 100000 * 1.07})
    days = sorted([30, 45, 60, 25])
    out.update({"cs.t1": 30, "cs.t2": 45, "cs.t3": 60, "cs.t4": 25, "cs.ttvAvg": sum(days) / len(days), "cs.ttvMed": (days[1] + days[2]) / 2})
    kept = 1.0
    for _ in range(12):
        kept *= 0.95
    out.update({"cs.mo": 0.05, "cs.yr": 1 - kept, "cs.naive": 0.60, "cs.kept": kept})
    import math
    out.update({"cs.smbNeed": math.ceil(1200 / 144), "cs.smbFloor": math.floor(1200 / 144), "cs.smbWrong": math.ceil(1200 / 22), "cs.entNeed": math.ceil(40 / 22),
                "cs.arrCsm": 1400000, "cs.arrTop": 4200000, "cs.book": 4800000, "cs.bookMed": math.ceil(4.8 / 1.4), "cs.bookTop": math.ceil(4.8 / 4.2),
                "cs.bookFloor": math.floor(4.8 / 1.4), "cs.bookSlip": math.ceil(4.8 / 0.14), "cs.midAvg": 49})
    out.update({"cs.ttvSum": sum(days), "cs.simple": sum(v for v, _ in scores.values()) / len(scores), "cs.upMul": 40000 * 0.10,
                "cs.upAdd": 40000 + 400000, "cs.upliftF": 1.07, "cs.renDown": 100000 * 0.93, "cs.renTenth": 100000 * 1.007, "cs.renTen": 100000 * 1.7})
    # Phase 3b, written separately: exact fractions for the pricing and campaign arithmetic.
    from fractions import Fraction as Fr
    vc, fixed, plan, up = 70, 120000, 12000, Fr(1, 4)
    full = vc + Fr(fixed, plan)
    price_cp = full + full * up
    m = {"vc": vc, "fixed": fixed, "plan": plan, "mkup": 0.25, "price": 100, "p0": 100, "p1": 90, "q0": 1000, "q1": 1250,
         "skimP": 200, "skimQ": 3000, "penP": 120, "penQ": 7000, "cost": full, "cpPrice": price_cp, "mkAmt": price_cp - full,
         "onPrice": (price_cp - full) / price_cp, "priceOnPrice": full / (1 - up), "cpVar": vc + vc * up}
    unit_margin = 100 - vc
    be_units = Fr(fixed, unit_margin)
    m.update({"cm": unit_margin, "cmr": Fr(unit_margin, 100), "beU": be_units, "beD": be_units * 100,
              "beP": Fr(fixed, 100), "beV": Fr(fixed, vc), "beDv": be_units * vc})
    dq, dp = Fr(1250 - 1000, 1000), Fr(90 - 100, 100)
    m.update({"pctQ": dq, "pctP": dp, "el": dq / dp, "elAbs": abs(dq / dp), "elInv": abs(dp / dq),
              "rev0": 100 * 1000, "rev1": 90 * 1250, "revChg": 90 * 1250 - 100 * 1000})
    launches = {"skim": (200, 3000), "pen": (120, 7000)}
    for k, (p, q) in launches.items():
        m[k + "Rev"] = p * q
        m[k + "Cm"] = sum([p - vc] * q)
        m[k + "Per"] = p - vc
    sent, done, yes = 2000, 360, 126
    p_hat = Fr(yes, done)
    var = float(p_hat * (1 - p_hat))
    moe = 1.96 * (var / done) ** 0.5
    m.update({"sent": sent, "done": done, "yes": yes, "n": 400, "shS": 0.60, "shM": 0.30, "shE": 0.10,
              "rr": Fr(done, sent), "rrWrong": Fr(done, sent - done), "prop": p_hat, "propWrong": Fr(yes, sent),
              "moe": moe, "moeBig": 1.96 * (var / sent) ** 0.5, "lo": float(p_hat) - moe, "hi": float(p_hat) + moe,
              "nS": 400 * Fr(6, 10), "nM": 400 * Fr(3, 10), "nE": 400 * Fr(1, 10), "nEq": Fr(400, 3)})
    spend, imps, clicks, convs = 6000, 400000, 12000, 150
    m.update({"spend": spend, "imps": imps, "clicks": clicks, "convs": convs, "order": 300, "margin": 0.10, "sales": 20000000, "pct": 0.04,
              "ctr": Fr(clicks, imps), "cpc": Fr(spend, clicks), "cpa": Fr(spend, convs), "cvr": Fr(convs, clicks),
              "cpaWrong": Fr(clicks, convs), "cpcWrong": Fr(spend, imps), "profit": Fr(300 * 10, 100),
              "gapOrder": Fr(spend, convs) - 30, "budget": 20000000 * Fr(4, 100)})
    m.update({"budgetTenth": 20000000 * Fr(4, 1000), "budgetSlip": 20000000 * Fr(40, 100), "budgetDiv": Fr(20000000, 4),
              "costShare": full / price_cp})
    for k, v in m.items():
        out["mk." + k] = float(v)
    # Phase 3c pool, written separately: exact fractions, a cost table, and a per-unit walk for the launch.
    p = {}
    unit_vc, fixed_c, units, markup = 36, 96000, 8000, Fr(20, 100)
    unit_cost = Fr(fixed_c + unit_vc * units, units)          # total cost over planned units
    p.update({"vc": unit_vc, "fixed": fixed_c, "plan": units, "up": markup, "cost": unit_cost,
              "onprice": unit_cost / (1 - markup), "oncost": unit_cost + unit_cost * markup,
              "vconprice": Fr(unit_vc) / (1 - markup), "less": unit_cost - unit_cost * markup})
    price_b, vc_b, fixed_b = 80, 50, 90000
    units_be = Fr(fixed_b, price_b - vc_b)
    p.update({"bp": price_b, "bvc": vc_b, "bfixed": fixed_b, "bcm": price_b - vc_b, "bcmr": Fr(price_b - vc_b, price_b),
              "beu": units_be, "bed": units_be * price_b, "bevr": fixed_b * Fr(price_b, vc_b), "bevc": units_be * vc_b})
    lvc = 30
    skim_margin = sum(100 - lvc for _ in range(4000))
    pen_margin = sum(55 - lvc for _ in range(10000))
    p.update({"lvc": lvc, "skimp": 100, "skimq": 4000, "penp": 55, "penq": 10000, "skimcm": skim_margin, "pencm": pen_margin,
              "penrev": 55 * 10000, "penvc": 30 * 10000, "penper": 55 - 30})
    dpct, dq = Fr(88 - 80, 80), Fr(4800 - 5000, 5000)
    p.update({"ep0": 80, "ep1": 88, "eq0": 5000, "eq1": 4800, "epctp": dpct, "epctq": dq, "el": dq / dpct, "elabs": abs(dq / dpct),
              "elinv": abs(dpct / dq), "erev0": 80 * 5000, "erev1": 88 * 4800, "erevold": 80 * 4800, "erevflat": 88 * 5000})
    want, rate = 300, Fr(15, 100)
    p.update({"target": want, "exprr": rate, "invites": want / rate, "invmul": want * rate, "invnon": want / (1 - rate),
              "invadd": want + want * rate})
    import math as _m
    n_r, yes_r, inv_r = 600, 240, 3000
    ph = Fr(yes_r, n_r)
    se = _m.sqrt(float(ph * (1 - ph)) / n_r)
    moe_r = 1.96 * se
    moe_i = 1.96 * _m.sqrt(float(ph * (1 - ph)) / inv_r)
    hmoe = 1.96 * _m.sqrt(float(ph * (1 - ph)) / 100)
    p.update({"n": n_r, "yes": yes_r, "inv": inv_r, "p": ph, "se": se, "moe": moe_r, "lo": float(ph) - moe_r, "hi": float(ph) + moe_r,
              "loz": float(ph) - se, "hiz": float(ph) + se, "moeinv": moe_i, "loinv": float(ph) - moe_i, "hiinv": float(ph) + moe_i,
              "lo2": float(ph) - 2 * moe_r, "hi2": float(ph) + 2 * moe_r, "hn": 100, "hmoe": hmoe, "hhalf": hmoe / 2,
              "hn4": 400, "hn2": 200, "hnr2": 100 * _m.sqrt(2), "hn16": 1600})
    for k, v in p.items():
        out["mp." + k] = float(v)
    # Phase 3b additions (cn1-5), written separately: CPM as exact fractions, thousands counted by division.
    budget, views = 9000, 1200000
    per_view = Fr(budget, views)
    thousands = Fr(views, 1000)
    c = {"spend": budget, "imps": views, "cpm": Fr(budget) / thousands, "cpi": per_view, "cph": Fr(budget) / Fr(views, 100),
         "cpmil": Fr(budget) / Fr(views, 1000000), "kimps": thousands}
    for k, v in c.items():
        out["mc." + k] = float(v)
    # Phase 4a (ar1, ue1), written separately: exact fractions; capacity summed rep by rep; quarters from a list.
    from fractions import Fraction as Q
    import math as _mm
    q = {}
    arr0, arr1, lost, renewing = 50_000_000, 65_000_000, 5_000_000, 42_000_000
    exp_share = Q(35, 100)
    gross_needed = (arr1 + lost) - arr0
    expansion = gross_needed * exp_share
    new_logo = gross_needed * (1 - exp_share)
    q.update({"start": arr0, "end": arr1, "churn": lost, "expsh": exp_share, "renbase": renewing, "net": arr1 - arr0,
              "gross": gross_needed, "exp": expansion, "newlogo": new_logo, "renewed": renewing - lost,
              "renrate": Q(renewing - lost, renewing), "growth": Q(arr1 - arr0, arr0), "churnpct": Q(lost, arr0),
              "newnet": (arr1 - arr0) * (1 - exp_share)})
    per_rep, first_year = 650_000, Q(45, 100)
    reps = [Q(1)] * 15 + [Q(1, 2)] * 3 + [first_year] * 8      # 15 stay all year, 3 leave at mid-year, 8 new hires
    capacity = sum(r * per_rep for r in reps)
    q.update({"aes": 18, "prod": per_rep, "leavers": 3, "hires": 8, "hireyr": first_year, "ramped": 18 * per_rep,
              "leaveloss": 3 * per_rep / 2, "hireadd": sum([first_year * per_rep] * 8), "cap": capacity,
              "capgap": capacity - new_logo, "capnoattr": capacity + 3 * per_rep / 2, "capfull": 26 * per_rep})
    stretch_plan = new_logo * Q(115, 100)
    short = stretch_plan - capacity
    q.update({"stretch": Q(15, 100), "stplan": stretch_plan, "stgap": short,
              "sthires": -(-short // (first_year * per_rep)), "sthiresw": -(-short // per_rep),
              "cushion": Q(1, 5), "quota": new_logo * Q(6, 5)})
    shares = [Q(15, 100), Q(22, 100), Q(25, 100), Q(38, 100)]
    for i, sh in enumerate(shares, 1):
        q["q%ds" % i] = sh
        q["q%d" % i] = new_logo * sh
    q["h2"] = shares[2] + shares[3]
    even = new_logo / 4
    q.update({"even": even, "q1act": 2_000_000, "q1even": 2_000_000 / even, "q1phase": 2_000_000 / (new_logo * shares[0])})
    margin = Q(4, 5)
    seg = {"smb": (720_000, 1_000_000), "ent": (2_250_000, 1_125_000)}
    def payback(spend, arr, gm):
        return Q(spend) / arr / gm * 12
    q.update({"smbs": 720_000, "smba": 1_000_000, "ents": 2_250_000, "enta": 1_125_000, "gm": margin})
    q["smbpb"] = payback(*seg["smb"], margin)
    q["entpb"] = payback(*seg["ent"], margin)
    tot_s = sum(v[0] for v in seg.values())
    tot_a = sum(v[1] for v in seg.values())
    q["blpb"] = payback(tot_s, tot_a, margin)
    q.update({"smbmn": Q(1_000_000, 720_000), "entmn": Q(1_125_000, 2_250_000), "blmn": Q(tot_a, tot_s),
              "blpbavg": (q["smbpb"] + q["entpb"]) / 2, "entpbnogm": Q(2_250_000, 1_125_000) * 12,
              "entpbxgm": Q(2_250_000, 1_125_000) * margin * 12, "gm2": Q(7, 10), "entpbgm": payback(2_250_000, 1_125_000, Q(7, 10)),
              "px": Q(1, 10), "entpbpx": payback(2_250_000, Q(1_125_000) * Q(11, 10), margin)})
    added, churned, burned, base = 13_000_000, 3_000_000, 12_000_000, 40_000_000
    q.update({"arrstart": base, "grossnew": added, "churned": churned, "burn": burned, "netnew": added - churned,
              "bm": Q(burned, added - churned), "bmgross": Q(burned, added), "bminv": Q(added - churned, burned),
              "arrgrowth": Q(added - churned, base)})
    a_g, a_f, b_g, b_f = Q(1, 2), Q(-15, 100), Q(1, 5), Q(1, 4)
    q.update({"ag": a_g, "af": a_f, "bg": b_g, "bf": b_f, "ar40": a_g + a_f, "br40": b_g + b_f, "ar40w": a_g - a_f,
              "mspend": 4_000_000, "marr": 1_500_000, "mbm": Q(4, Q(3, 2)), "mmn": Q(3, 8)})
    q["blgap"] = q["blpb"] - 18
    for k, v in q.items():
        out["cr." + k] = float(v)
    out.update(craft_numbers())
    out.update(roleplay_numbers())
    return out


def roleplay_numbers():
    """Phase 4b role-plays RTL-1..4, written separately from the JS: exact fractions from the named inputs."""
    from fractions import Fraction as F
    plan, closed, best, corvane = 2_000_000, 1_150_000, 600_000, 250_000
    commit_deals = {"aldine": 300_000, "kestrel": 200_000}       # the two Commit deals
    slipped_deals = {"slipA": 200_000, "slipB": 150_000}         # slipped to next quarter
    commit = sum(commit_deals.values())
    commit_f = closed + commit
    amt, disc = 240_000, F(1, 4)
    seats, price, active, floor = 200, 900, 120, 170
    # RTL-4 by source: (MQLs, never contacted, opportunities)
    src = {"demo": (120, 6, 24), "web": (240, 54, 6), "cont": (180, 50, 12), "evt": (60, 10, 6)}
    mqls = sum(r[0] for r in src.values())
    never = sum(r[1] for r in src.values())
    opps = sum(r[2] for r in src.values())
    assert (mqls, never, opps) == (600, 120, 48), "RTL-4 source rows must total 600, 120, 48"
    v = {"f1plan": plan, "f1week": 10, "f1weeks": 13, "f1closed": closed, "f1commit": commit, "f1best": best,
         "f1corvane": corvane, "f1cfo": 1_600_000, "f1commitF": commit_f, "f1gap": plan - commit_f,
         "f1hi": commit_f + corvane, "f1gapHi": plan - (commit_f + corvane), "f1slipped": sum(slipped_deals.values()),
         "d2amt": amt, "d2slips": 2, "d2weeks": 5, "d2review": 6, "d2disc": disc, "d2band": F(1, 10), "d2net": amt - amt * disc,
         "r3seats": seats, "r3price": price, "r3active": active, "r3floor": floor, "r3days": 60, "r3comp": F(3, 10),
         "r3target": F(15, 100), "r3arr": seats * price, "r3floorArr": floor * price, "r3cut": F(seats - floor, seats),
         "r3use": F(active, seats),
         "l4mqls": mqls, "l4never": never, "l4opps": opps, "l4sla": 24, "l4worked": mqls - never,
         "l4allRate": F(opps, mqls), "l4oppRate": F(opps, mqls - never), "l4neverRate": F(never, mqls)}
    v.update({"f1" + k: x for k, x in commit_deals.items()})
    v.update({"f1" + k: x for k, x in slipped_deals.items()})
    for k, (m, n, o) in src.items():
        v.update({"l4" + k + "M": m, "l4" + k + "N": n, "l4" + k + "O": o, "l4" + k + "Rate": F(o, m - n)})
    return {"rl." + k: float(x) for k, x in v.items()}


def craft_numbers():
    """Phase 4b Craft packets RT-1..3, written separately: exact fractions, sums over lists of deals and reps."""
    from fractions import Fraction as F
    import math as _m
    v = {}
    # RT-1: stages as rows (name, deals, value, rate); lost deals listed one by one with their last stage.
    stages = [("D", 14, 980_000, F(8, 100)), ("S", 9, 760_000, F(22, 100)), ("P", 6, 640_000, F(45, 100)), ("N", 4, 420_000, F(70, 100))]
    rate = {s[0]: s[3] for s in stages}
    lost = [("P", 60_000)] * 3 + [("N", 60_000)] * 2
    target, won, commit, best = 1_500_000, 420_000, 560_000, 380_000
    v.update({"aT": target, "aClosed": won, "aWeek": 7, "aWeeks": 13, "aLeft": 13 - 7, "aCommit": commit, "aBest": best,
              "aL1n": sum(1 for s, _ in lost if s == "P"), "aL1v": sum(a for s, a in lost if s == "P"),
              "aL2n": sum(1 for s, _ in lost if s == "N"), "aL2v": sum(a for s, a in lost if s == "N"),
              "aKes": 210_000, "aPine": 150_000, "aArb": 180_000, "aArbDisc": F(35, 100), "aDeskMax": F(1, 5),
              "aSab": 140_000, "aQuill": 90_000})
    weighted = 0
    for name, n, val, r in stages:
        v["a%sn" % name], v["a%sv" % name], v["a%sr" % name], v["a%sw" % name] = n, val, r, val * r
        weighted += val * r
    open_val = sum(s[2] for s in stages)
    to_go = target - won
    expected = won + weighted
    lost_w = sum(a * rate[s] for s, a in lost)
    v.update({"aGap": to_go, "aOpenN": sum(s[1] for s in stages), "aOpen": open_val, "aW": weighted, "aExp": expected,
              "aExpPct": F(expected) / target, "aMiss": target - expected, "aLow": won + commit, "aHigh": won + commit + best,
              "aLowShort": target - won - commit, "aHighShort": target - won - commit - best,
              "aLostN": len(lost), "aLostV": sum(a for _, a in lost), "aLostW": lost_w, "aDeck": expected + lost_w,
              "aDeckPct": (expected + lost_w) / target, "aCovWrong": F(open_val, target), "aCovRight": F(open_val, to_go),
              "aEarly": 980_000 + 760_000, "aEarlyShare": F(980_000 + 760_000, open_val),
              "aEarlyW": v["aDw"] + v["aSw"], "aLateW": v["aPw"] + v["aNw"], "aCommitNoKes": won + commit - 210_000,
              "aArbNet": 180_000 * F(65, 100), "aArbGive": 180_000 * F(35, 100), "aPull": 230_000,
              "aHighPull": won + commit + best + 230_000, "aLowPull": won + commit + 230_000})
    # RT-2: capacity summed rep by rep over four quarters (ramp by quarter on staff; leavers gone after quarter 2).
    ramp = [F(0), F(2, 5), F(4, 5), F(1)]
    per_year, quota, att = 800_000 * F(3, 4), 800_000, F(3, 4)
    per_q = per_year / 4
    start, end_, churn, exp_share = 30_000_000, 39_000_000, 3_600_000, F(2, 5)
    gross = (end_ - start) + churn
    new_logo = gross * (1 - exp_share)
    reps = [("stay", 0)] * 8 + [("leave", 0)] * 2 + [("hire", 0)] * 4 + [("hire", 2)] * 2
    quarters = []
    for qi in range(4):
        rre = F(0)
        for kind, start_q in reps:
            if kind == "stay" or (kind == "leave" and qi < 2):
                rre += 1
            elif kind == "hire" and qi >= start_q:
                rre += ramp[qi - start_q]
        quarters.append(rre * per_q)
    cap = sum(quarters)
    hire1 = sum(ramp) / 4
    hire3 = sum(ramp[:2]) / 4
    gap = new_logo - cap
    extra = _m.ceil(gap / (hire1 * per_year))
    v.update({"bStart": start, "bEnd": end_, "bChurn": churn, "bExpSh": exp_share, "bAes": 10, "bQuota": quota, "bAtt": att,
              "bLeavers": 2, "bH1": 4, "bH3": 2, "bR1": ramp[0], "bR2": ramp[1], "bR3": ramp[2], "bR4": ramp[3],
              "bOte": 200_000, "bAtt2": F(4, 5), "bPrice": F(1, 20), "bNet": end_ - start, "bGrowth": F(end_ - start, start),
              "bChurnPct": F(churn, start), "bGross": gross, "bExp": gross * exp_share, "bNew": new_logo,
              "bNewSh": 1 - exp_share, "bNewWrong": (end_ - start) * (1 - exp_share), "bNewUnder": churn * (1 - exp_share),
              "bProd": per_year, "bProdQ": per_q, "bH1yr": hire1, "bH3yr": hire3, "bRamped": 10 * per_year,
              "bLeaveLoss": 2 * per_year / 2, "bH1add": 4 * hire1 * per_year, "bH3add": 2 * hire3 * per_year,
              "bCap": cap, "bGap": gap, "bRre": cap / per_year, "bHeads": sum(1 for k, _ in reps if k != "leave"),
              "bCapWrong": len(reps) * per_year, "bCushWrong": len(reps) * per_year - (end_ - start) * (1 - exp_share),
              "bQ1": quarters[0], "bQ2": quarters[1], "bQ3": quarters[2], "bQ4": quarters[3], "bH1cap": quarters[0] + quarters[1],
              "bH1share": (quarters[0] + quarters[1]) / cap, "bEven": new_logo / 4, "bQ1short": new_logo / 4 - quarters[0],
              "bPerHire": hire1 * per_year, "bExtra": extra, "bExtraWrong": _m.ceil(gap / per_year),
              "bExtraAdd": extra * hire1 * per_year, "bExtraCost": extra * 200_000, "bExtraSpare": extra * hire1 * per_year - gap,
              "bProd2": 800_000 * F(4, 5), "bProdLift": cap / per_year * 800_000 * (F(4, 5) - att), "bPriceAdd": cap / 20,
              "bExpNew": gross * exp_share + gap, "bExpUp": gap / (gross * exp_share)})
    # RT-3: pay built as a rate schedule per rep (rate to quota, double rate above), summed over expected attainment lists.
    def pay(ote, var_share, q, a):
        base, ti = ote * (1 - var_share), ote * var_share
        r = ti / q
        booked = q * a
        return base + r * min(booked, q) + 2 * r * max(booked - q, 0), booked
    hunters = [F(60, 100)] * 3 + [F(90, 100)] * 4 + [F(120, 100)] * 2 + [F(160, 100)]
    managers = [F(70, 100)] * 2 + [F(1)] * 3 + [F(130, 100)]
    h_ote, h_var, h_q, m_ote, m_var, m_q = 200_000, F(1, 2), 900_000, 160_000, F(3, 10), 600_000
    hp = [pay(h_ote, h_var, h_q, a) for a in hunters]
    mp = [pay(m_ote, m_var, m_q, a) for a in managers]
    for i, a in enumerate(sorted(set(hunters))):
        v["cHn%d" % i], v["cHa%d" % i], v["cHp%d" % i] = hunters.count(a), a, pay(h_ote, h_var, h_q, a)[0]
    for i, a in enumerate(sorted(set(managers))):
        v["cMn%d" % i], v["cMa%d" % i], v["cMp%d" % i] = managers.count(a), a, pay(m_ote, m_var, m_q, a)[0]
    h_pay, h_book = sum(p for p, _ in hp), sum(b for _, b in hp)
    m_pay, m_book = sum(p for p, _ in mp), sum(b for _, b in mp)
    kicker = 13_500_000 * F(1, 100)
    budget = F(26, 100)
    draw = h_ote * h_var / 4 * F(3, 5)
    v.update({"cAes": 16, "cHunt": len(hunters), "cAm": len(managers), "cOldOte": 200_000, "cOldVar": F(1, 2),
              "cOldQuota": 800_000, "cAccel": 2, "cKick": F(1, 100), "cRenewed": 13_500_000, "cHOte": h_ote, "cHVar": h_var,
              "cHQuota": h_q, "cMOte": m_ote, "cMVar": m_var, "cMQuota": m_q, "cBudget": budget, "cDrawPct": F(3, 5),
              "cInFlight": 90, "cOldTi": 100_000, "cOldRate": F(100_000, 800_000), "cKickPaid": kicker,
              "cHBase": h_ote * (1 - h_var), "cHTi": h_ote * h_var, "cHRate": h_ote * h_var / h_q, "cHRatio": F(h_q, h_ote),
              "cMBase": m_ote * (1 - m_var), "cMTi": m_ote * m_var, "cMRate": m_ote * m_var / m_q, "cMRatio": F(m_q, m_ote),
              "cHPay": h_pay, "cHBook": h_book, "cMPay": m_pay, "cMBook": m_book,
              "cHAtt": h_book / (len(hunters) * h_q), "cMAtt": m_book / (len(managers) * m_q),
              "cHCos": h_pay / h_book, "cMCos": m_pay / m_book, "cPay": h_pay + m_pay, "cBook": h_book + m_book,
              "cCos": (h_pay + m_pay) / (h_book + m_book), "cCosDraft": (h_pay + m_pay + kicker) / (h_book + m_book),
              "cRoom": budget * (h_book + m_book) - (h_pay + m_pay), "cOver": kicker - (budget * (h_book + m_book) - (h_pay + m_pay)),
              "cHQtrTi": h_ote * h_var / 4, "cDraw": draw, "cDrawMax": draw * len(hunters),
              "cLowQ": min(hunters) * h_ote * h_var / 4})
    return {"rt." + k: float(x) for k, x in v.items()}


def fmt(v, f):
    """Same formats as the JS fill: $, $k, %n, xn, n."""
    if f == "$":
        return "${:,}".format(int(round(v)))
    if f == "$m":
        return "${:.1f}M".format(v / 1e6)
    if f == "$k":
        return "${:,}K".format(int(round(v / 1000)))
    if f.startswith("%"):
        return ("{:.%df}" % int(f[1:])).format(v * 100) + "%"
    if f.startswith("x"):
        return ("{:.%df}" % int(f[1:])).format(v) + "x"
    return ("{:,.%df}" % int(f)).format(v)


if __name__ == "__main__":
    import sys
    vals = values()
    if len(sys.argv) > 1 and sys.argv[1] == "--fmt":
        req = json.loads(sys.stdin.read())
        print(json.dumps({k + "|" + f: fmt(vals[k], f) for k, f in req if k in vals}))
    else:
        print(json.dumps(vals))
