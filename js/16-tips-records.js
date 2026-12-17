/* ===== 一言ヒント（初めての場面で一度だけ） ===== */
const KAKU=[
 {n:'みならい',atk:.7,hp:.9,pot:3,heal:20,guide:true,cap:'A',d:'敵の攻撃が弱く、失敗が続くとパリィや追撃のゲージが出る　勝つとHPが20回復　ランクはAまで'},
 {n:'ふつう',atk:1,hp:1,pot:3,heal:0,guide:false,cap:'S',d:'基本の難しさ　勝ってもHPは回復しない'},
 {n:'つよき',atk:1.3,hp:1.2,pot:2,heal:0,guide:false,cap:'S',d:'敵の攻撃が1.3倍、HPが1.2倍　薬は2つから　やり直しは1周3回まで'},
 {n:'しにものぐるい',atk:1.6,hp:1.35,pot:1,heal:0,guide:false,noGuide:true,cap:'S',d:'敵の攻撃が1.6倍、HPが1.35倍　薬は1つから　ゲージなし　その戦からやり直せるが、やり直した周のランクはAまで'},
 {n:'ならく',atk:1.9,hp:1.5,pot:1,heal:0,guide:false,noGuide:true,cap:'S',d:'敵の攻撃が1.9倍、HPが1.5倍　薬は1つから　ゲージなし　やり直した周のランクはAまで　いちばん奥で門のぬしが待つ'},
 /* いっぽん（T286。2026-12-16 Ibuki「いっぽんは1」、design/FINISH.md 案A「一本勝負」）：クリアチェッカーの49マスをうめると開く。並びと敵の技の速さはならくと同じ。
    主人公は一撃でも当たれば負け（ガードは【いっぽん ガードの削り】）。敵は追撃か重い一撃が一度決まると、その形態が倒れる。薬・やり直し・ランクの下げは DEF の【いっぽん …】 */
 {n:'いっぽん',atk:1.9,hp:1.5,get pot(){return P.ipPot},heal:0,guide:false,noGuide:true,ippon:true,cap:'S',d:'ならくと同じ並び　一撃でも当たれば負け（ガードで受ければ無傷）　追撃か重い一撃が決まれば、その形態が倒れる'}];
const kNow=()=>KAKU[G&&G.K!=null?G.K:1];
const ipOn=()=>!!(G&&G.mode==='run'&&kNow().ippon);/* 覚悟「いっぽん」の周か（T286） */
let PV=0;const PVN=['','赤い','黒い','紫の'];
const tintOf=K=>K===2?'r':K===3?'k':K>=4?'v':null;
const kEff=()=>G&&(G.mode==='run'||G.chal)?kNow()/* ちょうせんは G.K に覚悟を持つ（T373） */:G&&G.mode==='prac'&&PV>0?KAKU[PV+1]:{hp:1,atk:1};
const pvOpen=v=>v===0||kOpen(v+1);
/* 覚悟は「ならく」以外、最初から選べる（チュートリアル後は覚悟0から始まる） */
/* 覚悟0〜3はいつでも、ならくはしにものぐるいのクリアで、いっぽんはクリアチェッカーの49マスをすべてうめると（一度クリアしたらそのまま）開く（T286） */
const kOpen=k=>k<4||(k===4?!!((REC.k||{})[3]):k===5?!!((REC.k||{})[5])||(typeof mdCount==='function'&&mdCount()>=MDL_GRID.length):false);
let REC={clears:0,bestRank:null,bestTime:null,bestChain:0};try{Object.assign(REC,JSON.parse(localStorage.getItem('parryRPG.rec')||'{}'))}catch(e){}
function saveRec(){try{localStorage.setItem('parryRPG.rec',JSON.stringify(REC))}catch(e){}}
/* クリアチェッカーの記録（T179。design/FINISH.md の「新しく要る記録」◎1〜6）。数えるのは本編（たび）だけ。前の記録にない項目は0（なし）から数える。
   REC.cnt＝合わせた数（parry パリィ・just ジャスト回避・chase 追撃）／REC.heavy1＝1戦の重い一撃の数のいちばん多い回／REC.noGuard[覚悟]＝ガードせずにクリア／REC.noLose[覚悟]＝一度も負けずにクリア（T269）／REC.md[マス]＝クリアチェッカーのマスを取った／REC.brkN＝ブレイクの合わせた数（T277）／REC.ham＝かなづちの残り・REC.lookOn[差分]＝すがたで着た差分・REC.lookSeen[差分]＝手に入れたと知らせた差分（T281）／REC.hamd[マス]＝かなづちで割った（T278）／REC.noFlee[敵]＝逃げる敵を逃がさずに倒した／REC.mdSn[マス]＝前に盤を見たときの様子（2 取った・1 見えた。T297）／REC.lnG[列]＝そろえてかなづちを受け取った列（0〜15）・REC.kc＝えらんだとどめの色・REC.kcSeen＝すがたで見たとどめの色の数（T325） */
