/* ===== 夜のコウモリ（モブ。生きているもの） =====
   設定（どの描きこみにも、この筋の意味がある）：
   - 一本の筋：上の階の住人。外へ開いた口のある階で、ほんとうの夜空の下を飛んできた種。目ではなく音で見る（呼び声の返り音で、まわりの形を知る）。
     迷宮の下から何かがのぼってくるので、生きものはみな上へ逃げる。コウモリだけは、くらやみのほうへ集まる。
     くらやみは光も音も吸う（くらやみのまほうで「音も吸われる」）。呼び声が返ってこない所は、音で見る者には「何もない、広い空」に見える。
     だからコウモリは、くらやみを外の夜だとまちがえて、その中を飛びまわる。「夜のコウモリ」の夜は、ほんとうの夜ではない。
   - 翼の内側の膜に、淡い点の模様がある。下から見上げる天敵に、星空にまぎれて見えるための模様（ほんとうの夜空の下で生きてきたしるし）。
     星のないくらやみでは、何も隠さない。羽ばたくたび、かまえで翼をいっぱいに張るとき、この模様が見える。
   - 覚悟の段は、星の模様から浸食される：赤い段で星が減り、黒い段で星のあった所が穴になり（くらやみが星を食った）、足から黒い糸がうしろへ尾を引く。
     紫の段で穴が広がり、糸が太く4本になって、額に三つ目の目が開く（飛んでいるつもりが、くらやみに引かれている）。
   - 言葉では言わない。よく見た人だけが気づく手がかり：星の模様、星から食われていくこと、首をかしげて耳をすますくせ、返ってこない呼び声のかすかな輪。
   - ゲームのルールと同じ筋：飛んでいる（剣が届きにくい。床の影は小さく遠い）／まほうがよく効く（どのまほうも、まず光から来る。くらやみに慣れきった体と、うすい翼の膜は光に弱い）／
     噛むと吸う（生きものなので、温かい血がいる。噛むたびに少し吸い、腹が少しふくらむ）。いまのゲームのルールは一つも変えない。
   見た目の決まり：
   - シルエットで立てる（2024-08-16「キャラを立てるデザイン」：真っ黒にしても見分けがつく形）。ステージでは宙に浮いているので、立ち絵は飛ぶ姿のまま。
     頭を大きく、耳は頭より長く、二本まっすぐ立てる（デフォルメ。ウサギのような耳のシルエットで、ほかの敵と分ける）。
   - ポーズのくせ（同じ回）：耳がかわるがわる動いて音をさがし、ときどき首をかしげて耳をすます。目は細く閉じたまま、光らない。音で見るので、耳と鼻葉に描きこみを集める。
   - 横から見た姿で、左右対称の正面の姿にしない（2023-01-16「攻撃ポーズ」）。翼の指は四本（「3」は門の数字なので三本にしない）。長さも膜のへこみも、そろえない。
   - 毛はくすんだ灰（暗い所の生きもの）。星の点は膜より明るい灰で、光らない（合図の4色を使わない）。
   - いちばん大事な原則（構えで来るものが分かる）：
     二度かみつく（白・二撃・間42F）＝羽ばたきを止め、向こうの翼をたたんで、手前の翼だけを斜め上へいっぱいに張って止める（2022-12-14「かまえは瞬時に極端に」）。
     星の模様がいちばん大きく見える。耳を少し主人公へ向け、頭を下げて口を開き、牙を見せる。牙の先が白く光り、翼を張ったままゆっくり沈み、28Fで翼をひと打ちして斜めに飛びこんで噛む。
     はばたいて同じかまえに戻り、もう一度。合図は攻撃するもの（牙の先）に出す。 */
const BTV={
 n:{lbl:'覚悟1 ふつう',name:'夜のコウモリ',fur:['#1a1a24','#2e2e3a','#444452','#5a5a68'],mem:['#2a2230','#3c3040','#504252'],star:'#8e889c',stars:6,hole:0,thread:0,eyes:2},
 r:{lbl:'覚悟2 赤い',name:'赤い夜のコウモリ',fur:['#2a1216','#46202a','#603038','#7a4048'],mem:['#30161e','#44222c','#5a3240'],star:'#7e5c66',stars:4,hole:0,thread:0,eyes:2},
 k:{lbl:'覚悟3 黒い',name:'黒い夜のコウモリ',fur:['#0e0e12','#1c1c22','#2c2c34','#3e3e48'],mem:['#18141c','#262028','#363040'],star:null,stars:6,hole:1,thread:1,eyes:2},
 v:{lbl:'覚悟4 紫の',name:'紫の夜のコウモリ',fur:['#16101f','#281e3c','#3c3056','#524470'],mem:['#22162e','#332446','#46345c'],star:null,stars:6,hole:1.6,thread:2,eyes:3}};
const BTFANG=['#8e8676','#b8ae98']/* 牙：くすんだ象牙。合図の白より暗い */,BTEYE='#0a0610',BTEYE3='#7a3a50',BTMOUTH='#1a0a10',BTSHADOW='#15131b',BTCALL=['#3c3848','#2c2838'],BTTHR=['#0c0614','#22142e'];
/* 星の模様：翼の面の上の場所（s＝翼の伸びる向き、c＝うしろへの向き）と大きさ。手で置いた、ばらばらの並び（格子にしない）。前の4つが赤い段でも残る */
const BTSTARS=[[.66,.36,1],[.82,.3,.7],[.5,.66,1.2],[.74,.62,.8],[.36,.5,.7],[.58,.86,.9]];
Object.assign(PDEF,{btA0:-.3,btFlap:1,btAlt:32,btTilt:0,btEar:0,btEarB:0,btJaw:0,btFold:0,btBelly:0,btHd:0,btFs:0,btFoldF:-1});
/* 翼：腕（肩→ひじ→手首）が前のふちになり、手首から四本の指が後ろへ開く。膜は指のあいだで内へへこむ。
   a＝翼の向き（画面の角度）。far＝向こう側の翼（暗く、少し短い）。fold＝たたみ（1で体の横にたたむ） */
