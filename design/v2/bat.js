/* ===== 夜のコウモリ（モブ。生きているもの） =====
   設定（どの描きこみにも、この筋の意味がある）：
   - 一本の筋：上の階の住人。目ではなく音で見る（呼び声の返り音で、まわりの形を知る）。
     迷宮の下から何かがのぼってくるので、生きものはみな上へ逃げる。コウモリだけは、くらやみのほうへ集まる。
     くらやみは光も音も吸う（くらやみのまほうで「音も吸われる」）。呼び声が返ってこない所は、音で見る者には「何もない、広い空」に見える。
     だからコウモリは、くらやみを外の夜だとまちがえて、そこへ帰っていく。「夜のコウモリ」の夜は、ほんとうの夜ではない。
     （言葉では言わない。よく見た人だけが気づく手がかり：大きな耳と閉じた目、呼び声のかすかな輪、のまれるのが耳の奥から始まること）
   - ゲームのルールと同じ筋：飛んでいる（剣が届きにくい）／まほうがよく効く（どのまほうも、まず光から来る。くらやみに慣れきった体と、うすい翼の膜は、光に弱い）／
     噛むと吸う（生きものなので、生きたものの温かさがいる。噛むたびに少し吸う）。いまのゲームのルールは一つも変えない。
   見た目の決まり：
   - 翼の骨格（騎士の部品を使わない）。横から見た姿で、左右対称の正面の姿にしない（2023-01-16「攻撃ポーズ」：シンメトリーにしない、シルエットが映えるように）。
   - 毛はくすんだ灰（暗い所の生きもの）。茶色の敵（イノシシ・からくり・牙の盗賊）とも、毒キノコの青緑とも、覚悟4の紫とも分ける。
   - 耳が大きく、目は細く閉じている（音で見るので、目はほとんど使わない）。目は光らない。
   - 翼の膜はうすく、指の骨が透けて見える。指の長さも、膜のふちのへこみも、ばらばら（規則的な形にしない）。
   - 床に小さな影が落ちる（飛んでいることを、影の離れ方で見せる）。
   - 呼び声は、目をこらすと見えるくらいの、暗い色のかすかな輪（合図の4色を使わない。吐く息と同じくらいの見え方）。
   - いちばん大事な原則（構えで来るものが分かる）：
     二度かみつく（白・二撃・間42F）＝少し上へ退いて翼を高く掲げて止め、両耳を主人公へ向けて伏せ（音で、温かい体の位置をとらえた）、口を開いて牙を見せる。
     牙の先が白く光り、28Fで翼をひと打ちして斜めに飛びこんで噛む。同じ構えに戻って、もう一度。合図は攻撃するもの（牙の先）に出す。 */
const BTV={
 n:{lbl:'覚悟1 ふつう',name:'夜のコウモリ',fur:['#1a1a24','#2e2e3a','#444452','#5a5a68'],mem:['#2a2230','#3c3040','#504252'],ear:'#6a4650',hole:0,thread:0,eyes:2},
 r:{lbl:'覚悟2 赤い',name:'赤い夜のコウモリ',fur:['#2a1216','#46202a','#603038','#7a4048'],mem:['#30161e','#44222c','#5a3240'],ear:'#140a10',hole:0,thread:0,eyes:2},
 k:{lbl:'覚悟3 黒い',name:'黒い夜のコウモリ',fur:['#0e0e12','#1c1c22','#2c2c34','#3e3e48'],mem:['#18141c','#262028','#363040'],ear:'#050306',hole:1,thread:1,eyes:2},
 v:{lbl:'覚悟4 紫の',name:'紫の夜のコウモリ',fur:['#16101f','#281e3c','#3c3056','#524470'],mem:['#22162e','#332446','#46345c'],ear:'#050306',hole:1,thread:1,eyes:3}};
