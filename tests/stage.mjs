// ステージの背景の点検（design/stages.md の「背景の約束」2・3。計算は design/v2/audit_stage.py と同じ）。
// 覚悟の段ごとに、その段の本番に出る敵を背景の前に立たせて測る。不合格があれば終了コード1。
//   輪郭の差：敵のふちの画素と、すぐ外の背景の L* の差（待機4コマの平均）が 14 以上
//   合図の余白：合図が出る所（x 70〜215、y 12〜105）の背景のいちばん明るい L* が、合図の一番暗い色より 14 以上暗い
// 影の組（影の剣士・うそつきの影）の床の尾（床の線から上2行）は、床にある影で輪郭ではないので数えない（soak.mjs の床の点検と同じ）。
//   資料集の点検はキャンバスの中だけなので尾が短いが、ゲームでは尾が画面の端まで続き、床に溶けて差を下げるため（T094）。
// 幽霊は「見えにくい敵」として半透明に作ってある（待機の不透明度 0.32）ので、輪郭の差は測るが合否には入れない。
// 門番・黒い門番・門のぬしは、専用のステージ（js/25s-stage.js の STAGE2、T090）の前で測る。門のぬしは第二形態（大門の間〈開きかけ〉）も測る。
//   大門の間は背景の約束2の例外で、輪郭の差は 9 以上でよい（design/stages.md、audit_stage.py の AUD.ex）。
// 門前（くらやみの竜、覚悟1〜4）・門前（三つ首、覚悟2・3）は、竜・三つ首を置いて測る（T117）。
// 誓いの間・誓いの間（本気）・誓いの間（赤い騎士のあと）・穴の底・穴の底（第二形態）は、赤の系統を置いて測る（T113）。赤の骨組みは ?new だけなので、旧い絵と ?new の両方で測る。
//   誓いの間（赤い騎士のあと）は敵がいないので、合図の余白だけを見る（資料集と同じ、倒して90F＝光が細くなる途中）。
// 使い方: node tests/stage.mjs [フォルダ=.]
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
const AUD = { edge: 14, edgeLord: 9, cue: 14, skip: /^ghost/ };
const measure = ({ edge, edgeLord, cue, skip, special }) => {
  window.VSPD = 0; try { closeMenu() } catch (e) {}
  const W = LW, H = LH, Ls = c => STAGE.lstar(c), re = new RegExp(skip);
  const cueL = Math.min(...['#ffffff', '#ff4040', '#ffd040', '#b060ff'].map(h => Ls(STAGE.rgb(h))));
  const rows = [];
  for (let K = 0; K < (special ? 0 : 5); K++) {
    const keys = new Set();
    for (let i = 0; i < 200; i++) makeOrder(K).forEach(k => keys.add(k));/* その段の本番に出うる敵（ならくの竜のあとは門のぬし） */
    for (const key0 of keys) for (const B of key0 === 'lord' ? [0, 1] : [0]) {
      RM2 = freshMods(); G = baseG(); G.K = K; G.Kmin = K; G.order = [key0]; G.runLen = 1; startBattle(0, false);
      G.state = 'cmd'; G.enter = null; G.card = null; G.cards = [];
      if (B) { const en = G.en; en.form = 'B'; en.lit = true; en.p2 = true; en.roared = true }
      const st = STAGE2.pick(), S = st ? STAGE2.get(st) : STAGE.get(K), bg = S.C, need = st && st.startsWith('lord') ? edgeLord : edge;
      let e = 0, n = 0; const yMax = G.en.kind === 'shade' ? FLOOR - 2 : H - 1;
      for (const a of [0, 24, 48, 72]) {
        G.anim = a; l.clearRect(0, 0, W, H); drawEnemy();
        const d = l.getImageData(0, 0, W, H).data, isF = i => d[i * 4 + 3] >= 128,
          fc = i => { const al = d[i * 4 + 3] / 255; return [0, 1, 2].map(c => d[i * 4 + c] * al + bg[i][c] * (1 - al)) };
        let se = 0, ne = 0;
        for (let y = 1; y < yMax; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; if (!isF(i)) continue;
          for (const j of [i - 1, i + 1, i - W, i + W]) if (!isF(j)) { se += Math.abs(Ls(fc(i)) - Ls(bg[j])); ne++ } }
        e += ne ? se / ne : 0; n++;
      }
      const key = G.en.key, ed = e / n, ex = re.test(key);
      rows.push({ K, key: key + (B ? '（第二形態）' : ''), st, edge: +ed.toFixed(1), zone: +S.zmax.toFixed(1), margin: +(cueL - S.zmax).toFixed(1), ex, ok: ex || (ed >= need && cueL - S.zmax >= cue) });
    }
  }
  /* 赤の系統の専用ステージ（T113）：[敵, 状態, 呼び名] */
  /* 門前・門前（三つ首）（T117）：竜は覚悟1〜4、三つ首は覚悟2・3。三つ首の骨組みは ?new だけなので、赤の系統と同じく旧い絵と ?new の両方で測る */
  if (special) for (const [key0, mode, KK = 4] of [['red', ''], ['red', 'rage'], ['red', 'end'], ['fallen', ''], ['fallen', 'p2'], ['dragon', '', 1], ['dragon', '', 2], ['dragon', '', 3], ['dragon', '', 4], ['hydra', '', 2], ['hydra', '', 3]]) {
    RM2 = freshMods(); G = baseG(); G.K = KK; G.Kmin = KK; G.order = [key0]; G.runLen = 1; startBattle(0, false);
    G.state = 'cmd'; G.enter = null; G.card = null; G.cards = [];
    const en = G.en;
    if (mode === 'rage') { en.rage = true; en.roared = true }
    if (mode === 'p2') { en.p2 = true; en.rage = true; en.roared = true }
    if (mode === 'end') { en.rage = true; en.roared = true; G.state = 'hole'; G.t = 90 }  // 誓いの間の暗転は本気を倒したあとだけ（T196）
    const st = STAGE2.pick(); if (!st) continue;/* 旧い絵の竜・三つ首は門前を使わない（T117。T118 まで） */
    const S = STAGE2.get(st), bg = S.C;
    let e = 0, n = 0;
    for (const a of [0, 24, 48, 72]) {
      if (mode === 'end') break;
      G.anim = a; l.clearRect(0, 0, W, H); drawEnemy();
      const d = l.getImageData(0, 0, W, H).data, isF = i => d[i * 4 + 3] >= 128,
        fc = i => { const al = d[i * 4 + 3] / 255; return [0, 1, 2].map(c => d[i * 4 + c] * al + bg[i][c] * (1 - al)) };
      let se = 0, ne = 0;
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; if (!isF(i)) continue;
        for (const j of [i - 1, i + 1, i - W, i + W]) if (!isF(j)) { se += Math.abs(Ls(fc(i)) - Ls(bg[j])); ne++ } }
      e += ne ? se / ne : 0; n++;
    }
    const ed = n ? e / n : null;
    rows.push({ K: KK, key: key0 + (mode ? `（${mode}）` : '') + (KK !== 4 ? `・覚悟${KK}` : ''), st, edge: ed == null ? '—' : +ed.toFixed(1), zone: +S.zmax.toFixed(1), margin: +(cueL - S.zmax).toFixed(1), ex: false, ok: (ed == null || ed >= edge) && cueL - S.zmax >= cue });
  }
  return rows;
};
const arg = { edge: AUD.edge, edgeLord: AUD.edgeLord, cue: AUD.cue, skip: AUD.skip.source };
const res = await page.evaluate(measure, arg);
const res2 = await page.evaluate(measure, Object.assign({ special: true }, arg));
await page.goto(`http://127.0.0.1:${srv.address().port}/?new`); await page.waitForTimeout(800);
const res3 = await page.evaluate(measure, Object.assign({ special: true }, arg));
await browser.close(); srv.close();
let bad = 0;
for (let K = 0; K < 5; K++) {
  const R = res.filter(r => r.K === K), M = R.filter(r => !r.st), A = M.filter(r => !r.ex), min = A.reduce((m, r) => r.edge < m.edge ? r : m, A[0]);
  console.log(`覚悟${K}  真ん中の背景の最大 L* ${M[0].zone}（合図の余白 ${M[0].margin}）  輪郭の差のいちばん低い敵 ${min.key} ${min.edge}`);
  for (const r of R.filter(r => r.st)) console.log(`    専用ステージ ${r.st}：${r.key} 輪郭の差 ${r.edge}、最大 L* ${r.zone}（合図の余白 ${r.margin}）`);
  for (const r of R) if (!r.ok) { bad++; console.log(`  × ${r.key} 輪郭の差 ${r.edge}`) }
  const g = R.filter(r => r.ex); if (g.length) console.log(`    （合否の外：${g.map(r => `${r.key} ${r.edge}`).join('、')}）`);
}
for (const [label, rs] of [['旧い絵', res2], ['?new', res3]]) {
  console.log(`赤の系統・竜・三つ首の専用ステージ（${label}）`);
  for (const r of rs) { console.log(`    ${r.st}：${r.key} 輪郭の差 ${r.edge}、最大 L* ${r.zone}（合図の余白 ${r.margin}）`); if (!r.ok) { bad++; console.log(`  × ${r.key} 輪郭の差 ${r.edge}`) } }
}
if (errors.length) { console.log(errors.join('\n')); bad++ }
console.log(`${res.length + res2.length + res3.length}組のうち不合格 ${bad}（輪郭の差 ${AUD.edge} 以上〈大門の間は ${AUD.edgeLord} 以上〉、合図の余白 ${AUD.cue} 以上で合格）`);
process.exit(bad ? 1 : 0);