function batWing(B,sh,hip,a,k,V,far,fold,stars){const M=far?V.mem.map(c=>mix(c,'#000000',.28)):V.mem,F=far?V.fur.map(c=>mix(c,'#000000',.28)):V.fur;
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
 /* 星の模様（手前の翼だけ。開いているときに見える）。黒い段からは、星のあった所が穴になる（くらやみが星を食った） */
 if(stars&&!far&&fold<.55){const n=V.stars;for(let i=0;i<n&&i<BTSTARS.length;i++){const[s0,c0,r0]=BTSTARS[i],c=W(s0,c0);
  if(V.hole){const r=r0*(V.hole>1?1.55:1.1);for(let y=Math.floor(c[1]-r-1);y<=Math.ceil(c[1]+r+1);y++)for(let x=Math.floor(c[0]-r-1);x<=Math.ceil(c[0]+r+1);x++){const dx=x+.5-c[0],dy=y+.5-c[1];if(dx*dx+dy*dy<=r*r*(1+((x*7+y*3)%3)*.3)&&x>=0&&y>=0&&x<B.w&&y<B.h){const i2=y*B.w+x;if(B.t[i2]===1||B.t[i2]===2){B.c[i2]=0;B.t[i2]=0}}}}
  else if(V.star){B.set(c[0],c[1],V.star,2);if(r0>=.9)B.set(c[0]+1,c[1],mix(V.star,M[1],.35),2);if(r0>=1.1)B.set(c[0],c[1]+1,mix(V.star,M[1],.5),2)}}}
 return{el,wr,tips}}
/* 耳：根元から先へ細る、大きな耳（頭より大きい。音で見る）。内側は暗いばら色 */
function batEar(B,b,a,k,V,far){const F=far?V.fur.map(c=>mix(c,'#000000',.35)):V.fur,L=10*k,W=1.45*k,n=dir(a+Math.PI/2,1);
 const tip=add(b,dir(a,L)),f0=add(b,[n[0]*W,n[1]*W]),b0=add(b,[-n[0]*W,-n[1]*W]),m1=add(add(b,dir(a,L*.5)),[n[0]*W*1.2,n[1]*W*1.2]),m2=add(add(b,dir(a,L*.62)),[-n[0]*W*.85,-n[1]*W*.85]);
 B.poly([f0,m1,tip,m2,b0],F[2],F[3],F[1],1);
 if(!far){const i0=add(b,dir(a,L*.16)),i1=add(b,dir(a,L*.8));B.line(i0[0],i0[1],i1[0],i1[1],'#7a5260',2);const i2=add(b,dir(a,L*.42));B.set(i2[0]+n[0],i2[1]+n[1],'#6a4650',2);
  /* 耳の縁の小さなきざみ（左右でそろえない） */const nk=add(add(b,dir(a,L*.7)),[n[0]*W*.9,n[1]*W*.9]);B.set(nk[0],nk[1],F[1],1)}
 return tip}
