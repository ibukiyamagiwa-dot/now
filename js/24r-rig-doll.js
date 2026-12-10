/* ===== 骨組み：からくり人形・大からくり人形（design/v2/doll.js。T099・T100）。
   共有の部分（Buf・knight・st・mixP など）と入口（render・on・tip など）は js/24r-rig.js。ここの名前は、ほかの骨組みのファイルと一つの入れ物（RIG の中）を分けあう（RIG.def で登録し、読みこみ終わりに一つにまとめる。T129）。
   ほかの骨組みのファイルの名前も使えるが、使うときはそのファイルの名前を grep で引く。 ===== */
RIG.def('doll',function(){
 /* からくりの撃破の芯：最後の一撃の8F後に閃光、かけらは木くずと真鍮の歯（3つに1つは歯車。ko2.js の dl、F＝[8,18]） */
 const KODL={frag:['#6a4a2e','#4a3220','#806428','#3a2818'],smoke:['#5a4630','#6e5a40'],gear:true},DL_FLASH=8,DL_FLASH_Y=18;
 /* ---- からくり人形・大からくり人形（design/v2/doll.js の SPEC.doll・SPEC.dollM・DLV・dlFig。T013） ----
    2体ともからくり人形の大きさ（k=.8）で描く。大からくり人形の1.25倍は、ゲームがキャンバスごと拡大する（EN の sc）ので、資料集の k=1 と同じ大きさになる。
    木と真鍮の人形。門番の兜をまねた木の面、背中にぜんまいの鍵、胸にランプ四つ（目盛りで合図ではない。光らせない）、空洞の腹に歯車。刃は光らない */
 const DLV={n:{wood:['#4a3020','#7a5434','#a07448','#c09060'],mask:['#5e4228','#9a7a52','#c4a272'],stain:0,eyes:0},
  r:{wood:['#4a2a1e','#7a4632','#9a6044','#b47a58'],mask:['#5e3a28','#94664c','#b88a66'],stain:1,eyes:0},
  k:{wood:['#1e1614','#3a2c24','#544034','#6a5444'],mask:['#2a201a','#4e3e30','#6a5644'],stain:2,eyes:1},
  v:{wood:['#1e1624','#3a2c44','#544060','#6a5478'],mask:['#2a2032','#4e3e5a','#6a5678'],stain:2,eyes:3}};
 /* 真鍮はくすませる（合図の金と分ける）。ランプは【ランプの消えた色】【ランプの灯った色】（大の2×2の左上だけ明るい） */
 const DLBR=['#4e3c18','#806428','#a88a40'],DLHOLE='#1a100c',DLLAMP=['#3a2418','#b8642c','#d88a48'],DLSTEEL=['#6a7084','#b4b8c4','#dcdfe6'],DLEYE='#7a3a50',DLMUD=['#140c18','#22142e','#3a2048'];
 /* 刃：腕の先に直にはめこんだ刃（手首で折れない）。必ず黒で縁どる */
 function dlBlade(B,hd,ang,len,k){const u=dir(ang,1),n=[-u[1],u[0]],Pt=(a,b)=>[hd[0]+u[0]*a+n[0]*b,hd[1]+u[1]*a+n[1]*b],w=1.1*k;
  B.poly([Pt(0,-w-1),Pt(len*.88,-w*.8-1),Pt(len+1.5,0),Pt(len*.88,w*.8+1),Pt(0,w+1)],OUT,null,null,1);B.poly([Pt(.5*k,-w),Pt(len*.88,-w*.8),Pt(len,0),Pt(len*.88,w*.8),Pt(.5*k,w)],DLSTEEL[1],DLSTEEL[2],DLSTEEL[0]);
  B.thick(Pt(-.6*k,-1.6*k),Pt(-.6*k,1.6*k),.8*k,DLBR[1],DLBR[2],DLBR[0]);return Pt(len,0)}
 const dlJoint=(B,p,r,front)=>{B.disc(p[0],p[1],r,front?DLBR[1]:DLBR[0],front?DLBR[2]:DLBR[1],DLBR[0])};
 function dlLimb(B,a,b,r,Wd,front){B.thick(lerpP(a,b,.12),lerpP(a,b,.88),r,front?Wd[1]:Wd[0],front?Wd[2]:Wd[1],Wd[0])}
 function dlFoot(B,ft,k,Wd,front){B.poly([[ft[0]-4.6*k,ft[1]],[ft[0]+2*k,ft[1]],[ft[0]+2*k,ft[1]-2.6*k],[ft[0]-3.4*k,ft[1]-2.6*k]],front?Wd[1]:Wd[0],front?Wd[2]:Wd[1],Wd[0])}
 /* ぜんまいの鍵：背中から真鍮の軸、先に輪（ぬしの鍵の柄と同じ輪）。輪は軸のまわりを回るので、回るにつれて縦につぶれて見える */
 function dlKeyDraw(B,T0,k,ph){const a=T0([5*k,-12.6*k]),b=T0([7.6*k,-13*k]);B.thick(a,b,.7*k,DLBR[1],DLBR[2],DLBR[0]);B.disc(b[0],b[1],1*k,DLBR[1],DLBR[2],DLBR[0]);
  const c=T0([9.9*k,-13.4*k]),u=sub(b,a),L=Math.hypot(u[0],u[1])||1,ax=[u[0]/L,u[1]/L],up=[ax[1],-ax[0]],r=2.2*k,cs=Math.cos(ph),pts=[];
  for(let i=0;i<=24;i++){const t=i/24*TAU,x=Math.cos(t)*r,y=Math.sin(t)*r*cs;pts.push([c[0]+ax[0]*x+up[0]*y,c[1]+ax[1]*x+up[1]*y])}
  for(let i=0;i<24;i++)B.thick(pts[i],pts[i+1],.6*k,DLBR[1],DLBR[2],DLBR[0]);
  const s=Math.sin(ph)>0?1:-1;B.set(c[0]+up[0]*r*cs,c[1]+up[1]*r*cs,s>0?DLBR[2]:DLBR[0],1)}
 /* 木の面：門番の筒形の兜のまね。目の切れ込みは彫っただけで奥は空っぽ、途中で一段ずれる。face＝首が真後ろへ回る（0〜1） */
 function dlMask(B,Hh,V,face){const M=V.mask,F=x=>lerp(x,-x,face);
  B.poly([Hh([-4.3,4.2]),Hh([4.3,4.2]),Hh([4.3,-4.2]),Hh([3.6,-4.8]),Hh([-3.6,-4.8]),Hh([-4.3,-4.2])],M[1],M[2],M[0]);
  for(let x=-4;x<=4;x+=.5){if(hs(Math.round(x*2),5)<.25)continue;B.set(...Hh([x,-3.4]),DLBR[1],2)}
  for(let x=-4.2;x<=1.2;x+=.5)B.set(...Hh([F(x),x<-1.6?-.4:.1]),OUT,2);for(let y=-2;y<=2.6;y+=.5)B.set(...Hh([F(-1.6),y]),OUT,2);
  for(let y=-4;y<=3.6;y+=.5)B.set(...Hh([F(2.8),y]),M[0],2);
  if(V.eyes>=1&&face<.5){const E=V.eyes>=3?[-3.4,-2.4,-.6]:[-2.6];for(const x of E)B.set(...Hh([x,x<-1.6?-.4:.1]),DLEYE,2)}}
 /* 胴：骨盤の箱・空洞の腹（歯車）・胸の箱（ランプ四つ） */
 function dlTorso(B,T0,k,Wd,Q,T,big){const tk=PRO.tk,Qv=v=>T0([v[0],v[1]*(v[1]<0?tk:1)]);
  B.poly([Qv([-3*k,-1*k]),Qv([3*k,-1*k]),Qv([3*k,-6.4*k]),Qv([-3*k,-6.4*k])],DLHOLE,DLHOLE,DLHOLE);
  B.thick(Qv([.6*k,-.5*k]),Qv([.6*k,-6.5*k]),.55*k,DLBR[0],DLBR[1],DLBR[0]);
  const g=Qv([-.4*k,-3.6*k]),ga=T*.08*(Q.dlGear==null?1:Q.dlGear);B.disc(g[0],g[1],1.9*k,DLBR[1],DLBR[2],DLBR[0]);for(let i=0;i<6;i++){const a=ga+i/6*TAU;B.set(g[0]+Math.cos(a)*2.5*k,g[1]+Math.sin(a)*2.5*k,DLBR[1],1)}B.set(g[0],g[1],DLHOLE,1);
  B.poly([Qv([-4.6*k,-1.4*k]),Qv([4.6*k,-1.4*k]),Qv([5*k,3.2*k]),Qv([-5*k,3.2*k])],Wd[1],Wd[2],Wd[0]);
  B.poly([Qv([-5*k,-6.2*k]),Qv([5.2*k,-6.2*k]),Qv([6.4*k,-14.4*k]),Qv([-6*k,-14.4*k])],Wd[1],Wd[3],Wd[0]);
  for(let y=-13.6;y<=-7;y+=.5)B.set(...Qv([1.6*k,y*k]),Wd[0],2);
  const n=Math.round(Q.dlLamp||0),s=big?2:1,gp=1,w=4*s+3*gp,c=Qv([(big?1.7:.9)*k,-10.6*k]),x0=Math.round(c[0]-w/2),y0=Math.round(c[1]-s/2);
  for(let y=-1;y<=s;y++)for(let x=-1;x<=w;x++)B.set(x0+x,y0+y,'#1e120c',2);
  const lamps=()=>{for(let i=0;i<4;i++){const lit=i<n;for(let y=0;y<s;y++)for(let x=0;x<s;x++)B.set(x0+i*(s+gp)+x,y0+y,lit?(x+y===0&&s>1?DLLAMP[2]:DLLAMP[1]):DLLAMP[0],2)}};lamps();return lamps}
 /* 関節のしみ（覚悟の段）：関節のすき間から黒い泥がにじむ */
 function dlStain(B,pts,lv){if(!lv)return;for(const[i,p]of pts.entries())for(let j=0;j<(lv>=2?4:2);j++){const h=hs(i,j);B.set(p[0]+Math.round(h*3-1.5),p[1]+Math.round(hs(j,i)*3-1.5),j%2?DLMUD[0]:DLMUD[1],2)}}
 /* 描く順：鍵→奥の腕（大は奥の刃）→奥の脚→胴→手前の脚→首と面→手前の腕と刃→関節のしみ */
 function dlDraw(B,ox,oy,S,P0,T,tint){const Q=Object.assign({},PDEF,S.pose,P0);
  const J=joints(ox,oy,S,Q),k=S.k,V=DLV[tint]||DLV.n,Wd=V.wood,L=-J.lean,h=J.hip,big=!!S.big;
  if(Q.dlApart>0)return dlApart(B,J,S,Q,T,V,oy);
  const T0=v=>add(h,rot(v,L)),kp=Q.dlKey==null?T*.04:Q.dlKey;
  dlKeyDraw(B,T0,k,kp);
  dlLimb(B,J.shB,J.elB,1.35*k,Wd,false);dlLimb(B,J.elB,J.hdB,1.25*k,Wd,false);dlJoint(B,J.elB,1.3*k,false);
  if(big)J.tip2=dlBlade(B,J.hdB,Q.sw2==null?Q.fa2:Q.sw2,S.w2.len*k,k);else{B.disc(J.hdB[0],J.hdB[1],1.3*k,Wd[0],Wd[1],Wd[0]);dlJoint(B,lerpP(J.elB,J.hdB,.86),.8*k,false)}
  dlJoint(B,J.shB,1.5*k,false);
  dlLimb(B,J.hpB,J.kneeB,1.6*k,Wd,false);dlLimb(B,J.kneeB,J.footB,1.4*k,Wd,false);dlJoint(B,J.kneeB,1.35*k,false);dlFoot(B,J.footB,k,Wd,false);
  const lamps=dlTorso(B,T0,k,Wd,Q,T,big);
  dlJoint(B,J.hpF,1.4*k,true);dlLimb(B,J.hpF,J.kneeF,1.6*k,Wd,true);dlLimb(B,J.kneeF,J.footF,1.4*k,Wd,true);dlJoint(B,J.kneeF,1.35*k,true);dlFoot(B,J.footF,k,Wd,true);
  const kh=k*(S.hk||PRO.hk),a=-J.lean-Q.hd-(Q.dlSpin||0),Hh=v=>add(J.head,rot([v[0]*kh,v[1]*kh],a));
  B.thick(T0([.2*k,-13.2*k]),Hh([0,4.4]),.6*k,DLBR[0],DLBR[1],DLBR[0]);dlMask(B,Hh,V,Q.dlFace||0);
  dlJoint(B,J.shF,1.6*k,true);dlLimb(B,J.shF,J.elF,1.4*k,Wd,true);dlLimb(B,J.elF,J.hdF,1.3*k,Wd,true);dlJoint(B,J.elF,1.35*k,true);
  J.tip=dlBlade(B,J.hdF,Q.sw==null?Q.fa:Q.sw,S.w.len*k,k);
  dlStain(B,[J.shF,J.elF,J.kneeF,J.hpF,J.elB],V.stain);
  /* ランプは前の腕に隠さない（資料集は k=1 で描いて隠れない。ゲームは大を k=.8 で描いて拡大するので、丸めで1画素重なることがある）。ランプの画素だけ上に描き直す */
  if(!Q.dlHide)lamps();
  J.P=Q;return J}
 /* 撃破：関節からばらばらに崩れる。部品ごとに床へ落ちて止まる（少しずつ時間をずらす）。面は上を向いて落ち、鍵は胸の箱についたまま、しばらく回る（doll.js の dlApart） */
 function dlApart(B,J,S,Q,T,V,FL){const k=S.k,Wd=V.wood,L=-J.lean,h=J.hip,u0=Q.dlApart,big=!!S.big;
  const fall=d=>{const u=Math.max(0,Math.min(1,u0*1.5-d));return u<.8?Math.pow(u/.8,2):1-Math.sin((u-.8)/.2*Math.PI)*.08};
  const seg=(a,b,tx,len,r,d,front)=>{const f=fall(d),y=FL-r-.5,a2=[tx,y],b2=[tx+len,y];dlLimb(B,lerpP(a,a2,f),lerpP(b,b2,f),r,Wd,front);return lerpP(a,a2,f)};
  const ft=fall(.15),piv=[0,-6*k],Cp=add(h,rot(piv,L)),dst=[h[0]-2*k,FL-5*k],ang=L+ft*1.3;
  const T0=v=>add(lerpP(Cp,dst,ft),rot(sub(v,piv),ang)),ends=[];
  ends.push(seg(J.shB,J.elB,h[0]+10*k,6*k,1.1*k,.05,false),seg(J.elB,J.hdB,h[0]+17*k,5*k,1*k,.1,false));
  if(big){const f=fall(.1),hd=lerpP(J.hdB,[h[0]+23*k,FL-1.5*k],f);J.tip2=dlBlade(B,hd,lerp(Q.fa2,0,f),S.w2.len*k,k)}
  ends.push(seg(J.hpB,J.kneeB,h[0]+4*k,7*k,1.3*k,.2,false),seg(J.kneeB,J.footB,h[0]+12*k,6*k,1.1*k,.25,false));
  dlKeyDraw(B,T0,k,Q.dlKey==null?T*.04:Q.dlKey);dlTorso(B,T0,k,Wd,Object.assign({},Q,{dlLamp:0}),T,big);
  ends.push(seg(J.hpF,J.kneeF,h[0]-16*k,7*k,1.3*k,.3,true),seg(J.kneeF,J.footF,h[0]-24*k,6*k,1.1*k,.35,true));
  ends.push(seg(J.shF,J.elF,h[0]-8*k,6*k,1.15*k,.1,true));const ef=fall(.12),hd=lerpP(J.hdF,[h[0]-30*k,FL-1.5*k],ef);dlLimb(B,lerpP(J.elF,[h[0]-36*k+6*k,FL-1.6*k],ef),hd,1.05*k,Wd,true);J.tip=dlBlade(B,hd,lerp(Q.fa,Math.PI,ef),S.w.len*k,k);
  const fm=fall(.4),kh=k*(S.hk||PRO.hk),mc=lerpP(J.head,[h[0]-20*k,FL-4.4*kh],fm),ma=lerp(-J.lean-Q.hd,-Math.PI/2,fm),Hh=v=>add(mc,rot([v[0]*kh,v[1]*kh],ma));dlMask(B,Hh,V,0);
  J.ends=ends;J.mask=mc;J.P=Q;return J}
 const DOLL={k:.8,hk:1.3,lk:.8,tk:.86,w:{len:15},pose:{}},DOLL_M=Object.assign({},DOLL,{big:true,w:{len:16},w2:{len:16}});
 /* 立ち絵（dl_idle・dlM_idle）：モブは刃を下げて立つ。大は二本の刃を腰の前で下向きに交差させる（胸のランプを隠さない）。
    鍵は24Fごとに少しずつ回り、そのたびに首がわずかに振れる */
 const DL_IDLE={ua:2.35,fa:4.2,sw:4.2,ua2:1.62,fa2:1.5,lean:.02,ff:-5,fb:5,hd:0};
 const DLM_IDLE={ua:2.3,fa:1.05,sw:1.05,ua2:1.3,fa2:2.25,sw2:2.25,lean:.02,ff:-5,fb:5,hd:0};
 const DLBASE=Object.assign({},PDEF,{x:0,dlLamp:0,dlKey:null,dlFace:0,dlSpin:0,dlGear:1});
 function dlIdlePP(Q,t){const b=Math.floor(t/24),e=t-b*24;Q.dlKey=(b+Math.min(1,e/4))*Math.PI/6;if(e<3)Q.hd=(Q.hd||0)+.06;return Q}
 const dlIdle=(M,t)=>dlIdlePP(Object.assign({},DLBASE,M?DLM_IDLE:DL_IDLE),t);
 /* 灯っているランプの数（ゲームの撃から決める）：キリッから拍ごとに一つ。当たってから16Fは四つのまま */
 function dlLit(){if(G.state!=='enemy'||!G.strikes)return 0;const s=G.strikes.find(s=>s.mv==='tick'&&G.et>=s.cue&&G.et<s.impact+16);if(!s)return 0;if(G.et>=s.impact)return 4;return dollLit(s,G.et-s.cue)}
 /* ---- からくりの技（doll.js の dl_one・dl_fast・dlM_two・dlM_recount。T099）：資料集のキーを、ゲームの撃の時刻（構え始め・キリッ・拍・当たり）に置き直す ----
    構えで数が分かる：モブは片腕の刃を頭上に、大は二本の刃を頭上で交差（一本斬ったら残りの一本だけ）、数え直しは首をかしげて片腕が垂れる。
    四つ灯ると、すべり寄って刃を掲げたまま止まり、最後の3Fで斬り下ろす。前へ出る分は骨組みでは動かさず、ゲームの寄せ（slide）で出す */
 const DL_UP={ua:4.23,fa:4.93,sw:4.93,ua2:1.62,fa2:1.5,lean:-.04,hd:-.05,ff:-6,fb:6};/* 一回：片腕を頭上に */
 const DLM_X={ua:3.98,fa:5.43,sw:5.43,ua2:5.33,fa2:3.98,sw2:3.98,lean:-.04,hd:-.05,ff:-6,fb:6};/* 2回続ける：頭上で交差 */
 const DLM_X1={ua:2.4,fa:2.1,sw:2.1,ua2:5.13,fa2:4.73,sw2:4.73,lean:0,hd:-.05,ff:-6,fb:6};/* 一本斬ったあと：残りの一本だけ頭上（あと一回） */
 const DLM_TILT={ua:4.23,fa:4.93,sw:4.93,ua2:1.4,fa2:1.42,sw2:1.42,lean:.1,hd:.95,ff:-5,fb:5,cr:1};/* 数え直し：首をかしげ、片腕が垂れる（壊れかけ） */
 const DL_CHOP={ua:2.35,fa:2.8,sw:2.8,lean:.22,ff:-10,fb:5},DLM_CHOP2={ua2:2.35,fa2:2.8,sw2:2.8,lean:.22,ff:-10,fb:5};
 /* すべり寄りの始まり：当たりの何F前か（資料集は拍20Fで11F前、拍14Fで8F前）。すべり終えて3F止まり、斬り下ろす */
 const dlSl=I=>Math.round(I*.55);
 function dlKeys(e){const M=e.key==='dollM',IDL=M?DLM_IDLE:DL_IDLE,ss=G.strikes.filter(s=>isMain(s)&&s.mv==='tick'),ks=[];let last=0;
  const put=(t,p,ez)=>{t=Math.max(t,last);ks.push({t,p,e:ez});last=t};
  for(let i=0;i<ss.length;i++){const s=ss[i],nx=ss[i+1],pv=ss[i-1],H=s.impact,I=s.beats[0],rc=s.rc!=null;
   const ST=!M?DL_UP:rc?DLM_TILT:pv?DLM_X1:DLM_X,CH=!M?DL_CHOP:pv?Object.assign({},DLM_X1,DLM_CHOP2):Object.assign({},ST,DL_CHOP),SL=Object.assign({},ST,{lean:rc?.12:.05});
   if(pv)put(s.cue-4,ST,'io');else{put(s.start,IDL);put(s.start+10,ST,'out')}
   put(H-I,ST);put(H-dlSl(I),SL,'io');put(H-3,SL);put(H,CH,'in');
   if(nx)put(H+12,CH);else{put(H+16,CH);put(H+40,IDL,'io');put(H+46,IDL)}}
  return{ks,ss,end:last}}
 function dlKeyAt(ks,T){let a=ks[0],b=null;for(const k of ks){if(k.t<=T)a=k;if(k.t>=T){b=k;break}}const A=Object.assign({},DLBASE,a.p);if(!b||b===a)return A;
  const Bp=Object.assign({},DLBASE,b.p),u=EZ[b.e||'io'](cl01((T-a.t)/(b.t-a.t))),o={};for(const k in Bp)o[k]=typeof A[k]==='number'&&typeof Bp[k]==='number'?A[k]+(Bp[k]-A[k])*u:(u<.5?A[k]:Bp[k]);return o}
 /* 拍ごとのカチッ：鍵が四分の一回り、体が小さくはねる */
 function dlTick(Q,t,c0,n,I){const d=t-c0;if(d<0)return;const b=Math.min(n,Math.floor(d/I)),e=d-b*I;Q.dlKey=(b+Math.min(1,e/3))*Math.PI/2;if(b>=1&&e<4)Q.cr=(Q.cr||0)+(4-e)*.18}
 /* 背中の鍵：構えのあいだはなめらかに巻かれる（巻かれた分だけ速い：拍20Fで1回り、14Fで1回り半）。数え直しの構えは逆にギギッとつっかえながら空回りし、消える拍で巻き戻る */
 function dlPP(Q,T,ss){let s=null;for(const x of ss)if(T>=x.start)s=x;if(!s)return Q;const I=s.beats[0],C=s.cue,pv=ss[ss.indexOf(s)-1];
  if(s.rc!=null){const R1=C+s.rc*I;if(T<C){const u=T-s.start,q=Math.floor(u/5),e=u-q*5;Q.dlKey=-(q*.5+(e<2?e*.25:.5))+(e>=2&&e<4?.25:0)}
   else if(T<R1)dlTick(Q,T,C,s.rc-1,I);else if(T<R1+I){const e=T-R1;Q.dlKey=Math.PI-Math.min(1,e/4)*Math.PI*.75+(e>=4&&e<8?((e>>1)&1)*.2:0)}else{dlTick(Q,T,R1,4,I);Q.dlKey+=Math.PI*.25}}
  else if(T<C){if(pv){const u=cl01((T-(pv.impact+12))/Math.max(1,C-pv.impact-12));Q.dlKey=u*TAU}else{const u=cl01((T-s.start)/Math.max(1,C-s.start)),n=1+(20-I)/12;Q.dlKey=(u-1)*TAU*n}}
  else{dlTick(Q,T,C,4,I);if(pv)Q.dlKey+=TAU}
  return Q}
 /* 数え直しで消える拍：肩のあたりから木くずの粉が少し舞う（doll.js の dlM_recount の fx） */
 function dlRcFx(B,J,ss,T){for(const s of ss){if(s.rc==null)continue;const d=T-(s.cue+s.rc*s.beats[0]);if(d<0||d>=10||!J.sc)continue;const c=add(J.sc,[12*J.k,-2*J.k]);for(let i=0;i<4;i++)B.set(c[0]+((d+i*3)%5)-2,c[1]-((d+i)%4),'#6a5a48',4)}}
 /* 寄せ（ゲームの lunge の割合）：当たりの dlSl F前からすべり寄って、3F前に寄りきる。当たってからはゲームのまま（null） */
 function slide(e,s,d){/* 赤い騎士（T025）：踏みこみは資料集のキーの x だけ（rdStep）。ゲームの寄せは重ねない */if(isRD(e)&&on(e))return 0;/* 門のぬし（T085）：体は主人公の【門のぬしが踏みこんで止まる位置】で止める（剣は届いてよい。moves.js の fixPose）。寄せの長さを技の当たりの姿勢から決める */if(isLD(e)&&on(e)){const fr=ldFront(s);if(fr==null)return 0;/* 触手の撃（腕・背中）は、体は前へ出ない（触手が届く） */const LS=s.nth>0&&!s.rally?3:(e.lungeF||4),u=s.mv==='unl'&&s.nxG&&d>=0&&d<=s.nxG?1:d>-LS&&d<9?(d<0?(LS+d)/LS:afterL(s,d)):0,L=lungeDist(e);/* 解錠：鍵を刺したまま、次のひねりまで前に出ている */return L>0?u*Math.max(0,ENX(e)-(HX+P.posLordNear)+fr)/L:0}/* 竜（T041）：前へ出るのは資料集のキー（x）だけ。ゲームの寄せは重ねない */if(isDR(e)&&on(e))return 0;if(!act(e)||e.kind!=='doll'||s.mv!=='tick'||d>=0)return null;const a=dlSl(s.beats[0]);return d<=-a?0:d>=-3?1:EZ.io((d+a)/(a-3))}
 function dlState(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;const M=e.key==='dollM';
  const has=G.strikes&&G.strikes.some(s=>isMain(s)&&s.mv==='tick');if(has&&R.skFor!==G.strikes){R.skFor=G.strikes;R.dk=dlKeys(e)}
  /* 技の時刻：敵の番のあいだは G.et、番が終わったあとは G.et＋（番が終わってからのフレーム）。斬ったあとの戻りを最後まで見せる */
  const T0=!has?null:G.state==='enemy'?G.et:(G.state==='cmd'||G.state==='hero')&&G.eEnd!=null?G.et+(t-G.eEnd):null;R.curT=T0;
  let key,T;
  if(G.ko){key='ko';T=G.ko.down0!=null?dlDown(e,koDownD()):(R.prev||dlIdle(M,t))}
  else if(G.state==='enter'&&G.enter&&G.enter.rig){key='enter';T=dlEnter(M,G.enter.t)}
  else if(e.broken){key='brk';T=DLBRK(t)}
  else if(R.recAt!=null&&t-R.recAt<20){key='rec';T=dlIdle(M,t)}
  else if(T0!=null&&(G.state==='enemy'||T0<=R.dk.end)){key='atk';T=dlPP(dlKeyAt(R.dk.ks,T0),T0,R.dk.ss)}
  else if(G.bored&&G.state==='cmd'&&e===G.en){key='bored';T=dlBored(M,t-G.bored.at)}
  else{key='idle';T=dlIdle(M,t)}
  if(key!==R.key){const old=R.key;R.key=key;R.from=R.prev;R.at=t;
   if(key==='brk'){R.dur=16;R.ez='io'}else if(old==='brk'&&key!=='ko'){/* 立て直し：鍵がひとりでに速く巻き戻り、構えへ一気に戻る（少し行き過ぎて収まる） */R.dur=5;R.ez='back';R.recAt=t;key='rec';R.key='rec';T=dlIdle(M,t)}else{R.dur=key==='idle'?20:6;R.ez='io'}}
  /* 撃破は資料集のキーのまま（弾かれ・斬られを重ねない） */
  if(key==='ko'&&G.ko.down0!=null){R.downD=koDownD();R.prev=T;R.posture=T;return T}R.downD=null;
  /* 出現は資料集のキーのまま（ランプも出現の点き方のまま） */
  R.enterT=key==='enter'?G.enter.t:null;R.boredT=key==='bored'?t-G.bored.at:null;if(key==='enter'){R.prev=T;R.posture=T;return T}
  let posture=T;if(R.from&&t-R.at<R.dur&&key!=='ko')posture=mixP(R.from,T,ease[R.ez](cl01((t-R.at)/R.dur)));
  posture=Object.assign({},posture,{dlLamp:key==='brk'||key==='bored'?0:dlLit()});
  if(key==='brk'){posture.dlKey=0;posture.dlGear=0}
  if(key==='rec'){const d=t-R.recAt;posture.dlKey=d*.9;posture.dlGear=2}
  /* パリィされた撃を拾う（最後の撃なら大）。2回続けるの二本目は奥の刃（which 2） */
  if(G.state==='enemy'&&has){const ss=G.strikes.filter(isMain),last=ss[ss.length-1];for(const s of ss){if(s.done&&s.res==='parry'&&!R.seen.has(s)){R.seen.add(s);const kind=s===last?'b':'s',which=M&&s.nth>0?2:1;
   R.rx.push({at:t-Math.max(0,G.et-s.impact),kind,which,T:dlPry(kind,which,dlPP(dlKeyAt(R.dk.ks,s.impact),s.impact,R.dk.ss))})}}}
  R.rx=R.rx.filter(r=>t-r.at<STOP+60);
  if(key!=='ko'){for(const r of R.rx){const w=pryW(r,t-r.at);if(w>0){const sp=posture.dlSpin;posture=mixP(posture,r.T,w);posture.dlSpin=sp}}
   /* 弾かれた側は横にだけ大きく震えて、だんだん小さく。小は首がカクンとかしぎ、大は首がカクンと一回転して戻る。大でランプは消える */
   for(const r of R.rx){const d=t-r.at;if(d>=0&&d<STOP){posture=Object.assign({},posture);posture.x=(posture.x||0)+((t&1)?1:-1)*(r.kind==='b'?2:1.4)*(1-d/STOP)}
    const q=d-STOP;if(q>=0&&q<14){if(r.kind==='s'){if(q<11)posture.dlSpin=(posture.dlSpin||0)+(q<3?q/3:1-(q-3)/8)*.5}else if(q<10)posture.dlSpin=(posture.dlSpin||0)+EZ.io(q/10)*TAU}
    if(r.kind==='b'&&d>=0)posture.dlLamp=0}}
  /* やられ：木くずが飛び、首がカクッ、カクッと左右に振れる。痛がらない。ブレイク中は押されて首が揺れるだけ */
  if(e.hurt>0&&!R.lastHurt){const two=R.hurt.length&&t-R.hurt[R.hurt.length-1].at<30;R.hurt.push({at:t,two})}R.lastHurt=e.hurt;
  R.hurt=R.hurt.filter(h=>t-h.at<60);
  if(R.hurt.length&&key!=='ko'){let A=0,Bk=0;for(const h of R.hurt){if(h.two)Bk=Math.max(Bk,kb(t-h.at,9));else A=Math.max(A,kb(t-h.at,6))}const m=Math.max(A,Bk);posture=Object.assign({},posture);
   if(key==='brk'){posture.x=(posture.x||0)+2*A+3*Bk;posture.hd=(posture.hd||0)+.2*m}
   else{posture.x=(posture.x||0)+3*A+5*Bk;posture.lean=(posture.lean||0)-.22*m;posture.hd=(posture.hd||0)-.35*A+.3*Bk}}
  R.prev=posture;R.posture=posture;return posture}
 /* ---- からくりの出現・ひまなとき（doll.js の dl_enter・dlM_enter・dl_bored・dlM_bored。T016） ---- */
 const DL_SAG={ua:1.45,fa:1.55,sw:1.55,ua2:1.55,fa2:1.6,sw2:1.6,lean:.32,hd:.55,cr:3};
 const dlEnterKs=M=>{const I=M?DLM_IDLE:DL_IDLE;return[{t:0,p:DL_SAG},{t:62,p:DL_SAG},{t:68,p:Object.assign({},DL_SAG,{lean:.05,hd:-.1,cr:0}),e:'snap'},{t:86,p:I,e:'out'}].concat(M?[{t:106,p:Object.assign({},I,{ua:2.4,fa:5.08,sw:5.08,ua2:.9,fa2:4.28,sw2:4.28})},{t:110,p:I,e:'in'},{t:172,p:I}]:[{t:152,p:I}])};
 const DL_ENTER_LEN=152,DLM_ENTER_LEN=172;
 /* 出現：うなだれて止まっている。背中の鍵がひとりでに回りはじめ（キリキリ）、ランプが四つ順に点いて消えると（62F）、首がカクンと起き上がる。大は二本の刃を打ち合わせて交差させる。
    うなだれている間は、ランプが腕に隠れてよい（消えている） */
 function dlEnter(M,t){const Q=dlKeyAt(dlEnterKs(M),t);
  if(t<40){Q.dlKey=t*t*.004;Q.dlGear=t/40;Q.dlLamp=0}else if(t<68){Q.dlKey=6.4+(t-40)*.3;Q.dlLamp=t<50?0:t<62?Math.min(4,Math.floor((t-50)/3)+1):0}else{dlIdlePP(Q,t);Q.dlLamp=0}
  Q.dlHide=t<68?1:0;return Q}
 /* 大が刃を打ち合わせたときの火花（くすんだ真鍮の色。合図の光と取り違えない） */
 function dlEnterFx(B,J,t){if(t<110||t>=118||!J.tip||!J.tip2)return;const c=lerpP(J.tip,J.tip2,.5);for(let i=0;i<6;i++){const a=i/6*TAU,r=1+(t-110)*.8;B.set(c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r,DLBR[2],4)}}
 /* ひまなとき：刃の先で床をこつ、こつと二度たたき（34F・46F）、首だけがカクンと真後ろへ回って背後の門を見る（74〜134F）。光らない */
 const DL_TAPS=[34,46],DL_BORED_LEN=200;
 const dlBoredKs=M=>{const I=M?DLM_IDLE:DL_IDLE,A=Object.assign({},I,{ua:2.1,fa:1.75,sw:1.75}),A2=Object.assign({},I,{ua:2.1,fa:1.6,sw:1.6}),F=o=>Object.assign({},A,o);
  return[{t:0,p:I},{t:20,p:I},{t:28,p:A,e:'io'},{t:34,p:A2},{t:40,p:A},{t:46,p:A2},{t:52,p:A},{t:70,p:F({dlFace:0}),e:'io'},{t:74,p:F({dlFace:1}),e:'snap'},{t:130,p:F({dlFace:1})},{t:134,p:F({dlFace:0}),e:'snap'},{t:160,p:I,e:'io'},{t:200,p:I}]};
 function dlBored(M,t){const Q=dlIdlePP(dlKeyAt(dlBoredKs(M),t),t);if(t>=70&&t<78||t>=130&&t<138)Q.hd=(Q.hd||0)+((t>>1)&1?.12:-.12);return Q}
 function dlTapFx(B,J,t){for(const t0 of DL_TAPS)if(t>=t0&&t<t0+5&&J.tip)for(let i=0;i<4;i++)B.set(J.tip[0]-3+i*2,H-((t+i)%2),'#6a6278',4)}
 /* パリィされ（doll.js の kit）：小＝刃がはね上がり、体が少しのけぞる。大＝のけぞって足が浮く */
 function dlPry(kind,which,hp){const A=which===2?['ua2','fa2','sw2']:['ua','fa','sw'],T={};
  if(kind==='s'){T[A[0]]=4.08;T[A[1]]=4.58;T[A[2]]=4.58;return Object.assign(T,{x:(hp.x||0)+3,lean:(hp.lean||0)-.15})}
  T[A[0]]=4.53;T[A[1]]=5.58;T[A[2]]=5.58;return Object.assign(T,{x:(hp.x||0)+9,lean:-.35,cr:1.5,ff:-4,fb:8})}
 /* ブレイク（dl_brk）：ぜんまいが切れて、がくんと止まる。腕が垂れ、首がかしぎ、ランプは全部消え、鍵も歯車も止まる */
 const DLBRK=t=>Object.assign({},DLBASE,{ua:1.45,fa:1.55,sw:1.55,ua2:1.55,fa2:1.6,sw2:1.6,lean:.3,hd:.58+Math.sin(t*.05)*.03,cr:3,ff:-5,fb:4,dlLamp:0,dlKey:0,dlGear:0});
 /* 大の最後の撃を弾くと、首の付け根から真鍮の歯がこぼれる（doll.js の teeth） */
 function dlTeeth(B,J,R,t){for(const r of R.rx){if(r.kind!=='b')continue;const d=t-r.at-STOP;if(d<0||!J.neck)continue;for(let i=0;i<5;i++){const h=hs(i,9),x0=J.neck[0]+(h-.5)*4,y=Math.min(H-1,J.neck[1]+(d*d)*.06*(1+h)-d*(.6+h*.4));B.set(x0+(i-2)*d*.25,y,i%2?DLBR[2]:DLBR[1],4)}}}
 /* やられの木くず（doll.js の dl_hurt の fx）：斬られたところから、木くずが前へ飛んで落ちる */
 function dlChips(B,J,R,t){if(!J.sc)return;const hp=[J.sc[0]-4,J.sc[1]+3];for(const h of R.hurt){const d=t-h.at;if(d<0||d>=14)continue;for(let i=0;i<5;i++){const q=hs(i,h.two?4:3),x=hp[0]+4+d*(1+q)*.8,y=hp[1]-2-d*(1.2-q)+d*d*.08;if(y<H)B.set(x,y,i%2?DLV.n.wood[3]:DLV.n.wood[1],4)}}}
 /* 撃破（dl_down）：最後の一撃で止まり、関節からばらばらに崩れる。面が上を向き、鍵だけしばらく回って止まる。資料集の240Fを【撃破の長さ】へ縮める（ko2.js の koCore） */
 const DL_DOWN_SRC=240,DL_DN=60,DL_DE=100;
 const DL_DOWN=(M)=>{const I=M?DLM_IDLE:DL_IDLE,B0=DLBRK(0);return[{t:0,p:I},{t:6,p:Object.assign({},I,{x:4,lean:-.3,hd:-.3}),e:'out'},{t:20,p:B0,e:'io'},{t:DL_DN,p:B0}]};
 function dlDown(e,d){const T=Math.round(Math.max(0,d)*DL_DOWN_SRC/downLen(e)),Q=dlKeyAt(DL_DOWN(e.key==='dollM'),T);
  if(T<20)Q.dlKey=T*.3;else if(T<DL_DN){Q.dlKey=6+(T-20)*.05;Q.dlLamp=0;Q.dlGear=.3}
  if(T>=DL_DN){Object.assign(Q,DLBRK(0));Q.dlApart=Math.min(1,(T-DL_DN)/DL_DE);const q=Math.min(110,T-DL_DN);Q.dlKey=6+.35*q-(.35/220)*q*q;Q.dlGear=0}
  return Q}
 /* 崩れたあと、関節のすき間から黒い泥がしみこむ（資料集と同じく縮めない時刻で。縮めた撃破では勝ちの直前だけ見える） */
 function dlDownPost(B,J,d){if(d<DL_DN+50||!J.ends)return;const u=Math.min(1,(d-DL_DN-50)/70);for(const[i,p]of J.ends.entries()){const n=Math.round(u*5);for(let j=0;j<n;j++){const h=hs(i,j);B.set(p[0]+Math.round(h*4-2),p[1]+Math.round(hs(j,i+3)*2-1),j%3?DLMUD[0]:DLMUD[1],4)}}
  if(J.mask){const n=Math.round(u*6);for(let j=0;j<n;j++)B.set(J.mask[0]+Math.round(hs(j,7)*6-3),J.mask[1]+Math.round(hs(7,j)*2),DLMUD[j%2],4)}
  const w=Math.round(u*16);for(let dx=-w;dx<=w;dx++)if(hs(dx,3)<.7)B.set(J.hip[0]+dx,H+1,DLMUD[0],4)}
});
