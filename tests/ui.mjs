// 画面の字の重なりの点検（T343・T344・T345。2026-12-17 Ibuki の「全要素を桜井流で精査」で見つけたもの）。不合格があれば終了コード1。
//   T343 勝ちの字：ランク・ほめ言葉・ごほうびの行が上下に重ならない。行は勝ちの画面のあいだ残る。クリアの帯にかからず、クリアではランクを列に出さない
//   T344 ヒント：自分の番に出たヒントは、読める長さを見せたら敵の番の頭で消える。敵の番を組むときに出たヒントは消えない
//   T345 敵の札：「構え中」などの札と「盾：構え中」が、ブレイクの枠と重ならず、敵の窓（x932）からはみ出さない
//   T350 上の窓：PC とスマホ横持ち（?mob）で、上の窓とまん中・ヒントの字が重ならず、窓の縁をまたがず、画面からはみ出さない。横持ちは字が【横持ちの上の字の倍率】で大きい
// 使い方: node tests/ui.mjs [フォルダ=.]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require(path.join(execSync('npm root -g').toString().trim(), 'playwright')); }
const dir = path.resolve(process.argv[2] || '.');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!f.startsWith(dir) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise(ok => srv.listen(0, ok));
const exe = process.env.CI ? null : ['/usr/bin/google-chrome', '/usr/bin/chromium'].find(fs.existsSync);
const browser = await pw.chromium.launch(exe ? { executablePath: exe } : {});
const page = await browser.newPage({ viewport: { width: 960, height: 600 } }), errors = [];
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
await page.addInitScript(() => { let s = 12345; Math.random = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); });
await page.goto(`http://127.0.0.1:${srv.address().port}/`); await page.waitForTimeout(800);
const R = await page.evaluate(() => {
  window.VSPD = 0; const bad = [];
  const step = n => { for (let i = 0; i < n; i++) { tick(); draw() } };
  // T343：覚悟1の周の、ふつうの敵・中ボス・金色のスライム・竜（クリア）を、ランクSとAで勝たせる
  const want = ['bat', 'shadeM', 'gslime', 'samuraiM', 'dragon'];
  for (const key of want) for (const [hurt, parry] of [[0, 5], [20, 2], [40, 0]]) {
    newRun(1); let i = G.order.indexOf(key); if (i < 0) { G.order[0] = key; i = 0 }
    startBattle(i); G.card = null; G.banner = null; G.bs.hurt = hurt; G.bs.parry = parry; G.en.hp = 0; win(); step(40);
    const rows = G.txt.filter(t => t.row); if (rows.length < 1 && G.state !== 'clear') bad.push(`T343 ${key}：勝ちの字の行がない`);
    if (G.state === 'clear' && rows.some(t => /^ランク/.test(t.s))) bad.push(`T343 ${key}：クリアなのに列にランクがある（結果の画面で判を押す）`);
    const shown = rows.filter(t => t.box);
    for (let j = 1; j < shown.length; j++) if (shown[j].box[0] < shown[j - 1].box[1]) bad.push(`T343 ${key} ${hurt}/${parry}：「${shown[j - 1].s}」と「${shown[j].s}」が重なる ${shown[j - 1].box}/${shown[j].box}`);
    if (G.state === 'clear') { const bt = 250 - Math.round(118 * Math.min(UIS, 1.6)) / 2; shown.filter(t => t.box[1] > bt && G.txt.includes(t)).forEach(t => { if (t.t >= (t.d || 0)) bad.push(`T343 ${key}：「${t.s}」がクリアの帯にかかる`) }) }
    if (G.state === 'win') { step(P.autoNextF - 41); if (G.state === 'win' && !G.txt.some(t => t.row && /^ランク/.test(t.s))) bad.push(`T343 ${key}：勝ちの画面のあいだにランクが消える`) }
  }
  // T344：自分の番のヒントは敵の番の頭で消える（読める長さのあと）。敵の番を組むときのヒントは残る
  newRun(1); startBattle(0); G.card = null; G.banner = null; G.en.hp = G.en.hpMax = 9999;
  tip('剣が光ったら、当たる少し手前で A を押すと「追撃」', 170); const at = G.anim; step(120); startEnemy();
  if (G.state === 'enemy') { if (!G.tipBox || G.tipBox.t > P.tipFadeF) bad.push(`T344 前の番のヒントが敵の番に残る（あと ${G.tipBox && G.tipBox.t}F）`) } else bad.push('T344 敵の番にならない ' + G.state);
  newRun(1); startBattle(0); G.card = null; G.en.hp = G.en.hpMax = 9999; tip('ささやき　光が消える　音と構えで読もう', 170); startEnemy();
  if (!G.tipBox || G.tipBox.t < 100) bad.push('T344 敵の番を組むときのヒントが消された');
  newRun(1); startBattle(0); G.card = null; G.en.hp = G.en.hpMax = 9999; tip('剣が光ったら、当たる少し手前で A を押すと「追撃」', 170); step(10); startEnemy();
  const need = Math.max(P.tipReadMinF, 23 * P.tipReadPerF) - 10; if (!G.tipBox || G.tipBox.t < need - 1) bad.push(`T344 読める長さの前にヒントが消えた（あと ${G.tipBox && G.tipBox.t}F、要る ${need}F）`);
  // T346：追撃の一言は「たたかう」を選んだ直後（光る前）に出る
  { const keep = dbg.all; dbg.all = true; newRun(1); startBattle(0); G.card = null; G.banner = null; G.tipBox = null; G.en.hp = G.en.hpMax = 9999; delete TIPS.chase; G.state = 'cmd'; cmd(1);
    let seen = -1; for (let i = 0; i < 60 && G.state === 'hero'; i++) { step(1); if (G.tipBox && /追撃/.test(G.tipBox.s)) { seen = G.act ? G.act.t : 99; break } }
    if (seen < 0) bad.push('T346 たたかうを選んでも追撃の一言が出ない'); else if (G.act && seen >= G.act.C) bad.push(`T346 追撃の一言が光ってから出る（t=${seen}、光るのは ${G.act.C}）`);
    dbg.all = keep }
  // T347：パリィの光が続いても、明るい画面の光は1秒（60F）に上限まで
  { newRun(1); startBattle(0); G.card = null; G.banner = null; G.flH = []; const lit = [];
    for (let f = 0; f < 180; f++) { if (f % 12 === 0) flash(['#ffffff', '#000000', '#c8f6ff', '#000000']); draw(); const c = flNow(); if (c && flLum(c) > P.flashLum) lit.push(G.anim); tick() }
    for (const a of lit) { const n = lit.filter(b => b >= a && b < a + P.flashWinF).length; if (n > P.flashCap) { bad.push(`T347 明るい画面の光が ${P.flashWinF}F に ${n} 回`); break } }
    if (!lit.length) bad.push('T347 画面の光がまったく出ない');
    newRun(1); startBattle(0); G.flH = []; flash(['#ffffff', '#000000']); draw(); if (flNow() !== '#ffffff') bad.push('T347 間の空いた一度目の光が消えた') }
  // T345：札とブレイクの枠
  const tags = [];
  for (const [key, set] of [['dollM', e => { e.wind = 4 }], ['bomb', e => { e.fuse = 3 }], ['samuraiM', e => { e.stance = 1; e.shield = 1; e.guardUp = 1 }], ['gslime', e => { e.flee = 9 }]]) {
    newRun(1); let i = G.order.indexOf(key); if (i < 0) { G.order[1] = key; i = 1 } startBattle(i); G.card = null; set(G.en);
    const L = hudTags(G.en, has('brk') && G.mode !== 'tut'), boxEnd = 732 + breakNeed() * 20 - 4;
    if (!L) { bad.push('T345 ' + key + '：札が出ない'); continue }
    tags.push([key, L.x0, Math.round(L.x1), L.fs]);
    if (L.x0 < boxEnd + 4) bad.push(`T345 ${key}：札がブレイクの枠に重なる（${L.x0} < ${boxEnd}）`);
    if (L.x1 > 934) bad.push(`T345 ${key}：札が窓からはみ出す（${L.x1}）`);
  }
  return { bad, tags };
});
// T350：上の窓の字を集めて、重なり・窓の縁・画面の外を見る。PC（いまのページ）とスマホ横持ち（?mob）の両方で
const hudCheck = () => {
  window.VSPD = 0; const bad = [], seen = [];
  const step = n => { for (let i = 0; i < n; i++) { tick(); draw() } };
  const grab = () => { const T = [], f0 = c.fillText; c.fillText = function (s, x, y) { const m = c.getTransform(), w = c.measureText(s).width, fs = parseFloat(c.font), al = c.textAlign;
      const l = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x; T.push({ s: String(s), fs: fs * m.d, b: [m.a * l + m.e, m.d * (y - fs * .8) + m.f, m.a * (l + w) + m.e, m.d * (y + fs * .2) + m.f] }); return f0.call(this, s, x, y) };
    try { drawHUD() } finally { c.fillText = f0 } return T };
  const cases = [['dollM', e => { e.wind = 4; e.brk = 2 }], ['samuraiM', e => { e.stance = 1; e.shield = 1; e.guardUp = 1 }], ['gslime', e => { e.flee = 9 }], ['bomb', e => { e.fuse = 3 }], ['dragon', e => { }]];
  const runs = [];
  for (const [key, set] of cases) runs.push([key, () => { dbg.all = true; newRun(1); let i = G.order.indexOf(key); if (i < 0) { G.order[1] = key; i = 1 } startBattle(i); G.card = null; G.banner = null; set(G.en); G.hero.psn = 3; G.hero.mk = 250 }]);
  runs.push(['れんしゅう', () => { PMV = 'dmagic2'; startPractice('red'); PMV = null }]);
  runs.push(['チュートリアル', () => { startTut(TUT.length - 1) }]);
  for (const [name, setup] of runs) for (const st of ['cmd', 'enemy']) {
    setup(); step(2); G.state = st; G.tipBox = null; tip('剣が光ったら、当たる少し手前で A を押すと「追撃」'); G.tipBox && (G.tipBox.t = 30); draw();
    const g = hudGeo(), T = grab(), Pn = [[g.xL, g.y, g.xL + g.W * g.S, g.bot], [g.xR, g.y, g.xR + g.W * g.S, g.bot]], tag = `T350 ${MOB ? '横持ち' : 'PC'} ${name} ${st}`;
    const hit = (a, b) => a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1, inside = (a, b) => a[0] >= b[0] - 1 && a[2] <= b[2] + 1 && a[1] >= b[1] - 1 && a[3] <= b[3] + 1;
    for (const t of T) { if (t.b[0] < 0 || t.b[2] > 960) bad.push(`${tag}：「${t.s}」が画面の外（${t.b.map(Math.round)}）`);
      for (const p of Pn) if (hit(t.b, p) && !inside(t.b, p)) bad.push(`${tag}：「${t.s}」が窓の縁をまたぐ`) }
    for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) if (hit(T[i].b, T[j].b)) bad.push(`${tag}：「${T[i].s}」と「${T[j].s}」が重なる`);
    if (G.tipBox && G.tipBot - 40 * g.S < g.bot - 1) bad.push(`${tag}：ヒントの枠が上の窓にかかる`);
    const hp = T.find(t => t.s.startsWith('騎士'));if (!hp) bad.push(`${tag}：騎士のHPの字がない`); else if (hp.fs < 16 * g.S - .5) bad.push(`${tag}：騎士のHPの字が小さい（${hp.fs}）`);
    seen.push([name, st, Math.round(Math.min(...T.map(t => t.fs)))]) }
  return { bad, seen, mob: MOB, S: hudGeo().S };
};
const H1 = await page.evaluate(hudCheck);
const pm = await browser.newPage({ viewport: { width: 960, height: 600 } });
pm.on('pageerror', e => errors.push('pageerror(?mob): ' + e.message));
await pm.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
await pm.addInitScript(() => { let s = 12345; Math.random = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); });
await pm.goto(`http://127.0.0.1:${srv.address().port}/?mob`); await pm.waitForTimeout(800);
const H2 = await pm.evaluate(hudCheck);
if (!H2.mob || H2.S <= 1) R.bad.push('T350 ?mob で横持ちの大きさにならない');
R.bad.push(...H1.bad, ...H2.bad);
await browser.close(); srv.close();
const ok = !R.bad.length && !errors.length;
console.log(JSON.stringify({ ok, bad: R.bad, errors: errors.slice(0, 5), tags: R.tags, hudPC: H1.seen, hudMob: H2.seen }, null, 1));
process.exit(ok ? 0 : 1);