const BTFANG=['#8e8676','#b8ae98']/* 牙：くすんだ象牙。合図の白より暗い */,BTEYE='#0a0610',BTEYE3='#7a3a50',BTMOUTH='#1a0a10',BTSHADOW='#15131b',BTCALL=['#3c3848','#2c2838'],BTTHR=['#0c0614','#22142e'];
Object.assign(PDEF,{btA0:-.3,btFlap:1,btAlt:32,btTilt:0,btEar:0,btEarB:0,btJaw:0,btFold:0,btBelly:0,btHd:0});
/* 翼：腕（肩→ひじ→手首）が前のふちになり、手首から四本の指が後ろへ開く。膜は指のあいだで内へへこむ。
   a＝翼の向き（画面の角度。上＝−π/2、うしろ＝0、下＝＋π/2）。far＝向こう側の翼（暗く、少し短い） */
function batWing(B,sh,hip,a,k,V,far,fold,holes){const M=far?V.mem.map(c=>mix(c,'#000000',.4)):V.mem,F=far?V.fur.map(c=>mix(c,'#000000',.4)):V.fur;
 /* 翼の面：u＝翼の伸びる向き、v＝うしろ（尾のほう）へ向く垂直の向き。横から見た姿なので、膜はいつも体のうしろ側へ張る */
 const u=dir(a,1);let v=[-u[1],u[0]];if(v[0]<0||(Math.abs(v[0])<.2&&v[1]<0))v=[u[1],-u[0]];
 const sz=far?.84:1,L=17*k*sz*(1-fold*.62),C=9.6*k*sz*(1-fold*.45),W=(s,c)=>[sh[0]+u[0]*s*L+v[0]*c*C,sh[1]+u[1]*s*L+v[1]*c*C];
 /* 腕（前のふち）→手首。指は手首から四本開き（ほんとうのコウモリと同じ。三本にすると「3」＝門の数字に読めるので避ける）、長さも開きもそろえない（前の指がいちばん長く、うしろの指ほど短い） */
 const el=W(.3,-.12),wr=W(.6,-.04),tips=[W(1.0,.16),W(.9,.5),W(.7,.84),W(.44,1.0)],hp=hip;
 const sc=(p,q,f)=>{const m=[(p[0]+q[0])/2,(p[1]+q[1])/2];return[lerp(m[0],wr[0],f),lerp(m[1],wr[1],f)]};
 const pts=[sh,el,wr,tips[0],sc(tips[0],tips[1],.34),tips[1],sc(tips[1],tips[2],.46),tips[2],sc(tips[2],tips[3],.3),tips[3],sc(tips[3],hp,.22),hp];
 B.poly(pts,M[1],M[2],M[0],1);
 /* 骨：うすい膜に透ける指（膜より一段明るい）。腕は毛の色で太い */
 B.line(sh[0],sh[1],el[0],el[1],F[2],1);B.line(el[0],el[1],wr[0],wr[1],F[2],1);
 for(const tp of tips)B.line(wr[0],wr[1],tp[0],tp[1],M[2],2);
 {const th=W(.66,-.2);B.set(th[0],th[1],F[3],1)}/* 親指のかぎ爪 */
 /* 黒い段から：膜に穴（くらやみに触れた所が、ちぎれて抜けた）。大きさも場所もそろえない */
 if(holes&&!far&&fold<.5){for(const[s0,c0,r]of[[.74,.5,1.4],[.5,.72,1.0],[.86,.3,.7]]){const c=W(s0,c0);
  for(let y=Math.floor(c[1]-r-1);y<=Math.ceil(c[1]+r+1);y++)for(let x=Math.floor(c[0]-r-1);x<=Math.ceil(c[0]+r+1);x++){const dx=x+.5-c[0],dy=y+.5-c[1];if(dx*dx+dy*dy<=r*r*(1+((x*7+y*3)%3)*.3)&&x>=0&&y>=0&&x<B.w&&y<B.h){const i2=y*B.w+x;if(B.t[i2]===1||B.t[i2]===2){B.c[i2]=0;B.t[i2]=0}}}}}
 return{el,wr,tips}}
