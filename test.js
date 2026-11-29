// Click-tests build/index.html in headless Chrome: every screen at 360, 390 and 414 px in light and dark with no
// horizontal overflow (study-kit's width helper), the lane picker, routes, the level filter, the decks (every keyed answer
// marked Right, links and sources), the forecast-call sim (full runs checked against the engine, reload mid-run, the
// lock rule, abandon), the in-page confirm dialog, persistence after a reload, and study-kit's idle-write check against a
// database stand-in that sorts keys. Native dialogs are stubbed to fail loudly: the claude.ai frame refuses window.confirm.
// Run: node build.js && node test.js
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = (() => { try { return require('playwright'); } catch (e) { return require('/opt/npm-tools/node_modules/playwright'); } })();
const { overflow, shell, WIDTHS, SCHEMES } = require('./vendor/study-kit/widths.js');
const FE = require('./math/forecast.js'), CE = require('./math/capacity.js'), ME = require('./math/comp.js'), AE = require('./math/attribution.js'), RE = require('./math/retention.js');
const OUT = require('./content/outside.js');

const SCRATCH = process.env.SCRATCH || require('os').tmpdir();
const html = fs.readFileSync(path.join(__dirname, 'build', 'index.html'), 'utf8');
const body = html.replace(/^[\s\S]*?<head>/, '').replace(/<\/head>\s*<body>/, '').replace(/<\/body>\s*<\/html>\s*$/, '').replace(/<meta[^>]*>/g, '').replace(/<title>.*?<\/title>/, '');
const file = path.join(SCRATCH, 'run-rate-test.html');
fs.writeFileSync(file, shell(body));
const URL = 'file://' + file;
const BANK = JSON.parse(/const BANK = (.*?);<\/script>/s.exec(html)[1]);
const FD = BANK.forecast.data, REF = k => BANK.forecast.ref.find(x => x.k === k);
const CPB = BANK.capacity, CMB = BANK.comp, ATB = BANK.attribution, FC1 = BANK.decks.find(d => d.id === 'fc1');
const ATC = AE.credit(ATB.data), AT_REFS = AE.refs(ATB.data);
const REB = BANK.retention, RED = REB.data, RE_REFS = RE.refs(RED), MOCK = BANK.mock;
const NO_NATIVE = () => { for (const k of ['alert', 'confirm', 'prompt']) window[k] = () => { throw new Error('native ' + k + ' called'); }; };
const BARE = t => /\b(CDO|CRO|CPO|CCO)\b/.test(String(t).replace(/\((CDO|CRO|CPO|CCO)\)/g, ''));

let pass = 0; const fails = [];
function ok(c, m) { if (c) pass++; else { fails.push(m); console.log('FAIL', m); } }

