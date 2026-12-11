/* ===== 毒キノコ（モブ。拾われたもの） =====
   倒れた者から生えたキノコ。くらやみが、倒れた者を拾って、生えるものとして返した。かさの模様は、その者の盾の形。
   見た目の決まり：
   - 形の変わる体の骨格（騎士の部品を使わない）。やわらかい柄（え）が縮んだり伸びたり曲がったりし、その上に広いかさが乗る。
   - かさの模様は、倒れた者の盾の形：ふちどりと、まん中の突起の点。主人公の「はじまり」の盾と同じ形（主人公は最初の一人ではない。よく見た人だけ気づく大きさ）。
   - 柄の上のほうに、光らない目が二つ。かさの裏にひだ。根元から菌糸が床へ広がる。
   - 体の色は光らない。胞子はくすんだ黄緑（合図の白より暗く。紫は使わない：紫の輪はフェイントの合図）。
   - いちばん大事な原則（構えで来るものが分かる）：
     胞子（白・一撃）＝柄を縮めて、かさを後ろへ反らせて止まる。かさの裏のひだがふくらみ、胞子がたまって見える（ためる形）。
     かさの前のふちが白く光り、28Fで、かさを前へ振り下ろして胞子を吹きつける。
   - 合図は攻撃するもの（胞子が出る、かさの前のふち）に出す。 */
const MUV={
 n:{lbl:'覚悟1 ふつう',name:'毒キノコ',cap:['#2e2418','#5a4630','#7a6040','#977a54'],stem:['#3e3830','#6e665a','#8e8676'],spot:'#a8987a',gill:'#30261c',kids:0,thread:0,eyes:2},
 r:{lbl:'覚悟2 赤い',name:'赤い毒キノコ',cap:['#2e1412','#5a2620','#7a3a2e','#964c3c'],stem:['#3e302c','#6e5c54','#8c7a70'],spot:'#a88a74',gill:'#2e1814',kids:1,thread:0,eyes:2},
 k:{lbl:'覚悟3 黒い',name:'黒い毒キノコ',cap:['#141214','#2a2628','#3e383c','#524a50'],stem:['#2a2628','#4a4446','#625c5e'],spot:'#6e666a',gill:'#0e0c0e',kids:2,thread:1,eyes:2},
 v:{lbl:'覚悟4 紫の',name:'紫の毒キノコ',cap:['#1a1224','#322640','#463658','#5c4870'],stem:['#2a2232','#463c50','#5e5468'],spot:'#7a6a88',gill:'#120c18',kids:2,thread:1,eyes:3}};
const MUEYE='#8a7a42',MUEYE3='#7a3a50',MUSP=['#4e4e2c','#6e6c3e','#8c8a52'],MUROOT=['#2a2420','#3e3630'],MUTHR=['#0c0614','#22142e'];
Object.assign(PDEF,{muSq:1,muTilt:0,muGill:0,muBend:0});
/* かさの模様：盾の形（上が平ら、下がとがる）のふちどりと、まん中の突起の点。かさの面の座標で置く */
const MUSHIELD=[[-2.2,-2.6],[2.2,-2.6],[2.2,-.2],[1.2,1.6],[0,2.6],[-1.2,1.6],[-2.2,-.2]];
function muKid(B,x,oy,s,V,tag){/* 根元の子キノコ（のまれた分だけ増える） */const C=V.cap,St=V.stem;
 B.poly([[x-.8*s,oy],[x+.8*s,oy],[x+.6*s,oy-3*s],[x-.6*s,oy-3*s]],St[0],St[1],St[0],tag);
 const pts=[];for(let i=0;i<=8;i++){const a=Math.PI+i*Math.PI/8;pts.push([x+Math.cos(a)*2.6*s,oy-3*s+Math.sin(a)*2*s])}pts.push([x+2.2*s,oy-2.6*s],[x-2.2*s,oy-2.6*s]);B.poly(pts,C[1],C[2],C[0],tag)}