/* 耳：根元から先へ細る、大きな耳。内側は覚悟の段で暗くなる（のまれるのは耳の奥から） */
function batEar(B,b,a,k,V,far){const F=far?V.fur.map(c=>mix(c,'#000000',.35)):V.fur,L=7.2*k,W=1.7*k,n=dir(a+Math.PI/2,1);
 const tip=add(b,dir(a,L)),f0=add(b,[n[0]*W,n[1]*W]),b0=add(b,[-n[0]*W,-n[1]*W]),m1=add(add(b,dir(a,L*.55)),[n[0]*W*1.15,n[1]*W*1.15]),m2=add(add(b,dir(a,L*.6)),[-n[0]*W*.9,-n[1]*W*.9]);
 B.poly([f0,m1,tip,m2,b0],F[2],F[3],F[1],1);
 if(!far){const i0=add(b,dir(a,L*.18)),i1=add(b,dir(a,L*.78));B.line(i0[0],i0[1],i1[0],i1[1],V.ear,2);const i2=add(b,dir(a,L*.4));B.set(i2[0]+n[0],i2[1]+n[1],V.ear,2)}
 return tip}
function batFig(B,ox,oy,S,P0,T){const P=Object.assign({},PDEF,S.pose||{},P0||{}),k=S.k,V=BTV[P.tint]||BTV.n,Fu=V.fur,t=T||0;
 const bx=ox+(P.x||0)*k,by=oy-P.btAlt,tl=P.btTilt||0,R=v=>{const r=rot([v[0]*k,v[1]*k],tl);return[bx+r[0],by+r[1]]};
 /* 翼の向き：はばたき（btFlap）と、止めて掲げる向き（btA0）。向こうの翼は1Fおくれて、少し低い */
 const ph=Math.sin(t*Math.PI*2/20),a=P.btA!=null?P.btA:P.btA0+P.btFlap*1.45*ph,af=P.btAf!=null?P.btAf:P.btA0+P.btFlap*1.45*Math.sin((t-1.2)*Math.PI*2/20)+.12;
 const c=[bx,by],hd=R([-2.1,-4.6]),sh=R([-.6,-2.4]),shF=R([.7,-3.1]),hip=R([1.8,3.8]);
 /* 床の影：飛んでいる高さで、小さく薄くなる */
 {const w=Math.max(3,Math.round(9-P.btAlt*.12)),sx=Math.round(bx+P.btAlt*.05);for(let i=-w;i<=w;i++)if(Math.abs(i)<w-1||(i+t)%2===0)B.set(sx+i,oy+1,BTSHADOW,5)}
 /* 向こう側の翼と耳 */
 batWing(B,shF,R([2.2,3.2]),af,k,V,true,P.btFold);
 const ha=(P.btHd||0)+tl,earB=-1.25-(P.btEar*.95)+(P.btEarB||0)*.3;
 batEar(B,add(hd,rot([.9*k,-2.2*k],ha)),earB+.18+ha,k*.92,V,true);
 /* 足：小さなかぎ爪。天井につかまる足なので、指は曲げたまま */
 for(const[dx,len]of[[.6,3.2],[1.9,2.8]]){const f0=R([dx,3.6]),f1=add(f0,rot([1.1*k,len*k],tl*.4+.3));B.line(f0[0],f0[1],f1[0],f1[1],Fu[1],1);B.set(f1[0]-1,f1[1],Fu[0],1)}
 /* 胴：くすんだ灰の毛。飲んだぶん、腹が少しふくらむ */
 {const pts=[];for(let i=0;i<16;i++){const q=i/16*Math.PI*2,rx=3.3+(Math.cos(q)<0?P.btBelly*.6:0),ry=4.6;pts.push(R([Math.cos(q)*rx,Math.sin(q)*ry]))}B.poly(pts,Fu[2],Fu[3],Fu[1],1)}
 /* 首の毛：明るい毛先が不ぞろいに（光らない） */
 for(const[x,y]of[[-2.2,-2.6],[-1.2,-3.4],[-2.8,-1.4],[.2,-3.9],[-1.8,-.4]]){const p=R([x,y]);B.set(p[0],p[1],Fu[3],2)}
 /* 頭 */
 B.disc(hd[0],hd[1],2.9*k,Fu[2],Fu[3],Fu[1],1);
 const H=v=>add(hd,rot([v[0]*k,v[1]*k],ha));
 /* 鼻づら：前へ短く。口（あご）は btJaw で開く */
 const jaw=P.btJaw||0,hinge=H([-1.4,1.2]);
 B.poly([H([-2,-1.2]),H([-5.1,-.2]),H([-5.3,.9]),hinge],Fu[2],Fu[3],Fu[1],1);
 const lj=v=>add(hinge,rot([v[0]*k,v[1]*k],ha-jaw*.75));
 if(jaw>.05){B.poly([hinge,H([-5.1,.9]),lj([-3.6,.2])],BTMOUTH,BTMOUTH,BTMOUTH,1)}
 B.poly([hinge,lj([-3.5,-.1]),lj([-3.3,1.3]),lj([-.4,1.4])],Fu[1],Fu[2],Fu[0],1);
 const fang=H([-4.6,1.4+jaw*.8]),fangR=H([-4.6,.9]);
 B.line(fangR[0],fangR[1],fang[0],fang[1],BTFANG[1],2);{const f2=H([-3.7,1+jaw*.6]);B.set(f2[0],f2[1],BTFANG[0],2)}
 {const ns=H([-5.2,-.3]);B.set(ns[0],ns[1],Fu[0],2)}
 /* 目：細く閉じたまま（音で見る）。光らない */
 {const e=H([-1.9,-.9]);B.set(e[0],e[1],BTEYE,2);B.set(e[0]-1,e[1],BTEYE,2);B.set(e[0],e[1]-1,Fu[3],2)}
 if(V.eyes>=3){const e3=H([-.4,-2.4]);B.set(e3[0],e3[1],BTEYE3,2);B.set(e3[0]+1,e3[1],BTEYE3,2)}
 /* 手前の耳 */
 const earF=-1.4-(P.btEar*.9),eb=H([-.3,-2.3]),etip=batEar(B,eb,earF+ha,k,V,false);
 /* 黒い段から：耳の奥から黒い糸がのぼる（音を吸う静けさに聞き入った所から、のまれていく） */
 if(V.thread){for(let i=0;i<5;i++){const sw=Math.sin(t*.07+i*.9)*.8;B.set(etip[0]+sw*i*.4,etip[1]-1-i,i%2?BTTHR[1]:BTTHR[0],2)}}
 /* 手前の翼 */
 const w=batWing(B,sh,hip,a,k,V,false,P.btFold,V.hole);
 const J={k,c,hip,head:hd,neck:sh,fang,mouth:H([-4.8,.6]),tip:fang,hdF:H([-5,0]),ear:etip,wing:w.wr,front:H([-5.3,.3]),footF:[bx-3*k,oy],footB:[bx+3*k,oy],lean:-tl,P};
 return J}
