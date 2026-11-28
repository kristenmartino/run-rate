"""Retention over eight quarters (RTN-5): independent twin of math/retention.js.

Written separately: the starting base is computed in closed form, base_t = arr * (1 - churn + exp) ** t, and each new
cohort's ARR at the end is its own product of quarterly factors by age. Coverage benefit as in the briefing:
b = 1 - (1 - x) ** 2, x = min(1, csm * capacity / accounts).
Input on stdin: a JSON list of plans. Output: per plan the quarterly ARR, ending ARR, cost, value, year-1 GRR and NRR;
the best plan by exhaustive search; and the scores.
"""
import json
import os
import sys
from itertools import product

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, '..', 'data', 'retention.json')))
Q = D['quarters']


def seg_rates(s, csm):
    x = min(1.0, csm * s['capacity'] / s['accounts'])
    b = 1 - (1 - x) ** 2
    return x, s['techChurn'] - (s['techChurn'] - s['coveredChurn']) * b, s['techExp'] + (s['coveredExp'] - s['techExp']) * b


def cohort_value(new, n_quarters, churn, exp, pen, age_limit):
    """ARR left from one cohort that has lived n_quarters full quarters."""
    v = new
    for age in range(n_quarters):
        v *= 1 - churn - (pen if age < age_limit else 0) + exp
    return v


def play(plan):
    pen = D['newPenalty']['with'] if plan.get('program') else D['newPenalty']['without']
    start = sum(s['arr'] for s in D['segments'])
    quarters = []
    for t in range(1, Q + 1):
        total = 0.0
        for s in D['segments']:
            _, ch, ex = seg_rates(s, plan[s['id']])
            f = 1 - ch + ex
            total += s['arr'] * f ** t
            # cohorts added at the end of quarters 1..t; the one added at quarter k has lived t - k quarters
            total += sum(cohort_value(s['newArrQ'], t - k, ch, ex, pen, D['newAgeQuarters']) for k in range(1, t + 1))
        quarters.append(total)
    churned1, base4 = 0.0, 0.0
    for s in D['segments']:
        _, ch, ex = seg_rates(s, plan[s['id']])
        f = 1 - ch + ex
        churned1 += sum(s['arr'] * f ** t * ch for t in range(4))
        base4 += s['arr'] * f ** 4
    heads = sum(plan[s['id']] for s in D['segments'])
    cost = heads * D['csmCostQ'] * Q + (D['programCostQ'] * Q if plan.get('program') else 0)
    return {'quarters': quarters, 'endArr': quarters[-1], 'cost': cost, 'value': quarters[-1] - cost,
            'grr1': 1 - churned1 / start, 'nrr1': base4 / start}


def main():
    plans = json.loads(sys.stdin.read() or '[]')
    segs = D['segments']
    every = []
    for counts in product(*[range(s['maxCsm'] + 1) for s in segs]):
        for prog in (False, True):
            p = {s['id']: c for s, c in zip(segs, counts)}
            p['program'] = prog
            every.append(p)
    results = [(p, play(p)) for p in every]
    best_p, best_r = max(results, key=lambda pr: (round(pr[1]['value'], 4), -pr[1]['cost']))
    none = {s['id']: 0 for s in segs}
    none['program'] = False
    v0, vb = play(none)['value'], best_r['value']
    out = []
    for p in plans:
        r = play(p)
        r['score'] = 100 * (r['value'] - v0) / (vb - v0)
        out.append(r)
    print(json.dumps({'n': len(every), 'best': best_p, 'bestValue': vb, 'v0': v0, 'plans': out}))


if __name__ == '__main__':
    main()
