// 道場・ビューア・演出くらべ・音の試聴の4ページが、エラーなく動くかを確かめる。
// 使い方: node tests/pages.mjs [フォルダ=.] [スクショの保存先フォルダ]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require(path.join(execSync('npm root -g').toString().trim(), 'playwright')); }
const dir = path.resolve(process.argv[2] || '.'), shots = process.argv[3];
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!f.startsWith(dir) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise(ok => srv.listen(0, ok));
const exe = process.env.CI ? null : ['/usr/bin/google-chrome', '/usr/bin/chromium'].find(fs.existsSync);
const browser = await pw.chromium.launch(Object.assign({ args: ['--autoplay-policy=no-user-gesture-required'] }, exe ? { executablePath: exe } : {}));/* 試聴で音の仕組みを動かすため */
// 各ページで「動いている」ことを示す値を、時間をおいて2回読む。変わっていれば動いている
const PROBE = {
  'rally.html':  'document.querySelector("#ov")&&document.querySelector("#ov").textContent.includes("打ち合い")',
  'viewer.html': 'window.G_&&G_().en&&[G_().en.name,G_().state,G_().et,G_().anim,V_.wait].join("|")',
  'ukprev.html': 'window.UKT&&UKT()+"|"+performance.now()',
  // 試聴：タイトルの曲を押して、曲を書き進めていること（書いたサンプル数が増える）を見る。音が出せない環境でも、エラーが出ないこと
  'sound.html':  'typeof MUS==="object"&&!!document.querySelector("#sndbar")&&(MUS.decks.length?MUS.decks[MUS.decks.length-1].pl.samp:"-")+"|"+performance.now()',
};
let ok = true; const out = {};
for (const [page, probe] of Object.entries(PROBE)) {
  const p = await browser.newPage({ viewport: { width: 1280, height: 800 } }); const errors = [];
  p.on('pageerror', e => errors.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  await p.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await p.goto(`http://127.0.0.1:${srv.address().port}/${page}`); await p.waitForTimeout(1500);
  if (page === 'viewer.html') { await p.click('#vRe'); await p.waitForTimeout(500); }  // ビューアは操作するまで止まっている（元からの仕様）
  if (page === 'sound.html') { await p.click('[data-song="title"]'); await p.waitForTimeout(800); }
  const a = await p.evaluate(probe); await p.waitForTimeout(1500); const b = await p.evaluate(probe);
  if (shots) await p.screenshot({ path: path.join(shots, page.replace('.html', '.png')) });
  const good = errors.length === 0 && !!a && (page === 'rally.html' || a !== b);
  out[page] = { good, errors: errors.slice(0, 5), a, b }; ok &&= good; await p.close();
}
/* 音の試聴を iPhone の幅（390×844）で：曲のボタンを1つずつ画面に出して押し、指の下にそのボタンがあること・その曲に切りかわって書き進むことを見る（2026-12-17。メインテーマしか鳴らなかった） */
{ const p = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); const errors = [];
  p.on('pageerror', e => errors.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  await p.goto(`http://127.0.0.1:${srv.address().port}/sound.html`); await p.waitForTimeout(800);
  const btns = await p.evaluate(() => [...document.querySelectorAll('[data-song]')].map(b => [b.dataset.song, b.dataset.o]));
  const bad = [];
  for (const [n, o] of btns) {
    const sel = `[data-song="${n}"][data-o='${o}']`, b = p.locator(sel); await b.scrollIntoViewIfNeeded();
    const hit = await p.evaluate(s => { const e = document.querySelector(s), r = e.getBoundingClientRect(); return r.width >= 40 && r.height >= 40 && document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === e; }, sel);
    if (!hit) bad.push(n + o + '：指の下にボタンがない');
    await b.tap(); await p.waitForTimeout(700); const s0 = await p.evaluate(() => MUS.key + '|' + (MUS.decks.length ? MUS.decks[MUS.decks.length - 1].pl.samp : -1));
    await p.waitForTimeout(700); const s1 = await p.evaluate(() => MUS.key + '|' + (MUS.decks.length ? MUS.decks[MUS.decks.length - 1].pl.samp : -1));
    if (!s0.startsWith(n + o + '|')) bad.push(n + o + '：押しても切りかわらない（' + s0 + '）');
    else if (s0 === s1) bad.push(n + o + '：曲が書き進まない');
  }
  const wide = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
  if (wide) bad.push('横にはみ出している');
  if (shots) await p.screenshot({ path: path.join(shots, 'sound_390.png'), fullPage: true });
  /* 出現の長さの写し（pages/sound.js の SND_APPEAR_LEN）が本体の RIG.enter と同じか */
  const q = await browser.newPage(); await q.goto(`http://127.0.0.1:${srv.address().port}/index.html`); await q.waitForTimeout(800);
  const LEN = JSON.parse(fs.readFileSync(path.join(dir, 'pages/sound.js'), 'utf8').match(/SND_APPEAR_LEN=(\{[\s\S]*?\});/)[1].replace(/([a-zA-Z]+):/g, '"$1":'));
  const real = await q.evaluate(L => Object.keys(L).filter(k => k !== 'samuraiB').map(k => [k, RIG.enter(Object.assign({}, EN[k] || {}, { key: k, swarm: 3 }))]), LEN);
  for (const [k, n] of real) if (n && n !== LEN[k]) bad.push(`出現の長さ ${k}：本体 ${n}、試聴 ${LEN[k]}`);
  await q.close();
  const good = errors.length === 0 && bad.length === 0 && btns.length >= 20;
  out['sound.html（390幅）'] = { good, errors: errors.slice(0, 5), bad: bad.slice(0, 10), songs: btns.length }; ok &&= good; await p.close();
}
await browser.close(); srv.close(); console.log(JSON.stringify(out, null, 1)); process.exit(ok ? 0 : 1);