SPEC.bat={name:'夜のコウモリ',k:1.3,hk:1,lk:1,tk:1,pal:PAL.guard,w:{len:0},pose:{},tintable:true,draw:(B,ox,oy,S,P,T)=>batFig(B,ox,oy,S,P,T)};
/* 呼び声：口から前へ、暗い色のかすかな輪が広がって消える（目をこらすと見えるくらい）。d＝出てからのF */
function batCall(B,p,d,dirx){if(d<0||d>=12)return;const r=2+d*1.3,c=d<5?BTCALL[0]:BTCALL[1];for(let i=-3;i<=3;i++){const q=i*.22,x=p[0]+dirx*Math.cos(q)*r,y=p[1]+Math.sin(q)*r;if((i+d)%2===0||Math.abs(i)<2)B.set(x,y,c,5)}}
/* 立ち：はばたいて浮かぶ。耳はかわるがわる動いて、まわりの音をさがす */
const BT_IDLE={btA0:-.3,btFlap:1,btAlt:32,btTilt:0,btEar:0,btJaw:0,x:0},
 BT_HOLD={btA0:-1.62,btFlap:.06,btAlt:40,btTilt:.22,btEar:1,btJaw:.85,btHd:-.15,x:-6},/* 構え：少し上へ退いて翼を高く掲げて止め、耳を伏せて主人公へ向け、口を開いて牙を見せる */
 BT_DIVE={btA0:.45,btFlap:0,btAlt:26,btTilt:-.95,btEar:1,btJaw:.1,btHd:.15,x:-33},/* 噛む：翼をひと打ちして、斜めに飛びこむ */
 BT_BACK={btA0:-.2,btFlap:1,btAlt:36,btTilt:-.05,btEar:.6,btJaw:0,x:-18,btBelly:.5};
