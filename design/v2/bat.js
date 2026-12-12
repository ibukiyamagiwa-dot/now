/* ===== 夜のコウモリ（モブ。生きているもの） =====
   設定（どの描きこみにも、この筋の意味がある）：
   - 一本の筋：上の階の住人。外へ開いた口のある階で、ほんとうの夜空の下を飛んできた種。目ではなく音で見る（呼び声の返り音で、まわりの形を知る）。
     迷宮の下から何かがのぼってくるので、生きものはみな上へ逃げる。コウモリだけは、くらやみのほうへ集まる。
     くらやみは光も音も吸う（くらやみのまほうで「音も吸われる」）。呼び声が返ってこない所は、音で見る者には「何もない、広い空」に見える。
     だからコウモリは、くらやみを外の夜だとまちがえて、そこへ帰っていく。天井のない宙に、くらやみの小さなかたまりをつかんで、さかさにぶら下がって眠る（そこがねぐらだと思っている）。
     「夜のコウモリ」の夜は、ほんとうの夜ではない。
   - 翼の内側の膜に、淡い点の模様がある。下から見上げる天敵に、星空にまぎれて見えるための模様（ほんとうの夜空の下で生きてきたしるし）。
     星のないくらやみでは、何も隠さない。かまえで翼を大きく開くと、この模様が見える。
   - 覚悟の段は、星の模様から浸食される：赤い段で星が減り、黒い段で星のあった所が穴になり（くらやみが星を食った）、紫の段で穴が広がって額に三つ目の目が開く。
     足がつかむくらやみのかたまりも、黒い段から足首へ糸をのばす（つかんでいたはずが、つかまれている）。
   - 言葉では言わない。よく見た人だけが気づく手がかり：天井のない宙にぶら下がっていること、星の模様、星から食われていくこと、呼び声のかすかな輪。
   - ゲームのルールと同じ筋：飛んでいる（剣が届きにくい。高い所にぶら下がり、床の影は小さい）／まほうがよく効く（どのまほうも、まず光から来る。くらやみに慣れきった体と、うすい翼の膜は光に弱い）／
     噛むと吸う（生きものなので、温かい血がいる。噛むたびに少し吸い、腹が少しふくらむ）。いまのゲームのルールは一つも変えない。
   見た目の決まり：
   - シルエットで立てる（2024-08-16「キャラを立てるデザイン」：真っ黒にしても見分けがつく形）。立ち絵は、翼をマントのように体に巻いて、さかさにぶら下がったしずく形。
     かまえは、そのマントをいっぱいに開いた形（2022-12-14「かまえは瞬時に極端に」）。どちらも、ほかの敵にない形。
   - 頭を大きく、耳をもっと大きく（デフォルメ。音で見るので、耳と、鼻の上の葉のような突起（鼻葉）に描きこみを集める）。目は細く閉じたまま、光らない。
   - 横から見た姿で、左右対称の正面の姿にしない（2023-01-16「攻撃ポーズ」）。翼の指は四本（「3」は門の数字なので三本にしない）。長さも膜のへこみも、そろえない。
   - 毛はくすんだ灰（暗い所の生きもの）。星の点は膜より明るい灰で、光らない（合図の4色を使わない）。
   - いちばん大事な原則（構えで来るものが分かる）：
     二度かみつく（白・二撃・間42F）＝ぶら下がったまま、マントを一気に開いて星の模様を見せ、両耳を主人公へ向け、口を開いて牙を見せる。
     牙の先が白く光り、28Fで足を放して落ち、体を返して斜めに飛びこんで噛む。ねぐらへ戻ってまた同じかまえ（開いたマント）から、もう一度。合図は攻撃するもの（牙の先）に出す。 */
const BTV={
 n:{lbl:'覚悟1 ふつう',name:'夜のコウモリ',fur:['#1a1a24','#2e2e3a','#444452','#5a5a68'],mem:['#2a2230','#3c3040','#504252'],star:'#8e889c',stars:6,hole:0,thread:0,eyes:2},
 r:{lbl:'覚悟2 赤い',name:'赤い夜のコウモリ',fur:['#2a1216','#46202a','#603038','#7a4048'],mem:['#30161e','#44222c','#5a3240'],star:'#7e5c66',stars:4,hole:0,thread:0,eyes:2},
 k:{lbl:'覚悟3 黒い',name:'黒い夜のコウモリ',fur:['#0e0e12','#1c1c22','#2c2c34','#3e3e48'],mem:['#18141c','#262028','#363040'],star:null,stars:6,hole:1,thread:1,eyes:2},
 v:{lbl:'覚悟4 紫の',name:'紫の夜のコウモリ',fur:['#16101f','#281e3c','#3c3056','#524470'],mem:['#22162e','#332446','#46345c'],star:null,stars:6,hole:1.6,thread:2,eyes:3}};