/* 黒い段から：足首に、くらやみの黒い糸がからみつき、うしろへたなびく（ふり払えない）。紫の段で太く、本数が増える */
function batTrail(B,feet,t,V,fy){const n=V.thread>1?2:1,L=V.thread>1?11:7;feet.forEach((f,fi)=>{for(let j=0;j<n;j++){for(let i=0;i<=L;i++){const u=i/L,w=Math.sin(u*Math.PI*1.4+t*.18+fi*1.7+j*2.1)*(1+u*1.4);B.set(f[0]+i*.9+j*1.2,Math.min(fy==null?999:fy,f[1]+i*.55+w),i%2?BTTHR[1]:BTTHR[0],2)}/* 床に落ちているときは、糸は床の上をはう */}})}
function batFig(B,ox,oy,S,P0,T){const P=Object.assign({},PDEF,S.pose||{},P0||{}),k=S.k,V=BTV[P.tint]||BTV.n,Fu=V.fur,t=T||0;
 const bx=ox+(P.x||0)*k,by=oy-P.btAlt,tl=P.btTilt||0;
 const R=v=>{const r=rot([v[0]*k,v[1]*k],tl);return[bx+r[0],by+r[1]]};
 const A=ang=>ang+tl;
 /* 翼の向き：はばたき（btFlap）と、止めて掲げる向き（btA0）。向こうの翼は1Fおくれて、少し低い。btFs＝向こうの翼だけ前へ開く量 */
 const ph=Math.sin(t*Math.PI*2/20),aL=P.btA0+P.btFlap*1.45*ph,afL=P.btA0+P.btFlap*1.45*Math.sin((t-1.2)*Math.PI*2/20)+.12+P.btFs;
 const a=A(aL),af=A(afL),c=[bx,by],hd=R([-2.1,-4.9]),sh=R([-.6,-2.4]),shF=R([.7,-3.1]),hip=R([1.8,3.8]);
 /* 床の影：高いほど小さい */
 {const w=Math.max(2,Math.round(9-P.btAlt*.12)),sx=Math.round(bx+P.btAlt*.05);for(let i=-w;i<=w;i++)if(Math.abs(i)<w-1||(i+t)%2===0)B.set(sx+i,oy+1,BTSHADOW,5)}
 /* 向こう側の翼と耳 */
 const fF=P.btFoldF>=0?P.btFoldF:P.btFold;
 batWing(B,shF,R([2.2,3.2]),af,k,V,true,fF,false);
 const ha=A(P.btHd||0),earL=-1.72-(P.btEar*.9)+(P.btEarB||0)*.3;
 const H=v=>add(hd,rot([v[0]*k,v[1]*k],ha));
 batEar(B,H([1.7,-1.7]),A(earL+.7+(P.btHd||0)),k*.92,V,true);
 /* 足：小さなかぎ爪。指は曲げたまま、体の下にそろえる */
 const feet=[];for(const[dx,len]of[[.6,3.2],[1.9,2.8]]){const f0=R([dx,3.6]),f1=R([dx+1.1,3.6+len]);B.line(f0[0],f0[1],f1[0],f1[1],Fu[1],1);B.set(f1[0]-1,f1[1],Fu[0],1);feet.push(f1)}
 /* 胴：くすんだ灰の毛。飲んだぶん、腹が少しふくらむ */
 {const pts=[];for(let i=0;i<16;i++){const q=i/16*Math.PI*2,rx=3.2+(Math.cos(q)<0?P.btBelly*.6:0),ry=4.4;pts.push(R([Math.cos(q)*rx,Math.sin(q)*ry]))}B.poly(pts,Fu[2],Fu[3],Fu[1],1)}
 for(const[x,y]of[[-2.2,-2.6],[-1.2,-3.4],[-2.8,-1.4],[.2,-3.9],[-1.8,-.4]]){const p=R([x,y]);B.set(p[0],p[1],Fu[3],2)}
 /* 手前の翼（頭より先に描く。翼を張っても顔はのぞく） */
 const w=batWing(B,sh,hip,a,k,V,false,P.btFold,true);
 /* 頭：大きく（デフォルメ） */
 B.disc(hd[0],hd[1],3.4*k,Fu[2],Fu[3],Fu[1],1);
 /* 鼻づら：前へ短く。口（あご）は btJaw で開く */
 const jaw=P.btJaw||0,hinge=H([-1.6,1.5]),lj=v=>add(hinge,rot([v[0]*k,v[1]*k],ha-jaw*.75));
 B.poly([H([-2.4,-1.2]),H([-5.6,-.2]),H([-5.8,1]),hinge],Fu[2],Fu[3],Fu[1],1);
 if(jaw>.05){B.poly([hinge,H([-5.6,1]),lj([-3.7,.2])],BTMOUTH,BTMOUTH,BTMOUTH,1)}
 B.poly([hinge,lj([-3.6,-.1]),lj([-3.4,1.3]),lj([-.4,1.4])],Fu[1],Fu[2],Fu[0],1);
 const fang=H([-5,1.5+jaw*.8]),fangR=H([-5,1]);
 B.line(fangR[0],fangR[1],fang[0],fang[1],BTFANG[1],2);{const f2=H([-4,1.1+jaw*.6]);B.set(f2[0],f2[1],BTFANG[0],2)}
 /* 鼻葉：鼻の上に立つ、葉のような突起（音を前へ送る）。描きこみは耳と鼻葉に集める */
 {const nb=H([-5.2,-.6]),nt=H([-5.4,-2.6]);B.line(nb[0],nb[1],nt[0],nt[1],Fu[3],1);const s1=H([-4.6,-1.4]),s2=H([-5.9,-1.8]);B.set(s1[0],s1[1],Fu[2],1);B.set(s2[0],s2[1],Fu[2],1);const ns=H([-5.7,.1]);B.set(ns[0],ns[1],Fu[0],2)}
 /* 目：細く閉じたまま（音で見る）。光らない */
 {const e=H([-2.2,-.9]);B.set(e[0],e[1],BTEYE,2);B.set(e[0]-1,e[1],BTEYE,2);const e2=H([-2.2,-1.9]);B.set(e2[0],e2[1],Fu[3],2)}
 if(V.eyes>=3){const e3=H([-.7,-2.6]);B.set(e3[0],e3[1],BTEYE3,2);const e4=H([.3,-2.6]);B.set(e4[0],e4[1],BTEYE3,2)}
 /* 手前の耳 */
 const etip=batEar(B,H([-.4,-2.6]),A(earL+(P.btHd||0)),k,V,false);
 if(V.thread)batTrail(B,feet,t,V,oy);
 const J={k,c,hip,head:hd,neck:sh,fang,mouth:H([-5.2,.8]),tip:fang,hdF:H([-5.6,0]),ear:etip,wing:w.wr,front:H([-5.8,.3]),footF:[bx-3*k,oy],footB:[bx+3*k,oy],lean:-tl,P};
 return J}
SPEC.bat={name:'夜のコウモリ',k:1.5,hk:1,lk:1,tk:1,pal:PAL.guard,w:{len:0},pose:{},tintable:true,draw:(B,ox,oy,S,P,T)=>batFig(B,ox,oy,S,P,T)};
SPEC['bat@w']=flashSpec('bat');/* やられの白い閃き */
/* 呼び声：口から前へ、暗い色のかすかな輪が広がって消える（目をこらすと見えるくらい）。d＝出てからのF */
function batCall(B,p,d,dirx){if(d<0||d>=12)return;const r=2+d*1.3,c=d<5?BTCALL[0]:BTCALL[1];for(let i=-3;i<=3;i++){const q=i*.22,x=p[0]+dirx*Math.cos(q)*r,y=p[1]+Math.sin(q)*r;if((i+d)%2===0||Math.abs(i)<2)B.set(x,y,c,5)}}
/* 飛ぶ：大きな耳を立て、頭を大きく前に出して、ゆっくり羽ばたく。手前の翼が上がるたびに、膜の星の模様が見える */
const BT_FLY={btA0:-.3,btFlap:1,btAlt:34,btTilt:0,btEar:0,btJaw:0,btHd:0,btFold:0,btFs:0,x:0},
 /* かまえ：少し上へ退いて、羽ばたきを止める。向こうの翼はたたみ、手前の翼だけを斜め上へいっぱいに張って止める。膜の星の模様がいちばん大きく見える。耳を少し主人公へ向け、頭を下げて口を開く */
 BT_SPREAD={btA0:-.95,btFlap:0,btAlt:42,btTilt:.1,btEar:.3,btJaw:.9,btHd:-.25,btFold:0,btFoldF:1,btFs:0,x:-5},
 BT_SPREAD2=Object.assign({},BT_SPREAD,{btAlt:39,btTilt:.26}),/* 予兆の間は、翼を掲げたまま、ゆっくり沈むだけ（静） */
 BT_DIVE={btA0:.45,btFlap:0,btAlt:26,btTilt:-.95,btEar:1,btJaw:.1,btHd:.15,btFold:0,btFs:0,x:-24},/* 噛む：翼をひと打ちして、斜めに飛びこむ */
 BT_BACK={btA0:-.2,btFlap:1,btAlt:36,btTilt:-.05,btEar:.6,btJaw:0,btHd:0,btFold:0,btFs:0,x:-16,btBelly:.5};