const recRun=()=>typeof G==='object'&&G&&(G.mode==='run'||!!G.chal)&&!G.rp;/* ちょうせん（T373）も、たびと同じに数える */
const runLike=()=>!!(G&&(G.mode==='run'||G.chal));/* 覚悟の決まり（ゲージの出し方など）が効くか */
/* クリアチェッカーのマス（T277）：取ったマスを REC.md に残す。数えるのは本編だけ（M7 黒い門番は、れんしゅうで） */
function mdSet(c){if(!(c==='M7'?G&&G.mode==='prac':recRun()))return;const m=REC.md=REC.md||{};if(m[c])return;m[c]=1;saveRec()}
/* 倒したときのマス：ko() から。G.lastDk はとどめの技（m1 ひかり・m2 かみなり・m3 ほのお・throw 投げ返し など） */
function mdKo(e){const k=e.key,b=G.bs||{},d=G.lastDk;md2Ko(e);if(k==='gateK')mdSet('M7');if(!recRun())return;
 if(k==='hydra'&&!b.regrow)mdSet('B4');if(k==='red'&&b.rally&&!b.rlHit)mdSet('B7');if(k==='shadeM'&&!b.fpr)mdSet('M2');
 if(k==='slime'&&/^m/.test(d||'')&&G.lastAn0>=(e.uhp?e.uhp.length:9))mdSet('N3');if(k==='bat'&&d==='m1')mdSet('N4');if(k==='shroom'&&!b.psn)mdSet('N5');if(k==='imp'&&d==='throw')mdSet('N6');if(k==='beast'&&!e.stolen)mdSet('N7');if(k==='bomb'&&!b.boom)mdSet('N9');
 if(d==='m2')mdSet('W8');if(d==='m3')mdSet('W9')}
/* 2枚目「けいこ」のマス（T374。design/FINISH.md の「2枚目」）：数えるのは たび・ちょうせん・れんしゅう（技えらびでひとつの技だけのれんしゅう G.pmv は除く）。道場のマス（2D）は道場だけ。
   記録は1枚目と同じ REC.md（コードが 2K1 のように重ならない）。ほかに要るもの：REC.pv2[敵]＝れんしゅうで倒したいちばん強い「敵の強さ」（0 ふつう〜3 紫の）／REC.nh2[敵]＝一度も当たらずに倒した／
   REC.chW[マス]＝マスからのちょうせんで取ったマス／REC.dojoRun＝道場で、崩されず始めそこねずに弾ききった打ち合いのいちばん長いつづき */
