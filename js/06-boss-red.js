/* ===== 赤い騎士（深淵に飲まれなかった世界線の門番・隠しボス）：人の技だけ。打ち合いが核。本気になると長く速くなり、遅らせるひと振りの位置も変わる ===== */
function redTurn(){if(G.rp){G.en.tn=(G.en.tn||0)+1;return rpMake()}const e=G.en,r=e.rage,last=e.lastMv;e.tn=(e.tn||0)+1;
 /* 時刻は資料集（design/chars/red.md の「構えの予告」「数値（連撃の間と予告）」・「連撃の間」、v2/moves.js の cues・hits）。本気は削ぎ落としなので、怒って速くしない。
    剣の連撃（V字・逆の二連撃・三段突き・四連撃、本気のつばめ返し・十文字・弐の居合）は予告の連撃（ykRed） */
 const pool=r?['tsubame','juji','juji','rally','rally','rally','hold','holdfeint','thrust','moon','dfeint','zan']:['two','swap','rally','feint','combo4','thrust','rally','tri','delay','zan'];
 /* 本気の居合の技（居合・無音の居合・弐の居合）は技を使うときだけ。割合は【本気が居合の技を選ぶ割合】（資料集の「16技中4」から返しの構えの1/16を除いた3/16。返しの構えは turnEnd） */
 const mv=dbg.lordMv||G.pmv||(e.finale?'rally':e.tn===1?'rally':r&&Math.random()<P.iaiRed2?pick(['iai','silent','iai2'].filter(m=>m!==last)):pick(pool.filter(m=>m!==last)));e.lastMv=mv;
 let L;
 /* V字（勢いあまりの二連撃）・逆の二連撃・三段突き・四連撃：柄頭の鍵の輪が光り、籠手がギュッ */
 if(mv==='two')L=ykRed('ring',P.preRedYk,[{mv:'cut',m:1.1},{mv:'cut2',m:1.1,iv:'ivRed2'}]);
 else if(mv==='swap')L=ykRed('ring',P.preRedYk,[{mv:'cut2',m:1.1},{mv:'cut',m:1.2,iv:'ivRedSwap'}]);
 else if(mv==='tri')L=ykRed('ring',P.preRedYk,[{mv:'thr',m:1},{mv:'thr',m:1,iv:'ivRedT'},{mv:'thr',m:1.5,red:true,iv:'ivRedT'}]);
 else if(mv==='combo4')L=ykRed('ring',P.preRedYk4,[{mv:'cut',m:1},{mv:'cut2',m:1,iv:'ivRed4'},{mv:'cut',m:1,iv:'ivRed4'},{mv:'thr',m:1.4,red:true,iv:'ivRed4z'}]);
 /* 本気：つばめ返し・十文字（切っ先が光り、鍔がチリ）、弐の居合（目が光る。二撃目は背後の納刀のチンから2Fで光る） */
 else if(mv==='tsubame')L=ykRed('tip',P.preRedYk,[{mv:'cut',m:1.1},{mv:'cut2',m:1.1,iv:'ivRed2Tsu'}]);
 else if(mv==='juji')L=ykRed('tip',P.preRedYk,[{mv:'cut',m:1.3,red:true},{mv:'cut2',m:1.3,red:true,iv:'ivRed2Juji'}]);
 else if(mv==='iai2')L=ykRed('eye',P.preRed2Iai2,[{mv:'iai',m:1.3},{mv:'iai',m:1.3,iv:'ivRed2Iai2',pre:2}]);
 /* 突き（赤い騎士）・伸び突き（本気、赤・片手）：引いた切っ先が赤く光る */
 else if(mv==='thrust')L=[{pre:r?P.preRed2Thr:P.preRedThr,mv:'thr',m:1.5,red:true}];
 /* 踏みこみのフェイント：紫の輪だけで、本物は来ない。押せば見抜かれる（seePress） */
 else if(mv==='feint')L=[{fake:true,pre:P.preRedFeint,mv:'cut'}];
 /* 二重フェイント（本気）：紫の輪・紫の輪のあと、八相の剣先が赤く光る。fake のあとの t は輪の30F後なので、pre は【本気の二重フェイントの間】−30（負） */
 else if(mv==='dfeint'){const g=P.gapRed2Dbl-30;L=[{fake:true,pre:P.preRed2Dbl,mv:'cut'},{fake:true,pre:g,mv:'cut'},{pre:g,mv:'cut',m:1.4,red:true}]}
 /* 遅らせ突き（赤い騎士）：構えたまま長く溜める。動きではなく光で押す */
 else if(mv==='delay')L=[{pre:P.preRedDelay,mv:'thr',m:1.5}];
 /* 溜め（本気）：切っ先が動かない。溜めの中のふり：途中で紫の輪、待てば切っ先が白く光る */
 else if(mv==='hold')L=[{pre:P.preRed2Hold,mv:'thr',m:1.5}];
 else if(mv==='holdfeint')L=[{fake:true,pre:P.preRed2HoldFk,mv:'thr'},{pre:P.gapRed2HoldFk-30,mv:'thr',m:1.5}];
 /* 満月（本気）：頭上から大きな弧。読みやすい一撃 */
 else if(mv==='moon')L=[{pre:P.preRed2Moon,mv:'cut',m:1.3}];
 /* 居合（本気）：チンと納めてから目が白く光る。無音の居合：光らず、鞘のチャキから28F */
 else if(mv==='iai')L=[{pre:P.preRed2Iai,mv:'iai',m:1.3}];
 else if(mv==='silent')L=[{pre:P.preRed2Iai,mv:'iai',m:1.3,nolight:true}];
 /* 残心：振り抜いて止まる。手を出したときだけ二撃目（zanStep・zanPress） */
 else if(mv==='zan')L=[{pre:P.preRedZan,mv:'zan',m:1.1}];
 else{const n=r?5:4;L=rallyList(n,false,r&&Math.random()<.5?n-1:n,{vary:true,heavy:true,feint:r?[.5,.22,.08]:[.35,.12,.03]})}
 /* 反撃：こちらが「たたかう」で斬った直後のターンは、まず素早いひと振りを返してくる */
 if(e.lastAtk&&!G.pmv&&!dbg.lordMv&&Math.random()<(r?.75:.5)){e.lastAtk=false;text(EXc(),FLOOR-70,'切り返し！','#ff9a9a',true);return[{pre:2,mv:'cut2',m:.9}].concat(leadFirst(L))}
 return L}
