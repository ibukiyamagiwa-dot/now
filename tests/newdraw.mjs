// ?new（資料集の骨組みで描く門番）のテスト。門番と戦わせ、エラーが出ないこと・骨組みの絵が使われていること・1枚を描く時間を確かめる。
// 使い方: node tests/newdraw.mjs [フォルダ=.] [スクショの保存先フォルダ]
//   保存先を渡すと、?new なし（今の公開版）とありで、同じ場面を撮って並べる（old_*.png と new_*.png）。
// ゲームの時間は止めて（VSPD=0）、tick() を自分で進めるので、毎回同じフレームが撮れる。
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require(path.join(execSync('npm root -g').toString().trim(), 'playwright')); }
// 1枚を描く時間の上限（ms）。CI（$CI があるとき）は4、手元は8。NEWDRAW_MS を渡せばそれを使う。決め方は check.sh の SOAK_FR と同じ形。
// 手元はほかのアプリの負荷でゆれるので、300枚の測定を3回くり返して真ん中の値を上限と比べる（T133）
const MSMAX = +(process.env.NEWDRAW_MS || (process.env.CI ? 4 : 8));
// ?new なしでも骨組みで描く敵の数（撃破の出なおし T126 で数える）。影・居合・からくり・小鬼・イノシシ・門の系統の13体、赤の系統の2体（T114）、竜と三つ首（T118）
const KO_OLD = 27;/* T150：毒キノコも ?new なしで骨組みの撃破（21体）。T155：鉄の守り手も（22体）。T159：夜のコウモリも（23体）。T163：スライムの群れ・金色のスライムも（25体）。T167：足音のゆうれい・鉄ぐつの大ゆうれいも（27体） */
const median = a => [...a].sort((x, y) => x - y)[a.length >> 1];
const dir = path.resolve(process.argv[2] || '.'), out = process.argv[3];
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!f.startsWith(dir) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise(ok => srv.listen(0, ok));
const exe = process.env.CI ? null : ['/usr/bin/google-chrome', '/usr/bin/chromium'].find(fs.existsSync);
const browser = await pw.chromium.launch(exe ? { executablePath: exe } : {});
// 場面：名前と、そこまで進める手順（ページの中で実行する）
const SCENES = ['idle', 'bored1', 'bored2', 'wind1', 'swing1', 'hit1', 'wind2', 'hit2', 'parry1', 'parry2', 'broken', 'recover', 'kneel'];
async function run(q) {
  const page = await browser.newPage({ viewport: { width: 960, height: 600 } }), errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push('console: ' + m.text()); });
  await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await page.addInitScript(() => { let s = 12345; window.__seed = v => { s = v }; Math.random = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); });
  await page.goto(`http://127.0.0.1:${srv.address().port}/${q}`); await page.waitForTimeout(800);
  await page.evaluate(() => {
    window.VSPD = 0;
    const T = window.__T = {};
    T.fresh = () => { closeMenu && closeMenu(); startPractice('samuraiB'); G.card = null; G.cards = []; G.state = 'cmd'; G.t = 0; G.en.hp = G.en.hpMax = 9999; for (let i = 0; i < 30; i++) tick() };
    T.step = n => { for (let i = 0; i < n; i++) tick() };
    T.until = (f, max = 600) => { for (let i = 0; i < max && !f(); i++) tick(); };
    T.s = i => G.strikes.filter(s => !s.fake)[i];
    T.parryAll = (stopAt) => { for (let i = 0; i < 400; i++) { const s = G.state === 'enemy' && G.strikes.find(s => !s.done && G.et === s.impact - 2); if (s) press(); tick(); if (stopAt && stopAt()) break } };
    T.scene = name => {
      window.__seed(12345); T.fresh();
      if (name === 'idle') T.step(20);
      if (name === 'bored1') { T.until(() => G.bored); T.step(35) }
      if (name === 'bored2') { T.until(() => G.bored); T.step(100) }
      if (name === 'wind1') { startEnemy(); T.until(() => G.et >= T.s(0).cue + 2) }
      if (name === 'swing1') { startEnemy(); T.until(() => G.et >= T.s(0).impact - 2) }
      if (name === 'hit1') { startEnemy(); T.until(() => G.et >= T.s(0).impact + 1) }
      if (name === 'wind2') { startEnemy(); T.until(() => G.et >= T.s(1).cue + 2) }
      if (name === 'hit2') { startEnemy(); T.until(() => G.et >= T.s(1).impact + 1) }
      if (name === 'parry1') { startEnemy(); let a = -1; T.parryAll(() => { if (a < 0 && T.s(0).res === 'parry') a = G.anim; return a >= 0 && G.anim - a >= 8 }) }
      if (name === 'parry2') { startEnemy(); let a = -1; T.parryAll(() => { if (a < 0 && T.s(1) && T.s(1).res === 'parry') a = G.anim; return a >= 0 && G.anim - a >= 14 }) }
      if (name === 'broken') { G.en.broken = 1; T.step(40) }
      if (name === 'recover') { G.en.broken = 1; T.step(40); G.en.broken = 0; T.step(3) }
      if (name === 'kneel') { ko(false); T.until(() => G.t >= 60) }
      draw();
      return { state: G.state, et: G.et, strikes: (G.strikes || []).map(s => [s.mv, s.start, s.cue, s.impact, s.res]) };
    };
  });
  const shots = {}, info = {};
  for (const name of SCENES) {
    /* 場面ごとに乱数の種を戻し、描いた直後のキャンバスの画素をそのまま書き出す（T129）。撮影の合間にゲームの毎フレームの描画が乱数を食うので、画面を撮ると同じ場面でも粒がずれる */
    const [inf, png] = await page.evaluate(([n, o]) => { const r = window.__T.scene(n); return [r, o ? document.getElementById('cv').toDataURL() : null] }, [name, !!out]); info[name] = inf;
    if (out) { const f = path.join(out, `${q ? 'new' : 'old'}_${name}.png`); fs.writeFileSync(f, Buffer.from(png.split(',')[1], 'base64')); shots[name] = f }
  }
  // ひまなとき（T039）：コマンドを選ばずに【ひまなときまでの秒】たつと一度だけ見せ、光らず（撃も合図も作らない）、終われば戻り、同じ番の中では二度は出ない
  const bored = await page.evaluate(() => { const T = window.__T; T.fresh(); const F = Math.round(P.boredS * 60); let at = -1, len = 0, starts = 0, strikes = 0, was = false;
    for (let i = 0; i < F + 900; i++) { tick(); if (G.bored && !was) { starts++; if (at < 0) { at = G.t; len = G.bored.len } } was = !!G.bored; strikes += (G.strikes || []).length + G.rings.length; if (G.state !== 'cmd') break }
    return { has: !!RIG.bored(G.en), at, F, len, starts, strikes, state: G.state, after: !!G.bored } });
  // 影の出現・ひまなとき・撃破（T009）：?new では、出現は資料集の長さで終わってあなたの番に、ひまなときは影ごとの長さ、撃破は砕かずに【撃破の長さ】で勝ちへ
  const shade = await page.evaluate(() => { const r = {};
    for (const key of ['shade', 'shadeM']) { closeMenu && closeMenu(); startPractice(key); G.card = null; G.cards = []; const o = r[key] = { enter: G.state === 'enter' ? G.enter.rig : 0 };
      let n = 0; while (G.state === 'enter' && n < 400) { tick(); n++ } o.enterTicks = n; o.afterEnter = G.state;
      const b = RIG.bored(G.en); o.bored = b ? b.len : 0;
      G.en.hp = 0; ko(false); n = 0; let shattered = false; while (G.state === 'ko' && n < 600) { tick(); n++; if (G.ko && G.ko.shattered) shattered = true }
      o.down = G.ko ? G.ko.down0 : null; o.koTicks = n; o.afterKo = G.state; o.shattered = shattered; o.len = G.en.mid ? P.koLenMid : P.koLenMob }
    return r });
  // 居合の組（T010〜）：?new で、居合・二の太刀・返しの構えと返し斬りをまぜて戦わせ、例外が出ず骨組みの絵で描かれる
  const iai = await page.evaluate(() => { const o = {};
    for (const key of ['samurai', 'samuraiM']) { closeMenu && closeMenu(); startPractice(key); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; G.en.hp = G.en.hpMax = 9999; let turns = 0, ctr = 0;
      for (let k = 0; k < 24; k++) { G.state = 'cmd'; G.t = 20; for (let i = 0; i < 90; i++) { tick(); draw() } if (G.en.stance && k % 2) { cmd(1); for (let i = 0; i < 80 && G.state !== 'enemy'; i++) { tick(); draw() } if (G.strikes.some(s => s.counter)) ctr++ } else startEnemy();
        turns++; for (let i = 0; i < 300 && G.state === 'enemy'; i++) { const s = G.strikes.find(s => !s.done && G.et === s.impact - (k % 3 ? 2 : 12)); if (s) press(); tick(); draw() } }
      const u = RIG.on(G.en);
      /* 出現・ひまなとき・撃破（T012）：?new では出現130F、ひまなときは剣士170F・おかしら190F、撃破は砕けずに勝ちへ */
      closeMenu && closeMenu(); startPractice(key); G.card = null; G.cards = []; const enter = G.state === 'enter' ? G.enter.rig : 0; let n = 0; while (G.state === 'enter' && n < 400) { tick(); n++ }
      const b = RIG.bored(G.en); G.en.hp = 0; ko(false); let m = 0, sh = false; while (G.state === 'ko' && m < 600) { tick(); draw(); m++; if (G.ko && G.ko.shattered) sh = true }
      o[key] = { turns, ctr, used: u, enter, enterTicks: n, bored: b ? b.len : 0, down: G.ko ? G.ko.down0 : null, shattered: sh, afterKo: G.state } }
    return o });
  // からくりの組（T013〜）：技の時刻が資料集（design/chars/karakuri.md の「数値」）と合う。構えてからキリッまで24F、キリッから5拍目（数え直しは【数え直しで消える拍】＋5拍目）で当たり、
  // 2回続けるの二本目のキリッは一本目の当たりから【2回続けるの二本目のキリッまで】。パリィとガードをまぜて戦わせ、例外が出ない
  const doll = await page.evaluate(() => { const o = {};
    for (const key of ['doll', 'dollM']) { closeMenu && closeMenu(); startPractice(key); G.card = null; G.cards = []; const r = o[key] = { turns: 0, two: 0, rc: 0, bad: [] };
      /* 出現とひまなとき（T016）：?new では出現が モブ152F・大172F で終わってあなたの番に。ひまなときは200F */
      r.enter = G.state === 'enter' ? G.enter.rig : 0; let q = 0; while (G.state === 'enter' && q < 400) { tick(); draw(); q++ } r.enterTicks = q; r.afterEnter = G.state; const bb = RIG.bored(G.en); r.bored = bb ? bb.len : 0;
      G.en.hp = G.en.hpMax = 9999; G.en.demo = 0;
      /* 合図は光らない（キリッの音）、刃も光らない（T110）：からくりの撃のあいだ、合図の光（drawCue）も拍の星（pulse）も出さない */
      const dc0 = window.drawCue; r.cueDrawn = 0; r.pulse = 0; window.drawCue = function () { if (G.state === 'enemy') r.cueDrawn++; return dc0.apply(this, arguments) };
      for (let k = 0; k < 16; k++) { G.state = 'cmd'; G.t = 20; for (let i = 0; i < 30; i++) { tick(); draw() } G.en.wind = k % 4; startEnemy(); r.turns++; const ss = G.strikes.filter(s => !s.fake), I = ss[0].beats[0];
        if (ss.length === 2) { r.two++; if (ss[1].cue - ss[0].impact !== P.preDoll2) r.bad.push(`二本目のキリッ ${ss[1].cue - ss[0].impact}F`) } if (ss[0].rc != null) r.rc++;
        for (const s of ss) { if (s.mv !== 'tick') r.bad.push('tick でない撃'); const n = (s.rc != null ? s.rc : 0) + 5; if (s.cue - s.start !== 24 || s.impact - s.cue !== I * n) r.bad.push(`構え${s.start} キリッ${s.cue} 当たり${s.impact} 拍${I}`) }
        for (let i = 0; i < 400 && G.state === 'enemy'; i++) { const s = G.strikes.find(s => !s.done && G.et === s.impact - (k % 3 ? 2 : 12)); if (s) press(); tick(); draw(); if (G.state === 'enemy' && enemyPose().pulse) r.pulse++;
          /* 胸のランプは、構えから斬る直前（当たりの3F前）まで、腕や刃で隠さない（いつも4つとも見せる。T099）。二本目の構えは、残りの一本を掲げ終えるキリッの4F前から */
          const c = G.state === 'enemy' && RIG.on(G.en) && G.strikes.find(s => !s.done && !s.fake); if (c && G.et >= (c.nth ? c.cue - 4 : c.start) && G.et <= c.impact - 3 && !G.en.broken) { const im = RIG.img(G.en, 'n'), d = im.getContext('2d').getImageData(0, 0, im.width, im.height).data; let n = 0;
            for (let q = 0; q < d.length; q += 4) { const h = (d[q] << 16 | d[q + 1] << 8 | d[q + 2]).toString(16).padStart(6, '0'); if (h === '3a2418' || h === 'b8642c' || h === 'd88a48') n++ }
            r.lampF = (r.lampF || 0) + 1; if (n !== (key === 'dollM' ? 16 : 4)) r.bad.push(`ランプが隠れた：${c.rc != null ? '数え直し' : c.nth ? '二本目' : '一本目'} ${G.et}F ${n}画素`) } } }
      r.used = RIG.on(G.en); window.drawCue = dc0; if (r.cueDrawn || r.pulse) r.bad.push(`光った：合図 ${r.cueDrawn}F・拍の星 ${r.pulse}F`);
      /* 撃破（T014）：?new では砕けずに、関節からばらばらに崩れて【撃破の長さ】で勝ちへ */
      G.state = 'cmd'; G.en.hp = 0; ko(false); let m = 0, sh = false; while (G.state === 'ko' && m < 600) { tick(); draw(); m++; if (G.ko && G.ko.shattered) sh = true } r.down = G.ko ? G.ko.down0 : null; r.shattered = sh; r.afterKo = G.state }
    return o });
  // 自動で戦わせて、例外が出ないかを見る（パリィとガードをまぜる）
  const auto = await page.evaluate(() => { const T = window.__T; T.fresh(); let turns = 0;
    for (let k = 0; k < 40; k++) { startEnemy(); turns++; for (let i = 0; i < 300 && G.state === 'enemy'; i++) { const s = G.strikes.find(s => !s.done && G.et === s.impact - (k % 3 ? 2 : 12)); if (s) press(); tick() } G.state = 'cmd'; G.en.broken = k % 5 === 4 ? 1 : 0; T.step(20) }
    const used = typeof RIG === 'object' && RIG.on(G.en);
    // 1枚を描く時間（骨組み→画素→キャンバス）
    const msAll = []; if (used) for (let n = 0; n < 3; n++) { const t0 = performance.now(); for (let i = 0; i < 300; i++) { G.anim++; RIG.img(G.en, 'n') } msAll.push((performance.now() - t0) / 300) }
    return { turns, used, msAll };
  });
  // 主人公（T198）：?new なしでも新しい絵で描き、古い絵の道（スプライトの騎士・古いまほうの絵）を通らない。こうげき・まほう・かいふくと、敵の番の受けとやられ
  const hero = await page.evaluate(() => { const T = window.__T; T.fresh(); const o = { on: HERO.on(), keys: {}, old: 0, spell: 0 }, od = HERO.draw, os = window.drawSpell, of = HERO.spellFx, kn = window.knight;
    HERO.draw = function (x, y, k) { o.keys[k] = (o.keys[k] || 0) + 1; return od.apply(this, arguments) }; window.drawSpell = function () { o.old++; return os.apply(this, arguments) }; HERO.spellFx = function () { o.spell++; return of.apply(this, arguments) };
    const until = (c, n = 900, f) => { for (let i = 0; i < n && !c(); i++) { if (f) f(); tick(); draw() } };
    for (const k of [0, 2, 3]) { until(() => G.state === 'cmd'); G.t = 20; G.hero.mk = 100; G.hero.pot = 3; cmd(k); until(() => G.state === 'enemy'); let j = 0; until(() => G.state !== 'enemy', 900, () => { G.hero.hp = 999; const s = G.strikes && G.strikes.find(s => !s.done && G.et === s.impact - 2); if (s && (j++ % 2)) press() }) }
    HERO.draw = od; window.drawSpell = os; HERO.spellFx = of; return o });
  // 戦いが変わっても姿勢の覚えが残らない（T107）：別の戦いのあとで始めた戦いと、開き直していきなり始めた同じ戦いとで、同じフレームの主人公と影の姿勢が同じ
  const snap = () => { draw(); const h = typeof HERO === 'object' ? HERO.pose('idle') : null, r = G.en && G.en._rig && G.en._rig.posture;
    const f = o => o && Object.fromEntries(Object.entries(o).filter(([, v]) => typeof v === 'number').map(([k, v]) => [k, +v.toFixed(4)])); return JSON.stringify({ h: f(h), e: f(r) }) };
  const second = () => page.evaluate(() => { const T = window.__T, out = [];
    for (const [k, tut] of [['shade', 0], [null, 1]]) { if (tut) startTut(tut); else { closeMenu && closeMenu(); startPractice(k) } G.card = null; G.cards = []; if (G.enter) G.enter.t = 999;
      for (let i = 0; i < 12; i++) { G.card = null; G.cards = []; tick(); out.push(window.__snap()) } }
    return out });
  await page.evaluate(`window.__snap=${snap.toString()}`);
  const first = await page.evaluate(() => { startTut(0); G.card = null; G.cards = []; for (let i = 0; i < 260; i++) { G.card = null; G.cards = []; if (G.state === 'cmd' && G.t >= 10) cmd(1); tick(); draw() }
    closeMenu && closeMenu(); startPractice('samuraiB'); G.card = null; G.cards = []; for (let i = 0; i < 200; i++) { if (G.state === 'cmd' && G.t >= 10) cmd(1); tick(); draw() } return G.anim });
  /* 小鬼の組（T017〜）：?new で、小鬼だけの体（騎士の部品なし）で立ち、覚悟の段で肌の色が変わる。おかしらはキャンバスを拡大しない（nat） */
  const imp = await page.evaluate(() => { const o = {}; for (const key of ['imp', 'impM']) { closeMenu && closeMenu(); startPractice(key); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; const r = o[key] = { used: RIG.on(G.en), nat: RIG.nat(G.en), skin: {} };
      for (let i = 0; i < 20; i++) { tick(); draw() }
      if (r.used) for (const [tn, col] of [['n', '5e7a3a'], ['r', '8a4a3a'], ['k', '3e4038'], ['v', '4e3a64']]) { G.en.tint = tn === 'n' ? null : tn; G.anim++; const im = RIG.img(G.en, 'n'), d = im.getContext('2d').getImageData(0, 0, im.width, im.height).data; let n = 0, eye = 0;
        for (let q = 0; q < d.length; q += 4) { const h = (d[q] << 16 | d[q + 1] << 8 | d[q + 2]).toString(16).padStart(6, '0'); if (h === col) n++; if (h === 'cabe84') eye++ } r.skin[tn] = [n, eye] } }
    /* 技の時刻（T101、imp.md の「数値」）：構えから最初のポイまで【小鬼の構えから最初のポイまで】30F、ポイは拍ごと、落ちるのはポイから4拍目。
       おかしらの大きな岩は、構えから赤い光まで40F、光から28Fで当たり、赤。弾くと足元の岩が三つ増える */
    for (const key of ['imp', 'impM']) { closeMenu && closeMenu(); startPractice(key); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; G.en.demo = 0; G.en.hp = G.en.hpMax = 9999; const r = o[key]; r.turns = 0; r.big = 0; r.bad = []; r.split = 0;
      for (let k = 0; k < 24; k++) { G.state = 'cmd'; G.t = 20; G.floorD = 0; for (let i = 0; i < 20; i++) tick(); startEnemy(); r.turns++; const ss = G.strikes.filter(s => !s.fake), B = key === 'imp' ? P.ivImp : P.ivImpM;
        if (ss[0].mv === 'big') { r.big++; const s = ss[0]; if (ss.length !== 1 || s.cue - s.start !== P.preImpBig || s.impact - s.cue !== P.cueF || !s.red || !s.proj) r.bad.push(`大きな岩 ${s.start}/${s.cue}/${s.impact} ${s.red}`) }
        else { if (ss.length !== (key === 'imp' ? 2 : 3)) r.bad.push(`数 ${ss.length}`); if (ss[0].cue - ss[0].start !== P.preImp) r.bad.push(`最初のポイ ${ss[0].cue - ss[0].start}F`);
          ss.forEach((s, i) => { if (s.impact - s.cue !== B * 4 || (i && s.cue - ss[i - 1].cue !== B)) r.bad.push(`ポイ ${s.cue} 落ちる ${s.impact} 拍 ${B}`) }) }
        const big = ss[0].mv === 'big'; for (let i = 0; i < 400 && G.state === 'enemy'; i++) { const s = G.strikes.find(s => !s.done && G.et === s.impact - 2); if (s && big) press(); tick(); draw();
          /* 構えで数が分かる（T102、?new）：手の石の数＝まだ投げていない数（二つ投げは両手、三つ投げはお手玉）。大きな岩は構えから投げる8F前まで頭の上 */
          const R = RIG.on(G.en) && G.en._rig, Q = R && R.posture; if (Q && R.key === 'atk' && G.state === 'enemy' && G.et >= ss[0].start + 8) { r.handF = (r.handF || 0) + 1; const left = ss.filter(x => G.et < x.cue).length;
            if (big) { const up = G.et >= ss[0].start + 10 && G.et < ss[0].impact - 8; if ((up || G.et >= ss[0].impact - 8) && up !== (Q.bigUp > .5 && !Q.bigGone)) r.bad.push(`大きな岩 ${G.et}F bigUp ${Q.bigUp}`) }
            else if (left && (key === 'impM' ? Q.jn : (Q.rF ? 1 : 0) + (Q.rB ? 1 : 0)) !== left) r.bad.push(`手の石 ${G.et}F ${key === 'impM' ? Q.jn : [Q.rF, Q.rB]} 残り${left}`) } } if (big && G.floorD === 3) r.split++ }
      /* 撃破（T018）：?new では砕けずに、ひっくり返って暗がりへ沈み、【撃破の長さ】で勝ちへ。ゲームの押し下がり（G.knock）は重ねない */
      /* 出現（T019）：?new では110Fで、始めは上（小鬼）か後ろ（おかしら）にずれていて、終わりには足元へ戻る。ひまなときは小鬼150F・おかしら210F */
      r.enter = RIG.enter(G.en); r.bored = (RIG.bored(G.en) || {}).len || 0; r.enterOk = true; if (r.enter) { G.state = 'enter'; G.enter = { t: 0, dx: 0, f: 'idle', cs: null, rig: r.enter }; for (let i = 0; i < 4; i++) { tick(); draw() } const off0 = key === 'imp' ? RIG.dy(G.en) : RIG.dx(G.en); let g = 0; while (G.state === 'enter' && g++ < 300) { tick(); draw() } r.enterOk = off0 > 20 && g >= r.enter - 6 && g <= r.enter && RIG.dx(G.en) === 0 && RIG.dy(G.en) === 0 }
      r.own = RIG.own(G.en); G.state = 'cmd'; G.en.hp = 0; ko(false); let m = 0, sh = false; while (G.state === 'ko' && m < 600) { tick(); draw(); m++; if (G.ko && G.ko.shattered) sh = true } r.down = G.ko ? G.ko.down0 : null; r.shattered = sh; r.afterKo = G.state }
    return o });
  const after = await second();
  /* 黒い門番（T084）：技の時刻が資料集（gate.md の「数値」・moves.js の dg_*）と合い、兜の目→触手は予告の連撃（続きの合図は【速い連撃の二撃目以降の合図】に従って隠れる）。?new では骨組みで描き、兜の目は予告のたびに一つずつ開く */
  const gk = await page.evaluate(() => { const o = { used: false, bad: [], eyes: [], hid: [] }; for (const mv of ['two', 'yank', 'cape', 'vlash', 'beat']) { closeMenu && closeMenu(); startPractice('gateK'); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; G.en.demo = 0; G.en.hp = G.en.hpMax = 9999; G.pmv = mv; G.state = 'cmd'; G.t = 20; for (let i = 0; i < 20; i++) tick();
      o.used = RIG.on(G.en); const t0 = 0; startEnemy(); const ss = G.strikes.filter(s => !s.fake), f = G.strikes.find(s => s.fake), rel = x => x - t0, want = { two: [[14, 42], [58, 86]], yank: [[48, 76]], cape: [[16, 44]], vlash: [[88, 116], [116, 144], [144, 172]], beat: [[70, 98]] }[mv];
      ss.forEach((s, i) => { if (!want[i] || rel(s.cue) !== want[i][0] || rel(s.impact) !== want[i][1]) o.bad.push(`${mv}${i} ${rel(s.cue)}/${rel(s.impact)}`) }); if (ss.length !== want.length) o.bad.push(`${mv} 数 ${ss.length}`);
      if (mv === 'yank' && (!f || rel(f.cue) !== 16)) o.bad.push('yank 紫の輪 ' + (f && rel(f.cue)));
      /* 鎖の拍（T033）：拍 14・42・70F（3拍目と予兆が同時）、打ち跡は主人公の側へ12画素おき */
      if (mv === 'beat') { const b = ss[0].beats.map(x => ss[0].cue + x).join(','); if (b !== '14,42,70') o.bad.push('拍 ' + b); if (chainMarkX(0) - chainMarkX(1) !== 12 || chainMarkX(1) - chainMarkX(2) !== 12) o.bad.push('打ち跡の間隔') }
      if (mv === 'vlash') { const pg = (G.pings || []).map(p => rel(p.t)).join(','); if (pg !== '14,42,70') o.bad.push('予告 ' + pg); o.hid = ss.map(s => cueHid(s)); o.hidWant = ss.map((s, i) => i > 0 && cueK() > P.cue2K) }
      let n = 0; while (G.state === 'enemy' && n < 400) { G.hero.hp = 100; tick(); draw(); n++; if (mv === 'vlash' && o.used && [9, 10, 38, 66].includes(G.et - t0)) o.eyes.push(G.en._rig.posture.eyes) } }
    return o });
  /* 門のぬし（T085）：技の時刻が資料集（gate.md の「数値」・moves.js の l_two・l_rev・l_feint）と合う。?new では骨組みで描き、最初の番までは鍵を床に突いて立つ（l_plant）。当たりでは体を主人公の手前で止める */
  const ld = await page.evaluate(() => { const o = { used: false, bad: [], plant: '', near: [] }; for (const mv of ['two', 'swap', 'feint', 'thrust', 'unlock']) { closeMenu && closeMenu(); startPractice('lord'); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; G.en.hp = G.en.hpMax = 9999; G.state = 'cmd'; G.t = 20; for (let i = 0; i < 20; i++) tick();
      o.used = RIG.on(G.en); if (o.used && mv === 'two') { draw(); o.plant = G.en._rig.key } G.pmv = mv; startEnemy(); const ss = G.strikes.filter(s => !s.fake), f = G.strikes.find(s => s.fake), want = { two: [[16, 44], [60, 88]], swap: [[16, 44], [60, 88]], feint: [[56, 84]], thrust: [[18, 46]], unlock: [[52, 80], [96, 124], [116, 144]] }[mv];
      ss.forEach((s, i) => { if (!want[i] || s.cue !== want[i][0] || s.impact !== want[i][1]) o.bad.push(`${mv}${i} ${s.cue}/${s.impact}`) }); if (ss.length !== want.length) o.bad.push(`${mv} 数 ${ss.length}`);
      if (mv === 'feint' && (!f || f.cue !== 18)) o.bad.push('feint 紫の輪 ' + (f && f.cue));
      /* 赤い突きはいつも赤。解錠（T031）：カチ（白・赤）の予告が 26・46F（カチの間はひねりの間にそろえる。T254。ひねりの間は14→20F、T259）、最後のひねりだけ赤、タタの二つ目の合図はみならいだけ */
      if (mv === 'thrust' && !ss[0].red) o.bad.push('thrust 赤でない');
      if (mv === 'unlock') { const pg = G.pings.map(p => p.t + p.col).join(','); if (pg !== '26w,46r') o.bad.push('unlock カチ ' + pg); if (ss.map(s => s.red ? 1 : 0).join('') !== '001') o.bad.push('unlock 赤'); if (!cueHid(ss[2]) || cueHid(ss[1])) o.bad.push('unlock 合図の隠れ') }
      let n = 0; while (G.state === 'enemy' && n < 400) { G.hero.hp = 100; tick(); draw(); n++; const h = ss.find(s => s.impact === G.et); if (h && o.used) o.near.push(Math.round(G.ex)) } }
    return o });
  /* 暗い門のぬし（T086）：第二形態の技の時刻は資料集（design/chars/gate.md の「数値」、moves.js の l2_*）。?new のときだけ新しい絵。第二形態の最初の番までは扉を開いて立つ（l2_threat）、咆哮のあいだは l2_open */
  const ld2 = await page.evaluate(() => { const o = { used: false, bad: [], threat: '', open: '' }; const want = { arm: [[16, 44]], back: [[90, 118], [118, 146], [146, 174]], maw: [[20, 48]], whis: [[42, 70]], sa: [[14, 42], [58, 86], [104, 132]], pool: [[22, 50]], gate: [[92, 120], [120, 148], [134, 162]] };
    for (const mv of ['arm', 'back', 'maw', 'whis', 'sa', 'reach', 'reach', 'reach', 'pool', 'gate']) { closeMenu && closeMenu(); startPractice('lord'); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; G.en.hp = G.en.hpMax = 9999; G.en.form = 'B'; G.en.tn = 1; G.state = 'cmd'; G.t = 20; for (let i = 0; i < 20; i++) tick();
      o.used = RIG.on(G.en); if (o.used && mv === 'arm') { draw(); o.threat = G.en._rig.key } G.en.bFirst = 1; G.pmv = mv; startEnemy(); const ss = G.strikes.filter(s => !s.fake), f = G.strikes.find(s => s.fake);
      const w = mv === 'reach' ? (f ? [[58, 86]] : [[18, 46]]) : want[mv]; ss.forEach((s, i) => { if (!w[i] || s.cue !== w[i][0] || s.impact !== w[i][1]) o.bad.push(`${mv}${i} ${s.cue}/${s.impact}`) }); if (ss.length !== w.length) o.bad.push(`${mv} 数 ${ss.length}`);
      if (mv === 'reach' && f && f.cue !== 18) o.bad.push('reach 紫の輪 ' + f.cue); if (mv === 'reach' && !ss[0].red) o.bad.push('reach 赤でない'); if (mv === 'maw' && !ss[0].red) o.bad.push('maw 赤でない'); if (mv === 'arm' && ss[0].red) o.bad.push('arm 赤');
      if (mv === 'whis' && !ss[0].nolight) o.bad.push('whis 光る'); if (mv === 'back') { const pg = G.pings.map(p => p.t).join(','); if (pg !== '12,40,68') o.bad.push('back 予告 ' + pg); if (!ss.every(s => s.yokoku)) o.bad.push('back 予告の印なし') }
      /* 足元の溜まりから・門の向こうの指（T034）：白だけ。指は予告 30・58・72F（タン・タタ）、上の指から順に */
      if ((mv === 'pool' || mv === 'gate') && ss.some(s => s.red)) o.bad.push(mv + ' 赤'); if (mv === 'gate') { const pg = G.pings.map(p => p.t).join(','); if (pg !== '30,58,72') o.bad.push('gate 予告 ' + pg); if (!ss.every(s => s.yokoku)) o.bad.push('gate 予告の印なし'); if (ss.map(s => s.ten).join(',') !== '0,1,2') o.bad.push('gate 指の順 ' + ss.map(s => s.ten).join(',')) }
      let n = 0; while (G.state === 'enemy' && n < 400) { G.hero.hp = 100; tick(); draw(); n++ } }
    /* 咆哮（くらやみを解き放つ）：26F で第二形態になり、そこからは l2_open */
    closeMenu && closeMenu(); startPractice('lord'); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; G.en.hp = G.en.hpMax = 9999; G.en.tn = 1; G.en.rhDone = 1; G.state = 'roar'; G.t = 0; G.rh = 0; for (let i = 0; i < 40; i++) { tick(); if (G.state !== 'roar') break } draw(); o.open = G.en.form + ':' + (G.en._rig && G.en._rig.key);
    return o });
  /* 練習と実戦の食い違い（T300。2026-12-16 Ibuki「練習だと本予兆があるのに実践だと無い」）：実戦だけ技の前後に撃を足す所（赤い騎士の切り返し・門のぬしの連携）でも、
     その技の撃の合図の出る・出ない、当たりと合図の時刻の形、予告の時刻は、技を単独で出したとき（練習で技を選んだとき）と同じ */
  /* 遅れて来る技の合図（T379。2026-12-17 Ibuki「巨人の3拍後の攻撃など…最初の白い予兆のせいで…パリィを押してしまう」）：拍を数えてから当たる技の最初の合図は、
     【遅れて来る技の合図】が 1・2 なら数える合図（ひし形と音）で、白い星と予兆の音は出ない（2 は当たりの28F前にだけ出る）。0・3 は白い星のまま（3 は拍の点を添える）。ほかの技（なぎ払い）は変わらない */
  const late = await page.evaluate(() => { const o = { n: 0, bad: [], seen: {} };
  const keep = { cue: SFX.cue, cueRed: SFX.cueRed, cueCount: SFX.cueCount, dc: window.drawCue, dcc: window.drawCountCue, dbd: window.drawBeatDots, K: P.cueLateK, tip: window.tipOnce };
  let log = [];
  try {
    SFX.cue = () => log.push('s:cue@' + G.et); SFX.cueRed = () => log.push('s:red@' + G.et); SFX.cueCount = r => log.push('s:count' + (r ? 'R' : '') + '@' + G.et);
    window.drawCue = (x, y, d, c) => log.push('d:star' + c + '@' + G.et); window.drawCountCue = (x, y, d, r) => log.push('d:dia@' + G.et); window.drawBeatDots = () => log.push('d:dots@' + G.et); window.tipOnce = () => {};
    const get = (key, mv, rage) => { closeMenu && closeMenu(); startPractice(key); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; const e = G.en; e.hp = e.hpMax = 9999; if (rage) { e.lit = e.p2 = e.roared = e.rage = true } e.demo = false; e.tn = 5;
      for (let i = 0; i < 400; i++) { G.pmv = mv; const L = e.turn(); G.pmv = null; const r = L.filter(s => !s.ping && !s.fake); if (r.length === 1 && r[0].mv === mv) return L } return null };
    const play = L => { log = []; G.state = 'cmd'; startEnemy(L); const s = G.strikes.find(x => !x.fake); for (let i = 0; i < 400 && G.state === 'enemy'; i++) { tick(); draw() } return s };
    const CASES = [['golem', 'smash', 0, 80], ['dragon', 'slam', 0, 38], ['dragon', 'tail', 0, 36], ['dragon', 'breath', 1, 36], ['hydra', 'crawl', 0, 36], ['golem', 'sweep', 0, 28]];
    for (const K of [0, 1, 2, 3]) { P.cueLateK = K;
      for (const [key, mv, rage, cl] of CASES) { o.n++; const tag = `K${K} ${key}.${mv}`, L = get(key, mv, rage); if (!L) { o.bad.push(tag + ' 技が出ない'); continue }
        const s = play(L), c = s.cue, h = s.impact, red = s.red, late = mv !== 'sweep'; if (h - c !== cl) o.bad.push(`${tag} 合図から当たり ${h - c}（${cl} のはず）`);
        const has = (k, t) => log.includes(k + '@' + t), any = k => log.some(x => x.startsWith(k));
        const star = 'd:star' + (red ? 'r' : 'w'), snd = red ? 's:red' : 's:cue';
        o.seen[tag] = log.filter(x => !x.startsWith('d:') || x.endsWith('@' + c) || x.endsWith('@' + (h - 28))).join(' ');
        if (!late || K === 0 || K === 3) { if (!has(snd, c)) o.bad.push(tag + ' 合図に予兆の音がない'); if (!has(star, c)) o.bad.push(tag + ' 合図に白い星がない'); if (any('s:count') || any('d:dia')) o.bad.push(tag + ' 数える合図が出た');
          if (late && K === 3 && !has('d:dots', c + 5)) o.bad.push(tag + ' 拍の点がない'); if ((!late || K === 0) && any('d:dots')) o.bad.push(tag + ' 拍の点が出た') }
        else { if (!has('s:count' + (red ? 'R' : ''), c)) o.bad.push(tag + ' 数える合図の音がない'); if (!has('d:dia', c)) o.bad.push(tag + ' ひし形がない'); if (has(snd, c) || has(star, c)) o.bad.push(tag + ' 最初に白い星か予兆の音が出た');
          if (K === 1 && (any('s:cue') || any('s:red') || any('d:star'))) o.bad.push(tag + ' 白い星か予兆の音が出た');
          if (K === 2 && (!has(snd, h - 28) || !has(star, h - 28) || log.filter(x => x.startsWith(snd)).length !== 1)) o.bad.push(tag + ' 当たりの28F前の白い星がない') } } }
  } finally { SFX.cue = keep.cue; SFX.cueRed = keep.cueRed; SFX.cueCount = keep.cueCount; window.drawCue = keep.dc; window.drawCountCue = keep.dcc; window.drawBeatDots = keep.dbd; window.tipOnce = keep.tip; P.cueLateK = keep.K }
  return o });
  const chain = await page.evaluate(() => { const o = { n: 0, bad: [] };
    const turn = (key, mv, rage, wrap, fn) => { closeMenu && closeMenu(); startPractice(key); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; const e = G.en; e.hp = e.hpMax = 9999; if (rage) { e.lit = e.p2 = e.roared = e.rage = true }
      G.state = 'cmd'; G.t = 20; e.lastAtk = wrap; e.tn = 5; e.lastMv = 'x'; let k = 0; Object.defineProperty(G, 'pmv', { configurable: true, get: () => (k++ && wrap ? null : mv), set: () => { } });
      const mr = Math.random; let L; try { Math.random = () => 0; L = fn() } finally { Math.random = mr; delete G.pmv; G.pmv = null } startEnemy(L); return G.strikes.filter(s => !s.fake && !s.kae) };
    const sig = ss => { const c0 = ss.length ? ss[0].cue : 0; return ss.map(s => `${cueHid(s) ? 'hid' : 'cue'}:${s.cue - c0}/${s.impact - c0}${s.red ? 'r' : ''}`).join(' ') + ' | ' + (G.pings || []).map(p => p.t - c0).join(',') };
    const same = (name, a, b) => { o.n++; if (a !== b) o.bad.push(`${name}：単独 ${a} ／ 実戦 ${b}`) };
    /* 赤い騎士：切り返しのあと。予告の連撃（ykRed）とほかの技 */
    for (const [mv, rage] of [['two', 0], ['swap', 0], ['tri', 0], ['combo4', 0], ['thrust', 0], ['delay', 0], ['tsubame', 1], ['juji', 1], ['iai2', 1], ['moon', 1], ['hold', 1]]) {
      const a = sig(turn('red', mv, rage, false, redTurn)), ss = turn('red', mv, rage, true, redTurn), kae = G.strikes.some(s => s.kae); if (!kae) o.bad.push(`red ${mv} 切り返しが出ない`); same(`赤い騎士 切り返し→${mv}`, a, sig(ss)) }
    /* 門のぬし：連携の二つ目の技（Math.random 0 のとき、続く技は CH の先頭） */
    for (const mv of ['two', 'swap', 'thrust', 'feint']) { const CH = ['two', 'swap', 'thrust', 'feint'].filter(x => x !== mv), m2 = CH[0];
      const a = sig(turn('lord', m2, 0, false, lordTurn)), n2 = G.strikes.filter(s => !s.fake).length; const ss = turn('lord', mv, 0, true, lordTurn); if (ss.length <= n2) o.bad.push(`lord ${mv} 連携が出ない`);
      G.pings = []; same(`門のぬし ${mv}→連携 ${m2}`, a.replace(/ \| .*/, ''), sig(ss.slice(-n2)).replace(/ \| .*/, '')) }
    /* 踏みとどまり中は切り返しを出さず、「たたかう」の横に「✕ とどかない」（T380。2026-12-17 Ibuki「出さない＋とどかない表示」）。踏みとどまる前は、いままでどおり切り返し、印は出ない */
    for (const fin of [false, true]) { closeMenu && closeMenu(); startPractice('red'); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; const e = G.en; e.hp = e.hpMax = 9999; e.lit = e.p2 = e.roared = e.rage = true; e.finale = fin;
      G.state = 'cmd'; G.t = 20; e.lastAtk = true; e.tn = 5; e.lastMv = 'x'; G.pmv = null; const tag = cmdTag(1), mr = Math.random; let L; try { Math.random = () => 0; L = redTurn() } finally { Math.random = mr } o.n++;
      const kae = L.some(s => s.kae), td = !!tag && tag.s === '✕ とどかない'; if (kae === fin) o.bad.push(`red 踏みとどまり${fin ? '中に切り返しが出る' : 'の前に切り返しが出ない'}`); if (td !== fin) o.bad.push(`red 踏みとどまり${fin ? '中に「✕ とどかない」が出ない' : 'の前に「✕ とどかない」が出る'}`) }
    G.state = 'cmd'; return o });
  /* 門の系統のパリィされ・ブレイク・やられ（T087）：?new では、ブレイクは骨組みの崩れ（brk）、斬られると体の姿勢で押され、ゲームの押し下がり（G.knock）は重ねない */
  const gt = await page.evaluate(() => { const o = {};
    for (const [k, B] of [['gateK', 0], ['lord', 0], ['lord', 1]]) { closeMenu && closeMenu(); startPractice(k); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; const e = G.en; e.hp = e.hpMax = 9999; e.tn = 1; if (B) { e.form = 'B'; e.bFirst = 1 } G.state = 'cmd'; G.t = 20; for (let i = 0; i < 30; i++) { tick(); draw() }
      const R = () => e._rig, x0 = R() && R().posture ? R().posture.x || 0 : 0; e.hurt = 8; tick(); draw(); e.hurt = 0; for (let i = 0; i < 3; i++) { tick(); draw() } const push = R() && R().posture ? (R().posture.x || 0) - x0 : 0;
      e.broken = 1; for (let i = 0; i < 40; i++) { tick(); draw() } o[k + (B ? 'B' : '')] = { own: RIG.own(e), brk: R() ? R().key : '', push: +push.toFixed(2) }; e.broken = 0 }
    /* 出現と撃破（T088）：門番は名乗りの間に剣を交差させ、門のぬしは咆哮の間に膝をつき、暗い門のぬしと門番は砕けずに膝をつく、黒い門番は自前の撃破で溶ける */
    const fr = (k, B) => { closeMenu && closeMenu(); startPractice(k); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; const e = G.en; e.hp = e.hpMax = 9999; e.tn = 1; if (B) { e.form = 'B'; e.bFirst = 1; e.p2 = true } G.state = 'cmd'; G.t = 20; for (let i = 0; i < 20; i++) { tick(); draw() } return e };
    const key = e => e._rig ? e._rig.key : '';
    { const e = fr('samuraiB'); G.state = 'bintro'; G.t = 0; for (let i = 0; i < 30; i++) { tick(); draw() } o.gEnter = key(e) }
    { const e = fr('lord'); lordPhase2(); for (let i = 0; i < 70; i++) { tick(); draw() } o.lKneel = key(e) + ':' + (e._rig ? +(e._rig.posture.kn || 0).toFixed(1) : '') }
    /* 黒い門番になる場面（T005）：?new では黒い門番の出現が dg_turn（210F）で、門番の絵から溶けかわる */
    { const e = fr('gateK'); G.state = 'enter'; G.t = 0; G.enter = { t: 0, dx: 0, f: 'idle', cs: null, rig: RIG.enter(e) }; let k = ''; for (let i = 0; i < 230 && G.state === 'enter'; i++) { tick(); draw(); if (G.enter && G.enter.t === 100) k = key(e) } o.gkTurn = RIG.enter(e) + ':' + k + ':' + G.state }
    /* くらやみのまほう（T111）：構えから合図46F・当たり74F（赤）。弾けば見切り+100、当たれば-100。吸いきると部屋は【暗さ】、BGM は【大きさ】 */
    for (const res of ['parry', 'hit']) { const e = fr('lord', 0); G.pmv = 'dmagic'; G.hero.mk = res === 'hit' ? 100 : 0; const m0 = G.hero.mk; startEnemy(); const s = G.strikes.find(x => x.dmag); let lv = 0, dk = 1, k = '', h = ''; const peek = () => { const d = dmHr(); if (d && d.a >= 0) { const q = HERO.pose('idle'); if (d.a === (res === 'parry' ? 30 : 40)) h = res === 'parry' ? q.sw.toFixed(2) : String(q.kn) } }; for (let i = 0; s && i < 260 && G.state === 'enemy'; i++) { if (res === 'parry' && G.et === s.impact - 2 && !s.res) { s.res = 'parry'; s.pr = 2 } tick(); draw(); peek(); if (G.et - s.start === 60 && !k) { lv = dmLv(); dk = dmDuck(); k = key(e) || '-' } } const mk = G.hero.mk - m0; for (let i = 0; i < 80 && !h; i++) { tick(); draw(); peek() } o['dmh_' + res] = h; G.pmv = null; o['dm_' + res] = s ? [s.cue - s.start, s.impact - s.start, s.red, mk, lv.toFixed(2), dk.toFixed(2), k].join(':') : 'none' }
    /* 赤い門のぬし・第二形態のくらやみのまほう（T112。?new）：構えから合図46F・当たり74F（赤）。第二形態は二撃（90F・118F、二撃目の合図は頭上の門）。弾けば見切り合計+100、受ければ合計-100。一撃目だけ受けたら、主人公のまほうの構えは出ない */
    for (const [nm, p2, res] of [['f', 0, 'parry'], ['f', 0, 'hit'], ['f2', 1, 'parry'], ['f2', 1, 'hit'], ['f2', 1, 'mix']]) { const e = fr('fallen', 0); if (p2) { e.p2 = e.rage = e.roared = e.lit = true } G.pmv = 'dmagic'; G.hero.mk = res === 'hit' ? 100 : 0; const m0 = G.hero.mk; startEnemy(); const S = G.strikes.filter(x => x.dmag); const keys = new Set(); let tip = '', lvMid = 1; for (let i = 0; S.length && i < 300 && G.state === 'enemy'; i++) { for (const [n, s] of S.entries()) if ((res === 'parry' || (res === 'mix' && n === 1)) && G.et === s.impact - 2 && !s.res) { s.res = 'parry'; s.pr = 2 } G.hero.hp = 100; tick(); draw(); if (e._rig && e._rig.key) keys.add(e._rig.key); if (G.et - S[0].start === 80) lvMid = dmLv(); if (S[1] && G.et === S[1].cue + 1) { const q = cueTip(e, S[1], 0, 0, 1); tip = ':' + q.y } } const mk = G.hero.mk - m0; const hr = G.dmHr ? G.dmHr.res : '-'; G.pmv = null; o['fdm_' + nm + '_' + res] = S.map(s => (s.cue - S[0].start) + '/' + (s.impact - S[0].start)).join(',') + ':' + mk + ':' + (keys.has('atk:dm') ? 'dm' : '-') + ':' + lvMid.toFixed(2) + ':' + hr + tip }
    /* ひまなとき（T089）：門のぬし・暗い門のぬしは一度だけ見せ、光らず、撃を作らない */
    for (const B of [0, 1]) { const e = fr('lord', B); G.state = 'cmd'; G.t = 0; let n = 0, ks = new Set(); for (let i = 0; i < 1000 && n < 2; i++) { tick(); draw(); if (G.bored) ks.add(key(e)); if (G.bored && G.anim - G.bored.at === 1) n++; if (G.strikes.length || (G.pings || []).length) ks.add('撃') } o['bored' + (B ? 'B' : '')] = [...ks].join(',') + ':' + n }
    for (const [k, B] of [['samuraiB', 0], ['lord', 1], ['gateK', 0]]) { const e = fr(k, B); ko(false); for (let i = 0; i < 260 && G.state === 'ko'; i++) { tick(); draw() } o['ko_' + k + (B ? 'B' : '')] = key(e) + ':' + !!G.ko.shattered + ':' + !!RIG.down(e) }
    /* 赤の系統のパリィされ・ブレイク・やられ（T030。?new）：斬られると体の姿勢で押され（G.knock は重ねない）、ブレイクは骨組みの崩れ（brk）、弾いた撃は骨組みの反応（rx）で拾う */
    for (const [nm, k, rage, p2] of [['red', 'red', 0, 0], ['red2', 'red', 1, 0], ['f', 'fallen', 0, 0], ['f2', 'fallen', 1, 1]]) { const e = fr(k, 0); if (rage) e.rage = e.roared = true; if (p2) { e.p2 = e.lit = true } G.state = 'cmd'; G.t = 20; for (let i = 0; i < 20; i++) { tick(); draw() }
      if (!e._rig) { o['rbp_' + nm] = null; continue } const R = () => e._rig, x0 = R().posture.x || 0; e.hurt = 8; tick(); draw(); e.hurt = 0; for (let i = 0; i < 3; i++) { tick(); draw() } const push = (R().posture.x || 0) - x0;
      e.broken = 1; for (let i = 0; i < 40; i++) { tick(); draw() } const bk = R().key, cr = R().posture.cr; e.broken = 0; for (let i = 0; i < 30; i++) { tick(); draw() }
      /* 技は乱数で選ばれ、ふつうの撃のない番（打ち合い・まほうなど）を引くことがあるので、ふつうの撃が出るまで番をやり直す（4番まで） */let ms = [], rx = 0; for (let tr = 0; tr < 4 && !ms.length; tr++) { G.state = 'cmd'; G.t = 20; startEnemy(); for (let i = 0; i < 400 && G.state === 'enemy'; i++) { ms = (G.strikes || []).filter(x => !x.dmag && !x.fake && !x.cx && !x.ping); for (const s of ms) if (G.et === s.impact - 2 && !s.res) { s.res = 'parry'; s.pr = 2 } G.hero.hp = 100; tick(); draw(); if (R().rx.length > rx) rx = R().rx.length } for (let i = 0; i < 400 && G.state !== 'cmd'; i++) { G.hero.hp = 100; tick() } }
      o['rbp_' + nm] = { own: RIG.own(e), brk: bk, push: +push.toFixed(2), cr: +cr.toFixed(1), rx, hasRx: rx > 0, mv: ms.map(s => s.mv + ':' + s.impact + ':' + (s.res || '-')).join(',') + ' ' + G.state } }
    return o });
  /* 打ち合い（T032）：撃の印（rk）、突きのフェイント（ふりも本物も突き、金）、最後の演出（ぶつかった所の星・負け方の時計）、くずし（はね上げ→構え→一撃）。?new のありなしで同じ */
  const rl = await page.evaluate(() => { const o = { rk: '', rkB: '', keys: new Set(), kn: 0, fin: 0, lose: -1, crx: 0, crxHit: 0, crush: 0 };
    const go = (B, fe) => { closeMenu && closeMenu(); startPractice('lord'); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; G.en.hp = G.en.hpMax = 9999; if (B) { G.en.form = 'B'; G.en.bFirst = 1 } G.en.tn = 1; G.state = 'cmd'; G.t = 20; for (let i = 0; i < 20; i++) tick(); P.rateLordRlFeint = fe; G.pmv = 'rally'; startEnemy() };
    go(true, 1); o.rkB = G.strikes.filter(s => s.fake).map(s => s.mv + ':' + s.rk).join(' ');
    go(false, 1); o.rk = G.strikes.map(s => (s.fake ? 'f:' : '') + s.mv + ':' + s.rk + (s.red ? ':r' : '')).join(' ');
    for (let n = 0; n < 600 && (G.state === 'enemy' || G.uk); n++) { G.hero.hp = 100; const s = G.state === 'enemy' && G.strikes.find(s => !s.done && !s.fake && G.et === s.impact - 2); if (s) press(); tick(); draw(); if (G.uk && G.uk.cx != null) o.fin = 1; o.lose = Math.max(o.lose, rlLoseT()); const R = G.en._rig; if (R && R.posture) { o.keys.add(R.key); if (R.key === 'lose') o.kn = Math.max(o.kn, R.posture.kn || 0) } }
    for (let n = 0; n < 200; n++) { tick(); draw(); const R = G.en._rig; if (R && R.key === 'lose') o.kn = Math.max(o.kn, R.posture.kn || 0) } o.keys = [...o.keys].join(' ');
    go(true, 0);
    for (let n = 0; n < 600 && G.state === 'enemy'; n++) { G.hero.hp = 100; const s = G.strikes.find(s => !s.done && !s.fake && G.et === s.impact - 2); if (s && s.rallyOpen) press(); tick(); draw(); if (G.crx) { o.crx = 1; if (G.crx.hit != null) o.crxHit = 1; o.crush = G.crx.s.impact - G.crx.s.cue } }
    P.rateLordRlFeint = DEF.find(d => d.k === 'rateLordRlFeint').v; G.pmv = null;
    return o });
  /* 三つ首の竜（T116）：合図・当たり・予告の時刻が資料集（design/chars/dragon.md の「数値」）と合う。鳴いた数は予告の連撃（続きの合図はみならいだけ）、怒っても変えない。?new のありなしで同じ */
  const hy = await page.evaluate(() => { const o = { bad: [], n: 0 }; const W = { three: [[74, 102], [90, 118], [120, 148]], two: [[44, 72], [60, 88]], one: [[14, 42]], grab: [[14, 42]], crawl: [[14, 50]], fake: [[56, 84], [110, 138]], spit: [[14, 66]], pool: [[10, 64]] },
      PG = { three: '10,26,56', two: '10,26', one: '14', fake: '56,90,110' };
    for (const rage of [false, true]) for (const mv of Object.keys(W)) { closeMenu && closeMenu(); startPractice('hydra'); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; G.en.hp = G.en.hpMax = 9999; G.en.rage = rage; if (mv === 'spit') G.en.uhp[0] = 0; if (mv === 'pool') { G.en.uhp[0] = 0; G.en.uhp[1] = 0 } G.state = 'cmd'; G.t = 20; for (let i = 0; i < 20; i++) tick();
      G.pmv = mv; startEnemy(); const ss = G.strikes.filter(s => !s.fake), f = G.strikes.find(s => s.fake), w = W[mv], tag = mv + (rage ? '!' : '');
      ss.slice(0, w.length).forEach((s, i) => { if (s.cue !== w[i][0] || s.impact !== w[i][1]) o.bad.push(`${tag}${i} ${s.cue}/${s.impact}`) }); if (ss.length < w.length || (mv !== 'spit' && ss.length !== w.length)) o.bad.push(`${tag} 数 ${ss.length}`);
      if (PG[mv]) { const pg = G.pings.map(p => p.t).join(','); if (pg !== PG[mv]) o.bad.push(`${tag} 予告 ${pg}`) }
      if (mv === 'three' || mv === 'two') { if (!ss.every(s => s.yokoku)) o.bad.push(tag + ' 予告の印なし'); if (ss.some(s => s.red)) o.bad.push(tag + ' 赤'); if (ss.slice(1).some(s => cueHid(s) !== (!ykPause(s) && cueK() > P.cue2K)) || cueHid(ss[0])) o.bad.push(tag + ' 合図の隠れ'); /* 間の空いた三つ目（16F・30F の30F）は合図を出す（T235） */if (mv === 'three' && (ykPause(ss[1]) || !ykPause(ss[2]))) o.bad.push(tag + ' 間の空いた続き') }
      if (mv === 'fake' && (!f || f.cue !== 90 || !f.heads || f.heads[0] === ss[0].heads[0])) o.bad.push(tag + ' 紫の輪 ' + (f && f.cue));
      if ((mv === 'grab' || mv === 'pool') !== !!ss[0].red) o.bad.push(tag + ' 色');
      let n = 0; while (G.state === 'enemy' && n < 400) { G.hero.hp = 100; const s = G.strikes.find(s => !s.done && !s.fake && G.et === s.impact - 2); if (s && n % 2) press(); tick(); draw(); n++;
        /* ?new（T044）：首の番号がずれない。合図の出た首の撃は、生きている首（uhp）で、その合図の場所が、目の光った指（切られていない）の指先にある */
        if (RIG.on(G.en)) { o.used = 1; const ps = G.en._rig.hyP, y0 = FLOOR - RIG.dy(G.en); for (const q of G.strikes) { if (!q.heads || q.cx || q.mv === 'pool' || q.lob || G.et !== q.cue + 1) continue; o.cues = (o.cues || 0) + 1;
          if (q.heads.some(g => !(G.en.uhp[g] > 0))) o.bad.push(`${tag} 切った首の合図 ${q.heads}`); const g = q.heads[q.heads.length > 1 ? 1 : 0], c = cueTip(G.en, q, G.ex, y0, {}, { x: 0, y: 0 }), h = RIG.head(G.en, g, G.ex, y0);
          if (!ps || !ps.lit[g] || ps.cut[g]) o.bad.push(`${tag} 光った指がちがう ${q.heads} ${ps && ps.lit}`); if (!h || (c.x > 12 && c.x < LW - 44 && (Math.abs(c.x - h.x) > 1 || Math.abs(c.y - Math.max(14, h.y)) > 1))) o.bad.push(`${tag} 合図と指先がずれた ${g} ${c.x},${c.y} ${h && h.x},${h && h.y}`) } } } o.n++ }
    /* 握りしめ（T045）：?new では構えを描き分けたので出る。古い絵では描き分けていないので、技を名指ししないと出ない */
    G.pmv = null; startPractice('hydra'); G.pmv = null; { let g = 0; for (let i = 0; i < 300; i++) if (hydraTurn().some(s => s.mv === 'grab')) g++; if (RIG.on(G.en) ? !g : g) o.bad.push('握りしめ ' + g + '回') }
    if (!PMOVES.hydra.some(m => m[0] === 'grab')) o.bad.push('練習の一覧に握りしめがない');
    G.pmv = null; return o });
  /* くらやみの竜（T041。T118 から ?new なしでも）：資料集の描き方（design/v2/dragon.js）で描く。覚悟の段（ふつう・赤い・黒い・紫）で体の色そのものが変わり、怒るとひびが赤く光る。技の時刻はありなしで同じ（姿勢は撃の時刻から決める）。キャンバスが大きいので、1枚を描く時間も見る */
  const dr = await page.evaluate(() => { const o = { used: false, col: {}, crack: 0, msAll: [], turns: 0, times: [] };
    closeMenu && closeMenu(); startPractice('dragon'); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; G.en.demo = 0; G.en.hp = G.en.hpMax = 9999; o.used = RIG.on(G.en);
    const cnt = h => { const im = RIG.img(G.en, 'n'), d = im.getContext('2d').getImageData(0, 0, im.width, im.height).data; let n = 0; for (let q = 0; q < d.length; q += 4) if ((d[q] << 16 | d[q + 1] << 8 | d[q + 2]).toString(16).padStart(6, '0') === h) n++; return n };
    if (o.used) { for (const [tn, h] of [['n', '312040'], ['r', '3e1622'], ['k', '2c2636'], ['v', '2c1450']]) { G.en.tint = tn === 'n' ? null : tn; G.anim++; o.col[tn] = cnt(h) } G.en.tint = null; G.en.rage = true; G.anim++; o.crack = cnt('ff4a3a'); G.en.rage = false }
    for (let k = 0; k < 30; k++) { G.state = 'cmd'; G.t = 20; for (let i = 0; i < 20; i++) tick(); if (k === 15) { G.en.rage = true; G.en.roared = true } startEnemy(); o.turns++; o.times.push(G.strikes.map(s => s.mv + s.cue + '/' + s.impact).join(' '));
      for (let i = 0; i < 400 && G.state === 'enemy'; i++) { G.hero.hp = 100; const s = G.strikes.find(s => !s.done && G.et === s.impact - (k % 3 ? 2 : 12)); if (s) press(); tick(); draw() } }
    if (o.used) for (let n = 0; n < 3; n++) { const t0 = performance.now(); for (let i = 0; i < 300; i++) { G.anim++; RIG.img(G.en, 'n') } o.msAll.push((performance.now() - t0) / 300) }
    /* 怒りの尾から噛みつき（T042）：尾を打つあいだ（30F）は首を床すれすれまで低く下げ（資料集の d_tailbite の H：ny=5）、ふつうの尾の薙ぎ払いでは下げない */
    o.tb = {}; if (o.used) for (const [nm, list, rg] of [['bite', [{ pre: P.preDr, m: 1.4, mv: 'tail', beat: true, bf: 9, bn: 3, cl: 36 }, { pre: 6, m: .8, mv: 'stab', iv: 'ivDrT' }], true], ['tail', [{ pre: P.preDr, m: 1.4, mv: 'tail', beat: true, bf: 9, bn: 3, cl: 36 }], false]]) {
      closeMenu && closeMenu(); startPractice('dragon'); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; G.en.demo = 0; G.en.hp = G.en.hpMax = 9999; G.en.rage = G.en.roared = rg; G.state = 'cmd'; G.t = 20; for (let i = 0; i < 20; i++) tick();
      startEnemy(list); const s0 = G.strikes[0].start; for (let i = 0; i < 400 && G.state === 'enemy'; i++) { G.hero.hp = 100; tick(); draw(); if (G.et - s0 === 30) o.tb[nm] = G.en._rig.drP.ny || 0 } }
    /* 出現・ひまなとき・撃破（T043）：出現は190Fで目が一つずつ開き、ひまなときは220Fを一度だけで撃にならず、撃破は砕けずに亡骸が残る（目が全部閉じて dead=1） */
    if (o.used) { closeMenu && closeMenu(); startPractice('dragon'); G.card = null; G.cards = []; const e = G.en; o.enter = RIG.enter(e); o.boredLen = (RIG.bored(e) || {}).len || 0; o.eyes = [];
      G.state = 'enter'; G.t = 0; G.enter = { t: 0, dx: 0, f: 'idle', cs: null, rig: o.enter }; let q = 0; while (G.state === 'enter' && q < 400) { tick(); draw(); q++; if (q % 10 === 0 && G.state === 'enter' && G.en._rig && G.en._rig.drP) o.eyes.push(G.en._rig.drP.eyes) } o.enterTicks = q; o.afterEnter = G.state;
      e.hp = e.hpMax = 9999; G.state = 'cmd'; G.t = 0; let st = 0, was = false, sk = 0, keys = new Set(); const F = Math.round(P.boredS * 60); for (let i = 0; i < F + 900 && G.state === 'cmd'; i++) { tick(); draw(); if (G.bored && !was) st++; was = !!G.bored; sk += (G.strikes || []).length + G.rings.length; if (G.bored && G.en._rig.drP.slip > .9) keys.add('slip') }
      o.bored = { starts: st, strikes: sk, slip: keys.has('slip') };
      G.state = 'cmd'; e.hp = 0; ko(false); let m = 0; while (G.state === 'ko' && m < 600) { tick(); draw(); m++ } for (let i = 0; i < 160; i++) { G.anim++; RIG.img(e, 'n') } const D = e._rig.drP; o.down = { shattered: !!G.ko.shattered, dead: D.dead, eyes: D.eyes, after: G.state } }
    return o });
  /* 赤い騎士（T003・T025）：?new のときだけ骨組みで描く（本気は前の絵のまま）。技ごとに資料集のモーション（atk:技）で動き、
     予告の連撃は握り直しの予告（輪の合図）を出し、どの姿勢でも体のいちばん前は【門のぬしが踏みこんで止まる位置】より前に出ない */
  const rd = await page.evaluate(() => { const o = { used: false, rage: null, bad: [], keys: {}, front: 999, idle: '' };
    const front = () => { const f = RIG.rdFront(G.en); return f == null ? 999 : f };
    for (const mv of ['two', 'swap', 'tri', 'combo4', 'delay', 'thrust', 'feint', 'zan', 'rally']) { closeMenu && closeMenu(); startPractice('red'); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; G.en.hp = G.en.hpMax = 9999; G.en.tn = 3; G.state = 'cmd'; G.t = 20;
      o.used = RIG.on(G.en); for (let i = 0; i < 40; i++) { tick(); draw() } if (mv === 'two') o.idle = G.en._rig && G.en._rig.key;
      G.pmv = mv; startEnemy(); const ks = new Set(); let n = 0; while (G.state === 'enemy' && n < 500) { G.hero.hp = 100; tick(); draw(); ks.add(G.en._rig && G.en._rig.key); if (o.used) o.front = Math.min(o.front, front()); n++ }
      o.keys[mv] = [...ks].filter(k => k && k.startsWith('atk:')).join(' ');
      if (['two', 'swap', 'tri', 'combo4'].includes(mv) && !G.strikes.some(s => s.yokoku)) o.bad.push(mv + ' 予告の印なし') }
    /* 本気（T024）：抜き身の低い正眼（idle2）で立ち、技を振っても体は止まる位置より前に出ない（技のモーションは T026。弐の居合のすれちがいは例外なので数えない） */
    G.pmv = null; G.state = 'cmd'; G.t = 20; G.strikes = []; G.eEnd = null; G.en.rage = true; G.en.roared = true; G.en.p2 = true; G.en.stance = false; o.rage = RIG.on(G.en); for (let i = 0; i < 60; i++) { G.card = null; tick(); draw() } o.idle2 = G.en._rig && G.en._rig.key;
    o.front2 = 999; for (let k = 0; k < 12; k++) { G.state = 'cmd'; G.t = 20; G.en.stance = false; startEnemy(); let n = 0; while (G.state === 'enemy' && n < 600) { G.hero.hp = 100; G.en.hp = 9999; tick(); draw(); if (o.used && G.en.lastMv !== 'iai2') o.front2 = Math.min(o.front2, front()); n++ } }
    /* 本気の技（T026）：どの技も資料集のカード（atk:2…）で動き、弐の居合のほかは体が止まる位置より前に出ない */
    o.r2 = {}; o.front3 = 999; for (const mv of ['iai', 'iai2', 'silent', 'hold', 'holdfeint', 'thrust', 'moon', 'tsubame', 'juji', 'dfeint', 'zan']) { G.state = 'cmd'; G.t = 20; G.strikes = []; G.en.stance = false; for (let i = 0; i < 10; i++) tick();
      G.pmv = mv; startEnemy(); const ks = new Set(); let n = 0; while (G.state === 'enemy' && n < 700) { G.hero.hp = 100; G.en.hp = 9999; tick(); draw(); ks.add(G.en._rig && G.en._rig.key); if (mv !== 'iai2') o.front3 = Math.min(o.front3, front()); n++ }
      o.r2[mv] = [...ks].filter(k => k && k.startsWith('atk:2')).join(' ') } G.pmv = null;
    /* 打ち合い（T028）：赤い騎士と本気は撃の印の姿勢（atk:rl）で動き、打ち返しを受けたあと（lose）は、赤い騎士が片ひざ（kn>0）、本気は一礼 */
    /* 本気になった瞬間の一礼（T029）：咆哮のあいだに一礼の姿勢（bow）が出て、咆哮は22+72F */
    closeMenu && closeMenu(); startPractice('red'); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; G.en.hp = G.en.hpMax = 99999; G.en.rhDone = 1; G.en.rage = true; G.en.p2 = true; G.en.roared = true; G.state = 'roar'; G.t = 0; G.rh = 0; { let nb = 0, last = 0, n = 0; for (; n < 400 && G.state === 'roar'; n++) { tick(); draw(); const R = G.en._rig; if (R && R.key === 'bow') nb++; last = G.t } o.bow = nb + ':' + n; o.bowWant = '0:' + (P.posRedKneel + P.posRedRage - ROAR_HOLD) }
    /* 赤の系統の出現・ひまなとき・咆哮の長さ・撃破（T040）：登場は骨組み（赤い騎士170F・赤い門のぬし160F）、ひまなときは4種、咆哮は本気が【本気の出現の長さ】＋一礼、のまれるは【赤い門のぬしののまれる長さ】（ひざをついて止まる66Fをのぞく）、撃破は砕かない */
    o.t40 = {}; for (const [nm, k, rg, p2] of [['red', 'red', 0, 0], ['red2', 'red', 1, 1], ['f', 'fallen', 0, 0], ['f2', 'fallen', 1, 1]]) { closeMenu && closeMenu(); startPractice(k); G.card = null; G.cards = []; const e = G.en; const en = RIG.enter(e); if (G.enter) G.enter.t = 999; e.rage = !!rg; e.p2 = !!p2; e.roared = true; o.t40[nm] = [en, (RIG.bored(e) || {}).len, RIG.roarEnd(e), RIG.keep(e), RIG.calm(e)].join(','); o.red2Want = '170,240,' + (P.posRedKneel + P.posRedRage - ROAR_HOLD) + ',true,true' }
    o.rl = {}; for (const rg of [false, true]) { closeMenu && closeMenu(); startPractice('red'); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; G.en.hp = G.en.hpMax = 9999; G.en.rage = G.en.roared = rg; G.en.tn = 3; G.state = 'cmd'; G.t = 20; for (let i = 0; i < 40; i++) { tick(); draw() }
      G.pmv = 'rally'; startEnemy(); const ks = new Set(); let kn = 0, fin = 0, front = 999;
      for (let n = 0; n < 1200 && (G.state === 'enemy' || G.uk || n < 30); n++) { G.hero.hp = 100; const s = G.state === 'enemy' && G.strikes.find(s => !s.done && !s.fake && G.et === s.impact - 2); if (s) press(); tick(); draw(); const R = G.en._rig; if (R) ks.add(R.key); if (R && R.key === 'lose' && R.posture) kn = Math.max(kn, R.posture.kn || 0); if (G.uk && G.uk.cx != null) fin = 1 }
      for (let n = 0; n < 120; n++) { tick(); draw(); const R = G.en._rig; if (R && R.key === 'lose' && R.posture) kn = Math.max(kn, R.posture.kn || 0) }
      o.rl[rg ? 'r2' : 'r'] = { keys: [...ks].join(' '), kn, fin } }
    /* 赤い門のぬしの打ち合い（T029）：第一・第二形態とも、撃の印の姿勢（atk:rl）で動き、打ち返しを受けたあと（lose）は片ひざ。触手は体より遅れる（tlDx）。第二形態は本体が片ひざのあいだ映り姿は残心 */
    o.fr = {}; for (const p2 of [false, true]) { closeMenu && closeMenu(); startPractice('fallen'); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; G.en.hp = G.en.hpMax = 9999; G.en.p2 = p2; G.state = 'cmd'; G.t = 20; for (let i = 0; i < 40; i++) { tick(); draw() }
      G.pmv = 'rally'; startEnemy(); const ks = new Set(); let kn = 0, fin = 0, tl = 0, mo = 0; const sg = G.strikes.length;
      for (let n = 0; n < 1400 && (G.state === 'enemy' || G.uk || n < 30); n++) { G.hero.hp = 100; const s = G.state === 'enemy' && G.strikes.find(s => !s.done && !s.fake && G.et === s.impact - 2); if (s) press(); tick(); draw(); const R = G.en._rig; if (R) { ks.add(R.key); tl = Math.max(tl, Math.abs(R.tlDx || 0)); if (R.key === 'lose' && R.posture) kn = Math.max(kn, R.posture.kn || 0) } if (G.uk && G.uk.cx != null) fin = 1 }
      for (let n = 0; n < 120; n++) { tick(); draw(); const R = G.en._rig; if (R && R.key === 'lose' && R.posture) kn = Math.max(kn, R.posture.kn || 0) }
      o.fr[p2 ? 'f2' : 'f'] = { keys: [...ks].join(' '), kn, fin, tl: +tl.toFixed(1) } }
    G.pmv = null; G.en.rage = false; o.lim = HX + P.posRedNear; return o });
  /* 赤い門のぬし（T035・T036）：?new のときだけ骨組み。第一形態は f_idle（idleF）、第二形態は f2_idle（idleF2）で立ち、第二形態だけ水面に映り姿が出る（床より下の点）。
     技を振っても体は止まる位置より前に出ない（技のモーションは T026 で本気と合わせて） */
  const fl = await page.evaluate(() => { const o = { used: false, keys: [], refl: [], front: 999 };
    for (const p2 of [false, true]) { closeMenu && closeMenu(); startPractice('fallen'); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; G.en.hp = G.en.hpMax = 9999; G.en.p2 = p2; G.state = 'cmd'; G.t = 20; o.used = RIG.on(G.en);
      for (let i = 0; i < 40; i++) { G.card = null; tick() } let n = 0; const P0 = window.px; window.px = (x, y, c) => { if (y > FLOOR + 1) n++; return P0(x, y, c) }; draw(); window.px = P0; o.keys.push(G.en._rig ? G.en._rig.key : null); o.refl.push(n);
      for (let k = 0; k < 6; k++) { G.state = 'cmd'; G.t = 20; G.en.stance = false; startEnemy(); let m = 0; while (G.state === 'enemy' && m < 600) { G.hero.hp = 100; G.en.hp = 9999; tick(); draw(); if (o.used) { const f = RIG.rdFront(G.en); if (f != null) o.front = Math.min(o.front, f) } m++ } } }
    o.lim = HX + P.posRedNear;
    /* T027：第一形態は技ごとに資料集の f_* のキーで動き（姿勢の名前が atk:f…）、触手・檻・見抜いたあとの技もエラーなく描く */
    o.mv = [];
    for (const mv of ['cutten', 'sa', 'twin', 'arm', 'reach', 'maw', 'shift', 'iai', 'silent', 'dark', 'dfeint', 'back', 'cage', 'zan', 'zanp', 'see', 'counter']) { closeMenu && closeMenu(); startPractice('fallen'); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; G.en.hp = G.en.hpMax = 9999; G.state = 'cmd'; G.t = 20; for (let i = 0; i < 20; i++) tick();
      dbg.lordMv = mv === 'see' ? 'dfeint' : mv === 'counter' ? 'cutten' : mv === 'zanp' ? 'zan' : mv; if (mv === 'counter') { G.en.stance = true; tick(); cmd(1); for (let i = 0; i < 80 && G.state !== 'enemy'; i++) tick() } else startEnemy();
      const seg = new Set(); let pressed = false; for (let i = 0; i < 600 && G.state === 'enemy'; i++) { G.hero.hp = 100; G.en.hp = 9999; if (mv === 'see' && !pressed) { const f = G.strikes.find(s => s.fake && !s.done); if (f && G.et === f.cue + 4) { press(); pressed = true } } if (mv === 'zanp') { const z = G.strikes.find(s => s.mv === 'zan' && s.done && !s.zp); if (z && G.et === z.impact + 6) press() } tick(); draw(); const k = G.en._rig && G.en._rig.key; if (k && k.startsWith('atk:')) seg.add(k.slice(4)) } dbg.lordMv = null; o.mv.push(mv + ':' + [...seg].join('+')) }
    /* T038：第二形態は技ごとに資料集の f2_* のキーで動き（姿勢の名前が atk:w…）、輪の触手・指・水面の合図・倒れる門もエラーなく描く */
    o.mv2 = [];
    for (const mv of ['four', 'tsubame', 'juji', 'core', 'close', 'mirror', 'reflect', 'dfeint', 'silentiai', 'pulse', 'ring', 'fingers', 'zan', 'zanp', 'see', 'counter']) { closeMenu && closeMenu(); startPractice('fallen'); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; G.en.hp = G.en.hpMax = 9999; G.en.p2 = true; G.en.rage = true; G.state = 'cmd'; G.t = 20; for (let i = 0; i < 20; i++) tick();
      dbg.lordMv = mv === 'see' ? 'dfeint' : mv === 'counter' ? 'four' : mv === 'zanp' ? 'zan' : mv; if (mv === 'counter') { G.en.stance = true; tick(); cmd(1); for (let i = 0; i < 80 && G.state !== 'enemy'; i++) tick() } else startEnemy();
      const seg = new Set(); let pressed = false; for (let i = 0; i < 700 && G.state === 'enemy'; i++) { G.hero.hp = 100; G.en.hp = 9999; if (mv === 'see' && !pressed) { const f = G.strikes.find(s => s.fake && !s.done); if (f && G.et === f.cue + 4) { press(); pressed = true } } if (mv === 'zanp') { const z = G.strikes.find(s => s.mv === 'zan' && s.done && !s.zp); if (z && G.et === z.impact + 6) press() } tick(); draw(); const k = G.en._rig && G.en._rig.key; if (k && k.startsWith('atk:')) seg.add(k.slice(4)) } dbg.lordMv = null; o.mv2.push(mv + ':' + [...seg].join('+')) }
    return o });
  /* イノシシ（T105・T021・T022）：構えから合図まで（後ずさる＋地をかく＋止まる16F）と合図から当たりまで（28・35・41F、大は42F）はありなしで同じ。
     ?new では当たりで牙の先が【イノシシの牙が届く位置】に来る。弾いても目を回さず（ブレイクにしない）、壁に激突して起きて戻るまで敵の番がのびる。
     ひまなときを背を向けた所で打ち切ると、3Fで向き直る（背を向けたまま次へ飛ばない） */
  const br = await page.evaluate(() => { const o = { used: {}, bad: [], tip: [], fs: [] };
    for (const k of ['boar', 'boarM']) { closeMenu && closeMenu(); startPractice(k); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; G.en.hp = G.en.hpMax = 9999; G.en.demo = 0; o.used[k] = RIG.on(G.en);
      for (let n = 0; n < 40; n++) { const L = EN[k].turn(), x = L[0], bk = boarBk(x.back), arr = x.back >= 40 ? (k === 'boarM' ? 42 : 41) : x.back >= 20 ? 35 : 28;
        if (x.pre !== bk + (x.red ? P.pawBoarM : 0) + P.holdBoar || x.cl !== arr) { o.bad.push(`${k} 時刻 back${x.back} pre${x.pre} cl${x.cl}`); break } if (x.red && k !== 'boarM') o.bad.push(k + ' 赤') }
      for (const parry of [false, true]) { G.state = 'cmd'; G.t = 20; G.en.broken = 0; G.en.brk = 0; for (let i = 0; i < 4; i++) tick();
        startEnemy([{ pre: boarPre(0, false), m: 1.3, mv: 'charge', back: 0, cl: 28, ft: 46 }]); const s = G.strikes[0];
        for (let i = 0; i < 400 && G.state === 'enemy'; i++) { G.hero.hp = 100; if (parry && G.et === s.impact - 2) press(); tick(); draw(); if (G.et === s.impact && RIG.on(G.en) && !s.tipSeen && (s.tipSeen = 1)) o.tip.push(RIG.tip(G.en, boarX(), FLOOR).x - HX)
          if (parry && G.et === s.impact + 1 && G.endT < s.impact + boarWallLen()) o.bad.push(k + ' 弾いても番がのびない ' + G.endT) }
        if (parry && (s.res !== 'parry' || G.en.broken)) o.bad.push(k + ' 弾いたあと ' + s.res + ' broken' + G.en.broken) }
      if (o.used[k] && k === 'boar') { G.state = 'cmd'; G.t = 20; G.bored = { at: G.anim, len: RIG.bored(G.en).len, taps: [] }; for (let i = 0; i < 110; i++) { G.card = null; tick(); draw() }
        o.fs.push(G.en._rig.fs); G.bored = null; for (let i = 0; i < 5; i++) { G.card = null; tick(); draw(); o.fs.push(G.en._rig.fs) } } }
    o.lim = P.posBoarTusk; return o });
  /* 撃破が出なおさない（T126）：骨組みで描く敵を、ふつうとパリィで倒して勝ちの画面まで進める。撃破の途中で消えた敵が勝ちの画面でまた描かれたり、
     自前の撃破（RIG.down）の経過が勝ちの画面で巻き戻ったり（撃破の頭の姿と閃光が出なおす）しない */
  const koAgain = await page.evaluate(() => { const bad = [], keys = Object.keys(EN).filter(k => RIG.on(Object.assign({ key: k }, EN[k]))); const od = window.drawEnemy; let drew = 0;
    window.drawEnemy = function () { const a = l.getImageData(0, 0, LW, LH).data; od(); const b = l.getImageData(0, 0, LW, LH).data; let n = 0; for (let i = 0; i < a.length; i += 4) if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2]) n++; drew = n };
    for (const k of keys) for (const parry of [false, true]) { closeMenu && closeMenu(); startPractice(k); G.card = null; G.cards = []; if (G.enter) G.enter.t = 999; G.state = 'cmd'; G.t = 20; for (let i = 0; i < 10; i++) tick();
      if (G.en.phases === 2) G.en.p2 = 1; ko(parry); let hid = 0, lastD = null, n = 0;
      while (n++ < 400) { tick(); drew = 0; draw(); const d = koDownD(), w = G.state !== 'ko';
        if (!w) { hid = drew > 0 ? 0 : hid + 1; if (d != null) lastD = d } else { if (hid >= 3 && drew > 0) { bad.push(`${k}${parry ? '(パリィ)' : ''} 消えたあと ${G.state}${G.t}F に出なおした`); break }
          if (lastD != null && (d == null || d < lastD)) { bad.push(`${k}${parry ? '(パリィ)' : ''} 撃破の経過が ${G.state}${G.t}F で ${lastD}→${d} に戻った`); break } if (G.t > 40) break } } }
    window.drawEnemy = od; return { keys: keys.length, bad } });
  await page.reload(); await page.waitForTimeout(800); await page.evaluate(`window.VSPD=0;window.__T={};window.__snap=${snap.toString()}`);
  const fresh = await page.evaluate(() => { const out = []; for (const [k, tut] of [['shade', 0], [null, 1]]) { if (tut) startTut(tut); else { closeMenu && closeMenu(); startPractice(k) } G.card = null; G.cards = []; if (G.enter) G.enter.t = 999;
      for (let i = 0; i < 12; i++) { G.card = null; G.cards = []; tick(); out.push(window.__snap()) } } return out });
  const reset = { first, same: after.length === fresh.length && after.every((s, i) => s === fresh[i]), bad: after.findIndex((s, i) => s !== fresh[i]), a: after.find((s, i) => s !== fresh[i]), f: fresh.find((s, i) => s !== after[i]) };
  /* 骨組みのエラーは、敵のファイルの何行目かで出る（T132。つないで読み直すので、そのままだと 24r-rig-all.js の行になる）。読むと投げる値を持たせた敵で、わざと起こす */
  const where = await page.evaluate(() => [['key', () => RIG.on({ get key() { throw new Error('t') } })], ['broken', () => RIG.img({ kind: 'samurai', key: 'samurai', get broken() { throw new Error('t') } }, 'n')]].map(([word, f]) => {
    try { f(); return { word, msg: '投げなかった' } } catch (e) { return { word, msg: e.message, joined: /rig-all/.test(e.stack) } } }));
  for (const w of where) { const m = w.msg.match(/（(24r-rig[\w-]*\.js):(\d+)）$/); w.file = m && m[1]; w.ok = !!m && !w.joined && (fs.readFileSync(path.join(dir, 'js', m[1]), 'utf8').split(/\r\n|\r|\n/)[m[2] - 1] || '').includes(w.word) }
  await page.close();
  return { errors, info, auto, late, chain, hero, shots, bored, shade, reset, iai, doll, imp, gk, dr, ld, ld2, koAgain, rd, rl, hy, gt, br, fl, where };
}
const oldR = await run(''), newR = await run('?new');
await browser.close(); srv.close();
const B = newR.bored, boredOk = [B, oldR.bored].every(X => X.has && X.at === X.F && X.starts === 1 && !X.strikes && X.state === 'cmd' && !X.after);/* 門番は T091 から ?new なしでも新しい絵 */
// 影の組は T094 から ?new なしでも新しい絵なので、?new のありなしで同じに動く
const SN = newR.shade, SO = oldR.shade, shOk = S => ['shade', 'shadeM'].every(k => S[k].enter === 110 && S[k].enterTicks === 110 && S[k].afterEnter === 'cmd' && S[k].bored === (k === 'shadeM' ? 180 : 160)
  && S[k].down === 1 && !S[k].shattered && S[k].afterKo === 'win'), shadeOk = shOk(SN) && shOk(SO);
