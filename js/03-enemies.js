/* ===== 敵データ（pre＝予兆までの溜め、m＝攻撃倍率） ===== */
const pick=a=>dbg.fix?a[0]:a[Math.random()*a.length|0];
/* ゆうれいは、まほうの名前「ひかり」だけがよく効く（T174。段の番号ではなく名前で決める。T083 でまほうの並びが入れかわるため） */
const ghLight=lv=>SPELL[lv]==='ひかり'?P.ghostLightMul:1;
const EN={
 golem:{name:'岩の巨人',hp:60,atk:16,kind:'golem',col:'#8f929e',hint:'ゴンのたびに胸の印が灯る　3つ目の次の拍で振り下ろす　腕をひねったら横に払う',hard:true,lungeF:5,lungeD:56,/* 技は資料集（design/v2/golem.js。T136）：胸の印（ゴンの拍は【岩の巨人：ゴンの間隔フレーム】、三つ灯った次の拍で当たる）・なぎ払い（二歩踏みこんでひねり、合図からいつもの間で払う。割合は【岩の巨人：なぎ払いの割合】） */turn:()=>!dbg.fix&&Math.random()*100<P.glSweepP?[{pre:76,m:1.2,mv:'sweep',ft:60}]:[{pre:36,m:1.4,cl:P.golemBeatF*4,beat:true,bn:3,mv:'smash',ft:60}]/* T226：なぎ払いの構え76F・払って26F止まる、胸の印は振り下ろして24F止まる。どちらもゆっくり戻る */},
 beast:{name:'牙の盗賊',hp:56,atk:7,kind:'beast',col:'#c77a45',thief:true,daggers:3,hint:'弾いた短剣は投げ返せる　爪を弾き損ねると見切りを盗まれる',turn:()=>{const n=G.en.daggers||0;return n&&Math.random()<.55?Array.from({length:n},(_,i)=>({pre:i?4:P.thDagPre,m:.8,proj:true,iv:'ivBeast'})):[{pre:P.thClawPre,m:1.2,melee:true,ft:40/* 爪で踏みこんだ所から、元の場所へ戻りきるまで敵の番（資料集の th_claw の当たり+40F） */}]}},
 shroom:{name:'毒キノコ',hp:48,atk:8,kind:'shroom',col:'#c0392b',hint:'毒は毎ターン強くなる　かいふくで消せる',poison:5,turn:()=>[{pre:18}]},
 armor:{name:'鉄の守り手',hp:66,atk:11,kind:'armor',col:'#6f8aa8',hint:'盾で剣を防ぐ　パリィで崩せる　まほうは盾を無視',shield:true,turn:()=>{const e=G.en,rg=!!e.rgNow&&RIG.act(e);e.rgNow=false;/* 盾が崩れたあとの番は、床の盾を拾って構え直すあいだ（【鉄の守り手：構え直し】）だけ、構えの前を長くする。合図から当たりまでは変えない（T225） */return[Object.assign({pre:20+(rg?Math.max(8,Math.round(P.amRgF)):0),m:1.2},RIG.act(G.en)?{ft:44/* 骨組み（T153）：盾ごと打って主人公の前から元の場所へ戻りきるまで敵の番（資料集の am_bash の当たり+44F） */}:null)]}},
 bat:{name:'夜のコウモリ',hp:42,atk:8,kind:'bat',col:'#444452'/* 毛のくすんだ灰（T159。紫の体をやめた） */,air:true,magMul:()=>2,hint:'剣が届きにくい　まほうがよく効く',drain:true,fly:12,turn:()=>[{pre:10},Object.assign({pre:6,iv:'ivBat'},RIG.act(G.en)?{ft:30/* 骨組み（T157）：噛んで退いてから羽ばたきに戻りきるまで、敵の番をのばす（合図と当たりの時刻は同じ） */}:{})]},
 shade:{name:'影の剣士',hp:80,atk:12,kind:'shade',col:'#7d6bc0',hint:'紫の輪はフェイント　白か赤が本物',magMul:lv=>SPELL[lv]==='ひかり'?1.5:.5,redP:.35,/* 技は資料集（design/v2/shade.js）：ふり→本物（戻ってから合図）・のびる斬り・本物が2回続く */turn:()=>pick([[{fake:true,pre:14,aft:'afShade'},{m:1.2}],[{pre:pick([10,30]),m:1.2}],[{pre:14,m:1.2},{m:1,iv:'ivShade'}]])},
 slime:{name:'スライムの群れ',hp:54,atk:5,kind:'slime',col:'#4fae6a',swarm:3,hint:'1匹ずつ順に飛びかかる　まほうは全体に当たる',turn:()=>{const A=aliveIdx();return A.map((u,j)=>Object.assign({pre:j?6:14,iv:'ivSlime'/* 二匹めからは前の当たりから【連撃の間】（T161。いままでは 30F か 38F） */,m:G.en.ubig&&G.en.ubig[u]?1.8:1},RIG.act(G.en)&&j===A.length-1?{ft:30/* 骨組み（T161）：最後の一匹が跳ねて家へ戻り、着くまで */}:{}))}},
 gslime:{name:'金色のスライム',hp:36,atk:4,kind:'slime',col:'#e8c040',gold:true,hard:true,flee:2,hint:'3ターンで逃げる　倒せば薬と見切り',turn:()=>[Object.assign({pre:8/* 構えに入りきって8Fで合図（T161。いままでは 8F か 18F） */},RIG.act(G.en)?{ft:30/* 骨組み（T161）：はね返って退くまで */}:{})]},
 samurai:{name:'居合の剣士',hp:72,atk:11,kind:'samurai',col:'#5a6fb0',hint:'構え中に斬りかかると返される　まほうで崩せる',/* 技は資料集（design/v2/iai.js）：居合（待つ長さは短いか長い）。返しの構えは turnEnd */turn:()=>[{pre:pick([P.preIai1,P.preIai2]),m:1.1,mv:'iai'}]},
 bomb:{name:'ばくだん岩',hp:52,atk:10,kind:'bomb',col:'#8a7d74',fuse:3,hint:'導火線が尽きると爆発する　爆発に注意',turn:()=>G.en.fuse<=0?[{pre:36,m:3,red:true,boom:true}]:[{pre:pick([12,22]),m:.8}]},
 samuraiB:{variants:{k:'gateK',v:'gateK'},rim:true,noIai:true,name:'門番',hp:110,atk:11,kind:'lord',skin:'G',col:'#44568a',boss:true,noRage:true,lungeD:76,lungeF:5,shw:15,hint:'交差した2本の剣で、かならず二連撃',turn:()=>[{pre:pick([14,30]),mv:'cut',m:1},{pre:8,mv:'cut2',m:1,iv:'ivGate2'}]},
 boarM:{name:'暴れ大イノシシ',hp:96,atk:12,kind:'boar',col:'#8a5a3a',lungeD:0,mid:true,sc:1.25,hint:'光ったら突進　遠いほど遅く着く　弾けば壁に激突',turn:()=>{const e=G.en,back=e.demo?0:pick([0,20,40]),C=boarCT(e),v=(EX-C)/28,cl=Math.round((EX+back-C)/v),paw=!e.demo&&Math.random()<P.rateBoarMPaw;return[{pre:boarPre(back,paw),m:paw?1.8:1.4,red:paw,mv:'charge',back,cl,ft:46}]}},
 shadeM:{name:'うそつきの影',hp:110,atk:12,kind:'shade',col:'#7d6bc0',mid:true,sc:1.25,magMul:lv=>SPELL[lv]==='ひかり'?1.5:.5,hint:'紫はフェイント　本物が2回続くこともある',redP:.35,/* 技は資料集（design/v2/shade.js）：ふり→本物・二重フェイント（どちらも戻らずに続ける）・のびる斬り・本物が2回続く */turn:()=>G.en.demo?[{fake:true,pre:18,aft:'afShadeM'},{m:1.2}]:pick([[{fake:true,pre:14,aft:'afShadeM'},{m:1.2}],[{pre:pick([10,30]),m:1.3}],[{pre:14,m:1.2},{m:1,iv:'ivShadeM'}],[{fake:true,pre:14,aft:'afShadeM'},{fake:true,aft:'afShadeM'},{m:1.2}]])},
 samuraiM:{name:'居合のおかしら',hp:110,atk:12,kind:'samurai',col:'#4a5fa0',mid:true,sc:1.25,hint:'構え中に斬ると返し斬り　それを弾けば居合返し',/* 技は資料集（design/v2/iai.js）：居合・二の太刀（鞘引きの低い構え、一閃→頭上で止まって打ち下ろし。間44F） */turn:()=>pick([[{pre:pick([P.preIai1,P.preIai2]),m:1.2,mv:'iai'}],[{pre:P.preIaiNi,m:1.2,mv:'ni'},{m:1,iv:'ivIaiNi',mv:'ni2'}]])},
 impM:{name:'小鬼のおかしら',hp:90,atk:10,kind:'imp',col:'#7a9a3a',mid:true,sc:1.25,hint:'ヒュ・ヒュ・ヒュの次の拍で岩　3つ続けて投げる　赤く光る大きな岩は重い',turn:()=>{const n=G.en.demo?1:3,B=P.ivImpM,R={m:.9,proj:true,lob:true,rhythm:true,mv:'lob',cl:B*4,beats:[B,B*2,B*3]};/* 大きな岩（中ボスだけの技）：封印の石を頭の上へ持ち上げ、赤い光から【予兆から着弾までのフレーム】で投げつける。弾くと三つに割れる */if(!G.en.demo&&Math.random()<.5)return[{pre:P.preImpBig,m:1.5,red:true,proj:true,mv:'big'}];return Array.from({length:n},(_,i)=>Object.assign({},R,i?{gap:B}:{pre:P.preImp}))}},
 dollM:{name:'大からくり人形',hp:110,atk:11,kind:'doll',col:'#b08a5a',mid:true,sc:1.25,hint:'ランプが4つ灯った次の拍で斬る　2回続ける　途中で消えたら数え直し',turn:()=>{const e=G.en,w=Math.min(3,e.wind||0);e.wind=w+1;const I=[20,18,16,14][w],S={m:1.1,mv:'tick',silent:true,beats:[I,I*2,I*3,I*4],cl:I*5};
  /* 技は資料集（design/v2/doll.js）：構えてからキリッまで24F、キリッから5拍目で斬る。2回続けるの二本目も、一本目の当たりから【2回続けるの二本目のキリッまで】でキリッ（gap で一本目の当たりから数える。pre だけだと撃のあとの8Fが足される）。
     数え直し（中ボスだけの技、半分）：キリッから【数え直しで消える拍】でランプが全部消え、そこから四つ灯った次の拍で斬る（キリッから8拍目） */
  if(e.demo)return[Object.assign({pre:24},S)];if(Math.random()<.5){const R=P.beatDollRc;return[{pre:24,m:1.1,mv:'tick',silent:true,rc:R,beats:Array.from({length:R+4},(_,i)=>I*(i+1)),cl:I*(R+5)}]}
  return[Object.assign({pre:24},S),Object.assign({pre:P.preDoll2,gap:P.preDoll2+S.cl},S)]}},
 ghostM:{name:'鉄ぐつの大ゆうれい',hp:110,atk:12,kind:'ghost',col:'#5a6a8a',mid:true,sc:1.25,magMul:ghLight,hint:'光らない　足音が止まった次の拍で現れ、その次で斬る',turn:()=>{/* 重い踏みこみ（中ボスだけの技。T125）：見えたまま寄って鉄ぐつを高く上げ、上がりきって止まった所（合図。光らない）から【重い踏みこみの溜め】で踏み下ろす。重い（赤の当たり） *//* 構えが見えるのは骨組みの絵だけ。T167 から ?new なしでも骨組みなので、いつでも選ぶ（RIG.act は骨組みでないときの守り） */if(RIG.act(G.en)&&!G.en.demo&&Math.random()<P.rateGhostMStomp)return[{pre:26,m:1.5,dark:true,red:true,mv:'stomp',cl:P.ghStompF,ft:50/* 踏んだ形で8F止まり、起きて、もとの所へすべって戻るまで（当たりの50F後）は敵の番 */}];
  const n=G.en.demo?2:pick([2,4]),B=18;return[Object.assign({pre:36,m:1.3,dark:true,beat:true,mv:'step',bf:B,bn:n,cl:B*(n+2)},RIG.act(G.en)?{ft:40/* 骨組み（T165）：振り切って止まり（残心）、戻って、主人公の前でその場で消えるまで（当たりの40F後）は敵の番 */}:{})]}},
 lord:{name:'門のぬし',rim:true,hp:170,atk:16,kind:'lord',col:'#44568a',boss:true,cine:true,noTint:true,iai:true,noRage:true,noCounterBrk:true,phases:2,lungeD:76,lungeF:5,shw:15,hint:'金に光るひと振りを弾くと打ち合い　弾ききれば打ち返し',turn:()=>lordTurn()},
 red:{name:'赤い騎士',rim:true,hp:200,atk:17,kind:'lord',skin:'R',col:'#b0242e',boss:true,noTint:true,iai:true,noRage:true,phases:2,cine:true,noCounterBrk:true,lungeD:76,lungeF:5,shw:15,hint:'金のひと振りから打ち合いが始まる',turn:()=>lordTurn()},
 fallen:{name:'赤い門のぬし',rim:true,hp:250,phases:2,atk:19,kind:'lord',skin:'F',form:'B',col:'#8a1a24',boss:true,cine:true,noTint:true,iai:true,noRage:true,noCounterBrk:true,lungeD:76,lungeF:5,shw:15,hint:'金のひと振りから打ち合いが始まる',turn:()=>lordTurn()},
 gateK:{name:'黒い門番',rim:true,skin:'K',lungeD:76,lungeF:5,shw:15,variantOf:'samuraiB',vcard:'門番の黒い姿　ほかの敵の色ちがいとはちがい、姿も技も強さもまるで別物　くらやみに飲まれかけている',hp:140,atk:15,kind:'knight',col:'#2a2838',mid:true,noTint:true,noIai:true,noCounterBrk:true,hint:'くらやみに飲まれた門番　触手は目を開いた順に来る',turn:()=>gateKTurn()},
 boar:{name:'突進イノシシ',hp:52,atk:11,kind:'boar',col:'#8a5a3a',lungeD:0,hint:'光ったら突進　遠いほど遅く着く　弾けば壁に激突',turn:()=>{const back=pick([0,0,40,40,20]),C=boarCT(G.en),v=(EX-C)/28,cl=Math.round((EX+back-C)/v);return[{pre:boarPre(back,false),m:1.3,mv:'charge',back,cl,ft:46}]}},
 imp:{name:'石なげ小鬼',hp:46,atk:9,kind:'imp',col:'#7a9a3a',hint:'ヒュ・ヒュ・ヒュの次の拍で岩が落ちる　弾いた岩は投げ返せる',turn:()=>{const n=2,B=P.ivImp,R={m:.9,proj:true,lob:true,rhythm:true,mv:'lob',cl:B*4,beats:[B,B*2,B*3]};return Array.from({length:n},(_,i)=>Object.assign({},R,i?{gap:B}:{pre:P.preImp}))}},
 ghost:{name:'足音のゆうれい',hp:50,atk:11,kind:'ghost',col:'#5a6a8a',magMul:ghLight,hint:'光らない　足音が止まった次の拍で現れ、その次で斬る',turn:()=>{const n=pick([2,4]),B=18;return[Object.assign({pre:36,m:1.2,dark:true,beat:true,mv:'step',bf:B,bn:n,cl:B*(n+2)},RIG.act(G.en)?{ft:40/* 骨組み（T165）：振り切って止まり（残心）、戻って、主人公の前でその場で消えるまで（当たりの40F後）は敵の番 */}:{})]}},
 doll:{name:'からくり人形',hp:58,atk:10,kind:'doll',col:'#b08a5a',hint:'キリッのあと、ランプが4つ灯った次の拍で斬る',turn:()=>{const e=G.en,w=Math.min(3,e.wind||0);e.wind=w+1;const I=[20,18,16,14][w];return[{pre:24,m:1.1,mv:'tick',silent:true,beats:[I,I*2,I*3,I*4],cl:I*5}]}},
 hydra:{name:'三つ首の竜',hp:230,atk:11,kind:'hydra',col:'#4f7a5a',boss:true,hard:false,lungeD:46,hint:'最初の音の数が攻撃の数　光った首の順に噛みつく',turn:()=>hydraTurn()},
 dragon:{name:'くらやみの竜',hp:180,atk:12,kind:'dragon',col:'#b8323f',boss:true,lungeD:46,hint:'怒ると赤い炎　重いが、弾けば大きく反撃',
  /* 時刻は資料集（design/chars/dragon.md の「数値」）。構えから光るまで【竜の構えの長さ】、あごの触手と影もぐりだけ長い。怒っても速くしない（同じ技なら毎回同じ間） */
  turn:()=>{const D=P.preDr,SL=[{pre:D,m:1.8,mv:'slam',beat:true,bf:10,bn:3,cl:38,bo:-2}],ST=[{pre:D,m:.8,mv:'stab'},{pre:2,m:.8,mv:'stab',iv:'ivDrS'},{pre:8,m:.8,mv:'stab',iv:'ivDrSz'}],TL=[{pre:D,m:1.4,mv:'tail',beat:true,bf:9,bn:3,cl:36}],
    FEEL=[{pre:P.preDrFeel,m:1,mv:'feel'}],DIVE=[{pre:P.preDrDive,m:1,mv:'dive'}],BASE=[SL,ST,TL,FEEL,DIVE];
   if(!G.en.rage)return pick(BASE);
   /* 怒ったあと：赤い炎は単発。怒りの連撃は尾から噛みつきだけ（噛みつきから尾・赤い炎から噛みつきは作らない） */
   return pick([pick(BASE),[{pre:D,m:2,red:true,mv:'breath',beat:true,bf:9,bn:3,cl:36}],[{pre:D,m:1.4,mv:'tail',beat:true,bf:9,bn:3,cl:36},{pre:6,m:.8,mv:'stab',iv:'ivDrT'}]])}}
};
const RUN_LEN=6;const BOARC=90;const runLen=()=>G&&G.runLen||RUN_LEN;
/* イノシシの構え（design/chars/boar.md の「数値」）：後ずさる（間合いで 0・14・22F）→ 止まる16F → 合図。溜め突進（赤）は後ずさったあと地を三回かいて（30F）から止まる。
   ft（当たってから動き終わるまで）は46F：当たったあとは40F（すくい上げ4・粘り8・戻る28）。弾いたときは boarWallLen までのばす（T021） */