const btIdlePP=(P,t)=>{/* ゆっくり上下にゆれる。耳はかわるがわる動いて、まわりの音をさがす。ときどき首をかしげて、耳をすます（くせ） */
 P.btAlt+=Math.sin(t*Math.PI*2/48)*1.5;const d=t%48;P.btEarB=d<10?Math.sin(d/10*Math.PI):0;
 const m=t%96;if(m>=60&&m<84){const u=Math.sin((m-60)/24*Math.PI);P.btHd=(P.btHd||0)+u*.32;P.btEar=(P.btEar||0)+u*.35}};
function btCards(){const f='bat',ox=4,bg='def';
 mv({f,ox,id:'bt_idle',n:'立ち絵',bg,len:96,keys:[K(0,BT_FLY),K(96,BT_FLY)],pp:btIdlePP,
  fx:(B,J,t)=>{batCall(B,J.mouth,t%48-2,-1)},
  cap:'大きな頭を前に出し、頭より長い耳を二本立てて、宙をゆっくり羽ばたく。鼻の上に葉のような突起（鼻葉）が立ち、目は細く閉じたまま。手前の翼が上がるたびに、膜の内側の淡い点の模様（星）が見える。耳はかわるがわる動き、ときどき首をかしげて耳をすます。口から、暗い色のかすかな輪（呼び声）が前へ広がって消える。床の影は小さく、遠い。',
  why:'上の階の住人で、ほんとうの夜空の下を飛んできた種。目ではなく音で見る。生きものはみな下からのぼってくる何かを避けて上へ逃げるが、コウモリだけは、くらやみのほうへ集まる。くらやみは音も吸うので、呼び声が返ってこない所を、外の広い夜空だとまちがえている。翼の星の模様は、ほんとうの夜空の下で、下から見上げる天敵にまぎれるためのもの。高い所を飛ぶので剣が届きにくい。'});
 /* 二度かみつく：翼を掲げきる（10F。いまのゲームの「待ち10F」のまま）→ 牙の先が白く光る → 28Fで噛む。はばたいて同じかまえに戻り、もう一度（【連撃の間】夜のコウモリ：二連撃＝42F） */
 const CU=10,H1=CU+28,IV=42,H2=H1+IV,CU2=H2-28,DV=6;
 mv({f,ox,id:'bt_bite',n:'二度かみつく（白・二撃・間42F）',bg,len:130,
  keys:[K(0,BT_FLY),K(6,BT_SPREAD,'out'),K(H1-DV,BT_SPREAD2,'io'),K(H1,BT_DIVE,'out'),K(H1+3,BT_DIVE),K(H1+10,BT_BACK,'out'),K(CU2,BT_SPREAD,'out'),K(H2-DV,BT_SPREAD2,'io'),K(H2,BT_DIVE,'out'),K(H2+3,BT_DIVE),K(H2+14,BT_BACK,'out'),K(H2+32,Object.assign({},BT_FLY,{btBelly:1}),'io'),K(130,Object.assign({},BT_FLY,{btBelly:1}))],
  pp:(P,t)=>{const ph=Math.sin(t*Math.PI*2/12);if(P.btFlap>.3)P.btAlt-=ph*1.2*P.btFlap},
  cues:[{t:CU,col:'w',at:J=>J.fang},{t:CU2,col:'w',at:J=>J.fang}],hits:[H1,H2],
  fx:(B,J,t)=>{batCall(B,J.mouth,t-2,-1);batCall(B,J.mouth,t-(CU2-1),-1);
   /* 飛びこみの跡：翼のふちから、うしろへ短い線（光らない） */
   for(const h of[H1,H2]){const d=t-(h-3);if(d>=0&&d<4)for(let i=0;i<6;i++){B.set(J.wing[0]+4+i*1.8,J.wing[1]-2+i*.6,i<2?'#5a5866':'#3e3c4a',4);B.set(J.c[0]+5+i*1.8,J.c[1]-1+i*.5,'#3e3c4a',4)}}},
  cap:'少し上へ退いて羽ばたきを止め、向こうの翼をたたんで、手前の翼だけを斜め上へいっぱいに張って止める。膜の内側の星の模様がいちばん大きく見える。耳を少し主人公へ向け、頭を下げて口を開き、牙を見せる（このかまえが「二度かみつく」）。牙の先が白く光り、翼を掲げたままゆっくり沈み、いつもの間で、翼をひと打ちして斜めに飛びこみ、噛む。はばたいて同じかまえに戻り、もう一度、牙の先が光って噛む。二撃で、間は42F。噛むたびに少し吸い（吸血）、腹が少しふくらむ。',
  why:'手前の翼をいっぱいに張るのは、ふだんの羽ばたきからシルエットがいちばん大きく変わる形で、すぐ読める（かまえは瞬時に極端に）。耳を向けるのは、音で温かい体の位置をとらえたしるし（目は閉じたまま）。光るのは攻撃する牙の先。予兆の間は翼を掲げたまま、ゆっくり沈むだけで、最後に翼をひと打ちして飛びこむ（静と動）。二撃目も、同じかまえに戻ってから光るので、一撃目と同じように読める。星の模様を見せつけるのは、ほんとうの夜空の下では天敵にまぎれる模様でも、星のないくらやみでは何も隠さないから。'})}
