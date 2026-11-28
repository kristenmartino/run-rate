"""Independent Python twin of math/capacity.js (the capacity plan, RTN-2).

Written from the rules, not translated line by line: it walks the year rep by rep (a list of tenures) instead of summing
hires by quarter. Reads data/capacity.json and a JSON list of hiring plans on stdin; prints each plan's result, the
reference plans and an exhaustive search for the cheapest plan that meets the target.
"""
import json
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))


def run(d, hires):
    per_pct = d["quotaQ"] * d["attainmentPct"] // 10000
    ramped = d["start"]
    tenures = []          # quarters on staff so far, one entry per new hire
    cap, heads, units = [], [], []
    cost = 0
    for q in range(d["quarters"]):
        tenures += [0] * hires[q]
        u = 100 * ramped + sum(d["rampPct"][min(t, len(d["rampPct"]) - 1)] for t in tenures)
        units.append(u)
        cap.append(u * per_pct)
        heads.append(ramped + len(tenures))
        cost += (ramped + len(tenures)) * d["costQ"]
        tenures = [t + 1 for t in tenures]
        ramped -= d["leave"][q]
    total = sum(cap)
    return {"cap": cap, "heads": heads, "units": units, "total": total, "cost": cost,
            "meets": total >= d["target"], "shortfall": max(0, d["target"] - total), "hires": list(hires)}


def score(d, r, cheap):
    if r["meets"]:
        return 50 + 50 * cheap / r["cost"]
    return 50 * r["total"] / d["target"]


def main():
    d = json.load(open(os.path.join(HERE, "..", "data", "capacity.json")))
    req = json.loads(sys.stdin.read() or "[]")
    m = d["maxHires"] + 1
    best = None
    q1 = None
    count = 0
    for a in range(m):
        for b in range(m):
            for c in range(m):
                for e in range(m):
                    r = run(d, [a, b, c, e])
                    count += 1
                    if r["meets"] and (best is None or r["cost"] < best["cost"]):
                        best = r
                    if b == c == e == 0 and r["meets"] and (q1 is None or r["cost"] < q1["cost"]):
                        q1 = r
    none = run(d, [0, 0, 0, 0])
    per_year = d["quarters"] * 100 * d["quotaQ"] * d["attainmentPct"] // 10000
    naive_n = math.ceil((d["target"] - none["total"]) / per_year)
    naive = run(d, [naive_n, 0, 0, 0])
    refs = {}
    for k, r in (("best", best), ("none", none), ("naive", naive), ("q1only", q1)):
        refs[k] = dict(r, score=score(d, r, best["cost"]))
    plans = []
    for h in req:
        r = run(d, h)
        plans.append(dict(r, score=score(d, r, best["cost"])))
    print(json.dumps({"refs": refs, "naiveN": naive_n, "n": count, "plans": plans}))


if __name__ == "__main__":
    main()