const BTFANG=['#8e8676','#b8ae98']/* 牙：くすんだ象牙。合図の白より暗い */,BTEYE='#0a0610',BTEYE3='#7a3a50',BTMOUTH='#1a0a10',BTSHADOW='#15131b',BTCALL=['#3c3848','#2c2838'],BTTHR=['#0c0614','#22142e'],BTROOST=['#060409','#0c0812'];
/* 星の模様：翼の面の上の場所（s＝翼の伸びる向き、c＝うしろへの向き）と大きさ。手で置いた、ばらばらの並び（格子にしない）。前の4つが赤い段でも残る */
const BTSTARS=[[.66,.36,1],[.82,.3,.7],[.5,.66,1.2],[.74,.62,.8],[.36,.5,.7],[.58,.86,.9]];
Object.assign(PDEF,{btA0:-.3,btFlap:1,btAlt:32,btTilt:0,btEar:0,btEarB:0,btJaw:0,btFold:0,btBelly:0,btHd:0,btInv:0,btFs:0,btFoldF:-1});
/* 翼：腕（肩→ひじ→手首）が前のふちになり、手首から四本の指が後ろへ開く。膜は指のあいだで内へへこむ。
   a＝翼の向き（画面の角度）。far＝向こう側の翼（暗く、少し短い）。fold＝たたみ（1でマントのように体に巻く） */
