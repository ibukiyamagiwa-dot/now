/* ===== 毒キノコ（モブ。拾われたもの） =====
   設定（どの描きこみにも、この筋の意味がある）：
   - 一本の筋：この迷宮に、見切れないまま盾で受け続けた者がいた。見切りそこねるたびに剣の光はこぼれたが、受ける銀がなく（光は銀にしかたまらない）、足元に落ちて冷え、死んだ。
     その死んだ光に生えた胞子が、まず掲げた盾に根を張り、やがてその者ごとキノコになった。だから、かさには盾の跡がある。
     ゲームのルールと同じ筋：ガードするか受けると毒になる（胞子が根を張る）。弾けば毒にならない（銀の剣にためた生きた光が、死んだ光を払う）。毒が毎ターン強くなるのは、根が育つから。かいふく（生きた緑）で洗い流せる。
   見た目の決まり：
   - 形の変わる体の骨格（騎士の部品を使わない）。やわらかい柄が縮む・伸びる・曲がる。
   - かさの色は青灰に寄せた青緑（死んだ光の色）。主人公の光（うすい青）が、光らなくなって濁った色。迷宮の階の暖かい色の上で立ち、茶色の敵（イノシシ・からくり・盗賊）とも分かれる。
   - かさの模様は盾の跡：盾の下で育ったかさに、盾のふちが押しつけられた跡（ふちどり）。まん中に銀の突起だけが残る（銀はのまれない。どの覚悟でも同じ銀のまま）。
     盾の形は、主人公の「はじまり」の盾と同じ（主人公は最初の一人ではない）。
   - かさの裏のひだは、どの覚悟でも暗い青緑（中で胞子が育つ所。外は覚悟の色に染まっても、中の死んだ光は同じ）。
   - 柄は色の抜けた骨の色（倒れた者から伸びている）。目は、くらやみが付けた目（光らない。紫の段で三つ）。
   - 根元の菌糸は、主人公の側へ長くのびる（次の苗床をさがしている）。
   - 胞子はくすんだ青緑の粒で、光らない。どの覚悟でも同じ色（遊びで読むものは段で変えない）。緑（かいふくの色）と紫（フェイントの合図）は使わない。
   - いちばん大事な原則（構えで来るものが分かる）：
     胞子（白・一撃）＝倒れた者の、盾で打つ型の名残。柄を縮め、かさ（盾）を体の後ろへ引いて反らせて止まる。ひだがふくらみ、胞子がたまって見える。
     かさの前のふちが白く光り、28Fで、盾で打つように、かさを前へ振り下ろして胞子を吹きつける。合図は攻撃するもの（胞子が出る、かさの前のふち）に出す。 */
const MUV={
 n:{lbl:'覚悟1 ふつう',name:'毒キノコ',cap:['#12242a','#1e424c','#2c5c68','#3e7684'],stem:['#383a3a','#666866','#8a8b88'],kids:0,thread:0,eyes:2},
 r:{lbl:'覚悟2 赤い',name:'赤い毒キノコ',cap:['#2c0e14','#561c28','#762a38','#923a48'],stem:['#3c3434','#6a605e','#8a7e7a'],kids:1,thread:0,eyes:2},
 k:{lbl:'覚悟3 黒い',name:'黒い毒キノコ',cap:['#121214','#262628','#38383c','#4c4a50'],stem:['#2a2a2c','#48484a','#626264'],kids:2,thread:1,eyes:2},
 v:{lbl:'覚悟4 紫の',name:'紫の毒キノコ',cap:['#181224','#30243e','#443456','#5a466e'],stem:['#2a2432','#463e50','#5e5668'],kids:2,thread:1,eyes:3}};
