/* ===== 門のぬし（覚悟3・9階の大ラスボス）=====
   予兆→着弾は常に28F。打ち合いは「前の着弾＝次の予兆」で28Fおきに続き、最後のひと振りだけ一拍（18F）遅れて来る。
   前半は剣の技、怒ると兜が割れて深淵の技（触腕・背の触手・伸びる刃・胸の口・ささやき）が混ざる。 */
const LMV={chain:['idle','idle','idle'],lpool:['idle','idle','idle'],fing:['idle','idle','idle'],unl:['thrR','thrR','thrS'],vlash:['idle','idle','idle'],cape:['cut2R','cut2R','cut2S'],cut:['cutR','cutM','cutS'],cut2:['cut2R','cut2M','cut2S'],thr:['thrR','thrR','thrS'],arm:['armR','armR','armR'],bk:['mawR','mawR','mawR'],reach:['cutR','cutM','cutS'],maw:['mawR','mawR','mawR']};
function lordTurn(){if(G.rp){G.en.tn=(G.en.tn||0)+1;return rpMake()}if(G.en.skin==='R')return redTurn();if(G.en.skin==='F')return G.en.p2?fallen2Turn():fallenTurn();const e=G.en,B=e.form==='B',F=e.skin==='F',last=e.lastMv;e.tn=(e.tn||0)+1;const R=P.cueF;
 const pool=F&&!e.p2?['two','swap','combo4','dfeint','rally','rally','thrust','back','mix']:B?['arm','back','reach','maw','whis','sa','rally','rally','two','swap'].concat(F?[]:['pool','gate']):['two','swap','rally','rally','feint','thrust','unlock'].concat(RIG.on(e)?['dmagic']:[]);if(F&&e.p2)pool.push('combo4','dfeint','mix','mix');
 const mv=dbg.lordMv||G.pmv||(e.finale?'rally':e.tn===1?'two':B&&!(F&&!e.p2)&&!e.bFirst?(e.bFirst=1,'arm'):pick(pool.filter(m=>m!==last)));e.lastMv=mv;
 const L=lordMove(mv,e,B,F,R);
 /* 連携：技のあと、間を置かずに別の技が続くことがある（練習で技を選んだときは続けない） */
 const CH=['two','swap','thrust','feint'].concat(B?['arm','reach']:[]);
 if(!G.pmv&&!dbg.lordMv&&e.tn>1&&['two','swap','thrust','feint','arm','reach','maw','whis','sa','combo4'].includes(mv)&&Math.random()<(F?(e.p2?.5:.35):B?.42:.3)){
  const m2=pick(CH.filter(x=>x!==mv)),L2=lordMove(m2,e,B,F,R);L2[0]=Object.assign({},L2[0],{pre:Math.min(L2[0].pre||10,10)});
  if(!e.chainTip){e.chainTip=1;text(EXc(),FLOOR-70,'連携！','#ff9a9a',true)}return L.concat(leadFirst(L2))}
 return L}
