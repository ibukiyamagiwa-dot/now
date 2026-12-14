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
 function btPose(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;const o=btIdle(t);R.key='idle';R.sdy=-btLift(e);R.posture=o;return o}
 /* ---- 登録（T132の形）。?new のときだけ（neu）。技は T157、パリィされ・ブレイク・やられは T158、出現・ひまなとき・撃破は T159 ----
    still：上下のゆれは骨組みの btIdlePP で出すので、ゲームの揺れ（idle）をかけない */
 defKind({is:isBT,neu:true,nat:true,noTint:true,still:true,dy:true,
  size:[BTW,BTHH],posture:btPose,
  draw:(B,e,R,posture,t)=>{const J=batFig(B,BTOX,BTFL,BTS,Object.assign({tint:e.tint||'n'},posture),t);batCall(B,J.mouth,t%48-2,-1);return J},
  /* 合図の場所：牙の先（資料集の cues。合図は攻撃するものに出す） */
  tip:(e,R,x,y)=>scr(R.J.tip,x,y,BTW,BTHH),star:(J,x,y)=>scr(J.head,x,y,BTW,BTHH),
  /* 床の影：高いほど小さい（資料集の影の幅） */
  shw:e=>{const R=st(e),a=R.posture?R.posture.btAlt:34;return Math.max(2,Math.round(9-a*.12))}});
});
