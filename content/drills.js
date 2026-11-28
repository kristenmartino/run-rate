// Sales ops diagnosis drills RTD-1..8 (RevOps lane). Outline approved by Kristen Nov 28, 2026 (Phase 2 decisions 6A and
// 7A: eight diagnosis drills with the RTD- prefix; behavioral questions link Dry Run B-123..128 instead of being written
// again). Each drill: a short data table, a written answer, then the model answer and a four-line rubric, self-scored.
// Every number comes from math/numbers.js (groups d1..d8) through {{key|format}}. The companies and data are invented.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp';
module.exports = {
  drills: [
    { id: 'RTD-1', title: 'Win rate fell eight points', status: D, levels: [DIR, VP],
      situation: 'The Chief Revenue Officer (CRO) opens the quarterly review: "Win rate fell from {{d1.t2r|%0}} to {{d1.t3r|%0}}. What happened to the sales team?" You have closed opportunities (won plus lost) by segment for the last two quarters.',
      table: { cols: ['Segment', 'Q2 closed', 'Q2 won', 'Q2 win rate', 'Q3 closed', 'Q3 won', 'Q3 win rate'], rows: [
        ['Small business', '{{d1.s2c}}', '{{d1.s2w}}', '{{d1.s2r|%1}}', '{{d1.s3c}}', '{{d1.s3w}}', '{{d1.s3r|%1}}'],
        ['Mid-market', '{{d1.m2c}}', '{{d1.m2w}}', '{{d1.m2r|%1}}', '{{d1.m3c}}', '{{d1.m3w}}', '{{d1.m3r|%1}}'],
        ['Enterprise', '{{d1.e2c}}', '{{d1.e2w}}', '{{d1.e2r|%1}}', '{{d1.e3c}}', '{{d1.e3w}}', '{{d1.e3r|%1}}'],
        ['All', '{{d1.t2c}}', '{{d1.t2w}}', '{{d1.t2r|%1}}', '{{d1.t3c}}', '{{d1.t3w}}', '{{d1.t3r|%1}}'] ] },
      ask: 'What explains the drop, how much of it is the sales team, and what do you tell the Chief Revenue Officer?',
      model: [
        'Look at the mix before the people. Small business went from {{d1.smb2|%0}} of closed opportunities to {{d1.smb3|%0}}, and it wins far less often than the other segments. (Computed)',
        'At Q2\'s mix, Q3\'s segment win rates would give {{d1.mixed|%1}}: about {{d1.rateEffect|1}} points of the {{d1.drop|1}}-point drop come from lower rates inside segments and {{d1.mixEffect|1}} from the shift toward small business. Using Q3\'s mix with Q2\'s rates instead gives {{d1.rateEffect2|1}} and {{d1.mixEffect2|1}}; the split depends on the base, and mix is the larger part either way. (Computed)',
        'Ask where the extra small-business opportunities came from (a new inbound program, a lower qualification bar) and whether the definition of a closed-lost opportunity changed, for example a pipeline clean-up that closed out old deals. (Inferred)',
        'Tell the Chief Revenue Officer: most of the drop is mix, not selling, but every segment\'s win rate fell, small business most, and that part is worth a look; report win rate by segment from now on. (Inferred)' ],
      rubric: ['Splits the change into mix and within-segment rate before blaming the team', 'Quantifies both parts with the numbers in the table', 'Checks for a definition or clean-up change behind the closed-lost count', 'Gives a clear message and a reporting change'],
      links: ['lf1-4', 'lf1-5'], outside: ['dr-fn-03', 'dr-b-125'] },
    { id: 'RTD-2', title: 'MQLs up, pipeline flat', status: D, levels: [DIR],
      situation: 'Marketing reports MQLs up {{d2.mqlGrowth|%0}} quarter on quarter. Pipeline created rose {{d2.pipeGrowth|%1}}. Sales says the leads are worse; marketing says sales is not working them.',
      table: { cols: ['Quarter', 'MQLs', 'Accepted by sales (SAL)', 'Opportunities', 'Pipeline created'], rows: [
        ['Q2', '{{d2.mql2}}', '{{d2.sal2}}', '{{d2.opp2}}', '{{d2.pipe2|$}}'],
        ['Q3', '{{d2.mql3}}', '{{d2.sal3}}', '{{d2.opp3}}', '{{d2.pipe3|$}}'],
        ['Q3, new content syndication program only', '{{d2.syn}}', '{{d2.synSal}}', '—', '—'] ] },
      ask: 'Who is right, what do you change, and what should the funnel report show from now on?',
      model: [
        'Acceptance fell from {{d2.acc2|%0}} to {{d2.acc3|%0}}. The new syndication program brought {{d2.syn}} MQLs and sales accepted {{d2.synSal}}, {{d2.synAcc|%1}}. Without it, Q3 acceptance was {{d2.coreAcc3|%0}}, close to Q2. (Computed)',
        'So the growth came from one low-intent source, and outside it sales accepted leads at about the Q2 rate. The data supports sales\'s reading; nothing in it shows leads going unworked. (Computed; Inferred for the reading)',
        'Change the definition: leads from that source need a fit check or an engagement step before they count as MQLs. Keep the program if its leads convert later in nurture. (Inferred)',
        'Report MQLs, SALs and acceptance by source, and set the marketing target on accepted leads or pipeline, not raw MQLs. (Inferred)' ],
      rubric: ['Computes acceptance overall and by source', 'Finds the single source behind the growth', 'Changes the MQL definition for that source rather than the whole funnel', 'Moves the target or report to accepted leads or pipeline'],
      links: ['lf1-2', 'lr1-3'], outside: ['dr-b-128'] },
    { id: 'RTD-3', title: 'Discounts creep at quarter end', status: D, levels: [DIR, VP],
      situation: 'Finance asks the deal desk why average discount rose to {{d3.avg|%1}} last quarter. Bookings and average discount by part of the quarter:',
      table: { cols: ['Weeks', 'Bookings', 'Average discount'], rows: [
        ['1–4', '{{d3.b1|$}}', '{{d3.a1|%0}}'], ['5–8', '{{d3.b2|$}}', '{{d3.a2|%0}}'], ['9–11', '{{d3.b3|$}}', '{{d3.a3|%0}}'], ['12–13', '{{d3.b4|$}}', '{{d3.a4|%0}}'], ['Quarter', '{{d3.book|$}}', '{{d3.avg|%1}}'] ] },
      ask: 'What is happening, what would you check next, and what would you change?',
      model: [
        'The last two weeks carry {{d3.lastShare|%1}} of bookings at {{d3.a4|%0}} average discount; the first eleven weeks averaged {{d3.early|%1}}, weighted by bookings like the quarter\'s {{d3.avg|%1}}. The quarter\'s average is driven by the end. (Computed)',
        'Check how many of the late deals went over a discount band, who approved them, and whether they had been forecast in Commit earlier in the quarter or appeared late. (Inferred)',
        'The pattern is consistent with the desk being used to buy deals; buyers\' own quarter-end timing and a different deal mix are the alternatives the checks rule in or out. Hold the published bands, require a give-get for discounts above them (a longer term, a reference, earlier payment), and report discount by week to sales leadership. (Inferred)',
        'Look at comp too: if reps are paid on bookings with no discount effect, the plan rewards the behavior. (Inferred)' ],
      rubric: ['Shows the quarter-end share and the early-quarter average', 'Proposes specific checks: band breaches, approvers, forecast history', 'Recommends enforcing bands with give-gets, not banning discounts', 'Connects the pattern to incentives'],
      links: ['dd1-3', 'dd1-5'], outside: ['gc-pricing', 'dr-b-124'] },
    { id: 'RTD-4', title: 'The commit keeps missing', status: D, levels: [DIR, VP],
      situation: 'The company missed its Commit forecast again: {{d4.ct|$}} committed, {{d4.wt|$}} closed, {{d4.tErr|%1}} over. Commit and closed by manager:',
      table: { cols: ['Manager', 'Commit', 'Closed', 'Over (under) closed'], rows: [
        ['Avery', '{{d4.c1|$}}', '{{d4.w1|$}}', '{{d4.e1|%1}}'], ['Blake', '{{d4.c2|$}}', '{{d4.w2|$}}', '{{d4.e2|%1}}'], ['Casey', '{{d4.c3|$}}', '{{d4.w3|$}}', '{{d4.e3|%1}}'], ['Drew', '{{d4.c4|$}}', '{{d4.w4|$}}', '{{d4.e4|%1}}'] ] },
      ask: 'Where is the problem, and what do you change in the forecast process?',
      model: [
        'Casey\'s team committed {{d4.e3|%0}} more than it closed (percentages here use closed as the base). Without Casey, the other three were {{d4.ex3|%1}} over in total. Most of the miss is one submitter; one quarter is not enough to clear the process. (Computed; Inferred for the reading)',
        'Check Casey\'s committed deals against the Commit definition: which had a confirmed close plan and economic buyer, and which slipped or were lost. (Inferred)',
        'Score accuracy by submitter and category every quarter and show it to them. Managers who see their own track record adjust. (Inferred; see the annual planning deck)',
        'Do not raise everyone\'s haircut to cover one team; that penalizes the accurate managers. (Inferred)' ],
      rubric: ['Breaks the miss down by submitter', 'Quantifies the rest of the team without the outlier', 'Checks the outlier\'s deals against the Commit definition', 'Fixes the process with scored accuracy, not a blanket haircut'],
      links: ['ap1-3', 'fc1-6'], outside: ['dr-sav-04'] },
    { id: 'RTD-5', title: 'The enterprise cycle got longer', status: D, levels: [DIR],
      situation: 'Average enterprise sales cycle rose from {{d5.t2}} to {{d5.t3}} days. The VP of Sales wants to know why. Average days in each stage for enterprise deals closed in each quarter:',
      table: { cols: ['Stage', 'Q2 days', 'Q3 days'], rows: [
        ['Discovery', '{{d5.p0}}', '{{d5.n0}}'], ['Evaluation', '{{d5.p1}}', '{{d5.n1}}'], ['Negotiation and contract', '{{d5.p2}}', '{{d5.n2}}'], ['Signature', '{{d5.p3}}', '{{d5.n3}}'], ['Total', '{{d5.t2}}', '{{d5.t3}}'] ] },
      ask: 'Where did the time go, and who do you talk to first?',
      model: [
        'Negotiation and contract went from {{d5.neg2}} to {{d5.neg3}} days, {{d5.negAdded}} of the {{d5.added}} days added, {{d5.negShare|%0}}. The selling stages barely moved. (Computed)',
        'Talk to the deal desk and legal first: queue times, new contract terms or a new security review, and which deals waited longest. Check whether procurement on the buyer side changed too. (Inferred)',
        'Fix with an SLA on the desk, standard terms for common asks, and starting the security and contract review earlier in evaluation. (Inferred; see the deal desk deck)' ],
      rubric: ['Uses stage history to find the stage that grew', 'Quantifies its share of the added days', 'Goes to the deal desk, legal and procurement before the sales team', 'Proposes an SLA or earlier review, with a measure'],
      links: ['dm1-2', 'dd1-2'], outside: ['dr-fn-05'] },
    { id: 'RTD-6', title: 'The SLA is missed after hours', status: D, levels: [DIR],
      situation: 'Lead response SLA compliance is {{d6.rate|%0}} against a target of 90%. Leads by when they arrived:',
      table: { cols: ['Arrived', 'MQLs', 'Contacted within SLA', 'Compliance'], rows: [
        ['Business hours', '{{d6.inN}}', '{{d6.inOk}}', '{{d6.inRate|%0}}'], ['Evenings and weekends', '{{d6.outN}}', '{{d6.outOk}}', '{{d6.outRate|%0}}'], ['All', '{{d6.n}}', '{{d6.ok}}', '{{d6.rate|%0}}'] ] },
      ask: 'What is the cause, and what would you change in routing?',
      model: [
        'During business hours compliance is {{d6.inRate|%0}}. Evenings and weekends are {{d6.outRate|%0}} and hold {{d6.missOut|%0}} of the misses. The team is fast; leads arrive when nobody is there. (Computed)',
        'Options: route after-hours leads to reps in another time zone, add an availability rule so leads go only to sellers on shift, or report an after-hours SLA that starts at opening time alongside the measure from lead creation, never in place of it. (Inferred; Read, Microsoft Learn, for availability rules)',
        'Measure response from the moment the lead exists, and report the two windows separately so the fix can be seen. (Inferred)' ],
      rubric: ['Splits compliance by arrival time', 'Shows where the misses sit', 'Proposes a routing change such as follow-the-sun or availability rules', 'Keeps measuring from lead creation and reports the windows separately'],
      links: ['lr1-1', 'lr1-2'], outside: [] },
    { id: 'RTD-7', title: 'CRM and billing disagree', status: D, levels: [DIR, VP],
      situation: 'The CRM shows {{d7.crm|$}} of bookings for the quarter; billing shows {{d7.bill|$}} of new contracts invoiced. The CFO asks which is right. Your reconciliation so far:',
      table: { cols: ['Item', 'Amount'], rows: [
        ['Closed in the CRM, contract starts next quarter, not yet invoiced', '{{d7.future|$}}'], ['A duplicate opportunity for one deal, counted in the CRM total', '{{d7.dup|$}}'], ['Multi-year deal: total booked in the CRM, first year invoiced', '{{d7.multi|$}}'], ['Gap to explain', '{{d7.gap|$}}'] ] },
      ask: 'Which number is right, and what do you fix so it does not happen again?',
      model: [
        'The three items add to {{d7.explained|$}}, the whole {{d7.gap|$}} gap. Both systems are right about different things: bookings are signed contract value, billing is what has been invoiced. Only the duplicate is an error. (Computed; Inferred for the definitions)',
        'Fix the duplicate. Salesforce\'s standard duplicate rules cover accounts, contacts and leads, so catch opportunity duplicates with a check of your own, such as a weekly report of opportunities on the same account with the same amount and close date. (Read, Trailhead, for what standard rules cover; Inferred for the check)',
        'Write the definitions down: bookings, billings and the treatment of multi-year deals, and publish a monthly bridge between the two systems. (Inferred)' ],
      rubric: ['Shows the items reconcile the gap', 'Separates definitional differences from the one error', 'Fixes the error at its source with a rule', 'Agrees written definitions and a recurring bridge'],
      links: ['dm1-4', 'dd1-4'], outside: ['gc-revrec', 'dr-b-127'] },
    { id: 'RTD-8', title: 'Most reps missed, the company hit plan', status: D, levels: [VP],
      situation: 'The company booked {{d8.booked|$}} against a plan of {{d8.plan|$}}, yet only {{d8.atQuota}} of {{d8.reps}} reps reached quota. The reps say quotas are unfair.',
      table: { cols: ['Measure', 'Value'], rows: [
        ['Company plan', '{{d8.plan|$}}'], ['Reps × quota', '{{d8.reps}} × {{d8.quota|$}} = {{d8.quotaSum|$}}'], ['Booked by the ten reps', '{{d8.booked|$}}'], ['Reps at or over quota', '{{d8.atQuota}} of {{d8.reps}}'] ] },
      ask: 'Explain the gap between company and rep results, and what you would recommend for next year.',
      model: [
        'Quotas add up to {{d8.quotaSum|$}}, {{d8.over|%0}} above plan. The company reached {{d8.planAtt|%1}} of plan while the reps together reached {{d8.quotaAtt|%0}} of quota. With that much over-assignment, most reps missing quota is likely, though how many miss depends on the spread. (Computed; Inferred for the reading)',
        'Some over-assignment covers attrition and ramp risk. Check how much the plan needs given expected attrition and ramp, and whether territories were balanced. (Inferred; see the territory, quota and capacity deck)',
        'Recommend over-assignment set from attrition and ramp data, published with the plan, and a share of reps at quota as a design target. (Inferred)' ],
      rubric: ['Computes over-assignment and both attainment figures', 'Explains why most reps can miss while the company hits plan', 'Ties the right level of over-assignment to attrition and ramp', 'Recommends a published, data-based level'],
      links: ['tq1-6', 'ap1-2'], outside: ['dr-b-125'] }
  ]
};
