/* ===== 骨組み：鉄の守り手（design/v2/armor.js。T152）。
   共有の部分（Buf・PDEF・joints・add・rot・lerp・INK など）と入口（render・on・tip など）は js/24r-rig.js。ここの名前は、ほかの骨組みのファイルと一つの入れ物（RIG の中）を分けあう（RIG.def）。
   ほかの骨組みのファイルの名前も使えるが、使うときはそのファイルの名前を grep で引く。 ===== */
RIG.def('armor',function(){
 /* ---- 鉄の守り手（T072・T073）：design/v2/armor.js の AMV・色・amShieldIn・amHole・amShield・amSeg・amGap・amInk・amEye・amHelm・amVisor・armorFig をそのまま移したもの（下の「資料集から」の間。直すときは資料集を先に直して写し直す）。
   中身のない鎧が、盾の下の先を床に突き立ててもたれて立つ。いまの赤い目（EYE.armor）とこん棒、盾の絵（armorShield）は使わない（紫の段だけ、兜の奥に目が一つ）。体は光らない。
   資料集どおり k=1.16 で、ゲームの拡大はかけない（nat）。覚悟の段は AMV の鉄と盾の色そのもので出すので、ゲームの段の色（nCol の tint）は重ねない。
   盾の刺さった口のひびは床の下へ走るので、キャンバスを床の下へ AMB 画素だけのばし、そのぶん絵を下げて置く（dy。sdy＝−AMB）。床に沈んでよいのは3画素まで（tests/soak.mjs）なので、ひびの先の4段めは写さない。床の石とひびは tag 4 で、白い光・色あせをかけない。
   ちがうのは、姿勢の入れ物の名前 P を Q にしたこと、資料集が PDEF に足していた姿勢の初めの値を AMPDEF に分けたこと、床の高さ FL を AMFL にしたこと、
   盾の刺さる深さ AMDIG を台帳の【鉄の守り手：盾の刺さる深さ】から読むことだけ（台帳の P とぶつけない。CLAUDE.md の決まり⑤） ---- */
 const AMW=72,AMHH=60,AMB=3,AM_OX=4,AMFL=AMHH;
 /* ---- 資料集から（design/v2/armor.js） ---- */
 const AMV={
  n:{lbl:'覚悟1 ふつう',name:'鉄の守り手',pl:['#252a34','#424a58','#5e6878','#7c8696'],sh:['#2a2e36','#464c58','#626a78','#828a98'],strap:1,rust:0,gap:0,ink:0,eye:0},
  r:{lbl:'覚悟2 赤い',name:'赤い鉄の守り手',pl:['#2a1610','#52291c','#72402a','#8e5a3e'],sh:['#2c1812','#4c2a1c','#683c28','#84563c'],strap:0,rust:1,gap:0,ink:0,eye:0},
  k:{lbl:'覚悟3 黒い',name:'黒い鉄の守り手',pl:['#141318','#2a2630','#403b48','#56505e'],sh:['#161419','#2c2832','#423d4a','#585262'],strap:0,rust:0,gap:1.5,ink:1,eye:0},
  v:{lbl:'覚悟4 紫の',name:'紫の鉄の守り手',pl:['#1a1226','#322448','#4a3866','#645084'],sh:['#1a1224','#302444','#46365e','#5e4c7a'],strap:0,rust:0,gap:2.4,ink:2,eye:1}};
 const AMVOID='#050306',AMSTRAP=['#24180f','#3e2a1a','#58402a'],AMRUST=['#5a2a18','#7a3e22'],AMEYE='#7a3a50',AMCLANK=['#5e6470','#8a909c'];
 const AMDIG=()=>P.amDig;/* 床に突き立てた盾の先が、床の下へ刺さっている深さ（k をかける前。盾の高さ 26 のうち 4。先の細りの半分が床に入り、残りの細りが床へ吸いこまれて見える） */
 const AMPDEF={amMark:0,amCrk:1,shT:0,shDn:0,shX:0,shY:0,rat:0,plant:0,hdTurn:1,shAw:0,shAx:0,shAy:0,shAa:0,gapX:0,amSink:0};
 /* 大盾：c が盾のまん中、a が傾き（0＝まっすぐ立てる。正で上が主人公の側へ倒れる）。面は主人公の側を向き、厚みが体の側に見える。
    描きこみは三つだけ：ふちの鉄の帯／受けとめた剣の傷（斜め横に、長さも場所もばらばら）／まん中の銀の突起の座。
    銀は、のまれないもの。くらやみは鎧を拾ったが、盾の銀の突起だけは拾えず、座の輪だけが残ってまん中が穴になった（奥は暗がり）。
    穴の大きさは、主人公の「はじまり」の盾の銀の突起と同じ（考察した人だけが気づく手がかり。毒キノコが倒れて床に残す、あの突起）。
    返すのは前の上の角（攻撃するもの＝合図の場所） */
 /* 床に刺さった盾：床より下は写さない（刺さって見えない）。刺さった口には、割れて押しのけられた床の石と、床へ走るひびを描く（mark） */
 function amShieldIn(B,c,a,k,V,T,mark,crk){const T2=new Buf(B.w,B.h),R=amShield(T2,c,a,k,V,T);let x0=1e9,x1=-1e9;
  for(let y=0;y<B.h;y++)for(let x=0;x<B.w;x++){const i=y*B.w+x;if(!T2.c[i])continue;if(y<AMFL)B.set(x,y,T2.c[i],T2.t[i]);else if(y===AMFL){x0=Math.min(x0,x);x1=Math.max(x1,x)}}
  if(x1>=x0){R.inX=[x0,x1];if(mark)amHole(B,x0,x1,crk==null?1:crk,false)}
  return R}
 /* 刺さった口（x0〜x1）：盾の幅いっぱいの暗いすき間。その両わきに、割れて押しのけられた床の石が小さく盛り上がり（盾に寄りかかる形）、口の角から床の面へ、ひびが横へ走る。crk＝0〜1 はひびののび（刺さった瞬間に走る）。empty＝盾を抜いたあとの穴（すき間が広く、石は寄りかかるものがない） */
 function amHole(B,x0,x1,crk,empty){if(crk<=0)return;
  for(let x=x0-1;x<=x1+1;x++)B.set(x,AMFL,AMVOID,4);if(empty)for(let x=x0;x<=x1;x++)B.set(x,AMFL+1,AMVOID,4);
  if(crk>.3)for(const[sx,e,hs]of[[-1,x0,[3,2,1,1]],[1,x1,[2,2,1]]])hs.forEach((h,i)=>{const x=e+sx*(i+1+(empty?1:0)),hh=empty?Math.max(1,h-1):h;for(let j=1;j<=hh;j++)B.set(x,AMFL-j,j===hh?'#7a7280':i===0&&j===1?'#3a3442':'#55505e',4)});
  for(const[px,dx,L]of[[x0-1,-1,7],[x1+1,1,6]]){let x=px,y=AMFL+1;const n=Math.round(L*Math.min(1,crk));for(let q=0;q<n;q++){B.set(x,y,'#0e0c12',4);x+=dx;if(q%3===1)y++}if(crk>=1){const bx=px+dx*2;B.set(bx,AMFL+2,'#0e0c12',4);B.set(bx,AMFL+3,'#0e0c12',4)}}}
 function amShield(B,c,a,k,V,T){const hw=5*k,hh=13*k,Q=v=>add(c,rot([v[0]*k,v[1]*k],a)),S=V.sh,X=hw/k,Y=hh/k;
  /* 形：上のふちは、うしろ寄りに剣で欠けた切れこみが一つ（前の上の角は欠けていない＝合図の場所）。下は床に突き立てる先 */
  const face=[[-X,-Y],[-.6,-Y],[.6,-Y+1.9],[1.5,-Y+.5],[X,-Y+.7],[X,Y*.42],[0,Y],[-X,Y*.42]];
  B.poly(face.map(v=>Q([v[0]+1.5,v[1]+.4])),S[0],S[1],OUT);/* 厚み（体の側） */
  B.poly(face.map(Q),S[2],S[3],S[0]);/* ふちの鉄の帯 */
  const inner=[[-X+1.4,-Y+1.4],[-1,-Y+1.4],[.6,-Y+3.2],[1.6,-Y+1.9],[X-1.4,-Y+2],[X-1.4,Y*.38],[0,Y-1.9],[-X+1.4,Y*.38]];
  B.poly(inner.map(Q),S[1],S[0],S[2]);/* 面。帯との境に影 */
  /* 受けとめた剣の傷：前の上に集まる（剣は上から振り下ろされた）。向きも長さもばらばら。一本は帯をこえて、ふちの切れこみにつながる */
  for(const[x0,y0,x1,y1]of[[-3.4,-9.6,1.6,-6.2],[.4,-10.8,1.2,-6.4],[-3.2,-6,-.8,-7.4],[2.2,-3.2,3.4,-5.6],[-2.8,3.2,-1,1.4]]){const p=Q([x0,y0]),q=Q([x1,y1]);B.line(p[0],p[1],q[0],q[1],AMVOID,1);B.line(p[0]+1,p[1]+1,q[0]+1,q[1]+1,S[3],1)}
  const b=Q([.2,-1.6]);B.disc(b[0],b[1],2.4*k,S[0],S[0],S[0]);B.disc(b[0],b[1],1.8*k,S[2],S[3],S[1]);B.disc(b[0],b[1],1.3*.72*1.05,AMVOID,AMVOID,AMVOID);/* 突起の座（輪）と、抜けた穴 */
  if(V.rust)for(let i=0;i<3;i++){/* 赤い段から：座の輪と切れこみの下にさびの筋 */const v=[[-1,.4],[1.2,.4],[.6,-Y+3.4]][i];for(let j=0;j<3+V.rust*2;j++)B.set(...Q([v[0],v[1]+j/k]),j%2?AMRUST[0]:AMRUST[1],1)}
  return{tip:Q([-X,-Y]),c,top:Q([0,-Y]),foot:Q([0,Y]),hole:b}}
 /* 板金の腕・脚：板金の筒。つなぎ目に暗がりが見える */
 function amSeg(B,a,b,r,V,front){const C=V.pl;B.thick(a,b,r,front?C[1]:C[0],front?C[2]:C[1],front?C[0]:OUT)}
 function amGap(B,p,r){B.disc(p[0],p[1],r,AMVOID,AMVOID,AMVOID)}
 function amInk(B,p,V,T,i){/* 黒い段から：すき間の暗がりから、くらやみが垂れる（板金をつないでいるのは、もうくらやみだけ） */if(!V.ink)return;const n=V.ink+2;for(let j=0;j<n;j++){const x=p[0]-2+j*1.4,L=2+((j*5+i*3)%3)+V.ink,d=((T>>2)+i*5+j*3)%(L+5);for(let q=0;q<Math.min(d,L);q++)B.set(x,p[1]+q,q===0?INK.hi:q<L-1?INK.col:INK.lo,1);if(d>L+1&&d<L+4)B.set(x,p[1]+L+d-L-1,INK.lo,1)}}
 /* 兜：顔の穴は丸ごと暗がり（目はない。紫の段で、その奥に目が一つ開く）。面頬は前の下の蝶番一つでぶら下がる（amVisor）。返すのは目の位置 */
 function amEye(B,p){B.set(p[0],p[1],AMEYE,2);B.set(p[0]+1,p[1],AMEYE,2)}
 function amHelm(B,H,V){const C=V.pl;
  B.poly([H([-4.2,4.2]),H([-4.6,-2.4]),H([-3.4,-5.2]),H([.2,-6.2]),H([3.4,-5.4]),H([4.9,-2.4]),H([5.4,1.4]),H([6.1,5.4]),H([5.2,6.6]),H([3.2,4.6])],C[1],C[2],C[0]);/* 鉢のうしろは、首を守る長いすそ */
  B.line(...H([3.9,3.6]),...H([5.4,6]),C[0],1);
  B.poly([H([-4.4,-2.2]),H([-3.2,-4.8]),H([-.4,-5.6]),H([-1,-4]),H([-3,-2.4])],C[2],C[3],C[1]);/* 鉢の光の当たる面 */
  B.poly([H([-4.6,-2]),H([-.6,-2]),H([-.4,3.2]),H([-4.4,3.4])],AMVOID,null,null,1);/* 顔の穴：何もない */
  B.poly([H([-5.4,-2.8]),H([-.4,-2.6]),H([-.4,-1.7]),H([-4.8,-1.8])],C[2],C[3],C[0]);/* 穴の上のふち（鉄の厚みだけ。中は空っぽ） */B.line(...H([-.5,-1.6]),...H([-.3,3.2]),C[0],1);
  if(V.eye)amEye(B,H([-2.8,.2]));return H([-2.4,.4])}
 /* 面頬：前の下の蝶番一つでぶら下がる。カタリと鳴るたびにゆれる（肩当てより手前に描く） */
 function amVisor(B,H,V,Q,hk){const C=V.pl,hg=H([-4.5,3]),an=-.18+(Q.rat||0)*.4+(Q.vis||0)*.6,tn0=Q.hdTurn==null?1:Q.hdTurn,tn=(tn0<0?-1:1)*Math.max(.4,Math.abs(tn0)),pv=v=>add(hg,rot([v[0]*hk*tn,v[1]*hk],an*(tn<0?-1:1)));
  /* 蝶番から下は、頭の傾きに関係なく、重さでまっすぐ下へ垂れる */
  B.poly([pv([-.8,0]),pv([1.2,-.2]),pv([1.6,5.2]),pv([.2,6]),pv([-1,4.8])],C[2],C[3],OUT);
  B.line(...pv([.3,1.6]),...pv([.5,4.4]),AMVOID,1);B.line(...pv([-.5,.4]),...pv([-.7,4.4]),C[3],1);B.disc(hg[0],hg[1],.7*hk,C[3],C[3],C[0])}
 function armorFig(B,ox,oy,S,P0,T){const Q=Object.assign({},PDEF,AMPDEF,S.pose||{},P0||{});
  if(Q.amSink>0||Q.amGone){/* 床の下にある（出現で、くずれた山から起き上がる途中）か、もう体がない（撃破のあと）。体は床より上だけを写し、盾は床に立てたまま別に描く */
   const T2=new Buf(B.w,B.h),J0=armorFig(T2,ox,oy+(Q.amSink||0),S,Object.assign({},P0,{amSink:0,amGone:0,noSh:1}),T);
   if(!Q.amGone)for(let y=0;y<oy;y++)for(let x=0;x<B.w;x++){const i=y*B.w+x;if(T2.c[i])B.set(x,y,T2.c[i],T2.t[i])}
   if(!Q.noSh&&Q.shAw>0){const SH=amShieldIn(B,[ox+Q.shAx,oy+Q.shAy],Q.shAa,S.k,AMV[Q.tint]||AMV.n,T,!!Q.amMark,Q.amCrk);Object.assign(J0,{shield:SH.c,tip:SH.tip,shTop:SH.top,shFoot:SH.foot,hole:SH.hole,shA:Q.shAa})}
   return J0}
  const J=joints(ox,oy,S,Q);J.P=Q;const k=S.k,V=AMV[Q.tint]||AMV.n,C=V.pl,L=-J.lean,h=J.hip,tk=S.tk||PRO.tk,g=(V.gap+(Q.gapX||0))*k;
  const R=v=>add(h,rot([v[0],v[1]*(v[1]<0?tk:1)],L));
  /* 奥の腕（盾を持たない手。だらりと下げる）と、奥の脚 */
  amSeg(B,J.shB,J.elB,1.9*k,V,false);amGap(B,J.elB,.9*k+g*.4);amSeg(B,[lerp(J.elB[0],J.hdB[0],.15+g*.04),lerp(J.elB[1],J.hdB[1],.15+g*.04)],J.hdB,1.8*k,V,false);B.disc(J.hdB[0],J.hdB[1],1.7*k,C[0],C[1],OUT);
  amSeg(B,J.hpB,J.kneeB,2.3*k,V,false);amGap(B,J.kneeB,1*k);amSeg(B,[lerp(J.kneeB[0],J.footB[0],.18),lerp(J.kneeB[1],J.footB[1],.18)],J.footB,2*k,V,false);
  B.poly([[J.footB[0]-4.6*k,oy],[J.footB[0]+2.4*k,oy],[J.footB[0]+2*k,oy-3*k],[J.footB[0]-2*k,oy-3.2*k]],C[0],C[1],OUT);
  /* 腰の暗がり（胴と腰板のすき間）。中身がないので、何もない */
  B.poly([R([-4.4*k,-1*k]),R([4.4*k,-1*k]),R([4.2*k,-4.2*k-g]),R([-4.2*k,-4.2*k-g])],AMVOID,AMVOID,OUT);
  /* 腰板：二段の鉄の帯 */
  B.poly([R([-5*k,3.4*k]),R([5*k,3.4*k]),R([4.6*k,-1.2*k]),R([-4.6*k,-1.2*k])],C[1],C[2],C[0]);B.line(...R([-4.8*k,1.2*k]),...R([4.8*k,1.2*k]),C[0],1);
  /* 胴：胸板がない。背中の板と三本の帯だけが残り、そのあいだは空っぽ（中身がない） */
  const up=-g;
  B.poly([R([-4.6*k,-3.6*k+up]),R([4.4*k,-3.6*k+up]),R([5.4*k,-9*k+up]),R([4.6*k,-14.6*k+up]),R([-4.4*k,-14.6*k+up]),R([-6.2*k,-9.6*k+up])],AMVOID,AMVOID,OUT);
  B.poly([R([1.6*k,-3.6*k+up]),R([4.4*k,-3.6*k+up]),R([5.4*k,-9*k+up]),R([4.6*k,-14.6*k+up]),R([2.2*k,-14.6*k+up])],C[0],C[1],OUT);
  for(const[y,w]of[[-13.4,5],[-10.2,6],[-6.8,5.4]]){const a=R([-w*k,y*k+up]),b=R([4.8*k,(y+.3)*k+up]);B.thick(a,b,1*k,C[1],C[2],C[0]);B.line(a[0]+1,a[1]-1,b[0]-1,b[1]-1,C[3],1)}
  if(V.strap){const a=R([-4*k,-4.6*k+up]),b=R([4*k,-4.6*k+up]);B.line(a[0],a[1],b[0],b[1],AMSTRAP[1],1);B.set(...R([-1*k,-4.6*k+up]),AMSTRAP[2],1)}
  else{const a=R([-4*k,-4.6*k+up]),b=R([-1.6*k,-4.6*k+up]);B.line(a[0],a[1],b[0],b[1],AMSTRAP[0],1);const e=R([-1.2*k,-3.4*k+up]);B.set(e[0],e[1],AMSTRAP[0],1)}/* 赤い段から：腰の革ひもが切れて垂れる */
  amInk(B,R([-1*k,-2.6*k]),V,T,0);
  /* 手前の脚 */
  amSeg(B,J.hpF,J.kneeF,2.4*k,V,true);amGap(B,J.kneeF,1.05*k);amSeg(B,[lerp(J.kneeF[0],J.footF[0],.18),lerp(J.kneeF[1],J.footF[1],.18)],J.footF,2.1*k,V,true);
  B.disc(J.kneeF[0]-.6*k,J.kneeF[1]-1.2*k,1.5*k,C[2],C[3],C[0]);/* ひざ当て */
  B.poly([[J.footF[0]-5*k,oy],[J.footF[0]+2.4*k,oy],[J.footF[0]+2*k,oy-3.2*k],[J.footF[0]-2.2*k,oy-3.4*k]],C[1],C[2],OUT);
  amInk(B,J.kneeF,V,T,1);
  /* 首の暗がりと兜 */
  const hk=k*(S.hk||PRO.hk),a=-J.lean-(Q.hd||0),tn0=Q.hdTurn==null?1:Q.hdTurn,tn=(tn0<0?-1:1)*Math.max(.4,Math.abs(tn0)),hc=add(J.head,rot([0,-g-(Q.rat||0)*.5],-J.lean)),H=v=>add(hc,rot([v[0]*hk*tn,v[1]*hk],a));/* hdTurn：1＝前を向く、−1＝うしろを向く（横の幅を4割までつぶして裏返す。細い棒に見えないように） */
  amGap(B,add(J.neck,rot([0,-g*.5],-J.lean)),2*k+g*.3);amInk(B,J.neck,V,T,2);
  const visor=amHelm(B,H,V);
  /* 手前の腕と肩当て（一枚。ひもが切れると少し垂れる）、ぶら下がる面頬、大盾 */
  amSeg(B,J.shF,J.elF,2*k,V,true);amGap(B,J.elF,.9*k+g*.4);amSeg(B,[lerp(J.elF[0],J.hdF[0],.15+g*.04),lerp(J.elF[1],J.hdF[1],.15+g*.04)],J.hdF,1.9*k,V,true);
  {const sx=J.shF[0],sy=J.shF[1]+(V.strap?0:.8*k),r=2.8*k;B.disc(sx+.4*k,sy,r,C[1],C[2],C[0]);B.line(sx-r*.6,sy+r*.55,sx+r*.7,sy+r*.55,C[3],1)}
  amInk(B,J.elF,V,T,3);amInk(B,J.elB,V,T,4);
  amVisor(B,H,V,Q,hk);
  let sc=add(J.hdF,[(Q.shX||0)*k-1.6*k,(Q.shY||0)*k+2.6*k]),sa=(Q.shT||0)+(Q.shDn||0)*.5;
  if(Q.plant>0){/* 床に突き立てる：盾の下の先を床に刺し、上のふちに手をかける（盾の向きは、刺した先から手へ）。plant は 0〜1 で、手に持つ形とまぜる（床から抜く・刺す途中） */const w=Math.min(1,Q.plant),ft=[J.hdF[0]+(Q.shX||0)*k,oy+AMDIG()*k],dx=J.hdF[0]-ft[0],dy=J.hdF[1]+1.2*k-ft[1],l=Math.hypot(dx,dy)||1,pa=Math.atan2(dx,-dy),pc=[ft[0]+dx/l*13*k,ft[1]+dy/l*13*k];sc=[lerp(sc[0],pc[0],w),lerp(sc[1],pc[1],w)];sa=lerp(sa,pa,w)}
  if(Q.shAw>0){/* 手を離れた盾：床に倒れる・床に立つ（ox・oy からの位置と傾き）。0〜1 で手の盾とまぜる */const w=Math.min(1,Q.shAw);sc=[lerp(sc[0],ox+Q.shAx,w),lerp(sc[1],oy+Q.shAy,w)];sa=lerp(sa,Q.shAa,w)}
  if(Q.noSh){Object.assign(J,{visor});return J}
  const dig=(Q.plant>.9&&!(Q.shAw>.5))||(Q.shAw>.5&&Q.amMark),SH=dig||Q.plant>.3||Q.shAw>.3?amShieldIn(B,sc,sa,k,V,T,dig,Q.amCrk):amShield(B,sc,sa,k,V,T);
  if(Q.plant>.5&&!(Q.shAw>.5)){/* 上のふちにかけた手（盾より手前） */B.disc(J.hdF[0],J.hdF[1]+.4*k,1.8*k,C[1],C[2],OUT);B.line(J.hdF[0]-1.2*k,J.hdF[1]+1.6*k,J.hdF[0]+1*k,J.hdF[1]+1.6*k,C[0],1)}
  Object.assign(J,{shield:SH.c,tip:SH.tip,shTop:SH.top,shFoot:SH.foot,hole:SH.hole,shA:sa,visor,shIn:SH.inX,dug:!!dig});return J}
  /* ---- 資料集から（ここまで） ---- */
 const AMS={k:1.16,hk:1.42,lk:.8,tk:.9,pose:{}};
 /* 立ち：盾の下の先を床に突き立て、それにもたれる（資料集の AMI） */
 const AMI={ua:2.6,fa:2.7,sw:null,ua2:1.85,fa2:2.1,lean:.36,cr:2.3,hd:.34,ff:-8,fb:11,plant:1,shX:-3};
 /* 立ち絵（am_idle）：息をしない。64Fごとに兜がカタリと鳴り（面頬がゆれる）、盾にあずけた体が少しずり落ちて止まる（資料集の amIdlePP） */
 const amIdle=t=>{const Q=Object.assign({},AMI),d=t%64;Q.rat=d<2?1:d<4?.4:0;if(Q.plant>.9&&d<6){Q.lean+=d<3?.035:.015;Q.cr+=d<3?.5:.2}return Q};
 const isAM=e=>!!e&&e.kind==='armor';
 /* ---- 登録（T132の形）。?new のときだけ（neu）。技・パリィされ・やられ・出現などは T153〜T155 ---- */
 defKind({is:isAM,neu:true,nat:true,noTint:true,dy:true,
  size:[AMW,AMHH+AMB],posture:e=>{st(e).sdy=-AMB;return amIdle(G.anim)},draw:(B,e,R,posture,t)=>armorFig(B,(AMW>>1)+AM_OX,AMFL,AMS,Object.assign({tint:e.tint||'n'},posture),t),
  /* 合図の場所：盾の前の上の角（資料集の cues） */
  tip:(e,R,x,y)=>scr(R.J.tip,x,y,AMW,AMHH+AMB),star:(J,x,y)=>scr(J.head,x,y,AMW,AMHH+AMB),
  /* 床より下は、盾の刺さった口と床のひび（tag 4）だけを残す（足や縁どりが床にもぐって見えないように） */
  post:B=>{for(let y=AMFL;y<B.h;y++)for(let x=0;x<B.w;x++){const i=y*B.w+x;if(B.t[i]!==4){B.c[i]=0;B.t[i]=0}}},
  shw:()=>12});
});