function shroomFig(B,ox,oy,S,P0,T){const P=Object.assign({},PDEF,S.pose||{},P0||{}),k=S.k,V=MUV[P.tint]||MUV.n,C=V.cap,St=V.stem,t=T||0;
 const sq=P.muSq,bx=ox+(P.x||0)*k,H=7.6*k*sq,W=2.3*k/Math.sqrt(sq),bend=(P.muBend||0)*k,lift=(P.lift||0)*k;
 const base=[bx,oy-lift],top=[bx+bend,oy-lift-H],tilt=P.muTilt||0;
 const rx=8.6*k*(1+(1-sq)*.12),ry=5.6*k,gs=P.muGill||0;
 /* かさの面の座標 → 画面。原点は柄の先（かさの裏のまん中）。tilt＞0 で後ろ（右）へ反る */
 const W2=(lx,ly)=>{const r=rot([lx,ly-ry*.18],tilt);return[top[0]+r[0],top[1]+r[1]]};
 const J={k,c:[bx,oy-lift-H*.5],hip:base,sc:W2(0,-ry*.5),head:W2(0,-ry*.5),neck:top,front:W2(-rx*.95,ry*.05),tip:W2(-rx*.95,ry*.05),hdF:W2(-rx,0),
  rimF:W2(-rx*.92,ry*.12),gill:W2(-rx*.3,ry*.3),footF:[bx-3*k,oy],footB:[bx+3*k,oy],lean:-tilt,P};
 /* 根元の菌糸：床へ短く広がる（体の色。光らない） */
 for(const[dx,len,dy]of[[-1,6,.2],[1,7,.15],[-1,3.5,.5],[1,4,.45]]){for(let i=0;i<len*k*.8;i++)B.set(bx+dx*(W*.8+i),oy-1+(i>len*k*.5?0:0)+Math.round(i*dy*.2),i%3===2?MUROOT[0]:MUROOT[1],2)}
 /* 子キノコ（奥の一本を先に） */
 if(V.kids>=2)muKid(B,bx+6.4*k,oy,k*.75,V,1);
 /* 柄：根元が少しふくらみ、上へ細る。曲がりは先へ行くほど大きく */
 B.tube([base[0],base[1]-1],[bx+bend*.15,oy-lift-H*.5],top,W*1.25,W*.85,St[1],St[2],St[0],1);
 /* 目：柄の上のほう、前寄り。光らない */
 const ey=lerp(base[1],top[1],.72),exc=lerp(base[0],top[0],.72)-W*.25,EX=V.eyes>=3?[-1.6,0,1.6]:[-1.1,1.1];
 EX.forEach((f,i)=>{const x=exc+f*k*.9,y=ey+(V.eyes>=3&&i===1?-1.4*k:0),col=V.eyes>=3&&i===1?MUEYE3:MUEYE;B.set(x,y,col,2);B.set(x,y+1,St[0],2)});
 /* かさの裏（ひだ）：ためると下へふくらむ */
 const sag=ry*(.24+gs*.4),under=[];for(let i=0;i<=12;i++){const u=i/12,lx=lerp(rx*.96,-rx*.96,u);under.push(W2(lx,Math.sin(u*Math.PI)*sag))}
 B.poly([W2(rx*.96,0),...under,W2(-rx*.96,0)],V.gill,St[0],V.gill,1);
 for(let i=1;i<8;i++){const u=i/8,lx=lerp(-rx*.85,rx*.85,u),a=W2(lx*.35,0),b=W2(lx,Math.sin((1-(lx/rx+1)/2)*Math.PI)*sag*.9);B.line(a[0],a[1],b[0],b[1],St[0],2)}
 /* ためた胞子：ふくらんだひだの間に、くすんだ黄緑の粒（光らない） */
 if(gs>0){const n=Math.round(10*gs);for(let i=0;i<n;i++){const u=((i*.618)%1),lx=lerp(-rx*.8,rx*.8,u),ly=Math.sin(u*Math.PI)*sag*(.4+((i*7)%5)*.1);const p=W2(lx,ly);B.set(p[0],p[1],i%3?MUSP[1]:MUSP[2],2)}}
 /* かさ：丸い屋根 */
 const cap=[];for(let i=0;i<=16;i++){const a=Math.PI+i*Math.PI/16;cap.push(W2(Math.cos(a)*rx,Math.sin(a)*ry))}B.poly(cap,C[1],C[2],C[0],1);
 /* ふちの段：屋根の下のふちを一段暗く */for(let i=0;i<=24;i++){const u=i/24,p=W2(lerp(-rx*.98,rx*.98,u),-.6);B.set(p[0],p[1],C[0],2)}
 /* 模様：盾の形のふちどりと、突起の点。面の前寄り */
 const sc=[-rx*.28,-ry*.52],sk=k*.95,sp=MUSHIELD.map(([x,y])=>W2(sc[0]+x*sk,sc[1]+y*sk));
 for(let i=0;i<sp.length;i++){const a=sp[i],b=sp[(i+1)%sp.length];B.line(a[0],a[1],b[0],b[1],V.spot,2)}{const m=W2(sc[0],sc[1]-.2*sk);B.set(m[0],m[1],V.spot,2)}
 for(const[x,y]of[[.45,-.55],[.62,-.25],[-.7,-.25]]){const p=W2(x*rx,y*ry);B.set(p[0],p[1],V.spot,2);B.set(p[0]+1,p[1],C[2],2)}
 /* 黒い段から：かさのふちから、くらやみの糸が垂れる */
 if(V.thread){for(const[f,len]of[[-.7,5],[-.2,3],[.45,6],[.85,4]]){const a=W2(f*rx,.2*ry);const sw=Math.sin(t*.06+f*4)*.8;for(let i=0;i<len*k*.6;i++)B.set(a[0]+sw*i/(len*k),a[1]+1+i,i%2?MUTHR[1]:MUTHR[0],2)}}
 /* 手前の子キノコ */
 if(V.kids>=1)muKid(B,bx-5.6*k,oy,k*.6,V,1);
 return J}