function batWing(B,sh,hip,a,k,V,far,fold,stars,down){const M=far?V.mem.map(c=>mix(c,'#000000',.28)):V.mem,F=far?V.fur.map(c=>mix(c,'#000000',.28)):V.fur;
 /* 翼の面：u＝翼の伸びる向き、v＝うしろ（尾のほう）へ向く垂直の向き。横から見た姿なので、膜はいつも体のうしろ側へ張る */
 const u=dir(a,1);let v=[-u[1],u[0]];if(down?v[1]<0:(v[0]<0||(Math.abs(v[0])<.2&&v[1]<0)))v=[u[1],-u[0]];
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
/* ねぐら：天井のない宙にある、くらやみの小さなかたまり。コウモリはこれをつかんでぶら下がる。立ち絵の位置に固定（飛び立っても残る） */
function batRoost(B,p,t,V,feet){const r=[[0,0],[-1,0],[1,0],[0,-1],[-1,-1],[2,-1],[1,-1],[0,-2],[-2,0]];for(const[x,y]of r)B.set(p[0]+x,p[1]+y,(x+y)%2?BTROOST[1]:BTROOST[0],2);
 /* 黒い段から：かたまりが足首へ黒い糸をのばす（つかんでいたはずが、つかまれている） */
 if(V.thread&&feet){for(const f of feet){const n=Math.ceil(Math.hypot(f[0]-p[0],f[1]-p[1]));if(n>22)continue;for(let i=0;i<=n;i++){const u=i/n,w=Math.sin(u*Math.PI)*(V.thread>1?1.6:.9)*Math.sin(t*.05+f[0]);B.set(lerp(p[0],f[0],u)+w,lerp(p[1],f[1],u),i%2?BTTHR[1]:BTTHR[0],2)}}
  if(V.thread>1){for(const[x,y]of[[-2,1],[2,1],[-1,2],[3,0]])B.set(p[0]+x,p[1]+y,BTROOST[0],2)}}}
/* マント：たたんだ翼を体に巻いた形（体の向きの座標で描く。さかさのときは上下に裏返る）。外から見えるのは膜の外側で、星の模様は内側なので見えない。
   指の骨は、たたまれて体にそって走る。手首のふくらみと親指のかぎ爪が、頭のうしろに出る。op＝ゆるめる量（0〜1） */
function batCloak(B,R,k,V,op){const M=V.mem,F=V.fur,o=op||0;
 const pts=[[.6,6.4],[3.6,4.6],[4.9,.6],[4.5,-3.2],[3.0,-5.2],[1.6,-5.8],[.6,-4.2],[-2.4-o*1.6,-2.2],[-3.8-o*2.2,.8],[-3.2-o*1.6,4.2],[-1.2,6]].map(R);
 B.poly(pts,M[1],M[2],M[0],1);
 /* 合わせ目（前のふち）と、たたまれた指 */
 const sm=[[-2.2-o*1.4,-1.6],[-2.9-o*1.8,1],[-2.3-o*1.2,4.2]].map(R);B.line(sm[0][0],sm[0][1],sm[1][0],sm[1][1],M[0],2);B.line(sm[1][0],sm[1][1],sm[2][0],sm[2][1],M[0],2);
 for(const[x0,y0,x1,y1]of[[2.4,-4.6,3.6,3.6],[1,-3.6,1.4,5.4]]){const p=R([x0,y0]),q=R([x1,y1]);B.line(p[0],p[1],q[0],q[1],M[2],2)}
 /* ゆるめたとき：合わせ目の内側に、星が一つだけのぞく */
 if(o>.4&&V.star){const p=R([-3.2-o*1.4,1.6]);B.set(p[0],p[1],V.star,2)}
 const wr=R([2.4,-5.2]),th=R([1.4,-6.2]);B.set(wr[0],wr[1],F[2],1);B.set(th[0],th[1],F[3],1);
 return{wr,el:wr,tips:[]}}
const BT_HANGALT=50;
function batFig(B,ox,oy,S,P0,T){const P=Object.assign({},PDEF,S.pose||{},P0||{}),k=S.k,V=BTV[P.tint]||BTV.n,Fu=V.fur,t=T||0;
 /* inv＝さかさにぶら下がっている。体の絵を上下に裏返し、足（つかんでいる所）を軸にゆれる */
 const inv=P.btInv>.5,my=inv?-1:1,bx=ox+(P.x||0)*k,by=oy-P.btAlt,tl=P.btTilt||0,piv=[1.2*k,-6.4*k];
 const R=v=>{const q=[v[0]*k,v[1]*k*my];const r=inv?add(piv,rot([q[0]-piv[0],q[1]-piv[1]],tl)):rot(q,tl);return[bx+r[0],by+r[1]]};
 const A=ang=>(inv?-ang:ang)+tl;
 /* 翼の向き：はばたき（btFlap）と、止めて掲げる向き（btA0）。向こうの翼は1Fおくれて、少し低い。btFs＝向こうの翼だけ前へ開く量 */
 const ph=Math.sin(t*Math.PI*2/20),aL=P.btA0+P.btFlap*1.45*ph,afL=P.btA0+P.btFlap*1.45*Math.sin((t-1.2)*Math.PI*2/20)+.12+P.btFs;
 const a=A(aL),af=A(afL),c=[bx,by],hd=R([-2.1,-4.9]),sh=R([-.6,-2.4]),shF=R([.7,-3.1]),hip=R([1.8,3.8]);
 /* ねぐら（くらやみのかたまり）：いつも立ち絵の位置にある */
 const roost=[ox+piv[0],oy-BT_HANGALT-6.4*k];
 /* 床の影：高いほど小さい */
 {const w=Math.max(2,Math.round(9-P.btAlt*.12)),sx=Math.round(bx+P.btAlt*.05);for(let i=-w;i<=w;i++)if(Math.abs(i)<w-1||(i+t)%2===0)B.set(sx+i,oy+1,BTSHADOW,5)}
 /* 向こう側の翼と耳 */
 const fF=P.btFoldF>=0?P.btFoldF:P.btFold;
 if(fF<.5)batWing(B,shF,R([2.2,3.2]),af,k,V,true,fF,false,inv);
 const ha=A(P.btHd||0),earL=-1.72-(P.btEar*.9)+(P.btEarB||0)*.3;
 const H=v=>add(hd,rot([v[0]*k,v[1]*k*my],ha));
 batEar(B,H([1.7,-1.7]),A(earL+.7+(P.btHd||0)),k*.92,V,true);
 /* 足：小さなかぎ爪。ぶら下がるための足なので、指は曲げたまま */
 const feet=[];for(const[dx,len]of[[.6,3.2],[1.9,2.8]]){const f0=R([dx,3.6]),f1=R([dx+1.1,3.6+len]);B.line(f0[0],f0[1],f1[0],f1[1],Fu[1],1);B.set(f1[0]-1,f1[1],Fu[0],1);feet.push(f1)}
 batRoost(B,roost,t,V,null);
 /* 胴：くすんだ灰の毛。飲んだぶん、腹が少しふくらむ */
 {const pts=[];for(let i=0;i<16;i++){const q=i/16*Math.PI*2,rx=3.2+(Math.cos(q)<0?P.btBelly*.6:0),ry=4.4;pts.push(R([Math.cos(q)*rx,Math.sin(q)*ry]))}B.poly(pts,Fu[2],Fu[3],Fu[1],1)}
 for(const[x,y]of[[-2.2,-2.6],[-1.2,-3.4],[-2.8,-1.4],[.2,-3.9],[-1.8,-.4]]){const p=R([x,y]);B.set(p[0],p[1],Fu[3],2)}
 /* 手前の翼（頭より先に描く。マントに巻いても顔はのぞく） */
 const w=P.btFold>=.5?batCloak(B,R,k,V,(1-P.btFold)*2):batWing(B,sh,hip,a,k,V,false,P.btFold,true,inv);
 /* 頭：大きく（デフォルメ） */
 B.disc(hd[0],hd[1],3.4*k,Fu[2],Fu[3],Fu[1],1);
 /* 鼻づら：前へ短く。口（あご）は btJaw で開く */
 const jaw=P.btJaw||0,hinge=H([-1.6,1.5]),lj=v=>add(hinge,rot([v[0]*k,v[1]*k*my],ha+(inv?1:-1)*jaw*.75));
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
 /* 黒い段から：ねぐらのかたまりが、足首からマントの上へ黒い糸を巻きつける（マントの上に描く） */
 if(inv&&V.thread)batRoost(B,roost,t,V,[R([-.4,2.6]),R([2.6,1.4])].concat(V.thread>1?[R([1,-.6]),R([-1.9,.2])]:[]));
 const J={k,c,hip,head:hd,neck:sh,fang,mouth:H([-5.2,.8]),tip:fang,hdF:H([-5.6,0]),ear:etip,wing:w.wr,roost,front:H([-5.8,.3]),footF:[bx-3*k,oy],footB:[bx+3*k,oy],lean:-tl,P};
 return J}
SPEC.bat={name:'夜のコウモリ',k:1.5,hk:1,lk:1,tk:1,pal:PAL.guard,w:{len:0},pose:{},tintable:true,draw:(B,ox,oy,S,P,T)=>batFig(B,ox,oy,S,P,T)};
/* 呼び声：口から前へ、暗い色のかすかな輪が広がって消える（目をこらすと見えるくらい）。d＝出てからのF */
function batCall(B,p,d,dirx){if(d<0||d>=12)return;const r=2+d*1.3,c=d<5?BTCALL[0]:BTCALL[1];for(let i=-3;i<=3;i++){const q=i*.22,x=p[0]+dirx*Math.cos(q)*r,y=p[1]+Math.sin(q)*r;if((i+d)%2===0||Math.abs(i)<2)B.set(x,y,c,5)}}
/* ぶら下がって眠る：翼をマントのように巻く（足の向きへ腕をのばし、指をたたむ） */
const BT_HANG={btInv:1,btA0:1.5,btFlap:0,btFold:1,btFs:0,btAlt:BT_HANGALT,btTilt:0,btEar:0,btJaw:0,btHd:0,x:0},
 /* かまえ：ぶら下がったまま、マントを一気に開く（手前の翼はうしろへ、向こうの翼は前へ）。耳を主人公へ向け、頭を起こして口を開く */
 BT_OPEN={btInv:1,btA0:.25,btFlap:0,btFold:0,btFoldF:0,btFs:2.33,btAlt:BT_HANGALT,btTilt:.1,btEar:.3,btJaw:.9,btHd:-.35,x:0},
 BT_OPEN2=Object.assign({},BT_OPEN,{btTilt:.16,btA0:.22}),/* 予兆の間は、ゆっくり身を前へ傾けるだけ（静） */
 BT_DROP={btInv:0,btA0:-1.5,btFlap:0,btFold:.2,btFoldF:-1,btFs:0,btAlt:46,btTilt:-.6,btEar:1,btJaw:.6,btHd:.1,x:-10},/* 足を放して落ち、体を返す */
 BT_DIVE={btInv:0,btA0:.45,btFlap:0,btFold:0,btFoldF:-1,btFs:0,btAlt:26,btTilt:-.95,btEar:1,btJaw:.1,btHd:.15,x:-24},/* 噛む：翼をひと打ちして、斜めに飛びこむ */
 BT_BACK={btInv:0,btA0:-.2,btFlap:1,btFold:0,btFoldF:-1,btFs:0,btAlt:44,btTilt:-.05,btEar:.6,btJaw:0,btHd:0,x:-14,btBelly:.5},
 BT_UP={btInv:0,btA0:-1.3,btFlap:0,btFold:0,btFoldF:-1,btFs:0,btAlt:47,btTilt:.3,btEar:.8,btJaw:.3,btHd:0,x:-2,btBelly:.5};/* ねぐらへ戻って、体を返してつかまる直前 */
const btIdlePP=(P,t)=>{/* ゆっくりゆれる（足を軸に）。耳はかわるがわる動いて、まわりの音をさがす。ときどき、マントを少しゆるめて巻きなおす */
 P.btTilt=(P.btTilt||0)+Math.sin(t*Math.PI*2/64)*.07;const d=t%48;P.btEarB=d<10?Math.sin(d/10*Math.PI):0;
 const m=t%96;if(m>=66&&m<88){const u=Math.sin((m-66)/22*Math.PI);P.btFold=1-u*.45;P.btA0=1.5-u*.5}};
function btCards(){const f='bat',ox=4,bg='def';
 mv({f,ox,id:'bt_idle',n:'立ち絵',bg,len:96,keys:[K(0,BT_HANG),K(96,BT_HANG)],pp:btIdlePP,
  fx:(B,J,t)=>{batCall(B,J.mouth,t%48-2,-1)},
  cap:'天井のない宙で、くらやみの小さなかたまりをつかみ、翼をマントのように体に巻いて、さかさにぶら下がっている。頭が大きく、耳はもっと大きい。鼻の上に葉のような突起（鼻葉）が立ち、目は細く閉じたまま。足を軸にゆっくりゆれ、耳がかわるがわる動く。ときどき口から、暗い色のかすかな輪（呼び声）が前へ広がって消え、マントを少しゆるめて巻きなおす。床の影は小さく、遠い。',
  why:'上の階の住人で、目ではなく音で見る。生きものはみな下からのぼってくる何かを避けて上へ逃げるが、コウモリだけは、くらやみのほうへ集まる。呼び声が返ってこないくらやみを、外の夜空だとまちがえている。だから、つかむ所のない宙のくらやみを、ねぐらだと思ってつかまる。高い所にいるので剣が届きにくい。'});
 /* 二度かみつく：マントを開ききる（10F。いまのゲームの「待ち10F」のまま）→ 牙の先が白く光る → 28Fで噛む。ねぐらへ戻って同じかまえから、もう一度（【連撃の間】夜のコウモリ：二連撃＝42F） */
 const CU=10,H1=CU+28,IV=42,H2=H1+IV,CU2=H2-28,DV=6;
 const HANGFULL=Object.assign({},BT_HANG,{btBelly:1});
 mv({f,ox,id:'bt_bite',n:'二度かみつく（白・二撃・間42F）',bg,len:130,
  keys:[K(0,BT_HANG),K(7,BT_OPEN,'out'),K(H1-DV,BT_OPEN2,'io'),K(H1-3,BT_DROP,'in'),K(H1,BT_DIVE,'out'),K(H1+3,BT_DIVE),K(H1+8,BT_BACK,'out'),K(CU2-4,BT_UP,'io'),K(CU2,BT_OPEN,'out'),K(H2-DV,BT_OPEN2,'io'),K(H2-3,BT_DROP,'in'),K(H2,BT_DIVE,'out'),K(H2+3,BT_DIVE),K(H2+12,BT_BACK,'out'),K(H2+26,BT_UP,'io'),K(H2+31,Object.assign({},BT_OPEN,{btJaw:0,btEar:.3,btBelly:1}),'out'),K(H2+44,HANGFULL,'io'),K(130,HANGFULL)],
  pp:(P,t)=>{const ph=Math.sin(t*Math.PI*2/12);if(P.btFlap>.3)P.btAlt-=ph*1.2*P.btFlap},
  cues:[{t:CU,col:'w',at:J=>J.fang},{t:CU2,col:'w',at:J=>J.fang}],hits:[H1,H2],
  fx:(B,J,t)=>{batCall(B,J.mouth,t-2,-1);batCall(B,J.mouth,t-(CU2-1),-1);
   /* 飛びこみの跡：翼のふちから、うしろへ短い線（光らない） */
   for(const h of[H1,H2]){const d=t-(h-3);if(d>=0&&d<4)for(let i=0;i<6;i++){B.set(J.wing[0]+4+i*1.8,J.wing[1]-2+i*.6,i<2?'#5a5866':'#3e3c4a',4);B.set(J.c[0]+5+i*1.8,J.c[1]-1+i*.5,'#3e3c4a',4)}}},
  cap:'ぶら下がったまま、マントのように巻いていた翼を一気に開く。手前の翼の内側の膜に、淡い点の模様（星）が見える。両耳を主人公へ向け、頭を起こして口を開き、牙を見せる（このかまえが「二度かみつく」）。牙の先が白く光り、いつもの間で、足を放して落ち、体を返して斜めに飛びこみ、噛む。はばたいてねぐらへ戻り、また逆さにつかまってマントを開き、もう一度、牙の先が光って噛む。二撃で、間は42F。噛むたびに少し吸い（吸血）、腹が少しふくらむ。最後はマントを巻きなおして眠る。',
  why:'マントを開くのは、眠りから狩りへ変わる合図で、シルエットがいちばん大きく変わる（かまえは瞬時に極端に）。耳を向けるのは、音で温かい体の位置をとらえたしるし（目は閉じたまま）。光るのは攻撃する牙の先。予兆の間はマントを開いたまま、ゆっくり身を前へ傾けるだけで、最後に足を放して落ちる（静と動）。二撃目も、同じかまえ（ねぐらで開いたマント）に戻ってから光るので、一撃目と同じように読める。星の模様は、ほんとうの夜空の下で、下から見上げる天敵にまぎれるためのもの。星のないくらやみでは、何も隠さない。'})}
btCards();
MOVES_OF.bat=['bt_idle','bt_bite'];
FORMS.push({key:'bat',ttl:'夜のコウモリ',en:'THE NIGHT THAT ISN\'T · モブ',stage:[],sox:62,vt:'BTV',old:'bat',vnote:'覚悟の段は、生きたまま浸食されていく段階。のまれるのは翼の星の模様から（くらやみが星を食う）。赤い段で毛が赤ぐろくなり、星が4つに減る。黒い段で星のあった所が穴になり、つかんでいるくらやみのかたまりが、足首からマントの上へ黒い糸を巻きつける（つかんでいたはずが、つかまれている）。紫の段で穴が広がり、糸が太く、4本に増えて、額に三つ目の目が開く（光らない。ほかの敵の三つ目と同じ色）。',
 variants:[['n','くすんだ灰。翼に星の模様'],['r','赤ぐろい毛。星が4つに減る'],['k','黒い毛。星のあった所が穴に。ねぐらから足首へ黒い糸'],['v','紫の毛。穴が広がる。額に目']],
 lore:'上の階の住人。ほんとうの夜空の下を飛んできた種で、目ではなく音で見る。迷宮の下から何かがのぼってくるので、生きものはみな上へ逃げるが、コウモリだけは、くらやみのほうへ集まり、天井のない宙のくらやみにつかまって眠る。高い所にいるので剣が届きにくく、くらやみに慣れきった体とうすい翼は光に弱いので、まほうがよく効く。生きものなので温かい血がいり、噛むたびに少し吸う。',
 parts:[['マントのように巻いた翼','立ち絵のシルエット。かまえで一気に開く'],['翼の内側の星の模様','淡い灰の点で、光らない。黒い段から穴になる'],['大きな頭と、もっと大きな耳','音で見る。かまえで主人公へ向ける'],['鼻葉','鼻の上の葉のような突起。耳と鼻葉に描きこみを集める'],['細く閉じた目','光らない。紫の段で額に三つ目'],['牙','攻撃するもの。合図は牙の先。くすんだ象牙'],['くらやみのかたまり（ねぐら）','天井のない宙にある。黒い段から足首へ糸をのばす'],['呼び声のかすかな輪','暗い色で、目をこらすと見えるくらい']],
 pal:[['#444452','毛（くすんだ灰）','光らない。茶・青緑・紫の敵と分ける'],['#3c3040','翼の膜','毛より暗く、指の骨が一段明るい'],['#8e889c','星の模様','膜より明るい灰。合図の白よりずっと暗い'],['#b8ae98','牙','合図の白より暗い象牙'],['#060409','くらやみのかたまり','背景より暗い']]});
