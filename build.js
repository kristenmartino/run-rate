// Builds build/index.html from index.src.html, the lane data, the decks and the forecast-call sim, after validating them.
// Engines come from study-kit, pinned in vendor/study-kit/VERSION. Never edit the vendored files by hand.
// `node build.js --record` adds every current link id to published-ids.json (run after a publish).
'use strict';
const fs = require('fs');
const path = require('path');
const here = __dirname;
const { loadCraft } = require('./vendor/study-kit/tools/craft-parse.js');
const { validateSims } = require('./vendor/study-kit/tools/sims-validate.js');
const L = require('./lanes.js');
const NUM = require('./math/numbers.js');
const SRC = require('./content/sources.js');
const OUT = require('./content/outside.js');

// Id prefixes (Phase 0, Nov 27): Craft packets RT-n, runs RTN-n, role-plays RTL-n. RR- is taken by Dry Run's
// requirements role-plays (RR-01..06); none of the eight app repos uses RT-, RTN- or RTL- as an id (Measured, Nov 25).
const PREFIX = { craft: 'RT', run: 'RTN', rp: 'RTL' };
// Some prefixes the other study apps use for packets, runs, role-plays and mock items (their published-ids.json and
// source, Measured Nov 25; Dry Run uses many more for its own rooms). A Run Rate id may not start with one of these
// followed by a dash and a digit.
const TAKEN = ['TP', 'TPN', 'TPL', 'MK', 'BR', 'BRN', 'BRL', 'BP', 'CF', 'RL', 'RN', 'FX', 'RR', 'RP', 'PK'];
for (const p of Object.values(PREFIX)) if (TAKEN.indexOf(p) !== -1) { console.error('prefix ' + p + ' is used by another app'); process.exit(1); }

const errors = [];
const laneIds = [], sectionIds = [], seen = new Set();
const claim = (id, w) => { if (seen.has(id)) errors.push(w + ': duplicate id ' + id); seen.add(id); };
// Naming rule: colliding acronyms appear only in brackets after the full title, never alone.
const bareAcronym = t => /\b(CDO|CRO|CPO|CCO)\b/.test(String(t).replace(/\((CDO|CRO|CPO|CCO)\)/g, ''));
// Link ids use the dash form only (#lane-sales, #stage-rt-1-1).
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const ORDER = 'sales,revops,customer-success,marketing,chief-revenue-officer';
for (const ln of L.lanes) {
  if (!ID.test(ln.id)) errors.push('lane ' + ln.id + ': bad id');
  claim(ln.id, 'lane'); laneIds.push(ln.id);
  if (!ln.name || !ln.blurb || !ln.short || !ln.color) errors.push('lane ' + ln.id + ': name, short, blurb and color required');
  for (const t of [ln.name, ln.short, ln.blurb]) if (bareAcronym(t)) errors.push('lane ' + ln.id + ': bare colliding acronym in "' + t + '"');
}
if (laneIds.join() !== ORDER) errors.push('lanes are ' + ORDER + ' in that order (got ' + laneIds.join() + ')');
if (L.lanes.filter(l => l.active).map(l => l.id).join() !== 'sales,revops,customer-success,marketing,chief-revenue-officer') errors.push('Phase 3b: all five lanes are open');
const levelIds = (L.levels || []).map(l => l.id);
if (levelIds.join() !== 'director,vp,c-level') errors.push('levels are director, vp, c-level');
const badLevels = v => !Array.isArray(v) || !v.length || v.some(x => levelIds.indexOf(x) === -1);
for (const lane in L.sections) {
  if (laneIds.indexOf(lane) === -1) errors.push('sections for unknown lane ' + lane);
  for (const s of L.sections[lane]) {
    const id = lane + '-' + s.id;
    if (!ID.test(id)) errors.push('section ' + id + ': bad id');
    claim(id, 'section'); sectionIds.push(id);
    if (!s.title || !s.kind || !(s.phase >= 1)) errors.push('section ' + id + ': title, kind and phase required');
    if (s.kind === 'Deck' && !fs.existsSync(path.join(here, 'content', s.deck + '.js'))) errors.push('section ' + id + ': deck ' + s.deck + ' has no content file');
    if (s.kind === 'Simulation' && ['#run-rtn-1', '#run-rtn-2', '#run-rtn-3', '#run-rtn-4', '#run-rtn-5'].indexOf(s.route) === -1) errors.push('section ' + id + ': a simulation needs a known route');
    if (s.kind === 'Drills' && s.route !== '#drills-' + lane) errors.push('section ' + id + ': drills route is #drills-' + lane);
    if (s.kind === 'Mock exam' && s.route !== '#mock-' + lane) errors.push('section ' + id + ': mock route is #mock-' + lane);
    if (bareAcronym(s.title)) errors.push('section ' + id + ': bare colliding acronym');
  }
}
for (const lane in L.planned) {
  if (laneIds.indexOf(lane) === -1) errors.push('planned topics for unknown lane ' + lane);
  for (const p of L.planned[lane]) {
    if (!p.title || !p.kind || !(p.phase >= 2)) errors.push('planned ' + lane + ': title, kind and a phase from 2 on required (Phase 1 is built)');
    if (bareAcronym(p.title)) errors.push('planned ' + lane + ': bare colliding acronym in "' + p.title + '"');
  }
}
for (const ln of L.lanes.filter(l => l.active)) if (!(L.sections[ln.id] || []).length) errors.push('open lane ' + ln.id + ': sections required');

// ---- Decks (Phase 1 outline approved Nov 28: fc1 6 lessons / 15 questions / 12 cards; rc1 5 / 12 / 10)
const FL = NUM.flat(NUM.compute()), used = new Map();
const fill = (s, w) => { try { String(s).replace(/\{\{([a-z0-9.]+)(?:\|([^}]+))?\}\}/gi, (m, k, f) => { used.set(k + '|' + (f || '0'), [k, f || '0']); if (!f && typeof FL[k] === 'number' && !Number.isInteger(FL[k])) errors.push(w + ': {{' + k + '}} is ' + FL[k] + ' but has no format, so it prints rounded to a whole number'); return ''; }); return NUM.fill(s, FL); } catch (e) { errors.push(w + ': ' + e.message); return s; } };
const BLOOM = ['Remember', 'Understand', 'Apply', 'Analyze', 'Evaluate', 'Create'];
// Phase 2a outline approved Nov 28 (Phase 2 decisions 1 and 2): qf1 6/15/12, sm1 5/12/10, ss1 5/12/10, tq1 6/15/12,
// ic1 5/12/10, dv1 5/12/10, ld1 4/10/8. Phase 2b, same approval: lf1 5/12/10, lr1 4/10/8, dm1 5/12/10, mt1 4/10/8,
// ts1 5/12/10, ap1 4/10/8, dd1 5/12/10.
const OUTLINE = { fc1: { counts: [3, 3, 3, 2, 2, 2], cards: 12 }, rc1: { counts: [3, 3, 2, 2, 2], cards: 10 },
  qf1: { counts: [3, 3, 2, 3, 2, 2], cards: 12 }, sm1: { counts: [3, 3, 2, 2, 2], cards: 10 }, ss1: { counts: [3, 3, 2, 2, 2], cards: 10 },
  tq1: { counts: [3, 3, 3, 2, 2, 2], cards: 12 }, ic1: { counts: [3, 3, 2, 2, 2], cards: 10 }, dv1: { counts: [3, 3, 2, 2, 2], cards: 10 },
  ld1: { counts: [3, 3, 2, 2], cards: 8 },
  lf1: { counts: [3, 3, 2, 2, 2], cards: 10 }, lr1: { counts: [3, 3, 2, 2], cards: 8 }, dm1: { counts: [3, 3, 2, 2, 2], cards: 10 },
  mt1: { counts: [3, 3, 2, 2], cards: 8 }, ts1: { counts: [3, 3, 2, 2, 2], cards: 10 }, ap1: { counts: [3, 3, 2, 2], cards: 8 },
  dd1: { counts: [3, 3, 2, 2, 2], cards: 10 },
  // Phase 3a outline approved Nov 28 ("Continue as recommended", 16:25 ET): ob1 5/12/10, hs1 5/12/10, rn1 5/12/10,
  // ch1 5/12/10, qb1 4/10/8, cv1 5/12/10, cc1 4/10/8.
  ob1: { counts: [3, 3, 2, 2, 2], cards: 10 }, hs1: { counts: [3, 3, 2, 2, 2], cards: 10 }, rn1: { counts: [3, 3, 2, 2, 2], cards: 10 },
  ch1: { counts: [3, 3, 2, 2, 2], cards: 10 }, qb1: { counts: [3, 3, 2, 2], cards: 8 }, cv1: { counts: [3, 3, 2, 2, 2], cards: 10 },
  cc1: { counts: [3, 3, 2, 2], cards: 8 },
  // Phase 3b (same approval): questions follow the PCM domain weights over 150 (largest remainder), plus 10 for xm1;
  // two cards per lesson. Kristen's additions (Nov 29, 13:08 ET): gray markets and dumping (ge1-1), ethics in pricing
  // (pr1-4), channel levels (dl1-1) and reverse logistics (dl1-3), salesperson types (cn1-4), CPM and owned, paid and
  // earned media (cn1-5); their questions are mock: false, so the mock's 150 still follow AMA's weights.
  ms1: { counts: [3, 3, 3, 3, 3], cards: 10 }, ge1: { counts: [8, 3, 3, 3, 3], cards: 12 }, mi1: { counts: [4, 4, 4, 4, 4, 3], cards: 12 },
  bm1: { counts: [5, 5, 4, 4, 4, 4], cards: 12 }, of1: { counts: [5, 5, 5, 5, 4, 4, 4], cards: 14 }, pr1: { counts: [3, 3, 2, 5], cards: 9 },
  dl1: { counts: [5, 3, 5, 3], cards: 10 }, cn1: { counts: [4, 3, 3, 5, 6], cards: 13 }, xm1: { counts: [3, 3, 2, 2], cards: 8 },
  // Phase 4a (outline claude/run-rate-phase4-proposal.md, approved Nov 29, all A): the Chief Revenue Officer lane.
  ar1: { counts: [3, 3, 2, 2, 2], cards: 10 }, gm1: { counts: [3, 3, 2, 2, 2], cards: 10 }, al1: { counts: [3, 3, 2, 2], cards: 8 },
  ue1: { counts: [2, 2, 2, 2, 2], cards: 10 }, og1: { counts: [3, 3, 2, 2], cards: 8 } };