const MUEYE='#8a8458',MUEYE3='#7a3a50',MUSILVER=['#6e7280','#aab0bc'],MUGILL=['#0c181c','#152a32','#203e48'],MUSP=['#2a4048','#46666e','#648690'],MUROOT=['#22201e','#363430'],MUTHR=['#0c0614','#22142e'];
Object.assign(PDEF,{muSq:1,muTilt:0,muGill:0,muBend:0});
/* 盾の跡：主人公の「はじまり」の盾の形（上が平ら、下がとがる）。かさの面の座標 */
const MUSHIELD=[[-2.2,-2.6],[2.2,-2.6],[2.2,-.2],[1.2,1.6],[0,2.6],[-1.2,1.6],[-2.2,-.2]];
function muKid(B,x,oy,s,V,tag){/* 根元の子キノコ：あとから倒れた者。のまれた分だけ増える */const C=V.cap,St=V.stem;
 B.poly([[x-.8*s,oy],[x+.8*s,oy],[x+.6*s,oy-3*s],[x-.6*s,oy-3*s]],St[0],St[1],St[0],tag);
 const pts=[];for(let i=0;i<=8;i++){const a=Math.PI+i*Math.PI/8;pts.push([x+Math.cos(a)*2.6*s,oy-3*s+Math.sin(a)*2*s])}pts.push([x+2.2*s,oy-2.6*s],[x-2.2*s,oy-2.6*s]);B.poly(pts,C[1],C[2],C[0],tag);B.set(x,oy-4.2*s,MUSILVER[0],2)}
function shroomFig(B,ox,oy,S,P0,T){const P=Object.assign({},PDEF,S.pose||{},P0||{}),k=S.k,V=MUV[P.tint]||MUV.n,C=V.cap,St=V.stem,t=T||0;
 const sq=P.muSq,bx=ox+(P.x||0)*k,H=7.6*k*sq,W=2.3*k/Math.sqrt(Math.max(sq,.74)),/* 縮んでも柄は太りすぎない（床の下へはみ出さない） */bend=(P.muBend||0)*k,lift=(P.lift||0)*k;
 const base=[bx,oy-lift],top=[bx+bend,oy-lift-H],tilt=P.muTilt||0;
 const rx=8.6*k*(1+(1-sq)*.12),ry=5.6*k,gs=P.muGill||0;
 /* かさの面の座標 → 画面。原点は柄の先（かさの裏のまん中）。tilt＞0 で後ろ（右）へ反る */
 const W2=(lx,ly)=>{const r=rot([lx,ly-ry*.18],tilt);return[top[0]+r[0],top[1]+r[1]]};
 const J={k,c:[bx,oy-lift-H*.5],hip:base,sc:W2(0,-ry*.5),head:W2(0,-ry*.5),neck:top,front:W2(-rx*.95,ry*.05),tip:W2(-rx*.95,ry*.05),hdF:W2(-rx,0),
  rimF:W2(-rx*.92,ry*.12),gill:W2(-rx*.3,ry*.3),stud:W2(-rx*.34,-ry*.48-.2*k*.95),footF:[bx-3*k,oy],footB:[bx+3*k,oy],lean:-tilt,P};
 if(P.muGone)return J;/* 撃破：灰になって崩れたあと（体は描かない） */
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
 return J}
SPEC.shroom={name:'毒キノコ',k:1.6,hk:1,lk:1,tk:1,pal:PAL.guard,w:{len:0},pose:{},tintable:true,draw:(B,ox,oy,S,P,T)=>shroomFig(B,ox,oy,S,P,T)};
/* 構え：倒れた者の、盾で打つ型の名残。かさを盾のように引いて（反らせて）止まり、盾で打つように振り下ろす */
const MU_IDLE={muSq:1,muTilt:0},MU_HOLD={muSq:.74,muTilt:.42,muGill:.85,muBend:1.6,x:3},MU_HOLD2=Object.assign({},MU_HOLD,{muGill:1,muTilt:.46}),
 MU_WHIP={muSq:1.18,muTilt:-.62,muGill:0,muBend:-3.4,x:-3},MU_AFTER={muSq:1.04,muTilt:-.3,muGill:0,muBend:-1.6,x:-2};