function lordMove(mv,e,B,F,R){
 if(mv==='two')return[{pre:16,mv:'cut',m:1},{pre:8,mv:'cut2',m:1,iv:'ivLord2'}];
 if(mv==='swap')return[{pre:16,mv:'cut2',m:1},{pre:8,mv:'cut',m:1.1,iv:'ivLord2'}];
 /* 赤い突き（l_thrust。T031）：鍵を体の後ろまで深く引いて腰を落とし、ぴたりと止まる。いつも赤の一撃 */
 if(mv==='thrust')return F?[{pre:24,mv:'thr',m:1.4,red:Math.random()<.5}]:[{pre:P.preLordThr,mv:'thr',m:1.4,red:true}];
 /* 解錠（l_unlock。T031）：鍵を顔の前に立て、カチ（白）・カチ（赤）と二回まわして見せる（予告。鍵の先が小さく光る）→ 鍵を引いて止まり、白く光って突き刺す（タン）
    → 構えへ戻って止まり、もう一度光ってから、見せたとおりに二度ひねる（タタ。一回の攻撃で、二つ目のひねりの合図はみならいだけ）。最後のひねりだけ赤くて重い */
 /* 間を数える（T254。2026-12-16 Ibuki「ひねりによる2連撃の間と最初の一撃目と捻りまでの間がつかみにくい」）：予告の連撃（yokoku）として、足もとに撃の数の印（白・白・赤）を出す。
    タンから一つ目のひねりまでは間の空いた続きなので、ひねりの合図（光と音）と待ちの輪を出す。二つ目のひねり（タタの後ろ）は、合図は前のまま（みならいだけ）で、待ちの輪だけ出す（rg）。
    カチとカチの間は、本番のひねりとひねりの間（【連撃の間】門のぬし：解錠（タタ））にそろえ、見せたリズムで二度ひねる */
 if(mv==='unlock')return[{ping:true,pre:P.preLordUnl,yk:'tip',col:'w'},{ping:true,pre:P.ivLordUnlZ,yk:'tip',col:'r'},{pre:P.preLordUnlCue,st:0,mv:'unl',m:1.1,yokoku:true},{pre:8,mv:'unl',m:1.1,iv:'ivLordUnl',yokoku:true},{pre:8,mv:'unl',m:1.4,red:true,iv:'ivLordUnlZ',yokoku:true,rg:true}];
 /* 突きのフェイント：紫の輪は資料集の l_feint の18F（T085）。赤い門のぬしの連携で出るふりは、まだ前の16F */
 if(mv==='dmagic')return[dmStrike()];/* くらやみのまほう：鍵で呼ぶ（T111） */
 if(mv==='feint')return[{fake:true,pre:F?16:P.preLordFeint,mv:'thr'},{pre:8,mv:'thr',m:1.2}];
 if(mv==='combo4')return[{pre:16,mv:'cut',m:1},{pre:6,mv:'cut2',m:1,iv:'ivLord4'},{pre:6,mv:'cut',m:1,iv:'ivLord4'},{pre:14,mv:'thr',m:1.4,red:true,iv:'ivLord4z'}];
 if(mv==='dfeint')return[{fake:true,pre:12,mv:'thr'},{fake:true,pre:4,mv:'cut'},{pre:6,mv:'thr',m:1.4,red:true}];
 if(mv==='rally'){const n=F?(e.p2?5:4):B?4:3;return rallyList(n,B,F&&Math.random()<.5?n-1:n,lordRlOpt(B,F))}
 /* 暗い門のぬし（T086）：腕の触手・背中の触手・伸びる刃・胸の口・ささやきの時刻と色は資料集（moves.js の l2_arm・l2_back・l2_ext・l2_extf・l2_maw・l2_dark、design/chars/gate.md の「数値」）にそろえる。
    D2＝暗い門のぬし（赤い門のぬしは 06-boss-red.js の fallenTurn が自分の数値で組むので、ここの前の数値のまま） */
 const D2=B&&!F;
 if(mv==='arm')return D2?[{pre:P.preLord2Arm,mv:'arm',m:1.5}]:[{pre:28,mv:'arm',m:1.5,red:Math.random()<.4}];
 /* 背中の触手（l2_back）：予告の連撃。触手の先の目が一つずつ小さく光る（予告 12・40・68F）→ 三本とも根元へ引いて止まる → 一本目の目が光る（予兆 90F）→ 当たり 118・146・174F */
 if(mv==='back'&&D2)return ykFal(P.preLord2YkBk,P.preLord2YkCue,shuffle([0,1,2]).map((h,i)=>({yk:'bk',ten:h,mv:'bk',m:1,iv:i?'ivLord2Bk':null})));
 if(mv==='back'){const ord=shuffle([0,1,2]),L=ord.map((h,i)=>({ping:true,pre:i?R:30,note:h}));ord.forEach((h,i)=>L.push(Object.assign({m:1,mv:'bk',ten:h,note:h,rhythm:true,st:30+R*i},i?{gap:R,cl:R}:{pre:R,cl:R})));tipOnce('eye',EYE_TIP);return L}
 /* 剣と触手：目が開いた順の触手のあいだに、剣が割り込む（拍は28Fのまま。触手→剣→触手→剣→触手） */
 if(mv==='mix'){const ord=shuffle([0,1,2]),L=ord.map((h,i)=>({ping:true,pre:i?R:30,note:h}));
  ord.forEach((h,i)=>{L.push(Object.assign({m:1,mv:'bk',ten:h,note:h,rhythm:true,st:30+R*i},i?{gap:R,cl:R}:{pre:R,cl:R}));if(i<2)L.push({gap:R,cl:R,mv:i?'cut2':'cut',m:1.1,rhythm:true,keep:true})});
  tipOnce('mix','開いた目の触手のあいだに剣が割り込む　剣は剣の光で弾く');return L}
 /* 伸びる刃（l2_ext・l2_extf）：刃が伸びるところまで同じで、光の色で本物（赤）とふり（紫の輪）を分ける。ふりのあとは次の赤い光で本物 */
 if(mv==='reach'&&D2)return Math.random()<.5?[{pre:P.preLord2Reach,mv:'reach',m:1.5,red:true}]:[{fake:true,pre:P.preLord2Reach,mv:'cut'},{pre:10,mv:'reach',m:1.5,red:true}];
 if(mv==='reach')return[{fake:true,pre:14,mv:'cut'},{pre:10,mv:'reach',m:1.5,red:true}];
 if(mv==='maw')return D2?[{pre:P.preLord2Maw,mv:'maw',m:1.6,red:true,drain:true}]:[{pre:26,mv:'maw',m:1.6,drain:true}];
 /* ささやき（l2_dark）：光らない一撃。鍵を振り上げて（当たりの26F前）、ゆっくり振り下ろす。読むのは鍵の高さと声 */
 /* 足元の溜まりから（l2_pool。T034）：ぬしの足元のくらやみが床を這って主人公の足元まで広がり（構え）、泡が白く光って（予兆）、真下から触手が突き上がる。体は前へ出ない */
 if(mv==='pool'&&D2)return[{pre:P.preLord2Pool,mv:'lpool',m:1.4}];
 /* 門の向こうの指（l2_gate。T034）：予告の連撃。門のすき間の縁にかかった三本の指の目が、上から一本ずつ小さく光る（タン・タタ＝28・14）→ 三本とも奥へ引いて止まる
    → 一本目の目が白く光り（予兆）、予告どおりのリズムで一本ずつ突き出る（二本目以降の合図はみならいだけ）。上の指は頭、まん中は胸、下の指は足もとへ */
 if(mv==='gate'&&D2)return ykFal(P.preLord2YkFing,P.preLord2YkFingCue,[0,1,2].map(i=>({yk:'fing',ten:i,mv:'fing',m:i===2?1.2:1,iv:['','ivLord2Fing','ivLord2FingZ'][i]||null})));
 if(mv==='whis'){G.whis=1;SFX.whisper();tipOnce('whis','ささやき　光が消える　音と構えで読もう');return[{pre:P.preLord2Dark,mv:'cut',m:1.2,nolight:true}]}
 return[{pre:14,mv:'cut',m:1},{pre:8,mv:'cut2',m:1,iv:'ivLordS'},{pre:10,mv:'arm',m:1.3,iv:'ivLordSz'}]}
