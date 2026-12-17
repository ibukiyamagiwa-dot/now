// クリアチェッカー（盤3枚。T371〜）を、ブラウザなしで読みこんで確かめる。ゲームの js を偽の画面（vm）で動かす。
// 2023-04-11「チケットでタスク管理」：盤を広げても、いまの盤と記録がそのまま動くかを毎回見る。
// 使い方: node tests/medal.mjs [フォルダ=.]
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm';
const dir = path.resolve(process.argv[2] || '.');
const mk = name => { const f = function () { return mk(name + '()') }; return new Proxy(f, { get(t, k) { if (k === Symbol.toPrimitive) return () => 0; if (k === 'then') return undefined; if (k in t) return t[k];
  if (k === 'length') return 0; if (k === 'getImageData') return () => ({ data: new Uint8ClampedArray(4 * 1000 * 700) }); if (k === 'measureText') return () => ({ width: 10 }); if (k === 'toDataURL') return () => 'data:'; if (k === 'querySelectorAll' || k === 'getElementsByTagName') return () => []; if (k === 'querySelector') return () => null; if (k === 'getElementById' || k === 'closest') return () => mk('el');
  if (k === 'classList') return { add() {}, remove() {}, toggle() {}, contains() { return false } }; if (k === 'style') return new Proxy({}, { get: () => '', set: () => true }); if (k === 'dataset') return {}; if (k === 'children' || k === 'childNodes') return [];
  return t[k] = mk(name + '.' + String(k)) }, set(t, k, v) { t[k] = v; return true }, apply() { return mk(name + '()') }, construct() { return mk('new ' + name) } }) };
const store = {}, doc = mk('document'); doc.getElementById = () => mk('el'); doc.createElement = () => mk('el'); doc.querySelector = () => mk('el'); doc.fonts = { ready: Promise.resolve(), check: () => true };
const ctx = { console: { log() {}, warn() {}, error() {} }, Math, JSON, Date, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, requestAnimationFrame: () => 0, performance: { now: () => 0 },
  localStorage: { getItem: k => k in store ? store[k] : null, setItem: (k, v) => { store[k] = String(v) }, removeItem: k => { delete store[k] } },
  document: doc, navigator: { userAgent: 'node', maxTouchPoints: 0, vibrate() {} }, location: { search: '', hash: '', href: 'http://x/', pathname: '/' },
  addEventListener() {}, removeEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }), innerWidth: 960, innerHeight: 600, devicePixelRatio: 1,
  AudioContext: function () { return mk('ac') }, Image: function () { return mk('img') }, URLSearchParams, fetch: () => Promise.reject(new Error('no fetch')), screen: { orientation: mk('o') }, history: { replaceState() {} },
  getComputedStyle: () => new Proxy({}, { get: () => '' }), ResizeObserver: function () { return { observe() {} } }, visualViewport: null };
