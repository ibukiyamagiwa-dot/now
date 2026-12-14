/* ===== 骨組み：毒キノコ（design/v2/shroom.js。T147）。
   共有の部分（Buf・PDEF・joints・add・rot・lerp など）と入口（render・on・tip など）は js/24r-rig.js。ここの名前は、ほかの骨組みのファイルと一つの入れ物（RIG の中）を分けあう（RIG.def で登録し、読みこみ終わりに一つにまとめる）。
   ほかの骨組みのファイルの名前も使えるが、使うときはそのファイルの名前を grep で引く。 ===== */
RIG.def('shroom',function(){
 /* ---- 毒キノコ（T071）：design/v2/shroom.js の MUV・色・MUSHIELD・muKid・shroomFig をそのまま移したもの（下の「資料集から」の間。直すときは資料集を先に直して写し直す）。
   形の変わる体の骨格（騎士の部品を使わない）。資料集どおり k=1.6 で、ゲームの拡大はかけない（nat）。
   覚悟の段は MUV のかさと柄の色そのもので出すので、ゲームの段の色（nCol の tint）は重ねない。いまの赤いかさ（NSPR.shroom）と黄色い目（EYE.shroom）は使わない（目は光らない）。
   チュートリアルの「ねむりキノコ」は、覚悟1のかさだけを橙に塗りかえる（MUTUT。柄・ひだ・目・盾の跡の銀はそのまま）。
   ちがうのは、姿勢の入れ物の名前 P を Q にしたこと、資料集が PDEF に足していた姿勢の初めの値を MUPDEF に分けたことだけ（台帳の P とぶつけない。CLAUDE.md の決まり⑤） ---- */
 const MUW=64,MUHH=46,MU_OX=4;
 const MUS={k:1.6,hk:1,lk:1,tk:1,pose:{}};
 const MUPDEF={muSq:1,muTilt:0,muGill:0,muBend:0,muGone:0};
 /* ---- 資料集から（design/v2/shroom.js） ---- */
 const MUV={
  n:{lbl:'覚悟1 ふつう',name:'毒キノコ',cap:['#12242a','#1e424c','#2c5c68','#3e7684'],stem:['#383a3a','#666866','#8a8b88'],kids:0,thread:0,eyes:2},
  r:{lbl:'覚悟2 赤い',name:'赤い毒キノコ',cap:['#2c0e14','#561c28','#762a38','#923a48'],stem:['#3c3434','#6a605e','#8a7e7a'],kids:1,thread:0,eyes:2},
  k:{lbl:'覚悟3 黒い',name:'黒い毒キノコ',cap:['#121214','#262628','#38383c','#4c4a50'],stem:['#2a2a2c','#48484a','#626264'],kids:2,thread:1,eyes:2},
  v:{lbl:'覚悟4 紫の',name:'紫の毒キノコ',cap:['#181224','#30243e','#443456','#5a466e'],stem:['#2a2432','#463e50','#5e5668'],kids:2,thread:1,eyes:3}};
 const MUEYE='#8a8458',MUEYE3='#7a3a50',MUSILVER=['#6e7280','#aab0bc'],MUGILL=['#0c181c','#152a32','#203e48'],MUSP=['#2a4048','#46666e','#648690'],MUROOT=['#22201e','#363430'],MUTHR=['#0c0614','#22142e'];
 /* 盾の跡：主人公の「はじまり」の盾の形（上が平ら、下がとがる）。かさの面の座標 */
 const MUSHIELD=[[-2.2,-2.6],[2.2,-2.6],[2.2,-.2],[1.2,1.6],[0,2.6],[-1.2,1.6],[-2.2,-.2]];
 function muKid(B,x,oy,s,V,tag){/* 根元の子キノコ：あとから倒れた者。のまれた分だけ増える */const C=V.cap,St=V.stem;
  B.poly([[x-.8*s,oy],[x+.8*s,oy],[x+.6*s,oy-3*s],[x-.6*s,oy-3*s]],St[0],St[1],St[0],tag);
  const pts=[];for(let i=0;i<=8;i++){const a=Math.PI+i*Math.PI/8;pts.push([x+Math.cos(a)*2.6*s,oy-3*s+Math.sin(a)*2*s])}pts.push([x+2.2*s,oy-2.6*s],[x-2.2*s,oy-2.6*s]);B.poly(pts,C[1],C[2],C[0],tag);B.set(x,oy-4.2*s,MUSILVER[0],2)}
 function shroomFig(B,ox,oy,S,P0,T){const Q=Object.assign({},PDEF,MUPDEF,S.pose||{},P0||{}),k=S.k,V0=MUV[Q.tint]||MUV.n,V=Q.muCap?Object.assign({},V0,{cap:Q.muCap}):V0,C=V.cap,St=V.stem,t=T||0;
  const sq=Q.muSq,bx=ox+(Q.x||0)*k,H=7.6*k*sq,W=2.3*k/Math.sqrt(Math.max(sq,.74)),/* 縮んでも柄は太りすぎない（床の下へはみ出さない） */bend=(Q.muBend||0)*k,lift=(Q.lift||0)*k;
  const base=[bx,oy-lift],top=[bx+bend,oy-lift-H],tilt=Q.muTilt||0;
  const rx=8.6*k*(1+(1-sq)*.12),ry=5.6*k,gs=Q.muGill||0;
  /* かさの面の座標 → 画面。原点は柄の先（かさの裏のまん中）。tilt＞0 で後ろ（右）へ反る */
  const W2=(lx,ly)=>{const r=rot([lx,ly-ry*.18],tilt);return[top[0]+r[0],top[1]+r[1]]};
  const J={k,c:[bx,oy-lift-H*.5],hip:base,sc:W2(0,-ry*.5),head:W2(0,-ry*.5),neck:top,front:W2(-rx*.95,ry*.05),tip:W2(-rx*.95,ry*.05),hdF:W2(-rx,0),
   rimF:W2(-rx*.92,ry*.12),gill:W2(-rx*.3,ry*.3),stud:W2(-rx*.34,-ry*.48-.2*k*.95),footF:[bx-3*k,oy],footB:[bx+3*k,oy],lean:-tilt,P:Q};
  if(Q.muGone)return J;/* 撃破：灰になって崩れたあと（体は描かない） */
  /* 根元の菌糸：主人公の側（前）へ長く、うしろへ短く（次の苗床をさがしている） */
  for(const[dx,len,dy]of[[-1,9,.15],[1,4,.15],[-1,5,.45],[1,2.5,.45]]){for(let i=0;i<len*k*.8;i++)B.set(bx+dx*(W*.8+i),oy-1+Math.round(i*dy*.2),i%3===2?MUROOT[0]:MUROOT[1],2)}
  if(V.kids>=2)muKid(B,bx+6.4*k,oy,k*.75,V,1);
  /* 柄：倒れた者から伸びる、色の抜けた骨の色。根元が少しふくらむ */
  B.tube([base[0],base[1]-1],[bx+bend*.15,oy-lift-H*.5],top,W*1.25,W*.85,St[1],St[2],St[0],1);
  /* 目：くらやみが付けた目。光らない。紫の段で三つ */
  const ey=lerp(base[1],top[1],.72),exc=lerp(base[0],top[0],.72)-W*.25,EX=V.eyes>=3?[-1.6,0,1.6]:[-1.1,1.1];
  EX.forEach((f,i)=>{const x=exc+f*k*.9,y=ey+(V.eyes>=3&&i===1?-1.4*k:0),col=V.eyes>=3&&i===1?MUEYE3:MUEYE;B.set(x,y,col,2);B.set(x,y+1,St[0],2)});
  /* かさの裏（ひだ）：どの段でも暗い青緑。ためると下へふくらむ */
  const sag=ry*(.24+gs*.4),under=[];for(let i=0;i<=12;i++){const u=i/12,lx=lerp(rx*.96,-rx*.96,u);under.push(W2(lx,Math.sin(u*Math.PI)*sag))}
  B.poly([W2(rx*.96,0),...under,W2(-rx*.96,0)],MUGILL[1],MUGILL[2],MUGILL[0],1);
  for(let i=1;i<8;i++){const u=i/8,lx=lerp(-rx*.85,rx*.85,u),a=W2(lx*.35,0),b=W2(lx,Math.sin((1-(lx/rx+1)/2)*Math.PI)*sag*.9);B.line(a[0],a[1],b[0],b[1],MUGILL[0],2)}
  /* ためた胞子：ひだの間に、くすんだ青緑の粒（光らない） */
  if(gs>0){const n=Math.round(10*gs);for(let i=0;i<n;i++){const u=((i*.618)%1),lx=lerp(-rx*.8,rx*.8,u),ly=Math.sin(u*Math.PI)*sag*(.4+((i*7)%5)*.1);const p=W2(lx,ly);B.set(p[0],p[1],i%3?MUSP[1]:MUSP[2],2)}}
  /* かさ：盾の下で育った丸い屋根 */
  const cap=[];for(let i=0;i<=16;i++){const a=Math.PI+i*Math.PI/16;cap.push(W2(Math.cos(a)*rx,Math.sin(a)*ry))}B.poly(cap,C[1],C[2],C[0],1);
  for(let i=0;i<=24;i++){const u=i/24,p=W2(lerp(-rx*.98,rx*.98,u),-.6);B.set(p[0],p[1],C[0],2)}
  /* 盾の跡：ふちが押しつけられた筋（明るい筋と、その内の暗い溝）と、まん中に残った銀の突起 */
  const sc=[-rx*.34,-ry*.48],sk=k*.95,sp=MUSHIELD.map(([x,y])=>W2(sc[0]+x*sk,sc[1]+y*sk));
  /* 押された跡なので、くぼんだ溝（暗い）が主で、光を受ける上の辺だけが一段明るい。描いた紋章に見えないように */
  for(let i=0;i<sp.length;i++){const a=sp[i],b=sp[(i+1)%sp.length];B.line(a[0],a[1],b[0],b[1],i===0?C[3]:C[0],2)}
  {const m=W2(sc[0],sc[1]-.2*sk);B.set(m[0],m[1],MUSILVER[1],2);B.set(m[0]+1,m[1]+1,MUSILVER[0],2)}
  /* 黒い段から：かさのふちから黒い菌糸が垂れる（中の死んだ光が、くらやみにしみ出されて垂れる） */
  if(V.thread){for(const[f,len]of[[-.7,5],[-.2,3],[.45,6],[.85,4]]){const a=W2(f*rx,.2*ry);const sw=Math.sin(t*.06+f*4)*.8;for(let i=0;i<len*k*.6;i++)B.set(a[0]+sw*i/(len*k),a[1]+1+i,i%2?MUTHR[1]:MUTHR[0],2)}}
  if(V.kids>=1)muKid(B,bx-5.6*k,oy,k*.6,V,1);
  return J} /* ---- 資料集から（ここまで） ---- */
 /* チュートリアルの「ねむりキノコ」：覚悟1のかさだけを橙に（15-tutorial.js の col #d98a3a を明るい面に、暗い3色をそこから） */
 const MUTUT=['#3a1e0c','#7a4218','#b06a2a','#d98a3a'];
 const muTut=e=>G.mode==='tut'&&!e.tint;
 /* 立ち絵（mu_idle）：96F で、ゆっくり息をするように柄がわずかに縮んでは伸び、かさが揺れる（資料集の muIdlePP） */
 const muIdle=t=>({muSq:1+Math.sin(t*Math.PI/48)*.035,muTilt:Math.sin(t*Math.PI/48+.8)*.05});
 const isMU=e=>!!e&&e.kind==='shroom';
 /* ---- 技（design/v2/shroom.js の mu_spore・mu_rootg・mu_rooth。T148） ----
    胞子：構えに入りきるのは12F、合図（いまの「待ち18Fのあと」）でかさの前のふちが白く光り、合図から28F（ゲームの撃）でかさを振り下ろす。
      胞子の帯は振り下ろしと同時に出て、【毒キノコ：胞子の帯の届く時間】で当たる所に届く（資料集の WH＝撃−6、帯は撃−5から撃まで）。胞子は光らない。
      弾くと、銀の剣にためた光が胞子を払い、散る粒は2Fだけうすい青に縁どられて灰になり、10Fで消える。
    根：ガードしたら盾の面、受けたら胸と腰に胞子が広がり、【毒キノコ：根の育つ長さ】かけて根が広がる。根は毒が続くあいだ残り、かいふくで毒が消えると一緒に消える（ルールはいまのまま。絵だけ）。
      盾・胸・腰の場所は、主人公の絵が描いた所から取る（HERO.parts。盾のまん中は資料集の heroShield と同じ計算）。
    帯・はじけ・根は主人公より手前に描く（RIG.front から muFront）。 */
 const MU_IDLE={muSq:1,muTilt:0},MU_HOLD={muSq:.74,muTilt:.42,muGill:.85,muBend:1.6,x:3},MU_HOLD2=Object.assign({},MU_HOLD,{muGill:1,muTilt:.46}),
  MU_WHIP={muSq:1.18,muTilt:-.62,muGill:0,muBend:-3.4,x:-3},MU_AFTER={muSq:1.04,muTilt:-.3,muGill:0,muBend:-1.6,x:-2};
 const MUBURN=['#5a7a96','#9ac8e8','#d0ecff']/* 主人公の光（うすい青）。合図の白より暗い縁 */,MUASH=['#3a3a40','#4e4e54','#5e5e64'];
 const MUBASE=Object.assign({},PDEF,MUPDEF,{x:0,lift:0});
 const MU_HOLDIN=12,MU_CU=18,MU_END=50/* 撃から立ち絵に戻りきるまで（資料集の len 96 − 撃 46） */;
 function muKeyAt(ks,T){let a=ks[0],b=null;for(const k of ks){if(k.t<=T)a=k;if(k.t>=T){b=k;break}}const A=Object.assign({},MUBASE,a.p);if(!b||b===a)return A;
  const Bp=Object.assign({},MUBASE,b.p),u=EZ[b.e||'io'](cl01((T-a.t)/(b.t-a.t))),o={};for(const k in Bp)o[k]=typeof A[k]==='number'&&typeof Bp[k]==='number'?A[k]+(Bp[k]-A[k])*u:(u<.5?A[k]:Bp[k]);return o}
 /* この番の胞子：時刻はゲームの撃から（始まり・合図・撃） */
 function muPlan(L){const s=L.find(q=>!q.cx&&!q.fake);if(!s)return null;const st=s.start,c=s.cue,h=s.impact,F=Math.max(1,P.muSporeFly),wh=Math.max(c,h-F-1),q=cl01((c-st)/MU_CU),ks=[];let last=-1e9;const put=(t,p,ez)=>{t=Math.max(t,last);ks.push({t,p,e:ez});last=t};
  put(st,MU_IDLE);put(st+MU_HOLDIN*q,MU_HOLD,'out');put(c,MU_HOLD2,'io');put(wh,MU_HOLD2);put(wh+2,MU_WHIP,'in');put(h+4,MU_WHIP);put(h+16,MU_AFTER,'out');put(h+MU_END,MU_IDLE,'io');
  return{s,st,c,h,wh,F,ks,back:h+MU_END}}
 /* ---- パリィされ・ブレイク・やられ（shroom.js の mu_pry・mu_brk・mu_rec・mu_hurt。T149） ----
    パリィされ（大だけ。技が一撃なので）：吹きつけたかさがはね上がり、後ろへ大きく反って、柄が伸びきってのけぞる。ひだから灰になった粒がぱらぱら落ちる（16F）。
    ブレイク：のけぞったあと、止まりの4F後から16Fで、柄が前へくにゃりと折れ、かさのふちが床近くまで垂れる（盾の跡が床を向く）。ひだはしぼむ。
    立て直し：柄がぴんと伸びてかさが起き上がる（4F、少し伸びすぎて縮む）。足もとに土ぼこり。
    やられ：やわらかい柄がぐにゃりとつぶれて戻る。二太刀目でかさが後ろへ揺れる。斬られた所から胞子が粉になって散る（光らない）。
    横の位置（x）は画面で動かす（覚えの sdx）。かさが大きく反ると、キャンバスの端で切れるため */
 const muKitP=P0=>Object.assign({},P0,{muSq:1.16,muTilt:.95,muBend:3.2,muGill:0,x:(P0.x||0)+6});
 const MUBRK=t=>Object.assign({},MUBASE,{muSq:.95+Math.sin(t*.06)*.015,muTilt:-.88,muBend:-4.2,muGill:0,x:-1});
 const MU_MINX=-3/* 弾かれた所が主人公に重ならない（資料集の minX） */;
 function muPose(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;R.rx=R.rx||[];R.hurt=R.hurt||[];R.seen=R.seen||new WeakSet();
  R.enterT=R.boredT=R.downT=null;
  /* 撃破・出現は資料集のキーのまま（弾かれ・斬られを重ねない）。撃破は、倒れる前の姿勢から4Fでつなぐ */
  if(G.ko){let o;if(G.ko.down0!=null){R.downT=muDownT(e,koDownD());if(R.koFrom==null)R.koFrom=R.prev||Object.assign({},MUBASE,muIdle(t));o=muKeyAt(MU_DOWN_KS,R.downT);if(R.downT<4)o=mixP(R.koFrom,o,ease.out(cl01(R.downT/4)));o.muGone=R.downT>=MD_G?1:0}else o=R.prev||Object.assign({},MUBASE,muIdle(t));R.key='ko';R.prev=o;return muOut(R,o)}
  R.koFrom=null;
  if(G.state==='enter'&&G.enter&&G.enter.rig){R.enterT=G.enter.t;const o=muKeyAt(MU_ENTER_KS,R.enterT);o.muGone=R.enterT<ME_G?1:0;R.key='enter';R.prev=o;R.from=null;return muOut(R,o)}
  if(G.state==='enemy'&&G.en===e&&G.strikes&&R.muL!==G.strikes){R.muL=G.strikes;R.pl=muPlan(G.strikes)}
  const inTurn=G.state==='enemy'&&G.en===e&&R.muL===G.strikes;if(inTurn)R.base=t-G.et;
  const pl=R.pl,T=pl?t-R.base:0;let o,key;
  if(e.broken){key='brk'}
  else if(pl&&T>=pl.ks[0].t&&T<pl.back){key='atk';o=muKeyAt(pl.ks,T);/* ためるあいだ、ひだがさらにふくらむ（資料集の pp） */if(T>=pl.c&&T<pl.wh)o.muGill=(o.muGill||0)+(T-pl.c)/Math.max(1,pl.wh-pl.c)*.12}
  else if(R.recAt!=null&&t-R.recAt<20){key='rec';o=Object.assign({},MUBASE,muIdle(t))}/* 立て直してすぐ次の番が来たら、技を先に（技の始まりは立ち絵なので、つながる） */
  else if(G.bored&&G.state==='cmd'&&e===G.en){key='bored';R.boredT=t-G.bored.at;o=muKeyAt(MU_BORED_KS,R.boredT);const b=muIdle(R.boredT);o.muSq+=b.muSq-1;o.muTilt+=b.muTilt}
  else{key='idle';o=Object.assign({},MUBASE,muIdle(t))}
  if(key!=='atk'&&key!=='brk'&&!inTurn)R.pl=null;
  if(key!==R.key){const old=R.key;R.key=key;R.from=R.prev;R.at=t;R.dur=6;R.ez='io';
   if(old==='brk'&&key==='atk'){R.recAt=t}
   if(old==='brk'&&key!=='brk'&&key!=='atk'){R.dur=4;R.ez='back';R.recAt=t;R.key=key='rec';o=Object.assign({},MUBASE,muIdle(t))}
   /* 立て直してすぐ技に入るときも、ぴんと立つ（4F、少し行き過ぎて収まる） */if(key==='atk'&&(old==='brk'||old==='rec')){R.dur=4;R.ez='back'}}
  if(key==='brk')o=Object.assign({},R.from||MUBASE);else if((key!=='atk'||R.recAt!=null&&R.at-R.recAt<20)&&R.from&&t-R.at<R.dur)o=mixP(R.from,o,ease[R.ez](cl01((t-R.at)/R.dur)));
  o=Object.assign({},o);
  /* パリィされた胞子を拾う。弾かれた瞬間の姿勢（技のキーの撃の時刻）から、かさがはね上がる形へ */
  if(G.state==='enemy'&&G.en===e&&G.strikes)for(const q of G.strikes){if(q.done&&q.res==='parry'&&!q.cx&&!q.fake&&!R.seen.has(q)){R.seen.add(q);const PS=pl?muKeyAt(pl.ks,q.impact):Object.assign({},MUBASE);if(PS.x!=null&&PS.x<MU_MINX)PS.x=MU_MINX;R.rx.push({at:t-Math.max(0,G.et-q.impact),kind:'b',T:muKitP(PS)})}}
  R.rx=R.rx.filter(r=>t-r.at<STOP+60);
  for(const r of R.rx){const d=t-r.at,w=key==='brk'&&d>=0?Math.min(1,(d+1)/4):pryW(r,d);if(w>0)o=mixP(o,r.T,w);if(d>=0&&d<STOP)o.x=(o.x||0)+((t&1)?1:-1)*2*(1-d/STOP)}
  /* ブレイク：止まりの4F後から16Fで、柄が折れてかさが垂れる（mu_brk の brk.at） */
  if(key==='brk'){const r=R.rx.length?R.rx[R.rx.length-1]:null,T0=(r?r.at:R.at)+STOP+4,u=ease.io(cl01((t-T0)/16));if(u>0)o=mixP(o,MUBRK(t),u)}
  /* 立て直し：ぴんと立つ（少し伸びすぎて縮む） */
  if(key==='rec'){const d=t-R.recAt;if(d>=4&&d<12)o.muSq=(o.muSq||1)+Math.sin((d-4)/8*Math.PI)*.06}
  /* やられ：つぶれて戻る。ブレイク中は押されるだけ */
  if(e.hurt>0&&!R.lastHurt){const two=R.hurt.length&&t-R.hurt[R.hurt.length-1].at<30;R.hurt.push({at:t,two})}R.lastHurt=e.hurt;
  R.hurt=R.hurt.filter(h=>t-h.at<60);
  if(R.hurt.length){let A=0,Bk=0;for(const h of R.hurt){if(h.two)Bk=Math.max(Bk,kb(t-h.at,key==='brk'?8:9));else A=Math.max(A,kb(t-h.at,6))}const m=Math.max(A,Bk);
   if(key==='brk'){o.x=(o.x||0)+1.5*A+2.5*Bk;o.muSq=(o.muSq||1)-.08*m}else{o.x=(o.x||0)+2*A+3*Bk;o.muSq=(o.muSq||1)-.16*m;o.muTilt=(o.muTilt||0)+.25*Bk-.1*A}}
  R.prev=o;return muOut(R,o)}
 function muOut(R,o){const P0=Object.assign({},o);R.sdx=Math.round((P0.x||0)*MUS.k);P0.x=0;R.posture=P0;return P0}
 /* ひだから落ちる灰（mu_pry の fx）・立て直しの土ぼこり（mu_rec）・斬られた所から散る胞子の粉（mu_hurt） */
 const MUFL=MUHH,MUDUST=['#3e4a4e','#2a3438'],muDust=(B,x,d,w)=>{if(d<0||d>=10)return;for(let q=0;q<w;q++)B.set(x-w+q*2+(q<w/2?-d*.6:d*.6),MUFL-((d+q)%3),q%2?MUDUST[0]:MUDUST[1],5)};
 function muHitFx(B,J,R){const t=G.anim;
  for(const r of R.rx){const d=t-r.at-STOP;if(d<0||d>=16)continue;for(let s=0;s<4;s++){const x=J.gill[0]+(s-1.5)*4,y=Math.min(MUFL-1,J.gill[1]+2+d*.9+s%2);B.set(x,y,MUASH[s%3],5)}}
  if(R.recAt!=null&&t-R.recAt<10)muDust(B,J.c[0],t-R.recAt,8);
  const hp=[J.front[0]+4,J.front[1]];
  for(const h of R.hurt){const d=t-h.at;if(d<0||d>=14)continue;for(let i=0;i<6;i++){const q=muHs(i,h.two?4:3),x=hp[0]+3+d*(1+q)*.7,y=hp[1]-2-d*(1.1-q)+d*d*.1;if(y<MUFL)B.set(x,y,MUSP[i%3],5)}}}
 /* ---- 帯・はじけ・根（画面に、主人公より手前） ---- */
 const muHs=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
 const muPx=(x,y,c)=>px(Math.round(x),Math.round(y),c);
 /* 胞子のかたまり（資料集の muPuff。光らない） */
 function muPuffS(x,y,r,seed,a,cols){const CC=cols||MUSP;for(let i=0;i<Math.round(6+r*2);i++){const q=seed*13+i*2.399,rr=r*((i*.37)%1),X=x+Math.cos(q)*rr,Y=y+Math.sin(q)*rr*.8;if(a<1&&((i+seed)%3)<(1-a)*3)continue;muPx(X,Y,i%3===0?CC[2]:i%3===1?CC[1]:CC[0])}}
 /* 根（資料集の muRoots）：くすんだ青緑の細い糸が、くっついた胞子から放射状にのびる。g＝育ち（0〜1） */
 function muRootsS(c,g,seed,n,len){if(g<=0)return;for(let i=0;i<n;i++){const a=(muHs(i,seed)*2-1)*Math.PI*.9+(i%2?Math.PI:0),L=len*g*(.55+muHs(i,seed+1)*.45);let x=c[0],y=c[1];for(let s=0;s<L;s++){x+=Math.cos(a+Math.sin(s*.9+i)*.5)*.8;y+=Math.sin(a+Math.sin(s*.9+i)*.5)*.8;muPx(x,y,s%3===2?MUSP[1]:MUSP[2])}}
  for(let i=0;i<Math.round(3+g*4);i++)muPx(c[0]+(muHs(i,seed+2)-.5)*4,c[1]+(muHs(i,seed+3)-.5)*4,i%2?MUSP[1]:MUSP[2])}
 /* 主人公の盾・胸・腰（画面）。主人公の新しい絵がないときは、立ち位置からおおよそで */
 const muParts=()=>{const p=typeof HERO!=='undefined'&&HERO.parts?HERO.parts():null;if(p)return{sh:[p.sh.x,p.sh.y],ch:[p.ch.x,p.ch.y],wa:[p.wa.x,p.wa.y],ks:p.ks};return{sh:[HX+14,FLOOR-20],ch:[HX+6,FLOOR-22],wa:[HX+6,FLOOR-12],ks:2}};
 /* 胞子の帯が向かう所：主人公の胸の少し前（撃の前は、受けるかガードするか弾くかがまだ決まっていない） */
 const muAim=M=>[M.ch[0]+4,M.ch[1]+1];
 function muFront(e){const R=st(e),h=G.hero,t=G.anim,M=muParts();R.rt=R.rt||[];R.fxs=R.fxs||[];R.seenS=R.seenS||new WeakSet();
  const inTurn=G.state==='enemy'&&G.en===e&&G.strikes;
  if(inTurn){const pl=R.muL===G.strikes?R.pl:null;
   /* 帯：振り下ろしと同時に、かさの前のふちから当たる所へ（資料集どおり、かたまり6つが伸びていく） */
   if(pl&&R.rimS){const d=G.et-(pl.h-pl.F);if(d>=0&&d<=pl.F){const r0=R.rimS,tg=muAim(M),u=d/pl.F,N=Math.max(5,Math.round(Math.hypot(tg[0]-r0[0],tg[1]-r0[1])/14))/* 資料集の間合い（70）では6つ。ゲームの間合いは広いので、同じつまり方になるよう数を増やす */;for(let s=0;s<=N;s++){const v=u*(s/N);muPuffS(lerp(r0[0],tg[0],v),lerp(r0[1],tg[1],v)+Math.sin(s*1.7)*2,1.5+v*3,s,1)}}}
   for(const q of G.strikes){if(!q.done||q.fake||q.cx||R.seenS.has(q))continue;R.seenS.add(q);const at=t-Math.max(0,G.et-q.impact);
    if(q.res==='parry')R.fxs.push({at,k:'p',tg:muAim(M)});
    else if(q.res==='guard'||!q.res){if(q.res==='guard')R.fxs.push({at,k:'g'});else R.fxs.push({at,k:'h'});if(h&&h.psn>0&&G.mode!=='tut')R.rt.push({at,g:q.res==='guard'})}}}
  /* はじけ：弾いた（うすい青に2F縁どられて灰に。10F）・ガードした（盾の面に広がる。8F）・受けた（胸に広がる。10F） */
  R.fxs=R.fxs.filter(f=>t-f.at<12);
  for(const f of R.fxs){const d=t-f.at;
   if(f.k==='p'){const a=Math.max(0,1-d/10);if(a>0)for(let s=0;s<5;s++){const an=-.9+s*.45,x=f.tg[0]+8+Math.cos(an)*d*1.6,y=f.tg[1]+Math.sin(an)*d*1.2;muPuffS(x,y,1.5+d*.25,s+3,a,d<2?MUBURN:MUASH)}}
   else if(f.k==='g'){if(d<8){const c=M.sh;for(let s=0;s<6;s++){const a=-1.4+s*.55;muPuffS(c[0]+Math.cos(a)*d*.9,c[1]+Math.sin(a)*d*1.1,1.2,s+7,1-d/8)}}}
   else if(d<10){const c=M.ch;for(let s=0;s<7;s++){const a=s*.9;muPuffS(c[0]+Math.cos(a)*d*.6,c[1]+Math.sin(a)*d*.5,1.2,s+5,1-d/10)}}}
  /* 根：毒のあいだ残る。かいふくで毒が消えると一緒に消える */
  if(!h||!(h.psn>0)){R.rt.length=0;return}
  const GR=Math.max(1,P.muRootGrow);
  for(const r of R.rt){const d=t-r.at;if(d<4)continue;
   if(r.g)muRootsS(M.sh,Math.min(1,(d-4)/GR),11,5,6);
   else{muRootsS([M.ch[0],M.ch[1]-2],Math.min(1,(d-4)/GR),21,4,5);muRootsS([M.wa[0]+2,M.wa[1]],Math.min(1,(d-10)/GR),31,3,4)}}}
 /* ---- 出現・ひまなとき・撃破（shroom.js の mu_enter・mu_bored・mu_down。T150） ----
    出現（110F）：床に、くすんだ青緑のしみ（足元で冷えて死んだ光）がある。8Fから菌糸が先に這い出し、16Fでかさが床を押し上げて出て、44Fで柄が伸びきる。
      少し行き過ぎて縮み、収まる。70Fでぶるっと震えて、ひだから胞子を少しこぼす。光らない。
    ひまなとき（130F）：柄を伸ばしたまま、かさを少し前へかしげ（ほぼ水平）、前へのびた菌糸の先が少し這い出して、何もないので引っこむ。かさを起こして揺れ、胞子が少しこぼれる。
    撃破（モブの96F。【撃破の長さ（モブ）】に合わせて伸び縮み）：柄がしおれ、かさが前へ傾く。10Fで共通の芯（閃光と、かさのかけらと胞子の灰）、12Fで体は灰になって崩れ、
      低い灰の小山になる。前へのびていた菌糸は乾いて灰色に。盾の銀の突起だけが落ちてきて、灰の上で一度はねて止まる。
      ゲームでは、灰の小山・乾いた菌糸・銀の突起を、撃破の終わりの24Fでまばらに消して、床に残さない（2026-12-11 Ibuki。遊びに関わる落とし物と取り違えないため） */
 const ME_G=16,ME_U=44,ME_S=70,MU_ENTER_LEN=110;
 const MU_ENTER_KS=[{t:0,p:{muSq:.3,muTilt:.06}},{t:ME_G,p:{muSq:.3,muTilt:.06}},{t:ME_U,p:{muSq:1.12,muTilt:-.04},e:'out'},{t:ME_U+6,p:{muSq:.94}},{t:ME_U+12,p:{muSq:1.03},e:'io'},{t:ME_U+18,p:{muSq:1},e:'io'},
  {t:ME_S,p:{}},{t:ME_S+3,p:{muTilt:.1}},{t:ME_S+6,p:{muTilt:-.1}},{t:ME_S+9,p:{muTilt:.06}},{t:ME_S+12,p:{muTilt:-.03}},{t:ME_S+16,p:{}},{t:MU_ENTER_LEN,p:{}}];
 const MB_L=20,MB_H=70,MB_R=96,MU_BORED_LEN=130;
 const MU_BORED_KS=[{t:0,p:{}},{t:MB_L,p:{muTilt:-.12,muBend:-.6,muSq:1.06},e:'io'},{t:MB_H,p:{muTilt:-.14,muBend:-.7,muSq:1.06},e:'io'},{t:MB_R,p:{muTilt:.04},e:'io'},{t:MB_R+4,p:{muTilt:-.06}},{t:MB_R+8,p:{}},{t:MU_BORED_LEN,p:{}}];
 const MD_W=10,MD_G=12,MU_DOWN_SRC=96,MD_F0=72/* ここから終わりまでで、灰の小山と銀の突起を消す */;
 const MU_DOWN_KS=[{t:0,p:{}},{t:3,p:{x:2,muTilt:.2,muSq:.9},e:'out'},{t:MD_W,p:{muSq:.7,muTilt:-.3,muBend:-1.5},e:'io'},{t:MU_DOWN_SRC,p:{muSq:.7,muTilt:-.3,muBend:-1.5}}];
 const KOMU={frag:['#2c5c68','#1e424c','#3e7684','#3a3a40'],smoke:['#3a3a40','#4e4e54']},MU_FLASH=10,MU_FLASH_Y=14;/* 撃破の芯：かさのかけらと胞子の灰（ko2.js の KOMAT.mu） */
 const muDownT=(e,d)=>Math.min(MU_DOWN_SRC,Math.round(Math.max(0,d)*MU_DOWN_SRC/downLen(e)));
 const MUBX=(MUW>>1)+MU_OX;
 /* 胞子のかたまり（資料集の muPuff。キャンバスに） */
 function muPuffB(B,x,y,r,seed,a){for(let i=0;i<Math.round(6+r*2);i++){const q=seed*13+i*2.399,rr=r*((i*.37)%1);if(a<1&&((i+seed)%3)<(1-a)*3)continue;B.set(x+Math.cos(q)*rr,y+Math.sin(q)*rr*.8,i%3===0?MUSP[2]:i%3===1?MUSP[1]:MUSP[0],4)}}
 /* 出現の床のしみ（体より奥。出てくる前からあり、生えてからうすれる） */
 function muStain(B,t){const a=t<ME_G?1:Math.max(.35,1-(t-ME_G)/30);for(let i=0;i<22;i++){if(muHs(i,41)>a)continue;B.set(MUBX-14+i*1.4,MUFL-1+(i%4===1?-1:0),i%3?MUSP[0]:MUGILL[1],1)}}
 function muEnterFx(B,J,t){if(t>=8&&t<ME_G){const n=Math.round((t-8)/(ME_G-8)*10);for(let i=0;i<n;i++){B.set(J.c[0]-2-i,MUFL-1,i%3===2?MUROOT[0]:MUROOT[1],2);if(i<n/2)B.set(J.c[0]+2+i,MUFL-1,MUROOT[1],2)}}
  muDust(B,J.c[0],t-ME_G,8);muDust(B,J.c[0],t-ME_U+6,9);if(t>=ME_S+2&&t<ME_S+20)for(let s=0;s<3;s++){const d=t-ME_S-2;muPuffB(B,J.rimF[0]+s*6,J.rimF[1]+2+d*.7,1,s+2,1-d/18)}}
 function muBoredFx(B,J,t){const g=t<MB_L?0:t<MB_H?(t-MB_L)/(MB_H-MB_L):Math.max(0,1-(t-MB_H)/16),x0=J.footF[0]-9*J.k*.8-1,n=Math.round(g*9);for(let i=0;i<n;i++)B.set(x0-i,MUFL-1+(i%4===3?-1:0),i%3===2?MUROOT[0]:MUROOT[1],2);
  if(t>=MB_R&&t<MB_R+16)for(let s=0;s<2;s++){const d=t-MB_R;muPuffB(B,J.rimF[0]+4+s*8,J.rimF[1]+2+d*.6,1,s+9,1-d/16)}}
 function muDownFx(B,J,t){if(t<MD_G)return;const d=t-MD_G,s0=J.stud,gx=J.c[0]-4,FL=MUFL,a=t<MD_F0?1:Math.max(0,1-(t-MD_F0)/(MU_DOWN_SRC-MD_F0)),put=(x,y,c,z)=>{if(a>=1||muHs(Math.round(x),Math.round(y)+7)<a)B.set(x,y,c,z)};
  /* 灰の小山：かさの青緑が抜けた灰色。だんだん平たく */const hgt=Math.max(2,4-d/24);for(let i=0;i<16;i++){const x=gx-8+i,h=Math.round(hgt*Math.sin((i+.5)/16*Math.PI));for(let y=0;y<h;y++)put(x,FL-1-y,(i+y)%3?MUASH[0]:MUASH[1],2)}
  /* 前へのびていた菌糸は、乾いて灰色になる */for(let i=0;i<14;i++)put(gx-9-i,FL-1,i%3===2?MUASH[0]:'#2e2e32',2);
  /* 銀の突起：かさのあった高さから落ち、灰の上で一度はねて止まる（光らない）。消えるのは小山より少し先 */if(a>.35){const u=Math.min(1,d/14),y=u<1?lerp(s0[1],FL-3,u*u):FL-3-(d<22?Math.abs(Math.sin((d-14)/8*Math.PI))*2:0),x=lerp(s0[0],gx-2,Math.min(1,d/22));B.set(x,y,MUSILVER[1],4);B.set(x+1,y+1,MUSILVER[0],4)}}
 /* ---- 登録（T132の形）。T150 で ?new なしでも新しい絵にした（neu を外した）。技は T148、パリィされ・ブレイク・やられは T149（own）、出現・ひまなとき・撃破は T150 ---- */
 defKind({is:isMU,nat:true,noTint:true,act:true,own:true,dx:true,/* 胞子は離れたまま吹きつける（ゲームの寄せはしない） */slide:()=>0,
  size:[MUW,MUHH],posture:muPose,draw:(B,e,R,posture,t)=>{if(R.enterT!=null)muStain(B,R.enterT);const J=shroomFig(B,MUBX,MUHH,MUS,Object.assign({tint:e.tint||'n'},muTut(e)?{muCap:MUTUT}:null,posture),t);
   if(R.key!=='ko'&&R.key!=='enter')muHitFx(B,J,R);if(R.enterT!=null)muEnterFx(B,J,R.enterT);if(R.boredT!=null)muBoredFx(B,J,R.boredT);if(R.downT!=null)muDownFx(B,J,R.downT);return J},
  /* 合図の場所：かさの前のふち（資料集の cues。胞子が出る所） */
  tip:(e,R,x,y)=>scr(R.J.rimF,x,y,MUW,MUHH),star:(J,x,y)=>scr(J.head,x,y,MUW,MUHH),/* 星はゲームの側で、かさの上の11上に回る */
  fx:(e,x,y)=>{const R=st(e);R.rimS=R.J?(p=>[p.x,p.y])(scr(R.J.rimF,x,y,MUW,MUHH)):null;return tip(e,x,y)},front:muFront,
  down:e=>({len:downLen(e),flash:MU_FLASH,y:MU_FLASH_Y,mat:KOMU}),
  bored:()=>({len:MU_BORED_LEN,taps:[]}),
  enter:()=>MU_ENTER_LEN,
  shw:()=>12});
});