function boarBk(back){return back>=40?P.backBoar2:back>=20?P.backBoar1:P.backBoar0}
function boarPre(back,paw){return boarBk(back)+(paw?P.pawBoarM:0)+P.holdBoar}
/* boarCT：着く時刻を決める位置（古い絵の幅から。時刻は資料集の「数値」と合っているので変えない）。boarC：絵が着く位置。骨組みの絵（?new）では、牙の先が【イノシシの牙が届く位置】に来る所（T105） */
function boarCT(e){return HX+12+Math.round(((NSPR.boar0?NSPR.boar0.r[0].length:32)*((e&&e.sc)||1))/2)}
function boarC(e){return RIG.on(e)?Math.round(HX+P.posBoarTusk-RIG.boarTip(e)):boarCT(e)}
/* 弾いて壁に激突する長さ（壁へ・宙をかく・起きる・戻る）。弾いたら敵の番をこの長さまでのばす（T021） */
/* 壁にぶつかる位置（足元のまん中）。骨組みの絵（?new）は体が長いので、ひっくり返っても画面からはみ出さない【イノシシが壁にぶつかる位置】 */
function boarWallX(){return EX+(RIG.on(G.en)?P.posBoarWall:46)}
function boarWallLen(){return P.wallBoar0+P.wallBoar1+P.wallBoar2+P.wallBoar3}
/* 三つ首の竜（T116）：時刻は資料集（design/chars/dragon.md の「数値」と「三つ首の予告の連撃」、design/v2/moves.js の h_*）。怒っても間も色も変えない（同じ技なら毎回同じ間）。
   首の数で出る技（dragon.md の「首が減った姿」）：三本＝鳴いた数・三本同時・握りしめ・指歩き・鳴いたのに来ない首／二本＝鳴いた数（二本）・三本同時・切り口の吐き出し／一本＝三本同時（鳴るのは一回）・吐き出し・足元の溜まり。
   練習で技を選んだとき（G.pmv）は、その首の数で出せる技ならそれを出す */
