// The attribution puzzle (RTN-4). Design approved by Kristen Nov 28, 2026 (Phase 2 decisions 5A: credit math here with a
// twin, definitions linked to Dry Run's AT cards; 8A: Halyard Analytics in every sim). Engine: math/attribution.js,
// checked against math/attribution.py on every build. {key} placeholders are filled by build.js from the checked engine,
// and build.js asserts each claim the lesson makes. The company, accounts and paths are fictional.
'use strict';
module.exports = {
  id: 'RTN-4', title: 'The attribution puzzle', status: 'Draft', levels: ['director', 'vp'],
  blurb: '{nOpps} closed-won deals, every recorded touch, six attribution models. Predict which channel each model crowns, then pick the model that answers each of five questions from the executive team.',
  briefing: [
    'Marketing and sales at {company} disagree about which channels earned last year\'s new business. You have the {nOpps} closed-won opportunities, {total} in all, with every recorded touch: its channel and how many days before the close it happened. On each path, L marks the touch that created the lead and O the touch after which sales opened the opportunity.',
    'The models split each deal\'s amount across its touches. First touch and last touch give everything to one touch. Linear splits it evenly. U-shaped gives 40% to the first touch, 40% to the lead touch and splits 20% over the rest. W-shaped gives 30% each to the first, lead and opportunity touches and splits 10% over the rest. Time decay halves a touch\'s weight for every {halfLife} days it sits before the close. The percentages are HubSpot\'s; reading "the rest" as every touch without a role is this simulation\'s rule.',
    'First, predict which channel gets the most credit under each model ({predictPts} points each). Then pick the model that best answers each of five questions ({pickPts} points each). The credit stays hidden until you submit. There is no chance; the numbers come from the paths.'
  ],
  lesson: [
    'The same {nOpps} deals and {total} give six different winners under six models. None of them is the true answer; each answers a different question. (Computed)',
    'First touch gives Paid search {firstPaid} of the credit. Webinars and email nurture get nothing, because no path starts with either. (Computed)',
    'Last touch gives Events {lastEvents}, because an event is the last recorded touch on {nLastEvents} of the {nOpps} paths. (Computed)',
    'Linear rewards volume. Organic search has {nOrganic} of the {nTouches} recorded touches and tops linear with {linOrganic}, though it opened no opportunity. (Computed)',
    'U-shaped follows lead creation: webinars created {nWebLead} of the {nOpps} leads and take {uWeb}. W-shaped adds the opportunity touch: outbound opened {nOutOpp} of the {nOpps} opportunities and takes {wOut}. (Computed)',
    'With a {halfLife}-day half-life, a touch {farDays} days before the close weighs {farWeight} of a touch on the day itself. Organic search falls from {linOrganic} under linear to {decayOrganic} under time decay, and email nurture, with {nEmailLate} of its {nEmail} touches in the last {lateDays} days, takes {decayEmail}. (Computed)',
    'Agree on the question and the model before the numbers come out; a model chosen after the results is a vote for a channel. Asking buyers how they heard about you is a check on all six, because it catches referrals, word of mouth and brand that no tracked touch records. (Inferred; Read, CallRail on self-reported attribution)',
    'HubSpot also offers full path, J-shaped and inverse J-shaped models, and its W-shaped and full path models exist only in deal and revenue reports. Google Analytics 4 removed first click, linear, time decay and position-based in November 2023 and now offers data-driven and two last-click models; Dry Run\'s cards cover those. (Read, HubSpot; Relayed, Dry Run AT-01 and AT-05)'
  ],
  why: {
    q1: 'First touch: it credits only the touch that introduced the account, which is what an awareness budget is meant to buy. (Inferred)',
    q2: 'U-shaped: 40% to the introduction, 40% to the touch that created the contact, and 20% spread over everything else. (Inferred, from HubSpot\'s definition)',
    q3: 'W-shaped: the only model here that gives a fixed share to the touch before the opportunity was opened. (Inferred, from HubSpot\'s definition)',
    q4: 'Time decay: the credit concentrates in the touches closest to the signature. Last touch looks only at the final touch and ignores the rest of the closing weeks. (Inferred)',
    q5: 'Linear: every touch gets the same share, so no one has to agree on weights first. (Inferred)'
  },
  links: [['mt1-1', 'Choosing a model for the question'], ['mt1-2', 'The rule-based models, side by side'], ['mt1-4', 'Settling credit disputes']],
  outside: ['dr-at-01', 'dr-at-05', 'dr-at-06'],
  sources: ['hsAttribution', 'callrailSra']
};