const muIdlePP=(P,t)=>{const b=Math.sin(t*Math.PI/48);P.muSq=(P.muSq||1)+b*.035;P.muTilt=(P.muTilt||0)+Math.sin(t*Math.PI/48+.8)*.05};
/* 胞子のかたまり：中心から小さな粒を散らす（光らない） */
function muPuff(B,x,y,r,seed,a,cols){const CC=cols||MUSP;for(let i=0;i<Math.round(6+r*2);i++){const q=seed*13+i*2.399,rr=r*((i*.37)%1),px=x+Math.cos(q)*rr,py=y+Math.sin(q)*rr*.8;if(a<1&&((i+seed)%3)<(1-a)*3)continue;B.set(px,py,i%3===0?CC[2]:i%3===1?CC[1]:CC[0],4)}}
const MUBURN=['#5a7a96','#9ac8e8','#d0ecff']/* 主人公の光（うすい青）。合図の白より暗い縁 */,MUASH=['#3a3a40','#4e4e54','#5e5e64'];
function muCards(){const f='shroom',ox=4,bg='def';
 mv({f,ox,id:'mu_idle',n:'立ち絵',bg,len:96,keys:[K(0,MU_IDLE),K(96,MU_IDLE)],pp:muIdlePP,
  cap:'骨の色の柄に、青緑のかさ。かさには盾の跡（ふちどりと、まん中に銀の突起）。柄の上のほうに光らない目が二つ、かさの裏に暗い青緑のひだ。根元の菌糸は、主人公の側へ長くのびる。ゆっくり息をするように、柄がわずかに縮んでは伸び、かさが揺れる。',
  why:'見切れないまま盾で受け続けた者がいた。こぼれた光は受ける銀がなく、足元で冷えて死んだ。そこに生えた胞子が盾に根を張り、その者ごとキノコになった。青緑は、光らなくなって濁った光の色。かさの盾の跡は主人公の「はじまり」の盾と同じ形で、銀の突起だけがのまれずに残った。'});
 const CU=18,HT=CU+28,WH=HT-6;
 mv({f,ox,id:'mu_spore',n:'胞子（白・一撃・毒）',bg,len:96,
  keys:[K(0,MU_IDLE),K(12,MU_HOLD,'out'),K(CU,MU_HOLD2,'io'),K(WH,MU_HOLD2),K(WH+2,MU_WHIP,'in'),K(HT+4,MU_WHIP),K(HT+16,MU_AFTER,'out'),K(96,MU_IDLE,'io')],
  pp:(P,t)=>{if(t>=CU&&t<WH)P.muGill=(P.muGill||0)+(t-CU)/(WH-CU)*.12},
  cues:[{t:CU,col:'w',at:J=>J.rimF}],hits:[HT],
  fx:(B,J,t)=>{const d=t-WH-1;if(d<0)return;const r0=J.rimF,tg=[HXX+8,FL-15];
   /* 吹きつける：かさのふちから主人公へ、胞子の帯が5Fで届く */
   if(d<=5){const u=d/5;for(let s=0;s<=5;s++){const v=u*(s/5);muPuff(B,lerp(r0[0],tg[0],v),lerp(r0[1],tg[1],v)+Math.sin(s*1.7)*2,1.5+v*3,s,1)}}
   /* 弾いた：銀の剣にためた生きた光が、死んだ光（胞子）を払う。散る粒は2Fだけうすい青に縁どられ、灰になって10Fで消える（根を張れない） */
   else{const e=d-5,a=Math.max(0,1-e/10);if(a>0)for(let s=0;s<5;s++){const an=-.9+s*.45,x=tg[0]+8+Math.cos(an)*e*1.6,y=tg[1]+Math.sin(an)*e*1.2;if(e<2)muPuff(B,x,y,1.5+e*.25,s+3,a,MUBURN);else muPuff(B,x,y,1.5+e*.25,s+3,a,MUASH)}}},
  cap:'柄を縮め、かさを体の後ろへ引いて反らせて止まる（ためる形がこの技の構え）。ひだがふくらみ、胞子がたまって見える。かさの前のふちが白く光り、いつもの間で、盾で打つように、かさを前へ振り下ろして胞子を吹きつける。一撃。弾けば、銀の剣にためた光が胞子を払い、粒は灰になって散る。ガードするか受けると、胞子が根を張って毒になる（毎ターン強くなり、かいふくで消せる）。',
  why:'構えは、倒れた者の「盾で打つ」型の名残。守るための道具の型で、毒を打ちつける。光るのは胞子の出る、かさの前のふち。技は一つだけで、教えるのは読みではなく、毒とかいふくのやりくり。'})}
