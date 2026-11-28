"""The attribution puzzle (RTN-4): independent twin of math/attribution.js.

Written separately from the JS engine. Shares are built role by role as exact fractions for the five rule-based models
(each touch gets its role weight; the leftover pool is divided over touches holding no role), and time decay uses
0.5 ** (days / half-life). Credit is accumulated per opportunity and channel and only then summed.
Input on stdin: a JSON list of answer sets. Output: credit per model and channel, tops, margins, and the scores.
"""
import json
import os
import sys
from fractions import Fraction

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, '..', 'data', 'attribution.json')))
ORDER = ['first', 'last', 'linear', 'u', 'w', 'decay']
ROLE_W = {
    'u': ({'first': Fraction(2, 5), 'lead': Fraction(2, 5)}, Fraction(1, 5)),
    'w': ({'first': Fraction(3, 10), 'lead': Fraction(3, 10), 'opp': Fraction(3, 10)}, Fraction(1, 10)),
}


def roles(o):
    n = len(o['touches'])
    r = [set() for _ in range(n)]
    r[0].add('first')
    r[o['lead']].add('lead')
    r[o['opp']].add('opp')
    r[n - 1].add('last')
    return r


def weights(o, model):
    n = len(o['touches'])
    r = roles(o)
    if model == 'first':
        return [1.0 if 'first' in x else 0.0 for x in r]
    if model == 'last':
        return [1.0 if 'last' in x else 0.0 for x in r]
    if model == 'linear':
        return [float(Fraction(1, n))] * n
    if model in ROLE_W:
        table, pool = ROLE_W[model]
        held = [sum((table[k] for k in x if k in table), Fraction(0)) for x in r]
        free = [i for i in range(n) if held[i] == 0]
        out = []
        for i in range(n):
            out.append(float(held[i] if held[i] else pool / len(free)))
        return out
    if model == 'decay':
        raw = [0.5 ** (t[1] / D['halfLifeDays']) for t in o['touches']]
        tot = sum(raw)
        return [x / tot for x in raw]
    raise ValueError(model)


def main():
    answers = json.loads(sys.stdin.read() or '[]')
    total = sum(o['amount'] for o in D['opps'])
    chans = [c['id'] for c in D['channels']]
    models = {}
    for m in ORDER:
        per_opp = []
        for o in D['opps']:
            w = weights(o, m)
            assert abs(sum(w) - 1) < 1e-12, (o['id'], m)
            row = dict.fromkeys(chans, 0.0)
            for (ch, _), x in zip(o['touches'], w):
                row[ch] += o['amount'] * x
            per_opp.append(row)
        credit = {c: sum(r[c] for r in per_opp) for c in chans}
        ranked = sorted(chans, key=lambda c: (-credit[c], chans.index(c)))
        models[m] = {'credit': credit, 'top': ranked[0], 'margin': (credit[ranked[0]] - credit[ranked[1]]) / total}
    scores = []
    for a in answers:
        pts = 0
        for m in ORDER:
            if (a.get('predict') or {}).get(m) == models[m]['top']:
                pts += D['points']['predict']
        for q in D['questions']:
            if (a.get('pick') or {}).get(q['id']) == q['answer']:
                pts += D['points']['pick']
        scores.append(pts)
    print(json.dumps({'total': total, 'models': models, 'scores': scores}))


if __name__ == '__main__':
    main()