const resetOk = newR.reset.same && oldR.reset.same, iaiOk = ['samurai', 'samuraiM'].every(k => { const N = newR.iai[k], O = oldR.iai[k]; /* 居合の組は T097 から ?new なしでも新しい絵なので、ありなしで同じに動く */return [N, O].every(S => S.used && S.ctr > 0 && S.enter === 130 && S.enterTicks === 130 && S.bored === (k === 'samuraiM' ? 190 : 170) && S.down === 1 && !S.shattered && S.afterKo === 'win') });
/* からくりの組は T100 から ?new なしでも新しい絵なので、ありなしで同じに動く */const dollOk = ['doll', 'dollM'].every(k => [newR.doll[k], oldR.doll[k]].every(S => !S.bad.length && S.turns === 16 && (k === 'doll' || (S.two > 0 && S.rc > 0)))) && [newR, oldR].every(X => X.doll.doll.used && X.doll.dollM.lampF > 300 && ['doll', 'dollM'].every(k => X.doll[k].down === 1 && !X.doll[k].shattered && X.doll[k].afterKo === 'win' && X.doll[k].enter === (k === 'dollM' ? 172 : 152) && X.doll[k].enterTicks === X.doll[k].enter && X.doll[k].afterEnter === 'cmd' && X.doll[k].bored === 200));
/* 小鬼の組は T103 から ?new なしでも新しい絵なので、ありなしで同じに動く */const impOk = ['imp', 'impM'].every(k => [newR.imp[k], oldR.imp[k]].every(X => X.used && X.nat && ['n', 'r', 'k', 'v'].every(t => X.skin[t][0] > 20 && X.skin[t][1] >= 3)
  && X.handF > 200 && X.own && X.enter === 110 && X.enterOk && X.bored === (k === 'impM' ? 210 : 150) && X.down === 1 && !X.shattered && X.afterKo === 'win' && !X.bad.length && X.turns === 24 && (k === 'imp' ? X.big === 0 : X.big > 0 && X.split === X.big)));
