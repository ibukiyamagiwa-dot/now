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
const fresh = () => ev("REC=Object.assign(JSON.parse(JSON.stringify(REC)),{md:{},hamd:{},lnG:{},ham:0,k:{},clears:0,mdSn:{},mdB:0,nh2:{},pv2:{},chW:{},dojoRun:0});MENU=null;MDPV=null");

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

// 2枚目「けいこ」（T374）
fresh(); ev("MENU={page:'medal',sel:0,stack:[],mdb:1}");
ok(ev('MDB[1].g.length') === 49 && ev('MDB[1].hd.every(c=>MDB[1].g.includes(c))'), '2枚目は49マスで、隠しマスは盤の中');
ok(ev("MDB[1].st.map(i=>MDB[1].g[i]).join()") === '2K6,2K1,2K5', '2枚目の始めは、まん中のけいこの3マス');
ok(ev("MDB[1].g.every(c=>MDL_CH[c]||c in MDL_CNT||MDL_RW2[c])"), '2枚目のどのマスも、挑み方が決まっている');
ok(ev("MDB[1].g.every(c=>{const m=MDL[c];return mdV(m[0])&&m[1]()&&typeof m[2]()==='boolean'})"), '2枚目のマスの名と条件を読める');
ok(ev("Object.keys(MDL_CH).filter(c=>/^2/.test(c)).every(c=>MDB[1].g.includes(c))"), '2枚目のちょうせんの表は、2枚目のマスだけ');
ok(ev("MDB[1].open()") === false, 'たびをクリアするまで2枚目は開かない');
ev("REC.clears=1"); ok(ev("MDB[1].open()"), 'たびを一度クリアすると2枚目が開く');
ok(ev("mdChOf(MDB[1].g.indexOf('2N4'),1)") === null, '★のマス（足音のゆうれい）は挑めない');
ok(ev("medalGrid(medalItems(),24)").includes('mgrid'), '2枚目の盤を描ける');
ok(ev("mdIcon('2D1')").length > 0, '道場のマスの紋');
const c2 = (c, k) => `REC.seen={${k}:1};startChal({c:'${c}',b:1,i:MDB[1].g.indexOf('${c}'),k:'${k}',K:MDL_CH['${c}'][1],ix:MDL_CH['${c}'][2]})`;
fresh(); ev(c2('2N9', 'bat')); ev("G.en.hp=0;mdKo(G.en)"); ok(ev("mdM('2N9')") && ev("md2Nh('bat')"), '血を吸われずにコウモリを倒すと 2N9');
fresh(); ev(c2('2N9', 'bat')); ev("G.bs.drn=1;G.bs.hits=1;G.en.hp=0;mdKo(G.en)"); ok(!ev("mdM('2N9')") && !ev("md2Nh('bat')"), '吸われたら 2N9 にならない');
fresh(); ev(c2('2B2', 'dragon')); ev("G.en.hp=0;mdKo(G.en)"); ok(ev("mdM('2B2')") && ev("mdM('2W4')"), '吠える前に、無傷で竜を倒すと 2B2・2W4');
fresh(); ev(c2('2B2', 'dragon')); ev("G.en.roared=true;G.bs.gd=1;G.en.hp=0;mdKo(G.en)"); ok(!ev("mdM('2B2')") && !ev("mdM('2W4')"), '吠えたあと・ガードしたら取れない');
fresh(); ev(c2('2N8', 'armor')); ev("G.lastDk='m2';G.en.hp=0;mdKo(G.en)"); ok(ev("mdM('2N8')"), 'まほうで守り手にとどめを刺すと 2N8');
fresh(); ev(c2('2N8', 'armor')); ev("G.bs.sw=1;G.lastDk='m2';G.en.hp=0;mdKo(G.en)"); ok(!ev("mdM('2N8')"), '剣で斬っていたら 2N8 にならない');
fresh(); ev(c2('2N1', 'boar')); ev("md2Parry({mv:'charge'},G.en)"); ok(ev("mdM('2N1')"), '突進を弾くと 2N1');
fresh(); ev(c2('2N11', 'imp')); ev("[1,1,0,1,1,1].forEach(p=>md2Res({proj:1,res:p?'parry':null},G.en))"); ok(ev("mdM('2N11')"), '岩を3つつづけて弾くと 2N11');
fresh(); ev(c2('2N11', 'imp')); ev("[1,1,0,1,1].forEach(p=>md2Res({proj:1,res:p?'parry':null},G.en))"); ok(!ev("mdM('2N11')"), '途中で当たると、数え直し');
fresh(); ev(c2('2B1', 'samuraiB'));
const gate = ok2 => `G.strikes=[{mv:'cut',res:'parry',done:1},{mv:'cut2',res:${ok2 ? "'parry'" : 'null'},done:1}];md2Turn(G.en)`;
ev(gate(1)); ev(gate(1)); ok(!ev("mdM('2B1')"), '門番の二連撃を2番では、まだ');
ev(gate(1)); ok(ev("mdM('2B1')"), '門番の二連撃を3番つづけて弾くと 2B1');
fresh(); ev(c2('2B4', 'hydra')); ev("G.strikes=[1,2,3].map(()=>({mv:'bite',yokoku:1,note:'x',res:'parry',done:1}));md2Turn(G.en)"); ok(ev("mdM('2B4')"), '鳴いた三本をぜんぶ弾くと 2B4');
fresh(); ev(c2('2N4', 'ghost')); ev("G.en.hp=0;mdKo(G.en)"); ok(ev("mdGot('2N4')"), '足音のゆうれいを無傷で倒すと ★2N4');
fresh(); ev("REC.seen={boar:1};startPractice('boar');PV=1"); ev("G.pmv='charge';md2Prac()"); ok(!ev("(REC.pv2||{}).boar>=0"), '技えらびのれんしゅうは数えない');
ev("G.pmv=null;md2Prac()"); ok(ev("REC.pv2.boar") === 1 && ev("mdM('2K1')") === false && ev("MDL['2K1'][2]()"), 'れんしゅうの赤いで 2K1');
ev("PV=0");
fresh(); ev("G.mode='run';G.rp=null;G.bs={};REC.md={};md2Set('2D1')"); ok(!ev("mdM('2D1')"), '道場のマスは道場でしか取れない');
ev("G.rp={type:'even',st:0};md2Rally({key:'lord'})"); ok(ev("mdM('2D1')") && ev("REC.dojoRun") === 1, '道場「等間隔」で門のぬしを弾ききると 2D1');
ev("G.rp=null;G.mode='run';md2Rally({key:'lord'})"); ok(ev("mdM('2B6')"), 'たびで門のぬしの打ち合いを弾ききると 2B6');
fresh(); ev("newRun(1)"); ok(ev("G.gdUsed") === !!ev("CFG.guide"), 'たびのはじめのガイドを覚える');
ev("G.gdUsed=false;recClear(1)"); ok(ev("mdM('2W6')"), 'ガイドなしで ふつうをクリアすると 2W6');
fresh(); ev("newRun(0);G.gdUsed=false;recClear(0)"); ok(!ev("mdM('2W6')"), 'みならいのクリアでは 2W6 にならない');
fresh(); ev("toTitle();REC.seen={bat:1}"); ev(c2('2N9', 'bat')); ev("REC.md['2N9']=1;mdChBack()"); ok(ev("md2Ch()") === 1, '挑んで取ったマスを 2K5 に数える');
ok(ev("mdChOf(MDB[1].g.indexOf('2D1'),1)")===null || ev("mdChOf(MDB[1].g.indexOf('2D1'),1)").s.includes('道場'), '道場のマスは、道場で数えると出す');