/* 握りしめは、構えを描き分ける T045 が済むまで出さない（2026-12-10 Ibuki）。いまの絵では三本同時と予兆までの構えが同じで、
   「構えを見れば、来るものが分かる」に反するため。時刻の点検（tests/newdraw.mjs）のために、練習で技を名指ししたとき（G.pmv）だけは出す。T045 で true に戻す */
const HY_GRAB=true;/* T045：?new の三つ首は、握りしめ（手のひらのように大きく開く）と三本同時（縦一列にそろう）の構えを描き分けたので戻した。古い絵では描き分けていないので、?new のときだけ出す */
/* 三つ首の首が落ちる順（T045）：上（0、はがれた爪）→ 下（2、金の指輪）→ まん中（1、いちばん長い指）が残る。資料集の首が減った姿（content2.js の FORMS）と同じ。
   首の番号は 上＝0・まん中＝1・下＝2 で、合図・関節の音・攻撃は必ず同じ番号の首（指歩きで突き刺すのは、まん中の 1） */
const HY_CUT=[0,2,1];
function hydraTurn(){const e=G.en,A=aliveIdx().filter(i=>e.uhp[i]>0),cut=3-A.length,D=P.preHy;
 const opts=['one'];if(A.length>=2)opts.push('two');if(A.length>=3)opts.push('three','crawl','fake');if(A.length>=3&&HY_GRAB&&RIG.on(e))opts.push('grab');if(cut>=1)opts.push('spit','spit');if(cut>=2)opts.push('pool','pool');
 const mv=G.pmv&&(opts.includes(G.pmv)||(G.pmv==='grab'&&A.length>=3))?G.pmv:pick(opts);
 /* 切り口の吐き出し（h_spit）：合図14F、亡骸の白目が13Fごとに三つ開いた次の拍で落ちる（当たり66F）。首が一本なら二つ続けて */
 if(mv==='spit'){const b=13,S={m:1,proj:true,lob:true,rhythm:true,mv:'lob',spit:true,cl:b*4,beats:[b,b*2,b*3]};return cut>=2?[Object.assign({pre:D},S),Object.assign({gap:b},S)]:[Object.assign({pre:D},S)]}
 /* 足元の溜まり（h_pool）：光らない・重い。泡が18Fごとに二回はじけた次の拍で突き上げる（泡 28・46F、当たり 64F） */
 if(mv==='pool'){const B2=18,N=2;return[{pre:P.preHyPool,m:1.8,mv:'pool',beat:true,dark:true,bf:B2,bn:N,cl:B2*(N+1),red:true}]}
 /* 三本同時（h_one）：関節を一度だけ同時に鳴らして三本とも白く光り、平行に突っこむ（合図14F・当たり42F）。首が一本なら鳴るのも一回 */
 if(mv==='one')return[{ping:true,pre:D,heads:A},{pre:0,cl:28,m:1.7,heads:A,mv:'bite'}];
 /* 握りしめ（h_grab）：三本が手のひらのように開いて赤く光り（合図はまん中の首）、三方から包んで握る。重い一撃（合図14F・当たり42F） */
 if(mv==='grab')return[{pre:D,cl:28,m:1.8,heads:A,mv:'grab',red:true}];
 /* 指歩き（h_crawl）：まん中の首が白く光り、外の二本が指で三回床をつき（23・32・41F）、次の拍でまん中が突き刺す（当たり50F） */
 if(mv==='crawl')return[{pre:D,m:1.4,heads:[1],mv:'crawl',beat:true,bf:9,bn:3,cl:36}];
 /* 鳴いたのに来ない首（h_fake）：鳴るたびにその首へ予兆の大きさの合図（白・紫・白）。紫の首は来ない。紫は一撃目の当たりのあと（白56・紫90・白110F、当たり84・138F） */
 if(mv==='fake'){const o=shuffle(A.slice()).slice(0,3),c1=P.preHyFake,h1=c1+28,fp=h1+P.gapHyFakeP,h2=h1+P.ivHyFake,c2=h2-28;
  return[{ping:true,pre:c1,heads:[o[0]],note:o[0]},{pre:0,cl:28,m:1,heads:[o[0]],note:o[0],mv:'bite'},
   {ping:true,pre:fp-(h1+8),heads:[o[1]],note:o[1]},{fake:true,pre:0,fe:40,mv:'bite',heads:[o[1]]},
   {ping:true,pre:c2-(fp+30),heads:[o[2]],note:o[2]},{pre:0,cl:28,m:1,heads:[o[2]],note:o[2],mv:'bite'}]}
 /* 鳴いた数＝攻撃の数（h_order）：予告の連撃。鳴るたびにその首の目が小さく光る（予告 10・26・56F、タタ……タン。二本ならタタ）→ 三本とも丸まって止まる
    → 最初に鳴った首の目に予兆（最後の予告から18F）→ 鳴った順・鳴ったリズムで噛む。続きの合図はみならいだけ（予告の連撃の印） */
 const ord=shuffle(A.slice()).slice(0,mv==='two'?2:3),IV=['','ivHyOrd','ivHyOrdZ'];const L=ord.map((h,i)=>({ping:true,pre:i?P[IV[i]]:P.preHyYk,heads:[h],note:h}));
 ord.forEach((h,i)=>L.push(Object.assign({m:1,heads:[h],note:h,mv:'bite',rhythm:true,yokoku:true},i?{iv:IV[i],pre:8}:{pre:P.preHyYkCue,st:0})));return L}