const btIdlePP=(P,t)=>{const ph=Math.sin(t*Math.PI*2/20);P.btAlt=(P.btAlt||32)-ph*1.2*(P.btFlap||0);const d=t%48;P.btEarB=d<10?Math.sin(d/10*Math.PI):0;if(t%96>=60&&t%96<70)P.btEar=(P.btEar||0)+Math.sin((t%96-60)/10*Math.PI)*.35};
function btCards(){const f='bat',ox=4,bg='def';
 mv({f,ox,id:'bt_idle',n:'立ち絵',bg,len:96,keys:[K(0,BT_IDLE),K(96,BT_IDLE)],pp:btIdlePP,
  fx:(B,J,t)=>{batCall(B,J.mouth,t%48-2,-1)},
  cap:'くすんだ灰の毛の小さな体に、大きな耳と、うすい翼。翼の膜には指の骨が透け、指の長さも膜のふちのへこみも、そろっていない。目は細く閉じたまま。はばたいて浮かび、床には小さな影が離れて落ちる。耳がかわるがわる動き、ときどき口から、暗い色のかすかな輪（呼び声）が前へ広がって消える。',
  why:'上の階の住人で、目ではなく音で見る（耳が大きく、目は閉じている。呼び声の返り音で、まわりの形を知る）。生きものはみな、下からのぼってくる何かを避けて上へ逃げるが、コウモリだけは、くらやみのほうへ集まる。床の影が離れているのは飛んでいるから（剣が届きにくい）。うすい膜は光に弱い（まほうがよく効く）。'});
 /* 二度かみつく：構えに入りきる（10F。いまのゲームの「待ち10F」のまま）→ 牙の先が白く光る → 28Fで噛む。同じ構えに戻って、もう一度（【連撃の間】夜のコウモリ：二連撃＝42F） */
 const CU=10,H1=CU+28,IV=42,H2=H1+IV,CU2=H2-28,DV=6;
 const HOLD2=Object.assign({},BT_HOLD,{btAlt:38,x:-8});/* 予兆の間は、ゆっくり沈むだけ（静） */
 mv({f,ox,id:'bt_bite',n:'二度かみつく（白・二撃・間42F）',bg,len:130,
  keys:[K(0,BT_IDLE),K(8,BT_HOLD,'out'),K(H1-DV,HOLD2,'io'),K(H1,BT_DIVE,'in'),K(H1+3,BT_DIVE),K(H1+10,BT_BACK,'out'),K(CU2,BT_HOLD,'io'),K(H2-DV,HOLD2,'io'),K(H2,BT_DIVE,'in'),K(H2+3,BT_DIVE),K(H2+14,BT_BACK,'out'),K(H2+36,Object.assign({},BT_IDLE,{btBelly:1}),'io'),K(130,Object.assign({},BT_IDLE,{btBelly:1}))],
  pp:(P,t)=>{const ph=Math.sin(t*Math.PI*2/12);if(P.btFlap>.3)P.btAlt-=ph*1.2*P.btFlap},
  cues:[{t:CU,col:'w',at:J=>J.fang},{t:CU2,col:'w',at:J=>J.fang}],hits:[H1,H2],
  fx:(B,J,t)=>{batCall(B,J.mouth,t-2,-1);batCall(B,J.mouth,t-(H1+11),-1);
   /* 飛びこみの跡：翼のふちから、うしろへ短い線（光らない） */
   for(const h of[H1,H2]){const d=t-(h-DV);if(d>=DV-3&&d<DV+1)for(let i=0;i<6;i++){B.set(J.wing[0]+4+i*1.8,J.wing[1]-2+i*.6,i<2?'#5a5866':'#3e3c4a',4);B.set(J.c[0]+5+i*1.8,J.c[1]-1+i*.5,'#3e3c4a',4)}}},
  cap:'少し上へ退いて、翼を高く掲げたまま止まり、両耳を伏せて主人公へ向け、口を開いて牙を見せる（この構えが「二度かみつく」）。牙の先が白く光り、いつもの間で、翼をひと打ちして斜めに飛びこみ、噛む。はばたいて同じ構えに戻り、もう一度、牙の先が光って噛む。二撃で、間は42F。噛むたびに少し吸う（吸血）。噛み終えると、腹が少しふくらむ。',
  why:'耳を伏せて向けるのは、音で、温かい体の位置をとらえたしるし（目は閉じたまま）。光るのは、攻撃する牙の先。予兆の間は翼を掲げたまま、ゆっくり沈むだけで、最後の一打ちで飛びこむ（静と動）。二撃目も、同じ構えに戻ってから光るので、一撃目と同じように読める。'})}