LMV.iai=LMV.thr;LMV.zan=LMV.cut;

/* ===== 見抜く・残心（赤の系統の決まり。design/chars/red.md「赤の系統（第2版）」）=====
   赤い門のぬし・第二形態（T120）も使う：seeFoe に skin を足し、残心は技の mv を 'zan' にするだけでよい */
function seeFoe(e){return !!e&&e.kind==='lord'&&(e.skin==='R'||e.skin==='F')}
/* 紫の輪（打ち合いの中は除く）が出ているあいだに押すと、見抜かれる：残りの撃を消し、押してから【見抜いてから赤い光まで】で赤い光、28Fで本物 */
function seePress(){const e=G.en,s=G.strikes.find(x=>!x.done);
 if(!s||!s.fake||s.rally||!seeFoe(e)||e.broken||G.et<s.cue||G.et>=s.end||G.et<G.lock)return false;
 G.strikes.forEach(cancelS);const o=mkStrike(G.et+P.afSeeRed+P.cueF,{mv:'cut',red:true,m:1.4,start:G.et,see:true});G.strikes.push(o);G.endT=o.impact+8;
 G.lock=G.et+P.earlyLockF;G.stats.early++;syncStats();SFX.early();G.streak=0;text(HX,FLOOR-34,'見抜かれた！','#ff9a9a',true);pose('early',P.earlyLockF);return true}