// 盤の絵（T375）
fresh(); ev("MENU={page:'medal',sel:0,stack:[],mdb:0}");
ok(ev("MDB.every(B=>B.pic&&B.pic.t&&STAGE2.pic(B.pic.id,B.pic.K).C.length===240*135)"), 'どの盤にも絵があり、ステージの絵から作れる');
ok(ev("MDB.every(B=>B.pic.x>=0&&B.pic.x+133<=240)"), '絵の切り出しはステージの中');
ev("REC.noGuard={};REC.noLose={};REC.hamd.K1=1;REC.md.N1=1");
const g1 = ev("medalGrid(medalItems(),0)");
ok(g1.includes('url(') && (g1.match(/class="mc got pc/g) || []).length === 2 && !/class="mc (open|hint|hid)[^"]*"[^>]*url\(/.test(g1), '取ったマスだけに絵のかけらが出る');
ok(g1.includes('linear-gradient'), 'かなづちで割ったマスは絵が薄い');
ok(!ev("mdHead()").includes('絵「'), 'そろうまで絵の題は出ない');
ev("MDL_GRID.forEach(c=>REC.hamd[c]=1)");
ok(ev("mdHead()").includes('絵「門までの道」') && ev("medalGrid(medalItems(),0)").includes('mgrid done'), '49マスそろうと題が出て、絵だけになる');

// おはなしと光なしのけいこ（T377）
fresh(); ev("REC.noGuard={};REC.noLose={};REC.ohX={}");
ok(ev("PRAC.every(k=>OHA[k])") && ev("Object.keys(OHA).length") === 27, 'れんしゅうの敵すべてに、おはなしがある');
ok(ev("Object.values(OHA).reduce((a,o)=>a+o.t.length,0)") === 73 && ev("Object.values(OHA).every(o=>o.t.length===Math.min(3,o.q.length))"), '73行で、行の数はマスの数（3まで）');
ok(ev("Object.values(OHA).every(o=>o.q.every(c=>/^3/.test(c)||MDL[c]))"), '1・2枚目のマスは、あるマスだけ');
ok(ev("new Set(Object.values(OHA).flatMap(o=>o.q)).size") === ev("Object.values(OHA).reduce((a,o)=>a+o.q.length,0)"), '1つのマスは1体の敵だけ');
ok(ev("ohN('samuraiB')") === 0 && ev("ohTxt('samuraiB')") === '', 'どこも開いていなければ説明は足さない');
ev("REC.md['2B1']=1");
ok(ev("ohN('samuraiB')") === 1 && ev("ohTxt('samuraiB')").includes('おはなし（1/3）') && ev("ohTxt('samuraiB')").includes(ev("OHA.samuraiB.t[0]")) && ev("ohTxt('samuraiB')").includes('……'), '2枚目のマスでも、上の行から開く');
ok(ev("ohTxt('dragon')").includes('おはなし（0/3）'), 'ほかの敵は閉じた行だけ見える');
ev("REC.hamd.B1=1");
ok(ev("ohN('samuraiB')") === 1, 'かなづちで割ったマスは数えない');
ok(ev("ohRow()") === 'samuraiB' && ev("ohN('samuraiB')") === 2 && ev("ohRow()") === null, '3枚目の列で、割って読みそこねた行を1つだけ取り戻す');
ok(ev("practiceItems().some(x=>x.l==='見切りの光')") === false, '★2N4 を取るまで、見切りの光は選べない');
ev("REC.nh2={ghost:1}");
ok(ev("practiceItems().some(x=>x.l==='見切りの光')"), '★2N4 で見切りの光が選べる');
ok(ev("MENU={page:'medal',sel:0,stack:[],mdb:1};mdHint(MDL_GRID2.indexOf('2N4'))").includes('れんしゅうで選べる'), '★2N4 のマスの説明に、使い道が出る');
ev("REC.seen=Object.assign(REC.seen||{},{ghost:1});NOLIT=true;startPractice('ghost')");
ok(ev("G.noLit===true&&guideOn()===false&&heroGuide()===false"), '光なしのけいこでは、ガイドも出ない');
ev("NOLIT=false;startPractice('ghost')");
ok(ev("!G.noLit"), '見切りの光をありに戻せる');

// 3枚目「いっぽん」（T378）
fresh(); ev("REC.noGuard={};REC.noLose={};REC.ohX={};REC.ohP=0;REC.ip3=null");
ok(ev('MDB[2].g.length') === 49 && ev('new Set(MDB[2].g).size') === 49 && ev('MDB[2].g.every(c=>/^3[KBMNW]\\d+$/.test(c))'), '3枚目は49マスで、どれも 3 のコード');
ok(ev("['K',8,'B',9,'M',6,'N',13,'W',13].every((x,i,a)=>i%2||MDB[2].g.filter(c=>c[1]===x).length===a[i+1])"), '3枚目は 覚悟8・ボス9・中ボス6・モブ13・技13');
ok(ev("MDB[2].hd.every(c=>MDB[2].g.includes(c))&&MDB[2].st.every(i=>/^3K/.test(MDB[2].g[i]))&&!MDB[2].ham"), '3枚目の隠しマスは盤の中、始めは覚悟のマス、かなづちは使えない');
ok(ev("MDB[2].g.every(c=>MDL_CH[c]||MDL_CHK[c]!=null||c in MDL_CNT)"), '3枚目のどのマスも、挑み方が決まっている');
ok(ev("MDB[2].g.every(c=>{const m=MDL[c];return mdV(m[0])&&m[1]()&&typeof m[2]()==='boolean'})"), '3枚目のマスの名と条件を読める');
ok(ev("Object.keys(MDL_CH).filter(c=>/^3/.test(c)).every(c=>MDB[2].g.includes(c)&&MDL_CH[c][1]===5)"), '3枚目のちょうせんは、どれも いっぽんの強さ');
ok(ev("MDB[2].g.filter(c=>/^3[BMN]/.test(c)).every(c=>OHQ[c])"), '3枚目の敵のマスは、どれもおはなしにつながる');
ok(ev("MDL_GRID3.slice(28,35).every((c,i)=>{const m=MDL3_MN.find(x=>x[0]===c),n=MDL3_MN.find(x=>x[0]===MDL_GRID3[35+i]);return i===6||m&&n&&n[1]===m[1].replace(/M$/,'')})"), 'モブは、その中ボスの真下');
// ipOn：いっぽんの周と、いっぽんの強さのちょうせんだけ
ev("G=baseG();G.mode='run';G.K=4"); ok(!ev("ipOn()"), 'ならくの周は いっぽんではない');
ev("G.K=5"); ok(ev("ipOn()"), 'いっぽんの周');
ev("G=baseG();G.mode='prac';G.K=5"); ok(!ev("ipOn()"), 'れんしゅうは いっぽんに数えない');
// 敵のマス：どれも、いっぽんの強さのちょうせんで一本にして取れる（形態のある敵は、はじめの形態にも）
const one = c => `{const t=MDL_CH['${c}'];REC.seen=Object.assign(REC.seen||{},{gateK:1});startChal({c:'${c}',b:2,i:MDB[2].g.indexOf('${c}'),k:t[0],K:t[1],ix:t[2],nv:!!t[4]});
 const ip=()=>{const e=G.en;e.guardUp=false;md3Sk({},e,!e.suki);e.suki=1;dmgEnemy(1,'#fff','chase');if(e.hp<=0)ko(false)};ip();if(G.en.p2&&!G.en.hp0)ip();}`;
const got = [];
for (const c of ev("MDB[2].g.filter(c=>/^3[BMN]/.test(c))")) { ev(one(c)); if (!ev(`mdM('${c}')`)) got.push(c) }
ok(!got.length, '敵のマス（ボス9・中ボス6・モブ13）は、どれも一本で取れる' + (got.length ? '：' + got.join(' ') : ''));
ok(ev("mdM('3B6')&&mdM('3B8')"), '赤い騎士・赤い門のぬしは、はじめの形態を一本でも取れる');
fresh(); ev("REC.ip3=null;REC.seen={samuraiB:1,gateK:1}");
ev("startChal({c:'3B1',b:2,i:MDB[2].g.indexOf('3B1'),k:'samuraiB',K:5,ix:5,nv:true})"); ok(ev("G.en.key") === 'samuraiB' && ev("ipOn()"), '3枚目の門番は、黒い門番にならずに いっぽんで出る');
ev("startChal({c:'3B5',b:2,i:MDB[2].g.indexOf('3B5'),k:'samuraiB',K:5,ix:5})"); ok(ev("G.en.key") === 'gateK', '3枚目の黒い門番は、門番の色ちがいで出る');
ev("G.en.hp=1;md3Ko(G.en)"); ok(!ev("mdM('3B5')"), '一本でないとどめでは取れない');
ev("startChal({c:'B1',b:0,i:0,k:'samuraiB',K:0,ix:5});G.en.suki=1;dmgEnemy(1,'#fff','chase')"); ok(ev("G.en.hp>0") && !ev("REC.ip3&&REC.ip3.n"), 'いっぽんでないちょうせんでは、一本にならず数えない');
// 一本の起こり方と数
fresh(); ev("REC.ip3=null;G=baseG();G.mode='run';G.K=5;G.bs={parry:0,just:0};G.strikes=[];G.en={key:'imp',hp:5,hpMax:5}");
const e3 = (tags, kind = 'chase', bs = '') => ev(`{const e=G.en;e.skN=1;e.skT=${tags};${bs};md3Ip(e,'${kind}')}`);
e3("{c:1}"); ok(ev("mdM('3W1')") && ev("REC.ip3.n") === 1 && ev("REC.ip3.c") === 1, '居合返しの隙から一本で 3W1、一本を数える');
e3("{j:1}"); ok(ev("mdM('3W2')"), '投げ物を弾いた隙から一本で 3W2');
e3("{r:1}"); ok(ev("mdM('3W3')"), '打ち合いを弾ききった隙から一本で 3W3');
e3("{n:1}"); ok(ev("mdM('3W9')"), '光らない技を弾いた隙から一本で 3W9');
e3("{}", 'chase', "G.bs.parry=1;G.bs.just=1"); ok(!ev("mdM('3W6')"), 'ガードを使っていなければ 3W6 にならない');
e3("{}", 'chase', "G.bs.gd=1"); ok(ev("mdM('3W6')"), 'パリィ・ジャスト回避・ガードをどれも使ってから一本で 3W6');
e3("{}", 'chase', "G.bs.fk=1;G.bs.fpr=1"); ok(!ev("mdM('3W8')"), 'フェイントに押したら 3W8 にならない');
e3("{}", 'chase', "G.bs.fpr=0"); ok(ev("mdM('3W8')"), 'フェイントを見て、押さずに一本で 3W8');
ev("G.en={key:'imp',hp:5};G.strikes=[{res:'just'},{res:'just'},{fake:1}];md3Turn(G.en)"); ok(ev("G.en.jo1===true&&G.en.etN===1&&G.bs.fk===1"), '敵の番をジャスト回避だけでしのいだのを覚える');
ev("G.strikes=[{res:'parry'}];md3Turn(G.en)"); ok(ev("G.en.jo2===true&&G.en.jo1===false"), '次の番は弾いた');
e3("{}"); ok(ev("mdM('3W7')"), 'ジャスト回避だけの番のあと、次の番で弾いて一本で 3W7');
ev("REC.ip3={n:P.mdl3Ip2-1,h:P.mdl3Heavy-1,c:P.mdl3Chase-1}");
ok(!ev("mdM('3W4')") && !ev("mdM('3W10')"), '数のマスは、数が足りるまで取れない');
e3("{}", 'heavy'); ok(ev("mdM('3W4')") && ev("mdM('3W10')") && ev("mdM('3W11')") && !ev("mdM('3W5')"), '重い一撃の一本と、一本の合わせた数');
e3("{}", 'chase'); ok(ev("mdM('3W5')"), '追撃の一本の合わせた数');
ok(ev("MDL['3W4'][3]()").includes('いま'), '数のマスは、いまの数が出る');
// 周のマス：1〜3戦め、ボスの一度の隙、薬なし、最初の隙、赤い騎士の前
fresh(); ev("G=baseG();G.mode='run';G.K=5;G.Kmin=5;G.strikes=[]");
for (let i = 0; i < 3; i++) ev(`G.bi=${i};G.bs={ipT1:1,sk3:1,ip3:1};md3Ko({key:'armor',ipK:1})`);
ok(ev("mdM('3W12')") && ev("mdM('3N1')"), '1〜3戦めを、どれも敵の最初の番のあとの一本で倒すと 3W12');
fresh(); ev("G=baseG();G.mode='run';G.K=5;G.Kmin=5;G.strikes=[]");
for (let i = 0; i < 3; i++) ev(`G.bi=${i};G.bs={ipT1:${i === 1 ? 0 : 1},sk3:1,ip3:1};md3Ko({key:'armor',ipK:1})`);
ok(!ev("mdM('3W12')"), '1戦でも最初の番のあとでなければ 3W12 にならない');
ev("G.bs={sk3:2,ip3:1};md3Ko({key:'dragon',boss:true,ipK:1})"); ok(ev("mdM('3B2')") && !ev("mdM('3W13')"), '隙ありを2度出したボスは 3W13 にならない');
ev("G.bs={sk3:1,ip3:1};md3Ko({key:'dragon',boss:true,ipK:1})"); ok(ev("mdM('3W13')"), 'ボスを、隙ありの字を一度だけ出して一本で倒すと 3W13');
fresh(); ev("G=baseG();G.mode='run';G.K=5;G.Kmin=5;G.bs={};G.stats.guard=0;recClear(5)");
ok(ev("mdM('3K6')") && ev("mdM('3K8')") && ev("REC.noLose[5]===1&&REC.noGuard[5]===1"), 'いっぽんを薬なし・最初の隙で一本にしてクリア（3K6・3K8・3K4・3K5）');
ok(ev("mdGot('3K4')&&mdGot('3K5')"), '負けなし・ガードなしは、いまの記録で取れる');
fresh(); ev("G=baseG();G.mode='run';G.K=5;G.Kmin=5;G.potUsed=1;G.ipMiss=1;G.bs={};recClear(5)"); ok(!ev("mdM('3K6')") && !ev("mdM('3K8')"), '薬を使った・隙を逃した周では取れない');
ev("G={...baseG(),mode:'run',K:5,bs:{}};G.en={key:'red',ipK:0,phases:2};md3P1(G.en)"); ok(ev("G.ipMiss===1"), '一本でなく倒した形態があると、最初の隙のマスは取れない');
ev("G.ipMiss=0;G.en={key:'imp',skN:2};md3Ip(G.en,'chase')"); ok(ev("G.ipMiss===1"), '2度めの隙で一本にすると、最初の隙のマスは取れない');
fresh(); ev("G=baseG();G.mode='run';G.K=5;G.order=Array(10).fill('red');startBattle(9,false)"); ok(ev("mdM('3K7')"), 'いっぽんで赤い騎士の前まで進むと 3K7');
fresh(); ev("G=baseG();G.mode='run';G.K=4;G.order=Array(10).fill('red');startBattle(9,false)"); ok(!ev("mdM('3K7')"), 'ならくでは 3K7 にならない');
fresh(); ev("REC.k={5:{rank:'A'}}"); ok(ev("mdGot('3K1')&&mdGot('3K2')&&!mdGot('3K3')"), 'いっぽんのクリアとランクは、いまの記録で取れる');
// 3枚目の列：かなづちのかわりに、おはなし
fresh(); ev("REC.ohX={};REC.ohP=0;MDL_GRID3.slice(42,49).forEach(c=>REC.md[c]=1);MENU={page:'medal',sel:0,stack:[],mdb:2};mdLnSync(2)");
ok(ev("REC.ham") === 0 && ev("REC.ohP") === 1 && ev("Object.keys(REC.lnG).filter(k=>/^3:/.test(k)).length") === 1, '3枚目の列ではかなづちは出ず、読みそこねがなければとっておく');
ok(ev("mdHead()").includes('かなづちは使えない') && ev("mdHead()").includes('とっておき 1'), '盤の上に、とっておきの数が出る');
ev("REC.md.B1=1;REC.hamd.B1=1"); ok(ev("JSON.stringify(ohPay())") === '["samuraiB"]' && ev("REC.ohP") === 0 && ev("ohN('samuraiB')") === 1, 'とっておきは、あとで割って読みそこねた行を開く');
ok(!ev("mdCanHam(MDL_GRID3.indexOf('3W7'))"), '3枚目では、かなづちを使えない');
ok(ev("mdChOf(MDL_GRID3.indexOf('3K1'),2)") === null || ev("mdChOf(MDL_GRID3.indexOf('3K1'),2).K") === 5, '覚悟のマスは、いっぽんのたびを始める');

console.log(`クリアチェッカー ${n}件を見た`);
for (const b of bad) console.log('  × ' + b);
console.log(bad.length ? `NG ${bad.length}件` : 'くずれなし');
process.exit(bad.length ? 1 : 0);
