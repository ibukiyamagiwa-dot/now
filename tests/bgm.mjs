// BGM のつなぎ方と大きさの点検（bgm タスク。Ibuki「一戦一戦のテンポ感がすごくいいから何度もbgmを最初から聞き直したり、bgmの切り替えが激しすぎる
// ／bgmの音量がデカすぎる／予兆や足音など パリィタイミングに関わるような音が埋もれてはいけない」）。ブラウザは使わない。
// 見ること：
//  ①ザコ戦どうしは曲が切れない（倒れる・勝ち・選ぶ・次のザコが出てくる間も、新しい曲を始めない）
//  ②中ボスのあとザコ戦へ戻ったら、ザコの曲を頭からではなく、前に離れた所の続き（4小節の区切り）から鳴らす
//  ③敵の番・たたかうの間は下げ、合図の音で、その場でさらに下げ、当たり（＋6F）までは戻さない。曲が急に動くのは合図の音の頭で下げるときだけ
//  ④合図の音（予兆・足音・拍など）は、いちばん大きい戦いの曲より、スマホのスピーカーで出る帯域（400Hz より上）で 6dB 以上大きい
//     （敵の番の層の出し入れ・【BGMの大きさの基準】・【予兆の間のBGM】・【合図の音の直後のBGM】をかけたあとの曲の上位10%の大きさと、合図の音の最大を比べる。
//      2022-11-02「重要度で効果音のバランスを取る」・2022-12-28「いろんな環境で聞き比べ」）
//  ⑦ボスの敵の番・HPが少ないときの曲の鼓動は、攻撃の構え〜当たり（＋6F）と、拍を数える攻撃の間は鳴らさない（T342）
//  ⑧パリィの音は続くたびに上がり、上限で止まる。戦いの中で遅らせて鳴らす音は setTimeout（実時間）でなく sfxAt（ゲームの時間）で鳴らす（T349）
//  ⑨金色のスライムの音（ぴょこ・ぷるっ・しずくが届く）は、撃破と逃げの節目を越えたときに一度ずつ鳴り、予兆の音（2600Hz の三角波）と音色・高さが紛れない（T355）
//  ⑥打ち合いの間は曲・刻み・鼓動を引いてほぼ無音にし、環境音も床だけにする。終わったら曲は続きから戻る（Ibuki「打ち合い」）
//  ⑤試聴ページ（sound.html。tools/build_pages.py が台帳から数値を入れて作る）の BGM の数値が、台帳（js/01-params.js）の初期値と同じ
// 使い方: node tests/bgm.mjs [フォルダ=.]
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm';
const dir = path.resolve(process.argv[2] || '.'), bad = [], say = (...a) => console.log(...a), ng = m => { bad.push(m); say('NG', m) };
const read = f => fs.readFileSync(path.join(dir, f), 'utf8');
/* 台帳の初期値 */
const P = {}; for (const m of read('js/01-params.js').matchAll(/\{k:'(\w+)',n:'[^']*',v:(-?[\d.]+)/g)) P[m[1]] = +m[2];
/* ---- ブラウザの音の部品のまね（数値の行き先だけを覚える） ---- */
const SR = 8000;
const param = v => ({ value: v, setTargetAtTime(x, t, tc) { this.value = x; this.tc = tc }, setValueAtTime(x) { this.value = x }, linearRampToValueAtTime(x) { this.value = x }, exponentialRampToValueAtTime(x) { this.value = x } });
const node = o => Object.assign({ connect: t => t || {}, disconnect() {} }, o);
const AC = { state: 'running', sampleRate: SR, currentTime: 0, destination: node({}),
  createGain: () => node({ gain: param(1) }), createDynamicsCompressor: () => node({ threshold: param(0), knee: param(0), ratio: param(1), attack: param(0), release: param(0) }),
  createConvolver: () => node({}), createBiquadFilter: () => node({ frequency: param(0), Q: param(1), type: '' }),
  createOscillator: () => node({ frequency: param(0), type: '', start() {}, stop() {} }),
  createBuffer: (c, n) => { const d = [...Array(c)].map(() => new Float32Array(n)); return { getChannelData: i => d[i], copyToChannel: (a, i) => d[i].set(a) } },
  createBufferSource: () => node({ buffer: null, start() {} }) };
const ctx = { console, Math, Float32Array, JSON, Object, Array, Set, Infinity, isFinite, module: { exports: {} }, window: {}, AC, P, CFG: { bgm: 5, vol: 7 }, DUCK: 0, MENU: null, G: null,
  STAGE: { nowK: () => ctx.G && ctx.G.K != null ? ctx.G.K : 1 }, ambTick() {} };
vm.createContext(ctx);
for (const f of ['js/11m-music.js', 'js/11s-songs.js']) vm.runInContext(read(f), ctx, { filename: f });
vm.runInContext('var MUS_=MUS', ctx);
const MUS = vm.runInContext('MUS', ctx), MZ = vm.runInContext('MZ', ctx);
const tick = () => vm.runInContext('bgmTick()', ctx);
const deck = () => MUS.decks.filter(D => D.die === Infinity).pop();
/* ---- ①② たびの流れをまねて、毎フレーム bgmTick を呼ぶ ---- */
const G = ctx.G = { mode: 'title', state: 'title', t: 0, K: 1, en: null, hero: { hp: 100, max: 100 }, strikes: null, et: 0 };
const frames = (n, f) => { for (let i = 0; i < n; i++) { G.t++; G.et++; if (f) f(i); AC.currentTime += 1 / 60; tick() } };
const zako = { key: 'slime' }, mid = { key: 'golem', mid: 1 };
let made = 0; const count = () => { const n = MUS.decks.length; return () => { const c = MUS.decks.filter(D => !D.seen).length; MUS.decks.forEach(D => D.seen = 1); return c } };
const fresh = count(); fresh();
function battle(e, secs) {
  G.en = e; G.state = 'enter'; G.t = 0; G.enter = { t: 0 }; frames(130, () => G.enter.t++);
  G.state = 'cmd'; frames(Math.round(secs * 30));
  G.state = 'enemy'; G.et = 0; G.strikes = [{ start: 10, cue: 40, impact: 68, done: false }]; frames(Math.round(secs * 30), i => { if (G.et > 80) G.strikes[0].done = true });
  G.strikes = null; G.state = 'ko'; frames(40); G.state = 'dying'; frames(30); G.state = 'win'; G.t = 0; frames(70); G.state = 'pick'; frames(60);
}
tick(); G.mode = 'run'; G.state = 'enter'; fresh();
battle(zako, 8); const f1 = fresh();
const d1 = deck(); if (!d1 || d1.w.n !== 'field') ng('ザコ戦の曲が鳴っていない');
battle(zako, 8); battle(zako, 8); const f2 = fresh();
if (f2) ng(`ザコ戦どうしで曲が ${f2} 回始め直された（止めずにつなぐはず）`); else say('OK ザコ戦3つのあいだ、ザコの曲は一度も始め直さない');
if (deck() !== d1) ng('ザコ戦どうしで曲の流れが変わった');
const barLeft = vm.runInContext('musBarNow', ctx)(d1, AC.currentTime);
battle(mid, 10); const f3 = fresh();
if (!MUS.decks.some(D => D.w.n === 'mid')) ng('中ボスの曲に切りかわらない'); else say('OK 中ボスでは中ボスの曲に切りかわる（切りかえは場面が変わるときだけ）', f3, '回');
battle(zako, 6); const d2 = deck();
if (!d2 || d2.w.n !== 'field') ng('中ボスのあと、ザコの曲に戻らない');
else { const L = d2.C.loop.len / d2.C.bar, start = Math.round(-d2.pl.base / (d2.C.bar * d2.pl.spb));
  if (!d2.pl.inLoop || start <= 0 && barLeft >= 4) ng(`中ボスのあとのザコの曲が頭から鳴っている（離れたのは${barLeft}小節目）`);
  else if (start % 4 && L % 4 === 0) ng(`続きの位置が4小節の区切りでない：${start}`);
  else say(`OK 中ボスのあとのザコの曲は、離れた ${barLeft} 小節目の区切り（${start} 小節目）から続ける`) }
/* ---- ③ 大きさの出し入れ ---- */
const base = ctx.CFG.bgm / 10 * P.bgmBase;
G.en = zako; G.state = 'cmd'; G.strikes = null; ctx.DUCK = 0; frames(30); const gCmd = deck().o.gain.value / (deck().C.meta.gain || 1);
if (Math.abs(gCmd - base) > 1e-6) ng(`自分の番の曲の大きさがずれている ${gCmd} / ${base}`);
/* 敵の番：二連撃（合図 60F・当たり 88F、合図 130F・当たり 158F）と、その前の足音。毎フレームの曲の大きさと、変わる速さを記録する */
{ const D = deck(), g = () => D.o.gain.value / (D.C.meta.gain || 1), sfx = new Set([20, 35, 60, 130]), log = [];
  G.state = 'enemy'; G.et = 0; G.strikes = [{ start: 0, cue: 60, impact: 88, done: false }, { start: 90, cue: 130, impact: 158, done: false }];
  for (let f = 1; f <= 200; f++) { const prev = g(); G.t++; G.et++; AC.currentTime += 1 / 60;
    for (const s of G.strikes) if (G.et >= s.impact) s.done = true;
    let onset = false; if (sfx.has(G.et)) { ctx.DUCK = AC.currentTime + .35; vm.runInContext('musCueNow()', ctx); onset = true }
    tick(); log.push({ et: G.et, g: g(), tc: D.o.gain.tc, prev, onset }) }
  G.strikes = null;
  const at = et => log.find(x => x.et === et).g, gT = at(18), gC = at(62);
  /* 番に入ったら下がる（もう少し前から：最初の攻撃の構えより前に） */
  if (!(gT < gCmd * P.bgmTel * 1.05)) ng(`敵の番に入っても曲が下がらない ${gCmd.toFixed(3)}→${gT.toFixed(3)}`);
  else say(`OK 敵の番に入ると曲をなだらかに下げる（${(20 * Math.log10(gT / gCmd)).toFixed(1)}dB、最初の合図の${60 - 18}F前には下がっている）`);
  /* 合図の音で、その場でさらに下げる */
  if (!(gC < gT * .6)) ng(`合図の音で曲が下がらない ${gT.toFixed(3)}→${gC.toFixed(3)}`); else say(`OK 合図の音でさらに下げる（${(20 * Math.log10(gC / gT)).toFixed(1)}dB）`);
  /* 合図から当たり（＋6F）までは戻さない：当たりの直前に曲が戻ると、それが合図に聞こえてパリィが早まる（Ibuki「明らかにパリィしにくくなった」） */
  const rise = log.filter(x => (x.et >= 60 && x.et <= 94 || x.et >= 130 && x.et <= 164) && x.g > x.prev * 1.01);
  if (rise.length) ng(`合図から当たりまでの間に曲が戻っている（${rise.map(x => x.et + 'F').join('・')}）`); else say('OK 合図から当たり（＋6F）までは、曲を下げたまま保つ');
  /* 急に動くのは、合図の音の頭で下げるときだけ */
  const sharp = log.filter(x => x.g !== x.prev && x.tc < .1 && !(x.onset || log[log.indexOf(x) - 1]?.onset));
  const up = log.filter(x => x.g > x.prev * 1.001 && x.tc < .2);
  if (sharp.length || up.length) ng(`曲が急に動く所がある（急に下がる ${sharp.map(x => x.et + 'F').join('・') || 'なし'}／急に戻る ${up.map(x => x.et + 'F').join('・') || 'なし'}）`);
  else say(`OK 曲が急に動くのは合図の音の頭で下げるときだけ（下げる ${P.bgmFadeDn}秒・戻す ${P.bgmFadeUp}秒の目安でなだらかに）`) }
/* たたかう（自分の技）の間も下げる */
G.state = 'hero'; frames(30); { const gH = deck().o.gain.value / (deck().C.meta.gain || 1); if (!(gH < gCmd * P.bgmTel * 1.05)) ng('たたかうの間に曲が下がらない'); else say('OK たたかうの間も曲を下げる') }
G.state = 'cmd'; frames(120);
/* ---- ⑦ 曲の鼓動（ボスの敵の番・HPが少ない）は曲の拍にのるので、曲の速さで間が変わる。攻撃の構え〜当たりと、拍を数える攻撃の間は鳴らさない（T342） ---- */
{ const T = []; vm.runInContext('var THUMP_=[];musThump=function(t){THUMP_.push(t)}', ctx); const th = vm.runInContext('THUMP_', ctx);
  G.en = { key: 'samuraiB', boss: 1 }; G.state = 'cmd'; G.strikes = null; ctx.DUCK = 0; frames(200);
  for (const low of [0, 1]) { G.hero.hp = low ? 20 : 100; th.length = 0; G.state = 'enemy'; G.et = 0; const t0 = AC.currentTime;
    G.strikes = [{ start: 120, cue: 150, impact: 178, done: false }, { start: 300, cue: 320, impact: 348, done: false, mv: 'pulse' }, { start: 520, cue: 560, impact: 588, done: false }];
    frames(700, () => { for (const s of G.strikes) if (G.et > s.impact + 6) s.done = true });
    const ets = th.map(t => Math.round((t - t0) * 60)), inWin = ets.filter(e => G.strikes.some(s => e >= s.start && e <= s.impact + 6));
    if (!ets.length) ng(`敵の番に曲の鼓動がまったく鳴らない（${low ? 'HPが少ない' : 'ボス'}）`);
    else if (inWin.length) ng(`攻撃の構えから当たりまでの間に曲の鼓動が鳴っている（${inWin.join('・')}F）`);
    else say(`OK 曲の鼓動は、攻撃の構えから当たりまでと拍を数える攻撃の間は鳴らさない（${low ? 'HPが少ない' : 'ボス'}、ほかの間に${ets.length}回）`) }
  G.strikes = null; G.hero.hp = 100; G.state = 'cmd'; G.en = zako; frames(200) }
/* ---- ⑥ 打ち合いの間は曲を引いて、ほぼ無音にする（Ibuki「打ち合いに集中するため、逆に無音 もしくはそれに近い集中できる音を流す くらいにしたい」） ---- */
{ ctx.DUCK = 0; G.strikes = null; G.state = 'enemy'; G.hero.hp = 20; const dR = deck(), fr = count(); fr();
  G.rally = { on: true, n: 4 }; frames(60);
  const lv = k => dR.st[k].gain.value, songLv = Math.max(lv('mel'), lv('acc'), lv('perc'));
  if (songLv > P.bgmRal + 1e-6) ng(`打ち合いの間も曲が鳴っている（${songLv.toFixed(3)}）`);
  else if (lv('ral') > P.bgmRalTick + 1e-6 || lv('hb') > P.bgmRalHb + 1e-6) ng(`打ち合いの間に刻みや鼓動が鳴っている（刻み${lv('ral')}・鼓動${lv('hb')}）`);
  else say(`OK 打ち合いの間は曲・刻み・鼓動を引く（曲 ×${P.bgmRal}・HPが少なくても鼓動は鳴らさない）`);
  G.rally.on = false; G.state = 'cmd'; frames(150);
  if (fr()) ng('打ち合いのあと、曲が頭から始め直された');
  else if (deck() !== dR || !(lv('mel') > .5)) ng(`打ち合いのあと曲が戻らない（${lv('mel').toFixed(3)}）`);
  else say('OK 打ち合いが終わると、曲は止めずに進めていた続きから戻る');
  G.rally = null; G.hero.hp = 100;
  const amb = read('js/11a-amb.js');
  if (!/&&!ambQuiet\(\)\)AMB_EV/.test(amb) || !/function ambQuiet\(\)\{[^}]*G\.rally\.on/.test(amb)) ng('打ち合いの間に環境音のときどきの音（しずく・はぜ）が止まらない');
  else say('OK 打ち合いの間は、環境音のときどきの音を止めて床の風だけ残す') }
/* SFX_TIMING：本編の合図の音がどれも曲を下げる側に入っているか */
const sfxSrc = read('js/02-sfx.js'), TIM = JSON.parse((/const SFX_TIMING=(\[[^\]]*\])/.exec(sfxSrc) || [, '[]'])[1].replace(/'/g, '"'));
for (const k of ['cue', 'cueRed', 'cueFake', 'rallyCue', 'step', 'gallop', 'iron', 'tick', 'dokun', 'kotsu']) if (!TIM.includes(k)) ng(`合図の音 ${k} が SFX_TIMING にない（鳴っても曲が下がらない）`);
/* ---- ④ 合図の音は、曲より前に聞こえるか（スマホの帯域） ---- */
const W = SR * .05 | 0;
function hp400(x) { const w = 2 * Math.PI * 400 / SR, a = Math.sin(w) / 1.4, c = Math.cos(w), b0 = (1 + c) / 2, b1 = -(1 + c), a0 = 1 + a, a1 = -2 * c, a2 = 1 - a; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; const o = new Float32Array(x.length);
  for (let i = 0; i < x.length; i++) { const y = (b0 * x[i] + b1 * x1 + b0 * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = x[i]; y2 = y1; y1 = y; o[i] = y } return o }
MZ.setRate(SR);
const SONGS = [...[0, 1, 2, 3, 4].map(K => ['field', { K }]), ...[0, 1, 2, 3, 4].map(K => ['mid', { K }]), ['gate', { k: 0 }], ['gate', { k: 1 }], ['dragon', { h: 0 }], ['dragon', { h: 1 }], ['lord', { B: 0 }], ['lord', { B: 1 }], ['red', { p2: 0 }], ['red', { p2: 1 }], ['fallen', { p2: 0 }], ['fallen', { p2: 1 }]];
let loud = -99, loudN = '';
for (const [n, o] of SONGS) {
  const C = MZ.compile(n, o), Q = MZ.Player(C), N = 16 * SR, x = new Float32Array(N), M = C.meta, R = M.duck;
  for (let i = 0; i < N; i += 2048) { const k = Math.min(2048, N - i), out = Q.chunk(k); for (const s of MZ.STEMS) { const g = (R ? R[s][0] : 1) * ((M.mix && M.mix[s]) || 1) * (M.gain || 1) * base * P.bgmTel * P.bgmCue; for (let j = 0; j < k; j++) x[i + j] += (out[s][0][j] + out[s][1][j]) / 2 * g } }
  const h = hp400(x), a = []; for (let s = SR * 2; s + W <= N; s += W) { let e = 0; for (let i = s; i < s + W; i++) e += h[i] * h[i]; a.push(10 * Math.log10(e / W + 1e-12)) }
  a.sort((p, q) => p - q); const p90 = a[a.length * .9 | 0]; if (p90 > loud) { loud = p90; loudN = n + JSON.stringify(o) } }
/* 効果音の大きさは tools/sfxlevel.mjs と同じ測り方（せっていの効果音7のとき） */
/* 雑音を使う音は測るたびに少しぶれるので、5回測った真ん中を使う（点検がたまたま落ちないように） */
const { execSync } = await import('node:child_process'), runs = {};
for (let r = 0; r < 5; r++) for (const ln of execSync(`node ${path.join(dir, 'tools/sfxlevel.mjs')} ${dir}`).toString().split('\n').slice(1)) { const c = ln.split('\t'); if (c.length >= 4) (runs[c[0]] ||= []).push(+c[3]) }
const lv = {}; for (const k in runs) { const a = runs[k].sort((x, y) => x - y); lv[k] = a[a.length >> 1] + 20 * Math.log10(ctx.CFG.vol / 10) }
/* sfxlevel の一覧にない合図（予兆の音そのもの）はここで測る */
{ const t = (f, d, v) => { let e = 0, mx = 0; const n = d * 24000 | 0, w = 1200; let ph = 0, acc = 0, k = 0; for (let i = 0; i < n; i++) { const u = i / n; ph += f / 24000; const y = (1 - 4 * Math.abs((ph % 1) - .5)) * v * Math.pow(.001 / v, u); acc += y * y; if (++k === w) { mx = Math.max(mx, acc / w); acc = 0; k = 0 } } return 10 * Math.log10(Math.max(mx, acc / Math.max(1, k)) + 1e-12) };
  lv.cue = lv.cue ?? t(2600, .07, +((/cue\(\)\{tone\(2600,\.07,'triangle',([\d.]+)\)/.exec(sfxSrc) || [, '.07'])[1])) + 20 * Math.log10(ctx.CFG.vol / 10) }
const need = 6, rows = [];
for (const k of ['cue', 'step', 'gallop', 'iron', 'creak', 'kotsu', 'tick', 'holdTick', 'rattle', 'whistle', 'ping', 'kiri']) { if (lv[k] == null) continue; const m = lv[k] - loud; rows.push(`${k} ${m.toFixed(1)}dB`); if (m < need) ng(`合図の音 ${k} が曲（${loudN}）に埋もれる：差 ${m.toFixed(1)}dB（${need}dB 以上ほしい）`) }
/* 下げ始めの一瞬（予兆の間の下げだけ）でも、予兆の音そのものは曲より 3dB 以上前に */
{ const m = lv.cue - (loud - 20 * Math.log10(P.bgmCue)); rows.push(`予兆の音の出だし ${m.toFixed(1)}dB`); if (m < 3) ng(`予兆の音の出だしが曲に埋もれる：差 ${m.toFixed(1)}dB`) }
say(`いちばん大きい戦いの曲（敵の番・合図の直後）：${loudN} ${loud.toFixed(1)}dB ／ 合図の音との差：${rows.join('・')}`);
/* ---- ⑧ パリィが続く音と、ゲームの時間で遅らせる音（T349） ---- */
{ const F = []; const osc = () => node({ frequency: { setValueAtTime(x) { F.push(x) }, exponentialRampToValueAtTime() {} }, type: '', start() {}, stop() {} });
  const c2 = vm.createContext({ console, Math, Float32Array, window: {}, P, CFG: { vol: 7 }, AudioContext: function () {} });
  vm.runInContext(read('js/02-sfx.js'), c2, { filename: 'js/02-sfx.js' });
  c2.AC = vm.runInContext('AC=' + JSON.stringify(null), c2); vm.runInContext('AC=__AC', Object.assign(c2, { __AC: Object.assign({}, AC, { createOscillator: osc, currentTime: 0 }) }));
  const top = n => { F.length = 0; vm.runInContext(`SFX.parry(${n})`, c2); return F[0] };
  const f = [0, 1, 2, 5, P.sndParryMax, P.sndParryMax + 5].map(top), r = f.map(x => x / f[0]);
  if (!(f[1] > f[0] && f[2] > f[1] && f[3] > f[2])) ng(`パリィが続いても音が上がらない：${f.map(x => x | 0).join('→')}Hz`);
  if (f[5] !== f[4]) ng(`パリィの音が上限を越えて上がる：${f[4] | 0}→${f[5] | 0}Hz`);
  if (r[4] > 1.6) ng(`パリィの音が上がりすぎる（上限で ${r[4].toFixed(2)} 倍）`);
  if (top(undefined) !== f[0]) ng('SFX.parry() を数なしで呼ぶと音が変わる');
  /* sfxAt は tick（sfxTick）を呼んだ数だけ進み、実時間では鳴らない */
  vm.runInContext('var HIT_=0;sfxAt(4,()=>HIT_++)', c2); for (let i = 0; i < 3; i++) vm.runInContext('sfxTick()', c2);
  const a3 = vm.runInContext('HIT_', c2); vm.runInContext('sfxTick()', c2); const a4 = vm.runInContext('HIT_', c2);
  if (a3 !== 0 || a4 !== 1) ng(`sfxAt(4) が 4F 目に鳴らない（3F:${a3}・4F:${a4}）`);
  if (!/function tick\(\)\{\n G\.anim\+\+;sfxTick\(\)/.test(read('js/23-loop.js'))) ng('tick() の頭で sfxTick() を呼んでいない（止めの間に進まないよう、ヒットストップの前で1Fずつ進める）');
  /* 戦いの処理で、実時間で遅らせて鳴らす音がないか（勝ったあとの画面 22-ko.js は時が止まらないので除く） */
  for (const fn of fs.readdirSync(path.join(dir, 'js')).filter(x => /^(0[3-9]|1\d|2[0-5])[\w-]*\.js$/.test(x) && x !== '22-ko.js'))
    for (const m of read('js/' + fn).matchAll(/setTimeout\([^;]{0,60}?SFX\.\w+/g)) ng(`${fn} が実時間で音を遅らせている：${m[0].slice(0, 60)}… → sfxAt(フレーム, …) にする`);
  say(`パリィの音：${f.slice(0, 5).map(x => x | 0).join('→')}Hz（上限 ${r[4].toFixed(2)} 倍）、sfxAt OK`) }
/* ---- ⑨ 金色のスライムの音（T355） ---- */
{ const O = [], oscR = () => { const o = node({ type: '', start() {}, stop() {} }); o.frequency = { setValueAtTime(x) { o.f0 = x }, exponentialRampToValueAtTime() {} }; O.push(o); return o };
  const c3 = vm.createContext({ console, Math, Float32Array, window: {}, P, CFG: { vol: 7 }, AudioContext: function () {}, __AC: Object.assign({}, AC, { createOscillator: oscR, currentTime: 0 }) });
  vm.runInContext(read('js/02-sfx.js'), c3, { filename: 'js/02-sfx.js' }); vm.runInContext(read('js/02e-appear.js'), c3, { filename: 'js/02e-appear.js' }); vm.runInContext('AC=__AC;var CALL_=[];for(const k of ["pyoko","gsDrop","gsGet"]){const f=SFX[k];SFX[k]=function(){CALL_.push(k);return f.apply(this,arguments)}}', c3);
  for (const k of ['pyoko', 'gsDrop', 'gsGet']) { O.length = 0; vm.runInContext(`SFX.${k}()`, c3); for (const o of O) if (o.type === 'triangle' && o.f0 > 2000 && o.f0 < 3200) ng(`${k} が予兆の音（2600Hz の三角波）に紛れる：${o.type} ${o.f0 | 0}Hz`); if (!O.length) ng(`${k} が鳴らない`) }
  const run = (kind, at, ts) => { vm.runInContext('CALL_.length=0;var R_={}', c3); for (const t of ts) vm.runInContext(`gsSnd(R_,'${kind}',${t},${JSON.stringify(at)})`, c3); return vm.runInContext('CALL_.join(",")', c3) };
  const T = n => [...Array(n)].map((_, i) => i);
  const d1 = run('down', [64, 82], T(97)), d2 = run('down', [64, 82], [0, 3, 50, 70, 70, 90, 96]);
  if (d1 !== 'gsDrop,gsGet' || d2 !== 'gsDrop,gsGet') ng(`金色のスライムの撃破の音が節目で一度ずつ鳴らない：${d1}／コマ飛び ${d2}`);
  const f1 = run('flee', [10, 22, 34, 46], T(65)); if (f1 !== 'pyoko,pyoko,pyoko,pyoko') ng(`金色のスライムが逃げる四度の跳ねで、ぴょこが四回鳴らない：${f1}`);
  const st = run('down', [64, 82], [10, 10, 10]); if (st) ng(`止めている間（t が進まない）に音が鳴る：${st}`);
  const src = read('js/24r-rig-slime.js'); if (!/gsSnd\(R,'down',td,\[GS_DROP,GS_DROP\+GS_DROPF\]\)/.test(src) || !/gsSnd\(R,'flee',tf,/.test(src)) ng('金色のスライムの骨組みが gsSnd を呼んでいない（撃破・逃げの音が鳴らない）');
  say(`金色のスライムの音：撃破 ${d1}、逃げ ${f1}`) }
/* ---- ⑤ 試聴ページの数値 ---- */
const tpl = read('sound.html'), pm = /P=\{([^}]*)\}/.exec(tpl);
if (!pm) ng('試聴ページに P の数値がない'); else for (const m of pm[1].matchAll(/(bgm\w+):([\d.]+)/g)) if (P[m[1]] !== +m[2]) ng(`試聴ページの ${m[1]}=${m[2]} が台帳の ${P[m[1]]} とちがう`);
for (const k of ['bgmBase', 'bgmCue', 'bgmTel']) if (pm && !new RegExp(k + ':').test(pm[1])) ng(`試聴ページに ${k} がない`);
say(bad.length ? 'NG ' + bad.length : 'BGM の点検 OK'); process.exit(bad.length ? 1 : 0);