btCards();
MOVES_OF.bat=['bt_idle','bt_bite'];
FORMS.push({key:'bat',ttl:'夜のコウモリ',en:'THE NIGHT THAT ISN\'T · モブ',stage:[],sox:62,vt:'BTV',old:'bat',vnote:'覚悟の段は、生きたまま浸食されていく段階。のまれるのは耳の奥から始まる（くらやみの静けさに、いちばん長く聞き入ってきた所）。赤い段で毛が赤ぐろくなり、耳の内側が黒くなる。黒い段で耳の先から黒い糸がのぼり、翼の膜に穴があく（くらやみに触れた所がちぎれて抜けた）。紫の段で、額に三つ目の目が開く（光らない。ほかの敵の三つ目と同じ色）。',
 variants:[['n','くすんだ灰'],['r','赤ぐろい毛。耳の奥が黒い'],['k','黒い毛。耳から黒い糸、膜に穴'],['v','紫の毛。額に目']],
 lore:'上の階の住人。目ではなく音で見る。迷宮の下から何かがのぼってくるので、生きものはみな上へ逃げるが、コウモリだけは、くらやみのほうへ集まる。飛んでいるので剣が届きにくく、くらやみに慣れきった体とうすい翼は光に弱いので、まほうがよく効く。生きものなので温かい血がいり、噛むたびに少し吸う。',
 parts:[['大きな耳','音で見る。構えで伏せて主人公へ向ける。のまれるのは耳の奥から'],['細く閉じた目','目はほとんど使わない。光らない。紫の段で額に三つ目'],['牙','攻撃するもの。合図は牙の先。くすんだ象牙で、合図の白より暗い'],['うすい翼の膜','指の骨が透ける。指の長さも、ふちのへこみも、ばらばら。黒い段から穴'],['床の小さな影','飛んでいる高さを見せる（剣が届きにくい）'],['呼び声のかすかな輪','暗い色で、目をこらすと見えるくらい。光らない']],
 pal:[['#444452','毛（くすんだ灰）','光らない。茶・青緑・紫の敵と分ける'],['#3c3040','翼の膜','毛より暗く、指の骨が一段明るい'],['#b8ae98','牙','合図の白より暗い象牙'],['#3c3848','呼び声','暗い色。合図の4色を使わない']]});