/* 残心：一撃目の当たりから【連撃の間】残心−28F までに押すと、そこで赤い光、一撃目から【連撃の間】で二撃目。待てば構えを解く */
function zanIv(e){return e&&e.skin==='F'?(e.p2?P.ivFal2Zan:P.ivFalZan):P.ivRedZan}
function zanWin(z){return z.impact+zanIv(G.en)-P.cueF}
function zanPress(){const z=G.strikes.find(x=>x.mv==='zan'&&x.done&&!x.cx);
 if(!z||z.zp||G.en.broken||G.et<=z.impact||G.et>=zanWin(z))return false;z.zp=true;text(HX,FLOOR-34,'手を出した','#ff9a9a',true);return true}
function zanStep(){const z=G.strikes&&G.strikes.find(x=>x.mv==='zan'&&!x.cx);if(!z)return;
 if(!z.ext){z.ext=true;G.endT=Math.max(G.endT,zanWin(z)+8)}
 if(G.et===zanWin(z)&&z.done){if(z.zp&&!G.en.broken){const o=mkStrike(z.impact+zanIv(G.en),{mv:'cut2',red:true,m:1.4,start:G.et-2});G.strikes.push(o);G.endT=o.impact+8}else if(!z.zp)text(EXc()-6,FLOOR-56,'構えを解いた','#bba9b0')}}
/* 居合（本気）：構えの始めに納刀の「チン」 */
function iaiStep(){if(!G.strikes)return;for(const s of G.strikes){if(s.cx)continue;if(s.mv==='iai'&&G.et===s.start)SFX.glint();
 /* 第二形態：水の中の無音の居合は、映り姿の鞘から音の輪（チャキは合図の音）。光らない核の拍は、胸の核が光らずに3回脈打ち、4拍目で剣 */
 if(s.mv==='wiai'&&G.et===s.cue)ring(EXc()-4,FLOOR+10,2,16,16,'#a8a0b0');
 if(s.mv==='pulse'&&!s.done){const k=s.impact-G.et,g=P.gapFal2Pulse;if(k>0&&k%g===0&&k<=3*g){SFX.heart();ring(EXc()+2,FLOOR-26,2,18,14,'#a8a0b0')}}}}

/* ===== 赤い門のぬし（第二形態の前）：時刻は資料集（design/chars/red.md「連撃の間（4体の一覧）」、v2/moves.js の cues・hits）=====
   背中の触手（back）・マントの触手の檻・見抜いたあとの剣→触手は予告の連撃で T037、くらやみのまほうは T112。
   門のぬしの「連携」（次の技の構えを10Fに縮める）は時刻が変わるので使わない。見抜く・返し・残心は赤い騎士と同じ仕組み */
