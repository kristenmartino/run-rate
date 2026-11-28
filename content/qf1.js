// Stages, exit criteria and qualification (qf1), Sales leadership lane. Outline approved by Kristen Nov 28, 2026 (Phase 2
// decisions 1 and 2). Every lesson paragraph ends with its tier. Questions are original; no practice-exam item is used.
// Winning by Design's diagrams are not copied; SPICED is cited by name and element.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp';
module.exports = {
  deck: { id: 'qf1', lane: 'sales', title: 'Stages, exit criteria and qualification', prefix: 'qf1', qPrefix: 'QF1', cPrefix: 'QF1C' },
  lessons: [
    { id: 'qf1-1', title: 'Stages and forecast categories are different questions', status: D, levels: [DIR], sources: ['sfStages', 'sbi'], links: [], body: [
      'A sales stage says where a deal is in your sales process: discovery, evaluation, proposal, negotiation. Teams define the stages when they map their process, and each stage carries a win probability. (Read, Trailhead)',
      'A forecast category says how confident the rep is that the deal closes this period. SBI\'s guide advises keeping the two separate, because one records progress and the other confidence. (Read, SBI)',
      'They come apart in both directions. A deal can be late in the process and still unlikely this quarter because the buyer\'s budget moved; a deal can be early in the process with a hard deadline that makes it likely. (Inferred)',
      'This deck is about stages and qualification: what has to be true for a deal to move forward at all. Forecasting, the Sales forecasting deck in this lane, is about what the business can plan on this period. (Inferred)'
    ] },
    { id: 'qf1-2', title: 'Exit criteria: what the buyer did, not what the rep did', status: D, levels: [DIR, VP], sources: ['sfStages', 'meddicc'], links: [], body: [
      'An exit criterion is the test a deal must pass to leave a stage. Each stage\'s probability only means something if deals reach the stage the same way. (Read, Trailhead, for stage probabilities; Inferred for the rest)',
      'Write exit criteria as things the buyer did or confirmed: agreed the problem is worth solving, named who signs, scheduled the technical review, shared the procurement steps. A rep\'s activity, such as sending a proposal, is not evidence the buyer moved. (Inferred)',
      'MEDDPICC\'s elements make good exit tests because each is something you learn from the buyer: the metrics they will judge success by, the economic buyer, their decision criteria and process, the paper process from decision to signature. (Read, MEDDICC)',
      'When deals reach late stages without meeting the criteria, the stage probabilities drift above what actually closes. Checking win rates by stage against the table is how you catch it. (Inferred)'
    ] },
    { id: 'qf1-3', title: 'BANT and its limits', status: D, levels: [DIR], sources: ['sbi'], links: ['dr-sav-01'], body: [
      'BANT stands for budget, authority, need and timeline. It is the shortest of the common qualification checklists. (Inferred: common usage; no source opened)',
      'SBI\'s guide defines its Commit category with similar ideas: a deal expected to close this quarter based on need, timing, budget and access to the decision-maker. (Read, SBI)',
      'BANT asks whether a deal is real; it says little about how the buyer will decide or what competes for the money. In complex sales with several approvers, a deal can pass all four letters and still stall in procurement. (Inferred)',
      'BANT is most useful early, to decide whether a lead deserves a rep\'s time. Dry Run\'s card on qualified pipeline, linked below, covers how teams define a qualified deal in their own reports. (Inferred)'
    ] },
    { id: 'qf1-4', title: 'MEDDIC, MEDDICC and MEDDPICC', status: D, levels: [DIR, VP], sources: ['meddicc'], links: [], body: [
      'MEDDIC came from PTC in the 1990s; the MEDDICC site credits Dick Dunkel with creating it there in 1996, and Jack Napoli and Dick Dunkel elsewhere on the same page. (Read, MEDDICC)',
      'MEDDIC is Metrics (the measurable value your solution provides), Economic buyer (the person with overall authority), Decision criteria, Decision process, Identify pain, and Champion (a person inside with power, influence and credibility). (Read, MEDDICC)',
      'MEDDICC adds Competition: anything that competes for the same resources, including doing nothing. MEDDPICC adds Paper process, the steps from decision to signature, and reads the I as Implicate the pain. (Read, MEDDICC)',
      'The letters are a checklist of what you know and what you do not. A gap is a question for the next buyer meeting, not a reason to mark the field complete. (Inferred)'
    ] },
    { id: 'qf1-5', title: 'MEDDPICC or SPICED: choosing a framework', status: D, levels: [VP], sources: ['meddicc', 'spiced'], links: [], body: [
      'SPICED, from Winning by Design, has five elements: Situation, Pain, Impact, Critical event and Decision. The Critical event is the deadline or outside force that sets when a decision must be made. (Read, Winning by Design)',
      'MEDDPICC goes deeper into the buying committee and the paper process, which suits large enterprise deals with procurement and legal steps. SPICED centers on the customer\'s situation, pain and impact, which Winning by Design applies across the whole customer journey, not only the first sale. (Read, MEDDICC and Winning by Design, for the elements; Inferred for the fit)',
      'The choice matters less than using one framework the same way across the team, so a manager can compare deals and a forecast category means the same thing on every rep\'s list. (Inferred)'
    ] },
    { id: 'qf1-6', title: 'Qualifying out', status: D, levels: [DIR, VP], sources: ['sbi', 'meddicc'], links: [], body: [
      'Qualifying out means closing a deal as lost, or moving it back, once you learn it cannot close: no economic buyer will engage, the pain is not worth solving, or the paper process cannot finish in time. (Inferred)',
      'A pipeline full of deals that will not close hides the real coverage gap and spends rep time on the wrong accounts. SBI\'s guide treats pipeline management and forecasting together. (Read, SBI, for the link; Inferred for the rest)',
      'A team that never qualifies out shows it in the numbers: deals that sit in one stage far longer than the stage\'s usual time, and close dates that move every month. (Inferred)',
      'Reward the call, not the size of the pipeline: a rep who drops a dead deal early has improved the forecast. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'QF1-01', lesson: 'qf1-1', level: 'Understand', stem: 'What does a sales stage record that a forecast category does not?',
      options: ['How confident the rep is that the deal closes this quarter', 'Where the deal is in the sales process', 'Which manager approved the deal\'s discount', 'The amount finance will recognize as revenue'], answer: 1,
      why: 'Stages track progress through the process; categories track confidence for the period. SBI advises keeping them separate.',
      whyNot: { 0: 'That is the forecast category.', 2: 'Discount approvals are not what a stage records.', 3: 'Revenue recognition is a finance question, separate from both fields.' } },
    { id: 'QF1-02', lesson: 'qf1-1', level: 'Analyze', stem: 'A deal is in Negotiation, but the buyer just told you its budget moved to next fiscal year. What does that say about stage and category?',
      options: ['Move it back to Discovery so stage and category match', 'Delete the deal; budget changes always end the sale', 'Keep it in Commit because negotiation is a late stage', 'The stage can stay late while the category drops'], answer: 3,
      why: 'Progress through the process and confidence for this period are separate; this deal is far along but unlikely this quarter.',
      whyNot: { 0: 'The buyer has not gone back to discovery; changing the stage to fit the category hides real progress.', 1: 'A budget moving to next year is a timing change, not the end of the deal.', 2: 'Commit needs a close this period; a stage alone does not earn it.' } },
    { id: 'QF1-03', lesson: 'qf1-1', level: 'Remember', stem: 'According to SBI\'s guide, why should sales stage and forecast category be kept as separate fields?',
      options: ['One records progress and the other confidence', 'CRMs cannot store both values on one record', 'Finance owns the stage and sales owns the category', 'Stages expire at the end of each quarter'], answer: 0,
      why: 'SBI\'s guide advises keeping them separate because the stage records progress and the category records confidence.',
      whyNot: { 1: 'Both fields sit on the same opportunity record in common CRMs.', 2: 'The guide does not split ownership this way.', 3: 'Stages do not expire; deals stay in a stage until they move.' } },
    { id: 'QF1-04', lesson: 'qf1-2', level: 'Apply', stem: 'Which is the best exit criterion for leaving a Discovery stage?',
      options: ['The rep has sent a follow-up email with case studies', 'The rep has logged three calls with the account', 'The buyer agrees the problem is worth solving now', 'Marketing has scored the lead above its threshold'], answer: 2,
      why: 'Exit criteria work best as things the buyer did or confirmed; agreement that the problem is worth solving is buyer evidence.',
      whyNot: { 0: 'Sending material is rep activity; it says nothing about the buyer.', 1: 'Call count measures effort, not buyer progress.', 3: 'A lead score happens before discovery and is not buyer confirmation.' } },
    { id: 'QF1-05', lesson: 'qf1-2', level: 'Evaluate', stem: 'Deals in your Proposal stage close at 18%, though the stage table says 50%. Most reached Proposal right after a first demo. What is the most likely cause?',
      options: ['Deals enter Proposal without meeting exit criteria', 'The stage table should be raised to fit the deals it holds', 'Reps are being too cautious with their categories', 'The demo team is converting too many meetings'], answer: 0,
      why: 'When deals reach a stage without passing its tests, the stage holds deals that are less advanced than the probability assumes.',
      whyNot: { 1: 'Raising a probability that history contradicts makes it less accurate.', 2: 'Categories are a separate field; the gap is between stage probability and outcomes.', 3: 'More demos do not explain why deals in Proposal fail to close.' } },
    { id: 'QF1-06', lesson: 'qf1-2', level: 'Understand', stem: 'Why do MEDDPICC elements make good exit criteria?',
      options: ['They are scored automatically by the CRM for each stage', 'Each one is a count of rep activity', 'Each is learned from the buyer, so it is evidence', 'They replace stage probabilities entirely'], answer: 2,
      why: 'Metrics, the economic buyer, decision criteria and process and the paper process all come from the buyer, so meeting them shows the buyer moved.',
      whyNot: { 0: 'Someone has to learn and record them; the CRM does not score them on its own.', 1: 'They are facts about the buyer, not rep activity.', 3: 'Stages still carry probabilities; exit criteria keep those numbers honest.' } },
    { id: 'QF1-07', lesson: 'qf1-3', level: 'Remember', stem: 'What do the four letters of BANT usually stand for?',
      options: ['Benefit, Approval, Need, Terms', 'Budget, Authority, Need, Timeline', 'Buyer, Agreement, Negotiation, Timing', 'Budget, Alignment, Next step, Trigger'], answer: 1,
      why: 'BANT is budget, authority, need and timeline.',
      whyNot: { 0: 'Benefit and terms are not part of the acronym.', 2: 'None of these are BANT\'s letters except timing.', 3: 'Alignment, next step and trigger are not BANT.' } },
    { id: 'QF1-08', lesson: 'qf1-3', level: 'Analyze', stem: 'A deal passes all four BANT checks but then stalls for two months in procurement and legal review. What did BANT not cover?',
      options: ['Whether the buyer had money set aside', 'Whether there was a real need', 'Whether someone could approve it', 'How the buyer decides and signs'], answer: 3,
      why: 'BANT asks whether a deal is real; it says little about the decision process and the paper process, which is where this deal stalled.',
      whyNot: { 0: 'Budget is the B in BANT, and the deal passed it.', 1: 'Need is the N, and the deal passed it.', 2: 'Authority is the A; the stall is in the steps after the decision.' } },
    { id: 'QF1-09', lesson: 'qf1-4', level: 'Remember', stem: 'Which element does MEDDICC add to MEDDIC?',
      options: ['Competition', 'Champion', 'Close plan', 'Commercial terms'], answer: 0,
      why: 'MEDDICC adds Competition to MEDDIC: anything that competes for the same resources.',
      whyNot: { 1: 'Champion is the first C, already in MEDDIC.', 2: 'A close plan is not one of the letters.', 3: 'Commercial terms are part of the paper process, which MEDDPICC adds.' } },
    { id: 'QF1-10', lesson: 'qf1-4', level: 'Understand', stem: 'What does the P that MEDDPICC adds cover?',
      options: ['The price the buyer has agreed to pay on the order', 'The steps from the decision to a signature', 'The pain the buyer described in discovery', 'The partner who referred the deal'], answer: 1,
      why: 'Paper process is the set of steps after the decision process that takes a deal from decision to signature.',
      whyNot: { 0: 'Price is not an element of the framework.', 2: 'Pain is the I, Identify or Implicate the pain.', 3: 'Partners are not one of the letters.' } },
    { id: 'QF1-11', lesson: 'qf1-4', level: 'Apply', stem: 'Your champion is enthusiastic, but nobody has met the person who can approve the spend. Which MEDDPICC gap is this?',
      options: ['Metrics', 'Decision criteria', 'Economic buyer', 'Paper process'], answer: 2,
      why: 'The economic buyer is the person with overall authority in the decision; a champion is not a substitute.',
      whyNot: { 0: 'Metrics are the measures of value, not the approver.', 1: 'Decision criteria are what the buyer judges on, not who approves.', 3: 'Paper process comes after the decision; the gap here is who decides.' } },
    { id: 'QF1-12', lesson: 'qf1-5', level: 'Remember', stem: 'In SPICED, what does the Critical event describe?',
      options: ['The first meeting with the buyer', 'The biggest problem in the buyer\'s current process today', 'The rep\'s planned close date', 'The deadline or force that sets when they must decide'], answer: 3,
      why: 'Winning by Design defines the Critical event as the deadline or outside force that sets when a decision must be made.',
      whyNot: { 0: 'A first meeting is a seller event.', 1: 'That is Pain.', 2: 'A rep\'s close date is a guess unless the buyer\'s deadline backs it.' } },
    { id: 'QF1-13', lesson: 'qf1-5', level: 'Evaluate', stem: 'A team sells six-figure deals to enterprises with long procurement and legal reviews. Which framework fits its deal reviews best, and why?',
      options: ['BANT, because it is the quickest checklist for reps to fill in', 'SPICED alone, because it centers on the customer\'s situation', 'MEDDPICC, for its depth on the buying committee and paper process', 'None; qualification should be left to each rep'], answer: 2,
      why: 'MEDDPICC spells out the economic buyer, decision process and paper process, which is where long enterprise deals stall.',
      whyNot: { 0: 'BANT is useful early but says little about how the buyer decides and signs.', 1: 'SPICED does name the Decision; the point is that MEDDPICC goes deeper on procurement steps.', 3: 'Without a shared framework, deals and categories are not comparable across reps.' } },
    { id: 'QF1-14', lesson: 'qf1-6', level: 'Apply', stem: 'Three months in, the buyer\'s executive still will not meet, and the project has no budget line. What should the rep do?',
      options: ['Qualify out or move it back, and say why', 'Keep it in the pipeline to protect coverage', 'Move it to Commit to get management attention', 'Raise the amount so it gets reviewed sooner'], answer: 0,
      why: 'A deal with no engaged economic buyer and no budget cannot close as things stand; dropping or moving it back makes pipeline and forecast more accurate.',
      whyNot: { 1: 'Dead deals inflate coverage and hide the real gap.', 2: 'Commit with no buyer evidence makes the forecast less accurate.', 3: 'Changing the amount does not change the deal\'s chances.' } },
    { id: 'QF1-15', lesson: 'qf1-6', level: 'Analyze', stem: 'Which pattern in a team\'s pipeline most suggests it does not qualify out?',
      options: ['A few deals closed lost early in the quarter', 'Many deals sitting in one stage far past its usual time', 'Win rates by stage that closely match the team\'s stage table', 'New deals created at a steady pace'], answer: 1,
      why: 'Deals that never leave a stage, with close dates that keep moving, are the usual sign that dead deals are kept open.',
      whyNot: { 0: 'Closing deals lost early is what qualifying out looks like.', 2: 'Stage win rates matching the table is a sign of a healthy process.', 3: 'Steady creation says nothing about whether old deals are cleared.' } }
  ],
  cards: [
    { id: 'QF1C-01', front: 'Sales stage', back: 'Where a deal is in your sales process. Each stage carries a win probability.' },
    { id: 'QF1C-02', front: 'Stage or category?', back: 'Stage records progress; forecast category records confidence for the period. Keep them separate (SBI).' },
    { id: 'QF1C-03', front: 'Exit criterion', back: 'The test a deal must pass to leave a stage, written as something the buyer did or confirmed.' },
    { id: 'QF1C-04', front: 'BANT', back: 'Budget, authority, need, timeline. Quick early qualification; light on how the buyer decides and signs.' },
    { id: 'QF1C-05', front: 'MEDDIC', back: 'Metrics, Economic buyer, Decision criteria, Decision process, Identify pain, Champion. From PTC in the 1990s.' },
    { id: 'QF1C-06', front: 'MEDDICC', back: 'MEDDIC plus Competition: anything competing for the same resources, including doing nothing.' },
    { id: 'QF1C-07', front: 'MEDDPICC', back: 'MEDDICC plus Paper process (decision to signature); the I reads Implicate the pain.' },
    { id: 'QF1C-08', front: 'Economic buyer', back: 'The person with overall authority in the buying decision.' },
    { id: 'QF1C-09', front: 'Champion', back: 'A person inside the buyer with power, influence and credibility who sells for you.' },
    { id: 'QF1C-10', front: 'SPICED', back: 'Situation, Pain, Impact, Critical event, Decision (Winning by Design).' },
    { id: 'QF1C-11', front: 'Qualifying out', back: 'Closing or moving back a deal once you learn it cannot close, so pipeline and forecast stay honest.' },
    { id: 'QF1C-12', front: 'Sign a team does not qualify out', back: 'Deals parked in one stage far past its usual time, with close dates that keep moving.' }
  ]
};
