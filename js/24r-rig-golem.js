/* ===== 骨組み：岩の巨人（design/v2/golem.js。T135）。
   共有の部分（Buf・PDEF・add・rot・dir など）と入口（render・on・tip など）は js/24r-rig.js。ここの名前は、ほかの骨組みのファイルと一つの入れ物（RIG の中）を分けあう（RIG.def で登録し、読みこみ終わりに一つにまとめる。T129）。
   ほかの骨組みのファイルの名前も使えるが、使うときはそのファイルの名前を grep で引く。 ===== */
RIG.def('golem',function(){

 /* ---- 岩の巨人（T064・T065）：design/v2/golem.js の GLV・glBlock・glFist・golemFig・glRubbleFig をそのまま移したもの（下の「資料集から」の間。直すときは資料集を先に直して写し直す）。
   騎士の部品は使わない、石の積み木の体。資料集どおり k=1.9（主人公の約2倍の背）で、ゲームの拡大はかけない（nat）。足元のまん中は、資料集のカードと同じく敵の位置から GL_OX だけうしろ。
   覚悟の段は GLV の石の色そのもので出すので、ゲームの段の色（nCol の tint）は重ねない。胸の印は数える目盛りで、合図ではないので光らせない（印の色は台帳の【岩の巨人：印の消えた色】【岩の巨人：印の灯った色】）。
   ちがうのは、姿勢の入れ物の名前 P を Q（がれきは GP）にしたことと、印の色を台帳から引くことだけ（台帳の P とぶつけない。CLAUDE.md の決まり⑤） ---- */
 const GLW=120,GLHH=96,GL_OX=8,GLS={k:1.9,pose:{ua:2.2,fa:1.9,ua2:1.6,fa2:1.9,ff:-5,fb:5}};
 const GLPDEF={glLit:0,glRubble:0,glHeadY:0};
 /* ---- 資料集から（design/v2/golem.js） ---- */
 const GLV={
  n:{lbl:'覚悟1 ふつう',name:'岩の巨人',st:['#2e2c34','#5a5862','#7e7c88','#a4a2ae'],crack:0,eyes:0},
  r:{lbl:'覚悟2 赤い',name:'赤い岩の巨人',st:['#341e1a','#664038','#8a5a4c','#ac7a66'],crack:1,eyes:0},
  k:{lbl:'覚悟3 黒い',name:'黒い岩の巨人',st:['#18161a','#38343a','#524c56','#6c6670'],crack:2,eyes:1},
  v:{lbl:'覚悟4 紫の',name:'紫の岩の巨人',st:['#1c1424','#3a2c48','#544264','#6e5a80'],crack:2,eyes:3}};
 const glMark=()=>[P.glMarkOff,P.glMarkOn,P.glMarkOn]/* 灯った印は #8a7030 一色（合図の金に近づけない） */,GLSLIT='#0e0a10',GLEYE='#7a3a50',GLSEEP=['#0c0614','#22142e'],GLMORTAR='#1e1c22';
 /* 出自の描きこみ（体の色の範囲で、光らせない。胸の印と拳より目立たせない）：腰に門の扉を締めていた鉄の帯、ひじに扉のちょうつがい。かなめ石に、ぬしが削り取った門の封印の跡 */
 const GLIRON=['#2a2428','#3e363c','#584c52'];
 /* 石の積み木：a から b への角ばった石。継ぎ目の線を一本入れる */
 function glBlock(B,a,b,w,V,front){const S=V.st,u=[b[0]-a[0],b[1]-a[1]],L=Math.hypot(u[0],u[1])||1,n=[-u[1]/L*w,u[0]/L*w];
  B.poly([[a[0]+n[0],a[1]+n[1]],[b[0]+n[0],b[1]+n[1]],[b[0]-n[0],b[1]-n[1]],[a[0]-n[0],a[1]-n[1]]],front?S[1]:S[0],front?S[2]:S[1],S[0]);
  const m=[lerp(a[0],b[0],.5),lerp(a[1],b[1],.5)];for(let i=-1;i<=1;i+=.25)B.set(m[0]+n[0]*i*.9,m[1]+n[1]*i*.9,GLMORTAR,2)}
 function glFist(B,p,k,V,front){const S=V.st,r=2.8*k;B.poly([[p[0]-r,p[1]-r],[p[0]+r,p[1]-r],[p[0]+r,p[1]+r],[p[0]-r,p[1]+r]],front?S[2]:S[1],front?S[3]:S[2],S[0]);for(let i=-r+1;i<r;i+=1.5)B.set(p[0]-r+1,p[1]+i,GLMORTAR,2)}
 function golemFig(B,ox,oy,S,P0,T){const Q=Object.assign({},PDEF,GLPDEF,S.pose||{},P0||{}),k=S.k,V=GLV[Q.tint]||GLV.n,ST=V.st;
  if(Q.glRubble>0)return glRubbleFig(B,ox,oy,S,Q,k,V);
  const hip=[ox+Q.x*k,oy-10*k+(Q.cr||0)-(Q.lift||0)*k],L=-(Q.lean||0),R=v=>add(hip,rot(v,L)),sc=R([0,-15*k]),head=add(R([0,-18.8*k]),[0,-(Q.glHeadY||0)]);
  const shF=R([-6.4*k,-14*k]),shB=R([6*k,-14*k]),elF=add(shF,dir(Q.ua,6.5*k)),hdF=add(elF,dir(Q.fa,6.5*k)),elB=add(shB,dir(Q.ua2,6.5*k)),hdB=add(elB,dir(Q.fa2,6.5*k));
  const footF=[hip[0]+(Q.ff||-5)*k,oy],footB=[hip[0]+(Q.fb||5)*k,oy],kF=[lerp(hip[0]-3*k,footF[0],.5),lerp(hip[1],oy,.5)],kB=[lerp(hip[0]+3*k,footB[0],.5),lerp(hip[1],oy,.5)];
  /* 奥の脚と腕 */glBlock(B,R([3*k,0]),kB,2.4*k,V,false);glBlock(B,kB,footB,2.6*k,V,false);B.poly([[footB[0]-3.4*k,oy],[footB[0]+3.4*k,oy],[footB[0]+3*k,oy-2*k],[footB[0]-3*k,oy-2*k]],ST[0],ST[1],ST[0]);
  glBlock(B,shB,elB,2.4*k,V,false);glBlock(B,elB,hdB,2.8*k,V,false);glFist(B,hdB,k,V,false);
  /* 胴：腰が細く、肩が広い。積んだ石の段 */
  B.poly([R([-4.6*k,1*k]),R([4.6*k,1*k]),R([7.6*k,-13*k]),R([5.4*k,-16*k]),R([-5.8*k,-16*k]),R([-8*k,-13*k])],ST[1],ST[2],ST[0]);
  for(const y of[-4.5,-10])for(let x=-7;x<=7;x+=.5){const w=4.6+(7.6-4.6)*(-y/14);if(Math.abs(x)<w)B.set(...R([x*k,y*k]),GLMORTAR,2)}
  for(const[x,y]of[[-2,-1],[2.5,-7],[-3.5,-7],[1,-12.5]])for(let i=0;i<4;i++)B.set(...R([(x)*k,(y-i*.6)*k]),GLMORTAR,2);
  /* 胸の印三つ：アーチの形に並ぶ。灯ると、くすんだ金（光らない目盛り） */
  /* ゴンで灯った瞬間だけ、その印が白っぽい金でひらめく（Q.glFl＝何番目、Q.glFd＝灯ってからのF。【岩の巨人：ゴンで印がひらめくフレーム】。T208。資料集は「光らせない」） */
  const lit=Math.round(Q.glLit||0),fl=Q.glFl==null?-1:Math.round(Q.glFl),fd=Q.glFd||0;[[-3.2,-8.6],[0,-10.6],[3.2,-8.6]].forEach(([x,y],i)=>{const c=R([x*k,y*k]),on=i<lit,fi=on&&i===fl;
   if(fi&&fd<P.glFlashF/2)for(let dy=-3;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if(Math.abs(dx)+Math.abs(dy+.5)<3.6)B.set(c[0]+dx,c[1]+dy,glMark()[1],2);
   for(let dy=-2;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)B.set(c[0]+dx,c[1]+dy,fi?P.glMarkFl:on?(dy===-2&&dx<1?glMark()[2]:glMark()[1]):(dy===-2?GLMORTAR:glMark()[0]),2)});
  /* 覚悟の段：赤い段からひび、黒い段でひびの奥からくらやみがにじむ */
  if(V.crack){const cr=[[-6,-14],[-4.5,-12],[-5,-10],[-3,-8],[-3.5,-6]],cr2=[[5,-3],[3.5,-1.5],[4,0]];for(const line of V.crack>=2?[cr,cr2]:[cr])for(let i=0;i<line.length-1;i++){const a=R([line[i][0]*k,line[i][1]*k]),b=R([line[i+1][0]*k,line[i+1][1]*k]);B.line(a[0],a[1],b[0],b[1],V.crack>=2?GLSEEP[0]:ST[0],2)}
   if(V.crack>=2)for(const[x,y]of[[-4.6,-11],[-3.2,-7.6],[4,-2]])B.set(...R([x*k,y*k]),GLSEEP[1],2)}
  /* 門の扉を締めていた鉄の帯（腰）。ひじのちょうつがいは腕を描いたあと */
  {B.poly([R([-5*k,-.6*k]),R([5*k,-.6*k]),R([5.3*k,-2.6*k]),R([-5.3*k,-2.6*k])],GLIRON[1],GLIRON[2],GLIRON[0],2);for(const x of[-3.6,0,3.6])B.set(...R([x*k,-1.6*k]),GLIRON[2],2);for(const x of[-4.4,4.4])B.set(...R([x*k,-.4*k]),'#3a2a24',2)}
  /* 頭：かなめ石（上が広く、下が狭い）。横一本ののぞき溝 */
  const H=v=>add(head,rot(v,L-(Q.hd||0)));B.poly([H([-4.2*k,-3*k]),H([4.2*k,-3*k]),H([2.8*k,2.8*k]),H([-2.8*k,2.8*k])],ST[2],ST[3],ST[0]);
  for(let x=-2.8;x<=2.2;x+=.5)B.set(...H([x*k,-.2*k]),GLSLIT,2);
  /* 案C：かなめ石に彫られていた門の封印が、のみで削り取られている（ぬしが印を胸へ移した）。黒い段から、削り跡にくらやみがたまる */
  {/* 削り跡：のみの縦の筋の集まり（長さも間もそろえない）。左の角に、閉じた門の紋章の線が削り残っている */
   for(const[x,y0,y1,c]of[[-1.6,-2.3,-1.3,0],[-.8,-2.1,-1.6,1],[0,-2.4,-1.1,0],[.7,-2.0,-1.4,1],[1.5,-2.3,-1.7,0]]){const p=H([x*k,y0*k]),q=H([x*k,y1*k]);B.line(p[0],p[1],q[0],q[1],c?ST[1]:GLMORTAR,2)}
   for(const[x,y]of[[-2.4,-2.5],[-1.9,-2.5],[-2.4,-2.0]])B.set(...H([x*k,y*k]),ST[0],2);
   if(V.crack>=2)for(const[x,y]of[[0,-1.4],[-1.6,-1.6]])B.set(...H([x*k,y*k]),GLSEEP[1],2)}
  if(V.eyes){const E=V.eyes>=3?[-2.2,-.6,1]:[-1.4];for(const x of E)B.set(...H([x*k,-.2*k]),GLEYE,2)}
  /* 手前の脚と腕 */glBlock(B,R([-3*k,0]),kF,2.6*k,V,true);glBlock(B,kF,footF,2.8*k,V,true);B.poly([[footF[0]-3.8*k,oy],[footF[0]+3.4*k,oy],[footF[0]+3*k,oy-2*k],[footF[0]-3.4*k,oy-2*k]],ST[1],ST[2],ST[0]);

  glBlock(B,shF,elF,2.6*k,V,true);glBlock(B,elF,hdF,3*k,V,true);glFist(B,hdF,k,V,true);
  for(const[e,f]of[[elB,false],[elF,true]]){/* ひじに門のちょうつがい（腕が扉のように振れる） */for(let dy=-2;dy<=2;dy++)for(let dx=-1;dx<=1;dx++)B.set(e[0]+dx,e[1]+dy,dx===-1?GLIRON[2]:dy===0?GLIRON[0]:GLIRON[1],2);B.set(e[0],e[1]-3,f?GLIRON[2]:GLIRON[1],2)}
  const J={k,hip,sc,head,neck:sc,shF,shB,elF,hdF,elB,hdB,footF,footB,kneeF:kF,kneeB:kB,tip:hdF,lean:Q.lean||0};J.P=Q;return J}

 /* がれき：撃破では体が崩れて門のアーチの石の山にもどり、出現ではその逆に積み上がる。
    山の石は、その場の体の絵（片ひざの姿）をそのまま石の大きさに切り分けたもの。だから山と体は同じ石でできていて、切りかわりの瞬間に絵が変わらない。
    GP.glRubble 0＝立っている 1＝山。GP.glAsm で順番を逆に（積むときは下の石から、かなめ石が最後）。GP.glLitR＝印の石に灯っている数 */
 const glHash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
 function glRubbleFig(B,ox,oy,S,GP,k,V){const r=GP.glRubble,asm=GP.glAsm,W=B.w,Hh=B.h;
  /* ① いまの姿を、別の紙に描く（印は、山の印の石の灯りの数で） */
  const T=new Buf(W,Hh);const Q=Object.assign({},GP,{glRubble:0});if(GP.glLitR!=null)Q.glLit=GP.glLitR;const J=golemFig(T,ox,oy,S,Q,0);
  /* ② 石の大きさに切り分ける（腰を基準の格子） */
  const cw=Math.round(3.4*k),ch=Math.round(3.8*k),bx=Math.round(J.hip[0]),by=Math.round(J.hip[1]),cells=new Map(),gold=new Set([glMark()[1],glMark()[2]]);
  for(let y=0;y<Hh;y++)for(let x=0;x<W;x++){const t=T.t[y*W+x];if(!t||t===6)continue;const gx=Math.floor((x-bx)/cw),gy=Math.floor((y-by)/ch),key=gx*1000+gy;let c=cells.get(key);if(!c){c={gx,gy,px:[],x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,gold:0};cells.set(key,c)}
   const col=T.c[y*W+x];c.px.push([x,y,col,t]);c.x0=Math.min(c.x0,x);c.x1=Math.max(c.x1,x);c.y0=Math.min(c.y0,y);c.y1=Math.max(c.y1,y);if(gold.has(col)||col===glMark()[0])c.gold++}
  const L=[...cells.values()].filter(c=>c.px.length>4),headY=J.sc[1]-1;
  L.forEach((c,i)=>{c.cx=(c.x0+c.x1)/2;c.cy=(c.y0+c.y1)/2;c.h=c.y1-c.y0+1;c.w=c.x1-c.x0+1;c.head=c.cy<headY;c.n=c.gx*31+c.gy*7});
  /* ③ 山の形：低い石から順に、柱ごとの高さを見て積む（高すぎる柱は、低いとなりへ転がる）。印の石は山の手前の上、かなめ石は山の手前の床へ転がる */
  const col=x=>Math.round((x-bx)/cw),hm=new Map(),getH=c=>hm.get(c)||0;
  const order=L.filter(c=>!c.head).sort((a,b)=>(a.gold>0)-(b.gold>0)||b.cy-a.cy);
  for(const c of order){let cc=col(bx+(c.cx-bx)*1.35+(glHash(c.n)-.5)*cw);for(let g=0;g<6;g++){const h=getH(cc),l=getH(cc-1),rr=getH(cc+1);if(h>Math.min(l,rr)+ch*.9)cc+=l<=rr?-1:1;else break}
   if(c.gold)cc=Math.min(cc,col(bx)-1);const h=getH(cc);c.tx=bx+cc*cw-c.w/2;c.ty=oy-h-c.h;hm.set(cc,h+c.h*.75)}
  const hs=L.filter(c=>c.head),hx0=Math.min(...hs.map(c=>c.x0));hs.forEach(c=>{c.tx=bx-13*k+(c.x0-hx0);c.ty=oy-(c.y1-c.y0+1)-(J.sc[1]-1-c.y1)*0;c.ty=oy-c.h-Math.max(0,(Math.max(...hs.map(q=>q.y1))-c.y1))});
  /* ④ 落ちる順（0〜.5）：崩れるときは下の石から沈み、上の石ほど遅れて落ち、かなめ石が最後。積むときはその逆 */
  const yTop=Math.min(...L.map(c=>c.y0)),yBot=Math.max(...L.map(c=>c.y1));
  L.forEach(c=>{c.d=c.head?.5:Math.min(.42,(1-(c.cy-yTop)/(yBot-yTop+1))*.34+glHash(c.n+5)*.08)});
  const prog=d=>{const dd=asm?.5-d:d;return Math.max(0,Math.min(1,(r-dd)/.5))};
  let mk=null,kc=null;
  for(const c of L.sort((a,b)=>a.d-b.d)){const u=prog(c.d),e=asm?1-(1-u)*(1-u):u*u,hop=Math.sin(u*Math.PI)*(asm?2.5*k:1*k),dx=Math.round((c.tx-c.x0)*e),dy=Math.round((c.ty-c.y0)*e-hop);
   for(const[x,y,cl,t]of c.px)B.set(x+dx,Math.min(oy-1,y+dy),cl,t);
   if(c.gold>3&&!mk)mk=[c.cx+dx,c.cy+dy];if(c.head)kc=[c.cx+dx,c.cy+dy]}
  J.mark=mk||J.sc;J.key=kc||J.head;J.head=J.key;J.P=GP;return J}
 /* ---- 資料集から、ここまで ---- */
 /* 立ち絵（gl_idle）：168F で、息をするように少し沈む（資料集の glIdlePP。T226 で 112F → 168F） */
 const glIdle=t=>({cr:Math.abs(Math.sin(t*Math.PI/84))*.6});
 /* 出現・ひまなときは、資料集の glSlow と同じく全体を1.4倍にのばす（T226。大きくて遅い敵） */
 const GL_SLOW=1.4;
 const isGL=e=>!!e&&e.kind==='golem';
 /* ---- 岩の巨人の技（golem.js の gl_pound・gl_sweep。T136）：資料集のキーを、ゲームの撃の時刻（合図・当たり）に置き直す ----
    胸の印：合図の12F前に前の拳を胸の前へ構え、ゴンの拍（撃の bf か【岩の巨人：ゴンの間隔フレーム】）ごとに一歩踏んで胸をたたき、印が一つ灯る。三つ灯った次の拍で両の拳を振り下ろす（当たり）。
    なぎ払い：合図の38F前から重く二歩踏みこみ、合図の8F前から両腕を体の後ろへひねって止まり、合図から（cl の）間で横に払う。
    横へ踏み出す分（x）は画面で動かす（覚えの sdx。キャンバスからはみ出すので）。当たったあとは、ゲームの寄せの戻り（ft）に合わせて元の位置と立ち絵へ戻す。
    補間は資料集と同じ（行き先のキーの ease）。キーにない値は基本の姿勢（GLS.pose） */
 const GL_IDLE={},GL_POUND={ua:3.0,fa:-1.5,ua2:1.5,fa2:1.9,lean:.04},GL_HIT={ua:2.35,fa:-.15,ua2:1.5,fa2:1.9,lean:.08,cr:1.5},/* 前の拳を胸の前に構える／胸をたたく */
  GL_UP={ua:-2.2,fa:-1.9,ua2:-1.9,fa2:-1.7,lean:-.12,cr:-1},GL_SMASH={ua:2.5,fa:1.75,ua2:2.3,fa2:1.65,lean:.38,cr:4},/* 両の拳を頭上へ／振り下ろす */
  GL_TWIST={ua:.2,fa:.4,ua2:.4,fa2:.7,lean:-.1,hd:-.15,x:0},GL_SWEEP={ua:2.75,fa:2.9,ua2:2.45,fa2:2.65,lean:.22,cr:2};/* 両腕を後ろへひねる／横になぎ払う。
    なぎ払いの腕は、資料集（ua 3.1・fa 3.3・ua2 2.8・fa2 3.0）より約0.37下へ向ける（→ 仮。T136）。資料集の高さだと、ゲームの主人公の頭の上を拳が通り、空振りに見えるため */
 const GLBASE=Object.assign({},PDEF,GLPDEF,GLS.pose,{x:0,lift:0,hd:0,cr:0,lean:0}),GLDUST=['#6a6278','#4a4458'],GLFL=GLHH-1;
 const glW=(p,o)=>Object.assign({},p,o);
 const glBack=s=>s.impact+(s.ft||36);
 /* いまの撃（胸の印・なぎ払い）。構え始めから、当たったあとの戻りまで */
 /* 岩の巨人が自分で動かす撃：胸の印・なぎ払いと、技の名のない撃（練習ゴーレムの一撃。なぎ払いの形で振る。T138） */
 const glMine=s=>!s.cx&&!s.fake&&(s.mv==='smash'||s.mv==='sweep'||!s.mv);
 function glStrike(e){if(G.state!=='enemy'||G.en!==e)return null;return G.strikes.find(s=>!s.cx&&!s.fake&&glMine(s)&&G.et>=s.start&&G.et<glBack(s))||null}
 const glBeat=s=>s.bf||P.golemBeatF;
 function glKeys(s){const c=s.cue,h=s.impact,ks=[];let last=-1e9;const put=(t,p,e)=>{t=Math.max(t,last);ks.push({t,p,e});last=t};
  if(s.mv!=='smash'){/* gl_sweep：二歩（14・22、36・44）→ひねる（60〜100）→払う（104）→戻る（T226） */
   /* T226：一歩 22F、ひねりきってから合図まで16F、払ったあと26F止まる（資料集の SWC=76） */
   put(c-76,GL_IDLE);put(c-62,glW(GL_IDLE,{x:-8,ff:-8,fb:4,lift:1.2}),'io');put(c-54,glW(GL_IDLE,{x:-8}),'in');put(c-40,glW(GL_IDLE,{x:-16,ff:-8,fb:4,lift:1.2}),'io');put(c-32,glW(GL_IDLE,{x:-12}),'in');
   put(c-16,glW(GL_TWIST,{x:-12}),'out');put(h-4,glW(GL_TWIST,{x:-12}));put(h,glW(GL_SWEEP,{x:-17}),'in');put(h+26,glW(GL_SWEEP,{x:-17}));put(glBack(s),GL_IDLE,'io');return ks}
  /* gl_pound：拳を胸の前へ（合図の12F前）→拍ごとに一歩とゴン→頭上へ→振り下ろす（当たり）→戻る */
  const B=glBeat(s);put(c-16,GL_IDLE);put(c,GL_POUND,'out');/* T226：構え（合図）も拍のひとつ。構え・ゴン三つ・振り下ろしが同じ間 */
  /* ゴンは「瞬時に極端に」（T208）：胸をたたく形へ一気に入り、ひざを沈めて【岩の巨人：ゴンで止まるフレーム】止まる（静）。拳を上げるのは次の拍の直前だけ（前は拍のほとんどで拳が頭の高さにあり、三度とも振り下ろしに見えた） */
  const HD=Math.max(1,Math.min(B-9,P.glGonHold));
  for(const i of[1,2,3]){const b=c+B*i,x=-5*i,HT=glW(GL_HIT,{x,ff:-5,fb:5,cr:3.2,lean:.12,ua:2.75,fa:.55});put(b-6,glW(GL_POUND,{x:x+5,ff:-7,fb:5,lift:1}),'out');put(b,HT,'in');put(b+(i<3?HD:Math.min(HD,4)),HT);if(i<3)put(b+HD+3,glW(GL_HIT,{x,ff:-5,fb:5}),'io')}
  put(h-8,glW(GL_UP,{x:-12}),'out');put(h-3,glW(GL_UP,{x:-12}));put(h,glW(GL_SMASH,{x:-12}),'in');put(h+24,glW(GL_SMASH,{x:-12}));/* 拳を床に置いたまま24F止まる（T226） */put(glBack(s),GL_IDLE,'io');return ks}
 function glKeyAt(ks,T){let a=ks[0],b=null;for(const k of ks){if(k.t<=T)a=k;if(k.t>=T){b=k;break}}const A=Object.assign({},GLBASE,a.p);if(!b||b===a)return A;
  const Bp=Object.assign({},GLBASE,b.p),u=EZ[b.e||'io'](cl01((T-a.t)/(b.t-a.t))),o={};for(const k in Bp)o[k]=typeof A[k]==='number'&&typeof Bp[k]==='number'?A[k]+(Bp[k]-A[k])*u:(u<.5?A[k]:Bp[k]);return o}
 /* 胸の印に灯っている数（gl_pound の pp）：合図から拍ごとに一つ、三つまで。振り下ろして24Fで消える（T226） */
 function glLitOf(s){if(s.mv!=='smash')return 0;const T=G.et-s.cue;return T<0||G.et>=s.impact+24?0:Math.min(3,Math.floor(T/glBeat(s)))}
 /* ---- パリィされ・ブレイク・やられ（golem.js の gl_pry・gl_brk・gl_rec・gl_hurt。T137） ----
    パリィされ：両の拳が頭の上まではね上がり、巨体ごとのけぞって一歩さがる（いつも大。撃は一つなので）。拳の角が欠けて石のかけらがこぼれ、胸の印は消える。
    ブレイク：胸の印が消え、片ひざをつき、両の拳が床に落ちて、かなめ石の頭が垂れる。立て直しは、印が三つ一度に灯って一気に立つ（少し行き過ぎて収まる）。
    やられ：重いので、わずかに揺れるだけ。斬られた所から石のかけらと灰色の粉が散る。押し下がり（ゲームの knock・hurtDx）は重ねない（own） */
 const GL_KNEEL={ua:1.75,fa:1.6,ua2:1.6,fa2:1.55,lean:.3,hd:.35,cr:10,ff:-8,fb:7};/* 片ひざ：両の拳を床につき、頭を垂れる */
 const GL_PRY={ua:-1.15,fa:-.7,ua2:-1.0,fa2:-.55,lean:-.3,cr:1,ff:-4,fb:8,hd:-.3};/* パリィされ（大）：拳がはね上がり、のけぞる（x は当たりの位置から7さがる） */
 const glFull=o=>Object.assign({},GLBASE,o);
 /* パリィされの重ね方は、角度を回り込ませずにまっすぐ補間する（mixP の近い回り方だと、はね上がった腕が背中側を回って戻り、頭の後ろで腕がからまって見えるため） */
 const glLin=(A,Bp,u)=>{const o=Object.assign({},A);for(const k in Bp)if(typeof Bp[k]==='number'&&typeof A[k]==='number')o[k]=A[k]+(Bp[k]-A[k])*u;return o};
 const glBrk=t=>glFull(Object.assign({},GL_KNEEL,{hd:.35+Math.sin(t*.05)*.03,glLit:0}));
 const glDust=(B,x,d,w)=>{if(d<0||d>=10)return;for(let q=0;q<w;q++){const h=glHash(q*7+1);B.set(x-w+q*2+(q<w/2?-d*.6:d*.6),GLFL-((d+q)%3)-(h>.6?1:0),q%2?GLDUST[0]:GLDUST[1],5)}};
 /* ---- 出現・ひまなとき・撃破（golem.js の gl_enter・gl_bored・gl_down。T138） ----
    出現：がれきの山が下の石から積み上がり（18〜58F）、かなめ石が最後にはまる。胸の印が三つ一度に灯って消え（66〜74F）、ゆっくり立つ（124F）。
    ひまなとき：肩の継ぎ目から石のかけらがこぼれ、目で追い、かがんで拾い、ひざの継ぎ目に押しこむ（170F）。拳を胸の前へ上げず、頭を垂れず、光らない。
    撃破：印が灯ったまま片ひざをつき、下の石から崩れて門の石の山にもどる。かなめ石が最後に落ちる。山の手前の印の石だけが灯り、8Fごとに一つずつ消える（96F。撃破の長さに合わせて伸び縮み） */
 const KOGL={frag:['#5a5862','#3e3c46','#7e7c88','#46444e'],smoke:['#4a4650','#5e5a66']},GL_FLASH=6,GL_FLASH_Y=30;/* 撃破の芯：門の石と鉄のかけら（ko2.js の KOMAT.gl） */
 const GE_A=18,GE_B=58,GE_M=66,GE_S=84,GL_ENTER_LEN=124;
 const GL_ENTER_KS=[{t:0,p:GL_KNEEL},{t:GE_B,p:GL_KNEEL},{t:GE_M+10,p:GL_KNEEL},{t:GE_S,p:glW(GL_KNEEL,{hd:-.12,cr:8}),e:'io'},{t:GE_S+16,p:GL_IDLE,e:'out'},{t:GL_ENTER_LEN,p:GL_IDLE}];
 function glEnter(t0){const t=t0/GL_SLOW,o=glKeyAt(GL_ENTER_KS,t);if(t<GE_B){o.glRubble=t<GE_A?1:1-(t-GE_A)/(GE_B-GE_A);o.glAsm=1}o.glLit=t>=GE_M&&t<GE_M+8?3:0;return o}
 function glEnterFx(B,J,t0){const t=t0/GL_SLOW;for(const t0 of[26,34,42,50])glDust(B,J.hip[0],t-t0,8);glDust(B,J.hip[0],t-GE_B,14);if(t>=GE_B&&t<GE_B+6){const c=J.head;for(let i=0;i<6;i++)B.set(c[0]-8+i*3,c[1]+6+((Math.floor(t0)+i)%2),GLDUST[0],5)}}
 const GB_F=30,GB_L=46,GB_D=70,GB_U=96,GB_P=124,GL_BORED_LEN=170;
 const GL_STOOP={ua:1.95,fa:1.8,lean:.2,cr:3,hd:.1},GL_PUSH={ua:2.1,fa:.9,lean:.2,cr:3,hd:.12};
 const GL_BORED_KS=[{t:0,p:GL_IDLE},{t:GB_L+6,p:GL_IDLE},{t:GB_L+12,p:glW(GL_IDLE,{hd:.15}),e:'io'},{t:GB_D,p:GL_STOOP,e:'io'},{t:GB_D+14,p:GL_STOOP},{t:GB_U,p:GL_PUSH,e:'io'},{t:GB_P-4,p:glW(GL_PUSH,{fa:.7})},{t:GB_P,p:{ua:2.05,fa:.95,lean:.22,cr:3.5,hd:.15},e:'in'},{t:GB_P+10,p:glW(GL_PUSH,{fa:.8})},{t:150,p:GL_IDLE,e:'io'},{t:GL_BORED_LEN,p:GL_IDLE}];
 function glBored(t0){const o=glKeyAt(GL_BORED_KS,t0/GL_SLOW);o.cr=(o.cr||0)+glIdle(t0).cr;return o}
 /* こぼれた石：肩から床へ転がり、拳ですくい上げて（拳は床につけない）、ひざの継ぎ目に押しこむ */
 function glPeb(B,J,t0){const t=t0/GL_SLOW,Q=J.P||{},V=GLV[Q.tint]||GLV.n;let p=null;
  if(t>=GB_F&&t<GB_D+14){const u=Math.min(1,(t-GB_F)/(GB_L-GB_F));p=[lerp(J.shB[0]+2,J.footF[0]-10,u),Math.min(GLFL-2,J.shB[1]+(GLFL-2-J.shB[1])*u*u)];if(t>=GB_D){const v=ease.io(Math.min(1,(t-GB_D)/14));p=[lerp(p[0],J.hdF[0]-2*J.k,v),lerp(p[1],J.hdF[1]-3.2*J.k,v)]}}
  if(t>=GB_D+14&&t<GB_P)p=[J.hdF[0]-2*J.k,J.hdF[1]-3.2*J.k];
  if(p)B.poly([[p[0]-3,p[1]-2],[p[0]+3,p[1]-3],[p[0]+3,p[1]+2],[p[0]-3,p[1]+2]],V.st[3],'#bab8c4',V.st[1]);
  glDust(B,J.footF[0]-10,t-GB_L,5);if(t>=GB_P&&t<GB_P+5)for(let i=0;i<4;i++)B.set(J.kneeF[0]-3+i*2,J.kneeF[1]-1-((Math.floor(t0)+i)%2),'#6a6278',5)}
 const GD_K=8,GD_R=26,GD_E=54,GL_DOWN_SRC=96;
 const GL_DOWN_KS=[{t:0,p:GL_IDLE},{t:4,p:glW(GL_IDLE,{x:2,lean:-.2,hd:-.25}),e:'out'},{t:GD_K+10,p:GL_KNEEL,e:'io'},{t:GL_DOWN_SRC,p:GL_KNEEL}];
 /* 撃破の時刻は、資料集の96Fを【撃破の長さ（モブ）】に合わせて伸び縮みさせる */
 const glDownT=(e,d)=>Math.round(Math.max(0,d)*GL_DOWN_SRC/downLen(e));
 function glDown(T){const o=glKeyAt(GL_DOWN_KS,T);o.glLit=T<GD_R?3:0;if(T>=GD_R){o.glRubble=Math.min(1,(T-GD_R)/(GD_E-GD_R));o.glLitR=T<GD_E+8?3:T<GD_E+16?2:T<GD_E+24?1:0}return o}
 function glDownFx(B,J,T){for(const t0 of[GD_K+10,34,42,GD_E])glDust(B,J.hip[0],T-t0,t0===GD_E?16:10)}
 /* いまの姿勢。R は骨組みの覚え（st）。sdx＝画面で踏み出す分（x を画面で動かす） */
 function glPose(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;
  R.enterT=R.boredT=R.downT=null;
  /* 撃破・出現は資料集のキーのまま（弾かれ・斬られを重ねない） */
  if(G.ko){let o;if(G.ko.down0!=null){R.downT=glDownT(e,koDownD());o=glDown(R.downT)}else o=R.prev||glFull(glIdle(t));R.key='ko';R.prev=o;return glOut(R,o)}
  if(G.state==='enter'&&G.enter&&G.enter.rig){R.enterT=G.enter.t;const o=glEnter(R.enterT);R.key='enter';R.prev=o;R.from=null;return glOut(R,o)}
  const s=glStrike(e);let key,T;
  if(e.broken){key='brk';T=glBrk(t)}
  else if(R.recAt!=null&&t-R.recAt<20){key='rec';T=glFull(glIdle(t))}
  else if(s){key='atk';if(R.glS!==s){R.glS=s;R.glKs=glKeys(s)}T=glKeyAt(R.glKs,G.et);T.glLit=glLitOf(s);const fd=s.mv==='smash'&&T.glLit>0?G.et-s.cue-T.glLit*glBeat(s):-1;if(fd>=0&&fd<P.glFlashF&&G.et<s.impact){T.glFl=T.glLit-1;T.glFd=fd}}
  else if(G.bored&&G.state==='cmd'&&e===G.en){key='bored';R.boredT=t-G.bored.at;T=glBored(R.boredT)}
  else{key='idle';T=glFull(glIdle(t))}
  if(key!=='atk')R.glS=null;
  if(key!==R.key){const old=R.key;R.key=key;R.from=R.prev;R.at=t;
   if(key==='brk'){R.dur=STOP+22;R.ez='io'}else if(old==='brk'){/* 立て直し：印が三つ一度に灯って、一気に立つ（少し行き過ぎて収まる） */R.dur=4;R.ez='back';R.recAt=t;R.key=key='rec';T=glFull(glIdle(t))}else{R.dur=key==='idle'?12:6;R.ez='io'}}
  /* ブレイク：パリィされの戻りの途中（止まりの6F後）から、16Fで片ひざへ（gl_brk。のけぞりの上に重ねる） */
  let o;if(key==='brk')o=Object.assign({},R.from||T);else{o=T;if(R.from&&t-R.at<R.dur)o=mixP(R.from,T,ease[R.ez](cl01((t-R.at)/R.dur)));o=Object.assign({},o)}
  if(key==='rec'&&t-R.recAt<10)o.glLit=3;
  /* パリィされた撃を拾う（撃は一つなので、いつも大） */
  if(G.state==='enemy'&&G.en===e&&G.strikes)for(const q of G.strikes){if(q.done&&q.res==='parry'&&glMine(q)&&!R.seen.has(q)){R.seen.add(q);
   const I=glKeyAt(glKeys(q),q.impact);R.rx.push({at:t-Math.max(0,G.et-q.impact),kind:'b',T:glFull(Object.assign({},GL_PRY,{x:(I.x||0)+7,glLit:0}))})}}
  R.rx=R.rx.filter(r=>t-r.at<STOP+60);
  for(const r of R.rx){const w=pryW(r,t-r.at);if(w>0)o=glLin(o,r.T,w);const d=t-r.at;if(d>=0){o.glLit=key==='rec'?o.glLit:0;if(d<STOP)o.x=(o.x||0)+((t&1)?1:-1)*2*(1-d/STOP)}}
  if(key==='brk'){const u=ease.io(cl01((t-R.at-STOP-6)/16));if(u>0){const g=o.glLit;o=mixP(o,T,u);o.glLit=g}}
  /* やられ：わずかに揺れるだけ（一太刀目は押されて首が下がり、二太刀目は押されて首が上がる）。ブレイク中は押されて頭が揺れる */
  if(e.hurt>0&&!R.lastHurt){const two=R.hurt.length&&t-R.hurt[R.hurt.length-1].at<30;R.hurt.push({at:t,two})}R.lastHurt=e.hurt;
  R.hurt=R.hurt.filter(h=>t-h.at<60);
  if(R.hurt.length){let A=0,Bk=0;for(const h of R.hurt){if(h.two)Bk=Math.max(Bk,kb(t-h.at,key==='brk'?8:9));else A=Math.max(A,kb(t-h.at,6))}const m=Math.max(A,Bk);
   o.x=(o.x||0)+1*A+2*Bk;if(key==='brk')o.hd=(o.hd||0)+.12*m;else{o.lean=(o.lean||0)-.07*m;o.hd=(o.hd||0)-.12*A+.1*Bk}}
  R.prev=o;return glOut(R,o)}
 /* 横の位置（x）は画面で動かす（覚えの sdx） */
 function glOut(R,o){const P0=Object.assign({},o);R.sdx=Math.round((P0.x||0)*GLS.k);P0.x=0;R.posture=P0;return P0}
 /* パリィされの石のかけら（拳の角が欠けて落ちる）と、やられの石のかけら・灰色の粉（斬られた所＝胸の前から） */
 function glHitFx(B,J,R,t){const Q=J.P||{},V=GLV[Q.tint]||GLV.n;
  for(const r of R.rx){const d=t-r.at-STOP;if(d<0||d>=40)continue;for(let i=0;i<4;i++){const h=glHash(i*5+2),x=J.hdF[0]-2+(i-1.5)*(1+d*.35),y=Math.min(GLFL-1,J.hdF[1]+d*d*.09*(1+h)-d*(1.1+h*.5));B.set(x,y,V.st[i%2?2:1],5);B.set(x+1,y,V.st[1],5)}glDust(B,J.hdF[0],d-18,6)}
  const hp=[J.shF[0]-2,Math.round((J.sc[1]+J.hip[1])/2)];
  for(const h of R.hurt){const d=t-h.at;if(d<0||d>=16)continue;for(let i=0;i<6;i++){const q=glHash(i*3+(h.two?4:3)),x=hp[0]+3+d*(1+q)*.7,y=hp[1]-2-d*(1.1-q)+d*d*.09;if(y<GLFL)B.set(x,y,i%3?V.st[2]:'#8a8496',5)}}
  if(R.key==='rec'&&R.recAt!=null)glDust(B,J.hip[0],t-R.recAt,14)}
 /* 足もとの土ぼこり（gl_pound・gl_sweep の fx）：ゴンの拍・踏みこみの一歩ごとに足もと、振り下ろしは拳の下に半円 */
 function glFx(B,J,s){if(!s||!J)return;const c=s.cue,h=s.impact,t=G.et;
  const steps=s.mv!=='smash'?[c-54,c-32]:[1,2,3].map(i=>c+glBeat(s)*i);
  for(const b of steps){const d=t-b,sm=s.mv==='smash',DL=sm?10:8;if(d<0||d>=DL)continue;if(sm){const x0=J.hip[0],r=4+d*2.1;for(let a=.1;a<=1;a+=.12){B.set(x0-r*1.6*a-2,GLFL-1,d<5?GLDUST[0]:GLDUST[1],4);B.set(x0+r*1.6*a+2,GLFL-1,d<5?GLDUST[0]:GLDUST[1],4)}}
   /* ゴンの土ぼこりは、前より大きく長く上がる（T208） */
   for(let q=0;q<(sm?8:6);q++)B.set(J.footF[0]-(sm?10:8)+q*3,GLFL-((d+q)%3)-(sm&&d>2&&q%2?Math.min(3,d-2):0),'#6a6278',5)}
  const d=t-h;if(s.mv==='smash'&&d>=0&&d<10)for(let q=0;q<12;q++){const a=Math.PI*(q/11),r=4+d*2.4;B.set(J.hdF[0]+Math.cos(a)*r*1.6-4,GLFL-Math.sin(a)*r*.5,q%2?'#6a6278':'#4a4458',5)}}
 /* ---- 登録（T132の形）。T138 で ?new なしでも新しい絵にした（neu を外した）。技は T136、パリィされ・ブレイク・やられは T137、出現・ひまなとき・撃破は T138 ---- */
 defKind({is:isGL,trPt:J=>J.hdF/* 拳の通り道に軌跡（T250） */,nat:true,noTint:true,act:true,own:true,dx:true,
  size:[GLW,GLHH],posture:glPose,draw:(B,e,R,posture,t)=>{const J=golemFig(B,(GLW>>1)+GL_OX,GLHH,GLS,Object.assign({tint:e.tint||'n'},posture),t);glFx(B,J,R.glS);if(R.key!=='ko'&&R.key!=='enter')glHitFx(B,J,R,t);if(R.enterT!=null)glEnterFx(B,J,R.enterT);if(R.boredT!=null)glPeb(B,J,R.boredT);if(R.downT!=null)glDownFx(B,J,R.downT);return J},
  /* 合図は前の拳（胸の印は光らせないので、合図の場所はいつも拳） */
  tip:(e,R,x,y)=>scr(R.J.hdF,x,y,GLW,GLHH),star:(J,x,y)=>scr(J.head,x,y,GLW,GLHH),
  down:e=>({len:downLen(e),flash:GL_FLASH,y:GL_FLASH_Y,mat:KOGL}),
  bored:()=>({len:Math.round(GL_BORED_LEN*GL_SLOW),taps:[GB_L,GB_P].map(x=>Math.round(x*GL_SLOW))}),
  enter:()=>Math.round(GL_ENTER_LEN*GL_SLOW),
  shw:()=>26});
});