const words = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
const outLink = k => { if (!OUT[k]) { errors.push('unknown outside link ' + k); return null; } return OUT[k]; };
const deckIds = [].concat(...Object.values(L.sections).map(a => a.filter(s => s.kind === 'Deck').map(s => s.deck)));
// Draft check for decks not yet placed in a lane: DECKCHECK=ms1,ge1 node build.js checks them and writes nothing.
const DECKCHECK = (process.env.DECKCHECK || '').split(',').filter(Boolean);
for (const id of DECKCHECK) if (deckIds.indexOf(id) === -1) deckIds.push(id);
const DECKS = deckIds.map(id => {
  const src = require('./content/' + id + '.js'), d = src.deck, o = OUTLINE[d.id], w = 'deck ' + d.id;
  // A deck may carry its own sources (Phase 3b): merged into SRC, never overriding a shared key.
  for (const k in (src.sources || {})) { if (SRC[k]) errors.push(w + ': source key ' + k + ' already exists'); else SRC[k] = src.sources[k]; if (bareAcronym(src.sources[k][0])) errors.push(w + ': bare colliding acronym in source ' + k); }
  const sec = [].concat(...Object.keys(L.sections).map(lane => L.sections[lane].filter(s => s.deck === d.id).map(s => Object.assign({ lane }, s))))[0] || {};
  if (!o) errors.push(w + ': no approved outline');
  if (sec.lane !== d.lane && DECKCHECK.indexOf(d.id) === -1) errors.push(w + ': its lane is ' + d.lane + ' but its section is in ' + sec.lane);
  if (!ID.test(d.id) || d.prefix !== d.id) errors.push(w + ': bad id or prefix');
  claim('deck-' + d.id, w);
  const lv = (x, xw) => { if (badLevels(x.levels)) errors.push(xw + ': levels must be a non-empty list of ' + levelIds.join(', ')); return x.levels; };
  const lessons = src.lessons.map((l, i) => {
    const lw = 'lesson ' + l.id; claim(l.id, lw);
    if (l.id !== d.prefix + '-' + (i + 1) || !l.title || !Array.isArray(l.body) || !l.body.length) errors.push(lw + ': id ' + d.prefix + '-n in order, title and body required');
    if (l.status !== 'Draft') errors.push(lw + ': status must be Draft until Kristen reviews');
    for (const p of l.body) if (!/\([^()]*\b(Read|Relayed|Inferred|Computed)\b[^()]*\)\s*$/.test(p)) errors.push(lw + ': every paragraph needs a tier tag: ' + p.slice(0, 60));
    if (!l.sources.length) errors.push(lw + ': at least one source');
    for (const k of l.sources) if (!SRC[k]) errors.push(lw + ': unknown source ' + k);
    return { id: l.id, title: l.title, status: l.status, levels: lv(l, lw), body: l.body.map(p => fill(p, lw)), sources: l.sources.map(k => SRC[k]).filter(Boolean), links: (l.links || []).map(outLink).filter(Boolean) };
  });
  if (o && lessons.length !== o.counts.length) errors.push(w + ': ' + o.counts.length + ' lessons in the approved outline, got ' + lessons.length);
  const lessonOf = id => src.lessons.find(l => l.id === id);
  const pos = [0, 0, 0, 0];
  const questions = src.questions.map((q, i) => {
    const qw = 'question ' + q.id; claim(q.id, qw);
    if (q.id !== d.qPrefix + '-' + String(i + 1).padStart(2, '0')) errors.push(qw + ': ids must run ' + d.qPrefix + '-01.. in order');
    const les = lessonOf(q.lesson); if (!les) errors.push(qw + ': unknown lesson ' + q.lesson);
    if (BLOOM.indexOf(q.level) === -1) errors.push(qw + ': level must be one of ' + BLOOM.join(', '));
    if (!Array.isArray(q.options) || q.options.length !== 4 || !(q.answer >= 0 && q.answer < 4) || !q.why || words(q.stem) < 6) errors.push(qw + ': stem, four options, an answer and a why');
    for (let j = 0; j < 4; j++) if (j !== q.answer && !(q.whyNot && q.whyNot[j])) errors.push(qw + ': option ' + j + ' needs a whyNot');
    if (q.whyNot && q.whyNot[q.answer]) errors.push(qw + ': the answer has a whyNot');
    pos[q.answer]++;
    const levels = q.levels || (les && les.levels);
    if (q.mock !== undefined && q.mock !== false) errors.push(qw + ': mock may only be false');
    const out = { id: q.id, levels: lv({ levels }, qw), mock: q.mock !== false, lesson: q.lesson, level: q.level, status: q.status === undefined ? 'Draft' : q.status, stem: fill(q.stem, qw), options: q.options.map(x => fill(x, qw)), answer: q.answer, why: fill(q.why, qw), whyNot: {} };
    for (const j in q.whyNot) out.whyNot[j] = fill(q.whyNot[j], qw);
    if (new Set(out.options).size !== 4) errors.push(qw + ': two options print the same text: ' + out.options.join(' | '));
    return out;
  });
  if (o) o.counts.forEach((n, i) => { const got = questions.filter(q => q.lesson === d.prefix + '-' + (i + 1)).length; if (got !== n) errors.push(w + ': lesson ' + d.prefix + '-' + (i + 1) + ' needs ' + n + ' questions (outline), has ' + got); });
  // Answer keys (kickoff rule): the key is at most 1.3 × the longest distractor, strictly longest in at most 30% of a
  // deck, and each letter is keyed 20–30% of the time.
  let longest = 0;
  for (const q of questions) { const Ls = q.options.map(x => x.length), k = Ls[q.answer], other = Math.max(...Ls.filter((x, j) => j !== q.answer));
    if (k > 1.3 * other) errors.push('question ' + q.id + ': keyed option is ' + (k / other).toFixed(2) + ' times the longest distractor (limit 1.3)');
    if (Ls.every((x, j) => j === q.answer || x < k)) longest++; }
  if (longest > Math.floor(0.3 * questions.length)) errors.push(w + ': keyed option is the longest in ' + longest + ' of ' + questions.length + ' questions (limit ' + Math.floor(0.3 * questions.length) + ')');
  { const n = questions.length, lo = Math.floor(0.2 * n), hi = Math.ceil(0.3 * n);
    if (pos.some(k => k < lo || k > hi)) errors.push(w + ': keyed answers should spread over A–D, each ' + lo + '–' + hi + ' (got ' + pos.join('/') + ')'); }
  const cards = src.cards.map((c, i) => {
    const cw = 'card ' + c.id; claim(c.id, cw);
    if (c.id !== d.cPrefix + '-' + String(i + 1).padStart(2, '0') || !c.front || !c.back) errors.push(cw + ': id ' + d.cPrefix + '-nn in order, front and back');
    return { id: c.id, levels: lv({ levels: c.levels || ['director', 'vp', 'c-level'].filter(x => src.lessons.some(l => l.levels.indexOf(x) !== -1)) }, cw), front: fill(c.front, cw), back: fill(c.back, cw), status: c.status === undefined ? 'Draft' : c.status };
  });
  if (o && cards.length !== o.cards) errors.push(w + ': ' + o.cards + ' cards in the approved outline, got ' + cards.length);
  const ln = L.lanes.find(x => x.id === d.lane);
  return { id: d.id, title: d.title, lane: d.lane, laneShort: ln ? ln.short : d.lane, lessons, questions, cards, keyPositions: pos.join('/'), keyLongest: longest };
});
for (const dk of DECKS) for (const t of [].concat(...dk.lessons.map(l => l.body.concat([l.title])), ...dk.questions.map(q => [q.stem, q.why].concat(q.options, Object.values(q.whyNot))), ...dk.cards.map(c => [c.front, c.back]))) {
  if (/\{\{|NaN|undefined|Infinity/.test(t)) errors.push('unfilled or bad number in: ' + t.slice(0, 80));
  if (bareAcronym(t)) errors.push('bare colliding acronym in: ' + t.slice(0, 80));
}

// ---- Drills RTD-1..8 (Phase 2b decisions 6A and 7A): numbers through {{key|format}} only, four rubric lines each.
const DRL = require('./content/drills.js');
const drills = DRL.drills.map((x, i) => {
  const w = 'drill ' + x.id; claim(x.id, w);
  if (x.id !== 'RTD-' + (i + 1)) errors.push(w + ': ids run RTD-1.. in order');
  if (x.status !== 'Draft') errors.push(w + ': Draft until Kristen reviews');
  if (badLevels(x.levels)) errors.push(w + ': bad levels');
  if (!(x.rubric && x.rubric.length === 4)) errors.push(w + ': four rubric lines');
  if (!(x.model && x.model.length >= 3)) errors.push(w + ': a model answer of at least three paragraphs');
  for (const p of x.model) if (!/\([^()]*\b(Read|Relayed|Inferred|Computed)\b[^()]*\)\s*$/.test(p)) errors.push(w + ': every model paragraph needs a tier tag: ' + p.slice(0, 50));
  for (const id of x.links) if (!DECKS.some(d => d.lessons.some(l => l.id === id))) errors.push(w + ': unknown lesson ' + id);
  if (!x.table || !x.table.cols || x.table.rows.some(r => r.length !== x.table.cols.length)) errors.push(w + ': every table row needs one cell per column');
  // A table cell holds a number only through a placeholder (or is a label, a range of weeks, or a dash).
  for (const r of x.table.rows) for (const c of r.slice(1)) if (/\d/.test(c.replace(/\{\{[^}]+\}\}/g, '')) && !/^\d+–\d+$/.test(c)) errors.push(w + ': a number typed into the table: ' + c);
  for (const r of x.table.rows) if (/\d/.test(r[0]) && !/^\d+–\d+$/.test(r[0]) && !/^Q\d/.test(r[0])) errors.push(w + ': a number typed into a row label: ' + r[0]);
  const t = { id: x.id, title: x.title, status: x.status, levels: x.levels, situation: fill(x.situation, w), ask: fill(x.ask, w),
    table: { cols: x.table.cols, rows: x.table.rows.map(r => r.map(c => fill(c, w))) }, model: x.model.map(p => fill(p, w)), rubric: x.rubric,
    links: x.links.map(id => [id, (DECKS.map(d => d.lessons.find(l => l.id === id)).find(Boolean) || {}).title]), outside: x.outside.map(outLink).filter(Boolean) };
  for (const s2 of [t.title, t.situation, t.ask].concat(t.model, t.rubric, ...t.table.rows)) { if (/\{\{|NaN|undefined|Infinity/.test(s2)) errors.push(w + ': unfilled text: ' + s2.slice(0, 60)); if (bareAcronym(s2)) errors.push(w + ': bare colliding acronym in: ' + s2.slice(0, 60)); }
  for (const p of x.model.concat([x.situation])) if (/\d/.test(p.replace(/\{\{[^}]+\}\}/g, '').replace(/\((Read|Relayed|Inferred|Computed)[^)]*\)/g, '').replace(/\b(RTD|B|AT|FN|SAV)-\d+/g, '').replace(/\bQ\d\b/g, '').replace(/\b90%/g, ''))) errors.push(w + ': a number typed into the text: ' + p.slice(0, 70));
  return t;
});
if (drills.length !== 8) errors.push('drills: eight in the approved outline, got ' + drills.length);

// ---- Numbers and the forecast call: JS against Python (math/check.js)
const mc = require('./math/check.js').check(Array.from(used.values()));
if (mc.errs.length) errors.push('math cross-check failed:\n  ' + mc.errs.slice(0, 20).join('\n  '));

// ---- The forecast call (RTN-1): engine math/forecast.js, checked against math/forecast.py above. Every claim the
// debrief makes is asserted here from the engine.
const F = require('./math/forecast.js'), DATA = require('./data/forecast.json'), FC = require('./content/forecast.js');
claim(FC.id, 'game');
const forecast = (() => {
  const R = mc.forecast.refs, usd = d => '$' + Math.round(d).toLocaleString('en-US'), sc = x => x.toFixed(1);
  const deal = id => DATA.deals.find(d => d.id === id);
  if (!(R.reps.score > R.commitAll.score && R.reps.score > 0)) errors.push('forecast lesson 1: the reps should beat commit everything and commit nothing');
  if (!(R.perRep.score > R.reps.score)) errors.push('forecast lesson 2: the per-rep adjustment should beat the reps');
  const drop = F.stats(DATA, F.play(DATA, F.repsExcept(DATA, 'D9', 3, 'D')));
  const iron = deal('D9'), bram = deal('D2');
  if (!(iron.outcome === 'slip' && F.rowAt(iron, 3)[0] === 'B' && F.rowAt(iron, 3)[2] === 1 && F.rowAt(iron, 4)[0] === 'D' && DATA.calls[3] === 8)) errors.push('forecast lesson 3: Ironbark should be in Lena\'s Best case at the week 8 call, first pushed then, and dropped by her at the next');
  if (!(drop.score > R.reps.score)) errors.push('forecast lesson 3: dropping Ironbark at week 8 should raise the reps\' score');
  if (!(bram.outcome === 'slip' && [0, 1, 2, 3].every(t => F.rowAt(bram, t)[0] === 'C' && F.rowAt(bram, t)[4] === 0) && F.rowAt(bram, 4)[0] !== 'C')) errors.push('forecast lesson 3: Bramble should sit in Mara\'s Commit for exactly four calls with no confirmed critical event, and slip');
  let noCe = 0, noCeWon = 0;
  for (const d of DATA.deals) d.rows.forEach(r => { if (!r[4]) { noCe += d.amount; if (d.outcome === 'won') noCeWon += d.amount; } });
  const noCePct = noCeWon / noCe;
  if (!(noCePct < 0.2)) errors.push('forecast lesson 4: few dollars without a confirmed critical event should close (got ' + noCePct + ')');
  if (!(R.hindsight.score < 100 && ['commitAll', 'commitNone', 'reps', 'perRep', 'signals'].every(k => R[k].score < R.hindsight.score))) errors.push('forecast lesson 5: hindsight is below 100 and above every other plan');
  if (mc.forecast.randomFull < 300) errors.push('forecast: too few random plans checked');
  const repName = id => DATA.reps.find(r => r.id === id).name.split(' ')[0];
  const ruleText = DATA.reps.map(rep => {
    const usedCats = new Set([].concat(...DATA.deals.filter(d => d.rep === rep.id).map(d => d.rows.map(r => r[0]))));
    const rule = R.rules[rep.id].rule, changes = F.CATS.filter((c, i) => usedCats.has(c) && rule[i] !== c).map(c => F.NAMES[c] + ' → ' + F.NAMES[rule[F.CATS.indexOf(c)]]);
    return repName(rep.id) + ': ' + (changes.length ? changes.join(', ') : 'no change');
  }).join('; ');
  const V = { company: DATA.company, weeks: DATA.endWeek, nCalls: DATA.calls.length, callWeeks: DATA.calls.slice(0, -1).join(', ') + ' and ' + DATA.calls[DATA.calls.length - 1], nDeals: DATA.deals.length, plan: usd(DATA.plan),
    pC: (F.P100.C / 100).toFixed(2), pB: (F.P100.B / 100).toFixed(2), pP: (F.P100.P / 100).toFixed(2),
    repsScore: sc(R.reps.score), allScore: sc(R.commitAll.score), perRepScore: sc(R.perRep.score), ruleText, ironAmt: usd(iron.amount), brambleAmt: usd(bram.amount), dropScore: sc(drop.score),
    signalScore: sc(R.signals.score), noCePct: (100 * noCePct).toFixed(0) + '%', hindScore: sc(R.hindsight.score), repsCeo1: usd(R.reps.ceo[0]), repsCeoLast: usd(R.reps.ceo[R.reps.ceo.length - 1]), actual: usd(R.reps.actual) };
  // Lesson numbers must read the same when rounded: the printed scores must keep their order.
  if (!(+V.perRepScore > +V.repsScore && +V.dropScore > +V.repsScore && +V.repsScore > +V.allScore)) errors.push('forecast: rounded scores lose their order');
  const f = (t, w) => t.replace(/\{([A-Za-z0-9]+)\}/g, (m, k) => { if (!(k in V)) { errors.push('forecast ' + w + ': unknown {' + k + '}'); return m; } return String(V[k]); });
  FC.lesson.forEach((p, i) => { if (!/\((Read|Relayed|Inferred|Computed)/.test(p)) errors.push('forecast lesson ' + (i + 1) + ': needs a tier tag'); });
  const lessonIds = new Set([].concat(...DECKS.map(d => d.lessons.map(l => l.id))));
  for (const [id] of FC.links) if (!lessonIds.has(id)) errors.push('forecast: unknown lesson ' + id);
  if (badLevels(FC.levels)) errors.push('forecast: bad levels');
  for (const k of FC.sources) if (!SRC[k]) errors.push('forecast: unknown source ' + k);
  const out = { id: FC.id, title: FC.title, status: FC.status, levels: FC.levels, blurb: f(FC.blurb, 'blurb'), briefing: FC.briefing.map((p, i) => f(p, 'briefing ' + i)), lesson: FC.lesson.map((p, i) => f(p, 'lesson ' + i)),
    links: FC.links, outside: FC.outside.map(outLink).filter(Boolean), sources: FC.sources.map(k => SRC[k]),
    data: DATA, p100: F.P100,
    ref: ['hindsight', 'perRep', 'reps', 'commitNone', 'commitAll'].map(k => ({ k, score: R[k].score, ceo: R[k].ceo })), rules: R.rules };
  for (const t of [out.blurb].concat(out.briefing, out.lesson)) { if (/\{[A-Za-z0-9]+\}|NaN|undefined/.test(t)) errors.push('forecast: unfilled text: ' + t.slice(0, 60)); if (bareAcronym(t)) errors.push('forecast: bare colliding acronym in: ' + t.slice(0, 60)); }
  for (const d of DATA.deals) for (const r of d.rows) if (bareAcronym(r[6])) errors.push('forecast data ' + d.id + ': bare colliding acronym');
  return out;
})();

// ---- Shared helpers for the Phase 2a sims
const usd0 = d => '$' + Math.round(d).toLocaleString('en-US');
const pct0 = (x, k) => (100 * x).toFixed(k || 0) + '%';
const lessonIdSet = new Set([].concat(...DECKS.map(d => d.lessons.map(l => l.id))));
const simText = (C, V, w, keep) => {
  const f = (t, ww) => t.replace(/\{([A-Za-z0-9]+)\}/g, (m, k) => { if (keep && keep.indexOf(k) !== -1) return m; if (!(k in V)) { errors.push(w + ' ' + ww + ': unknown {' + k + '}'); return m; } return String(V[k]); });
  C.lesson.forEach((p, i) => { if (!/\((Read|Relayed|Inferred|Computed)/.test(p)) errors.push(w + ' lesson ' + (i + 1) + ': needs a tier tag'); });
  for (const [id] of C.links) if (!lessonIdSet.has(id)) errors.push(w + ': unknown lesson ' + id);
  if (badLevels(C.levels)) errors.push(w + ': bad levels');
  for (const k of C.sources) if (!SRC[k]) errors.push(w + ': unknown source ' + k);
  const out = { id: C.id, title: C.title, status: C.status, levels: C.levels, blurb: f(C.blurb, 'blurb'), briefing: C.briefing.map((p, i) => f(p, 'briefing ' + i)), lesson: C.lesson.map((p, i) => f(p, 'lesson ' + i)),
    links: C.links, outside: C.outside.map(outLink).filter(Boolean), sources: C.sources.map(k => SRC[k]) };
  for (const t of [out.blurb].concat(out.briefing, out.lesson)) { if (/\{[A-Za-z0-9]+\}|NaN|undefined/.test(t)) errors.push(w + ': unfilled text: ' + t.slice(0, 60)); if (bareAcronym(t)) errors.push(w + ': bare colliding acronym in: ' + t.slice(0, 60)); }
  return { out, f };
};

// ---- The capacity plan (RTN-2): engine math/capacity.js, checked against math/capacity.py above.
const CP = require('./math/capacity.js'), CPD = require('./data/capacity.json'), CPC = require('./content/capacity.js');
claim(CPC.id, 'game');
const capacity = (() => {
  const R = mc.capacity, w = 'capacity';
  const qName = ['first', 'second', 'third', 'fourth'];
  const leaveQ = CPD.leave.map((n, q) => n ? [n, qName[q]] : null).filter(Boolean);
  if (!leaveQ.every(x => x[0] === 1) || leaveQ.length !== 2) errors.push(w + ': the briefing text expects one leaver in each of two quarters');
  const leavers = ['One leaves at the end of the ' + leaveQ[0][1] + ' quarter and one at the end of the ' + leaveQ[1][1]];
  const hireText = h => h.map((n, q) => n ? n + ' in the ' + qName[q] + ' quarter' : null).filter(Boolean).join(' and ');
  if (!(R.none.meets === false && R.naive.meets === false && R.best.meets && R.q1only.meets)) errors.push(w + ': no hires and the naive plan should miss; the best and Q1-only plans should meet');
  if (!(R.naive.hires.slice(1).every(x => x === 0) && R.naiveN * CPD.quarters * 100 * R.perPct >= CPD.target - R.none.total)) errors.push(w + ': the naive plan hires only in Q1 and fills the gap on paper');
  if (!(R.best.hires[3] === 0 && R.q1only.cost > R.best.cost && R.best.hires.slice(1).some(x => x > 0))) errors.push(w + ': the best plan hires nobody in Q4, mixes quarters and costs less than Q1-only');
  if (CP.all(CPD).filter(p => p.meets && p.cost === R.best.cost).length !== 1) errors.push(w + ': the best plan should be unique');
  if (CPD.rampPct[0] !== 0) errors.push(w + ': a hire produces nothing in the first quarter (lesson 2 and 4)');
  const V = { company: CPD.company, target: usd0(CPD.target), start: CPD.start, leaveText: leavers.join(', and '), quotaQ: usd0(CPD.quotaQ), att: CPD.attainmentPct + '%',
    perRep: usd0(100 * R.perPct), rampText: CPD.rampPct.slice(0, -1).map(x => x + '%').join(', ') + ' and ' + CPD.rampPct[CPD.rampPct.length - 1] + '%', costQ: usd0(CPD.costQ), maxHires: CPD.maxHires,
    noneTotal: usd0(R.none.total), leaveN: CPD.leave.reduce((a, b) => a + b, 0) === 2 ? 'two' : String(CPD.leave.reduce((a, b) => a + b, 0)), perYear: usd0(CPD.quarters * 100 * R.perPct),
    naiveN: R.naiveN, naiveTotal: usd0(R.naive.total), naiveShort: usd0(R.naive.shortfall), r1: CPD.rampPct[1] + '%', r2: CPD.rampPct[2] + '%',
    bestText: hireText(R.best.hires), bestTotal: usd0(R.best.total), bestCost: usd0(R.best.cost), q1N: R.q1only.hires[0], q1Extra: usd0(R.q1only.cost - R.best.cost),
    quotaSum: usd0(CPD.start * CPD.quotaQ), capQ1: usd0(R.none.cap[0]) };
  if (R.none.cap[0] !== CPD.start * 100 * R.perPct) errors.push(w + ': first-quarter capacity with no hires should be the starting reps at full output');
  const { out } = simText(CPC, V, w);
  return Object.assign(out, { data: CPD, perPct: R.perPct, cheapest: R.best.cost,
    ref: ['best', 'q1only', 'naive', 'none'].map(k => ({ k, hires: R[k].hires, total: R[k].total, cost: R[k].cost, score: R[k].score })) });
})();

// ---- The comp plan (RTN-3): engine math/comp.js, checked against math/comp.py above.
const CM = require('./math/comp.js'), CMD = require('./data/comp.json'), CMC = require('./content/comp.js');
claim(CMC.id, 'game');
const comp = (() => {
  const R = mc.comp, w = 'comp', B = CMD.budgetPct / 100;
  const lab = (k, id) => CMD.options[k].find(o => o.id === id).label;
  const planText = p => 'a ' + lab('mix', p.mix) + ' mix, ' + (p.acc === '1' ? 'no accelerator' : 'a ' + lab('acc', p.acc) + ' accelerator') + ', ' +
    ({ full: 'full rate', half: 'half rate', none: 'nothing' })[p.low] + ' on bookings below half of quota, ' + (p.cap === 'none' ? 'no cap' : 'a cap at ' + lab('cap', p.cap)) + ' and ' +
    ({ '0': 'no clawback', '90': 'a 90-day clawback', '365': 'a 12-month clawback' })[p.claw];
  const best = R.best, plain = R.plain, capped = R.capped, ada = 0, dev = 3;
  const cappedNames = capped.reps.filter(x => x.capped).map(x => x.name);
  const p90 = CM.play(CMD, Object.assign({}, best.plan, { claw: '90' }));
  const clawed90 = p90.reps.filter(x => x.clawback > 0).map(x => x.name);
  const lowFull = CM.incentive(CMD, CMD.quota * CMD.reps[dev].att / 100, best.V, 1.5, 1, null);
  if (!(best.within && best.plan.cap === 'none' && best.plan.claw === '365' && best.plan.low === 'none')) errors.push(w + ': the best plan should be within budget with no cap, a 12-month clawback and nothing below half of quota');
  if (!(plain.cos > B && plain.cos - B < 0.002)) errors.push(w + ': the plain plan should be just over budget');
  if (!(capped.cos > B && cappedNames.length >= 1 && cappedNames.length <= 2)) errors.push(w + ': the capped plan should be over budget with one or two reps at the cap');
  if (!(best.reps[ada].incentive === 0 && CMD.reps[ada].att < 50)) errors.push(w + ': Ada earns base only in the best plan');
  if (!(best.reps[dev].incentive < lowFull - 1)) errors.push(w + ': Dev earns less in the best plan than under a flat rate');
  if (!(clawed90.length === 1 && clawed90[0] === CMD.reps[CMD.cancels[0].rep].name && CMD.cancels[0].days <= 90 && CMD.cancels[1].days > 90)) errors.push(w + ': a 90-day clawback should catch only the first cancelled deal');
  if (!(best.ppr > plain.ppr)) errors.push(w + ': the best plan pays for performance better than the plain plan');
  const cx = CMD.cancels.map(c => CMD.reps[c.rep].name + '\'s ' + usd0(c.amount) + ' deal after ' + c.days + ' days');
  const att = CMD.reps.map(r => r.att);
  const V = { company: CMD.company, nReps: CMD.reps.length, quota: usd0(CMD.quota), attLow: Math.min(...att) + '%', attHigh: Math.max(...att) + '%', cancelText: cx.join(' and '), ote: usd0(CMD.ote), budget: CMD.budgetPct + '%',
    bestText: planText(best.plan), bestCos: pct0(best.cos, 2), bestPpr: best.ppr.toFixed(2), plainText: planText(plain.plan), plainCos: pct0(plain.cos, 2), plainPpr: plain.ppr.toFixed(2),
    adaAtt: CMD.reps[ada].att + '%', adaPlain: usd0(plain.reps[ada].pay), cappedText: planText(capped.plan), cappedCos: pct0(capped.cos, 2), cappedNames: cappedNames.join(' and '), cappedCount: ['no', 'one', 'two'][cappedNames.length],
    devAtt: CMD.reps[dev].att + '%', devLow: pct0(best.reps[dev].incentive / best.V), devFlat: pct0(lowFull / best.V),
    clawYear: usd0(best.reps.reduce((a, x) => a + x.clawback, 0)), cancel1Days: CMD.cancels[0].days, cancel2Days: CMD.cancels[1].days };
  const { out, f } = simText(CMC, V, w, ['capped', 'topName', 'topPay']);
  const RUNTIME = ['capped', 'topName', 'topPay'];
  const flags = {}; for (const k in CMC.flags) { flags[k] = f(CMC.flags[k], 'flag ' + k).replace(/\{([A-Za-z0-9]+)\}/g, (m, kk) => RUNTIME.indexOf(kk) !== -1 ? m : (errors.push(w + ' flag ' + k + ': unknown {' + kk + '}'), m));
    if (!/\((Read|Relayed|Inferred|Computed)/.test(flags[k])) errors.push(w + ' flag ' + k + ': needs a tier tag'); if (bareAcronym(flags[k])) errors.push(w + ' flag ' + k + ': bare colliding acronym'); }
  for (const r of CMD.reps) if (bareAcronym(r.name)) errors.push(w + ': bare colliding acronym in a rep name');
  return Object.assign(out, { flags, data: CMD, bestPpr: best.ppr, ref: ['best', 'plain', 'capped', 'rich'].map(k => ({ k, plan: R[k].plan, text: planText(R[k].plan), cos: R[k].cos, ppr: R[k].ppr, score: R[k].score })) });
})();

// ---- The attribution puzzle (RTN-4): engine math/attribution.js, checked against math/attribution.py above.
const AT = require('./math/attribution.js'), ATD = require('./data/attribution.json'), ATC = require('./content/attribution.js');
claim(ATC.id, 'game');
const attribution = (() => {
  const w = 'attribution', C = mc.attribution.credit, R = mc.attribution.refs, M = C.models, T = C.total;
  const sh = (m, ch) => M[m].credit[ch] / T, p1 = x => pct0(x, 1);
  const lastCh = o => o.touches[o.touches.length - 1][0];
  const nTouches = ATD.opps.reduce((a, o) => a + o.touches.length, 0);
  const count = ch => ATD.opps.reduce((a, o) => a + o.touches.filter(t => t[0] === ch).length, 0);
  const counts = {}; for (const c of ATD.channels) counts[c.id] = count(c.id);
  const nLastEvents = ATD.opps.filter(o => lastCh(o) === 'events').length, nWebLead = ATD.opps.filter(o => o.touches[o.lead][0] === 'webinar').length;
  const nOutOpp = ATD.opps.filter(o => o.touches[o.opp][0] === 'outbound').length;
  const farDays = 35, farWeight = '1/' + Math.pow(2, farDays / ATD.halfLifeDays);
  // Every claim the lesson makes:
  const want = { first: 'paid', last: 'events', linear: 'organic', u: 'webinar', w: 'outbound', decay: 'email' };
  for (const m in want) if (M[m].top !== want[m]) errors.push(w + ': the ' + m + ' model should crown ' + want[m] + ', got ' + M[m].top);
  if (R.distinctTops !== 6) errors.push(w + ': six models should give six different winners');
  for (const m of AT.MODELS) if (M[m].margin < 0.05) errors.push(w + ': the ' + m + ' winner should lead by at least 5 points of revenue (got ' + (100 * M[m].margin).toFixed(1) + ')');
  if (!(sh('first', 'webinar') === 0 && sh('first', 'email') === 0 && ATD.opps.every(o => ['webinar', 'email'].indexOf(o.touches[0][0]) === -1))) errors.push(w + ': no path should start with a webinar or email');
  if (Math.max(...Object.values(counts)) !== counts.organic) errors.push(w + ': organic search should have the most touches');
  if (ATD.opps.some(o => o.touches[o.opp][0] === 'organic')) errors.push(w + ': organic search should open no opportunity');
  const lateDays = 8, nEmail = counts.email, nEmailLate = ATD.opps.reduce((a, o) => a + o.touches.filter(t => t[0] === 'email' && t[1] <= lateDays).length, 0);
  if (!(nEmailLate / nEmail > 0.8)) errors.push(w + ': most email touches should sit in the last ' + lateDays + ' days');
  if (Math.abs(Math.pow(2, -farDays / ATD.halfLifeDays) - 1 / 32) > 1e-12) errors.push(w + ': 35 days at a 7-day half-life should weigh 1/32');
  if (!(sh('decay', 'organic') < 0.01 && sh('linear', 'organic') > 0.25)) errors.push(w + ': organic search should collapse under time decay');
  if (R.lastAll.score >= 50) errors.push(w + ': predicting the last-touch winner everywhere should score below 50');
  const total = usd0(T);
  const V = { company: ATD.company, nOpps: ATD.opps.length, total, halfLife: ATD.halfLifeDays, predictPts: ATD.points.predict, pickPts: ATD.points.pick,
    firstPaid: p1(sh('first', 'paid')), lastEvents: p1(sh('last', 'events')), nLastEvents, nOrganic: counts.organic, nTouches, linOrganic: p1(sh('linear', 'organic')),
    nWebLead, uWeb: p1(sh('u', 'webinar')), nOutOpp, wOut: p1(sh('w', 'outbound')), farDays, farWeight, decayOrganic: p1(sh('decay', 'organic')), decayEmail: p1(sh('decay', 'email')), nEmail, nEmailLate, lateDays };
  const { out, f } = simText(ATC, V, w);
  const why = {}; for (const q of ATD.questions) { if (!ATC.why[q.id]) errors.push(w + ': no explanation for ' + q.id); why[q.id] = f(ATC.why[q.id], 'why ' + q.id);
    if (!/\((Read|Relayed|Inferred|Computed)/.test(why[q.id])) errors.push(w + ' why ' + q.id + ': needs a tier tag'); if (bareAcronym(q.text) || bareAcronym(why[q.id])) errors.push(w + ' ' + q.id + ': bare colliding acronym'); }
  return Object.assign(out, { why, data: ATD, ref: [{ k: 'best', score: R.best.score }, { k: 'lastAll', score: R.lastAll.score }], max: R.best.max });
})();

// ---- Retention over eight quarters (RTN-5): engine math/retention.js, checked against math/retention.py above.
const RE = require('./math/retention.js'), RED = require('./data/retention.json'), REC = require('./content/retention.js');
claim(REC.id, 'game');
const retention = (() => {
  const w = 'retention', R = mc.retention, [E, M, S] = RED.segments;
  const B = R.best, bp = B.plan, full = R.full, sc = r => RE.score(r, R.v0, R.vb).toFixed(1);
  const with_ = (o) => RE.play(RED, Object.assign({}, bp, o));
  const midFull = Math.ceil(M.accounts / M.capacity), mid4 = with_({ [M.id]: midFull }), smb1 = with_({ [S.id]: 1 }), noProg = with_({ program: false });
  if (!(bp[E.id] === Math.ceil(E.accounts / E.capacity) && bp[M.id] === midFull - 1 && bp[S.id] === 0 && bp.program)) errors.push(w + ': the best plan should cover enterprise fully, mid-market one short of full, no small-business CSMs, and run the program');
  if (!(full.endArr > B.endArr && R.full.score < 50 && R.everyone.score < 0 && R.everyone.endArr >= B.endArr)) errors.push(w + ': covering everyone should end with more ARR and score far lower; the maximum plan below 0');
  if (!(mid4.endArr - B.endArr < mid4.cost - B.cost)) errors.push(w + ': the 4th mid-market CSM should cost more than it adds');
  if (!(smb1.endArr - B.endArr < smb1.cost - B.cost)) errors.push(w + ': one small-business CSM should cost more than it adds');
  if (!(RE.score(noProg, R.v0, R.vb) < 95)) errors.push(w + ': dropping the program should cost several points');
  if (!(B.grr1 > R.none.grr1 && B.nrr1 > R.none.nrr1)) errors.push(w + ': the best plan should beat doing nothing on GRR and NRR');
  if (!(R.entOnly.score > 50)) errors.push(w + ': enterprise alone should score above 50');
  const p1 = x => pct0(x, 1), seg = s => s.label.toLowerCase() + ' ' + s.accounts + ' accounts and ' + usd0(s.arr);
  const V = { company: RED.company, startArr: usd0(RED.segments.reduce((a, s) => a + s.arr, 0)), segText: RED.segments.map(seg).join(', ').replace(/, ([^,]*)$/, ', and $1'),
    newText: RED.segments.map(s => usd0(s.newArrQ) + ' in ' + s.label.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' and $1'), progCost: usd0(RED.programCostQ), csmCost: usd0(RED.csmCostQ),
    capText: RED.segments.map(s => s.capacity + ' ' + s.label.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' or $1'), penWithout: pct0(RED.newPenalty.without), penWith: pct0(RED.newPenalty.with),
    bestEnt: bp[E.id], bestMid: bp[M.id], midFull, bestEnd: usd0(B.endArr), bestCost: usd0(B.cost), fullEnd: usd0(full.endArr), fullCost: usd0(full.cost), fullScore: full.score.toFixed(1), everyoneScore: R.everyone.score.toFixed(1),
    mid4Arr: usd0(mid4.endArr - B.endArr), mid4Cost: usd0(mid4.cost - B.cost), smbOneCov: pct0(Math.min(1, S.capacity / S.accounts), 1), smb1Arr: usd0(smb1.endArr - B.endArr), smb1Cost: usd0(smb1.cost - B.cost),
    progTotal: usd0(RED.programCostQ * RED.quarters), noProg: sc(noProg), bestGrr: p1(B.grr1), noneGrr: p1(R.none.grr1), bestNrr: p1(B.nrr1), noneNrr: p1(R.none.nrr1), entScore: R.entOnly.score.toFixed(1) };
  const { out } = simText(REC, V, w);
  const text = p => RED.segments.map(s => s.label + ' ' + p[s.id]).join(', ') + (p.program ? ', with the program' : ', no program');
  return Object.assign(out, { data: RED, v0: R.v0, vb: R.vb, ref: ['best', 'entOnly', 'full', 'none', 'everyone'].map(k => ({ k, plan: R[k].plan, text: text(R[k].plan), endArr: R[k].endArr, cost: R[k].cost, score: R[k].score })) });
})();

// Engines (Phase 4b, outline approved Nov 29): Craft packets RT-n (craft-stages.js + craft-src/*.md, numbers filled
// from math/ into build/craft/) and role-plays RTL-n (sims-roleplay.js), validated by study-kit's tools, as in
// Throughput. Each item also carries lane, section and levels; each stage carries the level it practises.
const craftDefs = fs.existsSync(path.join(here, 'craft-stages.js')) ? require('./craft-stages.js') : [];
const craftDir = path.join(here, 'build', 'craft'); fs.mkdirSync(craftDir, { recursive: true });
for (const d of craftDefs) {
  try { fs.writeFileSync(path.join(craftDir, d.file), fill(fs.readFileSync(path.join(here, 'craft-src', d.file), 'utf8'), 'packet ' + d.id)); } catch (e) { errors.push('packet ' + d.id + ': ' + e.message); }
  for (const st of d.stages) st.checklist = st.checklist.map(x => fill(x, 'stage ' + st.id));
}
const craft = loadCraft(craftDefs, { dir: craftDir, idPrefix: PREFIX.craft, lessonIds: lessonIdSet, takenIds: new Set() });
errors.push(...craft.errors);
const rpDefs = fs.existsSync(path.join(here, 'sims-roleplay.js')) ? require('./sims-roleplay.js')(fill) : [];
const sims = validateSims({ runs: [], roleplays: rpDefs, runPrefix: PREFIX.run, rpPrefix: PREFIX.rp, lessonIds: lessonIdSet, takenIds: new Set(craft.ids.concat([FC.id, CPC.id, CMC.id, ATC.id, REC.id])) });
errors.push(...sims.errors);
for (const x of [].concat(craftDefs, rpDefs)) {
  if (sectionIds.indexOf(x.lane + '-' + x.section) === -1) errors.push(x.id + ': unknown section ' + x.lane + '-' + x.section);
  if (badLevels(x.levels)) errors.push(x.id + ': levels must be a non-empty list of ' + levelIds.join(', '));
  if (x.status !== 'Draft' && x.status !== '') errors.push(x.id + ': status must be Draft or empty');
}
for (const d of craftDefs) for (const st of d.stages) if (levelIds.indexOf(st.level) === -1) errors.push(st.id + ': stage level must be one of ' + levelIds.join(', '));
for (const p of craft.packets) { const d = craftDefs.find(x => x.id === p.id); p.lane = d.lane; p.levels = d.levels; p.section = d.section; p.status = d.status; p.stages.forEach((st, i) => { st.level = d.stages[i].level; }); }
const ptexts = [].concat(...craft.packets.map(p => [p.title, p.role, p.blurb, JSON.stringify(p.lead), JSON.stringify(p.sections), JSON.stringify(p.key), JSON.stringify(p.grading), p.taskLead, p.planted].concat(p.taskList, p.stages.map(st => JSON.stringify(st)))), sims.roleplays.map(r => JSON.stringify(r)));
for (const t of ptexts) {
  if (/\{\{|NaN|Infinity|undefined/.test(t)) errors.push('unfilled or bad number in a packet or role-play: ' + String(t).slice(0, 80));
  if (bareAcronym(t)) errors.push('bare colliding acronym in a packet or role-play: ' + String(t).slice(0, 80));
}
for (const id of [].concat(craft.ids, sims.ids, [FC.id, CPC.id, CMC.id, ATC.id, REC.id])) if (TAKEN.some(p => new RegExp('^' + p + '-\\d').test(id))) errors.push(id + ': starts with a prefix another app uses');

// ---- Timed mock (Phase 3 decisions 5A and 6A, approved Nov 28): AMA PCM Marketing Management. AMA: 150 questions in
// three hours, 70% overall to pass, no per-domain minimum (Read, certification page); the eLearning catalog page says 80%
// (Read). 3b draws every question of the eight exam decks once; deck sizes follow AMA's weights (largest remainder).
const MOCK = (() => {
  const secs = (L.sections.marketing || []).filter(x => x.kind === 'Deck' && x.weight), draw = {}, weight = {};
  // Questions marked mock: false (Phase 3b additions, Kristen Nov 29) are practice only and stay out of the draw.
  secs.forEach(x => { const d = DECKS.find(k => k.id === x.deck); draw[x.deck] = d ? d.questions.filter(q => q.mock).length : 0; weight[x.deck] = x.weight; });
  const total = Object.values(draw).reduce((a, b) => a + b, 0);
  if (secs.length && total !== 150) errors.push('marketing mock: draw totals ' + total + ', not 150');
  if (secs.length && secs.reduce((a, x) => a + x.weight, 0) !== 100) errors.push('marketing mock: weights do not total 100');
  { const raw = secs.map(x => 150 * x.weight / 100), base = raw.map(Math.floor); let left = 150 - base.reduce((a, b) => a + b, 0);
    raw.map((v, i) => [v - base[i], secs[i].weight, i]).sort((a, b) => b[0] - a[0] || b[1] - a[1]).forEach(([, , i]) => { if (left > 0) { base[i]++; left--; } });
    secs.forEach((x, i) => { if (draw[x.deck] !== base[i]) errors.push('marketing mock: ' + x.deck + ' has ' + draw[x.deck] + ' questions, its weight gives ' + base[i]); }); }
  return { id: 'pcm-mock', title: 'PCM timed mock', status: 'Draft', minutes: 180, total, draw, weight, order: secs.map(x => x.deck), pass: 0.7,
    lane: 'marketing', laneShort: 'Marketing', exam: 'AMA PCM Marketing Management', dur: '3 h', route: '#mock-marketing', secLabel: 'Domain',
    intro: '150 questions in three hours, as on the exam, split across the eight domains by AMA\'s published weights.',
    deckNote: 'Deck questions: every practice question from the eight exam decks, so you have probably seen them. A new order each run.',
    heldNote: 'Held-out: 150 questions that appear only here, never in lessons, practice or cards, so the score is not inflated by questions you have already seen. Each run uses all of them, in a new order.',
    scoring: 'AMA\'s certification page sets the pass mark at 70% overall, with no minimum per domain; its eLearning catalog page says 80%. This mock marks the 70% line from the exam\'s own page. AMA has not published how questions are scored beyond that, so treat the line as a rough guide.',
    sources: ['amaCert', 'amaCatalog'].map(k => SRC[k]) };
})();
if (MOCK.order.length) claim(MOCK.id, 'mock');

// ---- Held-out mock pool (Phase 3c; decision 6A, approved Nov 28). 150 original questions, mock only: they never appear in
// lessons, practice, cards or deck progress. One file per deck, content/pool/<deck>.js, each holding exactly the mock's
// draw for that domain, so a held-out run uses every pool question once. Ids RTM-<DECK>-NN (no other app uses RTM-,
// Measured Nov 29). Each item: [lesson, level, stem, right answer, [three wrong options], why, [why not for each wrong
// option in order]]; the right answer is placed from a fixed cycle, started at a different point in each deck (blind check,
// Nov 29: one shared start gave every deck the same key sequence), so keys spread over A–D. POOLCHECK=ms1,... checks drafts.
const POOLCHECK = (process.env.POOLCHECK || '').split(',').filter(Boolean);
const CYCLE = [2, 0, 3, 1, 1, 3, 0, 2, 3, 1, 2, 0, 0, 2, 1, 3];
function buildPool() {
  const files = MOCK.order.filter(id => fs.existsSync(path.join(here, 'content', 'pool', id + '.js')));
  if (!files.length) return null;
  if (files.length !== MOCK.order.length && !POOLCHECK.length) errors.push('mock pool: files for ' + files.join(', ') + ' only; all eight are needed');
  const out = {};
  for (const id of files) {
    const dk = DECKS.find(k => k.id === id), list = require('./content/pool/' + id + '.js'), w = 'mock pool ' + id, pos = [0, 0, 0, 0];
    if (!Array.isArray(list) || list.length !== MOCK.draw[id]) errors.push(w + ': ' + MOCK.draw[id] + ' questions needed (the draw), has ' + (list.length || 0));
    out[id] = (list || []).map((it, i) => {
      const [lesson, level, stem, right, wrong, why, whyNot] = it, at = CYCLE[(i + 5 * MOCK.order.indexOf(id)) % CYCLE.length], qid = 'RTM-' + id.toUpperCase() + '-' + String(i + 1).padStart(2, '0'), qw = 'mock question ' + qid;
      claim(qid, qw);
      if (!dk || !dk.lessons.some(l => l.id === lesson)) errors.push(qw + ': unknown lesson ' + lesson);
      if (BLOOM.indexOf(level) === -1) errors.push(qw + ': level must be one of ' + BLOOM.join(', '));
      if (!Array.isArray(wrong) || wrong.length !== 3 || !Array.isArray(whyNot) || whyNot.length !== 3 || !right || !why || words(stem) < 6) { errors.push(qw + ': stem, a right answer, three wrong options, a why and three why-nots'); return null; }
      const options = wrong.slice(); options.splice(at, 0, right);
      const wn = {}; let k = 0; for (let j = 0; j < 4; j++) if (j !== at) wn[j] = fill(whyNot[k++], qw);
      pos[at]++;
      const les = dk && dk.lessons.find(l => l.id === lesson);
      const o = { id: qid, deck: id, held: true, lesson, level, levels: les ? les.levels : [], status: 'Draft', stem: fill(stem, qw), options: options.map(x => fill(x, qw)), answer: at, why: fill(why, qw), whyNot: wn };
      if (new Set(o.options).size !== 4) errors.push(qw + ': two options print the same text: ' + o.options.join(' | '));
      const dup = dk && dk.questions.find(q => q.stem === o.stem); if (dup) errors.push(qw + ': same stem as deck question ' + dup.id);
      const L = o.options.map(x => x.length), kk = L[o.answer], other = Math.max(...L.filter((x, j) => j !== o.answer));
      if (kk > 1.3 * other) errors.push(qw + ': keyed option is ' + (kk / other).toFixed(2) + ' times the longest distractor (limit 1.3)');
      o.longest = L.every((x, j) => j === o.answer || x < kk);
      for (const t of [o.stem, o.why].concat(o.options, Object.values(o.whyNot))) { if (/\{\{|NaN|undefined|Infinity/.test(t)) errors.push(qw + ': unfilled or bad number'); if (bareAcronym(t)) errors.push(qw + ': bare colliding acronym'); }
      return o;
    }).filter(Boolean);
    const n = out[id].length, lo = Math.floor(0.2 * n), hi = Math.ceil(0.3 * n), longest = out[id].filter(x => x.longest).length;
    if (pos.some(x => x < lo || x > hi)) errors.push(w + ': keyed answers should spread over A–D, each ' + lo + '–' + hi + ' (got ' + pos.join('/') + ')');
    if (longest > Math.floor(0.3 * n)) errors.push(w + ': keyed option is the longest in ' + longest + ' of ' + n + ' (limit ' + Math.floor(0.3 * n) + ')');
    out[id].forEach(x => { delete x.longest; });
  }
  return out;
}
MOCK.pool = buildPool();

// Published link ids: the build refuses to drop any.
const PUB = path.join(here, 'published-ids.json');
const pub = JSON.parse(fs.readFileSync(PUB, 'utf8'));
const now = { lanes: laneIds, sections: sectionIds, craft: craft.ids, sims: sims.ids,
  lessons: [].concat(...DECKS.map(d => d.lessons.map(l => l.id))), questions: [].concat(...DECKS.map(d => d.questions.map(q => q.id))),
  cards: [].concat(...DECKS.map(d => d.cards.map(c => c.id))), decks: DECKS.map(d => d.id), games: [FC.id, CPC.id, CMC.id, ATC.id, REC.id], drills: drills.map(x => x.id), mocks: MOCK.order.length ? [MOCK.id] : [], mockQuestions: MOCK.pool ? [].concat(...Object.values(MOCK.pool).map(l => l.map(q => q.id))) : [] };
for (const k of Object.keys(pub)) if (k !== 'note' && !(k in now)) errors.push('published-ids.json has an unknown kind ' + k);
for (const k of Object.keys(now)) for (const id of (pub[k] || [])) if (now[k].indexOf(id) === -1) errors.push('published ' + k + ' id ' + id + ' is missing; links depend on it');
if (POOLCHECK.length) { const e = errors.filter(x => POOLCHECK.some(id => x.toLowerCase().indexOf('pool ' + id) !== -1 || x.indexOf('RTM-' + id.toUpperCase() + '-') !== -1) || /bare colliding|unfilled/.test(x)); console.log(e.length ? e.join('\n') : 'pool check clean: ' + POOLCHECK.join(', ')); process.exit(e.length ? 1 : 0); }
if (DECKCHECK.length) { const e = errors.filter(x => DECKCHECK.some(id => x.toLowerCase().indexOf(id) !== -1) || /bare colliding|unfilled|unknown (source|outside)/.test(x)); console.log(e.length ? e.join('\n') : 'deck check clean: ' + DECKCHECK.join(', ')); process.exit(e.length ? 1 : 0); }
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
if (process.argv.includes('--record')) {
  const rec = { note: pub.note };
  for (const k of Object.keys(now)) rec[k] = Array.from(new Set((pub[k] || []).concat(now[k])));
  fs.writeFileSync(PUB, JSON.stringify(rec, null, 1) + '\n');
  console.log('recorded', Object.keys(now).map(k => rec[k].length + ' ' + k).join(', '));
}

const read = f => fs.readFileSync(path.join(here, f), 'utf8');
const kitVersion = read('vendor/study-kit/VERSION').split('\n')[0].trim();
const bank = { levels: L.levels, lanes: L.lanes, sections: L.sections, planned: L.planned, exam: L.exam, craft: craft.packets, runs: sims.runs, roleplays: sims.roleplays, kitVersion, prefix: PREFIX, decks: DECKS, forecast, capacity, comp, attribution, drills, retention, mock: MOCK };
const LS = String.fromCharCode(0x2028), PS = String.fromCharCode(0x2029);
const json = JSON.stringify(bank).replace(/<\//g, '<\\/').split(LS).join('\\u2028').split(PS).join('\\u2029');
const tpl = read('index.src.html');
for (const t of ['__BANK__', '__STUDY_KIT__', '__SHELL_CSS__', '__KIT_CSS__', '__FC_ENGINE__', '__CP_ENGINE__', '__CM_ENGINE__', '__AT_ENGINE__', '__RE_ENGINE__']) if (tpl.split(t).length !== 2) { console.error('template must contain one ' + t); process.exit(1); }
const kit = read('vendor/study-kit/study-kit.js').replace(/<\//g, '<\\/');
const out = tpl.replace('__SHELL_CSS__', () => read('vendor/study-kit/shell.css')).replace('__KIT_CSS__', () => read('vendor/study-kit/study-kit.css'))
  .replace('__STUDY_KIT__', () => kit).replace('__FC_ENGINE__', () => read('math/forecast.js').replace(/<\//g, '<\\/')).replace('__CP_ENGINE__', () => read('math/capacity.js').replace(/<\//g, '<\\/')).replace('__CM_ENGINE__', () => read('math/comp.js').replace(/<\//g, '<\\/')).replace('__AT_ENGINE__', () => read('math/attribution.js').replace(/<\//g, '<\\/')).replace('__RE_ENGINE__', () => read('math/retention.js').replace(/<\//g, '<\\/')).replace('__BANK__', () => json);
fs.mkdirSync(path.join(here, 'build'), { recursive: true });
fs.writeFileSync(path.join(here, 'build', 'index.html'), out);
console.log('study-kit', kitVersion, '· lanes', laneIds.length, '(open: ' + L.lanes.filter(l => l.active).map(l => l.id).join(', ') + ') · sections', sectionIds.length,
  '· decks', DECKS.map(d => d.id + ' ' + d.lessons.length + '/' + d.questions.length + '/' + d.cards.length + ' keys ' + d.keyPositions + ' longest ' + d.keyLongest).join(', '),
  '· forecast scores', forecast.ref.map(r => r.k + ' ' + r.score.toFixed(1)).join(' '), '· capacity', capacity.ref.map(r => r.k + ' ' + r.hires.join('') + ' ' + r.score.toFixed(1)).join(' '),
  '· comp', comp.ref.map(r => r.k + ' ' + (100 * r.cos).toFixed(2) + '% ' + r.score.toFixed(1)).join(' '), '· attribution', attribution.ref.map(r => r.k + ' ' + r.score).join(' '), '· retention', retention.ref.map(r => r.k + ' ' + r.score.toFixed(1)).join(' '), '· values checked', mc.n, '· bytes', Buffer.byteLength(out));
