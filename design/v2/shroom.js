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
 const sq=P.muSq,bx=ox+(P.x||0)*k,H=7.6*k*sq,W=2.3*k/Math.sqrt(sq),bend=(P.muBend||0)*k,lift=(P.lift||0)*k;
 const base=[bx,oy-lift],top=[bx+bend,oy-lift-H],tilt=P.muTilt||0;
 const rx=8.6*k*(1+(1-sq)*.12),ry=5.6*k,gs=P.muGill||0;
 /* かさの面の座標 → 画面。原点は柄の先（かさの裏のまん中）。tilt＞0 で後ろ（右）へ反る */
 const W2=(lx,ly)=>{const r=rot([lx,ly-ry*.18],tilt);return[top[0]+r[0],top[1]+r[1]]};
 const J={k,c:[bx,oy-lift-H*.5],hip:base,sc:W2(0,-ry*.5),head:W2(0,-ry*.5),neck:top,front:W2(-rx*.95,ry*.05),tip:W2(-rx*.95,ry*.05),hdF:W2(-rx,0),
  rimF:W2(-rx*.92,ry*.12),gill:W2(-rx*.3,ry*.3),footF:[bx-3*k,oy],footB:[bx+3*k,oy],lean:-tilt,P};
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
MOVES_OF.shroom=['mu_idle','mu_spore'];
FORMS.push({key:'shroom',ttl:'毒キノコ',en:'THE GRAVE CAP · モブ',stage:[],sox:62,vt:'MUV',old:'shroom',vnote:'覚悟の段は、くらやみに拾われたものが、さらにのまれていく段階。赤い段で根元に子キノコが一本（あとから倒れた者）、黒い段でかさが黒ずみ、中の死んだ光がしみ出されて黒い菌糸が垂れ、子キノコが二本。紫の段では柄に三つ目の目（ほかの敵の三つ目と同じ色）。外は覚悟の色に染まっても、かさの裏のひだと胞子の青緑（中の死んだ光）と、銀の突起は、どの段でも変わらない。',
 variants:[['n','青緑のかさ'],['r','赤いかさ。子キノコ'],['k','黒いかさ。黒い菌糸'],['v','紫のかさ。目が三つ']],
 lore:'見切れないまま盾で受け続けた者がいた。見切りそこねるたびにこぼれた光は、受ける銀がなく、足元で冷えて死んだ。その死んだ光に生えた胞子が、掲げた盾に根を張り、やがてその者ごとキノコになった。だから、かさには盾の跡があり、まん中に銀の突起だけがのまれずに残る。胞子を吹きつけ、ガードするか受けると、胞子が根を張って毒になる。毒は根が育つので毎ターン強くなり、かいふくで洗い流せる。弾けば、銀の剣にためた生きた光が、死んだ光を払う。',
 parts:[['かさの青緑','死んだ光の色。主人公の光（うすい青）が光らなくなって濁った色。かいふくの緑から離すため青灰に寄せた'],['かさの盾の跡','押された溝。光を受ける上の辺だけ一段明るい。主人公の「はじまり」の盾と同じ形'],['まん中の銀の突起','銀はのまれない。どの段でも同じ銀'],['ひだと胞子','どの段でも暗い青緑（中の死んだ光）。胞子が根を張ると毒。弾くと灰になる'],['骨の色の柄と、くらやみの目','倒れた者から伸びる。目は紫の段で三つ'],['前へのびる菌糸と子キノコ','次の苗床をさがす。子キノコはあとから倒れた者']],
 pal:[['#2c5c68','かさ（青緑）','光らない。覚悟1で茶色の敵と分かれる'],['#aab0bc','銀の突起','合図の白より暗い。どの段でも同じ'],['#46666e','胞子','くすんだ青緑。緑と紫は使わない'],['#666866','柄（骨の色）','光らない']]});