muCards();
SPEC['shroom@w']=flashSpec('shroom');

/* ===== 胞子が根を張る・出現・ひまなとき・パリィされ・ブレイク・やられ・撃破（T071） ===== */
const MUDUST=['#3e4a4e','#2a3438'],muDust=(B,x,d,w)=>{if(d<0||d>=10)return;for(let q=0;q<w;q++)B.set(x-w+q*2+(q<w/2?-d*.6:d*.6),FL-((d+q)%3),q%2?MUDUST[0]:MUDUST[1],5)};
/* 根：くすんだ青緑の細い糸が、くっついた胞子から放射状にのびる（光らない）。g＝育ち（0〜1） */
function muRoots(B,c,g,seed,n,len){for(let i=0;i<n;i++){const a=(hsh(i,seed)*2-1)*Math.PI*.9+(i%2?Math.PI:0),L=len*g*(.55+hsh(i,seed+1)*.45);let x=c[0],y=c[1];for(let s=0;s<L;s++){x+=Math.cos(a+Math.sin(s*.9+i)*.5)*.8;y+=Math.sin(a+Math.sin(s*.9+i)*.5)*.8;B.set(x,y,s%3===2?MUSP[1]:MUSP[2],5)}}
 for(let i=0;i<Math.round(3+g*4);i++)B.set(c[0]+(hsh(i,seed+2)-.5)*4,c[1]+(hsh(i,seed+3)-.5)*4,i%2?MUSP[1]:MUSP[2],5)}