function fallenTurn(){const e=G.en,last=e.lastMv;e.tn=(e.tn||0)+1;const C=P.preFalCut;
 const pool=['cutten','sa','twin','arm','reach','maw','shift','iai','silent','dark','dfeint','zan','back','rally','rally'];
 const mv=dbg.lordMv||G.pmv||(e.finale?'rally':e.tn===1?'cutten':pick(pool.filter(m=>m!==last)));e.lastMv=mv;
 /* 剣と触手：剣の一撃のあと、触手の腕を引いて止まり、腕の先が光る。三連：打ち下ろし・すくい上げ・左腕の触手（一撃ごとに光る） */
 if(mv==='cutten')return[{pre:C,mv:'cut',m:1},{pre:8,mv:'arm',m:1.3,iv:'ivFalCt'}];
 if(mv==='sa')return[{pre:C,mv:'cut',m:1},{pre:8,mv:'cut2',m:1,iv:'ivLordS'},{pre:10,mv:'arm',m:1.3,iv:'ivLordSz'}];
 /* 二つの高さ：上（影の八相）、下（本体の下段で止まってもう一度光る） */
 if(mv==='twin')return[{pre:C,mv:'cut',m:1},{pre:8,mv:'cut2',m:1,iv:'ivFalTwin'}];
 /* 腕の触手：ときどき赤 */
 if(mv==='arm')return[{pre:P.preFalArm,mv:'arm',m:1.5,red:Math.random()<.4}];
 /* 伸びる刃（赤）・胸の口（赤、当たると回復される） */
 if(mv==='reach')return[{pre:P.preFalReach,mv:'reach',m:1.5,red:true}];
 if(mv==='maw')return[{pre:P.preFalMaw,mv:'maw',m:1.6,red:true,drain:true}];
 /* ずれた斬撃：影が半歩先に斬る。見るのは光 */
 if(mv==='shift')return[{pre:C,mv:'cut',m:1.1}];
 /* くらやみの居合（目に合図）・無音の居合（光らない、チャキから28F） */
 if(mv==='iai')return[{pre:C,mv:'iai',m:1.3}];
 if(mv==='silent')return[{pre:P.preFalSilent,mv:'iai',m:1.3,nolight:true}];
 /* ささやき：あたりが暗くなり、光らない。切っ先が沈んでから28F */
 if(mv==='dark'){G.whis=1;SFX.whisper();tipOnce('whis','ささやき　光が消える　音と構えで読もう');return[{pre:P.preFalDark,mv:'cut',m:1.2,nolight:true}]}
 /* 二重フェイント：剣先に紫の輪が二回、本物は剣先に赤。fake のあとの t は輪の30F後なので、pre は差（負）で書く */
 if(mv==='dfeint')return[{fake:true,pre:P.preFalDbl,mv:'thr'},{fake:true,pre:P.gapFalDbl-30,mv:'cut'},{pre:P.gapFalDblR-30,mv:'cut',m:1.4,red:true}];
 if(mv==='zan')return[{pre:P.preFalZan,mv:'zan',m:1.1}];
 return lordMove(mv,e,true,true,P.cueF)}

/* ===== 第二形態：時刻は資料集（design/chars/red.md「連撃の間（4体の一覧）」、v2/moves.js の f2_ の cues・hits）=====
   門の輪の触手・アーチの奥の指は予告の連撃で T037（それまでは前の背中の触手 back・剣と触手 mix を代わりに残す）、くらやみのまほうは T112、五合の打ち合いは T029。
   見抜く・返し・残心は赤い門のぬしと同じ仕組み。水面の合図（映り姿の目・水の中の剣先）は lordTip が mv（weye・wcut・riai）で決める */