btCards();
/* ===== 確定のモーション（T075） ===== */
/* 床に落ちた姿：頭から床に落ち、手首と顔で床にはいつくばる。向こうの翼はたたみ、手前の翼だけがうしろへ半ば開いて持ち上がる（星の模様が見える）。耳はうしろへ寝る。翼の先は床より上 */
const BT_FLOOR={btA0:-.4,btFlap:0,btAlt:6,btTilt:-.9,btEar:-1.4,btEarB:0,btJaw:.3,btHd:.5,btFold:.3,btFoldF:1,btFs:0,x:-10};
/* 呼び声を上へ：輪が上へ広がる。くらやみに吸われて、半分も行かずに消える（返ってこない） */
function batCallUp(B,p,d){if(d<0||d>=6)return;const r=2+d*1.3,c=d<3?BTCALL[0]:BTCALL[1];for(let i=-3;i<=3;i++){const q=i*.24,x=p[0]+Math.sin(q)*r-d*.4,y=p[1]-Math.cos(q)*r;if((i+d)%2===0||Math.abs(i)<2)B.set(x,y,c,5)}}
/* 返ってきた呼び声：主人公の体（くらやみの中で音を返すただ一つのもの）から、さらに暗く小さな輪がコウモリのほうへ */
function batEcho(B,d){if(d<0||d>=8)return;const cx=HXX+7,cy=FL-15,r=2+d*.9;for(let i=-2;i<=2;i++){const q=i*.3;if((i+d)%2===0||i===0)B.set(cx+Math.cos(q)*r,cy+Math.sin(q)*r,BTCALL[1],5)}}
/* 抜けた毛：灰色の毛が数本、ゆっくり舞って落ちる（光らない） */
function batFur(B,p,d,n,sd,col){if(d<0||d>=24)return;for(let i=0;i<n;i++){const h=hsh(i,sd),x=p[0]+2+(h-.3)*d*.9+Math.sin(d*.3+i*2)*1.2,y=p[1]-2+d*(.25+h*.25)-Math.max(0,4-d)*.6;if(y<FL-1)B.set(x,y,col[(i%2)+1],5)}}
function btCards2(){const f='bat',ox=4,bg='def',FLY=BT_FLY;
 /* 出現：右上の外から、翼を張ったまま急降下で飛びこみ、少し行き過ぎて羽ばたいて浮く。呼び声を一つ。
    返り音は主人公からだけ返ってくる（まわりのくらやみは音を吸う）。耳がぴんと主人公へ向き、首をかしげる */
 const EC=40,EE=EC+14,ES=EE+6;
 mv({f,ox,id:'bt_enter',n:'出現：くらやみから飛びこみ、音で主人公を見つける',bg,len:120,
  keys:[K(0,{btA0:.25,btFlap:0,btAlt:72,btTilt:-.55,btEar:-.6,btHd:.1,btFold:.15,btFoldF:.4,x:40}),K(14,{btA0:.1,btFlap:0,btAlt:22,btTilt:-.5,btEar:-.4,btHd:.1,btFold:0,btFoldF:0,x:-6},'in'),
   K(22,Object.assign({},FLY,{btAlt:40,btTilt:.18,x:-3}),'out'),K(32,FLY,'io'),K(ES,FLY),K(ES+3,Object.assign({},FLY,{btEar:1.1,btHd:.3}),'out'),K(ES+26,Object.assign({},FLY,{btEar:1,btHd:.28})),K(ES+40,FLY,'io'),K(120,FLY)],
  pp:(P,t)=>{if(t>=32)P.btAlt+=Math.sin((t-32)*Math.PI*2/48)*1.5;if(t>=ES+40)btIdlePP(P,t-ES-40)},
  fx:(B,J,t)=>{batCall(B,J.mouth,t-EC,-1);batEcho(B,t-EE);
   /* 飛びこみの跡（bt_bite と同じ。光らない） */const d=t-10;if(d>=0&&d<5)for(let i=0;i<6;i++)B.set(J.wing[0]+4+i*1.8,J.wing[1]-3-i*.9,i<2?'#5a5866':'#3e3c4a',4)},
  cap:'右上の外から、翼を張ったまま急降下で飛びこんでくる。少し行き過ぎてから羽ばたいて浮き上がり、いつもの高さに収まる。口から呼び声の輪を一つ前へ出すと、少しおくれて、主人公の体から、さらに暗く小さな輪が返ってくる。返り音を聞いた耳がぴんと主人公へ向き、首をかしげて耳をすます。光らない。',
  why:'音で見るので、見つけるのは呼び声の返り音。くらやみは音を吸うので、まわりからは何も返らず、主人公の体からだけ返ってくる。だから、くらやみの中で、主人公だけが「そこにある形」として見つかる（よく見た人だけが気づく）。'});
 /* ひまなとき：羽ばたいたまま高く上がり、頭を上へ向けて、上へ呼び声を出す。輪は半分も行かずに消える（くらやみに吸われる）。
    何も返らない＝広い夜空だと思い、満足そうに、ゆっくり降りてくる */
 const BU=24,BC=[30,52],BD=96;/* 呼び声は二つ（「3」は門の数字） */
 const HI=Object.assign({},FLY,{btAlt:48,btHd:.55,btEar:-.35,btTilt:.04});/* btHd は正で鼻先が上 */
 mv({f,ox,id:'bt_bored',n:'ひまなとき：上へ呼び声を出す（返ってこない）',bg,len:140,
  keys:[K(0,FLY),K(BU,HI,'io'),K(BC[1]+16,HI),K(BC[1]+24,Object.assign({},HI,{btEar:.2,btHd:.35})),K(BD,Object.assign({},FLY,{btAlt:40,btHd:.15}),'io'),K(124,FLY,'io'),K(140,FLY)],
  pp:(P,t)=>{P.btAlt+=Math.sin(t*Math.PI*2/48)*1.2;const d=t%48;P.btEarB=d<10?Math.sin(d/10*Math.PI)*.6:0},
  fx:(B,J,t)=>{for(const c of BC)batCallUp(B,[J.mouth[0]+1,J.mouth[1]-2],t-c)},
  cap:'羽ばたいたまま、いつもより高く上がり、頭を上へ向ける。上へ呼び声の輪を二つ出すが、どの輪も半分も広がらずに消える。耳を少し立てて待ち、何も返らないので、ゆっくり元の高さへ降りてくる。光らない。',
  why:'呼び声が返ってこない所は、音で見る者には何もない広い空に見える。上へ呼ぶのは、ほんとうの夜空の下でしていたこと。かまえ（羽ばたきを止め、翼をいっぱいに張り、頭を下げて口を開く）とは、羽ばたき続けること・頭が上を向くことが逆なので、取り違えない。'});
 /* パリィされ：銀の剣の大きな音で、音で見る耳がつぶれる。小＝頭がはね上がり、耳がうしろへ伏せて、すぐ戻る。大＝頭ごとはね返され、耳を伏せたまま、きりもみでうしろへ転がって落ちる */
 const kitP=(kind,th,P)=>kind==='s'?{btTilt:(P.btTilt||0)+.75,btHd:.3,btEar:-1.2,btJaw:.15,btA0:-1.3,btFlap:0,btFold:0,btFoldF:.6,btAlt:(P.btAlt||0)+4,x:(P.x||0)+5}
  :{btTilt:1.05,btHd:.3,btEar:-1.6,btJaw:.45,btA0:-1.9,btFlap:.55,btFold:.1,btFoldF:0,btAlt:(P.btAlt||0)-7,x:(P.x||0)+12};/* 大：翼をばたつかせ、はね返されて少し落ちる */
 const pry=(B,J,t,Hc,stop)=>{/* 弾かれた瞬間、耳のふちから抜けた毛が舞う（大は多く） */Hc.forEach((H,i)=>batFur(B,J.ear,t-H-stop+4,i?5:2,i+3,(BTV[J.P.tint]||BTV.n).fur))};
 parriedCard({id:'bt_pry',src:'bt_bite',n:'パリィされ：耳がつぶれ、はね返される（小・大）',kit:kitP,rx:[{kind:'s'},{kind:'b'}],minX:-16,fx:pry,
  cap:'一度目の噛みつきを弾くと、頭がはね上がり、大きな耳がうしろへ伏せて、すぐ同じかまえに戻る（小）。二度目を弾くと、頭ごと大きくはね返され、耳を伏せたまま翼をばたつかせて、うしろへ転がるように落ち、羽ばたき直して浮く（大）。耳のふちから灰色の毛が少し舞う。',
  why:'音で見る者にとって、銀の剣が牙を弾く大きな音は、目の前で光がはじけるのと同じ。だから、攻撃した牙（頭）がはね上がり、耳がつぶれる。二撃の技なので、パリィされは小→大。'});
 /* ブレイク：音で見えなくなり、羽ばたきを止めて床に落ちる。手首と顔で床にはいつくばり、手前の翼だけが力なく持ち上がって、ぴくりと動く（星の模様が見える） */
 const BRK=t=>Object.assign({},BT_FLOOR,{btA0:BT_FLOOR.btA0+Math.sin(t*.11)*.06+(t%70<6?-.18*Math.sin((t%70)/6*Math.PI):0),btJaw:.25+Math.sin(t*.07)*.05});
 parriedCard({id:'bt_brk',src:'bt_bite',n:'ブレイク：床に落ちて、はいつくばる',len:220,kit:kitP,rx:[{kind:'s'},{kind:'b'}],minX:-16,fx:pry,brk:{at:4,P:BRK,star:J=>add(J.head,[3,-10])},
  cap:'二度目を弾かれてはね返されたあと、羽ばたきが止まり、床まで落ちる。手首と顔で床にはいつくばり、向こうの翼はたたんだまま、手前の翼だけがうしろへ半ば開いて、ときどきぴくりと動く。耳は伏せたまま。頭の上をうすい青の星が回る。',
  why:'飛んでいる敵が、床まで落ちてくる＝剣が届く＝いま斬れる。かまえ（高い所で翼をいっぱいに張って止める）とは、高さも翼の形も逆なので、取り違えない。'});
 recoverCard({id:'bt_rec',f,ox,bg,n:'ブレイク：斬られて、羽ばたいて飛び上がる',P:BRK,idle:()=>Object.assign({},FLY),snap:6,star:J=>add(J.head,[3,-10]),
  react:(P,a,b)=>{const A=kb(a,6),Bk=kb(b,8),m=Math.max(A,Bk);P.x=(P.x||0)+1.5*A+2.5*Bk;P.btHd=(P.btHd||0)-.25*m;P.btA0=(P.btA0||0)-.35*Bk},
  fx:(B,J,t,R0)=>{/* 翼の強いひと打ちで、床のほこりが舞う */const d=t-R0;if(d>=0&&d<12)for(let i=0;i<7;i++){const h=hsh(i,17),x=J.c[0]-10+i*3.4+(h-.5)*d,y=FL-1-d*(.3+h*.4);if(y<FL)B.set(x,y,i%2?'#3a3644':'#4a4654',5)}},
  cap:'床にはいつくばったまま斬られる。二太刀目のあと、手前の翼を強くひと打ちして床のほこりを舞わせ、一気にいつもの高さまで飛び上がる（少し行き過ぎて戻る）。',
  why:'立て直しは一瞬。飛ぶ敵なので、高さが戻る＝もう剣が届きにくい。'});
 /* やられ：主人公が跳んで斬る。体がくるりとうしろへ回り、翼がちぢこまり、耳が伏せる。灰色の毛が舞って落ちる（光らない） */
 hurtMove(f,'bt_hurt',{lift:14,react:(P,a,b)=>{const A=kb(a,6),Bk=kb(b,9),m=Math.max(A,Bk);P.x=(P.x||0)+2*A+4*Bk;P.btTilt=(P.btTilt||0)+.35*A+.7*Bk;P.btEar=(P.btEar||0)-1.3*m;P.btHd=(P.btHd||0)+.15*m;P.btAlt=(P.btAlt||0)+3*Bk;P.btFlap=(P.btFlap==null?1:P.btFlap)*(1-m*.9);P.btA0=lerp(P.btA0==null?-.3:P.btA0,-1.4,m*.7);P.btFoldF=lerp(P.btFoldF==null?-1:P.btFoldF,.8,m)},
  fx:(B,J,t,a,b,hp)=>{const V=BTV[J.P.tint]||BTV.n;batFur(B,hp,a,3,5,V.fur);batFur(B,[hp[0]+1,hp[1]-3],b,4,9,V.fur)},
  cap:'主人公が跳んで斬りかかる。斬られると、体がくるりとうしろへ回り、翼がちぢこまって羽ばたきが止まり、耳が伏せる。二太刀目でうしろへ大きく押し上げられる。斬られた所から灰色の毛が数本、ゆっくり舞って落ちる。光らない。',
  why:'高い所を飛ぶので、剣は跳ばないと届かない（剣が届きにくい、のゲームのルールと同じ筋）。生きものなので、手応えは「毛が舞う」で見せる（光らない灰色）。'});
 /* まほうのやられ：頭上のすき間から光の一筋が落ちる。うすい翼の膜に光が透け、膜が水色に光って、指の骨が黒く浮かぶ。光に弱い体は翼で頭を包みこんで、ちぢこまって落ち、羽ばたき直す */
 {const HC=8,OPN=16,HM=22,MS=4,COL=['#7fe3ff','#e8fbff'];
  const HKEYS={keys:[K(0,{}),K(HC,HP_.magic,'out'),K(HM-2,HP_.magic),K(HM+2,{ua:-1.5,fa:-1.7,sw:-1.05,lean:.05,x:-2},'in'),K(HM+MS+10,{ua:-1.5,fa:-1.7,sw:-1.05,lean:.05,x:-2}),K(HM+MS+36,{},'io'),K(120,{})]};
  const OPEN=Object.assign({},FLY,{btFlap:0,btA0:-1.15,btFoldF:0,btEar:-.6,btHd:-.35,btTilt:.08}),WRAP=Object.assign({},FLY,{btFlap:0,btA0:1.2,btFold:.75,btFoldF:1,btEar:-1.5,btHd:.4,btTilt:.25,btAlt:22,x:2});
  mv({f,ox,id:'bt_mhurt',n:'やられ：まほう（光が翼の膜に透ける）',bg,len:120,noHero:false,heroP:t=>poseAt0(HKEYS,t,hbase()),
   keys:[K(0,FLY),K(HM-2,FLY),K(HM,OPEN,'out'),K(HM+MS+2,OPEN),K(HM+MS+12,WRAP,'in'),K(HM+MS+22,WRAP),K(HM+MS+38,FLY,'out'),K(120,FLY)],
   pp:(P,t)=>{const d=t-HM;if(d>=0&&d<MS)P.x=(P.x||0)+((t&1)?1:-1)*(1-d/MS);if(t<HM-2||t>=HM+MS+38)P.btAlt+=Math.sin(t*Math.PI*2/48)*1.5},
   fx:(B,J,t)=>{const d=t-HM,cx=Math.round(J.head[0]+2),V=BTV[J.P.tint]||BTV.n;
    if(t>=HC&&t<HM+2){const k=Math.min(1,(t-HC)/6),rx=10*k;for(let a=0;a<48;a++){const th=a/48*TAU;B.set(HXX+Math.cos(th)*rx,FL+1+Math.sin(th)*3,COL[0],4)}const tp=heroTip(t,HKEYS);if(t>=HC+4)for(let i=-2;i<=2;i++){B.set(tp[0]+i,tp[1],i?COL[1]:'#ffffff',5);B.set(tp[0],tp[1]+i,i?COL[1]:'#ffffff',5)}}/* 足元の魔法陣、剣先の星（ほかの敵のまほうと同じ） */
    const op=t<OPN?0:t<HM+MS+6?Math.min(.25,(t-OPN)/3):Math.max(0,.25*(1-(t-HM-MS-6)/6));skyGate(B,cx,6,op,SPDN[1],'#c8f4ff');
    if(t>=HM-2&&t<HM+MS+8){const k=t<HM?1:Math.max(0,1-Math.max(0,d-MS)/8),y1=t<HM?2+(J.head[1]-6)*(t-HM+2)/2:J.head[1]-4;lightRay(B,cx,y1,k,COL)}
    if(d>=0&&d<MS+8){/* 膜が光に透ける：膜の色が水色になり、指の骨（膜より一段明るい線）が黒く浮かぶ */const u=d<MS?1:1-(d-MS)/8,M0=V.mem;
     for(let i=0;i<B.c.length;i++){const c=B.c[i];if(!c)continue;const x=i%CW,y=(i/CW)|0;if(x<EXX-40)continue;if(B.t[i]===1&&(c===M0[1]||c===M0[0])){if(d<MS||hsh(x,y)<u)B.c[i]=d<2?'#ffffff':(x+y)&1?COL[1]:COL[0]}else if(B.t[i]===2&&c===M0[2]){if(d<MS||hsh(x,y)<u)B.c[i]='#14101c'}}}
    if(d>=MS&&d<MS+20)batFur(B,J.c,d-MS,4,13,V.fur)},
   cap:'まほうは上から来る。頭上に細いすき間が開き、ひかりの一筋がコウモリの頭へ落ちる。張った翼のうすい膜に光が透けて、膜が水色に光り、指の骨が黒く浮かび上がる。光に弱い体は、翼で頭を包みこんでちぢこまり、少し落ちてから、羽ばたき直して元の高さへ戻る。灰色の毛が少し舞う。',
   why:'くらやみに慣れきった体と、うすい翼の膜は光に弱い（まほうがよく効く、のゲームのルールと同じ筋）。ふだんは暗くて見えない翼の骨が、光で初めて透けて見える（よく見た人だけが気づく）。'})}
 /* 撃破（2026-12-13 Ibuki「くらやみに溶かす」）：くるりと回って床へ落ち、閃光。体は翼の先から黒い糸になってほどけ、くらやみに引かれて消える。
    星の点だけが少しのあいだ宙に残り、一つずつ消える。頭が消える前に小さな呼び声を一つ出すが、何も返らない。床には灰色の毛が数本だけ残る */
 const DF=10,D0=14,D1=46,CL=36,SF=50;
 const DOWN=Object.assign({},BT_FLOOR,{btA0:-.25,btFold:.25,btJaw:.5,btEar:-1.6,x:-4});
 mv({f,ox,id:'bt_down',n:'撃破：くらやみに溶けて、星だけが残って消える',bg,len:96,
  keys:[K(0,Object.assign({},FLY,{btFlap:0,btA0:-1.3,btEar:-1.2})),K(3,Object.assign({},FLY,{btFlap:0,btA0:-1.8,btTilt:.7,btEar:-1.5,btHd:-.4,btAlt:38,x:3}),'out'),K(DF,DOWN,'in'),K(DF+3,Object.assign({},DOWN,{btAlt:7.5}),'out'),K(DF+7,DOWN,'in'),K(96,DOWN)],
  fx:(B,J,t)=>{const V=BTV[J.P.tint]||BTV.n,c=J.c;
   if(t>=D0){/* ほどける前線：体のまん中からの距離で、外（翼の先）から内（頭と胴）へ進む */
    const u=easeIO((t-D0)/(D1-D0)),R=34*(1-u)-6,stars=[];
    for(let i=0;i<B.c.length;i++){const col=B.c[i];if(!col||(B.t[i]!==1&&B.t[i]!==2))continue;const x=i%CW,y=(i/CW)|0;if(x<EXX-44)continue;
     if(V.star&&col===V.star&&B.t[i]===2)stars.push([x,y]);
     const d=Math.hypot(x+.5-c[0],y+.5-c[1])+hsh(x,y)*4;
     if(d>R+2){B.c[i]=0;B.t[i]=0}else if(d>R-1){B.c[i]=(x+y)&1?BTTHR[0]:BTTHR[1];/* ほどけかけは黒い糸の色 */
      if(hsh(x,y+t)<.12&&y<FL-1)for(let k=1;k<=3+((x+t)%3);k++)B.set(x+k*.7,y-k,k%2?BTTHR[1]:BTTHR[0],5)}}/* 黒い糸が、うしろの上へ引かれていく */
    /* 星：体が消えても、その場に少しのあいだ残り、翼の先のほうから一つずつ消える */
    stars.sort((a,b)=>b[0]-a[0]).forEach((q,n)=>{if(t<SF+n*6)B.set(q[0],q[1],V.star,2)});
    /* 床に残る、灰色の毛が数本 */if(u>.5)for(let n=0;n<4;n++)B.set(c[0]-6+n*4+(n%2),FL-1-(n===2?1:0),V.fur[n%2?2:1],2)}
   if(t>=D0)batCall(B,J.mouth,(t-CL)*1.5,-1)},/* 頭が消える前の、最後の呼び声。何も返らない */
  cap:'最後の一撃で体がくるりと回り、羽ばたきが止まって床へ落ちる。閃光のあと、体は翼の先から黒い糸になってほどけ、糸はうしろの上へ引かれて消える。頭が消える前に、口から小さな呼び声の輪を一つ出すが、何も返らない。体が消えたあと、翼の星の点だけが少しのあいだ宙に残り、翼の先のほうから一つずつ消える。床には灰色の毛が数本だけ残る。',
  why:'くらやみが星を食う（覚悟の段の筋）を、最後の絵でもう一度見せる。黒い糸は、黒い段・紫の段で足から引く糸と同じもので、くらやみに引かれて消える。星だけが少し残るのは、ほんとうの夜空の下で生きてきたしるし。最後の呼び声が返らないのは、まわりがくらやみだから（よく見た人だけが気づく）。'});
}
btCards2();
MOVES_OF.bat=['bt_idle','bt_bored','bt_bite'];
Object.assign(MCAT_ENTER,{bat:['bt_enter']});Object.assign(MCAT_DOWN,{bat:['bt_down']});Object.assign(MCAT_HURT,{bat:['bt_hurt','bt_mhurt']});
Object.assign(MCAT_PARRY,{bat:['bt_pry']});Object.assign(MCAT_BREAK,{bat:['bt_brk','bt_rec']});
FORMS.push({key:'bat',ttl:'夜のコウモリ',en:'THE NIGHT THAT ISN\'T · モブ',stage:[],sox:62,vt:'BTV',old:'bat',vnote:'覚悟の段は、生きたまま浸食されていく段階。のまれるのは翼の星の模様から（くらやみが星を食う）。赤い段で毛が赤ぐろくなり、星が4つに減る。黒い段で星のあった所が穴になり、足から黒い糸がうしろへ尾を引く（飛んでいるつもりが、くらやみに引かれている）。紫の段で穴が広がり、糸が太く、4本に増えて、額に三つ目の目が開く（光らない。ほかの敵の三つ目と同じ色）。',
 variants:[['n','くすんだ灰。翼に星の模様'],['r','赤ぐろい毛。星が4つに減る'],['k','黒い毛。星のあった所が穴に。足から黒い糸'],['v','紫の毛。穴が広がる。糸が4本。額に目']],
 lore:'上の階の住人。ほんとうの夜空の下を飛んできた種で、目ではなく音で見る。迷宮の下から何かがのぼってくるので、生きものはみな上へ逃げるが、コウモリだけは、くらやみのほうへ集まる。くらやみは音も吸うので、呼び声が返ってこない所を、外の広い夜空だとまちがえている。高い所を飛ぶので剣が届きにくく、くらやみに慣れきった体とうすい翼は光に弱いので、まほうがよく効く。生きものなので温かい血がいり、噛むたびに少し吸う。',
 parts:[['頭より長い二本の耳','立ち絵のシルエット。かわるがわる動き、ときどき首をかしげて耳をすます'],['翼の内側の星の模様','淡い灰の点で、光らない。羽ばたくたびに見え、かまえでいちばん大きく見える。黒い段から穴になる'],['大きな頭','音で見る。かまえで頭を下げて口を開く'],['鼻葉','鼻の上の葉のような突起。耳と鼻葉に描きこみを集める'],['細く閉じた目','光らない。紫の段で額に三つ目'],['牙','攻撃するもの。合図は牙の先。くすんだ象牙'],['足から引く黒い糸','黒い段から。紫の段で太く4本'],['呼び声のかすかな輪','暗い色で、目をこらすと見えるくらい']],
 pal:[['#444452','毛（くすんだ灰）','光らない。茶・青緑・紫の敵と分ける'],['#3c3040','翼の膜','毛より暗く、指の骨が一段明るい'],['#8e889c','星の模様','膜より明るい灰。合図の白よりずっと暗い'],['#b8ae98','牙','合図の白より暗い象牙'],['#0c0614','足から引く糸','背景より暗い']]});