function muCards2(){const f='shroom',ox=4,bg='def',SRC=MV.find(m=>m.id==='mu_spore'),HT=SRC.hits[0],WH=HT-6;
 /* 胞子の帯（mu_spore と同じ）。当たる所 tg まで5Fで届く */
 const stream=(B,J,t,tg)=>{const d=t-WH-1;if(d<0||d>5)return;const r0=J.rimF,u=d/5;for(let s=0;s<=5;s++){const v=u*(s/5);muPuff(B,lerp(r0[0],tg[0],v),lerp(r0[1],tg[1],v)+Math.sin(s*1.7)*2,1.5+v*3,s,1)}};
 /* ガードした：胞子が盾にぶつかって広がり、盾の面に根を張る */
 const GK=[K(0,{}),K(HT-12,{}),K(HT-6,HP_.guard,'out'),K(HT,HP_.guard),K(HT+3,Object.assign({},HP_.guard,{x:4,lean:-.15})),K(HT+14,Object.assign({},HP_.guard,{x:3})),K(HT+34,{},'io'),K(150,{})];
 mv({f,ox,id:'mu_rootg',n:'胞子をガードした：盾に根を張る',bg,len:150,keys:SRC.keys.concat([K(150,MU_IDLE)]),pp:SRC.pp,cues:SRC.cues,hits:[],gifHits:[HT],
  heroP:t=>poseAt0({keys:GK},t,hbase()),
  fx:(B,J,t)=>{/* 盾のまん中（specs.js の heroShield と同じ位置。主人公は左右反転して描く） */const KS=SPEC.hero.k*1.55,shc=u=>{const h=heroBlade(u,GK)[2];return[h[0]-2.6*KS,h[1]-.5*KS]},s0=shc(Math.min(t,HT)),tg=[s0[0]+3*KS,s0[1]];if(t<=HT)stream(B,J,t,tg);
   const d=t-HT;if(d<0)return;const c=shc(t);
   /* ぶつかった胞子が盾の面に広がる（8F） */if(d<8)for(let s=0;s<6;s++){const a=-1.4+s*.55;muPuff(B,c[0]+Math.cos(a)*d*.9,c[1]+Math.sin(a)*d*1.1,1.2,s+7,1-d/8)}
   /* 残った胞子が盾の面に根を張り、ゆっくり育つ（毎ターン強くなる） */if(d>=4)muRoots(B,c,Math.min(1,(d-4)/60),11,5,6)},
  cap:'胞子の帯を盾で受けると、胞子は盾の面にぶつかって広がり、残った粒が盾に根を張る。くすんだ青緑の細い根が、盾の面にゆっくり広がっていく。これが毒（毎ターン強くなり、かいふくで消せる）。光らない。',
  why:'このキノコの元の持ち主と同じ目にあう：見切れずに盾で受けた者の盾に、死んだ光の胞子が根を張る。根がゆっくり育つのが「毒は毎ターン強くなる」。ガードしても毒になるので、この敵は弾いて払うのがいちばん得。'});
 /* 受けた：胞子が体にまとわりつき、根を張る */
 const HB=[HXX+5,FL-12];
 mv({f,ox,id:'mu_rooth',n:'胞子を受けた：体に根を張る',bg,len:150,keys:SRC.keys.concat([K(150,MU_IDLE)]),pp:SRC.pp,cues:SRC.cues,hits:[HT],
  fx:(B,J,t)=>{if(t<=HT)stream(B,J,t,HB);const d=t-HT;if(d<0)return;
   if(d<10)for(let s=0;s<7;s++){const a=s*.9;muPuff(B,HB[0]+Math.cos(a)*d*.6,HB[1]+Math.sin(a)*d*.5,1.2,s+5,1-d/10)}
   if(d>=4){muRoots(B,[HB[0],HB[1]-2],Math.min(1,(d-4)/60),21,4,5);muRoots(B,[HB[0]+2,HB[1]+5],Math.min(1,(d-10)/60),31,3,4)}},
  cap:'胞子の帯を体で受けると、胞子が胸と腰にまとわりつき、そこに根を張る。根はゆっくり広がる（毒は毎ターン強くなる）。かいふくの緑で洗い流すと消える。光らない。',
  why:'受けても、ガードしても、根を張るのは同じ。ちがうのは、受けると体力も削られること。'});
 /* 出現：床に落ちて死んだ光（くすんだ青緑のしみ）から、菌糸が先に這い、かさが床を押し上げて伸びる。ぶるっと震えて胞子を少し落とす */
 const EG=16,EU=44,ES=70;
 mv({f,ox,id:'mu_enter',n:'出現：死んだ光から生えてくる',bg,len:110,
  keys:[K(0,{muSq:.3,muTilt:.06}),K(EG,{muSq:.3,muTilt:.06}),K(EU,{muSq:1.12,muTilt:-.04},'out'),K(EU+6,{muSq:.94}),K(EU+12,{muSq:1.03},'io'),K(EU+18,{muSq:1},'io'),
   K(ES,{}),K(ES+3,{muTilt:.1}),K(ES+6,{muTilt:-.1}),K(ES+9,{muTilt:.06}),K(ES+12,{muTilt:-.03}),K(ES+16,{}),K(110,{})],
  pp:(P,t)=>{P.muGone=t<EG?1:0},
  pre:(B,t)=>{/* 床のしみ：死んだ光。出てくる前からある */const a=t<EG?1:Math.max(.35,1-(t-EG)/30);for(let i=0;i<22;i++){if(hsh(i,41)>a)continue;B.set(EXX+ox-14+i*1.4,FL-1+(i%4===1?-1:0),i%3?MUSP[0]:MUGILL[1],1)}},
  fx:(B,J,t)=>{/* 菌糸が先に、しみから這い出す（8〜16F） */if(t>=8&&t<EG){const n=Math.round((t-8)/(EG-8)*10);for(let i=0;i<n;i++){B.set(J.c[0]-2-i,FL-1,i%3===2?MUROOT[0]:MUROOT[1],2);if(i<n/2)B.set(J.c[0]+2+i,FL-1,MUROOT[1],2)}}muDust(B,J.c[0],t-EG,8);muDust(B,J.c[0],t-EU+6,9);if(t>=ES+2&&t<ES+20)for(let s=0;s<3;s++){const e=t-ES-2;muPuff(B,J.rimF[0]+s*6,J.rimF[1]+2+e*.7,1,s+2,1-e/18)}},
  cap:'床に、くすんだ青緑のしみがある（足元で冷えて死んだ光）。その上で根元の菌糸が先に這い出し、かさが床を押し上げて、柄がぐっと伸びる。少し行き過ぎて縮み、収まる。ぶるっと震えて、ひだから胞子を少しこぼす。光らない。',
  why:'死んだ光に生えるキノコなので、光の落ちた所から出てくる。床のしみは、ここで誰かが見切れずに光をこぼした跡。'});
 /* ひまなとき：かさを前へゆっくりかしげ、主人公の側へのびた菌糸の先をのぞきこむ。菌糸が少し這い、何もないので戻る */
 const BL=20,BH=70,BR=96;
 mv({f,ox,id:'mu_bored',n:'ひまなとき：菌糸の先をのぞきこむ',bg,len:130,
  keys:[K(0,{}),K(BL,{muTilt:-.12,muBend:-.6,muSq:1.06},'io'),K(BH,{muTilt:-.14,muBend:-.7,muSq:1.06},'io'),K(BR,{muTilt:.04},'io'),K(BR+4,{muTilt:-.06}),K(BR+8,{}),K(130,{})],
  pp:muIdlePP,
  fx:(B,J,t)=>{/* 前へのびる菌糸の先が、さらに這う（そして引っこむ） */const g=t<BL?0:t<BH?(t-BL)/(BH-BL):Math.max(0,1-(t-BH)/16),x0=J.footF[0]-9*J.k*.8-1,n=Math.round(g*9);for(let i=0;i<n;i++)B.set(x0-i,FL-1+(i%4===3?-1:0),i%3===2?MUROOT[0]:MUROOT[1],2);
   if(t>=BR&&t<BR+16)for(let s=0;s<2;s++){const e=t-BR;muPuff(B,J.rimF[0]+4+s*8,J.rimF[1]+2+e*.6,1,s+9,1-e/16)}},
  cap:'柄を伸ばしたまま、かさを少しだけ前へかしげて、主人公の側へのびた菌糸の先をのぞきこむ。菌糸の先がもう少し這い出すが、何もないので引っこむ。かさを起こして小さく揺れ、ひだから胞子が少しこぼれる。光らない。',
  why:'次の苗床（見切れずに光をこぼす者）をさがしている。柄は伸びたまま、かさはほぼ水平なので、胞子の構え（かさを後ろへ引いて縮む）とも、ブレイク（柄が折れてかさが床まで垂れる）とも取り違えない。'});
 /* パリィされ（大）：吹きつけたかさを、銀の剣ではね上げられる。かさが後ろへ大きく反り、柄が伸びきってのけぞる */
 const kitP=(kind,th,P)=>({muSq:1.16,muTilt:.95,muBend:3.2,muGill:0,x:(P.x||0)+6});
 const ash=(B,J,t,Hc,stop)=>{const d=t-Hc[0]-stop;if(d<0||d>=16)return;for(let s=0;s<4;s++){const x=J.gill[0]+(s-1.5)*4,y=Math.min(FL-1,J.gill[1]+2+d*.9+s%2);B.set(x,y,MUASH[s%3],5)}};
 parriedCard({id:'mu_pry',src:'mu_spore',n:'パリィされ：かさがはね上がる（大）',kit:kitP,rx:[{kind:'b'}],minX:-3,fx:ash,
  cap:'吹きつけてきたかさを弾くと、胞子は銀の剣の光に払われて灰になり、かさは後ろへ大きくはね上がって反る。柄が伸びきってのけぞり、ひだから灰になった粒がぱらぱら落ちる。',
  why:'攻撃した部位（盾の跡のあるかさ）がはね上がる。技が一撃だけなので、パリィされは大だけ。ひだから落ちるのが灰なのは、弾けば根を張れない印。'});
 /* ブレイク：柄がくにゃりと折れ、かさが前へ垂れて、盾の跡が下を向く。ひだがしぼむ */
 const BRK=t=>({muSq:.95+Math.sin(t*.06)*.015,muTilt:-.88,muBend:-4.2,muGill:0,x:-1});/* 柄が前へ折れ、かさのふちが床近くまで垂れて、盾の跡が床を向く */
 parriedCard({id:'mu_brk',src:'mu_spore',n:'ブレイク：柄が折れて、かさが垂れる',len:200,kit:kitP,rx:[{kind:'b'}],minX:-3,fx:ash,brk:{at:4,P:BRK,star:J=>add(J.head,[0,-12])},
  cap:'弾かれて反ったあと、柄が前へくにゃりと折れ、かさのふちが床近くまで垂れる。盾の跡は床を向き、ひだはしぼんで胞子が出ない。頭の上をうすい青の星が回る。',
  why:'かさ（盾）が下を向いている＝吹きつけられない＝いま斬れる。胞子の構え（かさを後ろへ引いて縮む）とは向きが逆。'});
 recoverCard({id:'mu_rec',f,ox,bg,n:'ブレイク：斬られて、柄がぴんと立ち直る',P:BRK,idle:()=>Object.assign({},MU_IDLE),snap:4,star:J=>add(J.head,[0,-12]),
  react:(P,a,b)=>{const A=kb(a,6),Bk=kb(b,8);P.x=(P.x||0)+1.5*A+2.5*Bk;P.muSq=(P.muSq||1)-.08*Math.max(A,Bk)},
  fx:(B,J,t,R0)=>{muDust(B,J.c[0],t-R0,8)},
  cap:'垂れたまま斬られる。二太刀目のあと、柄がぴんと伸びてかさが起き上がる（少し伸びすぎて縮み、収まる）。',
  why:'立て直しは一瞬。やわらかい体なので、ばねのように戻る。'});
 /* やられ：やわらかい体がつぶれて戻る。斬られた所から胞子が粉になって散る（光らない） */
 hurtMove(f,'mu_hurt',{react:(P,a,b)=>{const A=kb(a,6),Bk=kb(b,9),m=Math.max(A,Bk);P.x=(P.x||0)+2*A+3*Bk;P.muSq=(P.muSq||1)-.16*m;P.muTilt=(P.muTilt||0)+.25*Bk-.1*A},
  fx:(B,J,t,a,b,hp)=>{for(const d of[a,b]){if(d<0||d>=14)continue;for(let i=0;i<6;i++){const h=hsh(i,d>=0?3:4),x=hp[0]+3+d*(1+h)*.7,y=hp[1]-2-d*(1.1-h)+d*d*.1;if(y<FL)B.set(x,y,MUSP[i%3],5)}}},
  cap:'斬られると、やわらかい柄がぐにゃりとつぶれて戻る。二太刀目でかさが後ろへ揺れる。斬られた所から胞子が粉になって散る。',
  why:'骨のない体なので、手応えは「つぶれ方」で見せる。散る粉は光らない青緑（胞子）。'});
 /* 撃破：柄がしおれて、かさが前へ傾き、閃光とともに胞子の灰になって崩れる。盾の銀の突起だけが床に落ちて残る */
 const DW=10,DG=12;
 mv({f,ox,id:'mu_down',n:'撃破：灰になり、銀の突起だけが残る',bg,len:96,
  keys:[K(0,{}),K(3,{x:2,muTilt:.2,muSq:.9},'out'),K(DW,{muSq:.7,muTilt:-.3,muBend:-1.5},'io'),K(96,{muSq:.7,muTilt:-.3,muBend:-1.5})],
  pp:(P,t)=>{P.muGone=t>=DG?1:0},
  fx:(B,J,t)=>{if(t<DG)return;const d=t-DG,s0=J.stud,gx=J.c[0]-4;
   /* 灰の小山：かさの青緑が抜けた灰色。だんだん平たく */const hgt=Math.max(2,4-d/24);for(let i=0;i<16;i++){const x=gx-8+i,h=Math.round(hgt*Math.sin((i+.5)/16*Math.PI));for(let y=0;y<h;y++)B.set(x,FL-1-y,(i+y)%3?MUASH[0]:MUASH[1],2)}
   /* 前へのびていた菌糸は、乾いて灰色になる */for(let i=0;i<14;i++)B.set(gx-9-i,FL-1,i%3===2?MUASH[0]:'#2e2e32',2);
   /* 銀の突起：かさのあった高さから落ち、灰の上で一度はねて止まる（光らない） */const u=Math.min(1,d/14),y=u<1?lerp(s0[1],FL-3,u*u):FL-3-(d<22?Math.abs(Math.sin((d-14)/8*Math.PI))*2:0),x=lerp(s0[0],gx-2,Math.min(1,d/22));B.set(x,y,MUSILVER[1],4);B.set(x+1,y+1,MUSILVER[0],4)},
  cap:'最後の一撃で柄がしおれ、かさが前へ傾く。閃光とともに、かさも柄も胞子の灰になって崩れ落ち、低い灰の小山になる。前へのびていた菌糸は乾いて灰色になる。かさにあった盾の銀の突起だけが落ちてきて、灰の上で一度はねて止まる。',
  why:'死んだ光でできた体は、光に払われて灰になる。銀はのまれないので、盾の突起だけが残る（牙の盗賊の鍔と同じく、先に降りた誰かの銀が、主人公の足もとに並ぶ）。'});
}
muCards2();
MOVES_OF.shroom=['mu_idle','mu_bored','mu_spore','mu_rootg','mu_rooth'];
Object.assign(MCAT_ENTER,{shroom:['mu_enter']});Object.assign(MCAT_DOWN,{shroom:['mu_down']});Object.assign(MCAT_HURT,{shroom:['mu_hurt']});
Object.assign(MCAT_PARRY,{shroom:['mu_pry']});Object.assign(MCAT_BREAK,{shroom:['mu_brk','mu_rec']});
FORMS.push({key:'shroom',ttl:'毒キノコ',en:'THE GRAVE CAP · モブ',stage:[],sox:62,vt:'MUV',old:'shroom',vnote:'覚悟の段は、くらやみに拾われたものが、さらにのまれていく段階。赤い段で根元に子キノコが一本（あとから倒れた者）、黒い段でかさが黒ずみ、中の死んだ光がしみ出されて黒い菌糸が垂れ、子キノコが二本。紫の段では柄に三つ目の目（ほかの敵の三つ目と同じ色）。外は覚悟の色に染まっても、かさの裏のひだと胞子の青緑（中の死んだ光）と、銀の突起は、どの段でも変わらない。',
 variants:[['n','青緑のかさ'],['r','赤いかさ。子キノコ'],['k','黒いかさ。黒い菌糸'],['v','紫のかさ。目が三つ']],
 lore:'見切れないまま盾で受け続けた者がいた。見切りそこねるたびにこぼれた光は、受ける銀がなく、足元で冷えて死んだ。その死んだ光に生えた胞子が、掲げた盾に根を張り、やがてその者ごとキノコになった。だから、かさには盾の跡があり、まん中に銀の突起だけがのまれずに残る。胞子を吹きつけ、ガードするか受けると、胞子が根を張って毒になる。毒は根が育つので毎ターン強くなり、かいふくで洗い流せる。弾けば、銀の剣にためた生きた光が、死んだ光を払う。',
 parts:[['かさの青緑','死んだ光の色。主人公の光（うすい青）が光らなくなって濁った色。かいふくの緑から離すため青灰に寄せた'],['かさの盾の跡','押された溝。光を受ける上の辺だけ一段明るい。主人公の「はじまり」の盾と同じ形'],['まん中の銀の突起','銀はのまれない。どの段でも同じ銀'],['ひだと胞子','どの段でも暗い青緑（中の死んだ光）。胞子が根を張ると毒。弾くと灰になる'],['骨の色の柄と、くらやみの目','倒れた者から伸びる。目は紫の段で三つ'],['前へのびる菌糸と子キノコ','次の苗床をさがす。子キノコはあとから倒れた者']],
 pal:[['#2c5c68','かさ（青緑）','光らない。覚悟1で茶色の敵と分かれる'],['#aab0bc','銀の突起','合図の白より暗い。どの段でも同じ'],['#46666e','胞子','くすんだ青緑。緑と紫は使わない'],['#666866','柄（骨の色）','光らない']]});
