"""Independent Python twin of math/comp.js (the comp plan, RTN-3).

Written from the rules as a payout schedule: it builds each plan's incentive as a piecewise-linear function from its
three rates (low band, middle band, above quota), applies the cap, and computes clawbacks by re-running a rep's year
without the cancelled deal. Reads data/comp.json and a JSON list of plans on stdin; prints each plan's result and the
best plan within budget found by trying every combination.
"""
import itertools
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))


def schedule(d, var_pct, acc, low, cap):
    quota = d["quota"]
    target = d["ote"] * var_pct / 100.0
    base_rate = target / quota
    half = quota / 2.0
    low_rate = base_rate * low
    mid_rate = (target - half * low_rate) / half
    high_rate = base_rate * acc

    def pay(bookings):
        v = 0.0
        if bookings > 0:
            v += min(bookings, half) * low_rate
        if bookings > half:
            v += (min(bookings, quota) - half) * mid_rate
        if bookings > quota:
            v += (bookings - quota) * high_rate
        if cap is not None and v > cap * target:
            v = cap * target
        return v
    return target, pay


def evaluate(d, plan):
    o = {k: next(x for x in d["options"][k] if x["id"] == plan[k]) for k in ("mix", "acc", "low", "cap", "claw")}
    target, pay = schedule(d, o["mix"]["varPct"], o["acc"]["mult"], o["low"]["mult"], o["cap"]["mult"])
    base = d["ote"] - target
    total_pay = 0.0
    booked = 0.0
    gross = []
    for i, rep in enumerate(d["reps"]):
        b = d["quota"] * rep["att"] / 100.0
        booked += b
        v = pay(b)
        back = 0.0
        for c in d["cancels"]:
            if c["rep"] == i and c["days"] <= o["claw"]["days"]:
                back += v - pay(b - c["amount"])
        total_pay += base + v - back
        gross.append((rep["att"], base + v))
    net = booked - sum(c["amount"] for c in d["cancels"])
    gross.sort()
    top = sum(g for _, g in gross[-3:]) / 3.0
    bottom = sum(g for _, g in gross[:3]) / 3.0
    cos = total_pay / net
    return {"comp": total_pay, "net": net, "cos": cos, "ppr": top / bottom,
            "within": cos <= d["budgetPct"] / 100.0 + 1e-12, "atQuota": base + pay(d["quota"])}


def main():
    d = json.load(open(os.path.join(HERE, "..", "data", "comp.json")))
    req = json.loads(sys.stdin.read() or "[]")
    best = None
    best_plan = None
    n = 0
    within = 0
    for mix, acc, low, cap, claw in itertools.product(*[d["options"][k] for k in ("mix", "acc", "low", "cap", "claw")]):
        plan = {"mix": mix["id"], "acc": acc["id"], "low": low["id"], "cap": cap["id"], "claw": claw["id"]}
        r = evaluate(d, plan)
        n += 1
        if not r["within"]:
            continue
        within += 1
        if best is None or r["ppr"] > best["ppr"] + 1e-12 or (abs(r["ppr"] - best["ppr"]) <= 1e-12 and r["cos"] < best["cos"] - 1e-12):
            best, best_plan = r, plan
    out = []
    for plan in req:
        r = evaluate(d, plan)
        r["score"] = 50 + 50 * r["ppr"] / best["ppr"] if r["within"] else 50 * (d["budgetPct"] / 100.0) / r["cos"]
        out.append(r)
    print(json.dumps({"best": best, "bestPlan": best_plan, "n": n, "within": within, "plans": out}))


if __name__ == "__main__":
    main()