/* 黒い門番（T091 から ?new なしでも新しい絵）。時刻はありなしで同じ */const gkOk = [newR.gk, oldR.gk].every(X => X.used && !X.bad.length && X.hid.join() === X.hidWant.join() && X.eyes.join() === '0,1,2,3');
/* 竜（T041。T118 から ?new なしでも新しい絵）：ありなしで同じ。技の時刻もありなしで同じ */const DN = newR.dr; for (const X of [newR.dr, oldR.dr]) X.ms = X.msAll.length ? median(X.msAll) : null; newR.auto.ms = newR.auto.msAll.length ? median(newR.auto.msAll) : null; const drOk = [newR.dr, oldR.dr].every(DN => DN.used && ['n', 'r', 'k', 'v'].every(t => DN.col[t] > 100) && DN.crack > 5 && DN.ms < MSMAX && DN.turns === 30 && DN.enter === 190 && DN.enterTicks === 190 && DN.afterEnter === 'cmd' && DN.eyes[0] === 0 && DN.eyes[DN.eyes.length - 1] === 3 && DN.boredLen === 220 && DN.bored.starts === 1 && !DN.bored.strikes && DN.bored.slip && !DN.down.shattered && DN.down.dead === 1 && DN.down.eyes === 0 && DN.tb.bite >= 4 && DN.tb.tail < 2) && (() => { /* 技の順は乱数で変わるので、同じ技の組み合わせなら時刻が同じかを見る */const key = t => t.replace(/\d+\/\d+/g, ''), O = Object.fromEntries(oldR.dr.times.map(t => [key(t), t])); return DN.times.every(t => !(key(t) in O) || O[key(t)] === t) && DN.times.some(t => key(t) in O) })();
/* 門のぬし（T091 から ?new なしでも新しい絵）。最初の番までは鍵を床に突いて立つ */const ldOk = [newR.ld, oldR.ld].every(X => X.used && !X.bad.length && X.plant === 'plant' && X.near.length >= 4);
/* 暗い門のぬし（T086。T091 から ?new なしでも新しい絵） */const ld2Ok = [newR.ld2, oldR.ld2].every(X => X.used && !X.bad.length && X.threat === 'threat' && X.open === 'B:open');
/* 撃破の出なおし（T126）：?new なしは27体（影・居合・からくり・小鬼・イノシシ・門の系統・赤の系統・竜・三つ首。T118。岩の巨人 T138・ばくだん岩 T142・牙の盗賊 T146・毒キノコ T150・鉄の守り手 T155・夜のコウモリ T159・スライムの群れと金色のスライム T163・足音のゆうれいと鉄ぐつの大ゆうれい T167）、ありはそれに新しい10体のうち骨組みを広げた敵（岩の巨人 T135〜） */const koOk = [newR.koAgain, oldR.koAgain].every(X => !X.bad.length) && oldR.koAgain.keys === KO_OLD && newR.koAgain.keys >= KO_OLD;
/* 赤い騎士（T003・T025・T024。T114 から ?new なしでも同じ）：待機は idle、本気は idle2（抜き身の低い正眼）で、本気の技は資料集のカード（T026）、技はそれぞれのモーション、体は止まる位置より前に出ない */const RN = newR.rd, rdOk = [newR.rd, oldR.rd].every(RN => RN.used && RN.rage === true && RN.idle2 === 'idle2' && RN.front2 >= RN.lim - 2 && Object.entries(RN.r2).every(([m, k]) => k === 'atk:2' + (m === 'zan' ? 'zanp' : m)) && RN.front3 >= RN.lim - 2 && !RN.bad.length && RN.idle === 'idle' && ['two', 'swap', 'tri', 'combo4', 'delay', 'thrust', 'feint', 'zan'].every(m => RN.keys[m].split(' ').includes('atk:' + m)) && RN.keys.rally.length > 0 && RN.front >= RN.lim - 2 && RN.rl.r.keys.includes('atk:rl') && RN.rl.r.keys.includes('lose') && RN.rl.r.kn > 0 && RN.rl.r.fin && RN.rl.r2.keys.includes('atk:rl') && RN.rl.r2.keys.includes('lose') && RN.rl.r2.fin);/* 構えから技へ・パリィされの重ねで1〜2画素ずれる */
/* 打ち合い（T032・T127）：ありなしで同じ。打ち返しを受けて片ひざ */const rlOk = [newR.rl, oldR.rl].every(X => X.rk === 'cut:open cut2:n f:cut2:feint cut:feint cut:last:r' && X.rkB === 'thr:tfeint' && X.fin && X.lose > 10 && X.crx && X.crxHit && X.crush === 28 && X.keys.includes('lose') && X.kn > .7) && [newR, oldR].every(R => R.rd.bow === R.rd.bowWant
  && R.rd.t40.red === '170,180,0,true,true' && R.rd.t40.red2 === R.rd.red2Want && R.rd.t40.f === '160,220,0,true,true' && R.rd.t40.f2 === `160,220,${180 - 66},true,true`);
