// Compensation plans (ic1), Sales leadership lane. Outline approved by Kristen Nov 28, 2026 (Phase 2 decisions 1 and 2).
// Every lesson paragraph ends with its tier. Numbers come from math/numbers.js through {{key|format}} placeholders.
// Boundary: how commission costs are capitalized under revenue recognition is Going Concern's (revrec deck, linked).
// Questions are original.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp';
module.exports = {
  deck: { id: 'ic1', lane: 'sales', title: 'Compensation plans', prefix: 'ic1', qPrefix: 'IC1', cPrefix: 'IC1C' },
  lessons: [
    { id: 'ic1-1', title: 'On-target earnings and pay mix', status: D, levels: [DIR, VP], sources: ['sfComp', 'bridge2026'], links: [], body: [
      'On-target earnings (OTE) are what a rep earns in total at 100% of quota: base salary plus the incentive paid at target. Salesforce defines OTE as base plus expected commission if targets are met. (Read, Salesforce)',
      'Pay mix is the split between base and target incentive. Salesforce notes that salary-plus-commission roles often split about 60/40, or about 70/30 for more complex sales roles. (Read, Salesforce)',
      'Example: OTE of {{ic.ote|$}} at 60/40 is a base of {{ic.base|$}} and a target incentive of {{ic.target|$}}. On a {{ic.quota|$}} quota the incentive rate is {{ic.target|$}} ÷ {{ic.quota|$}} = {{ic.rate|%0}} of bookings. (Computed)',
      'More variable pay ties earnings more closely to results, which suits roles where the rep\'s effort decides the sale; more base suits long, team-driven sales where one rep cannot control the outcome. (Inferred)',
      'The Bridge Group\'s 2026 survey reported a median account executive OTE of $200K, up from $190K in 2024. (Read, Bridge Group)'
    ] },
    { id: 'ic1-2', title: 'Accelerators, decelerators and caps', status: D, levels: [DIR, VP], sources: ['sfComp', 'sfCap'], links: [], body: [
      'An accelerator raises the commission rate once a rep passes quota; a decelerator lowers it when a rep falls below a minimum. Salesforce\'s examples: 5% rising to 7% beyond quota, and 5% falling to 3% at 75% of quota. (Read, Salesforce)',
      'Example: on the plan above, a rep at {{ic.att|%0}} of quota with a {{ic.accel}}× accelerator earns the {{ic.target|$}} target incentive plus {{ic.over|$}} × {{ic.rate|%0}} × {{ic.accel}} = {{ic.overPay|$}} on the bookings above quota. Total pay is {{ic.pay120|$}}, against {{ic.pay120flat|$}} with no accelerator. (Computed)',
      'A cap limits what a rep can earn in a period. Salesforce describes dollar caps per period, caps built into tiered rates, and caps per deal, and lists the drawbacks: reps easing off near the cap, slowing down or delaying deals into the next period, lower revenue overall, and top performers leaving. (Read, Salesforce)',
      'Example: cap the incentive at {{ic.capMult}}× target, {{ic.capAmt|$}}. With the {{ic.accel}}× accelerator above, a rep at {{ic.bigAtt|%0}} of quota would have earned {{ic.bigInc|$}} of incentive and is paid {{ic.bigCapped|$}}: the cap takes {{ic.capCut|$}} from your best year. (Computed)',
      'Salesforce\'s author suggests a cap may suit a company still refining its plan or riding out a downturn, and should be re-evaluated rather than kept for good. (Read, Salesforce)'
    ] },
    { id: 'ic1-3', title: 'Clawbacks, draws and SPIFs', status: D, levels: [DIR], sources: ['sfComp', 'sfDraw'], links: [], body: [
      'A clawback requires a rep to repay commission after a triggering event, such as a customer cancelling within a month. On the plan above, a {{ic.deal|$}} deal that cancels inside the window takes back {{ic.claw|$}}. (Read, Salesforce, for the definition; Computed for the example)',
      'A recoverable draw is an advance on future commission: the rep owes it back from commission earned above the draw. A non-recoverable draw is a guaranteed minimum that is never repaid. (Read, Salesforce)',
      'Example, a {{dr.draw|$}} monthly recoverable draw: the rep earns {{dr.m1|$}} of commission in month one and owes {{dr.owed1|$}}; earns {{dr.m2|$}} in month two and owes {{dr.owed2|$}}; earns {{dr.m3|$}} in month three, repays {{dr.repay3|$}} from the amount above the draw, takes home {{dr.take3|$}} and still owes {{dr.left3|$}}. With a non-recoverable draw the rep is paid {{dr.nonRec1|$}} in month one, owes nothing, and is paid {{dr.nonRec3|$}} in month three. (Computed)',
      'A SPIF (sales performance incentive fund) is a short-term bonus for a specific push, such as Salesforce\'s example of $500 for the first three reps to hit a target on a new product line within a month. (Read, Salesforce)',
      'Draws help new reps through ramp; SPIFs point effort at one thing for a short time. Too many SPIFs teach reps to wait for the next one. (Inferred)'
    ] },
    { id: 'ic1-4', title: 'Crediting and splits', status: D, levels: [DIR, VP], sources: ['sfComp'], links: [], body: [
      'Crediting decides whose quota a booking counts toward. Most plans credit the rep who owns the account; complex deals involve several people. (Inferred)',
      'A split divides one deal\'s credit: a {{ic.splitDeal|$}} deal split 60/40 credits {{ic.splitA|$}} and {{ic.splitB|$}}. The total credited equals the deal. (Computed)',
      'Double crediting gives two roles full credit, for example the account executive and an overlay specialist. That {{ic.splitDeal|$}} deal then counts {{ic.doubleCredit|$}} toward quota, and the plan pays commission on both. It buys cooperation at a known cost; budget for it. (Computed; Inferred for the judgment)',
      'Write crediting rules before the year starts, and decide disputes with a named owner and a deadline. Most comp fights are crediting fights. (Inferred)'
    ] },
    { id: 'ic1-5', title: 'What the plan pays for', status: D, levels: [VP], sources: ['sfComp', 'bridge2026'], links: ['gc-revrec'], body: [
      'A plan says what the company wants more of. Salesforce notes plans are commonly based on goals such as deals closed, revenue targets hit or customer retention. (Read, Salesforce)',
      'Paying the same rate for new logos and expansion tells reps the two are worth the same; a higher rate on multi-year terms tells them to sell multi-year. Each choice should match the strategy, and fewer measures are clearer than many. (Inferred)',
      'The Bridge Group\'s 2026 survey found 38% of account executives now have sole or blended ownership of renewal and expansion, nearly double 2024. Plans need a rule for those dollars. (Read, Bridge Group)',
      'How commission costs are recorded is an accounting question: Going Concern\'s revenue recognition deck, linked below, covers capitalizing sales commissions. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'IC1-01', lesson: 'ic1-1', level: 'Apply', stem: 'OTE is {{ic.ote|$}} at a 60/40 pay mix. What is the target incentive?',
      options: ['{{ic.base|$}}', '{{ic.target|$}}', '{{ic.ote|$}}', '{{ic.claw|$}}'], answer: 1,
      why: '40% of {{ic.ote|$}} is {{ic.target|$}}; the base is the other 60%.',
      whyNot: { 0: 'That is the base, the 60%.', 2: 'That is the whole OTE.', 3: 'That is unrelated to the mix.' } },
    { id: 'IC1-02', lesson: 'ic1-1', level: 'Apply', stem: 'A rep has a {{ic.target|$}} target incentive on a {{ic.quota|$}} quota. What is the incentive rate on bookings at quota?',
      options: ['10%', '20%', '40%', '{{ic.rate|%0}}'], answer: 3,
      why: '{{ic.target|$}} ÷ {{ic.quota|$}} = {{ic.rate|%0}}.',
      whyNot: { 0: 'Too high: {{ic.target|$}} ÷ {{ic.quota|$}} is {{ic.rate|%0}}.', 1: 'That is OTE as a share of quota, not the incentive rate.', 2: 'That is the variable share of OTE.' } },
    { id: 'IC1-03', lesson: 'ic1-1', level: 'Understand', stem: 'When does a higher base share, such as 70/30, fit better than 50/50?',
      options: ['Long, team-driven sales one rep cannot control', 'Transactional sales closed by one rep in a call', 'When the company wants lower fixed costs', 'When reps are paid only on new logos'], answer: 0,
      why: 'More base suits sales where the outcome depends on a team and a long cycle; Salesforce notes about 70/30 for more complex roles.',
      whyNot: { 1: 'One rep closing quickly suits more variable pay.', 2: 'A higher base raises fixed costs.', 3: 'What a plan pays for is a separate choice from the mix.' } },
    { id: 'IC1-04', lesson: 'ic1-2', level: 'Apply', stem: 'At a rate of {{ic.rate|%0}}, with a {{ic.accel}}× accelerator above quota, a rep reaches {{ic.att|%0}} of a {{ic.quota|$}} quota with a {{ic.target|$}} target incentive. What incentive does the rep earn?',
      options: ['{{ic.target|$}}', '{{ic.pay120|$}}', '{{ic.inc120flat|$}}', '{{ic.inc120|$}}'], answer: 3,
      why: 'The bookings above quota, {{ic.over|$}}, earn {{ic.rate|%0}} × {{ic.accel}} = {{ic.overPay|$}}, on top of the {{ic.target|$}} target: {{ic.inc120|$}}.',
      whyNot: { 0: 'That pays nothing for the bookings above quota.', 1: 'That is total pay including base, not the incentive.', 2: 'That pays the bookings above quota at the plain rate, with no accelerator.' } },
    { id: 'IC1-05', lesson: 'ic1-2', level: 'Remember', stem: 'Which drawback of commission caps does Salesforce list?',
      options: ['Caps raise commission costs in a downturn', 'Caps make quotas harder to set', 'Reps may delay deals into the next period', 'Caps stop clawbacks from working'], answer: 2,
      why: 'Salesforce lists reps slowing down or delaying deals into the next pay period among a cap\'s drawbacks.',
      whyNot: { 0: 'Caps lower commission costs; that is why companies use them.', 1: 'Caps do not change how quotas are set.', 3: 'Caps and clawbacks are independent.' } },
    { id: 'IC1-06', lesson: 'ic1-2', level: 'Evaluate', stem: 'A cap at {{ic.capMult}}× target incentive would cut {{ic.capCut|$}} from one rep\'s {{ic.bigAtt|%0}} year. What is the strongest case against it?',
      options: ['It pays least where your best performers sell most', 'It costs more than having no cap', 'It makes decelerators impossible', 'It violates revenue recognition rules for commissions'], answer: 0,
      why: 'The cap bites only on your top performer\'s best year, the result the plan exists to reward, and risks deals being delayed or the rep leaving.',
      whyNot: { 1: 'A cap lowers cost; the case against it is behavior and retention.', 2: 'Caps and decelerators can coexist.', 3: 'Caps are a pay policy, not an accounting issue.' } },
    { id: 'IC1-07', lesson: 'ic1-3', level: 'Apply', stem: 'A rep has a {{dr.draw|$}} recoverable draw and earns {{dr.m1|$}} then {{dr.m2|$}} of commission. How much does the rep owe after month two?',
      options: ['{{dr.owed1|$}}', '$0', '{{dr.left3|$}}', '{{dr.owed2|$}}'], answer: 3,
      why: 'Month one leaves {{dr.owed1|$}} owed and month two adds {{dr.draw|$}} − {{dr.m2|$}}, so {{dr.owed2|$}}.',
      whyNot: { 0: 'That is the balance after month one only.', 1: 'A recoverable draw is repaid from later commission; it is owed until then.', 2: 'That is what is left after month three\'s repayment.' } },
    { id: 'IC1-08', lesson: 'ic1-3', level: 'Understand', stem: 'What is the difference between a recoverable and a non-recoverable draw?',
      options: ['Only recoverable draws count as base pay', 'Recoverable is repaid from later commission; the other is not', 'Non-recoverable draws are repaid in full if the rep ever leaves', 'Recoverable draws are paid only to managers'], answer: 1,
      why: 'Salesforce calls a recoverable draw an advance on future commission and a non-recoverable draw a guaranteed minimum that is not repaid.',
      whyNot: { 0: 'Both are part of variable pay, separate from base.', 2: 'Non-recoverable draws are not repaid.', 3: 'Draws are for reps, often during ramp.' } },
    { id: 'IC1-09', lesson: 'ic1-4', level: 'Apply', stem: 'A {{ic.splitDeal|$}} deal is split 60/40 between two reps. How much credit does the second rep get?',
      options: ['{{ic.splitB|$}}', '{{ic.splitA|$}}', '{{ic.splitDeal|$}}', '{{ic.doubleCredit|$}}'], answer: 0,
      why: '40% of {{ic.splitDeal|$}} is {{ic.splitB|$}}; the split credits the whole deal once.',
      whyNot: { 1: 'That is the first rep\'s 60%.', 2: 'That is full credit, which a split does not give.', 3: 'That is the total under double crediting.' } },
    { id: 'IC1-10', lesson: 'ic1-4', level: 'Analyze', stem: 'Under double crediting, a {{ic.splitDeal|$}} deal counts {{ic.doubleCredit|$}} toward quota. What does the company accept?',
      options: ['Lower total commission cost', 'A smaller quota for both roles', 'Fewer crediting disputes at year end', 'Paying commission twice on one deal'], answer: 3,
      why: 'Both roles are credited in full and both earn commission on the same bookings; that is the cost of buying cooperation.',
      whyNot: { 0: 'Double crediting raises cost.', 1: 'Crediting does not change quota size.', 2: 'It can reduce some disputes, but the defining cost is the double payment.' } },
    { id: 'IC1-11', lesson: 'ic1-5', level: 'Remember', stem: 'What share of account executives had sole or blended ownership of renewal and expansion in the Bridge Group\'s 2026 survey?',
      options: ['12%', '38%', '48%', '75%'], answer: 1,
      why: 'The 2026 report found 38%, nearly double 2024.',
      whyNot: { 0: 'Not the reported figure.', 2: 'That is the share of reps at quota.', 3: 'Not the reported figure.' } },
    { id: 'IC1-12', lesson: 'ic1-5', level: 'Evaluate', stem: 'The strategy is to grow multi-year contracts, but the plan pays one rate on first-year value only. What should change?',
      options: ['Nothing; reps will follow the strategy deck', 'Add a cap so reps sell longer terms', 'Pay more for multi-year terms', 'Raise the base so pay matters less'], answer: 2,
      why: 'A plan says what the company wants more of; if multi-year terms earn nothing extra, reps have no reason to sell them.',
      whyNot: { 0: 'Pay usually beats a slide.', 1: 'A cap limits pay; it does not reward contract length.', 3: 'More base weakens the link between pay and the behavior you want.' } }
  ],
  cards: [
    { id: 'IC1C-01', front: 'On-target earnings (OTE)', back: 'Base plus target incentive: total pay at 100% of quota.' },
    { id: 'IC1C-02', front: 'Pay mix', back: 'The split between base and target incentive; often about 60/40, or 70/30 for complex roles (Salesforce).' },
    { id: 'IC1C-03', front: 'Incentive rate', back: 'Target incentive ÷ quota: what each dollar booked pays at target.' },
    { id: 'IC1C-04', front: 'Accelerator', back: 'A higher rate on bookings above quota.' },
    { id: 'IC1C-05', front: 'Decelerator', back: 'A lower rate when a rep falls below a minimum share of quota.' },
    { id: 'IC1C-06', front: 'Commission cap', back: 'A limit on what a rep can earn in a period; reps may slow down or delay deals near it.' },
    { id: 'IC1C-07', front: 'Clawback', back: 'Repaying commission after a trigger, such as a customer cancelling within the window.' },
    { id: 'IC1C-08', front: 'Recoverable draw', back: 'An advance on future commission, repaid from commission earned above the draw.' },
    { id: 'IC1C-09', front: 'SPIF', back: 'Sales performance incentive fund: a short-term bonus for one specific push.' },
    { id: 'IC1C-10', front: 'Split and double credit', back: 'A split divides one deal\'s credit; double credit gives two roles full credit and pays both.' }
  ]
};