function lordTent(P,r0,r1,v,e,N){const Lc=Math.hypot(P[1][0]-P[0][0],P[1][1]-P[0][1])+Math.hypot(P[2][0]-P[1][0],P[2][1]-P[1][1])+Math.hypot(P[3][0]-P[2][0],P[3][1]-P[2][1]);N=Math.max(N||30,Math.ceil(Lc/1.2));const Q={B:P[0],C1:P[1],C2:P[2],E:P[3]},pts=[];for(let i=0;i<=N;i++)pts.push(bez3(Q,i/N));const c1=nCol('#2a1838',v,e.tint),c2=nCol('#5a2e74',v,e.tint),c3=nCol('#b07ad0',v,e.tint),rd=i=>r0+(r1-r0)*i/N;
 for(let i=0;i<=N;i++)disc(pts[i][0],pts[i][1],rd(i)+1,OUT);for(let i=0;i<=N;i++)disc(pts[i][0],pts[i][1],rd(i),c1);for(let i=0;i<=N;i++)if(rd(i)>=1.5)disc(pts[i][0]-rd(i)*.35,pts[i][1]-rd(i)*.35,rd(i)*.45,c2);
 for(let i=4;i<N-3;i+=5){const a=pts[i-1],b=pts[i+1],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;px(pts[i][0]+dy/L*rd(i)*.7,pts[i][1]-dx/L*rd(i)*.7,c3)}
 return pts}
