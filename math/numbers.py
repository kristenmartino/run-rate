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
    return out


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
