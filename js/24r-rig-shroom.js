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
 /* ---- 登録（T132の形）。?new のときだけ（neu）。技・パリィされ・やられ・出現などは T148〜T150 ---- */
 defKind({is:isMU,neu:true,nat:true,noTint:true,
  size:[MUW,MUHH],posture:()=>muIdle(G.anim),draw:(B,e,R,posture,t)=>shroomFig(B,(MUW>>1)+MU_OX,MUHH,MUS,Object.assign({tint:e.tint||'n'},muTut(e)?{muCap:MUTUT}:null,posture),t),
  /* 合図の場所：かさの前のふち（資料集の cues。胞子が出る所） */
  tip:(e,R,x,y)=>scr(R.J.rimF,x,y,MUW,MUHH),star:(J,x,y)=>scr(J.head,x,y,MUW,MUHH),/* 星はゲームの側で、かさの上の11上に回る */
  shw:()=>12});
});