ctx.window = ctx; ctx.globalThis = ctx; ctx.self = ctx; vm.createContext(ctx);
const files = [...fs.readFileSync(path.join(dir, 'index.html'), 'utf8').matchAll(/src="(js\/[^"]+)"/g)].map(m => m[1]);
vm.runInContext(files.map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n;\n') + '\n;globalThis.__ev=s=>eval(s);', ctx, { filename: 'game.js' });
const ev = s => ctx.__ev(s), bad = []; let n = 0;
const ok = (c, m) => { n++; if (!c) bad.push(m) };
const fresh = () => ev("REC=Object.assign(JSON.parse(JSON.stringify(REC)),{md:{},hamd:{},lnG:{},ham:0,k:{},clears:0,mdSn:{},mdB:0});MENU=null;MDPV=null");

// 盤3枚の形（T371）
ok(ev('MDB.length') === 3 && ev('MDB[0].g.length') === 49, '盤は3枚で、1枚目は49マス');
ok(ev('MDB.every(B=>!B.g.length||B.g.length===49)'), '中身のある盤は49マス');
ok(ev('MDB.flatMap(B=>B.g).every(c=>MDL[c])'), 'どのマスにも条件がある');
ok(ev('new Set(MDB.flatMap(B=>B.g)).size===MDB.reduce((a,B)=>a+B.g.length,0)'), 'マスのコードが盤をまたいで重ならない');
fresh(); ev("openMenu('medal');MENU.sel=21;mdOpenPage()");
ok(ev('mdBi()') === 0, '始めは1枚目');
ok(ev('medalGrid(medalItems(),21)').includes('mgrid') && ev('mdHead()').includes('取ったマス'), '盤を描ける');
// 1枚目の列の鍵は前のまま（番号）、2枚目以降は「2:列」
fresh(); ev("MDL_GRID.slice(21,28).forEach(c=>REC.hamd[c]=1);MENU={page:'medal',sel:0,stack:[],mdb:0};mdLnSync(0)");
ok(ev('JSON.stringify(REC.lnG)') === '{"6":1}' && ev('REC.ham') === 1, '1枚目の列は番号のままで、かなづち1本');
ok(ev('mdLnK(1,6)') === '2:6' && ev('mdLnK(0,6)') === '6', '2枚目の列の鍵は 2:列');
ev("REC.lnG['2:3']=1");ok(ev('mdLnG()') === 1, 'とどめの色は1枚目の列だけで数える');
ok(ev('kOpen(5)') === false, '1枚目をうめるまで いっぽんは開かない');
// 盤の札：中身のある盤が2枚以上あるときだけ
ok(ev('medalItems().filter(x=>x.bd!=null).length') === (ev('mdBds().length') > 1 ? ev('mdBds().length') : 0), '盤の札は中身のある盤の数だけ');

// 見え方の3段と隠しマス（T372）
fresh(); ev("MENU={page:'medal',sel:0,stack:[],mdb:0}");
ok(ev('mdLv(21)') === .5 && ev('mdLv(0)') === 0, '始めは、まん中の段が手がかりで、ほかは「？」');
ev("REC.hamd.K1=1");  // K1（21番）を取った
ok(ev('mdLv(21)') === 2 && ev('mdLv(28)') === .5 && ev('mdLv(22)') === .5, 'となりを1つ取ると手がかり');
ev("REC.hamd.B1=1");  // N1（28）のとなり：K1（21）と B1（29）
ok(ev('mdLv(28)') === 1, 'となりを2つ取ると条件が見える');
ok(ev('mdLv(14)') === 0, '隠しマス（B4）は、となりを取っても「？」');
ev("REC.mdSn={B4:1}");ok(ev('mdLv(14)') === 1, '前に条件を見たマスは、隠しマスでも見えたまま');
ev("REC.mdSn={};REC.hamd.B4=1");ok(ev('mdLv(14)') === 2, '隠しマスは取ると見える');
ev("REC.hamd={};REC.mdSn={M1:1}");ok(ev('mdLv(22)') === 1, '前に条件を見たマスは、となりがなくても見えたまま');
ok(ev('MDB.every(B=>B.hd.length===3)') && ev('MDB[0].hd.every(c=>MDB[0].g.includes(c))'), '隠しマスは1枚に3つ');
ok(ev('MDB.every(B=>B.g.every(c=>MDL_HT[c]))'), 'どのマスにも手がかりがある');
ok(ev("medalGrid(medalItems(),0)").includes('mc hint'), '手がかりのマスを描ける');
ok(ev("mdIcon('2K1')") === ev("mdIcon('K1')"), '2枚目のコードでも種類の紋');

// マスから挑む（T373）
fresh(); ev("REC.seen={samuraiB:1,boarM:1,dragon:1,armor:1};TIPS={};openMenu('medal');MENU.sel=21;mdOpenPage()");
ok(ev('Object.keys(MDL_CH).every(c=>MDL[c]&&EN[MDL_CH[c][0]]&&(!MDL_CH[c][3]||EN[MDL_CH[c][3]]))'), 'ちょうせんの表は、あるマスと敵だけ');
ok(ev('Object.keys(MDL_CH).every(c=>!MDL_REW[c])&&!MDL_CH.B6&&!MDL_CH.O2'), '★のマス・会うマスは挑めない');
ok(ev('MDL_GRID.every(c=>MDL_CH[c]||MDL_CHK[c]!=null||c in MDL_CNT||MDL_REW[c]||c==="B6"||c==="O2")'), '1枚目のどのマスも、挑み方が決まっている');
const iB1 = ev("MDL_GRID.indexOf('B1')"), iM1 = ev("MDL_GRID.indexOf('M1')");
ev(`REC.mdSn={B1:1}`); ok(ev(`mdChOf(${iB1}).ok`) && ev(`mdChOf(${iB1}).ix`) === 5, '見えた門番のマスで挑める（覚悟0の6戦目）');
ev("REC.seen={}"); ok(ev(`mdChOf(${iB1}).ok`) === false, '会っていない敵とは戦えない');
ev("REC.seen={samuraiB:1}"); ok(ev(`mdSqaOpen(${iB1})`) && ev('mdActs(' + iB1 + ').length') === 2 && ev('mdSqaHtml()').includes('挑む'), 'A でマスの札が出る（挑む・やめる）');
ev("menuBack()"); ok(ev('MENU&&MENU.page') === 'medal' && !ev('MENU.sqa'), 'もどるで札だけ閉じる');
ev(`mdSqaOpen(${iB1});mdSqaAct(0)`);
ok(ev("G.chal&&G.mode==='prac'&&G.en.key==='samuraiB'&&G.bi===5") && !ev('MENU'), '挑むと、その敵と1戦');
ok(ev("REC.mdCh.B1===1") && ev(`mdLv(${iB1},0)`) === 1, '挑んだマスは条件が見える');
ok(ev("G.en.hpMax") === ev("Math.round(EN.samuraiB.hp*(1+.06*5)*KAKU[0].hp)"), 'ちょうせんの体力は、たびの同じ順番と同じ');
ok(ev("recRun()"), 'ちょうせんでも、たびと同じに数える');
ev("hurt(9999)"); ok(ev("G.hero.hp") === 0, 'ちょうせんは倒される');
ev("G.hero.hp=50;G.stats.guard=0;G.en.hp=0;win()"); ok(ev("G.state") === 'win' && !ev("G.booked") && ev("REC.clears") === 0, '勝っても、クリアに数えない');
ev("next()"); ok(ev("MENU&&MENU.page") === 'medal' && ev("MENU.sel") === iB1 && ev("G.mode") === 'title', '勝ったら、同じマスの前の盤へもどる');
ev("REC.seen={samuraiB:1,gateK:1}"); const iM7 = ev("MDL_GRID.indexOf('M7')"); ev(`REC.mdSn={M7:1}`);
ev(`MENU.sqa=null;mdChStart(${iM7})`); ok(ev("G.en.key") === 'gateK' && ev("G.K") === 3, '黒い門番は覚悟3の色ちがいで出る');
ev("G.en.hp=0;mdKo(G.en)"); ok(ev("mdM('M7')"), 'ちょうせんで黒い門番を倒すと M7');
ev("toTitle();openMenu('medal');mdOpenPage()"); ev(`REC.mdSn={W4:1,K1:1}`);
const iW3 = ev("MDL_GRID.indexOf('W4')"), iK1 = ev("MDL_GRID.indexOf('K1')");
ok(ev(`mdChOf(${iW3}).ok`) === false && ev(`mdHint(${iW3})`).includes('ちょうせんでも数える'), '数を重ねるマスは、挑むものがない');
ev(`mdChStart(${iK1})`); ok(ev("G.mode") === 'run' && ev("G.K") === 0 && !ev("G.chal"), '覚悟のマスは、その覚悟のたびを始める');
ev("REC.ham=1;toTitle();openMenu('medal');mdOpenPage()"); ev(`REC.mdSn={M1:1}`); ev("REC.seen={boarM:1}");
ev(`mdSqaOpen(${iM1})`); ok(ev(`mdActs(${iM1}).map(x=>x.l).join()`) === '挑む,かなづちで割る,やめる', 'かなづちがあれば、札に「かなづちで割る」');
ev("mdSqaMove(1);mdSqaAct()"); ok(ev("mdGot('M1')") && ev("REC.ham") === 0, '札からかなづちで割れる');

console.log(`クリアチェッカー ${n}件を見た`);
for (const b of bad) console.log('  × ' + b);
console.log(bad.length ? `NG ${bad.length}件` : 'くずれなし');
process.exit(bad.length ? 1 : 0);