SPEC.shroom={name:'毒キノコ',k:1.6,hk:1,lk:1,tk:1,pal:PAL.guard,w:{len:0},pose:{},tintable:true,draw:(B,ox,oy,S,P,T)=>shroomFig(B,ox,oy,S,P,T)};
/* 構え */
const MU_IDLE={muSq:1,muTilt:0},MU_HOLD={muSq:.74,muTilt:.42,muGill:.85,muBend:1.6,x:3},MU_HOLD2=Object.assign({},MU_HOLD,{muGill:1,muTilt:.46}),
 MU_WHIP={muSq:1.18,muTilt:-.62,muGill:0,muBend:-3.4,x:-3},MU_AFTER={muSq:1.04,muTilt:-.3,muGill:0,muBend:-1.6,x:-2};
const muIdlePP=(P,t)=>{const b=Math.sin(t*Math.PI/48);P.muSq=(P.muSq||1)+b*.035;P.muTilt=(P.muTilt||0)+Math.sin(t*Math.PI/48+.8)*.05};
/* 胞子のかたまり：中心から小さな粒を散らす（光らない） */
function muPuff(B,x,y,r,seed,a){for(let i=0;i<Math.round(6+r*2);i++){const q=seed*13+i*2.399,rr=r*((i*.37)%1),px=x+Math.cos(q)*rr,py=y+Math.sin(q)*rr*.8;if(a<1&&((i+seed)%3)<(1-a)*3)continue;B.set(px,py,i%3===0?MUSP[2]:i%3===1?MUSP[1]:MUSP[0],4)}}
function muCards(){const f='shroom',ox=4,bg='def';
 mv({f,ox,id:'mu_idle',n:'立ち絵',bg,len:96,keys:[K(0,MU_IDLE),K(96,MU_IDLE)],pp:muIdlePP,
  cap:'やわらかい柄に、広いかさ。かさには盾の形の模様（ふちどりと、まん中の点）。柄の上のほうに光らない目が二つ、かさの裏にひだ、根元から菌糸が床へ広がる。ゆっくり息をするように、柄がわずかに縮んでは伸び、かさが揺れる。',
  why:'倒れた者から生えた。かさの模様は、その者の盾の形。主人公の「はじまり」の盾と同じ形をしている。'});
 const CU=18,HT=CU+28,WH=HT-6;
 mv({f,ox,id:'mu_spore',n:'胞子（白・一撃・毒）',bg,len:96,
  keys:[K(0,MU_IDLE),K(12,MU_HOLD,'out'),K(CU,MU_HOLD2,'io'),K(WH,MU_HOLD2),K(WH+2,MU_WHIP,'in'),K(HT+4,MU_WHIP),K(HT+16,MU_AFTER,'out'),K(96,MU_IDLE,'io')],
  pp:(P,t)=>{if(t>=CU&&t<WH)P.muGill=(P.muGill||0)+(t-CU)/(WH-CU)*.12},
  cues:[{t:CU,col:'w',at:J=>J.rimF}],hits:[HT],
  fx:(B,J,t)=>{const d=t-WH-1;if(d<0)return;const r0=J.rimF,tg=[HXX+6,FL-15];
   /* 吹きつける：かさのふちから主人公へ、胞子の帯が5Fで届く */
   if(d<=5){const u=d/5;for(let s=0;s<=5;s++){const v=u*(s/5);muPuff(B,lerp(r0[0],tg[0],v),lerp(r0[1],tg[1],v)+Math.sin(s*1.7)*2,1.5+v*3,s,1)}}
   /* 当たったあと：主人公のまわりに胞子の雲が残り、ゆっくり沈んで消える */
   else{const e=d-5,a=Math.max(0,1-e/30);if(a>0)for(let s=0;s<4;s++)muPuff(B,tg[0]+(s-1.5)*4+Math.sin(e*.1+s)*1.5,tg[1]+e*.25+(s%2)*3,4+e*.12,s+3,a)}},
  cap:'柄を縮め、かさを後ろへ反らせて止まる（ためる形がこの技の構え）。かさの裏のひだがふくらみ、胞子がたまって見える。かさの前のふちが白く光り、いつもの間で、かさを前へ振り下ろして胞子を吹きつける。一撃。弾くかよければ胞子は届かず、ガードするか受けると毒になる（毎ターン強くなり、かいふくで消せる）。',
  why:'技は一つだけ。読むことより、毒とかいふくのやりくりを教える敵。光るのは胞子の出る、かさの前のふち。'})}
