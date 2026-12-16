/* ===== 岩の巨人（モブ。門のために作られたもの） =====
   門のぬしが作った石の番兵。体は、崩れた門のアーチの石を積んで作られている。頭はアーチのかなめ石（上が広く下が狭い）。
   見た目の決まり：
   - 巨体の骨格（騎士の部品を使わない、石の積み木の体）。脚は短い石の柱、腕は長く、拳は四角い石の塊。
   - 胸に印が三つ（ぬしの封印と同じ「3」）。消えていると暗い彫り、灯るとくすんだ金（灯った瞬間だけ白っぽい金で6Fひらめく。変更 T221）。数えるための目盛りで、合図ではない。
   - かなめ石の頭に横一本ののぞき溝。奥には何もない（作られたもの）。覚悟の段で、溝の奥に光らない目が開く。
   - いちばん大事な原則（構えで数・重さが分かる）：
     胸の印（光らない、拍で来る）＝前の拳を胸の前に構える。ゴンと胸をたたくたびに一歩踏み出し、印が一つ灯る。三つ灯った次の拍で、両の拳を振り下ろす。
     なぎ払い（白、一撃）＝重く二歩踏みこんでから、両腕を体の後ろへ大きくひねって止まる。前の拳が白く光り、28Fで横になぎ払う。 */
const GLV={
 n:{lbl:'覚悟1 ふつう',name:'岩の巨人',st:['#2e2c34','#5a5862','#7e7c88','#a4a2ae'],crack:0,eyes:0},
 r:{lbl:'覚悟2 赤い',name:'赤い岩の巨人',st:['#341e1a','#664038','#8a5a4c','#ac7a66'],crack:1,eyes:0},
 k:{lbl:'覚悟3 黒い',name:'黒い岩の巨人',st:['#18161a','#38343a','#524c56','#6c6670'],crack:2,eyes:1},
 v:{lbl:'覚悟4 紫の',name:'紫の岩の巨人',st:['#1c1424','#3a2c48','#544264','#6e5a80'],crack:2,eyes:3}};
const GLMARK=['#24202a','#8a7030','#8a7030']/* 灯った印は #8a7030 一色（合図の金に近づけない） */,GLFLASH='#fff0b8',GLFLF=6/* 灯った瞬間のひらめき（ゲームの【岩の巨人：ゴンで印がひらめく色】【…ひらめくフレーム】。変更 T221） */,GLSLIT='#0e0a10',GLEYE='#7a3a50',GLSEEP=['#0c0614','#22142e'],GLMORTAR='#1e1c22';
Object.assign(PDEF,{glLit:0,glRubble:0,glHeadY:0});
/* 出自の描きこみ（体の色の範囲で、光らせない。胸の印と拳より目立たせない）：腰に門の扉を締めていた鉄の帯、ひじに扉のちょうつがい。かなめ石に、ぬしが削り取った門の封印の跡 */
const GLIRON=['#2a2428','#3e363c','#584c52'];
/* 石の積み木：a から b への角ばった石。継ぎ目の線を一本入れる */
function glBlock(B,a,b,w,V,front){const S=V.st,u=[b[0]-a[0],b[1]-a[1]],L=Math.hypot(u[0],u[1])||1,n=[-u[1]/L*w,u[0]/L*w];
 B.poly([[a[0]+n[0],a[1]+n[1]],[b[0]+n[0],b[1]+n[1]],[b[0]-n[0],b[1]-n[1]],[a[0]-n[0],a[1]-n[1]]],front?S[1]:S[0],front?S[2]:S[1],S[0]);
 const m=[lerp(a[0],b[0],.5),lerp(a[1],b[1],.5)];for(let i=-1;i<=1;i+=.25)B.set(m[0]+n[0]*i*.9,m[1]+n[1]*i*.9,GLMORTAR,2)}