function lineP(x0,y0,x1,y1,col){const n=Math.max(1,Math.round(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)px(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,col)}
function drawLordArm(s,x,y,A,v,e,cur){const R=[x+A.S2[0],y+A.S2[1]],H2=[HX+18,FLOOR-14],d=G.et-s.impact,u=Math.min(1,Math.max(0,(G.et-s.start)/14)),SW=6;
 const rest=[R[0]+6,R[1]+12],up=[R[0]+2,R[1]-34],C1=[R[0]+12,R[1]-6];let E,C2;
 if(d>0){const q=Math.min(1,d/12);E=lerp2(H2,rest,q*q);C2=lerp2([HX+60,FLOOR-58],[R[0]+16,R[1]-10],q)}
 else if(d>=-SW){const t=(d+SW)/SW,q=t*t;E=lerp2(up,H2,q);C2=lerp2([R[0]+14,R[1]-30],[HX+60,FLOOR-58],q)}
 else{const ea=1-(1-u)*(1-u);E=lerp2(rest,up,ea);E=[E[0]+(G.et<s.cue?Math.sin(G.anim*.1)*.7:0),E[1]];C2=lerp2([R[0]+16,R[1]-10],[R[0]+14,R[1]-30],ea)}
 const pts=lordTent([R,C1,C2,E],3.2,1.4,v,e);
 const a=pts[pts.length-4],b=pts[pts.length-1],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,tx=b[0]+ux*15,ty=b[1]+uy*15;
 lineP(b[0]-uy*3,b[1]+ux*3,b[0]+uy*3,b[1]-ux*3,'#c8a24a');lineP(b[0],b[1],tx,ty,v==='w'?'#fff4ee':'#c4ccd8');lineP(b[0]+uy,b[1]-ux,tx+uy*.6,ty-ux*.6,'#7a8292');
 for(let j=1;j<=2;j++)px(b[0]-ux*2+uy*j,b[1]-uy*2-ux*j+j,'#3a5ab0');
 if(d>=-SW&&d<=0)for(let j=1;j<=4;j++){const q=Math.max(0,((d+SW)/SW)-j*.14),P2=lerp2(up,H2,q*q);px(P2[0],P2[1],j<2?'#ffffff':'#e0c8ff');px(P2[0]+1,P2[1],'#b07ad0')}
 if(s===cur)G.lordTip={x:Math.round(tx),y:Math.round(ty)}}
function bkPoise(R,i){return[R[0]-8-i*10,R[1]-40+i*7]}
function drawLordBk(s,x,y,A,v,e,cur){if(!A.bk)return;const R=[x+A.bk[0],y+A.bk[1]],i=s.ten||0,d=G.et-s.impact,H2=[HX+16,FLOOR-18],SW=5,poise=bkPoise(R,i),side=[R[0]+6+i*4,R[1]-10-i*3],C1=[R[0]+4,R[1]-14];let E,C2;
 if(d>0){const q=Math.min(1,d/10);E=lerp2(H2,side,q);C2=lerp2([H2[0]+34,R[1]-50],[R[0]+8,R[1]-22],q)}
 else if(d>=-SW){const t=(d+SW)/SW,q=t*t;E=lerp2(poise,H2,q);C2=lerp2([poise[0]+6,poise[1]-14],[H2[0]+34,R[1]-50],q)}
 else{const k=G.et-s.cue,pb=k>=0?Math.min(1,k/8)*2:0;E=[poise[0]+pb+(k<0?Math.sin(G.anim*.09+i*2)*.8:0),poise[1]-pb];C2=[poise[0]+6,poise[1]-14]}
 lordTent([R,C1,C2,E],2.6,1,v,e,26);{const a=eyeAge(s);if(a>=0)abyssEye(E[0],E[1]-1,a)}
 if(d>=-SW&&d<=0)for(let j=1;j<=3;j++){const q=Math.max(0,((d+SW)/SW)-j*.16),P2=lerp2(poise,H2,q*q);px(P2[0],P2[1],j<2?'#ffffff':'#e0c8ff')}
 if(s===cur)G.lordTip={x:Math.round(E[0]),y:Math.round(E[1])}}
/* ===== くらやみのまほう（T111。門のぬし。赤い門のぬし・第二形態も dmStrike で使える）=====
   構え：突き立て→部屋の光を吸う（刃が満ちる）→床のひびが主人公の足元へ走る→足元に閉じた門→待つ。そこで予兆（門の合わせ目が赤）、いつもの28Fで柱。
   弾けば光を取り返し（見切り【くらやみのまほうを弾いたときの見切り獲得量】）、当たれば奪われる。部屋は吸うあいだ暗くなり、BGMも小さくなる */
const dmT=()=>{const a=P.preDmPlant,b=a+P.preDmSuck,c=b+P.preDmCrack,d=c+P.preDmOpen;return{plant:a,ab:[a,b],crawl:[b,c],gate:[c,d],cue:d+P.preDmWait}};
function dmStrike(o){return Object.assign({pre:dmT().cue,mv:'dmag',m:1.6,red:true,dmag:true},o||{})}
const dmCur=()=>G.state==='enemy'&&G.strikes?G.strikes.find(s=>s.dmag&&!s.done):null;
const dmNog=()=>!has('gauge');/* 見切りの増減がないとき */
/* 部屋の暗さ（0〜【くらやみのまほうの暗さ】）。弾いたら（ジャスト回避・ガードも）すぐ、当たればゆっくり戻る。止めのあいだは暗いまま */
/* 第二形態は二撃（二撃目は頭上の穴）。部屋の暗さと音の時刻は、一撃目の構えから数える（二撃とも済むまで暗いまま） */
const dmAll=()=>G.strikes?G.strikes.filter(s=>s.dmag):[];
function dmLv(){if(dmCur()){const T=dmT(),t=G.et-dmAll()[0].start;return t<T.ab[0]?0:P.dimDm*Math.min(1,(t-T.ab[0])/Math.max(1,P.preDmSuck))}
 const d=G.dm;if(!d)return 0;const a=G.anim-d.at;if(a<0)return P.dimDm;const v=P.dimDm*(1-a/Math.max(1,d.res?P.backDmParry:P.backDmHit));if(v<=0){G.dm=null;return 0}return v}
const dmDuck=()=>{if(!G||!G.en)return 1;const v=dmLv();return P.dimDm>0?1-(1-P.volDm)*v/P.dimDm:1};
function dmStep(){const s=dmCur();if(!s)return;const T=dmT(),t=G.et-dmAll()[0].start;if(t===T.ab[0])SFX.dmSuck();if(t===T.crawl[0])SFX.dmCrack();if(t===T.gate[0])SFX.dmOpen();if(G.et===s.impact-3)SFX.dmPillar();
 if(t===P.preDmRsPush&&G.en.key==='fallen'&&!G.en.p2)SFX.dmKin()}/* 赤い門のぬし：銀が一度だけ押し返す（T112） */
/* 一撃ぶんの見切り（技ごとの合計を、撃の数で割る。第二形態は二撃） */
const dmShare=v=>Math.round(v/Math.max(1,dmAll().length));
/* 赤のパリィのうち、この技で受け取る分：mkParry と「見切った！」の25を合わせても、一撃ぶんを超えない */
const dmBase=()=>Math.min(P.mkParry,dmShare(P.mkDmParry)),dmCut=()=>Math.max(0,Math.min(25,dmShare(P.mkDmParry)-P.mkParry));
/* 弾いた：閃光は白だけ。見切りは合計で【くらやみのまほうを弾いたときの見切り獲得量】（赤のパリィの「見切った！」25 を含む）。ゲージがなければブレイクの数で返す */
function dmParried(s){const e=G.en;flash(['#ffffff','#000000','#ffffff','#000000']);gain(Math.max(0,dmShare(P.mkDmParry)-P.mkParry-25));sfxAt(P.sndDmBackF,()=>SFX.dmBack())/* ゲームの時間で遅らせる（T349） */;
 if(dmNog()&&has('brk')&&G.mode!=='tut'&&dmAll().length<2)e.brk+=P.brkDmNog-1}/* 二撃の技は、弾いた数がそのまま2 */
function dmDone(s){const L=dmAll();if(L.some(x=>!x.done))return;/* 光が戻るのは最後の撃のあと。二撃とも弾いたときだけ、取り返す */
 const res=s.res==='parry'&&L.some(x=>!x.cx&&x.res!=='parry')?'guard':s.res;G.dm={at:G.anim+G.stop,res};G.dmHr={at:G.anim+G.stop,res,en:G.en}}/* dmHr は主人公の構え（T128。部屋が明るくなっても残す） */
/* 弾いた・受けたあとの主人公の時刻（止めが明けてから。止めのあいだは負）。なければ null */
function dmHr(){const d=G.dmHr;if(!d||d.en!==G.en)return null;const a=G.anim-d.at;return a<-90||a>Math.max(P.dmHrMagicF,P.dmHrRiseAt)?null:{a,res:d.res}}
