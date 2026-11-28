// Deal reviews, enablement and hiring (dv1), Sales leadership lane. Outline approved by Kristen Nov 28, 2026 (Phase 2
// decisions 1 and 2). Every lesson paragraph ends with its tier. Questions are original.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp';
module.exports = {
  deck: { id: 'dv1', lane: 'sales', title: 'Deal reviews, enablement and hiring', prefix: 'dv1', qPrefix: 'DV1', cPrefix: 'DV1C' },
  lessons: [
    { id: 'dv1-1', title: 'Running a deal review', status: D, levels: [DIR, VP], sources: ['fmReview'], links: [], body: [
      'A deal review is a working session on one important opportunity: what the team knows, what it does not, the strategy, and the actions to carry it out. Force Management contrasts this with the 30-second "is it still on track?" question asked in the middle of a forecast call. (Read, Force Management)',
      'Its practices: the manager reads the CRM record beforehand so the meeting is not spent catching up; the rep gets the first five minutes uninterrupted to cover the deal, its strengths and concerns; then the manager asks about execution. (Read, Force Management)',
      'Agreeing next steps is not the end. Force Management suggests testing whether the rep can carry out each action, who leads it, whether they have the skills and resources, and how they will prepare; the gaps are where the coaching is. (Read, Force Management)',
      'Keep the deal review separate from the forecast call. The forecast call asks what will close; the deal review asks how to win this one. (Inferred; see the operating cadence deck in the Chief Revenue Officer lane)'
    ] },
    { id: 'dv1-2', title: 'Questions that find the gaps', status: D, levels: [DIR], sources: ['sbiCoach', 'meddicc'], links: [], body: [
      'SBI\'s five deal coaching questions: What is the business need? What is the unique value you bring? Who is making the decision and what is your relationship with them? How will the competition try to beat you? Why will you win? (Read, SBI)',
      'Each question has a coaching point: help the rep prepare better questions for the customer, rehearse the value proposition, map a path to the real decision-maker, compare strengths with competitors, and write down concrete reasons to win. (Read, SBI)',
      'A qualification framework turns the review into a checklist of known and unknown. Walking MEDDPICC letter by letter shows which gap to close next: no metrics, no economic buyer, an unknown paper process. (Read, MEDDICC, for the elements; Inferred for the use)',
      '"I don\'t know" is a useful answer: it names the next buyer question. A review that punishes it teaches reps to guess. (Inferred)'
    ] },
    { id: 'dv1-3', title: 'Coaching from evidence', status: D, levels: [DIR], sources: ['fmReview'], links: [], body: [
      'Coach from what happened, not from the rep\'s summary of it: call recordings, emails, the mutual plan, the CRM history. Evidence settles whether the buyer really agreed to the next step. (Inferred)',
      'Force Management suggests the manager set up role-plays for actions the rep has not done before, such as a first meeting with a CFO: who sets up the meeting, the agenda, and how the rep aligns with the executive beforehand. (Read, Force Management)',
      'Pick one skill per rep per month. A rep who skips implication questions, or who never reaches the economic buyer, improves faster on one focused fix than on a list of ten. (Inferred)'
    ] },
    { id: 'dv1-4', title: 'Onboarding against ramp', status: D, levels: [DIR, VP], sources: ['bridge2026'], links: [], body: [
      'Ramp is the gap between a hire\'s start date and full productivity. The Bridge Group\'s 2026 report put average account executive ramp at 6.2 months, the highest in its study history. (Read, Bridge Group)',
      'A shorter ramp brings a new rep to full output sooner, which adds bookings the capacity plan can count on, so onboarding is a capacity lever, not only a training program. (Inferred)',
      'Set milestones a new rep can hit and a manager can check: products and pitch certified by week four, first meetings booked by week six, first opportunities created by month two, first deal closed by month four. These numbers are illustrative; set your own from your sales cycle. (Inferred)'
    ] },
    { id: 'dv1-5', title: 'Hiring and managing out', status: D, levels: [VP], sources: ['bridge2026'], links: [], body: [
      'The Bridge Group\'s 2026 survey found average experience at hire for account executives rose to 3.7 years, from 2.7 years in 2022, as rising ramp costs push companies toward experienced hires. (Read, Bridge Group)',
      'Hire against the motion: the profile that wins short inside-sales deals differs from the one that runs nine-month enterprise cycles. Test for the work, for example with a mock discovery call, rather than for confidence in an interview. (Inferred)',
      'The same report found 57% of reps at quota in the group most engaged with AI tools against 39% in the least engaged, and calls this observational. A correlation like that does not show the tools caused the difference. (Read, Bridge Group; Inferred for the caution)',
      'Managing out is part of the job. Set clear expectations and a dated plan, coach to it, and decide on the evidence; leaving a rep who cannot ramp in a territory costs the territory months of coverage. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'DV1-01', lesson: 'dv1-1', level: 'Remember', stem: 'In Force Management\'s approach, who speaks first in a deal review, and for how long?',
      options: ['The manager, to set the agenda for ten minutes', 'The sales engineer, to cover technical risks', 'The account team in turn, two minutes each', 'The rep, for about five minutes uninterrupted'], answer: 3,
      why: 'Force Management gives the rep the first five minutes uninterrupted to cover the deal, its strengths and concerns.',
      whyNot: { 0: 'The manager prepares beforehand and listens first.', 1: 'The extended team joins later, for execution planning.', 2: 'The format starts with the rep\'s update.' } },
    { id: 'DV1-02', lesson: 'dv1-1', level: 'Understand', stem: 'Why should a deal review be separate from the forecast call?',
      options: ['One asks what will close; the other asks how to win', 'Forecast calls are for finance, and deal reviews are for sales', 'Deal reviews only cover lost deals', 'The CRM cannot show both at once'], answer: 0,
      why: 'The forecast call is about what the business can plan on; a deal review works on the strategy for one opportunity.',
      whyNot: { 1: 'The forecast call is a sales meeting.', 2: 'Deal reviews work on live deals.', 3: 'Tooling is not the reason.' } },
    { id: 'DV1-03', lesson: 'dv1-1', level: 'Apply', stem: 'A review ends with "set up a meeting with the CFO." Per Force Management, what should the manager do next?',
      options: ['Close the review; the action is agreed and recorded in the CRM', 'Add the meeting to the forecast as Commit', 'Test whether the rep can run it and how they will prepare', 'Ask the CFO directly for the decision'], answer: 2,
      why: 'Force Management suggests testing execution confidence: who leads, whether they have the skills and resources, and how they will prepare.',
      whyNot: { 0: 'Stopping at the action list misses where the coaching happens.', 1: 'A planned meeting is not buyer evidence for Commit.', 3: 'Going around the rep does not build the rep\'s ability or the deal plan.' } },
    { id: 'DV1-04', lesson: 'dv1-2', level: 'Remember', stem: 'Which is one of SBI\'s five deal coaching questions?',
      options: ['How many calls have you logged on this account?', 'How will the competition try to beat you?', 'What discount will it take?', 'When will you update the CRM?'], answer: 1,
      why: 'SBI\'s list includes "How will the competition try to beat you?"',
      whyNot: { 0: 'Activity counts are not on the list.', 2: 'Discounting is not one of the five.', 3: 'CRM updates are not one of the five.' } },
    { id: 'DV1-05', lesson: 'dv1-2', level: 'Analyze', stem: 'Walking MEDDPICC, the rep knows the champion and the metrics, but not who signs or how procurement works. Which gaps come next?',
      options: ['Economic buyer and paper process', 'Champion and competition', 'Metrics and implicate the pain', 'Decision criteria and the champion\'s influence'], answer: 0,
      why: 'Who signs is the economic buyer; how procurement works is the paper process.',
      whyNot: { 1: 'The champion is already known.', 2: 'Metrics are known; the missing pieces are about the decision.', 3: 'The champion is known, and decision criteria are not what was described.' } },
    { id: 'DV1-06', lesson: 'dv1-2', level: 'Evaluate', stem: 'A rep answers "I don\'t know" about the buyer\'s decision process. What is the best response?',
      options: ['Mark the deal as lost', 'Ask the rep to estimate it so the field is filled in today', 'Make it the next buyer question and plan who asks it', 'Move on and revisit it next quarter'], answer: 2,
      why: '"I don\'t know" names the next question for the buyer; turning it into an action closes the gap.',
      whyNot: { 0: 'An unknown is a gap, not a loss.', 1: 'Guessing hides the gap and teaches reps to invent answers.', 3: 'Waiting a quarter on a key unknown risks the deal.' } },
    { id: 'DV1-07', lesson: 'dv1-3', level: 'Apply', stem: 'A rep has never met a CFO and has one booked next week. Per Force Management, what should the manager set up?',
      options: ['A discount approval ready in case the CFO asks for one', 'A second rep to run the meeting instead', 'Nothing; experience comes from doing it', 'A role-play covering the setup, agenda and alignment'], answer: 3,
      why: 'Force Management suggests role-plays for actions the rep has not done before, covering who sets up the meeting, the agenda and how the rep aligns beforehand.',
      whyNot: { 0: 'Price is not the skill gap.', 1: 'Replacing the rep does not build the rep\'s skill.', 2: 'A high-stakes first attempt with no preparation is avoidable risk.' } },
    { id: 'DV1-08', lesson: 'dv1-3', level: 'Understand', stem: 'Why coach from call recordings and emails rather than the rep\'s summary?',
      options: ['Summaries are not allowed in deal reviews', 'Evidence shows what the buyer actually agreed to', 'Recordings replace the need for any deal review at all', 'Emails are required for the forecast'], answer: 1,
      why: 'The record settles whether the buyer really agreed to a next step, which a summary can overstate.',
      whyNot: { 0: 'Summaries are fine as a start; they are not evidence.', 2: 'Recordings support the review; they do not replace it.', 3: 'The forecast does not require emails.' } },
    { id: 'DV1-09', lesson: 'dv1-4', level: 'Understand', stem: 'Why call onboarding a capacity lever?',
      options: ['It lowers base salaries during ramp', 'A shorter ramp brings new reps to full output sooner', 'It removes the need to give new reps any quota in their first year', 'It shortens the sales cycle for all reps'], answer: 1,
      why: 'Faster ramp means a new rep reaches full output sooner, which adds bookings the capacity plan can count on.',
      whyNot: { 0: 'Onboarding does not change pay.', 2: 'New reps still carry ramped quotas.', 3: 'It speeds new reps, not every deal.' } },
    { id: 'DV1-10', lesson: 'dv1-4', level: 'Apply', stem: 'Which is the best onboarding milestone for a new account executive?',
      options: ['Attend every team meeting in month one', 'Read the full product documentation', 'Shadow senior reps for six months before selling anything', 'First opportunities created by the end of month two'], answer: 3,
      why: 'A good milestone is something the rep can hit and the manager can check, tied to producing pipeline.',
      whyNot: { 0: 'Attendance does not show progress.', 1: 'Reading is hard to check and not tied to output.', 2: 'Six months of shadowing delays ramp.' } },
    { id: 'DV1-11', lesson: 'dv1-5', level: 'Remember', stem: 'What happened to average experience at hire for account executives in the Bridge Group\'s 2026 survey?',
      options: ['It rose to 3.7 years from 2.7 in 2022', 'It fell to 1.5 years from 2.7 in 2022', 'It stayed at 2.7 years', 'It rose to 6.2 years'], answer: 0,
      why: 'The report found 3.7 years, up from 2.7 years in 2022, as rising ramp costs push companies toward experienced hires.',
      whyNot: { 1: 'It rose, not fell.', 2: 'It changed.', 3: 'Six point two is the ramp time in months, not experience in years.' } },
    { id: 'DV1-12', lesson: 'dv1-5', level: 'Evaluate', stem: 'Reps most engaged with AI tools were at quota 57% of the time against 39% for the least engaged. What can you conclude?',
      options: ['AI tools cause an 18-point rise in attainment', 'Every rep should now be required to use the AI tools', 'The two go together; this data cannot show cause', 'AI tools lower attainment for most reps'], answer: 2,
      why: 'The Bridge Group calls the data observational: stronger reps may simply use more tools. It shows association, not cause.',
      whyNot: { 0: 'That claims a cause the data cannot show.', 1: 'A mandate rests on the causal claim the data does not support.', 3: 'The data shows the reverse association.' } }
  ],
  cards: [
    { id: 'DV1C-01', front: 'Deal review', back: 'A working session on one opportunity: known, unknown, strategy, actions.' },
    { id: 'DV1C-02', front: 'Rep\'s first five minutes', back: 'An uninterrupted update on the deal, its strengths and concerns (Force Management).' },
    { id: 'DV1C-03', front: 'Testing execution', back: 'Who leads each action, with what skills and resources, and how they will prepare.' },
    { id: 'DV1C-04', front: 'SBI\'s five deal questions', back: 'Business need; unique value; who decides; how competition will try to win; why you will win.' },
    { id: 'DV1C-05', front: '"I don\'t know" in a review', back: 'The next buyer question, not a failure.' },
    { id: 'DV1C-06', front: 'Coaching from evidence', back: 'Recordings, emails and CRM history, not the rep\'s summary.' },
    { id: 'DV1C-07', front: 'Role-play before a first', back: 'Rehearse setup, agenda and executive alignment before a meeting the rep has not done before.' },
    { id: 'DV1C-08', front: 'Onboarding as capacity', back: 'A shorter ramp brings new reps to full output sooner, adding bookings.' },
    { id: 'DV1C-09', front: 'Experience at hire (Bridge Group 2026)', back: '3.7 years, up from 2.7 in 2022.' },
    { id: 'DV1C-10', front: 'Observational data', back: 'Shows things go together, not that one causes the other.' }
  ]
};
