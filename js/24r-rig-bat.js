/* ===== 骨組み：夜のコウモリ（design/v2/bat.js。T156）。
   共有の部分（Buf・PDEF・joints・add・rot・dir・lerp・mixC など）と入口（render・on・tip など）は js/24r-rig.js。ここの名前は、ほかの骨組みのファイルと一つの入れ物（RIG の中）を分けあう（RIG.def）。
   ほかの骨組みのファイルの名前も使えるが、使うときはそのファイルの名前を grep で引く。 ===== */
RIG.def('bat',function(){
 /* ---- 夜のコウモリ（T075）：design/v2/bat.js の BTV・色・BTSTARS・batWing・batEar・batTrail・batFig・batCall・BT_FLY・btIdlePP をそのまま移したもの（下の「資料集から」の間。直すときは資料集を先に直して写し直す）。
   上の階から来た、目ではなく音で見るコウモリ。大きな頭と、頭より長い二本の耳。翼の膜に星の点。いまの紫の体（NSPR.bat1・bat2）と赤い目（EYE.bat）は使わない。目は細く閉じたまま光らない。
   資料集どおり k=1.5 で、ゲームの拡大はかけない（nat）。覚悟の段は BTV の毛と膜の色そのもので出すので、ゲームの段の色（nCol の tint）は重ねない。
   飛ぶ高さ（btAlt）と上下のゆれは骨組みが自分で持つ。ゲームの浮かせ（敵の fly＝12 と sin のゆれ）は、絵を下げて打ち消す（R.sdy。dy）。床の影はゲームの影（shw）で、高さに合わせて小さくする。
   ちがうのは、姿勢の入れ物の名前 P を Q にしたこと、資料集が PDEF に足していた姿勢の初めの値を BTPDEF に分けたこと、mix を mixC にしたこと、床の影を絵に描かないことだけ（台帳の P とぶつけない。CLAUDE.md の決まり⑤） ---- */
 const BTW=96,BTHH=84,BT_OX=4,BTOX=(BTW>>1)+BT_OX,BTFL=BTHH;
 const BTPDEF={btA0:-.3,btFlap:1,btAlt:32,btTilt:0,btEar:0,btEarB:0,btJaw:0,btFold:0,btBelly:0,btHd:0,btFs:0,btFoldF:-1};
 /* ---- 資料集から（design/v2/bat.js） ---- */
 const BTV={
  n:{lbl:'覚悟1 ふつう',name:'夜のコウモリ',fur:['#1a1a24','#2e2e3a','#444452','#5a5a68'],mem:['#2a2230','#3c3040','#504252'],star:'#8e889c',stars:6,hole:0,thread:0,eyes:2},
  r:{lbl:'覚悟2 赤い',name:'赤い夜のコウモリ',fur:['#2a1216','#46202a','#603038','#7a4048'],mem:['#30161e','#44222c','#5a3240'],star:'#7e5c66',stars:4,hole:0,thread:0,eyes:2},
  k:{lbl:'覚悟3 黒い',name:'黒い夜のコウモリ',fur:['#0e0e12','#1c1c22','#2c2c34','#3e3e48'],mem:['#18141c','#262028','#363040'],star:null,stars:6,hole:1,thread:1,eyes:2},
  v:{lbl:'覚悟4 紫の',name:'紫の夜のコウモリ',fur:['#16101f','#281e3c','#3c3056','#524470'],mem:['#22162e','#332446','#46345c'],star:null,stars:6,hole:1.6,thread:2,eyes:3}};
 const BTFANG=['#8e8676','#b8ae98']/* 牙：くすんだ象牙。合図の白より暗い */,BTEYE='#0a0610',BTEYE3='#7a3a50',BTMOUTH='#1a0a10',BTSHADOW='#15131b',BTCALL=['#3c3848','#2c2838'],BTTHR=['#0c0614','#22142e'];
 /* 星の模様：翼の面の上の場所（s＝翼の伸びる向き、c＝うしろへの向き）と大きさ。手で置いた、ばらばらの並び（格子にしない）。前の4つが赤い段でも残る */
 const BTSTARS=[[.66,.36,1],[.82,.3,.7],[.5,.66,1.2],[.74,.62,.8],[.36,.5,.7],[.58,.86,.9]];
 function batWing(B,sh,hip,a,k,V,far,fold,stars){const M=far?V.mem.map(c=>mixC(c,'#000000',.28)):V.mem,F=far?V.fur.map(c=>mixC(c,'#000000',.28)):V.fur;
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
   else if(V.star){B.set(c[0],c[1],V.star,2);if(r0>=.9)B.set(c[0]+1,c[1],mixC(V.star,M[1],.35),2);if(r0>=1.1)B.set(c[0],c[1]+1,mixC(V.star,M[1],.5),2)}}}
  return{el,wr,tips}}
 /* 耳：根元から先へ細る、大きな耳（頭より大きい。音で見る）。内側は暗いばら色 */
 function batEar(B,b,a,k,V,far){const F=far?V.fur.map(c=>mixC(c,'#000000',.35)):V.fur,L=10*k,W=1.45*k,n=dir(a+Math.PI/2,1);
  const tip=add(b,dir(a,L)),f0=add(b,[n[0]*W,n[1]*W]),b0=add(b,[-n[0]*W,-n[1]*W]),m1=add(add(b,dir(a,L*.5)),[n[0]*W*1.2,n[1]*W*1.2]),m2=add(add(b,dir(a,L*.62)),[-n[0]*W*.85,-n[1]*W*.85]);
  B.poly([f0,m1,tip,m2,b0],F[2],F[3],F[1],1);
  if(!far){const i0=add(b,dir(a,L*.16)),i1=add(b,dir(a,L*.8));B.line(i0[0],i0[1],i1[0],i1[1],'#7a5260',2);const i2=add(b,dir(a,L*.42));B.set(i2[0]+n[0],i2[1]+n[1],'#6a4650',2);
   /* 耳の縁の小さなきざみ（左右でそろえない） */const nk=add(add(b,dir(a,L*.7)),[n[0]*W*.9,n[1]*W*.9]);B.set(nk[0],nk[1],F[1],1)}
  return tip}
 /* 黒い段から：足首に、くらやみの黒い糸がからみつき、うしろへたなびく（ふり払えない）。紫の段で太く、本数が増える */
 function batTrail(B,feet,t,V,fy){const n=V.thread>1?2:1,L=V.thread>1?11:7;feet.forEach((f,fi)=>{for(let j=0;j<n;j++){for(let i=0;i<=L;i++){const u=i/L,w=Math.sin(u*Math.PI*1.4+t*.18+fi*1.7+j*2.1)*(1+u*1.4);B.set(f[0]+i*.9+j*1.2,Math.min(fy==null?999:fy,f[1]+i*.55+w),i%2?BTTHR[1]:BTTHR[0],2)}/* 床に落ちているときは、糸は床の上をはう */}})}
 function batFig(B,ox,oy,S,P0,T){const Q=Object.assign({},PDEF,BTPDEF,S.pose||{},P0||{}),k=S.k,V=BTV[Q.tint]||BTV.n,Fu=V.fur,t=T||0;
  const bx=ox+(Q.x||0)*k,by=oy-Q.btAlt,tl=Q.btTilt||0;
  const R=v=>{const r=rot([v[0]*k,v[1]*k],tl);return[bx+r[0],by+r[1]]};
  const A=ang=>ang+tl;
  /* 翼の向き：はばたき（btFlap）と、止めて掲げる向き（btA0）。向こうの翼は1Fおくれて、少し低い。btFs＝向こうの翼だけ前へ開く量 */
  const ph=Math.sin(t*Math.PI*2/20),aL=Q.btA0+Q.btFlap*1.45*ph,afL=Q.btA0+Q.btFlap*1.45*Math.sin((t-1.2)*Math.PI*2/20)+.12+Q.btFs;
  const a=A(aL),af=A(afL),c=[bx,by],hd=R([-2.1,-4.9]),sh=R([-.6,-2.4]),shF=R([.7,-3.1]),hip=R([1.8,3.8]);
  /* 床の影：高いほど小さい */
  /* 床の影（資料集の btShadow）は、ゲームの影（shw）で出す */
  /* 向こう側の翼と耳 */
  const fF=Q.btFoldF>=0?Q.btFoldF:Q.btFold;
  batWing(B,shF,R([2.2,3.2]),af,k,V,true,fF,false);
  const ha=A(Q.btHd||0),earL=-1.72-(Q.btEar*.9)+(Q.btEarB||0)*.3;
  const H=v=>add(hd,rot([v[0]*k,v[1]*k],ha));
  batEar(B,H([1.7,-1.7]),A(earL+.7+(Q.btHd||0)),k*.92,V,true);
  /* 足：小さなかぎ爪。指は曲げたまま、体の下にそろえる */
  const feet=[];for(const[dx,len]of[[.6,3.2],[1.9,2.8]]){const f0=R([dx,3.6]),f1=R([dx+1.1,3.6+len]);B.line(f0[0],f0[1],f1[0],f1[1],Fu[1],1);B.set(f1[0]-1,f1[1],Fu[0],1);feet.push(f1)}
  /* 胴：くすんだ灰の毛。飲んだぶん、腹が少しふくらむ */
  {const pts=[];for(let i=0;i<16;i++){const q=i/16*Math.PI*2,rx=3.2+(Math.cos(q)<0?Q.btBelly*.6:0),ry=4.4;pts.push(R([Math.cos(q)*rx,Math.sin(q)*ry]))}B.poly(pts,Fu[2],Fu[3],Fu[1],1)}
  for(const[x,y]of[[-2.2,-2.6],[-1.2,-3.4],[-2.8,-1.4],[.2,-3.9],[-1.8,-.4]]){const p=R([x,y]);B.set(p[0],p[1],Fu[3],2)}
  /* 手前の翼（頭より先に描く。翼を張っても顔はのぞく） */
  const w=batWing(B,sh,hip,a,k,V,false,Q.btFold,true);
  /* 頭：大きく（デフォルメ） */
  B.disc(hd[0],hd[1],3.4*k,Fu[2],Fu[3],Fu[1],1);
  /* 鼻づら：前へ短く。口（あご）は btJaw で開く */
  const jaw=Q.btJaw||0,hinge=H([-1.6,1.5]),lj=v=>add(hinge,rot([v[0]*k,v[1]*k],ha-jaw*.75));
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
  const etip=batEar(B,H([-.4,-2.6]),A(earL+(Q.btHd||0)),k,V,false);
  if(V.thread)batTrail(B,feet,t,V,oy);
  const J={k,c,hip,head:hd,neck:sh,fang,mouth:H([-5.2,.8]),tip:fang,hdF:H([-5.6,0]),ear:etip,wing:w.wr,front:H([-5.8,.3]),footF:[bx-3*k,oy],footB:[bx+3*k,oy],lean:-tl,P:Q};
  return J}
 /* 呼び声：口から前へ、暗い色のかすかな輪が広がって消える（目をこらすと見えるくらい）。d＝出てからのF */
 function batCall(B,p,d,dirx){if(d<0||d>=12)return;const r=2+d*1.3,c=d<5?BTCALL[0]:BTCALL[1];for(let i=-3;i<=3;i++){const q=i*.22,x=p[0]+dirx*Math.cos(q)*r,y=p[1]+Math.sin(q)*r;if((i+d)%2===0||Math.abs(i)<2)B.set(x,y,c,5)}}
 /* 飛ぶ：大きな耳を立て、頭を大きく前に出して、ゆっくり羽ばたく。手前の翼が上がるたびに、膜の星の模様が見える */
 const BT_FLY={btA0:-.3,btFlap:1,btAlt:34,btTilt:0,btEar:0,btJaw:0,btHd:0,btFold:0,btFs:0,x:0},
  /* かまえ：少し上へ退いて、羽ばたきを止める。向こうの翼はたたみ、手前の翼だけを斜め上へいっぱいに張って止める。膜の星の模様がいちばん大きく見える。耳を少し主人公へ向け、頭を下げて口を開く */
  BT_SPREAD={btA0:-.95,btFlap:0,btAlt:42,btTilt:.1,btEar:.3,btJaw:.9,btHd:-.25,btFold:0,btFoldF:1,btFs:0,x:-5},
  BT_SPREAD2=Object.assign({},BT_SPREAD,{btAlt:39,btTilt:.26}),/* 予兆の間は、翼を掲げたまま、ゆっくり沈むだけ（静） */
  BT_DIVE={btA0:.45,btFlap:0,btAlt:26,btTilt:-.95,btEar:1,btJaw:.1,btHd:.15,btFold:0,btFs:0,x:-24},/* 噛む：翼をひと打ちして、斜めに飛びこむ */
  BT_BACK={btA0:-.2,btFlap:1,btAlt:36,btTilt:-.05,btEar:.6,btJaw:0,btHd:0,btFold:0,btFs:0,x:-16,btBelly:.5};
 const btIdlePP=(Q,t)=>{/* ゆっくり上下にゆれる。耳はかわるがわる動いて、まわりの音をさがす。ときどき首をかしげて、耳をすます（くせ） */
  Q.btAlt+=Math.sin(t*Math.PI*2/48)*1.5;const d=t%48;Q.btEarB=d<10?Math.sin(d/10*Math.PI):0;
  const m=t%96;if(m>=60&&m<84){const u=Math.sin((m-60)/24*Math.PI);Q.btHd=(Q.btHd||0)+u*.32;Q.btEar=(Q.btEar||0)+u*.35}};
 /* ---- 資料集から（ここまで） ---- */
 const BTS={k:1.5,hk:1,lk:1,tk:1,pose:{}};
 const isBT=e=>!!e&&e.kind==='bat';
 /* 立ち絵（bt_idle）：資料集の BT_FLY に btIdlePP（48Fでゆっくり上下にゆれ、耳がかわるがわる動く。96Fごとに首をかしげて耳をすます） */
 const btIdle=t=>{const Q=Object.assign({},BT_FLY);btIdlePP(Q,t);return Q};
 /* ゲームの浮かせ（25-draw.js の idle：e.fly と sin のゆれ）を、絵を下げて打ち消す */
 const btLift=e=>(e.fly||0)+Math.round(Math.sin(G.anim*.12)*2);
 const BTBASE=Object.assign({},PDEF,BTPDEF,{x:0});
 function btKeyAt(ks,T){let a=ks[0],b=null;for(const k of ks){if(k.t<=T)a=k;if(k.t>=T){b=k;break}}const A=Object.assign({},BTBASE,a.p);if(!b||b===a)return A;
  const Bp=Object.assign({},BTBASE,b.p),u=(EZ[b.e||'io']||ease[b.e])(cl01((T-a.t)/(b.t-a.t))),o={};for(const k in Bp)o[k]=typeof A[k]==='number'&&typeof Bp[k]==='number'?A[k]+(Bp[k]-A[k])*u:(u<.5?A[k]:Bp[k]);return o}
 /* ---- 技（T157）：design/v2/bat.js の bt_bite（二度かみつく） ----
    時刻はゲームの撃から決める（いまのまま：構えに入って10Fで合図、合図から28Fで当たり、二撃目は【連撃の間】夜のコウモリ：二連撃＝42 のあと）。
    構え（6F）：少し上へ退いて羽ばたきを止め、向こうの翼をたたみ、手前の翼だけを斜め上へいっぱいに張って止める（BT_SPREAD）。予兆の28Fは翼を張ったまま沈むだけ（BT_SPREAD2。静）。
    当たりの6F前から翼をひと打ちして斜めに飛びこみ（BT_DIVE。動）、噛む。はばたいて退き（BT_BACK）、二撃目の合図までに同じ構えへ戻ってもう一度。最後は羽ばたきに戻る。
    合図は牙の先（一撃ごと。tip）。噛んだとき、体の前のはし（鼻先）は主人公の前のはしから BT_GAP 画素はなれる（重ねない）：
      ゲームの間合いは資料集のカードより遠いので、飛びこみの x はその差（BT_REACH）と、主人公の絵の前のはしまでの残り（BT_IN）だけ前へのばす。
      噛んだあと退く所（BT_BACK）は、その差の半分だけ前へ（カードの退き幅のままだと、二撃目の構えまでの4Fで間合いをもどしきれないため。→ 仮）。
    腹：噛んで吸ったとき（当たり。ゲームの吸血と同じ時）だけ、一撃ごとに少しふくらむ（資料集の btBelly .5 → 1）。羽ばたきに戻っても、ふくらんだまま残り、BT_BELLY_F で元に戻る（→ 仮） */
 const BT_DV=6,BT_GAP=2,BT_IN=10/* 間合いの差を詰めたあと、鼻先を主人公の頭の前のはし（立ち・構え）から BT_GAP 画素まで寄せる残り（ゲームの px。画面で測った） */,BT_BELLY_F=360;
 const BT_REACH=()=>(EX-HX-(92+BT_OX-26))/BTS.k/* 資料集のカードとゲームの間合いの差（k をかける前） */;
 function btPlan(L){const S=L.filter(q=>!q.cx&&!q.fake);if(!S.length)return null;const s1=S[0],s2=S[1],st0=s1.start,rc=BT_REACH(),ks=[];let last=-1e9;const put=(t,p,ez)=>{t=Math.max(t,last);ks.push({t,p,e:ez});last=t};
  const DIVE=Object.assign({},BT_DIVE,{x:BT_DIVE.x-rc-BT_IN/BTS.k}),BACK=Object.assign({},BT_BACK,{x:BT_BACK.x-rc*.5,btBelly:0});
  const up=Math.min(s1.cue,st0+6);put(st0,BT_FLY);put(up,BT_SPREAD,'out');
  const bite=(h,end)=>{put(h-BT_DV,BT_SPREAD2,'io');put(h,DIVE,'out');put(h+3,DIVE);put(h+end,BACK,'out')};
  bite(s1.impact,s2?10:14);
  if(s2){put(s2.cue,BT_SPREAD,'out');bite(s2.impact,14)}
  const hl=(s2||s1).impact;put(hl+32,BT_FLY,'io');
  return{S,st:st0,ks,back:hl+32}}
 /* ---- パリィされ・ブレイク・やられ（T158）：design/v2/bat.js の bt_pry・bt_brk・bt_rec・bt_hurt・bt_mhurt ----
    パリィされ：銀の剣の大きな音で、音で見る耳がつぶれる。小（一撃目）＝頭がはね上がり、耳がうしろへ伏せて、すぐ同じ構えに戻る。
      大（二撃目）＝頭ごとはね返され、耳を伏せたまま翼をばたつかせ、うしろへ転がるように落ちて、羽ばたき直して浮く。耳のふちから灰色の毛が舞う（大は多く）。
      はね返る所は、資料集の minX（−16）をゲームの間合いに直した所より前へは出ない（主人公に重ならない）。
    ブレイク：はね返されたあと、羽ばたきが止まって床まで落ち、手首と顔で床にはいつくばる。手前の翼だけがうしろへ半ば開いてときどきぴくりと動く。頭の上をうすい青の星（ゲームの星）。
    立て直し（bt_rec）：ブレイクが解けたとき（ゲームでは、主人公の斬りかかりが終わった時）、手前の翼を強くひと打ちして床のほこりを舞わせ、いつもの高さまで一気に飛び上がる（6F、少し行き過ぎて戻る）。
    やられ：体がくるりとうしろへ回り、翼がちぢこまって羽ばたきが止まり、耳が伏せる。二太刀目でうしろへ大きく押し上げられる。灰色の毛が舞う（光らない）。主人公は跳んで斬る（RIG.heroLift。絵だけ）。
    まほうのやられ：張った翼のうすい膜に光が透けて、膜が光り、指の骨が黒く浮かぶ。翼で頭を包みこんでちぢこまって少し落ち、羽ばたき直す。
      頭上のすき間と光の一筋は、ゲームでは主人公のまほうの絵が来るので描かない（鉄の守り手と同じ）。膜の光の色は、まほうの色に合わせた（→ 仮） */
 const BT_FLOOR={btA0:-.4,btFlap:0,btAlt:6,btTilt:-.9,btEar:-1.4,btEarB:0,btJaw:.3,btHd:.5,btFold:.3,btFoldF:1,btFs:0,x:-10};
 const btH=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
 function batFur(B,p,d,n,sd,col){if(d<0||d>=24)return;for(let i=0;i<n;i++){const h=btH(i,sd),x=p[0]+2+(h-.3)*d*.9+Math.sin(d*.3+i*2)*1.2,y=p[1]-2+d*(.25+h*.25)-Math.max(0,4-d)*.6;if(y<BTFL-1)B.set(x,y,col[(i%2)+1],5)}}
 const btKitP=(kind,S0)=>kind==='s'?{btTilt:(S0.btTilt||0)+.75,btHd:.3,btEar:-1.2,btJaw:.15,btA0:-1.3,btFlap:0,btFold:0,btFoldF:.6,btAlt:(S0.btAlt||0)+4,x:(S0.x||0)+5}
  :{btTilt:1.05,btHd:.3,btEar:-1.6,btJaw:.45,btA0:-1.9,btFlap:.55,btFold:.1,btFoldF:0,btAlt:(S0.btAlt||0)-7,x:(S0.x||0)+12};
 const BT_MINX=()=>-16-BT_REACH()-BT_IN/BTS.k;
 const BTBRK=t=>Object.assign({},BTBASE,BT_FLOOR,{btA0:BT_FLOOR.btA0+Math.sin(t*.11)*.06+(t%70<6?-.18*Math.sin((t%70)/6*Math.PI):0),btJaw:.25+Math.sin(t*.07)*.05});
 const BT_BRK_AT=4,BT_SNAP=6,BT_REC=14;
 const BT_MS=4,BTOPEN=Object.assign({},BTBASE,BT_FLY,{btFlap:0,btA0:-1.15,btFoldF:0,btEar:-.6,btHd:-.35,btTilt:.08}),BTWRAP=Object.assign({},BTBASE,BT_FLY,{btFlap:0,btA0:1.2,btFold:.75,btFoldF:1,btEar:-1.5,btHd:.4,btTilt:.25,btAlt:22,x:2});
 const BT_MH_KS=[{t:0,p:BTOPEN},{t:BT_MS+2,p:BTOPEN},{t:BT_MS+12,p:BTWRAP,e:'in'},{t:BT_MS+22,p:BTWRAP},{t:BT_MS+38,p:Object.assign({},BTBASE,BT_FLY),e:'out'}],BT_MH_LEN=BT_MS+38;
 const BTMCOL=[['#7fe3ff','#e8fbff'],['#7fe3ff','#e8fbff'],['#ffe14a','#fff8d0'],['#ff9a3a','#fff3b0']]/* 段の色（T083 で 1 ひかり・2 かみなり・3 ほのお） */;
 /* 膜が光に透ける：膜の色がまほうの色になり、指の骨（膜より一段明るい線）が黒く浮かぶ（資料集の bt_mhurt の fx） */
 function btGlow(B,V,d,lv){const u=d<BT_MS?1:1-(d-BT_MS)/8,M0=V.mem,C=BTMCOL[lv]||BTMCOL[3];
  for(let i=0;i<B.c.length;i++){const c=B.c[i];if(!c)continue;const x=i%B.w,y=(i/B.w)|0;if(B.t[i]===1&&(c===M0[1]||c===M0[0])){if(d<BT_MS||btH(x,y)<u)B.c[i]=d<2?'#ffffff':(x+y)&1?C[1]:C[0]}else if(B.t[i]===2&&c===M0[2]){if(d<BT_MS||btH(x,y)<u)B.c[i]='#14101c'}}}
 /* ---- 出現・ひまなとき・撃破（T159）：design/v2/bat.js の bt_enter・bt_bored・bt_down ----
    出現：右上の外から、翼を張ったまま急降下で飛びこみ、少し行き過ぎて羽ばたいて浮く。呼び声を一つ出すと、主人公の体からだけ暗い返り音が返り、耳がぴんと主人公へ向いて首をかしげる（120F）。
      資料集のカードの始めの位置は、ゲームの画面ではまだ見えるので、画面の右上の外から入るように、飛びこみの14Fのあいだだけ画面でずらす（BT_EN_OFF。→ 仮）。
    ひまなとき：羽ばたいたまま高く上がって頭を上へ向け、上へ呼び声を二つ出すが、どの輪も6Fで消えて返らず、元の高さへ降りる（140F）。
    撃破（「くらやみに溶かす」）：くるりと回って床へ落ち、閃光。体は翼の先から黒い糸にほどけて消え、星の点だけが宙に残って一つずつ消える。最後の呼び声は返らない。床に灰色の毛が数本残る。
      撃破の時間は、資料集の96Fを、ゲームの撃破の長さにのばして写す（鉄の守り手と同じ）。閃光は資料集のかけらの時刻（10F）。芯のかけらは ko2.js の KOMAT.bt */
 const BT_EC=40,BT_EE=BT_EC+14,BT_ES=BT_EE+6,BT_ENTER_LEN=120,BT_EN_OFF=[40,-56]/* 出現の始めに画面でずらす量（右・上。画面の外から入る） */;
 const BTF=p=>Object.assign({},BT_FLY,p);
 const BT_ENTER_KS=[{t:0,p:{btA0:.25,btFlap:0,btAlt:72,btTilt:-.55,btEar:-.6,btHd:.1,btFold:.15,btFoldF:.4,x:40}},{t:14,p:{btA0:.1,btFlap:0,btAlt:22,btTilt:-.5,btEar:-.4,btHd:.1,btFold:0,btFoldF:0,x:-6},e:'in'},
  {t:22,p:BTF({btAlt:40,btTilt:.18,x:-3}),e:'out'},{t:32,p:BT_FLY,e:'io'},{t:BT_ES,p:BT_FLY},{t:BT_ES+3,p:BTF({btEar:1.1,btHd:.3}),e:'out'},{t:BT_ES+26,p:BTF({btEar:1,btHd:.28})},{t:BT_ES+40,p:BT_FLY,e:'io'},{t:BT_ENTER_LEN,p:BT_FLY}];
 function btEnterPose(t){const o=btKeyAt(BT_ENTER_KS,t);if(t>=32)o.btAlt+=Math.sin((t-32)*Math.PI*2/48)*1.5;if(t>=BT_ES+40)btIdlePP(o,t-BT_ES-40);return o}
 const BT_BU=24,BT_BC=[30,52],BT_BD=96,BT_BORED_LEN=140,BTHI=BTF({btAlt:48,btHd:.55,btEar:-.35,btTilt:.04});
 const BT_BORED_KS=[{t:0,p:BT_FLY},{t:BT_BU,p:BTHI,e:'io'},{t:BT_BC[1]+16,p:BTHI},{t:BT_BC[1]+24,p:Object.assign({},BTHI,{btEar:.2,btHd:.35})},{t:BT_BD,p:BTF({btAlt:40,btHd:.15}),e:'io'},{t:124,p:BT_FLY,e:'io'},{t:BT_BORED_LEN,p:BT_FLY}];
 function btBoredPose(t){const o=btKeyAt(BT_BORED_KS,t);o.btAlt+=Math.sin(t*Math.PI*2/48)*1.2;const d=t%48;o.btEarB=d<10?Math.sin(d/10*Math.PI)*.6:0;return o}
 /* 上への呼び声：半分も広がらずに消える（くらやみに吸われる） */
 function batCallUp(B,p,d){if(d<0||d>=6)return;const r=2+d*1.3,c=d<3?BTCALL[0]:BTCALL[1];for(let i=-3;i<=3;i++){const q=i*.24,x=p[0]+Math.sin(q)*r-d*.4,y=p[1]-Math.cos(q)*r;if((i+d)%2===0||Math.abs(i)<2)B.set(x,y,c,5)}}
 const BT_DF=10,BT_D0=14,BT_D1=46,BT_CL=36,BT_SF=50,BT_DOWN_SRC=96,BT_FLASH=10,BT_FLASH_Y=10;
 const BTDOWN=Object.assign({},BT_FLOOR,{btA0:-.25,btFold:.25,btJaw:.5,btEar:-1.6,x:-4});
 const BT_DOWN_KS=[{t:0,p:BTF({btFlap:0,btA0:-1.3,btEar:-1.2})},{t:3,p:BTF({btFlap:0,btA0:-1.8,btTilt:.7,btEar:-1.5,btHd:-.4,btAlt:38,x:3}),e:'out'},{t:BT_DF,p:BTDOWN,e:'in'},{t:BT_DF+3,p:Object.assign({},BTDOWN,{btAlt:7.5}),e:'out'},{t:BT_DF+7,p:BTDOWN,e:'in'},{t:BT_DOWN_SRC,p:BTDOWN}];
 const KOBT={frag:['#444452','#3c3040','#5a5a68','#2a2a34'],smoke:['#2e2e3a','#3c3c48']};
 const btDownT=(e,d)=>Math.min(BT_DOWN_SRC,Math.round(Math.max(0,d)*BT_DOWN_SRC/downLen(e)));
 /* くらやみに溶かす（資料集の bt_down の fx）：ほどける前線が、体のまん中からの距離で、外（翼の先）から内（頭と胴）へ進む */
 function btDownFx(B,J,t,V){const c=J.c;
  if(t>=BT_D0){const u=ease.io(cl01((t-BT_D0)/(BT_D1-BT_D0))),R=34*(1-u)-6,stars=[];
   for(let i=0;i<B.c.length;i++){const col=B.c[i];if(!col||(B.t[i]!==1&&B.t[i]!==2))continue;const x=i%B.w,y=(i/B.w)|0;
    if(V.star&&col===V.star&&B.t[i]===2)stars.push([x,y]);
    const d=Math.hypot(x+.5-c[0],y+.5-c[1])+btH(x,y)*4;
    if(d>R+2){B.c[i]=0;B.t[i]=0}else if(d>R-1){B.c[i]=(x+y)&1?BTTHR[0]:BTTHR[1];
     if(btH(x,y+t)<.12&&y<BTFL-1)for(let k=1;k<=3+((x+t)%3);k++)B.set(x+k*.7,y-k,k%2?BTTHR[1]:BTTHR[0],5)}}
   stars.sort((a,b)=>b[0]-a[0]).forEach((q,n)=>{if(t<BT_SF+n*6)B.set(q[0],q[1],V.star,2)});
   if(u>.5)for(let n=0;n<4;n++)B.set(c[0]-6+n*4+(n%2),BTFL-1-(n===2?1:0),V.fur[n%2?2:1],2);
   batCall(B,J.mouth,(t-BT_CL)*1.5,-1)}}
 /* 返ってきた呼び声（出現）：主人公の体から、さらに暗く小さな輪がコウモリのほうへ。主人公は骨組みの絵の外なので、画面に描く */
 function btEcho(d){if(d<0||d>=8)return;const cx=HX+7,cy=FLOOR-15,r=2+d*.9;for(let i=-2;i<=2;i++){const q=i*.3;if((i+d)%2===0||i===0)px(cx+Math.cos(q)*r,cy+Math.sin(q)*r,BTCALL[1])}}
 const btOut=(R,o,e,ox,oy)=>{R.sdy=-btLift(e)-(oy||0)/* oy は負で上 */;R.sdx=Math.round((o.x||0)*BTS.k)+(ox||0);const Q=Object.assign({},o);Q.x=0;R.posture=Q;return Q};
 function btPose(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;
  R.rx=R.rx||[];R.hurt=R.hurt||[];R.seen=R.seen||new WeakSet();
  R.enterT=R.boredT=R.downT=null;
  /* 撃破・出現は資料集のキーのまま（弾かれ・斬られを重ねない）。撃破は、倒れる前の姿勢から4Fでつなぐ */
  if(G.ko){let o;if(G.ko.down0!=null){R.downT=btDownT(e,koDownD());if(R.koFrom==null)R.koFrom=R.prev||Object.assign({},BTBASE,btIdle(t));o=btKeyAt(BT_DOWN_KS,R.downT);if(R.downT<4)o=mixP(R.koFrom,o,ease.out(cl01(R.downT/4)))}else o=R.prev||Object.assign({},BTBASE,btIdle(t));R.key='ko';R.prev=o;return btOut(R,o,e)}
  R.koFrom=null;
  if(G.state==='enter'&&G.enter&&G.enter.rig){R.enterT=G.enter.t;const o=btEnterPose(R.enterT),u=ease.in(cl01(R.enterT/14));R.key='enter';R.prev=o;R.from=null;R.brk=!!e.broken;return btOut(R,o,e,Math.round(BT_EN_OFF[0]*(1-u)),Math.round(BT_EN_OFF[1]*(1-u)))}
  /* ブレイクが解けた（ゲームでは、主人公の斬りかかりが終わった時）：羽ばたいて飛び上がる（bt_rec） */
  const brk=!!e.broken;if(R.brk&&!brk&&!G.ko)R.recAt=t;R.brk=brk;
  if(G.state==='enemy'&&G.en===e&&G.strikes&&R.btL!==G.strikes){R.btL=G.strikes;R.pl=btPlan(G.strikes)}
  const inTurn=G.state==='enemy'&&G.en===e&&R.btL===G.strikes;if(inTurn)R.base=t-G.et;
  const pl=R.pl,T=pl?t-R.base:0;let o,key;
  /* 噛んで吸った（ゲームの吸血と同じ：撃が当たった） */
  if(pl)for(const s of pl.S)if(s.done&&!s.res&&!s.cx&&!s.btFed&&G.et>=s.impact&&inTurn){s.btFed=1;R.fed=Math.min(1,(R.fedV||0)+.5);R.fedAt=t;R.fedV=R.fed}
  /* 番の途中で撃が取り消された（ブレイクなど）ときは、その撃へは飛びこまない（羽ばたきへ戻る。ブレイクの形は T158） */
  const cut=pl&&pl.S.some(s=>s.cx&&T<s.impact+3);
  const rec=R.recAt!=null&&t-R.recAt<BT_REC;
  if(brk){key='brk'}
  /* 立て直しの飛び上がり（6F）は、すぐ次の番の技が始まっても先に見せる */
  else if(rec&&t-R.recAt<BT_SNAP){key='rec'}
  else if(pl&&!cut&&T>=pl.ks[0].t&&T<pl.back){key='atk';o=btKeyAt(pl.ks,T);/* はばたく間は、ひと打ちごとに体が上下する（資料集の pp） */const ph=Math.sin(T*Math.PI*2/12);if(o.btFlap>.3)o.btAlt-=ph*1.2*o.btFlap}
  else if(rec){key='rec'}
  else if(G.bored&&G.state==='cmd'&&e===G.en){key='bored';R.boredT=t-G.bored.at;o=btBoredPose(R.boredT)}
  else{key='idle';o=Object.assign({},BTBASE,btIdle(t))}
  if(key==='rec'){const d=t-R.recAt;o=Object.assign({},BTBASE,btIdle(t));if(d<BT_SNAP){const A=R.recFrom||BTBRK(t),u=ease.back(d/BT_SNAP);for(const k in o)if(typeof o[k]==='number'&&typeof A[k]==='number')o[k]=A[k]+(o[k]-A[k])*u}}
  if(key!=='atk'&&key!=='brk'&&!inTurn)R.pl=null;
  /* 形の変わり目は6Fでつなぐ（取り消しで技の途中から羽ばたきへ戻るときなど）。ブレイクは、崩れた時の姿勢から下で落とす。立て直しは自分でつなぐ */
  if(key!==R.key){R.from=R.prev;R.at=t}
  if(key==='brk')o=Object.assign({},R.from||BTBASE);
  else if(key!=='rec'&&R.from&&t-R.at<6){const u=ease.io(cl01((t-R.at)/6)),A=R.from;for(const k in o)if(typeof o[k]==='number'&&typeof A[k]==='number')o[k]=A[k]+(o[k]-A[k])*u}
  /* 腹のふくらみ：吸った所から4Fでふくらみ、BT_BELLY_F でしぼむ */
  if(R.fedAt!=null){const d=t-R.fedAt,v=R.fedV*(d<4?ease.out(d/4):d<BT_BELLY_F?1:Math.max(0,1-(d-BT_BELLY_F)/60));o.btBelly=Math.max(o.btBelly||0,v);if(d>BT_BELLY_F+60){R.fedAt=null;R.fedV=0}}
  /* パリィされ（bt_pry）：弾かれた瞬間の姿勢（技のキーの撃の時刻）から、小か大の形へ。一撃目は小、二撃目（最後）か、それでブレイクしたときは大 */
  if(G.state==='enemy'&&G.en===e&&G.strikes){const L=G.strikes.filter(q=>!q.fake&&!q.cx);for(const q of G.strikes){if(q.done&&q.res==='parry'&&!q.cx&&!q.fake&&!R.seen.has(q)){R.seen.add(q);
   const kind=q===L[L.length-1]||brk?'b':'s',PS=pl?btKeyAt(pl.ks,q.impact):Object.assign({},BTBASE,BT_FLY),mn=BT_MINX();if(PS.x!=null&&PS.x<mn)PS.x=mn;R.rx.push({at:t-Math.max(0,G.et-q.impact),kind,T:Object.assign({},PS,btKitP(kind,PS))})}}}
  R.rx=R.rx.filter(r=>t-r.at<STOP+60);
  for(const r of R.rx){const d=t-r.at,w=key==='brk'&&d>=0?Math.min(1,(d+1)/4):pryW(r,d);if(w>0)for(const k in r.T)if(typeof r.T[k]==='number'){const a=o[k]==null?0:o[k];o[k]=a+(r.T[k]-a)*w}
   if(d>=0&&key==='atk'&&r.kind==='b')o.x=Math.max(o.x||0,r.T.x)/* 大ではね返されたあと、主人公の方へ戻らない */;if(d>=0&&d<STOP)o.x=(o.x||0)+((t&1)?1:-1)*(r.kind==='b'?2:1.4)*(1-d/STOP)}
  /* ブレイク（bt_brk）：はね返されたあと、止まりの4F後から16Fで、羽ばたきが止まって床へ落ち、はいつくばる */
  if(key==='brk'){const r=R.rx.length?R.rx[R.rx.length-1]:null,T0=(r?r.at:R.at)+STOP+BT_BRK_AT,u=ease.io(cl01((t-T0)/16));if(u>0){const Bp=BTBRK(t);for(const k in Bp)if(typeof Bp[k]==='number'){const a=o[k]==null?0:o[k];o[k]=a+(Bp[k]-a)*u}}}
  /* やられ：斬られたら bt_hurt、ブレイク中は bt_rec の押され方、まほうで受けたら bt_mhurt。パリィで敵に入る傷（ゲームの e.hurt）は、パリィされの絵で見せるので数えない */
  if(e.hurt>0&&!R.lastHurt&&G.state!=='enemy'){const pv=R.hurt[R.hurt.length-1],two=!!pv&&t-pv.at<30,mag=!!(G.act&&G.act.n===2);R.hurt.push({at:t,two,mag,lv:mag?G.act.lv:0,brk})}R.lastHurt=e.hurt;
  R.hurt=R.hurt.filter(h=>t-h.at<BT_MH_LEN+2);R.mag=null;
  {let A=0,Bk=0;for(const h of R.hurt){const d=t-h.at;
    if(h.mag&&!h.brk&&key!=='brk'){if(d<BT_MH_LEN){const x=o.x||0,M=btKeyAt(BT_MH_KS,d),w=d<2?(d+1)/2:d>BT_MH_LEN-8?(BT_MH_LEN-d)/8:1;for(const k in M)if(typeof M[k]==='number'&&k!=='x'){const a=o[k]==null?0:o[k];o[k]=a+(M[k]-a)*w}o.x=x+(M.x||0)*w;if(d<BT_MS)o.x+=((t&1)?1:-1)*(1-d/BT_MS);R.mag={d,lv:h.lv}}continue}
    if(h.two)Bk=Math.max(Bk,kb(d,9));else A=Math.max(A,kb(d,6))}
   const m=Math.max(A,Bk);if(m>0){if(key==='brk'){o.x=(o.x||0)+1.5*A+2.5*Bk;o.btHd=(o.btHd||0)-.25*m;o.btA0=(o.btA0||0)-.35*Bk}
    else{o.x=(o.x||0)+2*A+4*Bk;o.btTilt=(o.btTilt||0)+.35*A+.7*Bk;o.btEar=(o.btEar||0)-1.3*m;o.btHd=(o.btHd||0)+.15*m;o.btAlt=(o.btAlt||0)+3*Bk;o.btFlap=(o.btFlap==null?1:o.btFlap)*(1-m*.9);o.btA0=lerp(o.btA0==null?-.3:o.btA0,-1.4,m*.7);o.btFoldF=lerp(o.btFoldF==null?-1:o.btFoldF,.8,m)}}
   R.hA=A;R.hB=Bk}
  if(key==='brk')R.recFrom=Object.assign({},o);
  R.prev=Object.assign({},o);
  R.key=key;R.T=T;return btOut(R,o,e)}
 /* 飛びこみの跡（資料集の fx）：翼のふちから、うしろへ短い線（光らない）。呼び声は構えに入る時と、二撃目の構えに戻る時 */
 function btFx(B,J,R){if(R.key!=='atk'||!R.pl)return;const T=R.T,pl=R.pl,st0=pl.st;batCall(B,J.mouth,T-st0-2,-1);if(pl.S[1])batCall(B,J.mouth,T-(pl.S[1].cue-1),-1);
  for(const s of pl.S){const d=T-(s.impact-3);if(d>=0&&d<4)for(let i=0;i<6;i++){B.set(J.wing[0]+4+i*1.8,J.wing[1]-2+i*.6,i<2?'#5a5866':'#3e3c4a',4);B.set(J.c[0]+5+i*1.8,J.c[1]-1+i*.5,'#3e3c4a',4)}}}
 /* パリィされ・ブレイク・やられの粒（T158）：耳のふちから抜けた毛、立て直しの床のほこり、斬られて舞う毛、膜が光に透ける */
 function btFx2(B,J,R,e,t){const V=BTV[e.tint||'n']||BTV.n;
  for(const r of R.rx)batFur(B,J.ear,t-r.at-STOP+4,r.kind==='b'?5:2,r.kind==='b'?4:3,V.fur);
  if(R.key==='rec'){const d=t-R.recAt;if(d>=0&&d<12)for(let i=0;i<7;i++){const h=btH(i,17),x=J.c[0]-10+i*3.4+(h-.5)*d,y=BTFL-1-d*(.3+h*.4);if(y<BTFL)B.set(x,y,i%2?'#3a3644':'#4a4654',5)}}
  for(const h of R.hurt){const d=t-h.at;if(h.mag){if(d>=BT_MS&&d<BT_MS+20)batFur(B,J.c,d-BT_MS,4,13,V.fur);continue}batFur(B,[J.c[0]-6,J.c[1]-2],d,h.two?4:3,h.two?9:5,V.fur)}
  if(R.mag&&R.mag.d<BT_MS+8)btGlow(B,V,R.mag.d,R.mag.lv)}
 /* ---- 登録（T132の形）。T159 で ?new なしでも新しい絵にした（neu を外した）。技は T157（act）、パリィされ・ブレイク・やられは T158（own・heroLift・star）、出現・ひまなとき・撃破は T159 ----
    still：上下のゆれは骨組みの btIdlePP で出すので、ゲームの揺れ（idle）をかけない */
 defKind({is:isBT,nat:true,noTint:true,act:true,own:true,dx:true,still:true,dy:true,/* 飛びこみは骨組みの x で飛ぶので、ゲームの寄せは重ねない */slide:()=>0,
  size:[BTW,BTHH],posture:btPose,
  draw:(B,e,R,posture,t)=>{const J=batFig(B,BTOX,BTFL,BTS,Object.assign({tint:e.tint||'n'},posture),t),V=BTV[e.tint]||BTV.n;
   if(R.downT!=null){btDownFx(B,J,R.downT,V);return J}
   if(R.enterT!=null){const E=R.enterT;batCall(B,J.mouth,E-BT_EC,-1);const d=E-10;if(d>=0&&d<5)for(let i=0;i<6;i++)B.set(J.wing[0]+4+i*1.8,J.wing[1]-3-i*.9,i<2?'#5a5866':'#3e3c4a',4);return J}
   if(R.key==='atk')btFx(B,J,R);else if(R.key==='idle')batCall(B,J.mouth,t%48-2,-1);else if(R.boredT!=null)for(const c of BT_BC)batCallUp(B,[J.mouth[0]+1,J.mouth[1]-2],R.boredT-c);btFx2(B,J,R,e,t);return J},
  /* 合図の場所：牙の先（資料集の cues。合図は攻撃するものに出す） */
  tip:(e,R,x,y)=>scr(R.J.tip,x,y,BTW,BTHH),/* ブレイクの星：頭の上（資料集の star） */star:(J,x,y)=>scr(add(J.head,[3,-10]),x,y,BTW,BTHH),
  /* やられで主人公が跳んで斬る高さ（資料集の lift 14。床に落ちたブレイク中は跳ばない） */heroLift:e=>e.broken?0:14,
  fx:(e,x,y)=>{const R=st(e);if(R.enterT!=null)btEcho(R.enterT-BT_EE);return tip(e,x,y)},
  down:e=>({len:downLen(e),flash:BT_FLASH,y:BT_FLASH_Y,mat:KOBT}),
  bored:()=>({len:BT_BORED_LEN,taps:[]}),
  enter:()=>BT_ENTER_LEN,
  /* 床の影：高いほど小さい（資料集の影の幅） */
  shw:e=>{const R=st(e),a=R.posture?R.posture.btAlt:34;return Math.max(2,Math.round(9-a*.12))}});
});