muCards();
MOVES_OF.shroom=['mu_idle','mu_spore'];
FORMS.push({key:'shroom',ttl:'毒キノコ',en:'THE GRAVE CAP · モブ',stage:[],sox:62,vt:'MUV',old:'shroom',vnote:'覚悟の段は、くらやみに拾われたものが、さらにのまれていく段階。赤い段で根元に子キノコが一本、黒い段でかさが黒ずみ、ふちからくらやみの糸が垂れて、子キノコが二本。紫の段では柄に三つ目の目。かさの盾の模様は、どの段でも残る。',
 variants:[['n','黄土のかさ'],['r','赤いかさ。子キノコ'],['k','黒いかさ。くらやみの糸'],['v','紫のかさ。目が三つ']],
 lore:'倒れた者から生えたキノコ。くらやみは倒れたものを拾い、生えるものとして返した。かさの模様は、その者の盾の形。胞子を吹きつけて毒にする。毒は毎ターン強くなり、かいふくで消せる。',
 parts:[['かさの盾の模様','ふちどりと、まん中の点。主人公の「はじまり」の盾と同じ形'],['柄の目','光らない。紫の段で三つ'],['かさの裏のひだ','胞子をためるとふくらむ'],['根元の菌糸と子キノコ','子キノコは、のまれた分だけ増える']],
 pal:[['#7a6040','かさ（黄土）','光らない'],['#a8987a','盾の模様','合図の白より暗い'],['#6e6c3e','胞子','くすんだ黄緑。紫は使わない'],['#8a7a42','目','光らない']]});