(async () => {
  const browser = await chromium.launch();
  const errs = [];
  const newPage = async (opts, init) => {
    const binds = (opts || {}).__bindings; if (opts) delete opts.__bindings;
    const ctx = await browser.newContext(Object.assign({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, opts));
    for (const k in (binds || {})) await ctx.exposeBinding(k, binds[k]);
    await ctx.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await ctx.addInitScript(NO_NATIVE);
    if (init) await ctx.addInitScript(init);
    const page = await ctx.newPage(); page.setDefaultTimeout(8000);
    page.on('pageerror', e => errs.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    page.on('dialog', d => { errs.push('native dialog: ' + d.type()); d.dismiss(); });
    return { ctx, page };
  };
  const fit = async (page, label) => { const r = await overflow(page); ok(r.ok, 'overflow ' + label + ' ' + JSON.stringify(r)); };
  const act = (page, a, id) => page.locator('[data-act="' + a + '"]' + (id ? '[data-id="' + id + '"]' : '')).first().click();
  const go = async (page, hash, sel) => { await page.goto(URL + hash); await page.waitForSelector(sel || '.playtop, .mast'); };
  // Plays a whole run: fn(deal, row, t) gives the category; returns the debrief score text.
  const playRun = async (page, fn, opts) => {
    await go(page, '#lane-sales', '.secrow'); await go(page, '#run-rtn-1', '[data-act="fc-start"], .deal');
    if (await page.locator('[data-act="fc-start"]').count()) await act(page, 'fc-start');
    for (let t = 0; t < FD.calls.length; t++) {
      await page.waitForSelector('.deal');
      if (opts && opts.reps) await act(page, 'fc-reps');
      else for (const d of FE.open(FD, t)) await page.locator('[data-act="fc-pick"][data-id="' + d.id + '"][data-c="' + fn(d, FE.rowAt(d, t), t) + '"]').click();
      if (opts && opts.reloadAt === t) { await page.reload(); await page.waitForSelector('.deal'); ok(/Call 1 of|Call \d of/.test(await page.locator('.playtop .meta').textContent()) && (await page.locator('.playtop .meta').textContent()).indexOf('Call ' + (t + 1)) === 0, 'reload mid-run keeps the call (' + (t + 1) + ')');
        if (opts.reps) await act(page, 'fc-reps'); else for (const d of FE.open(FD, t)) await page.locator('[data-act="fc-pick"][data-id="' + d.id + '"][data-c="' + fn(d, FE.rowAt(d, t), t) + '"]').click(); }
      await act(page, 'fc-lock');
    }
    await page.waitForSelector('#fc-score');
    return (await page.locator('#fc-score .v').first().textContent()).trim();
  };

  // ---- 1. every screen, every width, both themes (system scheme, then the forced opposite theme on a subset)
  const lessonIds = [].concat(...BANK.decks.map(d => d.lessons.map(l => l.id)));
  for (const w of WIDTHS) for (const scheme of SCHEMES) {
    const { ctx, page } = await newPage({ viewport: { width: w, height: 800 }, colorScheme: scheme });
    const tag = w + ' ' + scheme;
    await go(page, '', '.lanebtn'); await fit(page, tag + ' home');
    for (const lane of ['sales', 'revops', 'customer-success', 'marketing', 'chief-revenue-officer']) { await go(page, '#lane-' + lane, '.secrow'); await fit(page, tag + ' lane ' + lane); }
    for (const d of BANK.decks) {
      await go(page, '#deck-' + d.id, '.itemrow'); await fit(page, tag + ' deck ' + d.id);
      await go(page, '#cards-' + d.id, '.flash'); await act(page, 'card-flip'); await fit(page, tag + ' cards ' + d.id);
      await go(page, '#practice-' + d.id, '.opt'); await page.locator('.opt').first().click(); await fit(page, tag + ' practice ' + d.id);
    }
    for (const id of lessonIds) { await go(page, '#lesson-' + id, '.prose'); const q = await page.locator('.opt').count(); if (q) await page.locator('.opt').first().click(); await fit(page, tag + ' lesson ' + id); }
    await go(page, '#run-rtn-1', '[data-act="fc-start"]'); await fit(page, tag + ' sim briefing');
    await act(page, 'fc-start'); await page.waitForSelector('.deal'); await act(page, 'fc-reps'); await fit(page, tag + ' sim call');
    await page.evaluate(() => window.__rr.host.confirm('Abandon this run?', 'Your calls so far are discarded.', 'Abandon', () => {})); await page.waitForSelector('.cfm'); await fit(page, tag + ' confirm dialog'); await page.keyboard.press('Escape');
    for (let t = 0; t < FD.calls.length; t++) { await page.waitForSelector('.deal'); await act(page, 'fc-reps'); await act(page, 'fc-lock'); }
    await page.waitForSelector('#fc-score'); await fit(page, tag + ' sim debrief');
    await go(page, '#run-rtn-2', '[data-act="cp-step"]'); await fit(page, tag + ' capacity plan');
    await act(page, 'cp-submit'); await page.waitForSelector('#cp-score'); await fit(page, tag + ' capacity debrief');
    await go(page, '#run-rtn-3', '[data-act="cm-pick"]'); await fit(page, tag + ' comp plan');
    for (const k of ME.KEYS) await page.locator('[data-act="cm-pick"][data-k="' + k + '"]').last().click();
    await act(page, 'cm-submit'); await page.waitForSelector('#cm-score'); await fit(page, tag + ' comp debrief');
    await go(page, '#run-rtn-4', '[data-act="at-pred"]'); await fit(page, tag + ' attribution puzzle');
    await page.evaluate(a => window.__rr.at.put('game', { ts: Date.now(), rv: 1, predict: a.predict, pick: a.pick }), AT_REFS.best.ans); await page.reload(); await page.waitForSelector('[data-act="at-submit"]');
    await act(page, 'at-submit'); await page.waitForSelector('#at-score'); await fit(page, tag + ' attribution debrief');
    await go(page, '#run-rtn-5', '[data-act="rt-step"]'); await fit(page, tag + ' retention sim');
    await page.evaluate(p => window.__rr.rt.put('game', { ts: Date.now(), rv: 1, plan: p }), RE_REFS.best.plan); await page.reload(); await page.waitForSelector('[data-act="rt-submit"]');
    await act(page, 'rt-submit'); await page.waitForSelector('#rt-score'); await fit(page, tag + ' retention debrief');
    await go(page, '#mock-marketing', '[data-act="mock-start"]'); await fit(page, tag + ' mock start');
    await act(page, 'mock-start'); await page.waitForSelector('#mq'); await fit(page, tag + ' mock question');
    await act(page, 'mock-review'); await page.waitForSelector('.mgrid'); await fit(page, tag + ' mock review');
    await act(page, 'mock-submit'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="ok"]').click(); await page.waitForSelector('#mock-score'); await fit(page, tag + ' mock result');
    await page.locator('#mock-misses details').first().evaluate(d => { d.open = true; }); await fit(page, tag + ' mock result with a miss open');
    await go(page, '#drills-revops', '#drill-list'); await fit(page, tag + ' drills list');
    await go(page, '#drill-rtd-1', '#drill-text'); await page.fill('#drill-text', 'Mix shifted toward small business.'); await act(page, 'drill-show'); await page.waitForSelector('#drill-rubric'); await fit(page, tag + ' drill with model answer');
    await go(page, '#craft'); await page.waitForTimeout(100); await fit(page, tag + ' craft list');
    for (const p of BANK.craft) { await go(page, '#packet-' + p.id.toLowerCase()); await page.waitForTimeout(150); await fit(page, tag + ' packet ' + p.id); }
    await go(page, '#stage-rt-1-1'); await page.waitForTimeout(150); await fit(page, tag + ' stage RT-1.1');
    for (const r of BANK.roleplays) { await go(page, '#rp-' + r.id.toLowerCase()); await page.waitForTimeout(150); await fit(page, tag + ' role-play ' + r.id); }
    await go(page, '#sims'); await page.waitForTimeout(100); await fit(page, tag + ' sims list');
    await go(page, '', '.lanebtn'); await act(page, 'theme', scheme === 'dark' ? 'light' : 'dark');
    ok(await page.evaluate(() => document.documentElement.getAttribute('data-theme')) === (scheme === 'dark' ? 'light' : 'dark'), tag + ' theme switch sets data-theme');
    for (const h of ['', '#lane-sales', '#deck-fc1', '#lesson-fc1-1', '#lesson-rc1-5', '#run-rtn-1', '#deck-tq1', '#lesson-ic1-2', '#run-rtn-2', '#run-rtn-3', '#lane-revops', '#lesson-mt1-2', '#run-rtn-4', '#drill-rtd-5', '#lane-customer-success', '#lesson-hs1-3', '#run-rtn-5', '#lane-marketing', '#lesson-pr1-3', '#mock-marketing']) { await go(page, h); await fit(page, tag + ' forced other theme ' + (h || 'home')); }
    await ctx.close();
  }

  // ---- 2. lanes, routes, level filter, decks, keyed answers, links
  {
    const { ctx, page } = await newPage();
    await go(page, '', '.lanebtn');
    const lanes = await page.locator('.lanebtn').evaluateAll(b => b.map(x => ({ id: x.dataset.id, off: x.disabled, t: x.textContent })));
    ok(lanes.map(l => l.id).join() === 'sales,revops,customer-success,marketing,chief-revenue-officer', 'lane order');
    ok(lanes.every(l => !l.off), 'all five lanes are open (Phase 3b)');
    await go(page, '#lane-sales', '.secrow');
    ok((await page.locator('.secrow[id]').evaluateAll(r => r.map(x => x.id))).join() === 'sales-qualification,sales-methodology,sales-forecasting,sales-forecast-call,sales-strategy,sales-capacity,sales-capacity-plan,sales-comp,sales-comp-plan,sales-deal-reviews,sales-chief-sales-officer', 'sales sections and ids (Phase 1 and 2a)');
    ok(await page.locator('.planrow').count() === 0 && !(BANK.planned.sales || []).length, 'the Sales leadership lane has no planned topics left');
    for (const r of ['#run-rtn-1', '#run-rtn-2', '#run-rtn-3']) ok(await page.locator('a.itemrow[href="' + r + '"]').count() === 1, 'sales lane lists ' + r);
    await go(page, '#lane-revops', '.secrow');
    ok((await page.locator('.secrow[id]').evaluateAll(r => r.map(x => x.id))).join() === 'revops-lifecycle,revops-routing,revops-crm,revops-attribution,revops-attribution-puzzle,revops-stack,revops-planning,revops-deal-desk,revops-drills', 'RevOps sections and ids (Phase 2b)');
    ok(await page.locator('.planrow').count() === 0 && !(BANK.planned.revops || []).length, 'the RevOps lane has no planned topics left');
    ok(await page.locator('a.itemrow[href="#run-rtn-4"]').count() === 1 && await page.locator('a.itemrow[href="#drills-revops"]').count() === 1, 'RevOps lists the attribution puzzle and the drills');
    await go(page, '#lane-customer-success', '.secrow');
    ok((await page.locator('.secrow[id]').evaluateAll(r => r.map(x => x.id))).join() === 'customer-success-onboarding,customer-success-health,customer-success-renewals,customer-success-churn,customer-success-qbr,customer-success-coverage,customer-success-retention-sim,customer-success-chief-customer-officer', 'Customer success sections and ids (Phase 3a)');
    ok(await page.locator('.planrow').count() === 0 && !(BANK.planned['customer-success'] || []).length, 'the Customer success lane has no planned topics left');
    ok(await page.locator('a.itemrow[href="#run-rtn-5"]').count() === 1, 'Customer success lists the retention sim');
    await go(page, '#lane-marketing', '.secrow');
    ok((await page.locator('.secrow[id]').evaluateAll(r => r.map(x => x.id))).join() === 'marketing-strategy,marketing-global,marketing-insights,marketing-buyers,marketing-offering,marketing-pricing,marketing-delivery,marketing-communication,marketing-mock,marketing-chief-marketing-officer', 'Marketing sections and ids (Phase 3b)');
    ok(await page.locator('.planrow').count() === 0 && !(BANK.planned.marketing || []).length, 'the Marketing lane has no planned topics left');
    ok(await page.locator('a.itemrow[href="#mock-marketing"]').count() === 1, 'Marketing lists the timed mock');
    ok(/70% overall to pass/.test(await page.locator('main').textContent()) && /80%/.test(await page.locator('main').textContent()), 'the lane states both AMA pass marks');
    await go(page, '#lane-sales', '.secrow');
    await go(page, '#lane-chief-revenue-officer', '.secrow');
    ok((await page.locator('.secrow[id]').evaluateAll(r => r.map(x => x.id))).join() === 'chief-revenue-officer-cadence,chief-revenue-officer-forecast-call,chief-revenue-officer-plan,chief-revenue-officer-gtm,chief-revenue-officer-alignment,chief-revenue-officer-unit-economics,chief-revenue-officer-org,chief-revenue-officer-cases,chief-revenue-officer-role-plays', 'Chief Revenue Officer sections and ids');
    ok(await page.locator('a.itemrow[href="#run-rtn-1"]').count() === 1, 'the forecast call is listed in the Chief Revenue Officer lane');
    // Phase 4b: Craft packets and role-plays
    ok(BANK.craft.map(p => p.id).join() === 'RT-1,RT-2,RT-3' && BANK.roleplays.map(r => r.id).join() === 'RTL-1,RTL-2,RTL-3,RTL-4' && BANK.runs.length === 0, 'Phase 4b: packets RT-1..3 and role-plays RTL-1..4');
    ok(await page.locator('.planrow').count() === 0, 'the Chief Revenue Officer lane has no planned topics left');
    const rows = sec => page.locator('#chief-revenue-officer-' + sec + ' .itemrow').evaluateAll(a => a.map(x => x.getAttribute('href')).join());
    ok(await rows('cases') === '#packet-rt-1,#packet-rt-2,#packet-rt-3', 'the lane lists RT-1..3 ' + await rows('cases'));
    ok(await rows('role-plays') === '#rp-rtl-1,#rp-rtl-2,#rp-rtl-3,#rp-rtl-4', 'the lane lists RTL-1..4 ' + await rows('role-plays'));
    ok(/Draft/.test(await page.locator('#chief-revenue-officer-cases').textContent()) && /VP/.test(await page.locator('#chief-revenue-officer-cases').textContent()), 'packet rows show Draft and level chips');
    for (const p of BANK.craft) { await go(page, '#packet-' + p.id.toLowerCase()); await page.waitForTimeout(250); ok((await page.locator('main').textContent()).indexOf(p.title) !== -1, 'packet route opens ' + p.id); }
    for (const r of BANK.roleplays) { await go(page, '#rp-' + r.id.toLowerCase()); await page.waitForTimeout(250); ok((await page.locator('main').textContent()).indexOf(r.title) !== -1, 'role-play route opens ' + r.id); }
    await go(page, '#lane-chief-revenue-officer', '.secrow');
    // deck shapes
    for (const [id, n] of [['fc1', [6, 15, 12]], ['rc1', [5, 12, 10]], ['qf1', [6, 15, 12]], ['sm1', [5, 12, 10]], ['ss1', [5, 12, 10]], ['tq1', [6, 15, 12]], ['ic1', [5, 12, 10]], ['dv1', [5, 12, 10]], ['ld1', [4, 10, 8]], ['lf1', [5, 12, 10]], ['lr1', [4, 10, 8]], ['dm1', [5, 12, 10]], ['mt1', [4, 10, 8]], ['ts1', [5, 12, 10]], ['ap1', [4, 10, 8]], ['dd1', [5, 12, 10]], ['ob1', [5, 12, 10]], ['hs1', [5, 12, 10]], ['rn1', [5, 12, 10]], ['ch1', [5, 12, 10]], ['qb1', [4, 10, 8]], ['cv1', [5, 12, 10]], ['cc1', [4, 10, 8]], ['ms1', [5, 15, 10]], ['ge1', [5, 20, 12]], ['mi1', [6, 23, 12]], ['bm1', [6, 26, 12]], ['of1', [7, 32, 14]], ['pr1', [4, 13, 9]], ['dl1', [4, 16, 10]], ['cn1', [5, 21, 13]], ['xm1', [4, 10, 8]], ['ar1', [5, 12, 10]], ['gm1', [5, 12, 10]], ['al1', [4, 10, 8]], ['ue1', [5, 10, 10]], ['og1', [4, 10, 8]]]) { const d = BANK.decks.find(x => x.id === id); ok(d.lessons.length === n[0] && d.questions.length === n[1] && d.cards.length === n[2], 'deck ' + id + ' has the approved shape ' + n.join('/')); }
    // level filter: C-level only hides Director-only items and the sim (Director, VP)
    await go(page, '#deck-fc1', '.itemrow');
    await act(page, 'level', 'director'); await act(page, 'level', 'vp');
    const shown = await page.locator('a.itemrow').evaluateAll(a => a.map(x => x.getAttribute('href')));
    const want = FC1.lessons.filter(l => l.levels.indexOf('c-level') !== -1).map(l => '#lesson-' + l.id);
    ok(JSON.stringify(shown) === JSON.stringify(want), 'C-level only shows only C-level lessons: ' + shown.join(' '));
    ok(/more hidden by the level filter/.test(await page.locator('main').textContent()), 'hidden lessons are counted');
    await go(page, '#lane-sales', '.secrow');
    ok(await page.locator('a.itemrow[href="#run-rtn-1"]').count() === 0, 'C-level only hides the forecast call (Director, VP)');
    ok(await page.locator('a.itemrow[href="#run-rtn-2"]').count() === 0 && await page.locator('a.itemrow[href="#run-rtn-3"]').count() === 0, 'C-level only hides the capacity and comp plans (Director, VP)');
    ok(await page.locator('a.itemrow[href="#deck-ld1"]').count() === 1, 'C-level only still shows the Chief Sales Officer deck');
    await act(page, 'level', 'director'); await act(page, 'level', 'vp');
    ok(await page.locator('a.itemrow[href="#run-rtn-1"]').count() === 1, 'all levels show the forecast call again');
    // every keyed answer is marked Right, every lesson lists its sources and its outside links point at checked addresses
    let right = 0, total = 0;
    for (const d of BANK.decks) for (const l of d.lessons) {
      await go(page, '#lesson-' + l.id, '.prose');
      const txt = await page.locator('main').textContent();
      ok(!BARE(txt), 'no bare colliding acronym on lesson ' + l.id);
      ok(await page.locator('.src li').count() >= l.sources.length + l.links.length, 'lesson ' + l.id + ' lists its sources and links');
      const hrefs = await page.locator('.prose a[target="_blank"]').evaluateAll(a => a.map(x => x.href));
      for (const [label, url] of l.links) ok(hrefs.indexOf(url) !== -1 && Object.values(OUT).some(o => o[1] === url), 'lesson ' + l.id + ' links ' + label);
      for (const q of d.questions.filter(q => q.lesson === l.id)) {
        total++;
        await page.locator('[data-act="pick"][data-id="' + q.id + '"][data-j="' + q.answer + '"]').click();
        if (/Right/.test(await page.locator('#q-' + q.id.toLowerCase() + ' .verdict').textContent())) right++;
      }
    }
    const nq = BANK.decks.reduce((a, d) => a + d.questions.length, 0);
    ok(total === nq && right === nq && nq === 503, 'every keyed answer is marked Right (' + right + ' of ' + total + ', expected 503)');
    // a wrong pick shows its whyNot
    await go(page, '#lesson-fc1-1', '.opt'); await page.reload(); await page.waitForSelector('.opt');
    const q1 = FC1.questions[0], wrong = (q1.answer + 1) % 4;
    await page.locator('[data-act="pick"][data-id="' + q1.id + '"][data-j="' + wrong + '"]').click();
    ok((await page.locator('#q-fc1-01').textContent()).indexOf(q1.whyNot[wrong]) !== -1, 'a wrong pick shows its why-not');
    // home screen text
    await go(page, '', '.lanebtn'); ok(!BARE(await page.locator('main').textContent()), 'no bare colliding acronym on the home screen');
    await ctx.close();
  }

  // ---- 3. the forecast call: full runs equal the engine, the lock rule, reload mid-run, abandon
  {
    const { ctx, page } = await newPage();
    const repsScore = await playRun(page, null, { reps: true, reloadAt: 2 });
    ok(repsScore === REF('reps').score.toFixed(1), 'reps\' calls through the page score ' + repsScore + ' (engine ' + REF('reps').score.toFixed(1) + ')');
    const ceo = await page.locator('#fc-ceo tbody tr').evaluateAll(r => r.map(x => x.children[1].textContent));
    ok(JSON.stringify(ceo) === JSON.stringify(REF('reps').ceo.map(v => '$' + v.toLocaleString('en-US'))), 'debrief CEO numbers equal the engine');
    ok(await page.locator('#fc-compare tbody tr').count() === 6, 'debrief compares you with the five reference plans');
    ok(await page.locator('#fc-deals tbody tr').count() === FD.deals.length, 'debrief lists every deal');
    const debriefTxt = await page.locator('main').textContent();
    ok(!BARE(debriefTxt), 'no bare colliding acronym in the debrief');
    ok(BANK.forecast.lesson.every(p => debriefTxt.indexOf(p) !== -1), 'debrief shows every lesson paragraph');
    const hind = await playRun(page, d => d.outcome === 'won' ? 'C' : 'D');
    ok(hind === REF('hindsight').score.toFixed(1), 'hindsight plan through the page scores ' + hind);
    ok((await page.locator('#fc-score .v').nth(3).textContent()).trim() === hind, 'best so far is the higher run');
    const all = await playRun(page, () => 'C');
    ok(all === REF('commitAll').score.toFixed(1), 'commit everything through the page scores ' + all);
    // lock refuses an incomplete call; abandon goes through the in-page dialog
    await go(page, '#lane-sales', '.secrow'); await go(page, '#run-rtn-1', '[data-act="fc-start"]'); await act(page, 'fc-start'); await page.waitForSelector('.deal');
    await page.locator('[data-act="fc-pick"][data-id="D1"][data-c="C"]').click();
    await act(page, 'fc-lock');
    ok(/Call 1 of/.test(await page.locator('.playtop .meta').textContent()) && /Put every open deal/.test(await page.locator('.toast').last().textContent()), 'an incomplete call cannot be locked');
    ok(/still to call/.test(await page.locator('#fc-left').textContent()), 'the count of deals still to call shows');
    await act(page, 'fc-quit'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="ok"]').click();
    await page.waitForSelector('[data-act="fc-start"]');
    ok(await page.locator('[data-act="fc-debrief"]').count() === 1, 'abandon returns to the briefing and keeps the last debrief');
    // won and lost deals leave the board between calls, and the page says so
    await act(page, 'fc-start'); await page.waitForSelector('.deal');
    for (let t = 0; t < 2; t++) { await act(page, 'fc-reps'); await act(page, 'fc-lock'); await page.waitForSelector('.deal'); }
    ok(await page.locator('.deal').count() === FE.open(FD, 2).length && /Fernhill Labs won/.test(await page.locator('#fc-moved').textContent()) && /Kestrel Media lost/.test(await page.locator('#fc-moved').textContent()), 'week 6: deals that closed after week 4 left the board and are named');
    await ctx.close();
  }

  // ---- 3b. the capacity plan and the comp plan: runs through the page equal the engines
  {
    const { ctx, page } = await newPage();
    const setHires = async h => { await go(page, '#lane-sales', '.secrow'); await go(page, '#run-rtn-2', '[data-act="cp-step"]');
      for (let q = 0; q < 4; q++) { let n = +(await page.locator('#cp-h' + q).textContent());
        while (n < h[q]) { await page.locator('[data-act="cp-step"][data-q="' + q + '"][data-d="1"]').click(); n++; }
        while (n > h[q]) { await page.locator('[data-act="cp-step"][data-q="' + q + '"][data-d="-1"]').click(); n--; } } };
    for (const ref of CPB.ref) {
      await setHires(ref.hires);
      const cost = CE.play(CPB.data, ref.hires).cost;
      ok((await page.locator('#cp-live .v').nth(1).textContent()).trim() === '$' + cost.toLocaleString('en-US'), 'capacity: live cost for ' + ref.k + ' equals the engine');
      await act(page, 'cp-submit'); await page.waitForSelector('#cp-score');
      ok((await page.locator('#cp-score .v').first().textContent()).trim() === ref.score.toFixed(1), 'capacity: ' + ref.k + ' plan scores ' + ref.score.toFixed(1) + ' through the page');
      const caps = await page.locator('#cp-quarters tbody tr').evaluateAll(r => r.map(x => x.children[3].textContent));
      ok(JSON.stringify(caps) === JSON.stringify(CE.play(CPB.data, ref.hires).cap.map(v => '$' + v.toLocaleString('en-US'))), 'capacity: quarter table for ' + ref.k + ' equals the engine');
    }
    ok(await page.locator('#cp-compare tbody tr').count() === 5, 'capacity: debrief compares you with four reference plans');
    const cpTxt = await page.locator('main').textContent();
    ok(CPB.lesson.every(p => cpTxt.indexOf(p) !== -1) && !BARE(cpTxt), 'capacity: debrief shows every lesson paragraph, no bare acronym');
    // the draft survives a reload; the + button stops at the maximum
    await go(page, '#lane-sales', '.secrow'); await go(page, '#run-rtn-2', '[data-act="cp-step"]'); await page.locator('[data-act="cp-step"][data-q="2"][data-d="1"]').click(); await page.reload(); await page.waitForSelector('#cp-h2');
    ok((await page.locator('#cp-h2').textContent()).trim() === '1', 'capacity: the draft plan survives a reload');
    for (let i = 0; i < 8; i++) { const b = page.locator('[data-act="cp-step"][data-q="3"][data-d="1"]'); if (await b.isDisabled()) break; await b.click(); }
    ok((await page.locator('#cp-h3').textContent()).trim() === String(CPB.data.maxHires), 'capacity: hires stop at the maximum');
    // comp plan: refused until every choice is made; reference plans score as the engine says; flags follow the plan
    await go(page, '#lane-sales', '.secrow'); await go(page, '#run-rtn-3', '[data-act="cm-pick"]');
    await page.evaluate(() => window.__rr.cm.put('game', { ts: Date.now(), rv: 1, plan: {} })); await page.reload(); await page.waitForSelector('[data-act="cm-pick"]');
    await act(page, 'cm-submit');
    ok(/Make every choice first/.test(await page.locator('.toast').last().textContent()) && await page.locator('#cm-score').count() === 0, 'comp: an incomplete plan cannot be run');
    for (const ref of CMB.ref) {
      await go(page, '#lane-sales', '.secrow'); await go(page, '#run-rtn-3', '[data-act="cm-pick"]');
      for (const k of ME.KEYS) await page.locator('[data-act="cm-pick"][data-k="' + k + '"][data-id="' + ref.plan[k] + '"]').click();
      await act(page, 'cm-submit'); await page.waitForSelector('#cm-score');
      ok((await page.locator('#cm-score .v').first().textContent()).trim() === ref.score.toFixed(1), 'comp: ' + ref.k + ' plan scores ' + ref.score.toFixed(1) + ' through the page');
      ok((await page.locator('#cm-score .v').nth(1).textContent()).trim() === (100 * ref.cos).toFixed(2) + '%', 'comp: ' + ref.k + ' cost of sales equals the engine');
      const r = ME.play(CMB.data, ref.plan);
      const pays = await page.locator('#cm-pay tbody tr').evaluateAll(t => t.map(x => x.children[4].textContent));
      ok(JSON.stringify(pays) === JSON.stringify(r.reps.map(x => '$' + Math.round(x.pay).toLocaleString('en-US'))), 'comp: ' + ref.k + ' pay by rep equals the engine');
      const flags = await page.locator('#cm-flags .flag').count();
      ok(flags === ME.flags(CMB.data, ref.plan, r).length, 'comp: ' + ref.k + ' shows ' + flags + ' flags, as the engine says');
      if (ref.k === 'capped') ok(/Kit and Lou would have hit it/.test(await page.locator('#cm-flags').textContent()), 'comp: the capped plan names the reps at the cap');
      if (ref.k === 'rich') ok(/pays Lou \$/.test(await page.locator('#cm-flags').textContent()), 'comp: the rich plan names the windfall rep');
      if (ref.k === 'best') ok(/No flags for this plan/.test(await page.locator('#cm-flags').textContent()), 'comp: the best plan raises no flags');
    }
    ok(await page.locator('#cm-curve tbody tr').count() === 8 && await page.locator('#cm-compare tbody tr').count() === 5, 'comp: payout curve and comparison tables are complete');
    const cmTxt = await page.locator('main').textContent();
    ok(CMB.lesson.every(p => cmTxt.indexOf(p) !== -1) && !BARE(cmTxt), 'comp: debrief shows every lesson paragraph, no bare acronym');
    await ctx.close();
  }

  // ---- 3c. the attribution puzzle and the drills
  {
    const { ctx, page } = await newPage();
    const answer = async a => { await go(page, '#lane-revops', '.secrow'); await go(page, '#run-rtn-4', '[data-act="at-pred"]');
      for (const m of AE.MODELS) await page.locator('[data-act="at-pred"][data-m="' + m + '"][data-c="' + a.predict[m] + '"]').click();
      for (const q of ATB.data.questions) await page.locator('[data-act="at-pick"][data-q="' + q.id + '"][data-m="' + a.pick[q.id] + '"]').click();
      await act(page, 'at-submit'); await page.waitForSelector('#at-score'); return (await page.locator('#at-score .v').first().textContent()).trim(); };
    await go(page, '#lane-revops', '.secrow'); await go(page, '#run-rtn-4', '[data-act="at-pred"]');
    await page.evaluate(() => window.__rr.at.put('game', { ts: Date.now(), rv: 1, predict: {}, pick: {} })); await page.reload(); await page.waitForSelector('[data-act="at-pred"]');
    await act(page, 'at-submit');
    ok(/Give every answer first/.test(await page.locator('.toast').last().textContent()) && await page.locator('#at-score').count() === 0, 'attribution: incomplete answers cannot be submitted');
    ok((await page.locator('#at-example tbody tr').count()) === ATB.data.opps[0].touches.length && (await page.locator('#at-deals .dealpath').count()) === ATB.data.opps.length, 'attribution: the worked deal and all deals are shown');
    await page.locator('[data-act="at-pred"][data-m="first"][data-c="paid"]').click(); await page.reload(); await page.waitForSelector('[data-act="at-pred"]');
    ok(await page.locator('[data-act="at-pred"][data-m="first"][data-c="paid"]').getAttribute('aria-pressed') === 'true', 'attribution: draft answers survive a reload');
    const sBest = await answer(AT_REFS.best.ans);
    ok(sBest === AT_REFS.best.score + ' / ' + AT_REFS.best.max && AT_REFS.best.score === 100, 'attribution: every answer right scores ' + sBest);
    const cells = await page.locator('#at-credit tbody tr').evaluateAll(r => r.map(x => Array.from(x.children).slice(1).map(c => c.textContent)));
    const want = ATB.data.channels.map(c => AE.MODELS.map(m => (100 * ATC.models[m].credit[c.id] / ATC.total).toFixed(1) + '%'));
    ok(JSON.stringify(cells) === JSON.stringify(want), 'attribution: the credit table equals the engine');
    const bolds = await page.locator('#at-credit tbody b').count();
    ok(bolds === 6, 'attribution: one top channel in bold per model');
    const atTxt = await page.locator('main').textContent();
    ok(ATB.lesson.every(p => atTxt.indexOf(p) !== -1) && !BARE(atTxt), 'attribution: debrief shows every lesson paragraph, no bare acronym');
    ok(ATB.data.questions.every(q => atTxt.indexOf(ATB.why[q.id]) !== -1), 'attribution: every pick shows its explanation');
    const sLast = await answer(AT_REFS.lastAll.ans);
    ok(sLast === AT_REFS.lastAll.score + ' / 100', 'attribution: last touch everywhere scores ' + sLast + ' through the page');
    ok((await page.locator('#at-score .v').nth(3).textContent()).trim() === '100', 'attribution: best so far keeps the higher score');
    // drills: list, refuse an empty answer, show the model answer, self-score, persist
    await go(page, '#drills-revops', '#drill-list');
    ok(await page.locator('#drill-list a.itemrow').count() === BANK.drills.length && BANK.drills.length === 8, 'drills: all eight listed');
    for (const d of BANK.drills) { await go(page, '#drill-' + d.id.toLowerCase(), '#drill-text');
      const cols = await page.locator('#drill-table thead th').count(), rows = await page.locator('#drill-table tbody tr').count();
      ok(cols === d.table.cols.length && rows === d.table.rows.length && !BARE(await page.locator('main').textContent()), 'drill ' + d.id + ': table shape, no bare acronym'); }
    await go(page, '#drill-rtd-3', '#drill-text'); await act(page, 'drill-show');
    ok(/Write your answer first/.test(await page.locator('.toast').last().textContent()) && await page.locator('#drill-model').count() === 0, 'drills: the model answer stays hidden until an answer is written');
    await page.fill('#drill-text', 'Quarter-end deals carry the discount.'); await act(page, 'drill-show'); await page.waitForSelector('#drill-model');
    const d3 = BANK.drills[2], modelTxt = await page.locator('#drill-model').textContent();
    ok(d3.model.every(p => modelTxt.indexOf(p) !== -1), 'drills: the model answer shows every paragraph');
    for (const [i, v] of [[0, 2], [1, 1], [2, 2], [3, 0]]) await page.locator('[data-act="drill-mark"][data-i="' + i + '"][data-v="' + v + '"]').click();
    ok(/Your score: 5 of 8/.test(await page.locator('#drill-score').textContent()), 'drills: the self-score adds up');
    await page.reload(); await page.waitForSelector('#drill-score');
    ok(/Your score: 5 of 8/.test(await page.locator('#drill-score').textContent()) && (await page.inputValue('#drill-text')) === 'Quarter-end deals carry the discount.', 'drills: answer and score survive a reload');
    await go(page, '#drills-revops', '#drill-list');
    ok(/Scored 5 of 8/.test(await page.locator('#drill-list').textContent()), 'drills: the list shows the score');
    await act(page, 'level', 'director'); await act(page, 'level', 'vp');
    ok(await page.locator('#drill-list a.itemrow').count() === 0 && /8 more hidden/.test(await page.locator('main').textContent()), 'drills: C-level only hides the Director and VP drills');
    await act(page, 'level', 'director'); await act(page, 'level', 'vp');
    await ctx.close();
  }

  // ---- 3d. the retention sim
  {
    const { ctx, page } = await newPage();
    const run = async plan => { await go(page, '', '.lanebtn'); await go(page, '#run-rtn-5', '[data-act="rt-step"]');
      await page.evaluate(p => window.__rr.rt.put('game', { ts: Date.now(), rv: 1, plan: p }), plan); await page.reload(); await page.waitForSelector('[data-act="rt-submit"]');
      await act(page, 'rt-submit'); await page.waitForSelector('#rt-score'); return (await page.locator('#rt-score .v').first().textContent()).trim(); };
    for (const k of ['best', 'none', 'everyone', 'full', 'entOnly']) { const s = await run(RE_REFS[k].plan); const want = RE.score(RE.play(RED, RE_REFS[k].plan), REB.v0, REB.vb).toFixed(1);
      ok(s === want && want === REB.ref.find(x => x.k === k).score.toFixed(1), 'retention: the ' + k + ' plan scores ' + s + ' through the page (engine ' + want + ')'); }
    await run(RE_REFS.full.plan);
    const qs = await page.locator('#rt-quarters tbody tr').evaluateAll(r => r.map(x => Array.from(x.children).slice(1).map(c => +c.textContent.replace(/[$,]/g, ''))));
    const P = RE.play(RED, RE_REFS.full.plan), B = RE.play(RED, RE_REFS.best.plan);
    ok(qs.length === RED.quarters && qs.every((q, i) => q[0] === Math.round(P.quarters[i].arr) && q[1] === Math.round(B.quarters[i].arr)), 'retention: the quarter table equals the engine for both plans');
    ok((await page.locator('#rt-compare tbody tr').count()) === REB.ref.length + 1, 'retention: the comparison lists every reference plan and yours');
    const rtTxt = await page.locator('main').textContent();
    ok(REB.lesson.every(p => rtTxt.indexOf(p) !== -1) && !BARE(rtTxt), 'retention: debrief shows every lesson paragraph, no bare acronym');
    ok((await page.locator('#rt-score .v').nth(3).textContent()).trim() === '100.0', 'retention: best so far keeps the higher score');
    await go(page, '', '.lanebtn'); await go(page, '#run-rtn-5', '[data-act="rt-step"]');
    await page.evaluate(p => window.__rr.rt.put('game', { ts: Date.now(), rv: 1, plan: p }), RE.NONE(RED)); await page.reload(); await page.waitForSelector('[data-act="rt-step"]');
    const ent = RED.segments[0];
    for (let i = 0; i < ent.maxCsm + 2; i++) { const b = page.locator('[data-act="rt-step"][data-s="' + ent.id + '"][data-d="1"]'); if (await b.isEnabled()) await b.click(); }
    ok((await page.locator('#rt-' + ent.id).textContent()).trim() === String(ent.maxCsm) && !(await page.locator('[data-act="rt-step"][data-s="' + ent.id + '"][data-d="1"]').isEnabled()), 'retention: the stepper stops at the maximum');
    ok(await page.locator('[data-act="rt-step"][data-s="mid"][data-d="-1"]').isDisabled(), 'retention: the stepper cannot go below zero');
    await page.locator('[data-act="rt-prog"][data-id="1"]').click(); await page.reload(); await page.waitForSelector('[data-act="rt-step"]');
    ok((await page.locator('#rt-' + ent.id).textContent()).trim() === String(ent.maxCsm) && await page.locator('[data-act="rt-prog"][data-id="1"]').getAttribute('aria-pressed') === 'true', 'retention: the draft plan survives a reload');
    await ctx.close();
  }

  // ---- 3e. the timed mock
  {
    const { ctx, page } = await newPage();
    ok(MOCK.total === 150 && MOCK.minutes === 180 && MOCK.pass === 0.7, 'mock: 150 questions, 3 hours, 70% line');
    const W = { ms1: 10, ge1: 11, mi1: 15, bm1: 17, of1: 21, pr1: 7, dl1: 8, cn1: 11 };
    ok(JSON.stringify(MOCK.order) === JSON.stringify(Object.keys(W)) && MOCK.order.every(id => MOCK.weight[id] === W[id] && MOCK.draw[id] === BANK.decks.find(d => d.id === id).questions.filter(q => q.mock).length), 'mock: AMA weights, one draw per mock-eligible deck question');
    ok(BANK.decks.reduce((a, d) => a + d.questions.filter(q => !q.mock).length, 0) === 16, 'mock: the 16 added practice questions stay out of the draw');
    await go(page, '#mock-marketing', '[data-act="mock-start"]');
    ok((await page.locator('#mock-draw tbody tr').count()) === 8 && /80%/.test(await page.locator('#mock-scoring').textContent()), 'mock: the start screen lists the eight domains and notes the 80% statement');
    ok(await page.locator('[data-act="mock-pool"][data-id="held"]').getAttribute('aria-pressed') === 'true' && /Held-out/.test(await page.locator('#mock-pool-note').textContent()), 'mock: held-out questions are the default');
    await act(page, 'mock-pool', 'decks'); ok(/Deck questions/.test(await page.locator('#mock-pool-note').textContent()), 'mock: the deck-questions choice shows its note');
    await act(page, 'mock-start'); await page.waitForSelector('#mq');
    const ids = await page.evaluate(() => window.__rr.mock.get('run').ids);
    const QS = {}; BANK.decks.forEach(d => d.questions.forEach(q => { QS[q.id] = Object.assign({ deck: d.id }, q); }));
    ok(ids.length === 150 && new Set(ids).size === 150 && ids.every(x => QS[x] && QS[x].mock) && MOCK.order.every(id => ids.filter(x => QS[x].deck === id).length === MOCK.draw[id]), 'mock: a deck-questions run draws all 150 deck questions, by domain');
    // answer the first 120 right, the rest wrong, through the store; check the first pick and flag through the page
    const first = QS[ids[0]];
    await page.locator('[data-act="mock-pick"][data-j="' + first.answer + '"]').click(); await act(page, 'mock-flag');
    await page.reload(); await page.waitForSelector('#mq');
    const r1 = await page.evaluate(() => window.__rr.mock.get('run'));
    ok(r1.picks[ids[0]] === first.answer && r1.flags[ids[0]] === 1, 'mock: a pick and a flag survive a reload');
    const picks = {}; ids.forEach((id, k) => { picks[id] = k < 120 ? QS[id].answer : (QS[id].answer + 1) % 4; });
    await page.evaluate(p => { const r = window.__rr.mock.get('run'); r.picks = p; r.ts = Date.now(); window.__rr.mock.put('run', r); }, picks);
    await page.reload(); await page.waitForSelector('#mq'); await act(page, 'mock-review'); await page.waitForSelector('.mgrid');
    ok((await page.locator('.mgrid button.ans').count()) === 150 && (await page.locator('.mgrid button.flg').count()) === 1, 'mock: the review grid shows 150 answered and one flagged');
    await act(page, 'mock-submit'); await page.waitForSelector('#mock-score');
    ok((await page.locator('#mock-score .v').first().textContent()).trim() === '120/150' && (await page.locator('#mock-score .v').nth(1).textContent()).trim() === '80%' && /Above/.test(await page.locator('#mock-score').textContent()), 'mock: 120 of 150 scores 80%, above the 70% line');
    const by = {}; MOCK.order.forEach(id => { by[id] = [0, 0]; }); ids.forEach((id, k) => { by[QS[id].deck][1]++; if (k < 120) by[QS[id].deck][0]++; });
    const rows = await page.locator('#mock-by tbody tr').evaluateAll(r => r.map(x => x.children[1].textContent));
    ok(JSON.stringify(rows) === JSON.stringify(MOCK.order.map(id => by[id][0] + '/' + by[id][1])), 'mock: the domain table equals the picks');
    ok((await page.locator('#mock-misses details').count()) === 30, 'mock: 30 misses listed');
    // a held-out run: all 150 pool questions, none of them in any deck
    const POOL = {}; Object.values(MOCK.pool).forEach(l => l.forEach(q => { POOL[q.id] = q; }));
    ok(Object.keys(POOL).length === 150 && MOCK.order.every(id => MOCK.pool[id].length === MOCK.draw[id]) && Object.keys(POOL).every(id => !QS[id] && /^RTM-[A-Z0-9]+-\d{2}$/.test(id)), 'mock: the held-out pool holds 150 questions by domain, none in the decks');
    ok(Object.values(POOL).every(q => !BANK.decks.some(d => d.questions.some(x => x.stem === q.stem))), 'mock: no held-out stem repeats a deck stem');
    await go(page, '', '.lanebtn'); await go(page, '#mock-marketing', '[data-act="mock-start"]'); await act(page, 'mock-start'); await page.waitForSelector('#mq');
    const hid = await page.evaluate(() => window.__rr.mock.get('run').ids);
    ok(hid.length === 150 && new Set(hid).size === 150 && hid.every(x => POOL[x]), 'mock: a held-out run uses every pool question once');
    const hq = POOL[hid[0]]; ok((await page.locator('#mq .stem').textContent()) === hq.stem, 'mock: the held-out question shows on screen');
    const hp = {}; hid.forEach((id, k) => { hp[id] = k < 105 ? POOL[id].answer : (POOL[id].answer + 1) % 4; });
    await page.evaluate(p => { const r = window.__rr.mock.get('run'); r.picks = p; r.ts = Date.now(); window.__rr.mock.put('run', r); }, hp);
    await page.reload(); await page.waitForSelector('#mq'); await act(page, 'mock-review'); await act(page, 'mock-submit'); await page.waitForSelector('#mock-score');
    ok((await page.locator('#mock-score .v').first().textContent()).trim() === '105/150' && /Above/.test(await page.locator('#mock-score').textContent()) && /held-out questions/.test(await page.locator('main').textContent()), 'mock: 105 of 150 held-out is 70%, on the line, marked held-out');
    const hrows = await page.locator('#mock-by tbody tr').evaluateAll(r => r.map(x => x.children[1].textContent));
    const hby = {}; MOCK.order.forEach(id => { hby[id] = [0, 0]; }); hid.forEach((id, k) => { hby[POOL[id].deck][1]++; if (k < 105) hby[POOL[id].deck][0]++; });
    ok(JSON.stringify(hrows) === JSON.stringify(MOCK.order.map(id => hby[id][0] + '/' + hby[id][1])), 'mock: the held-out domain table equals the picks');
    await page.locator('#mock-misses details').first().evaluate(d => { d.open = true; });
    ok(/Review the lesson/.test(await page.locator('#mock-misses details').first().textContent()), 'mock: a held-out miss links its lesson');
    // a run with no answers: submit asks first, abandon discards
    await act(page, 'mock-start'); await page.waitForSelector('#mq'); await act(page, 'mock-review'); await act(page, 'mock-submit');
    await page.waitForSelector('.cfm'); ok(/150 questions are unanswered/.test(await page.locator('.cfm').textContent()), 'mock: submitting with blanks asks in the page dialog');
    await page.locator('[data-cfm="cancel"]').click(); await act(page, 'mock-quit'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="ok"]').click();
    await page.waitForSelector('[data-act="mock-start"]');
    ok(!(await page.evaluate(() => { const r = window.__rr.mock.get('run'); return r && !r.done; })) && (await page.evaluate(() => window.__rr.mock.get('last').right)) === 105, 'mock: abandon discards the run and keeps the last result');
    // the clock: a run started 3 hours ago submits itself
    await page.evaluate(() => { window.__rr.mock.put('run', { ts: Date.now(), pool: 'decks', ids: window.__rr.drawMock('held'), picks: {}, flags: {}, start: Date.now() - 3 * 3600000 - 1000, allowPause: false, pausedMs: 0, pausedAt: 0, i: 0 }); });
    await go(page, '', '.lanebtn'); await go(page, '#mock-marketing', '#mock-score');
    ok(/Time ran out/.test(await page.locator('main').textContent()) && (await page.locator('#mock-score .v').first().textContent()).trim() === '0/150', 'mock: a run past three hours submits itself');
    await ctx.close();
  }

  // ---- 4. idle-write check (study-kit's method): a database that returns keys sorted; no writes once idle
  {
    const STORE = {};
    const { ctx, page } = await newPage({ __bindings: { __dbGet: () => JSON.stringify(STORE), __dbPut: (src, p, d) => { STORE[p] = d; } } }, () => {
      const sortKeys = v => Array.isArray(v) ? v.map(sortKeys) : v && typeof v === 'object' ? Object.keys(v).sort().reduce((o, k) => { o[k] = sortKeys(v[k]); return o; }, {}) : v;
      const docs = {}, ready = window.__dbGet().then(j => Object.assign(docs, JSON.parse(j))), sets = {}; window.__docs = docs; window.__sets = sets;
      const mkRef = p => { const ls = []; const snap = () => ({ exists: !!docs[p], data: () => docs[p] ? JSON.parse(JSON.stringify(docs[p])) : undefined });
        return { set: async d => { sets[p] = (sets[p] || 0) + 1; docs[p] = sortKeys(JSON.parse(JSON.stringify(d))); window.__dbPut(p, docs[p]); setTimeout(() => ls.forEach(f => f(snap())), 5); }, onSnapshot: next => { ls.push(next); ready.then(() => setTimeout(() => next(snap()), 30)); return () => {}; } }; };
      const refs = {}, db = { doc: p => refs[p] || (refs[p] = mkRef(p)) };
      window.claude = { use: async n => n === 'db' ? db : n === 'user' ? { id: async () => 'u_loop' } : null };
    });
    await go(page, '', '.lanebtn'); await page.waitForTimeout(800);
    ok(/Saved to your account/.test(await page.locator('#prefs-saved').textContent()), 'save line shows the account once db attaches');
    await act(page, 'lane', 'sales'); await page.waitForSelector('.secrow');
    await act(page, 'level', 'director');
    await go(page, '#lesson-fc1-1', '.opt'); await page.locator('[data-act="pick"][data-id="FC1-01"][data-j="1"]').click();
    await go(page, '#cards-fc1', '.flash'); await act(page, 'card-flip'); await act(page, 'card-mark', 'got');
    await go(page, '#run-rtn-2', '[data-act="cp-step"]'); await page.locator('[data-act="cp-step"][data-q="0"][data-d="1"]').click();
    await go(page, '#run-rtn-3', '[data-act="cm-pick"]'); await page.locator('[data-act="cm-pick"][data-k="mix"][data-id="50"]').click();
    await go(page, '#run-rtn-4', '[data-act="at-pred"]'); await page.locator('[data-act="at-pred"][data-m="first"][data-c="paid"]').click();
    await go(page, '#run-rtn-5', '[data-act="rt-step"]'); await page.locator('[data-act="rt-step"][data-s="ent"][data-d="1"]').click();
    await go(page, '#mock-marketing', '[data-act="mock-start"]'); await act(page, 'mock-start'); await page.waitForSelector('#mq');
    await go(page, '#drill-rtd-2', '#drill-text'); await page.fill('#drill-text', 'One source drove the growth.'); await act(page, 'drill-save');
    await go(page, '#run-rtn-1', '[data-act="fc-start"]'); await act(page, 'fc-start'); await page.waitForSelector('.deal'); await act(page, 'fc-reps'); await act(page, 'fc-lock'); await page.waitForSelector('.deal');
    await page.waitForTimeout(5000);
    const n = await page.evaluate(() => Object.assign({}, window.__sets));
    await page.waitForTimeout(3000);
    const n2 = await page.evaluate(() => Object.assign({}, window.__sets));
    for (const doc of ['prefs', 'decks', 'fc', 'cp', 'cm', 'at', 'dr', 'rt', 'mock']) ok((n['data/users/u_loop/' + doc] || 0) >= 1, 'idle-write: ' + doc + ' document written (' + JSON.stringify(n) + ')');
    ok(JSON.stringify(n2) === JSON.stringify(n), 'idle-write: no further writes once idle (' + JSON.stringify(n) + ' then ' + JSON.stringify(n2) + ')');
    ok(!n['data/users/u_loop/craft'] && !n['data/users/u_loop/sims'], 'idle-write: empty Craft and Simulations documents are never written');
    const docs = await page.evaluate(() => window.__docs);
    ok(docs['data/users/u_loop/decks'].decks['FC1-01'].last === 1 && docs['data/users/u_loop/decks'].decks['FC1C-01'].mark === 'got', 'idle-write: deck progress saved');
    ok(docs['data/users/u_loop/fc'].fc.game.calls.length === 1, 'idle-write: the run in progress is saved after call 1');
    ok(docs['data/users/u_loop/cp'].cp.game.hires.join() === '1,0,0,0' && docs['data/users/u_loop/cm'].cm.game.plan.mix === '50', 'idle-write: the capacity and comp drafts are saved');
    ok(docs['data/users/u_loop/at'].at.game.predict.first === 'paid' && docs['data/users/u_loop/dr'].dr['RTD-2'].text === 'One source drove the growth.', 'idle-write: the attribution draft and a drill answer are saved');
    ok(docs['data/users/u_loop/rt'].rt.game.plan.ent === 1, 'idle-write: the retention draft is saved');
    ok(docs['data/users/u_loop/mock'].mock.run.ids.length === 150, 'idle-write: the mock run in progress is saved');
    // a second device: the stored copy loads, and loading it writes nothing
    await page.evaluate(() => localStorage.clear()); await page.goto(URL + '#run-rtn-1'); await page.reload(); await page.waitForSelector('.deal'); await page.waitForTimeout(3000);
    ok(/Call 2 of/.test(await page.locator('.playtop .meta').textContent()), 'second device: the run in progress comes from the account');
    const n3 = await page.evaluate(() => Object.assign({}, window.__sets));
    ok(JSON.stringify(n3) === '{}', 'second device: loading writes nothing (' + JSON.stringify(n3) + ')');
    await go(page, '#deck-fc1', '.itemrow'); await page.waitForTimeout(1500);
    ok(await page.locator('.tog[data-act="level"][data-id="director"]').getAttribute('aria-pressed') === 'false', 'second device: level filter comes from the account');
    await go(page, '#run-rtn-2', '#cp-h0'); await page.waitForTimeout(1500);
    ok((await page.locator('#cp-h0').textContent()).trim() === '1', 'second device: the capacity draft comes from the account');
    ok(JSON.stringify(await page.evaluate(() => Object.assign({}, window.__sets))) === '{}', 'second device: browsing writes nothing');
    await ctx.close();
  }

  await browser.close();
  ok(!errs.length, 'page errors: ' + errs.join(' | '));
  console.log(pass + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