const rec2=()=>typeof G==='object'&&!!G&&!G.rp&&(G.mode==='run'||!!G.chal||G.mode==='prac'&&!G.pmv);
function md2Set(c){if(!(/^2D/.test(c)?!!(G&&G.rp):rec2()))return;const m=REC.md=REC.md||{};if(m[c])return;m[c]=1;saveRec()}
/* 倒したとき（mdKo から）。G.bs の印：hits 当たった・gd ガードした・fpr 紫の輪に押した・stSeen/stHit 居合の構えを見た／構えに斬りかかった・brkN ブレイクの数・cure 毒をかいふくで消した・sw 剣で斬った・drn 血を吸われた */
function md2Ko(e){if(!rec2())return;const k=e.key,b=G.bs||{},d=G.lastDk||'';
 if(!b.hits){(REC.nh2=REC.nh2||{})[k]=1;saveRec();if(e.boss&&!b.gd)md2Set('2W4')}
 if(k==='dragon'&&!e.roared)md2Set('2B2');if(k==='shade'&&!b.fpr)md2Set('2N2');if(k==='samurai'&&b.stSeen&&!b.stHit)md2Set('2N3');if(k==='doll'&&b.brkN)md2Set('2N5');
 if(k==='beast'&&d==='throw')md2Set('2N6');if(k==='shroom'&&b.cure)md2Set('2N7');if(k==='armor'&&!b.sw&&/^m/.test(d))md2Set('2N8');if(k==='bat'&&!b.drn)md2Set('2N9')}
/* 弾いたとき（mdParry から） */
function md2Parry(s,e){const k=e.key;if(!rec2())return;
 if(k==='boar'&&s.mv==='charge')md2Set('2N1');if(k==='golem'&&s.mv==='sweep')md2Set('2N12');if(k==='hydra'&&s.mv==='bite'&&s.note==null)md2Set('2B3')/* 三本同時（h_one）だけ、鳴いた首の印 note がない */;
 if(k==='lord'&&s.mv==='unl'&&s.red)md2Set('2B5');if(k==='red'&&s.nolight&&s.mv==='iai')md2Set('2B9');if(k==='red'&&s.red&&!s.see&&G.strikes.filter(x=>x.fake&&!x.cx).length>=2)md2Set('2B10')/* 二重フェイント：輪に押すと撃は消えて see の撃に変わる */;
 if(k==='fallen'&&s.mv==='wiai')md2Set('2B11');if(k==='fallen'&&s.mv==='pulse')md2Set('2B12');if(k==='dollM'&&s.rc!=null)md2Set('2M5')}
/* どの受け方でも（resolve から）：つづけて、を数える */
function md2Res(s,e){const k=e.key,b=G.bs;if(!b||!rec2())return;
 if(k==='boarM'&&s.mv==='charge'){b.bj=s.res==='just'?(b.bj||0)+1:0;if(b.bj>=P.mdl2BoarJust)md2Set('2M1')}
 if(k==='imp'&&s.proj){b.rk=s.res==='parry'?(b.rk||0)+1:0;if(b.rk>=P.mdl2Rock)md2Set('2N11')}}
/* 敵の番の撃がすべて済んだとき（resolve から、番ごとに一度） */
function md2Turn(e){if(!rec2())return;const k=e.key,S=G.strikes.filter(x=>!x.fake&&!x.cx),all=a=>a.length>0&&a.every(x=>x.res==='parry');
 if(k==='samuraiB'){const two=S.filter(x=>x.mv==='cut'||x.mv==='cut2');G.bs.gr=two.length===2&&all(two)?(G.bs.gr||0)+1:0;if(G.bs.gr>=P.mdl2GateRow)md2Set('2B1')}
 if(k==='hydra'){const b=S.filter(x=>x.yokoku&&x.mv==='bite');if(b.length===3&&all(b))md2Set('2B4')}
 if(k==='gateK'){const v=S.filter(x=>x.mv==='vlash');if(v.length===3&&all(v))md2Set('2B7')}
 if(k==='shadeM'&&!G.strikes.some(x=>x.fake)&&S.length===2&&all(S))md2Set('2M2')}
/* 打ち合いを弾ききったとき（09-rally.js） */
function md2Rally(e){const r=G.rp;if(r){const t=r.type,k=e.key;r.st=(r.st||0)+1;if(r.st>(REC.dojoRun||0)){REC.dojoRun=r.st;saveRec()}
  if(k==='lord'&&t==='even')md2Set('2D1');if(k==='lord'&&t==='real')md2Set('2D2');if(k==='red'&&t==='tsume')md2Set('2D3');if(k==='red'&&t==='tame')md2Set('2D4');if(k==='fallen'&&t==='real')md2Set('2D5');if(r.st>=P.mdl2Dojo)md2Set('2D6');return}
 if(e.key==='lord')md2Set('2B6')}