function fallen2Turn(){const e=G.en,last=e.lastMv;e.tn=(e.tn||0)+1;const C=P.preFal2Cut;
 const pool=['four','tsubame','juji','core','close','mirror','reflect','dfeint','silentiai','pulse','zan','back','mix','rally','rally'];
 const mv=dbg.lordMv||G.pmv||(e.finale?'rally':pick(pool.filter(m=>m!==last)));e.lastMv=mv;
 /* 四連撃：すくい上げ・打ち下ろし・触手・打ち下ろし（最後だけ赤）。一撃ごとに光る */
 if(mv==='four')return[{pre:P.preFal2Four,mv:'cut2',m:1},{pre:8,mv:'cut',m:1,iv:'ivFal2Four'},{pre:8,mv:'arm',m:1.1,iv:'ivFal2Four'},{pre:10,mv:'cut',m:1.4,red:true,iv:'ivFal2FourZ'}];
 /* つばめ返し：上からの弧、下からの弧 */
 if(mv==='tsubame')return[{pre:C,mv:'cut',m:1.1},{pre:8,mv:'cut2',m:1.1,iv:'ivFal2Tsu'}];
 /* 十文字と触手：横一文字から唐竹割り（赤、タタンは一回の攻撃）、最後に輪の触手が白く光ってから（タン） */
 if(mv==='juji')return[{pre:C,mv:'cut',m:1.3,red:true},{pre:4,mv:'cut2',m:1.3,red:true,iv:'ivFal2Juji'},{pre:8,mv:'arm',m:1,iv:'ivFal2JujiT'}];
 /* 胸の核（赤、胸に合図）・アーチが閉じる（赤、アーチの上に合図） */
 if(mv==='core')return[{pre:P.preFal2Heavy,mv:'maw',m:1.6,red:true}];
 if(mv==='close')return[{pre:P.preFal2Heavy,mv:'arch',m:1.6,red:true}];
 /* 水面の先読み：白い光は水の中の剣先。映り姿の居合：映り姿の目が白く光り、本体は動かない */
 if(mv==='mirror')return[{pre:C,mv:'wcut',m:1.2}];
 if(mv==='reflect')return[{pre:C,mv:'riai',m:1.3}];
 /* 水面の二重フェイント：紫の輪は映り姿の目に二回、本物は本体の八相の剣先に赤。fake のあとの t は輪の30F後なので、pre は差（負）で書く */
 if(mv==='dfeint')return[{fake:true,pre:P.preFal2Dbl,mv:'weye'},{fake:true,pre:P.gapFal2Dbl-30,mv:'weye'},{pre:P.gapFal2DblR-30,mv:'cut',m:1.4,red:true}];
 /* 水の中の無音の居合：光らない。映り姿のチャキ（合図の音）から28Fで本体が斬る */
 if(mv==='silentiai')return[{pre:P.preFal2Silent,mv:'wiai',m:1.3,nolight:true}];
 /* 光らない核の拍：ドクン・ドクン・ドクン（光らず、合図の音もない）、4拍目で銀の剣 */
 if(mv==='pulse')return[{pre:P.preFal2Pulse+3*P.gapFal2Pulse-P.cueF,mv:'pulse',m:1.2,dark:true}];
 if(mv==='zan')return[{pre:P.preFal2Zan,mv:'zan',m:1.1}];
 return lordMove(mv,e,true,true,P.cueF)}
LMV.wcut=LMV.cut;LMV.wiai=LMV.cut;LMV.pulse=LMV.cut;LMV.weye=LMV.cut;LMV.arch=LMV.cut;LMV.riai=['idle','idle','idle'];

/* ===== 予告の連撃（赤い騎士・本気。design/chars/red.md「構えの予告」）=====
   構えから lead F で一つ目の予告、予告どうしの間は本番と同じ、最後の予告から【最後の予告から予兆まで】止まって、予兆は一撃目だけ（28Fで一撃目）。
   続きの撃は yokoku の印で、合図をみならいだけに出す（cueHid）。予告の場所：ring＝柄頭の鍵の輪（ギュッ）、tip＝切っ先（チリ）、eye＝目（チリ） */
function ykRed(src,lead,sp){const L=sp.map((s,i)=>({ping:true,pre:i?P[s.iv]:lead,yk:src,col:s.red?'r':'w'}));
 sp.forEach((s,i)=>L.push(Object.assign({mv:s.mv,m:s.m,red:!!s.red,yokoku:true},i?{iv:s.iv,pre:s.pre??8}:{pre:P.preRedYkCue,st:0})));return L}
/* 予告の光：予兆の星より小さい（8F）。drawLordFx から呼ぶ */
function drawYk(x,y,A){for(const pg of G.pings||[]){if(!pg.yk||pg.at==null)continue;const d=G.et-pg.at;if(d<0||d>=8)continue;let p;
 if(pg.yk==='ring'){const L=Math.hypot(A.fs[0]-A.fh[0],A.fs[1]-A.fh[1])||1,u=5.6/L;p=[A.fh[0]+(A.fh[0]-A.fs[0])*u,A.fh[1]+(A.fh[1]-A.fs[1])*u]}
 else if(pg.yk==='eye')p=[A.vz[0]-3,A.vz[1]];else p=A.fs;
 pxStar(x+p[0],y+p[1],[2,3,3,2,2,1,1,1][d],pg.col==='r'?'#ff5a5a':'#ffffff')}}
