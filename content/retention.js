// Retention over eight quarters (RTN-5). Design approved by Kristen Nov 28, 2026 (Phase 3 decisions, all A). Engine:
// math/retention.js, checked against math/retention.py on every build. {key} placeholders are filled by build.js from
// the checked engine, and build.js asserts each claim the lesson makes. The company and its customers are fictional.
'use strict';
module.exports = {
  id: 'RTN-5', title: 'Retention over eight quarters', status: 'Draft', levels: ['director', 'vp'],
  blurb: 'Staff customer success for {company}\'s three segments and decide on an onboarding program. Eight quarters later, see ending ARR, what it cost, and year-1 GRR and NRR.',
  briefing: [
    'You run customer success at {company}. The installed base is {startArr} of ARR in three segments: {segText}. New customers add {newText} of ARR every quarter.',
    'Choose CSM headcount for each segment, held for all eight quarters, and whether to run an onboarding program for new customers ({progCost} a quarter). Each CSM costs {csmCost} a quarter. A segment with no CSMs gets tech-touch only: emails, in-app guidance and help content.',
    'How coverage works in this simulation. A CSM can cover {capText} accounts. Coverage is the share of a segment\'s starting accounts with a CSM, and the first CSMs help most: the benefit is 1 − (1 − coverage)². Benefit moves quarterly churn from the tech-touch rate toward the covered rate, and expansion the other way. Each quarter, every dollar of ARR is multiplied by (1 − churn + expansion). New ARR arrives at the end of each quarter, starts moving the next quarter, moves at the segment\'s churn and expansion rates, and for its first four quarters churns an extra {penWithout} a quarter on top, or {penWith} with the program. These curves are the simulation\'s assumptions; the capacities are set near Gainsight\'s published averages of 22, 49 and 144 accounts per CSM for high, mid and low touch.',
    'Scoring. Value is ARR after quarter 8 minus everything you spent on CSMs and the program. A plan scores 100 × (its value − the value of doing nothing) ÷ (the best plan\'s value − the value of doing nothing): doing nothing scores 0, the best plan 100, and a plan that spends more than it brings back scores below 0. Adding a run rate to two years of cost is a simplification, chosen so one number captures the trade. There is no chance in the run.'
  ],
  lesson: [
    'The best plan covers enterprise fully with {bestEnt} CSMs, puts {bestMid} CSMs on mid-market where {midFull} would cover it fully, leaves small business on tech-touch, and runs the onboarding program. It ends at {bestEnd} for {bestCost}. (Computed)',
    'Covering every account ends with the most ARR, {fullEnd}, but costs {fullCost} and scores {fullScore}. Staffing every segment to the maximum scores {everyoneScore}, below doing nothing. More ARR is not more value. (Computed)',
    'The first CSMs help most. In the best plan, a {midFull}th mid-market CSM would add {mid4Arr} of ending ARR for {mid4Cost} of cost. (Computed)',
    'In small business one CSM covers {smbOneCov} of accounts, adds {smb1Arr} of ending ARR and costs {smb1Cost}. Tech-touch is the right model there. (Computed)',
    'The onboarding program costs {progTotal} over eight quarters. Dropping it from the best plan lowers the score to {noProg}, because new ARR churns harder in its first year without it. (Computed)',
    'Year-1 GRR of the starting customers is {bestGrr} in the best plan against {noneGrr} with nothing; NRR is {bestNrr} against {noneNrr}. The formulas are Dry Run\'s. (Computed)',
    'Covering enterprise alone with two CSMs and nothing else already scores {entScore}: most of the value is in the segment with the largest accounts. (Computed)',
    'The curves are assumptions chosen to teach the trade-offs; real coverage effects show up with a lag and differ by product. Check yours against renewals before staffing to them. (Inferred)'
  ],
  links: [['cv1-1', 'Coverage models: high-touch, pooled and tech-touch'], ['ob1-1', 'Onboarding and time to value'], ['ch1-2', 'Cohorts']],
  outside: ['dr-lc-05', 'dr-lc-06'],
  sources: ['gsRatio', 'hsOnboarding']
};