/* れんしゅうで勝ったとき（22-ko.js） */
function md2Prac(){if(G.mode!=='prac'||G.chal||G.pmv||G.rp)return;const p=REC.pv2=REC.pv2||{},k=G.pkey;if(!(k in p)||PV>p[k]){p[k]=PV;saveRec()}}
function recAdd(k){if(!recRun())return;const c=REC.cnt=REC.cnt||{};c[k]=(c[k]||0)+1;saveRec()}
function recHeavy(){if(!recRun())return;G.bs.heavy=(G.bs.heavy||0)+1;if(G.bs.heavy>(REC.heavy1||0)){REC.heavy1=G.bs.heavy;saveRec()}}
function recWin(){if(!recRun()||G.fled||!G.en||!G.en.flee)return;(REC.noFlee=REC.noFlee||{})[G.en.key]=1;saveRec()}
function recClear(K){if(G.stats.guard===0)(REC.noGuard=REC.noGuard||{})[K]=1;if(!G.lost)(REC.noLose=REC.noLose||{})[K]=1;if(K===2&&!G.retries)mdSet('K11');if(K===3&&!G.potUsed)mdSet('K12');if(K>=1&&!G.gdUsed)md2Set('2W6')}
const RANKC={S:'#fff3b0',A:'#7fe3ff',B:'#9dffc4',C:'#bba9b0'};
function capRank(r,run){let c=G&&G.mode==='run'?kNow().cap:'S';if(run&&G.mode==='run'&&G.K>=3&&G.retries>0)c='SABC'[Math.min(3,'SABC'.indexOf(c)+(G.K===5?P.ipRetryDrop:1))];/* やり直した周は一つ下（T269） */return'SABC'.indexOf(r)<'SABC'.indexOf(c)?c:r}
function battleRank(b){return capRank(battleRank0(b))}
function battleRank0(b){const n=Math.max(1,b.n||0),q=((b.parry||0)+.5*(b.just||0))/n;if(b.hurt===0&&q>=.6)return'S';if(b.hurt===0||q>=.5)return'A';if((b.hits||0)<=n/2)return'B';return'C'}
function runRank(rs){if(!rs.length)return'C';const v={S:3,A:2,B:1,C:0},a=rs.reduce((x,r)=>x+v[r],0)/rs.length;return a>=2.6?'S':a>=1.8?'A':a>=1?'B':'C'}
const fmtT=f=>{const sec=Math.round(f/60);return`${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`};
const betterRank=(a,b)=>!b||'SABC'.indexOf(a)<'SABC'.indexOf(b);
function topK(){let t=-1;for(const k in (REC.k||{}))t=Math.max(t,+k);return t}
function nextGoal(){const t=topK(),M=KAKU.length-1;if(t<0)return'次の目標：いちばん奥の門番をたおす';if(t<M)return kOpen(t+1)||t+1<5?`次の目標：覚悟${t+1}「${KAKU[t+1].n}」でクリア`:'次の目標：クリアチェッカーの49マスをすべてうめる';const r=REC.k[M].rank;if(r!=='S')return`次の目標：覚悟${M}でランク${'SABC'['SABC'.indexOf(r)-1]}`;return`次の目標：覚悟${M}の最短記録をちぢめる`}
const PGROUPS=[['ボス',['samuraiB','dragon','hydra','lord','red','fallen']],['中ボス',['boarM','shadeM','samuraiM','impM','dollM','ghostM','gateK']],['通常',['shroom','armor','bomb','boar','gslime','slime','bat','shade','samurai','imp','golem','beast','doll','ghost']]];
const PRAC=['lord','red','fallen','gateK','boarM','shadeM','samuraiM','impM','dollM','ghostM','samuraiB','slime','beast','shroom','imp','boar','bat','golem','armor','bomb','doll','gslime','samurai','shade','ghost','dragon','hydra'];
function markSeen(k){REC.seen=REC.seen||{};if(!REC.seen[k]){REC.seen[k]=1;saveRec()}}
const isSeen=k=>!!((REC.seen||{})[k]||TIPS['en_'+k]);