/* 三つ首（T116。T118 から ?new なしでも新しい絵）：ありなしで同じ */const hyOk = [newR.hy, oldR.hy].every(X => !X.bad.length && X.n === 16) && [newR.hy, oldR.hy].every(X => X.used && X.cues >= 20);
/* 門の系統（T087〜T089・T005・T111。T091 から ?new なしでも同じ）：ブレイクは骨組みで崩れ、斬られると体が押され、ゲームの押し下がりは重ねない。ぬしはほとんど下がらない。ボスは砕けない */const GT = newR.gt, gtOk = [GT, oldR.gt].every(X => ['gateK', 'lord', 'lordB'].every(k => X[k].own && X[k].brk === 'brk' && X[k].push > .3) && X.gateK.push > X.lord.push && X.gEnter === 'enter' && X.lKneel === 'kneelA:1' && X.ko_samuraiB === 'ko:false:false' && X.ko_lordB === 'ko:false:false' && X.ko_gateK === 'ko:false:true' && X.bored === 'bored:1' && X.boredB === 'bored:1' && X.gkTurn === '210:enter:cmd' && X.dm_parry === '46:74:true:100:0.55:0.00:atk' && X.dm_hit === '46:74:true:-100:0.55:0.00:atk' && X.dmh_parry === '-1.57' && X.dmh_hit === '1');
/* 赤の系統のパリィされ・ブレイク・やられ（T030。T114 から ?new なしでも同じ） */const RBP = newR.gt, rbpOk = [newR.gt, oldR.gt].every(RBP => ['red', 'red2', 'f', 'f2'].every(k => { const X = RBP['rbp_' + k]; return X && X.own && X.brk === 'brk' && X.push > .3 && X.cr > 2 && X.hasRx }));
const FDM = newR.gt, fdmOk = [newR.gt, oldR.gt].every(FDM => FDM.fdm_f_parry === '46/74:100:dm:0.37:parry' && FDM.fdm_f_hit === '46/74:-100:dm:0.44:null' && FDM.fdm_f2_parry === '46/74,90/118:100:dm:0.55:parry:32' && FDM.fdm_f2_hit === '46/74,90/118:-100:dm:0.55:null:32' && /^46\/74,90\/118:50:dm:0\.55:guard:32$/.test(FDM.fdm_f2_mix));
/* イノシシ（T105・T021・T022、T106 からは ?new なしでも新しい絵） */const BN = newR.br, brOk = [BN, oldR.br].every(X => !X.bad.length && X.used.boar && X.used.boarM && X.tip.length === 4 && X.tip.every(d => Math.abs(d - X.lim) <= 2) && X.fs[0] < 0 && X.fs.some(f => f > -1 && f < 1) && X.fs[X.fs.length - 1] === 1);
/* 赤い門のぬし（T035・T036。T114 から ?new なしでも同じ。最初の番までは剣を支えに片ひざ〈kneelF〉・水面を見下ろす〈lookF2〉。T206） */const FN = newR.fl, flOk = [newR.fl, oldR.fl].every(FN => FN.mv.every(m => { const [k, v] = m.split(':'); return (k === 'zan' ? v.startsWith('1zan') : v.split('+').includes('f' + k)) }) && FN.mv2.every(m => { const [k, v] = m.split(':'); return v.split('+').includes('w' + (k === 'zan' || k === 'zanp' ? 'zanp' : k)) }) && FN.used && FN.keys[0] === 'kneelF' && FN.keys[1] === 'lookF2' && FN.refl[0] === 0 && FN.refl[1] > 200 && FN.front >= FN.lim - 2);
const whereOk = [newR, oldR].every(R => R.where.every(w => w.ok) && R.where[1].file === '24r-rig-iai.js');
/* 赤い門のぬしの打ち合い（T029）：撃の印の姿勢と片ひざ、触手は体より遅れる（T114 から ?new なしでも同じ） */const frOk = [newR.rd, oldR.rd].every(R => !!R.fr && ['f', 'f2'].every(k => { const X = R.fr[k]; return X && X.keys.includes('atk:rl') && X.keys.includes('lose') && X.kn > .7 && X.fin && X.tl > 1 }));
/* 主人公（T198）：?new のありなしで同じく新しい絵 */const heroOk = [newR.hero, oldR.hero].every(X => X.on && !X.old && X.spell > 0 && X.keys.idle > 0 && X.keys.hit > 0 && X.keys.parry > 0);
/* 遅れて来る技の合図（T379） */const lateOk = [newR.late, oldR.late].every(X => X.n === 24 && !X.bad.length);
/* 練習と実戦の食い違い（T300） */const chainOk = [newR.chain, oldR.chain].every(X => X.n >= 15 && !X.bad.length);
const ok = lateOk && chainOk && heroOk && rbpOk && frOk && fdmOk && whereOk && flOk && brOk && hyOk && gtOk && rdOk && rlOk && koOk && ld2Ok && ldOk && drOk && gkOk && impOk && dollOk && iaiOk && resetOk && shadeOk && !oldR.errors.length && !newR.errors.length && newR.auto.used && oldR.auto.used && newR.auto.ms < MSMAX && boredOk;
console.log(JSON.stringify({ ok, late: lateOk ? 'OK' : [newR.late.bad, oldR.late.bad], chain: chainOk ? 'OK' : newR.chain, hero: heroOk ? 'OK' : [newR.hero, oldR.hero], fr: frOk ? 'OK' : newR.rd.fr, fdm: fdmOk ? 'OK' : Object.fromEntries(Object.entries(FDM).filter(([k]) => k.startsWith('fdm_'))), where: whereOk ? 'OK' : [newR.where, oldR.where], fallen: flOk ? 'OK' : [FN, oldR.fl.used], boar: brOk ? 'OK' : [BN, oldR.br], gate: gtOk || [newR.gt, oldR.gt], rbp: rbpOk ? 'OK' : [newR.gt, oldR.gt].map(X => Object.fromEntries(Object.entries(X).filter(([k]) => k.startsWith('rbp_')))), red: rdOk ? { front: +RN.front.toFixed(1), lim: RN.lim } : [RN, oldR.rd.used], koAgain: koOk || [newR.koAgain, oldR.koAgain], dragon: drOk ? { ms: +DN.ms.toFixed(3), msAll: DN.msAll.map(v => +v.toFixed(3)), msOld: +oldR.dr.ms.toFixed(3) } : [DN, oldR.dr], old: { errors: oldR.errors, used: oldR.auto.used }, new: { errors: newR.errors, used: newR.auto.used, msPerFrame: newR.auto.ms && +newR.auto.ms.toFixed(3), msAll: newR.auto.msAll.map(v => +v.toFixed(3)), msMax: MSMAX, bored: B, iai: iaiOk ? 'OK' : newR.iai, doll: dollOk ? 'OK' : [newR.doll, oldR.doll], imp: impOk ? 'OK' : [newR.imp, oldR.imp], gk: gkOk ? 'OK' : [newR.gk, oldR.gk], ld: ldOk ? 'OK' : [newR.ld, oldR.ld], ld2: ld2Ok ? 'OK' : [newR.ld2, oldR.ld2], rl: rlOk ? 'OK' : [newR.rl, oldR.rl, [newR, oldR].map(R => [R.rd.bow, R.rd.bowWant, R.rd.t40, R.rd.red2Want])], hy: hyOk ? 'OK' : [newR.hy, oldR.hy], reset: resetOk ? 'OK' : newR.reset, shade: shadeOk ? 'OK' : SN }, oldShade: shadeOk ? 'OK' : SO, timing: newR.info.hit2 && newR.info.hit2.strikes }, null, 1));
process.exit(ok ? 0 : 1);
