// The comp plan (RTN-3). Design approved by Kristen Nov 28, 2026 (Phase 2 decisions 4A: behavior flags shown, labeled and
// not scored; 8A: Halyard Analytics in every sim). Engine: math/comp.js, checked against math/comp.py on every build.
// {key} placeholders are filled by build.js from the checked engine, and build.js asserts each claim the lesson makes.
// The company, reps and results are fictional.
'use strict';
module.exports = {
  id: 'RTN-3', title: 'The comp plan', status: 'Draft', levels: ['director', 'vp'],
  blurb: 'Design next year\'s account executive comp plan on last year\'s results for {nReps} reps: pay mix, accelerator, what low performers earn, a cap and a clawback. Stay within a {budget} cost-of-sales budget and pay for performance.',
  briefing: [
    'You own the account executive comp plan at {company}. Finance wants to see how a new plan would have paid out on last year\'s results before it goes live. {nReps} reps carried a quota of {quota} each and finished between {attLow} and {attHigh} of it. Two deals were cancelled after booking: {cancelText}.',
    'Every plan pays on-target earnings of {ote} to a rep who hits exactly 100% of quota. You choose the pay mix (base and target incentive), an accelerator on bookings above quota, what bookings below half of quota earn (the middle band then pays whatever makes 100% come out at {ote}), a cap on the incentive, and a clawback window for cancelled deals.',
    'Cost of sales is all pay, base and incentive, divided by bookings net of the cancelled deals. The CFO\'s budget is {budget}. Pay for performance is the average pay of the top three reps by attainment divided by that of the bottom three, before clawbacks.',
    'Scoring. Within budget, a plan scores 50 + 50 × (its pay for performance ÷ the best of any plan within budget), so the best scores 100. Over budget, it scores 50 × the budget ÷ its cost of sales, below every plan within budget. Behavior flags appear in the debrief; they are rules written for this simulation and do not change the score.',
    'There is no chance in the run. Reps do not change what they sell when the plan changes, which real reps would; that is what the flags are for.'
  ],
  lesson: [
    'Every plan pays {ote} at 100% of quota. The choices change what a dollar is worth below, around and above quota, and that is where cost and fairness move. (Computed)',
    'The best plan within budget is {bestText}. Its cost of sales is {bestCos} and its top three reps earn {bestPpr} times the bottom three. (Computed)',
    'The plain plan ({plainText}) costs {plainCos}, just over the budget, and its top three earn {plainPpr} times the bottom three. It pays Ada, at {adaAtt} of quota, {adaPlain}. (Computed)',
    'Capping the incentive saves less than it looks. The capped plan ({cappedText}) still costs {cappedCos}, over budget, and only {cappedCount} of the {nReps} reps ({cappedNames}) reach the cap. Salesforce lists reps easing off near a cap and delaying deals into the next period among a cap\'s drawbacks. (Computed; Read, Salesforce)',
    'Paying nothing on bookings below half of quota leaves pay at quota unchanged and lowers it for everyone below quota, most for those furthest from it. In the best plan the rep at {adaAtt} earns base only, and the rep at {devAtt} earns {devLow} of the target incentive, where a flat rate would pay {devFlat}. (Computed)',
    'A 12-month clawback recovers {clawYear} from the two cancelled deals in the best plan; a 90-day window recovers only the deal cancelled after {cancel1Days} days. (Computed)',
    'One fixed year of results cannot show how reps respond to a plan. Read the gaps between plans as the lesson, and the flags as the questions to ask before launch. (Inferred)'
  ],
  flags: {
    cap: 'A cap: {capped} would have hit it. Past the cap a rep earns nothing more this year, so deals may wait for the next plan year. (Read, Salesforce on commission caps)',
    capNone: 'A cap that nobody reached last year still tells top performers where their earnings stop. (Inferred)',
    low: 'Full rate from the first dollar pays the lowest performers the same rate per dollar as everyone else up to half of quota. (Inferred)',
    windfall: 'A 3× accelerator with no cap pays {topName} {topPay} on one exceptional year: a large share of the incentive budget rides on one rep. (Computed)',
    claw: 'No clawback: the incentive stays paid on both cancelled deals. (Inferred)',
    claw90: 'A 90-day clawback catches the deal cancelled after {cancel1Days} days but not the one cancelled after {cancel2Days} days. (Computed)',
    flat: 'No accelerator: a dollar above quota pays the same as a dollar below it, so the plan gives top performers less reason to keep selling after quota. (Inferred)'
  },
  links: [['ic1-1', 'On-target earnings and pay mix'], ['ic1-2', 'Accelerators, decelerators and caps'], ['ic1-3', 'Clawbacks, draws and SPIFs']],
  outside: [],
  sources: ['sfComp', 'sfCap', 'bridge2026']
};
