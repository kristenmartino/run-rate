// The capacity plan (RTN-2). Design approved by Kristen Nov 28, 2026 (Phase 2 decisions 3A: shortfall first, then cost;
// 8A: Halyard Analytics in every sim). Engine: math/capacity.js, checked against math/capacity.py on every build.
// {key} placeholders are filled by build.js from the checked engine, and build.js asserts each claim the lesson makes.
// The company and its numbers are fictional.
'use strict';
module.exports = {
  id: 'RTN-2', title: 'The capacity plan', status: 'Draft', levels: ['director', 'vp'],
  blurb: 'Plan next year\'s account executive hiring, quarter by quarter, to hit a new-business target of {target}. Ramp, attrition and cost are fixed; see how close you get to the cheapest plan that makes the number.',
  briefing: [
    'You are planning next year at {company}, the same fictional software company as the forecast call. The board has approved a new-business target of {target}. You start the year with {start} ramped account executives. {leaveText}. Nobody replaces them unless you hire.',
    'Each ramped rep carries a quarterly quota of {quotaQ}. Over the last two years the team closed {att} of quota on average, so a ramped rep is planned at {perRep} a quarter. A new hire starts on the first day of a quarter and produces {rampText} of a ramped rep\'s output in their first, second, third and fourth quarter on staff.',
    'Every rep on staff costs {costQ} a quarter in on-target earnings, whether ramped or not. Recruiting fees, managers and the time it takes to fill a seat are left out.',
    'Choose how many to hire at the start of each quarter, from 0 to {maxHires}. The page shows headcount and cost as you choose; bookings capacity appears only when you submit, so work it out first.',
    'Scoring. A plan that misses the target scores 50 × its capacity ÷ the target, so every miss scores below 50. A plan that meets the target scores 50 + 50 × (the cheapest cost of any plan that meets it ÷ your cost): the cheapest such plan scores 100. There is no chance in the run: the same plan always gives the same result.'
  ],
  lesson: [
    'With no hires the team delivers {noneTotal} against {target}. The {leaveN} leavers take capacity out in the second half and nothing replaces it. (Computed)',
    'The naive plan divides the gap by a full year of one ramped rep\'s output ({perYear}) and hires {naiveN} in the first quarter. They deliver {naiveTotal}, {naiveShort} short of the target, because a new hire produces nothing in the first quarter and only {r1} and {r2} in the next two. (Computed)',
    'The cheapest plan that meets the target hires {bestText}, delivering {bestTotal} for {bestCost}. Hiring everyone in the first quarter also works, but it takes {q1N} hires and costs {q1Extra} more. (Computed)',
    'A rep hired in the fourth quarter adds {costQ} and no bookings this year; a third-quarter hire adds at most {r1} of a ramped quarter. Next year\'s capacity is set by this year\'s hiring, so a plan that waits for the gap to show up is already late. (Computed for the first sentence; Inferred for the second)',
    'Capacity is planned on attainment, not quota. {start} ramped reps carry {quotaSum} of quota a quarter but, at {att} attainment, deliver {capQ1}. Salesforce\'s basic capacity formula multiplies reps by quota by average attainment, and adjusts for ramping hires and leavers. (Computed; Read, Salesforce)',
    'The Bridge Group\'s 2026 survey of 158 B2B companies put average account executive ramp at 6.2 months, the longest in its history, and found 48% of reps at quota. The ramp curve here is invented; it reaches most of a ramped rep\'s output in the third quarter. (Read, Bridge Group; Inferred for the curve)',
    'This is one fictional year with fixed leavers and no hiring delay. Real plans add the weeks it takes to fill a seat, which pushes start dates and ramp later, and they plan for leavers they cannot name yet. (Inferred)'
  ],
  links: [['tq1-1', 'Capacity: reps × quota × attainment'], ['tq1-2', 'Ramp, attrition and ramped-rep equivalents']],
  outside: ['dr-fn-01'],
  sources: ['sfCapacity', 'bridge2026']
};
