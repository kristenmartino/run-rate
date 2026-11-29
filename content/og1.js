// Org design and span of control (og1), Chief Revenue Officer lane. Phase 4a, outline approved by Kristen Nov 29, 2026.
// Every lesson paragraph ends with its tier. Sources opened Nov 29, 2026. No computed numbers: every span and ratio is a
// source figure with its source and year. ld1, xm1 and cc1 cover the other chairs; this deck refers to them.
'use strict';
const D = 'Draft', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'og1', lane: 'chief-revenue-officer', title: 'Org design and span of control', prefix: 'og1', qPrefix: 'OG1', cPrefix: 'OG1C' },
  sources: {
    og1a: ['HubSpot blog, F. Needle, Chief Revenue Officer (CRO): what they do and how to become one (updated May 14, 2025)', 'https://blog.hubspot.com/sales/chief-revenue-officer', 'Read'],
    og1b: ['McKinsey, A bigger, bolder vision: how chief revenue officers are propelling growth from the C-suite (Jul 21, 2023)', 'https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/a-bigger-bolder-vision-how-CROs-are-propelling-growth-from-the-C-suite', 'Read'],
    og1c: ['The Bridge Group, SDR Models, Metrics and Compensation: 2025 Research Report, public page (Feb 6, 2025)', 'https://www.bridgegroupinc.com/research/2025-sdr-models-metrics-report-the-bridge-group', 'Read'],
    og1d: ['The Alexander Group, What is the right span of control for first-line sales managers? (undated page)', 'https://www.alexandergroup.com/insights/what-is-the-right-span-of-control-for-first-line-sales-managers-flsms/', 'Read'],
    og1e: ['SBI Growth Advisory, S. Gruher, The optimal sales manager to rep ratio (May 27, 2021)', 'https://sbigrowth.com/insights/the-optimal-sales-manager-to-rep-ratio', 'Read'],
    og1f: ['T. Tunguz, How should you structure sales teams for optimal performance? (Redpoint 2020 GTM survey, Jun 18, 2020)', 'https://tomtunguz.com/how-should-you-structure-your-sales-team-for-success/', 'Read'],
    og1g: ['McKinsey, A. Acharya and others, How to identify the right spans of control for your organization (Dec 21, 2017)', 'https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/how-to-identify-the-right-spans-of-control-for-your-organization', 'Read'],
    og1h: ['Aon (Radford), Sizing the SaaS sales organization for growth (Mar 2019)', 'https://humancapital.aon.com/insights/articles/2019/sizing-the-saas-sales-organization-for-growth', 'Read']
  },
  lessons: [
    { id: 'og1-1', title: 'Who reports to the Chief Revenue Officer', status: D, levels: [C], sources: ['og1a', 'og1b', 'og1c'], links: [], body: [
      'HubSpot describes the Chief Revenue Officer (CRO) as overseeing every activity that affects revenue, from customer success to product marketing, where a VP of Sales covers sales alone. (Read, HubSpot, updated 2025)',
      'In McKinsey\'s 2023 sample of 100 SaaS and hardware unicorns in Europe and the US, about 65% of those with a Chief Revenue Officer also had a head of sales, a head of marketing or both. The Chief Revenue Officer leaves day-to-day execution to those heads and works on strategy. (Read, McKinsey, 2023)',
      'A common set of direct reports is a head of sales, a head of customer success or account management, revenue operations, and marketing where the company has no Chief Marketing Officer as a peer; sales engineering, enablement and partnerships sometimes join. Revenue operations reporting to the Chief Revenue Officer puts one team in charge of the funnel data for all three motions. (Inferred)',
      'Sales development usually sits in sales. The Bridge Group\'s 2025 report has SDRs reporting to sales at 60% of companies, a share it says has held since 2012, to marketing at 26% and to a CxO at 10%. (Read, Bridge Group, 2025)'
    ] },
    { id: 'og1-2', title: 'Span of control for first-line and second-line managers', status: D, levels: [VP], sources: ['og1d', 'og1e', 'og1f', 'og1g', 'og1c'], links: [], body: [
      'Two sources land near eight reps per first-line manager. The Alexander Group puts the average first-line sales manager at 8½ direct reports, with a range from 2 to 38 (Read, Alexander Group, undated page). SBI\'s Scott Gruher calls 8 to 1 best practice for a direct sales force and says to stay between 6 and 10. (Read, SBI, 2021)',
      'Spans shrink as selling gets harder. Alexander Group lists field selling over inside selling, complex or partnership deals, inexperienced hires and managers who carry their own quota as reasons for a smaller team, and strong enablement, clean processes and experienced managers as reasons for a larger one. SBI agrees on complexity and tenure, and adds travel and specialized roles. (Read, Alexander Group and SBI)',
      'Smaller teams may attain more. Tomasz Tunguz\'s analysis of the 2020 Redpoint survey found an average span of 4.7 and a most common span of 3; teams of 7 or fewer reps fell below half of quota about half as often as larger teams. He says he cannot prove cause: fast-growing companies add managers, and rep seniority matters. For SDR teams, the Bridge Group\'s 2025 average is 6.4 SDRs per leader. (Read, Tunguz, 2020; Read, Bridge Group, 2025)',
      'McKinsey\'s 2017 archetypes give spans by type of work: player-coach 3 to 5, coach 6 to 7, supervisor 8 to 10 (Read, McKinsey, 2017). A second-line manager leads managers whose territories and problems differ, which fits the coach range better than the supervisor range. (Inferred)'
    ] },
    { id: 'og1-3', title: 'Specialization and when to split roles', status: D, levels: [VP], sources: ['og1h', 'og1c'], links: [], body: [
      'The specialized roles: the SDR books qualified meetings, the AE closes new business, the account manager renews and expands, and the CSM drives adoption and retention. (Inferred)',
      'Aon\'s 2019 study found early-stage SaaS companies designate 28% of individual sales contributors as SDRs, a share that usually shrinks as the company matures. It names the triggers to specialize: rising churn justifies account managers or CSMs, stalled new logos or weak expansion justify dedicated account managers, and SDRs save AE time on unqualified leads, with diminishing returns. (Read, Aon, 2019)',
      'The Bridge Group\'s 2025 average is 1 SDR to 2.4 AEs, unchanged since 2018, and the most common model is 1 SDR to 2 AEs. (Read, Bridge Group, 2025)',
      'Split a role when its two jobs compete for the same hours and one keeps losing, such as AEs letting renewals slide in a heavy new-business quarter. Each split adds a handoff that needs an owner and an SLA, as in the alignment deck (al1-2). (Inferred)'
    ] },
    { id: 'og1-4', title: 'Adding a layer, and the other chiefs', status: D, levels: [VP, C], sources: ['og1g', 'og1h', 'og1b'], links: [], body: [
      'McKinsey warns that spans that are too narrow create extra layers and put distance between leaders and the front line; a full span review usually removes at least one layer (Read, McKinsey, 2017). Add a second-line layer when the leader above has more first-line managers than they can coach and still run the forecast and hiring. (Inferred)',
      'Aon found most early-stage SaaS companies in its 2019 group used four layers, three of management over one of reps, which it calls top-heavy for their size. Many promote managers to director while they still do a first-line job. Give the title when the job changes. (Read, Aon, 2019; Inferred for the advice)',
      'The other chairs are covered elsewhere: the Chief Sales Officer in ld1-2, the Chief Marketing Officer in xm1-3 and the Chief Customer Officer in cc1-3. The org design question for the Chief Revenue Officer is which of them report in and which sit as peers, and, where a peer exists, who owns expansion. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'OG1-01', lesson: 'og1-1', level: 'Remember', stem: 'In the Bridge Group\'s 2025 report, where do SDR teams most often report?',
      options: ['To marketing, at about 60% of companies', 'To sales, at about 60% of companies', 'To a CxO, at about 26% of companies', 'To customer success, at about 10%'], answer: 1,
      why: 'The report has 60% reporting to sales, 26% to marketing and 10% to a CxO.',
      whyNot: { 0: 'Marketing is 26%.', 2: 'A CxO is 10%.', 3: 'Customer success is not one of the reported lines.' } },
    { id: 'OG1-02', lesson: 'og1-1', level: 'Understand', stem: 'In McKinsey\'s 2023 unicorn sample, what does a Chief Revenue Officer usually lead?',
      options: ['A head of sales, a head of marketing, or both', 'The finance team and the head of product', 'Only the revenue operations analysts', 'Each individual rep directly, with no heads between'], answer: 0,
      why: 'About 65% of unicorns with a Chief Revenue Officer also had a head of sales, of marketing or both, who run day-to-day execution.',
      whyNot: { 1: 'Finance and product are outside the revenue org.', 2: 'Revenue operations is one report among several.', 3: 'The heads exist so the Chief Revenue Officer can work on strategy.' } },
    { id: 'OG1-03', lesson: 'og1-1', level: 'Apply', stem: 'A new Chief Revenue Officer finds sales, marketing and customer success each running its own operations team and funnel data. What change fits?',
      options: ['Keep all three teams and reconcile their funnel numbers each quarter', 'Move all three operations teams under finance', 'Let sales operations take over and drop the other two', 'One revenue operations team reporting to the Chief Revenue Officer'], answer: 3,
      why: 'One revenue operations team under the Chief Revenue Officer owns the funnel data for all three motions.',
      whyNot: { 0: 'Quarterly reconciliation keeps three versions of the funnel.', 1: 'Finance does not run the revenue funnel.', 2: 'Dropping two teams loses marketing and customer success work.' } },
    { id: 'OG1-04', lesson: 'og1-2', level: 'Remember', stem: 'What average span does the Alexander Group give for first-line sales managers?',
      options: ['About 4.7 direct reports', 'About 12 direct reports', 'About 8½ direct reports', 'About 20 direct reports'], answer: 2,
      why: 'The Alexander Group puts the average at 8½, within a range of 2 to 38.',
      whyNot: { 0: 'That is the Redpoint survey average Tunguz reported.', 1: 'That is above the 6 to 10 range SBI gives.', 3: 'That is well above both sources.' } },
    { id: 'OG1-05', lesson: 'og1-2', level: 'Apply', stem: 'An enterprise field team sells long, complex deals, and its managers carry their own quota. Where should the span sit?',
      options: ['Toward the low end of the range for this team', 'Toward the high end, since field reps work alone', 'Exactly eight, the benchmark for every sales team', 'Whatever span keeps manager headcount lowest'], answer: 0,
      why: 'Field selling, complex deals and quota-carrying managers each point to a smaller span.',
      whyNot: { 1: 'Field selling narrows the span in both sources.', 2: 'Eight is an average; the factors move it.', 3: 'Cost alone ignores coaching time.' } },
    { id: 'OG1-06', lesson: 'og1-2', level: 'Evaluate', stem: 'Tunguz found smaller sales teams fell below half of quota less often. How should a revenue leader use that?',
      options: ['As proof that cutting spans will raise attainment on its own', 'As a signal to test; he says it does not prove cause', 'As a reason to set every team at three reps', 'As evidence that spans make no difference'], answer: 1,
      why: 'Tunguz says he cannot prove cause; growth and rep seniority may explain part of it.',
      whyNot: { 0: 'He says the data does not prove cause.', 2: 'Three is only the most common span; Tunguz sets no target.', 3: 'The finding points the other way.' } },
    { id: 'OG1-07', lesson: 'og1-3', level: 'Apply', stem: 'Churn is rising and account executives, who also own renewals, spend most hours on new deals. Which specialization fits Aon\'s triggers?',
      options: ['Add SDRs to lift new-logo meetings', 'Cut account executive quota and keep the roles', 'Move renewals into marketing operations', 'Add account managers or CSMs to own retention'], answer: 3,
      why: 'Aon names rising churn as the trigger for account manager or CSM roles.',
      whyNot: { 0: 'SDRs add new pipeline and do nothing for churn.', 1: 'Lower quota leaves the conflict in one role.', 2: 'Marketing operations does not manage accounts.' } },
    { id: 'OG1-08', lesson: 'og1-3', level: 'Analyze', stem: 'What cost comes with splitting one sales role into two specialized roles?',
      options: ['It lowers total headcount cost for the team', 'It removes the need for sales enablement', 'It adds a handoff that needs an owner and an SLA', 'It shortens ramp time for every new hire in both roles'], answer: 2,
      why: 'Each split creates a handoff between the two roles, which needs an owner and an SLA.',
      whyNot: { 0: 'Specialization usually adds roles.', 1: 'Each role still needs enablement.', 3: 'Ramp may shorten for a narrow role, but that is a benefit.' } },
    { id: 'OG1-09', lesson: 'og1-4', level: 'Apply', stem: 'Eleven first-line managers report to a VP of Sales who also runs the forecast and hiring. What does the lesson suggest?',
      options: ['Promote all eleven to director and keep the line', 'Add second-line managers so the VP coaches fewer people', 'Remove the first-line managers and widen the spans of reps', 'Leave it as it is, since wider spans always cut management cost'], answer: 1,
      why: 'Eleven managers of varied teams is past the coach range, and the VP also runs the forecast and hiring, so a layer fits.',
      whyNot: { 0: 'A title without a job change is what Aon flags.', 2: 'That would put far too many reps on one person.', 3: 'Cost is one factor; coaching time is the constraint here.' } },
    { id: 'OG1-10', lesson: 'og1-4', level: 'Evaluate', stem: 'A company has a Chief Revenue Officer and a peer Chief Customer Officer who both claim expansion. What should be settled first?',
      options: ['Who owns expansion, written down per segment', 'Which of the two presents first at the board', 'Whose team picks the CRM for the company', 'Which executive has the larger total headcount'], answer: 0,
      why: 'Where a peer chief exists, expansion ownership is the line to settle.',
      whyNot: { 1: 'Board order is not an ownership question.', 2: 'Tooling comes after ownership.', 3: 'Headcount does not decide who owns expansion.' } }
  ],
  cards: [
    { id: 'OG1C-01', front: 'Chief Revenue Officer\'s usual reports', back: 'Heads of sales, customer success and revenue operations; marketing when there is no peer Chief Marketing Officer.' },
    { id: 'OG1C-02', front: 'Where SDRs report (Bridge Group, 2025)', back: 'Sales 60%, marketing 26%, a CxO 10%.' },
    { id: 'OG1C-03', front: 'First-line span benchmark', back: 'About 8 reps: Alexander Group average 8½; SBI best practice 8 to 1, range 6 to 10.' },
    { id: 'OG1C-04', front: 'What narrows a span', back: 'Field selling, complex deals, new hires, managers who carry quota.' },
    { id: 'OG1C-05', front: 'Smaller teams and attainment (Tunguz, 2020)', back: 'Teams of 7 or fewer missed half of quota less often; he says it does not prove cause.' },
    { id: 'OG1C-06', front: 'SDR to AE (Bridge Group, 2025)', back: 'Average 1 to 2.4; most common 1 to 2.' },
    { id: 'OG1C-07', front: 'When to split a role', back: 'When two jobs compete for the same hours and one keeps losing. Each split adds a handoff.' },
    { id: 'OG1C-08', front: 'When to add a layer', back: 'When the leader above has more managers than they can coach. Narrow spans add layers (McKinsey).' }
  ]
};
