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
  const lit=Math.round(Q.glLit||0);[[-3.2,-8.6],[0,-10.6],[3.2,-8.6]].forEach(([x,y],i)=>{const c=R([x*k,y*k]),on=i<lit;for(let dy=-2;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)B.set(c[0]+dx,c[1]+dy,on?(dy===-2&&dx<1?glMark()[2]:glMark()[1]):(dy===-2?GLMORTAR:glMark()[0]),2)});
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
 /* 立ち絵（gl_idle）：112F で、息をするように少し沈む（資料集の glIdlePP） */
 const glIdle=t=>({cr:Math.abs(Math.sin(t*Math.PI/56))*.6});
 const isGL=e=>!!e&&e.kind==='golem';
 /* ---- 登録（T132の形）。?new のときだけ（neu）。技・パリィされ・やられ・出現などは T136〜T138 ---- */
 defKind({is:isGL,neu:true,nat:true,noTint:true,
  size:[GLW,GLHH],posture:()=>glIdle(G.anim),draw:(B,e,R,posture,t)=>golemFig(B,(GLW>>1)+GL_OX,GLHH,GLS,Object.assign({tint:e.tint||'n'},posture),t),
  /* 合図は前の拳（胸の印は光らせないので、合図の場所はいつも拳） */
  tip:(e,R,x,y)=>scr(R.J.hdF,x,y,GLW,GLHH),star:(J,x,y)=>scr(J.head,x,y,GLW,GLHH),
  shw:()=>26});
});