function glFist(B,p,k,V,front){const S=V.st,r=2.8*k;B.poly([[p[0]-r,p[1]-r],[p[0]+r,p[1]-r],[p[0]+r,p[1]+r],[p[0]-r,p[1]+r]],front?S[2]:S[1],front?S[3]:S[2],S[0]);for(let i=-r+1;i<r;i+=1.5)B.set(p[0]-r+1,p[1]+i,GLMORTAR,2)}
function golemFig(B,ox,oy,S,P0,T){const P=Object.assign({},PDEF,S.pose||{},P0||{}),k=S.k,V=GLV[P.tint]||GLV.n,ST=V.st;
 if(P.glRubble>0)return glRubbleFig(B,ox,oy,S,P,k,V);
 const hip=[ox+P.x*k,oy-10*k+(P.cr||0)-(P.lift||0)*k],L=-(P.lean||0),R=v=>add(hip,rot(v,L)),sc=R([0,-15*k]),head=add(R([0,-18.8*k]),[0,-(P.glHeadY||0)]);
 const shF=R([-6.4*k,-14*k]),shB=R([6*k,-14*k]),elF=add(shF,dir(P.ua,6.5*k)),hdF=add(elF,dir(P.fa,6.5*k)),elB=add(shB,dir(P.ua2,6.5*k)),hdB=add(elB,dir(P.fa2,6.5*k));
 const footF=[hip[0]+(P.ff||-5)*k,oy],footB=[hip[0]+(P.fb||5)*k,oy],kF=[lerp(hip[0]-3*k,footF[0],.5),lerp(hip[1],oy,.5)],kB=[lerp(hip[0]+3*k,footB[0],.5),lerp(hip[1],oy,.5)];
 /* 奥の脚と腕 */glBlock(B,R([3*k,0]),kB,2.4*k,V,false);glBlock(B,kB,footB,2.6*k,V,false);B.poly([[footB[0]-3.4*k,oy],[footB[0]+3.4*k,oy],[footB[0]+3*k,oy-2*k],[footB[0]-3*k,oy-2*k]],ST[0],ST[1],ST[0]);
 glBlock(B,shB,elB,2.4*k,V,false);glBlock(B,elB,hdB,2.8*k,V,false);glFist(B,hdB,k,V,false);
 /* 胴：腰が細く、肩が広い。積んだ石の段 */
 B.poly([R([-4.6*k,1*k]),R([4.6*k,1*k]),R([7.6*k,-13*k]),R([5.4*k,-16*k]),R([-5.8*k,-16*k]),R([-8*k,-13*k])],ST[1],ST[2],ST[0]);
 for(const y of[-4.5,-10])for(let x=-7;x<=7;x+=.5){const w=4.6+(7.6-4.6)*(-y/14);if(Math.abs(x)<w)B.set(...R([x*k,y*k]),GLMORTAR,2)}
 for(const[x,y]of[[-2,-1],[2.5,-7],[-3.5,-7],[1,-12.5]])for(let i=0;i<4;i++)B.set(...R([(x)*k,(y-i*.6)*k]),GLMORTAR,2);
 /* 胸の印三つ：アーチの形に並ぶ。灯ると、くすんだ金（光らない目盛り） */
 /* 灯った瞬間だけ、その印が白っぽい金（GLFLASH）で GLFLF ひらめき、半分までは印のまわりも灯った色で一回り大きく見せる（変更 T221。ゲームの T208 と同じ。P.glFl＝何番目、P.glFd＝灯ってからのF） */
 const lit=Math.round(P.glLit||0),fl=P.glFl==null?-1:Math.round(P.glFl),fd=P.glFd||0;[[-3.2,-8.6],[0,-10.6],[3.2,-8.6]].forEach(([x,y],i)=>{const c=R([x*k,y*k]),on=i<lit,fi=on&&i===fl;
  if(fi&&fd<GLFLF/2)for(let dy=-3;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if(Math.abs(dx)+Math.abs(dy+.5)<3.6)B.set(c[0]+dx,c[1]+dy,GLMARK[1],2);
  for(let dy=-2;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)B.set(c[0]+dx,c[1]+dy,fi?GLFLASH:on?(dy===-2&&dx<1?GLMARK[2]:GLMARK[1]):(dy===-2?GLMORTAR:GLMARK[0]),2)});
 /* 覚悟の段：赤い段からひび、黒い段でひびの奥からくらやみがにじむ */
 if(V.crack){const cr=[[-6,-14],[-4.5,-12],[-5,-10],[-3,-8],[-3.5,-6]],cr2=[[5,-3],[3.5,-1.5],[4,0]];for(const line of V.crack>=2?[cr,cr2]:[cr])for(let i=0;i<line.length-1;i++){const a=R([line[i][0]*k,line[i][1]*k]),b=R([line[i+1][0]*k,line[i+1][1]*k]);B.line(a[0],a[1],b[0],b[1],V.crack>=2?GLSEEP[0]:ST[0],2)}
  if(V.crack>=2)for(const[x,y]of[[-4.6,-11],[-3.2,-7.6],[4,-2]])B.set(...R([x*k,y*k]),GLSEEP[1],2)}
 /* 門の扉を締めていた鉄の帯（腰）。ひじのちょうつがいは腕を描いたあと */
 {B.poly([R([-5*k,-.6*k]),R([5*k,-.6*k]),R([5.3*k,-2.6*k]),R([-5.3*k,-2.6*k])],GLIRON[1],GLIRON[2],GLIRON[0],2);for(const x of[-3.6,0,3.6])B.set(...R([x*k,-1.6*k]),GLIRON[2],2);for(const x of[-4.4,4.4])B.set(...R([x*k,-.4*k]),'#3a2a24',2)}
 /* 頭：かなめ石（上が広く、下が狭い）。横一本ののぞき溝 */
 const H=v=>add(head,rot(v,L-(P.hd||0)));B.poly([H([-4.2*k,-3*k]),H([4.2*k,-3*k]),H([2.8*k,2.8*k]),H([-2.8*k,2.8*k])],ST[2],ST[3],ST[0]);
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
 const J={k,hip,sc,head,neck:sc,shF,shB,elF,hdF,elB,hdB,footF,footB,kneeF:kF,kneeB:kB,tip:hdF,lean:P.lean||0};J.P=P;return J}

/* がれき：撃破では体が崩れて門のアーチの石の山にもどり、出現ではその逆に積み上がる。
   山の石は、その場の体の絵（片ひざの姿）をそのまま石の大きさに切り分けたもの。だから山と体は同じ石でできていて、切りかわりの瞬間に絵が変わらない。
   P.glRubble 0＝立っている 1＝山。P.glAsm で順番を逆に（積むときは下の石から、かなめ石が最後）。P.glLitR＝印の石に灯っている数 */
const glHash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function glRubbleFig(B,ox,oy,S,P,k,V){const r=P.glRubble,asm=P.glAsm,W=B.w,Hh=B.h;
 /* ① いまの姿を、別の紙に描く（印は、山の印の石の灯りの数で） */
 const T=new Buf(W,Hh);const Q=Object.assign({},P,{glRubble:0});if(P.glLitR!=null)Q.glLit=P.glLitR;const J=golemFig(T,ox,oy,S,Q,0);
 /* ② 石の大きさに切り分ける（腰を基準の格子） */
 const cw=Math.round(3.4*k),ch=Math.round(3.8*k),bx=Math.round(J.hip[0]),by=Math.round(J.hip[1]),cells=new Map(),gold=new Set([GLMARK[1],GLMARK[2]]);
 for(let y=0;y<Hh;y++)for(let x=0;x<W;x++){const t=T.t[y*W+x];if(!t||t===6)continue;const gx=Math.floor((x-bx)/cw),gy=Math.floor((y-by)/ch),key=gx*1000+gy;let c=cells.get(key);if(!c){c={gx,gy,px:[],x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,gold:0};cells.set(key,c)}
  const col=T.c[y*W+x];c.px.push([x,y,col,t]);c.x0=Math.min(c.x0,x);c.x1=Math.max(c.x1,x);c.y0=Math.min(c.y0,y);c.y1=Math.max(c.y1,y);if(gold.has(col)||col===GLMARK[0])c.gold++}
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
 J.mark=mk||J.sc;J.key=kc||J.head;J.head=J.key;J.P=P;return J}
SPEC.golem={name:'岩の巨人',k:1.9,hk:1,lk:1,tk:1,pal:PAL.guard,w:{len:0},pose:{ua:2.2,fa:1.9,ua2:1.6,fa2:1.9,ff:-5,fb:5},draw:(B,ox,oy,S,P,T)=>golemFig(B,ox,oy,S,P,T)};
SPEC['golem@w']=flashSpec('golem');
/* 構え */
const GL_IDLE={},GL_POUND={ua:3.0,fa:-1.5,ua2:1.5,fa2:1.9,lean:.04},GL_HIT={ua:2.35,fa:-.15,ua2:1.5,fa2:1.9,lean:.08,cr:1.5},/* 前の拳を胸の前に構える／胸をたたく */
 GL_UP={ua:-2.2,fa:-1.9,ua2:-1.9,fa2:-1.7,lean:-.12,cr:-1},GL_SMASH={ua:2.5,fa:1.75,ua2:2.3,fa2:1.65,lean:.38,cr:4},/* 両の拳を頭上へ／振り下ろす */
 GL_TWIST={ua:.2,fa:.4,ua2:.4,fa2:.7,lean:-.1,hd:-.15,x:0},GL_SWEEP={ua:2.75,fa:2.9,ua2:2.45,fa2:2.65,lean:.22,cr:2};/* 両腕を後ろへひねる／横になぎ払う。払う腕は主人公の頭に当たる高さ（ゲームと同じ。変更 T202。前は ua 3.1・fa 3.3・ua2 2.8・fa2 3.0 で、拳が頭の上を通って空振りに見えた） */
const GLB=20,GLC=36,GLH=GLC+GLB*4,GLHD=8;/* 胸の印：ゴンの拍 20F（変更 T221。前は13F。2026-12-16 Ibuki「全体のフレームを長くしよう。大きくて遅い動きの敵だから」）。構え（GLC）・ゴン三つ・振り下ろしは、どれも同じ20Fおき（Ibuki「印の灯る間や攻撃までの拍数も等間隔に」）。GLHD：ゴンで止まるフレーム（前は6F） *//* 胸の印：ゴンの拍 13F（ゲームの【岩の巨人：ゴンの間隔フレーム】）。三つ灯った次の拍で当たる */
const glIdlePP=(P,t)=>{P.cr=(P.cr||0)+Math.abs(Math.sin(t*Math.PI/84))*.6};/* 石がこすれて沈む周期 168F（変更 T221。前は112F） */
/* 全体を遅くする（変更 T221）：カードの時刻をまとめて S 倍にのばす。合図から当たりの28Fがあるカードには使わない */
const glSlow=(o,S)=>{const pp=o.pp,fx=o.fx;return Object.assign({},o,{len:Math.round(o.len*S),keys:o.keys.map(k=>K(Math.round(k.t*S),k.p,k.e)),pp:pp?(P,t)=>pp(P,t/S):null,fx:fx?(B,J,t,...r)=>fx(B,J,t/S,...r):null})};
function glCards(){const f='golem',ox=8,bg='def';
 mv({f,ox,id:'gl_idle',n:'立ち絵',bg,len:168,keys:[K(0,{}),K(168,{})],pp:glIdlePP,
  cap:'崩れた門のアーチの石を積んで作られた番兵。頭はアーチのかなめ石（上が広く、下が狭い）で、横一本ののぞき溝の奥には何もない。胸に印が三つ（暗い彫り）。腰は細く、肩は広く、腕は長い。息はしないが、石がこすれて、ゆっくり沈む。',
  why:'門のぬしが作った。胸の印三つは、ぬしの封印と同じ「3」。体の石は、崩れた門のアーチそのもの（門を守るために、門の残骸で作られた）。'});
 mv({f,ox,id:'gl_pound',n:'胸の印（ゴン・ゴン・ゴン・ドン）',bg,len:GLH+74,
  keys:[K(0,GL_IDLE),K(GLC-16,GL_IDLE),K(GLC,GL_POUND,'out'),
   /* ゴンは「瞬時に極端に」（変更 T221。ゲームの T208 と同じ）：胸をたたく形へ一気に入り、ひざを沈めて GLHD 止まる（静）。拳を上げるのは次の拍の直前だけ。
      前は、胸をたたく形が3Fしか止まらず、拍のほとんどで拳が上がっていて、三度とも振り下ろしに見えた */
   ...[1,2,3].flatMap(i=>{const b=GLC+GLB*i,x=-5*i,HT=Object.assign({},GL_HIT,{x,ff:-5,fb:5,cr:3.2,lean:.12,ua:2.75,fa:.55});return[K(b-6,Object.assign({},GL_POUND,{x:x+5,ff:-7,fb:5,lift:1}),'out'),K(b,HT,'in'),K(b+(i<3?GLHD:4),HT),...(i<3?[K(b+GLHD+3,Object.assign({},GL_HIT,{x,ff:-5,fb:5}),'io')]:[])]}),
   K(GLH-8,Object.assign({},GL_UP,{x:-12}),'out'),K(GLH-3,Object.assign({},GL_UP,{x:-12})),K(GLH,Object.assign({},GL_SMASH,{x:-12}),'in'),K(GLH+24,Object.assign({},GL_SMASH,{x:-12})),K(GLH+60,Object.assign({},GL_IDLE,{x:-12}),'io'),K(GLH+74,Object.assign({},GL_IDLE,{x:-12}))],
  pp:(P,t)=>{P.glLit=t<GLC?0:t<GLH+24?Math.min(3,Math.floor((t-GLC)/GLB)):0;const fd=t-GLC-P.glLit*GLB;if(P.glLit>0&&fd>=0&&fd<GLFLF&&t<GLH){P.glFl=P.glLit-1;P.glFd=fd}},
  cues:[{t:GLC,col:'w',silent:true}],hits:[GLH],trails:[[GLH-3,GLH+2,'w',1,'arc']],
  fx:(B,J,t)=>{/* ゴン：胸をたたく拍ごとに、低い音の輪と、足元の土ぼこり */for(const i of[1,2,3]){const d=t-(GLC+GLB*i);if(d>=0&&d<10){/* ゴンは足もとの揺れで見せる（胸に輪を描かない） */const c=[J.hip[0],FL],r=3+d*1.6;for(let a=.15;a<=1;a+=.17){B.set(c[0]-r*1.6*a-2,FL-1,d<4?GLDUST[0]:GLDUST[1],4);B.set(c[0]+r*1.6*a+2,FL-1,d<4?GLDUST[0]:GLDUST[1],4)}for(let q=0;q<5;q++)B.set(J.footF[0]-6+q*3,FL-((d+q)%3),'#6a6278',5)}}
   const d=t-GLH;if(d>=0&&d<14){for(let q=0;q<12;q++){const a=Math.PI*(q/11),r=4+d*1.8;B.set(J.hdF[0]+Math.cos(a)*r*1.6-4,FL-Math.sin(a)*r*.5,q%2?'#6a6278':'#4a4458',5)}}},
  cap:'前の拳を胸の前に構える（この構えが「胸の印」）。ゴンと胸をたたくたびに一歩踏み出し、ひざを沈めて8F止まり、胸の印が一つ灯る（灯った瞬間だけ白っぽい金で6Fひらめき、くすんだ金に戻る。変更 T221）。三つ灯った次の拍で、両の拳を頭上へ振り上げ、振り下ろす。拳は光らない。拍は20F で、構え・ゴン三つ・振り下ろしが同じ間で来る。振り下ろしたあとは拳を床に置いたまま24F止まり、ゆっくり戻る。',
  why:'数えるのは光ではなく、胸の印（ひらめくのは灯った印だけで、拳も体も光らない。合図の白とは、場所〈胸〉と、拳が胸の前で止まっていることで分ける）。拍の読み方は、小鬼のおかしら・大からくり人形で先に教わっている。印はいつも三つなので、構えた時点で「三つ数えて一撃」と分かる。巨人の歩みそのものが拍になる。'});
 /* なぎ払い（変更 T221）：二歩を重く（一歩 14F → 22F）、ひねりきってから合図まで長く待ち（8F → 16F）、払ったあと腕を伸ばしたまま長く止まって（16F → 26F）、ゆっくり戻る。合図から当たりは、全員と同じ28F */
 const SWC=76,SWH=SWC+28;
 mv({f,ox,id:'gl_sweep',n:'なぎ払い（白・一撃）',bg,len:SWH+60,
  keys:[K(0,GL_IDLE),K(14,Object.assign({},GL_IDLE,{x:-8,ff:-8,fb:4,lift:1.2}),'io'),K(22,Object.assign({},GL_IDLE,{x:-8}),'in'),K(36,Object.assign({},GL_IDLE,{x:-16,ff:-8,fb:4,lift:1.2}),'io'),K(44,Object.assign({},GL_IDLE,{x:-12}),'in'),
   K(SWC-16,Object.assign({},GL_TWIST,{x:-12}),'out'),K(SWH-4,Object.assign({},GL_TWIST,{x:-12})),K(SWH,Object.assign({},GL_SWEEP,{x:-17}),'in'),K(SWH+26,Object.assign({},GL_SWEEP,{x:-17})),K(SWH+60,Object.assign({},GL_IDLE,{x:-12}),'io')],
  cues:[{t:SWC,col:'w',at:J=>J.hdF}],hits:[SWH],trails:[[SWH-3,SWH+2,'w',1,'arc']],
  fx:(B,J,t)=>{for(const s of[22,44]){const d=t-s;if(d>=0&&d<8)for(let q=0;q<6;q++)B.set(J.footF[0]-8+q*3,FL-((d+q)%3),'#6a6278',5)}},
  cap:'重く二歩踏みこみ（ドスン、ドスン）、両腕を体の後ろへ大きくひねって止まる（胸の前の構えとはまるでちがう形）。前の拳が白く光り、いつもの間で、横になぎ払う。一撃。',
  why:'胸の印（拍で来る、光らない）と、光って来る一撃を、構えの形で分ける。ひねった腕が戻る速さが、いちばんの見せどころ（最後の4Fで振る）。'});}
glCards();

/* ===== 出現・ひまなとき・パリィされ・ブレイク・やられ・撃破（T065） ===== */
const GL_KNEEL={ua:1.75,fa:1.6,ua2:1.6,fa2:1.55,lean:.3,hd:.35,cr:10,ff:-8,fb:7};/* 片ひざ：両の拳を床につき、頭を垂れる */
const GLDUST=['#6a6278','#4a4458'],glDust=(B,x,d,w)=>{if(d<0||d>=10)return;for(let q=0;q<w;q++){const h=hsh(q,7);B.set(x-w+q*2+(q<w/2?-d*.6:d*.6),FL-((d+q)%3)-(h>.6?1:0),q%2?GLDUST[0]:GLDUST[1],5)}};
function glCards2(){const f='golem',ox=8,bg='def';
 /* 出現：がれきの山が、下から積み上がり、かなめ石が最後にはまる。胸の印が三つ一度に灯って消え、立ち上がる */
 const EA=18,EB=58,EM=66,ES=84;
 mv(glSlow({f,ox,id:'gl_enter',n:'出現：がれきが積み上がり、かなめ石がはまる',bg,len:124,
  keys:[K(0,GL_KNEEL),K(EB,GL_KNEEL),K(EM+10,GL_KNEEL),K(ES,Object.assign({},GL_KNEEL,{hd:-.12,cr:8}),'io'),K(ES+16,GL_IDLE,'out'),K(124,GL_IDLE)],
  pp:(P,t)=>{if(t<EB){P.glRubble=t<EA?1:1-(t-EA)/(EB-EA);P.glAsm=1}else P.glRubble=0;P.glLit=t>=EM&&t<EM+8?3:0},
  fx:(B,J,t)=>{for(const t0 of[26,34,42,50])glDust(B,J.hip[0],t-t0,8);glDust(B,J.hip[0],t-EB,14);if(t>=EB&&t<EB+6){const c=J.head;for(let i=0;i<6;i++)B.set(c[0]-8+i*3,c[1]+6+((t+i)%2),GLDUST[0],5)}},
  cap:'門のアーチの石のがれきの山。下の石から順にずり上がって片ひざの体に積み上がり、最後にかなめ石がゴトンとはまる。胸の印が三つ一度にくすんだ金に灯って消え、ゆっくり立ち上がる。',
  why:'巨人は、崩れた門の石がぬしの印で組まれたもの。かなめ石は、アーチで最後にはめて全体を締める石なので、最後にはまって初めて立てる。印が一度灯るのは、封印がかかった合図（数えてはいない）。'},1.4));/* 全体を1.4倍に（変更 T221。124F → 174F） */
 /* ひまなとき：肩から石のかけらがこぼれる。拾い上げて、肩の継ぎ目に押しこむ */
 const BF=30,BL=46,BD=70,BU=96,BP=124;
 const glPeb=(B,J,t)=>{const V=GLV[J.P&&J.P.tint]||GLV.n;let p=null;
  if(t>=BF&&t<BD+14){const u=Math.min(1,(t-BF)/(BL-BF));p=[lerp(J.shB[0]+2,J.footF[0]-10,u),Math.min(FL-2,J.shB[1]+(FL-2-J.shB[1])*u*u)];/* 拳ですくい上げる（拳は床につけない） */if(t>=BD){const v=easeIO(Math.min(1,(t-BD)/14));p=[lerp(p[0],J.hdF[0]-2*J.k,v),lerp(p[1],J.hdF[1]-3.2*J.k,v)]}}
  if(t>=BD+14&&t<BP)p=[J.hdF[0]-2*J.k,J.hdF[1]-3.2*J.k];
  if(p){B.poly([[p[0]-3,p[1]-2],[p[0]+3,p[1]-3],[p[0]+3,p[1]+2],[p[0]-3,p[1]+2]],V.st[3],'#bab8c4',V.st[1])}
  glDust(B,J.footF[0]-10,t-BL,5);if(t>=BP&&t<BP+5)for(let i=0;i<4;i++)B.set(J.kneeF[0]-3+i*2,J.kneeF[1]-1-((t+i)%2),'#6a6278',5)};
 mv(glSlow({f,ox,id:'gl_bored',n:'ひまなとき：こぼれた石を拾って、体に押しこむ',bg,len:170,
  keys:[K(0,GL_IDLE),K(BL+6,GL_IDLE),K(BL+12,Object.assign({},GL_IDLE,{hd:.15}),'io'),K(BD,{ua:1.95,fa:1.8,lean:.2,cr:3,hd:.1},'io'),K(BD+14,{ua:1.95,fa:1.8,lean:.2,cr:3,hd:.1}),K(BU,{ua:2.1,fa:.9,lean:.2,cr:3,hd:.12},'io'),K(BP-4,{ua:2.1,fa:.7,lean:.2,cr:3,hd:.12}),K(BP,{ua:2.05,fa:.95,lean:.22,cr:3.5,hd:.15},'in'),K(BP+10,{ua:2.1,fa:.8,lean:.2,cr:3,hd:.12}),K(150,GL_IDLE,'io'),K(170,GL_IDLE)],
  pp:glIdlePP,fx:glPeb,
  cap:'肩の継ぎ目から石のかけらが一つ、ころりとこぼれる。巨人はそれを目で追い、ゆっくりかがんで拾い、かがんだまま、ひざの継ぎ目にぐっと押しこむ。光らない。',
  why:'体はもともと門の残骸なので、ときどき欠ける。巨人は自分の体を、拾った門の石で直し続けている（門を守るために作られたので、門の石は捨てない）。拳を胸の前へ上げず、低くかがんだままなので、胸の印の構えとは取り違えない。'},1.4));/* 全体を1.4倍に（変更 T221。170F → 238F） */
 /* パリィされ：両の拳がはね上がり、体ごとのけぞる。拳の角が欠けて落ち、胸の印は消える */
 const kit=(kind,th,P)=>kind==='s'?Object.assign({},{ua:-2.4,fa:-2.0,ua2:-2.2,fa2:-1.8,x:(P.x||0)+2,lean:(P.lean||0)-.1}):{ua:-1.15,fa:-.7,ua2:-1.0,fa2:-.55,x:(P.x||0)+7,lean:-.3,cr:1,ff:-4,fb:8,hd:-.3};
 const lit0=(P,t,Hc,stop)=>{const H=Hc[Hc.length-1];if(t>=H)P.glLit=0};
 const chips=(B,J,t,Hc,stop)=>{const H=Hc[Hc.length-1],d=t-H-stop;if(d<0)return;const V=GLV[J.P&&J.P.tint]||GLV.n;for(let i=0;i<4;i++){const h=hsh(i,5),x=J.hdF[0]-2+(i-1.5)*(1+d*.35),y=Math.min(FL-1,J.hdF[1]+d*d*.09*(1+h)-d*(1.1+h*.5));B.set(x,y,V.st[i%2?2:1],5);B.set(x+1,y,V.st[1],5)}glDust(B,J.hdF[0],d-18,6)};
 parriedCard({id:'gl_pry',src:'gl_pound',n:'パリィされ：両の拳がはね上がり、のけぞる',kit,rx:[{kind:'b'}],pp:lit0,fx:chips,minX:-8,
  cap:'振り下ろした両の拳を弾くと、拳が頭の上まではね上がり、巨体ごとのけぞって一歩さがる。拳の角が欠けて石のかけらがこぼれ、胸の印は消える。',
  why:'重いものほど、弾かれたときの戻りが大きい。痛がらない（石だから）。欠けた石は、ひまなときに拾い直す。'});
 /* ブレイク：印が消えて、片ひざをつく。拳が床に落ち、かなめ石が垂れる */
 const BRK=t=>Object.assign({},GL_KNEEL,{hd:.35+Math.sin(t*.05)*.03,glLit:0});
 parriedCard({id:'gl_brk',src:'gl_pound',n:'ブレイク：印が消えて、片ひざをつく',len:220,kit,rx:[{kind:'b'}],pp:lit0,fx:chips,minX:-8,brk:{at:6,P:BRK,star:J=>add(J.head,[0,-11*J.k])},
  cap:'四度目を弾くと、胸の印が消え、巨体がどすんと片ひざをつく。両の拳が床に落ち、かなめ石の頭が垂れる。頭の上をうすい青の星が回る。',
  why:'印は、ぬしの封印がこの石を組んでいる力。消えていると、巨人は自分の重さを支えきれない。拳が床にある＝振れない＝いま斬れる。'});
 recoverCard({id:'gl_rec',f,ox,bg,n:'ブレイク：斬られて、印がまた灯り、一気に立つ',P:BRK,idle:()=>Object.assign({},GL_IDLE),snap:4,star:J=>add(J.head,[0,-11*J.k]),
  react:(P,a,b,t)=>{const A=kb(a,6),Bk=kb(b,8);P.x=(P.x||0)+1*A+2*Bk;P.hd=(P.hd||0)+.12*Math.max(A,Bk);const R0=HH2+16;if(t>=R0-8&&t<R0+2)P.glLit=3},
  fx:(B,J,t,R0)=>{glDust(B,J.hip[0],t-R0,14)},
  cap:'片ひざのまま斬られる。二太刀目のあと、胸の印が三つ一度に灯って、巨体が一気に立ち上がる（少し行き過ぎて収まる）。足もとに土ぼこり。',
  why:'立て直しは一瞬。ゆっくり起きると「まだ斬れる」と勘ちがいさせる。印が灯ったら、また立っている。'});
 /* やられ：重いので、ほとんど動かない。斬られた所から石のかけらと粉が散る */
 hurtMove(f,'gl_hurt',{react:(P,a,b)=>{const A=kb(a,6),Bk=kb(b,9),m=Math.max(A,Bk);P.x=(P.x||0)+1*A+2*Bk;P.lean=(P.lean||0)-.07*m;P.hd=(P.hd||0)-.12*A+.1*Bk},
  fx:(B,J,t,a,b,hp)=>{const V=GLV[J.P&&J.P.tint]||GLV.n;for(const d of[a,b]){if(d<0||d>=16)continue;for(let i=0;i<6;i++){const h=hsh(i,d>=0?3:4),x=hp[0]+3+d*(1+h)*.7,y=hp[1]-2-d*(1.1-h)+d*d*.09;if(y<FL)B.set(x,y,i%3?V.st[2]:'#8a8496',5)}}},
  cap:'斬られても、巨体はほとんど動かない（わずかに揺れるだけ）。斬られた所から石のかけらと灰色の粉が散る。声は出ない。',
  why:'重いことを、動かなさで見せる。手応えは、飛ぶかけらと粉で出す（主人公の剣が石を削っている）。'});
 /* 撃破：片ひざから、下の石から崩れて、門のアーチの石の山にもどる。かなめ石が最後に落ちる。山の手前の印の石だけが灯り、一つずつ消える */
 const DK=8,DR=26,DE=54;
 mv({f,ox,id:'gl_down',n:'撃破：崩れて、門の石の山にもどる',bg,len:96,noHero:true,
  keys:[K(0,GL_IDLE),K(4,Object.assign({},GL_IDLE,{x:2,lean:-.2,hd:-.25}),'out'),K(DK+10,GL_KNEEL,'io'),K(96,GL_KNEEL)],
  pp:(P,t)=>{P.glLit=t<DR?3:0;if(t>=DR){P.glRubble=Math.min(1,(t-DR)/(DE-DR));P.glLitR=t<DE+8?3:t<DE+16?2:t<DE+24?1:0}},
  fx:(B,J,t)=>{for(const t0 of[DK+10,34,42,DE])glDust(B,J.hip[0],t-t0,t0===DE?16:10)},
  cap:'最後の一撃で胸の印が三つとも灯ったまま、どすんと片ひざをつく。下の石から順に崩れ、門のアーチの石の山にもどる。かなめ石が最後に山の上へ落ちる。山の手前に転がった印の石だけが灯っていて、三つが一つずつ消える。',
  why:'ぬしの封印がほどけて、門の石は門の石にもどる。印が一つずつ消えるのは、巨人が最後に数える拍（ゴン・ゴン・ゴン）を、逆に数えているから。'});
}
glCards2();
/* 資料集に入れる */
MOVES_OF.golem=['gl_idle','gl_bored','gl_pound','gl_sweep'];
Object.assign(MCAT_ENTER,{golem:['gl_enter']});Object.assign(MCAT_DOWN,{golem:['gl_down']});Object.assign(MCAT_HURT,{golem:['gl_hurt']});
Object.assign(MCAT_PARRY,{golem:['gl_pry']});Object.assign(MCAT_BREAK,{golem:['gl_brk','gl_rec']});
FORMS.push({key:'golem',ttl:'岩の巨人',en:'THE STONE SENTINEL · モブ',stage:[],sox:66,vt:'GLV',old:'golem',vnote:'覚悟の段は、作られた石の体にくらやみがしみこんでいく段階。赤い段から胸の左にひび、黒い段で石が黒ずみ、ひびの奥からくらやみがにじみ、のぞき溝の奥に光らない目が一つ開く（奥には何もないはずだった）。紫の段では目が三つ。胸の印（数える目盛り）の色はどの段でも変えない。',
 variants:[['n','灰色の石'],['r','赤い石。胸にひび'],['k','黒い石。ひびからくらやみ、溝の奥に目'],['v','紫の石。目が三つ']],
 lore:'門のぬしが作った石の番兵。体は、崩れた門のアーチの石。頭はかなめ石。胸の三つの印は、ぬしの封印と同じ。息はしないが、石がこすれる音で、ゆっくり動く。',
 parts:[['かなめ石の頭','上が広く下が狭い。のぞき溝の奥には何もない（作られたもの）'],['胸の印三つ','アーチの形に並ぶ。ゴンのたびに一つずつ、くすんだ金に灯る（目盛り。灯った瞬間だけ6Fひらめく）'],['長い腕と四角い拳','前の拳を胸の前＝胸の印。両腕を後ろへひねる＝なぎ払い']],
 pal:[['#5a5862','石','光らない'],['#fff0b8','灯った瞬間の印','白っぽい金。灯った瞬間の6Fだけ（変更 T221）'],['#8a7030','灯った印','くすんだ金。光らない目盛り（合図の金とは明るさで分ける）'],['#24202a','消えた印','暗い彫り'],['#0e0a10','のぞき溝','奥には何もない']]});
