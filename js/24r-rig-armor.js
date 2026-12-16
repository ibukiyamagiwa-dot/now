/* ===== 骨組み：鉄の守り手（design/v2/armor.js。T152）。
   共有の部分（Buf・PDEF・joints・add・rot・lerp・INK など）と入口（render・on・tip など）は js/24r-rig.js。ここの名前は、ほかの骨組みのファイルと一つの入れ物（RIG の中）を分けあう（RIG.def）。
   ほかの骨組みのファイルの名前も使えるが、使うときはそのファイルの名前を grep で引く。 ===== */
RIG.def('armor',function(){
 /* ---- 鉄の守り手（T072・T073）：design/v2/armor.js の AMV・色・amShieldIn・amHole・amShield・amSeg・amGap・amInk・amEye・amHelm・amVisor・armorFig をそのまま移したもの（下の「資料集から」の間。直すときは資料集を先に直して写し直す）。
   中身のない鎧が、盾の下の先を床に突き立ててもたれて立つ。いまの赤い目（EYE.armor）とこん棒、盾の絵（armorShield）は使わない（紫の段だけ、兜の奥に目が一つ）。体は光らない。
   資料集どおり k=1.16 で、ゲームの拡大はかけない（nat）。覚悟の段は AMV の鉄と盾の色そのもので出すので、ゲームの段の色（nCol の tint）は重ねない。
   盾の刺さった口のひびは床の下へ走る。敵の絵は床で切られる（floorClip）ので、床から下の段（tag 4 の床の石とひびだけ）は、絵とは別に floorPx で描く（R.under。T153）。床の石とひびは tag 4 で、白い光・色あせをかけない。
   ちがうのは、姿勢の入れ物の名前 P を Q にしたこと、資料集が PDEF に足していた姿勢の初めの値を AMPDEF に分けたこと、床の高さ FL を AMFL にしたこと、
   盾の刺さる深さ AMDIG を台帳の【鉄の守り手：盾の刺さる深さ】から読むことだけ（台帳の P とぶつけない。CLAUDE.md の決まり⑤） ---- */
 const AMW=96/* T154：ブレイクで床に倒れた盾が、絵の左の端で切れない幅 */,AMHH=60,AMUB=4/* 床から下に描く段（盾の刺さった口と床のひび） */,AM_OX=4,AMFL=AMHH;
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
 /* ---- 技（T153）：design/v2/armor.js の am_bash・am_block・am_reguard・am_tip ----
    盾ごと打つ：床から盾を引き抜いて14Fで構えきり（AMST）、合図はいまのゲームの「待ち20Fのあと」のまま、当たりの AM_DASH F前から踏みこんで（x【鉄の守り手：踏みこみ】）盾ごと打つ（AMTH）。
      打ったあと30Fで盾を床に突き立て直す。抜いたあとの床の穴は、ゲームの立ち位置（ENX）に残す。
      資料集は踏みこみが3Fだが、ゲームの間合いは資料集のカードより AM_REACH だけ遠いので、6Fにした（盗賊の TH_DASH と同じ。→ 仮）。
    盾で防ぐ：盾を構えているあいだに斬られると（20-hero.js の e.blkAt）、盾だけが少し押されて鳴り、主人公のうすい青の小さく暗い火花が散る。のけぞらない。
    盾が崩れる（パリィで e.guardUp が切れる）：もたれていた盾が前へ倒れ、体がくずれる（AMDN。16Fで移る。パリィされの絵は T154）。
    構え直す（e.guardUp が戻る）：腕だけが盾を持ち上げ、ガシャンと床に突き立て直す（14F）。すぐ敵の番が来るときは、盾ごと打つの構えまでに間に合うよう8Fにつめる。
    説明の絵（am_tip）：初めて盾が崩れたとき一度だけ（記録は parryRPG.tips の amTip。ゲームの tipOnce と同じく、本番の戦いだけ）、盾だけを大きく描いた絵を場面のまん中の上に出す（110F）。盾が割れるのはこの絵の中だけ */
 const AMBASE=Object.assign({},PDEF,AMPDEF,{x:0});
 const AMST={plant:0,ua:1.25,fa:-2.6,ua2:1.6,fa2:1.2,lean:-.3,cr:3.5,hd:-.12,ff:-10,fb:7,x:6,shT:-.32,shY:-2};/* 盾ごと打つの構え：盾を肩へ引きつけ、体をうしろへ起こす */
 const AMTH={plant:0,ua:3.1,fa:3.05,ua2:1.4,fa2:1.2,lean:.36,cr:3,hd:-.08,ff:-14,fb:11,x:-19,shT:.06};/* 打つ：盾ごと前へ */
 const AMDN={plant:0,ua:2.5,fa:2.4,ua2:1.7,fa2:1.9,lean:.45,cr:4.2,hd:.5,ff:-3,fb:9,vis:.6,shAw:1,shAx:-26,shAy:-7,shAa:1.62};/* 盾が崩れたあいだ（資料集の変更 T220、ゲームは T225）：盾は手を離れて前の床にあお向けに落ち（穴が上）、支えを失った体は、からっぽの手をだらりと盾の上へ下げたまま、かがんでふらつく。ひざはつかない（ひざをつくのはブレイク） */
 /* 盾が崩れたあいだのふらつき（資料集の amDnPP）：前へゆっくり傾いては戻り（96Fで一往復）、64Fごとにカタリと鳴って少しずり落ちて止まる */
 const amDnPP=(o,t)=>{const w=Math.sin(t*TAU/96);o.lean+=.04*w;o.hd+=.03*w;o.cr+=.4*Math.max(0,w);const d=((t%64)+64)%64;o.rat=d<2?1:d<4?.4:0;if(d<6){o.lean+=d<3?.04:.02;o.cr+=d<3?.6:.25}return o};
 const AMRG=Object.assign({},AMI,{shT:-.1,cr:2,hd:.1});/* 構え直す：突き立てる直前 */
 const AM_LIFT=14,AM_DASH=6,AM_END=62/* 当たりから立ち絵に戻りきるまで（資料集の len 110 − 当たり 48） */,AM_PLANT=41/* 当たりから、盾を床に突き立て直すまで */,AM_DN=16,AM_RG=14,AM_RGQ=8;
 const AM_REACH=()=>(EX-HX-(92+AM_OX-26))/AMS.k/* 資料集のカードとゲームの間合いの差（k をかける前） */;
 const AMFXW=['#ffffff','#bfe8ff'],AMHSL=['#dff2ff','#8ab8e0','#5a7ca8'];
 function amKeyAt(ks,T){let a=ks[0],b=null;for(const k of ks){if(k.t<=T)a=k;if(k.t>=T){b=k;break}}const A=Object.assign({},AMBASE,a.p);if(!b||b===a)return A;
  const Bp=Object.assign({},AMBASE,b.p),u=(EZ[b.e||'io']||ease[b.e])(cl01((T-a.t)/(b.t-a.t))),o={};for(const k in Bp)o[k]=typeof A[k]==='number'&&typeof Bp[k]==='number'?A[k]+(Bp[k]-A[k])*u:(u<.5?A[k]:Bp[k]);return o}
 /* 構え直す（資料集の am_reguard、変更 T220）：床の盾へからっぽの手をのばしてふちをつかみ（カタリ）、一気に引き起こして、ガシャンと床に突き立て、またもたれる。
    資料集は 44F（つかむのが30F、突き立てるのが44F）。ゲームは【鉄の守り手：構え直し】に縮めて、時刻の割合はそのまま（→ 仮） */
 const AMGRAB=Object.assign({},AMDN,{lean:.72,cr:6,hd:.6,ua:2.95,fa:3.0}),AMGRAB2=Object.assign({},AMDN,{lean:.74,cr:6.2,hd:.62,ua:3.0,fa:3.05});
 const amRgL=()=>Math.max(8,Math.round(P.amRgF)),amRgGrab=L=>Math.round(L*30/44);
 function amRgKs(L){const r=x=>Math.round(L*x/44);return[{t:0,p:AMDN},{t:r(22),p:AMDN},{t:r(30),p:AMGRAB,e:'io'},{t:r(33),p:AMGRAB2},{t:L-Math.max(2,r(4)),p:AMRG,e:'io'},{t:L,p:AMI,e:'in'}]}
 /* ---- パリィされ・ブレイク・やられ（T154）：design/v2/armor.js の am_pry・am_brk・am_rec・am_hurt・am_mhurt ----
    パリィされ（大だけ。技が一つなので）：盾がはね上がり、中身のない腕ごと体がのけぞる。弾いた瞬間だけ、盾のまん中の穴に主人公のうすい青がのぞく。止まりの終わりに盾と兜が鳴る。
      のけぞりは資料集の minX（−14）を、ゲームの間合いに直した所より前へは出ない（主人公に重ならない）。そのあと、盾が崩れた形（T153 の AMDN）へ落ちる。
    ブレイク：のけぞったあと、盾が手を離れて前へ倒れ（床にあお向け、穴が上）、体はひざをついて手を盾へのばす。体はゲームの立ち位置へ戻る。盾が落ちた所に土ぼこり。
    立て直し（am_rec）：ブレイクが解けたとき（ゲームでは、構え直しと同じ時）、盾を床から一気に引き起こして突き立て直す（6F、少し行き過ぎて収まる）。
    やられ：崩れた姿で斬られると、体はあまり押されず、兜が浮いて面頬が振れ、首と腰のすき間からくらやみが少しこぼれる。
    まほうのやられ：盾にもたれたまま、上から押されて沈み、胸の帯のあいだが内側から光り（空っぽなのが見える）、両脚のあいだの床に光の輪。盾は動かず、盾の面は光らない。
      頭上のすき間と光の一筋は、ゲームでは主人公のまほうの絵（ほのお・かみなり・ひかり）が来るので描かない（爆弾岩の雷と同じ）。光る色は、まほうの色に合わせた（→ 仮） */
 const amKit=P0=>Object.assign({},P0,{plant:0,ua:4.25,fa:4.6,ua2:1.3,fa2:1.0,lean:-.42,cr:2.5,hd:-.42,ff:-12,fb:9,x:(P0.x||0)+7,shT:-.75,shY:-3,rat:1,vis:.8});
 const AM_MINX=()=>-14-AM_REACH();
 const AMBRK0={plant:0,kn:.8,lean:.7,hd:.55,cr:4.5,ua:2.55,fa:2.35,ua2:1.6,fa2:1.9,ff:-8,fb:7,shAw:1,shAx:-34,shAy:-7,shAa:1.62,vis:.9,gapX:.8};
 const AMBRK=t=>Object.assign({},AMBASE,AMBRK0,{fa:AMBRK0.fa+Math.sin(t*.5)*.035,hd:AMBRK0.hd+Math.sin(t*.06)*.03});
 const AMRECI=Object.assign({},AMBASE,AMI,{shAw:0,shAx:0,shAy:0,shAa:0,gapX:0,kn:0,vis:0});
 const AM_BRK_AT=6,AM_SNAP=6,AM_PL=4/* 立て直しで盾が床に刺さる所 */,AM_REC=12;
 const AM_MS=4,AM_MDN=Object.assign({},AMI,{cr:AMI.cr+2.8,hd:AMI.hd+.3,lean:AMI.lean+.08,gapX:1.6,ua:AMI.ua+.18,fa:AMI.fa+.2});
 const AM_MH_KS=[{t:0,p:AMI},{t:AM_MS,p:AM_MDN,e:'out'},{t:AM_MS+8,p:AM_MDN},{t:AM_MS+16,p:Object.assign({},AMI,{cr:AMI.cr+.6,gapX:.3}),e:'io'},{t:AM_MS+22,p:AMI,e:'in'}],AM_MH_LEN=AM_MS+22;
 const AMMCOL=[null,['#7fe3ff','#e8fbff'],['#ffe14a','#fff8d0'],['#ff9a3a','#fff3b0']];/* 段の色（T083 で 1 ひかり・2 かみなり・3 ほのお に入れかえた） */
 const amH=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
 /* ---- 出現・ひまなとき・撃破（T155）：design/v2/armor.js の am_enter・am_bored・am_down ----
    出現：床に突き立った盾と、その足もとの鉄の山（撃破の最後の絵と同じ）から、くらやみの糸が立ちのぼり、鎧が山から起き上がる。先にのびるのは盾の上のふちへの手（130F）。
    ひまなとき：兜をゆっくりうしろへ向けて、自分のうしろをたしかめる。前へ向き直り、盾にあずけた体が少しずり落ちる（150F）。
    撃破：崩れた姿で最後の一撃を受け、最後の力で盾を床に突き立てる。閃光のあと、鎧は盾の足もとに鉄の山になり、兜が転がって止まる。盾だけが立ち残る。
      撃破の時間は、資料集の96Fを、ゲームの撃破の長さにのばして写す（毒キノコと同じ）。閃光は資料集のかけらの時刻（14F）。芯のかけらは ko2.js の KOMAT.am */
 const AM_ENTER_LEN=130,AME_TH=8,AME_R0=26,AME_RG=AME_R0+22,AME_R1=80;
 const AMRISE={plant:1,ua:3.9,fa:4.05,ua2:2.5,fa2:2.7,lean:1.02,cr:6,hd:1.05,ff:-6,fb:9};
 const AM_ENTER_KS=[{t:0,p:Object.assign({},AMRISE,{amSink:44})},{t:AME_R0,p:Object.assign({},AMRISE,{amSink:44})},{t:AME_RG,p:Object.assign({},AMRISE,{amSink:0}),e:'out'},{t:AME_RG+8,p:AMRISE},
  {t:AME_R1-6,p:Object.assign({},AMI,{lean:.52,cr:3,hd:.32}),e:'io'},{t:AME_R1,p:AMI,e:'in'},{t:AM_ENTER_LEN,p:AMI}];
 const AMB_T=24,AMB_B=36,AMB_H=84,AMB_F=96,AM_BORED_LEN=150,AMLOOK=Object.assign({},AMI,{hdTurn:-1,hd:.18,lean:.3,ua2:1.35,fa2:1.25});
 const AM_BORED_KS=[{t:0,p:AMI},{t:AMB_T,p:AMI},{t:AMB_B,p:AMLOOK,e:'io'},{t:AMB_H,p:AMLOOK},{t:AMB_F,p:AMI,e:'io'},{t:AM_BORED_LEN,p:AMI}];
 const AMD_P=12,AMD_G=15,AM_DOWN_SRC=96,AMDNK=Object.assign({},AMI,{lean:.55,cr:4,hd:.55});
 const AM_DOWN_KS=[{t:0,p:AMDN},{t:3,p:Object.assign({},AMDN,{x:3,hd:.2,lean:.45}),e:'out'},{t:AMD_P-2,p:Object.assign({},AMDNK,{ua:2.95,fa:2.95}),e:'io'},{t:AMD_P,p:AMDNK,e:'in'},{t:AM_DOWN_SRC,p:AMDNK}];
 const KOAM={frag:['#424a58','#252a34','#7c8696','#2e323c'],smoke:['#2e2238','#3e3448']},AM_FLASH=14,AM_FLASH_Y=20;
 const amDownT=(e,d)=>Math.min(AM_DOWN_SRC,Math.round(Math.max(0,d)*AM_DOWN_SRC/downLen(e)));
 const AMOX=(AMW>>1)+AM_OX,AMHELM=[AMOX-14,AMFL-4.4,1.75];
 /* 立ち絵で床に突き立てた盾の位置（出現の始めと撃破の終わりに、盾だけが立ち残る所） */
 let AM_SHI=null;const amSHI=()=>{if(!AM_SHI){const T=new Buf(AMW,AMHH+AMUB),J=armorFig(T,AMOX,AMFL,AMS,Object.assign({tint:'n'},AMBASE,AMI),0);AM_SHI={shAx:J.shield[0]-AMOX,shAy:J.shield[1]-AMFL,shAa:J.shA,amMark:1,shAw:1}}return AM_SHI};
 /* 鉄の山（資料集の amHeap）：u は残っている量（出現で山が体に戻っていく）。hd は兜の位置と傾き */
 function amHeap(B,ox,V,u,hd){const C=V.pl,k=1.16,f=AMFL,P=(x,y)=>[ox+x*k,f+y*k],ok=th=>u>th;
  if(ok(.85))B.poly([P(-15,0),P(-4.5,0),P(-3.6,-2.6),P(-9,-4.2),P(-14.2,-2.2)],C[0],C[1],OUT);
  if(ok(.55)){B.thick(P(-19.5,-1.2),P(-12.5,-2.4),2.1*k,C[0],C[1],OUT);B.thick(P(-1.6,-1.4),P(4.8,-.6),2*k,C[1],C[2],C[0]);B.disc(...P(-12.8,-2.6),1*k,AMVOID,AMVOID,AMVOID)}
  if(ok(.4))B.poly([P(-6.4,-1.6),P(2.8,-2.4),P(3.4,-4.6),P(-5.6,-4.2)],C[1],C[2],C[0]);
  if(ok(.3))for(const[a,b]of[[[-11,-4.6],[-6.6,-6.4]],[[-4.2,-5.2],[1.6,-4.8]]]){const p=P(...a),q=P(...b);B.thick(p,q,.9*k,C[1],C[2],C[0])}
  if(ok(.2)){const c=P(-7.6,-6.2);B.disc(c[0],c[1],2.6*k,C[1],C[2],C[0]);B.line(c[0]-1.6,c[1]+1.4,c[0]+1.8,c[1]+1.2,C[3],1)}
  if(ok(.1)){const c=P(-20.6,-1.2);B.disc(c[0],c[1],1.7*k,C[1],C[2],OUT)}
  if(hd){const hk=k*1.42,hc=[hd[0],hd[1]],a=hd[2],H=v=>add(hc,rot([v[0]*hk,v[1]*hk],a));amHelm(B,H,V);
   const hg=H([-4.5,3]);B.poly([hg,add(hg,[2.2,.6]),add(hg,[2.6,2.6]),add(hg,[.4,2.2])],C[2],C[3],OUT)}}
 /* くらやみの糸（資料集の amThreads）：山のすき間から立ちのぼり、盾の上のふちのほうへゆらぐ */
 function amThreads(B,ox,u,t){for(let i=0;i<4;i++){const x0=ox+(-17+i*4.6+amH(i,9)*2)*1.16,L=(14+amH(i,4)*16)*u,ph=amH(i,6)*6;for(let q=0;q<L;q++){const x=x0+Math.sin(q*.22+t*.12+ph)*1.6-q*.18*(i<2?1:-.3),y=AMFL-2-q;B.set(x,y,q>L-3?INK.hi:q%3?INK.col:INK.lo,3)}}}
 function amEnterPose(t){const o=amKeyAt(AM_ENTER_KS,t);if(t<AME_R1+2)Object.assign(o,amSHI());else o.shAw=0;if(t<AME_R0)o.amGone=1;if(t>=AME_R1+2){const q=amIdle(t-AME_R1-2);o.rat=q.rat;o.lean+=q.lean-AMI.lean;o.cr+=q.cr-AMI.cr}if(t>=AME_R1&&t<AME_R1+6){o.vis=(o.vis||0)+(t<AME_R1+3?.9:.4);o.rat=1}return o}
 function amEnterFx(B,J,t,V){const u=t<AME_R0?1:Math.max(0,1-(t-AME_R0)/(AME_RG-AME_R0));if(u>0)amHeap(B,AMOX,V,u,t<AME_R0+2?AMHELM:null);
  if(t>=AME_TH&&t<AME_R0+20)amThreads(B,AMOX,Math.min(1,(t-AME_TH)/14)*(t<AME_R0?1:Math.max(0,1-(t-AME_R0)/20)),t);
  amClank(B,J.shTop,t-AME_RG);amClank(B,J.shTop,t-AME_R1);amDust(B,J.shFoot,t-AME_R1+1);if(t>=AME_R0&&t<AME_R0+12)amDust(B,[AMOX-6,AMFL],t-AME_R0)}
 function amBoredPose(t){const o=amKeyAt(AM_BORED_KS,t),d=t-AMB_F-4;if(d>=0&&d<8){o.rat=d<2?1:.3;o.lean+=d<3?.05:.03;o.cr+=d<3?.8:.4}else if(d>=8){o.lean+=.03;o.cr+=.4}return o}
 function amDownPose(T){const o=amKeyAt(AM_DOWN_KS,T);o.rat=T<4?1:0;o.vis=T<6?.8:T<AMD_P+3?.5:0;o.amCrk=Math.max(0,Math.min(1,(T-AMD_P+1)/3));if(T>=AMD_G){Object.assign(o,amSHI());o.amGone=1}return o}
 function amDownFx(B,J,T,V){amDust(B,J.shFoot,T-AMD_P);amClank(B,J.shTop,T-AMD_P);if(T<AMD_G)return;const d=T-AMD_G;
  /* 兜：頭の高さから落ち、一度はねて、盾の足もとへ転がって止まる */const u=Math.min(1,d/12),x=lerp(AMOX-2,AMHELM[0],Math.min(1,d/26)),y=u<1?lerp(AMFL-36,AMHELM[1],u*u):AMHELM[1]-(d<20?Math.abs(Math.sin((d-12)/8*Math.PI))*2.5:0),a=lerp(-.2,AMHELM[2],Math.min(1,d/26));
  amHeap(B,AMOX,V,1,[x,y,a]);amDust(B,[AMOX-6,AMFL],d-1);if(d>=12&&d<20&&d%4===0)amClank(B,[x,y-4],0)}
 /* この番の盾ごと打つ：時刻はゲームの撃から（始まり・合図・撃）。rg：番の始めに盾を構え直す（崩れたあとの番） */
 function amPlan(L,rg){const s=L.find(q=>!q.cx&&!q.fake);if(!s)return null;const st=s.start,c=s.cue,h=s.impact,q=cl01((c-st)/20),G0=rg==='rec'?AM_RGQ:rg?Math.min(amRgL(),Math.max(0,c-st-20)||AM_RGQ):0,ks=[];/* rg：'rg'（崩れから構え直す）・'rec'（ブレイクから盾を突き立て直す、T154） */let last=-1e9;const put=(t,p,ez)=>{t=Math.max(t,last);ks.push({t,p,e:ez});last=t};
  const TH=Object.assign({},AMTH,{x:P.amStep-AM_REACH()}),up=Math.min(c,st+G0+AM_LIFT*q);
  if(rg==='rec'){put(st,AMBRK(0));put(st+AM_SNAP,AMRECI,'back');put(st+G0,AMI,'io')}else if(rg){for(const k of amRgKs(G0))put(st+k.t,k.p,k.e)}else put(st,AMI);
  put(up,AMST,'out');put(h-AM_DASH,Object.assign({},AMST,{x:2,cr:4.4}),'io');put(h,TH,'in');put(h+14,TH);put(h+44,AMI,'io');
  return{s,st,c,h,up,b0:st+G0,ks,back:h+AM_END,rgS:rg==='rec'?st+AM_PL:rg?st+G0:null,rgG:rg&&rg!=='rec'?st+amRgGrab(G0):null}}
 function amPose(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;R.rx=R.rx||[];R.hurt=R.hurt||[];R.seen=R.seen||new WeakSet();
  R.enterT=R.boredT=R.downT=null;
  /* 撃破・出現は資料集のキーのまま（弾かれ・斬られを重ねない）。撃破は、倒れる前の姿勢から4Fでつなぐ */
  if(G.ko){let o;if(G.ko.down0!=null){R.downT=amDownT(e,koDownD());if(R.koFrom==null)R.koFrom=R.prev||Object.assign({},AMBASE,AMDN);o=amDownPose(R.downT);if(R.downT<4){const x=o.x;o=mixP(R.koFrom,o,ease.out(cl01(R.downT/4)));o.x=x}}else o=R.prev||Object.assign({},AMBASE,AMDN);R.key='ko';R.prev=o;return amOut(R,o)}
  R.koFrom=null;
  if(G.state==='enter'&&G.enter&&G.enter.rig){R.enterT=G.enter.t;const o=amEnterPose(R.enterT);R.key='enter';R.prev=o;R.from=null;R.up=e.guardUp!==false;R.brk=!!e.broken;return amOut(R,o)}
  /* 盾が崩れた・構え直した（ゲームの e.guardUp の変わり目） */
  const up=e.guardUp!==false;if(R.up==null)R.up=up;
  if(R.up&&!up){R.dnAt=t;R.rgAt=R.rgS=R.rgG=R.recAt=null;if(G.mode==='run'&&typeof TIPS==='object'&&!TIPS.amTip){TIPS.amTip=1;try{localStorage.setItem('parryRPG.tips',JSON.stringify(TIPS))}catch(_){}R.tipAt=t}}
  if(!R.up&&up){R.rgAt=t;R.dnAt=null}
  R.up=up;
  /* ブレイクが解けた（ゲームでは、構え直しと同じ時に解ける）：盾を床から引き起こして突き立て直す（am_rec） */
  const brk=!!e.broken;if(R.brk&&!brk){R.recAt=t;R.rgAt=null}R.brk=brk;
  if(G.state==='enemy'&&G.en===e&&G.strikes&&R.amL!==G.strikes){R.amL=G.strikes;R.pl=amPlan(G.strikes,R.recAt!=null&&t-R.recAt<4?'rec':R.rgAt!=null&&t-R.rgAt<4?'rg':null);if(R.pl&&R.pl.rgS!=null)R.rgAt=R.recAt=null}
  const inTurn=G.state==='enemy'&&G.en===e&&R.amL===G.strikes;if(inTurn)R.base=t-G.et;
  const pl=R.pl,T=pl?t-R.base:0;let o,key;R.rgS=pl&&pl.rgS!=null?R.base+pl.rgS:R.rgAt!=null?R.rgAt+amRgL():R.recAt!=null?R.recAt+AM_PL:R.rgS;R.rgG=pl&&pl.rgG!=null?R.base+pl.rgG:R.rgAt!=null?R.rgAt+amRgGrab(amRgL()):R.rgG;
  if(brk){key='brk'}
  else if(pl&&T>=pl.ks[0].t&&T<pl.back){key='atk';o=amKeyAt(pl.ks,T)}
  else if(R.recAt!=null&&t-R.recAt<AM_REC){key='rec';const d=t-R.recAt;o=d<AM_SNAP?mixP(AMBRK(t),AMRECI,ease.back(d/AM_SNAP)):Object.assign({},AMBASE,amIdle(d-AM_SNAP))}
  else if(!up){key='dn';o=amDnPP(Object.assign({},AMBASE,AMDN),t-(R.dnAt!=null?R.dnAt+AM_DN:0))}
  else if(R.rgAt!=null&&t-R.rgAt<amRgL()){key='rg';o=amKeyAt(amRgKs(amRgL()),t-R.rgAt);if(t-R.rgAt<Math.round(amRgL()*22/44))amDnPP(o,t-R.rgAt)}
  else if(G.bored&&G.state==='cmd'&&e===G.en){key='bored';R.boredT=t-G.bored.at;o=amBoredPose(R.boredT)}
  else{key='idle';o=Object.assign({},AMBASE,R.rgS!=null&&t>=R.rgS?amIdle(t-R.rgS):amIdle(t))}
  if(key!=='atk'&&key!=='brk'&&!inTurn)R.pl=null;
  if(key!==R.key){R.key=key;R.from=R.prev;R.at=t;R.dur=key==='rg'||key==='rec'||key==='idle'&&R.from&&(R.rgAt!=null||R.recAt!=null)?0:6}
  if(key==='brk')o=Object.assign({},R.from||AMBASE);else if(R.from&&t-R.at<R.dur)o=mixP(R.from,o,ease.io(cl01((t-R.at)/R.dur)));
  o=Object.assign({},o);
  /* パリィされ（am_pry）：弾かれた瞬間の姿勢（技のキーの撃の時刻）から、盾がはね上がって体がのけぞる形へ。そのあと、盾が崩れた形（AMDN）へ落ちる */
  if(G.state==='enemy'&&G.en===e&&G.strikes)for(const q of G.strikes){if(q.done&&q.res==='parry'&&!q.cx&&!q.fake&&!R.seen.has(q)){R.seen.add(q);const PS=pl?amKeyAt(pl.ks,q.impact):Object.assign({},AMBASE),mn=AM_MINX();if(PS.x!=null&&PS.x<mn)PS.x=mn;R.rx.push({at:t-Math.max(0,G.et-q.impact),kind:'b',T:amKit(PS)})}}
  R.rx=R.rx.filter(r=>t-r.at<STOP+60);
  /* 弾かれて盾が崩れる：打った形から、盾が前へ倒れて体がくずれる（横の位置は技のまま戻る） */
  if(!up&&key==='atk'&&R.dnAt!=null){const x=o.x;o=mixP(o,Object.assign({},AMBASE,AMDN),ease.io(cl01((t-R.dnAt)/AM_DN)));o.x=x}
  for(const r of R.rx){const d=t-r.at,w=key==='brk'&&d>=0?Math.min(1,(d+1)/4):pryW(r,d);if(w>0)o=mixP(o,r.T,w);if(d>=0&&key==='atk')o.x=Math.max(o.x||0,r.T.x)/* 弾かれたあと、主人公の方へ戻らない */;if(d>=0&&d<STOP)o.x=(o.x||0)+((t&1)?1:-1)*2*(1-d/STOP)}
  /* ブレイク（am_brk）：のけぞったあと、止まりの6F後から16Fで、盾が手を離れて前へ倒れ、体がひざをつく */
  if(key==='brk'){const r=R.rx.length?R.rx[R.rx.length-1]:null,T0=(r?r.at:R.at)+STOP+AM_BRK_AT,u=ease.io(cl01((t-T0)/16));if(u>0)o=mixP(o,AMBRK(t),u)}
  /* やられ：斬られたら am_hurt（崩れた姿から）、ブレイク中は am_rec の押され方。まほうで受けたら、盾を構えたままでも am_mhurt（盾は刺さったまま、体が上から押されて沈む） */
  /* パリィで敵に入る傷（ゲームの e.hurt）は、パリィされの絵で見せるので、やられには数えない */
  if(e.hurt>0&&!R.lastHurt&&G.state!=='enemy'){const pv=R.hurt[R.hurt.length-1],two=!!pv&&t-pv.at<30,mag=!!(G.act&&G.act.n===2);R.hurt.push({at:t,two,mag,lv:mag?G.act.lv:0,up:up&&!brk&&key!=='atk'})}R.lastHurt=e.hurt;
  R.hurt=R.hurt.filter(h=>t-h.at<60);
  {let A=0,Bk=0;for(const h of R.hurt){const d=t-h.at;
    if(h.mag&&h.up){if(d<AM_MH_LEN){const x=o.x||0,M=amKeyAt(AM_MH_KS,d);o=Object.assign(mixP(o,M,1),{x});if(d<AM_MS)o.x+=((t&1)?.8:-.8)*(1-d/AM_MS);if(d<AM_MS+6){o.rat=1;o.vis=(o.vis||0)+.9}else if(d>=AM_MS+20&&d<AM_MS+24){o.rat=1;o.vis=(o.vis||0)+.4}}continue}
    if(h.two)Bk=Math.max(Bk,kb(d,9));else A=Math.max(A,kb(d,6))}
   const m=Math.max(A,Bk);if(m>0){if(key==='brk'){o.x=(o.x||0)+1*A+2*Bk;o.rat=(o.rat||0)+m;o.gapX=(o.gapX||0)+.8*m}
    else{o.x=(o.x||0)+1.4*A+2.4*Bk;o.rat=(o.rat||0)+1.2*m;o.vis=(o.vis||0)+.7*m;o.gapX=(o.gapX||0)+1.4*m;o.lean=(o.lean||0)-.1*Bk;o.hd=(o.hd||0)-(.35*A-.15*Bk)}}}
  /* 盾で防ぐ：盾だけが少し押されて戻る（資料集の am_block の HT〜HT+12） */
  const d=e.blkAt!=null?t-e.blkAt:-1;if(d>=0&&d<12&&up){const w=d<2?EZ.in(d/2):1-EZ.io((d-2)/10);o.x=(o.x||0)+2*w;o.shX=(o.shX||0)-1.7*w;o.shT=(o.shT||0)+.06*w}
  R.prev=o;return amOut(R,o)}
 const amOut=(R,o)=>{const Q=Object.assign({},o);R.sdx=Math.round((Q.x||0)*AMS.k);Q.x=0;R.posture=Q;return Q};
 /* 立ち絵の盾の刺さった口の場所（盾を抜いたあとの穴を、ゲームの立ち位置に残すため） */
 let AM_IN=null;const amIn=()=>{if(!AM_IN){const T=new Buf(AMW,AMHH+AMUB),J=armorFig(T,(AMW>>1)+AM_OX,AMFL,AMS,Object.assign({tint:'n'},AMI),0);AM_IN=J.shIn||[0,0]}return AM_IN};
 function amClank(B,p,d){if(!p||d<0||d>=5)return;for(let i=0;i<3;i++){const a=-1.2+i*.9;B.set(p[0]+Math.cos(a)*(2+d),p[1]+Math.sin(a)*(2+d),d<2?AMCLANK[1]:AMCLANK[0],5)}}
 function amDust(B,p,d){if(!p||d<0||d>=7)return;for(let i=0;i<5;i++){const sx=(i-2)*(1.4+d*.6),y=AMFL-(d<3?d:6-d)*.8*(1+(i%2));B.set(p[0]+sx,y,d<3?'#6a6270':'#4a4452',4)}}
 /* 技の光と粉（資料集の fx）。体と一緒に動くものだけ。穴は amFloor でゲームの立ち位置に描く */
 function amFx(B,J,e,R,t){const pl=R.key==='atk'?R.pl:null;
  if(pl){const T=t-R.base,H=pl.h,b=T-pl.b0;
   const d=T-H+3;if(d>=0&&d<5&&J.shTop)for(const p of[J.shTop,J.shield,J.shFoot])for(let i=0;i<5+d;i++)B.set(p[0]+4+i*1.6,p[1]+(p===J.shield?0:(p===J.shTop?1:-1)),i<3?AMFXW[1]:AMFXW[0],4);/* 盾が走った跡 */
   amDust(B,J.shFoot,b-1);amDust(B,J.shFoot,T-(H+AM_PLANT));amClank(B,J.shTop,T-(H+AM_PLANT));/* 床から盾を抜く・突き立て直す */
   amClank(B,J.footF,T-pl.up);const g=T-H;if(g>=0&&g<8)for(let q=0;q<6;q++)B.set(J.footF[0]-4+q*3,AMFL-((g+q)%3),'#5a5260',5)}
  /* 盾が崩れて床に落ちた：土ぼこりとカタリ（T225） */if(R.key==='dn'&&R.dnAt!=null){const g=t-R.dnAt-AM_DN+2;amDust(B,J.shFoot,g);amClank(B,J.shield,g)}
  /* 構え直す：床の盾のふちをつかむ（カタリ。T225）、突き立てる（ガシャン） */if(R.rgG!=null)amClank(B,J.shield,t-R.rgG-1);if(R.rgS!=null){const d=t-R.rgS;amClank(B,J.shTop||J.tip,d);amDust(B,J.shFoot,d+1);if(d>=0&&d<3)amClank(B,J.visor,d)}
  /* パリィされ：弾いた瞬間だけ、盾の穴に主人公のうすい青がのぞく。止まりの終わりに盾の上のふちと兜が鳴る。ブレイクでは、盾が床に落ちた所に土ぼこり */
  for(const r of R.rx||[]){const d=t-r.at;if(d>=0&&d<STOP-6&&J.hole){const c=J.hole;B.disc(c[0],c[1],1.4,d<3?AMHSL[1]:AMHSL[0],d<3?AMHSL[1]:AMHSL[0],AMHSL[0],4)}amClank(B,J.shTop,d-STOP);amClank(B,J.visor,d-STOP-2);
   if(R.key==='brk'&&r===R.rx[R.rx.length-1]){const g=d-STOP-AM_BRK_AT-12;amDust(B,[(AMW>>1)+AM_OX-34,AMFL],g);amClank(B,J.shield,g)}}
  for(const h of R.hurt||[]){const d=t-h.at;
   /* やられ：首と腰のすき間から、くらやみが少しこぼれて消える */
   if(!(h.mag&&h.up)){if(d>=0&&d<16)for(const[p,n]of[[J.neck,3],[J.hip,4]]){if(!p)continue;for(let i=0;i<n;i++){const q=amH(i,h.two?8:5),x=p[0]+2+d*(.5+q)*.8,y=p[1]-2-d*(.4+q)*.7;if(d<12||(d+i)%2)B.set(x,y,d<4?INK.hi:d<9?INK.col:INK.lo,5)}}
    if(!h.mag)continue}
   /* まほうのやられ：光が体の中を通りぬける（胸の帯のあいだの暗がりが内側から光る）。両脚のあいだの床に光の輪、腰から床へ光の糸 */
   const c=AMMCOL[h.lv]||AMMCOL[3];
   if(d>=0&&d<AM_MS+10&&J.hpF&&J.hpB){const x0=Math.max(0,Math.floor(Math.min(J.hpF[0],J.head[0])-8)),x1=Math.min(B.w-1,J.hpB[0]+8),y0=Math.max(0,Math.floor(J.neck[1]-2)),y1=Math.min(AMFL-1,J.hip[1]+4),u=d<AM_MS?1:1-(d-AM_MS)/10;
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*B.w+x;if(B.c[i]===AMVOID&&B.t[i]===1&&(d<AM_MS||amH(x,y)<u))B.c[i]=d<2?'#ffffff':(x+y)&1?c[1]:c[0]}
    const fx0=(J.footF[0]+J.footB[0])/2,rr=2+Math.min(d,AM_MS+10)*.9;for(let a=0;a<32;a++){const th=a/32*TAU;if(a%2)B.set(fx0+Math.cos(th)*rr,AMFL+1+Math.sin(th)*rr*.25,d<AM_MS+3?c[1]:c[0],4)}
    for(let y=Math.round(J.hip[1]);y<AMFL&&d<AM_MS+4;y++)if((y+t)&1)B.set(Math.round(lerp(J.hip[0],fx0,(y-J.hip[1])/(AMFL-J.hip[1]))),y,c[0],5)}
   /* 上の輪郭だけが縁どられる（盾の面は光らない＝盾は関係ない） */
   if(d>=0&&d<AM_MS+1&&J.shield){const sx=J.shield[0]+6,sy=J.shTop[1]-1;for(let y=1;y<AMFL;y++)for(let x=0;x<B.w;x++){const i=y*B.w+x;if(!B.c[i]||B.t[i]!==1||B.c[i-B.w]||x<=sx&&y>=sy)continue;B.c[i]=d<2?'#ffffff':c[1]}}
   /* 光がぬけたあと、すき間からくらやみが少しこぼれる。兜が浮いて鳴り、かけ直した手が鳴る */
   if(d>=AM_MS&&d<AM_MS+18)for(const p of[J.neck,J.hip]){if(!p)continue;for(let i=0;i<3;i++){const q=amH(i,9),e2=d-AM_MS,x=p[0]+1+e2*(.4+q)*.7,y=p[1]-1-e2*(.4+q)*.6;if(e2<12||(e2+i)%2)B.set(x,y,e2<4?INK.hi:e2<10?INK.col:INK.lo,5)}}
   if(h.up){amClank(B,J.head,d);amClank(B,J.hdF,d-AM_MS-20)}}
  /* 盾で防ぐ：うすい青の小さく暗い火花（見切りの光ではないので白を使わない） */
  const d=e.blkAt!=null?t-e.blkAt:-1;if(d>=0&&d<6&&J.shield){const p=[J.shield[0]-4,J.shield[1]-6];for(let i=0;i<6;i++){const a=Math.PI*.6+i*.35;if(i%2||d<3)B.set(p[0]+Math.cos(a)*(1+d*1.1),p[1]+Math.sin(a)*(1+d),d<2?AMHSL[1]:AMHSL[0],4)}}}
 /* 床から下の段（盾の刺さった口と床のひび）と、盾を抜いたあとの穴：床で切られない所に描く */
 function amFloor(e,x,y){const R=st(e);
  if(R.under&&R.under.length){const x0=x-(AMW>>1),y0=y-AMHH;floorPx(()=>{for(const[ux,uy,c]of R.under)px(x0+ux,y0+uy,c)})}
  if(R.J&&!R.J.dug&&!G.ko){const T=new Buf(AMW,AMHH+AMUB),I=amIn();amHole(T,I[0],I[1],1,true);const x0=Math.round(ENX(e))-(AMW>>1),y0=FLOOR-AMHH,up=[],dn=[];
   for(let yy=0;yy<T.h;yy++)for(let xx=0;xx<T.w;xx++){const c=T.c[yy*T.w+xx];if(c)(yy<AMFL?up:dn).push([xx,yy,c])}
   for(const[ux,uy,c]of up)px(x0+ux,y0+uy,c);floorPx(()=>{for(const[ux,uy,c]of dn)px(x0+ux,y0+uy,c)})}}
 /* 説明の絵（am_tip）：盾だけを大きく描き、前の上の角に主人公の光が当たると、古い傷をたどって銀の抜けた穴を通って裂け、二つに割れて落ちる。あいだに、くらやみの糸が三本残る */
 const AM_TIP_LEN=110,AMTW=44,AMTH2=62,AMTCX=22,AMTCY=32,AM_TK=14,AM_TC=16,AM_TS=30,AM_K2=1.6/* 資料集は 2.2。ゲームでは、主人公が斬りに来たとき頭にかからない大きさにした（→ 仮） */;
 const AMCRACK=[[.6,-11.1],[.9,-8.6],[1.2,-6.4],[.5,-3.9],[.2,-1.6],[-.6,1.2],[.5,4.4],[-.3,7.6],[.2,10.4],[0,13]];
 const amCxAt=ly=>{for(let i=0;i+1<AMCRACK.length;i++){const a=AMCRACK[i],b=AMCRACK[i+1];if(ly<=b[1])return lerp(a[0],b[0],Math.max(0,(ly-a[1])/(b[1]-a[1])))}return 0};
 function amTipImg(t,V){const B=new Buf(AMTW,AMTH2),T2=new Buf(AMTW,AMTH2),SH=amShield(T2,[AMTCX,AMTCY],0,AM_K2,V,t),s=t<AM_TS?0:Math.min(1,(t-AM_TS)/22),sx=s*9,sy=Math.min(7.6,s*s*14),TCX=AMTCX,TCY=AMTCY,K2=AM_K2;
  for(let y=0;y<B.h;y++)for(let x=0;x<B.w;x++){const c=T2.c[y*B.w+x];if(!c)continue;const lx=(x-TCX)/K2,ly=(y-TCY)/K2,L=lx<amCxAt(ly),dx=L?-sx:sx,dy=sy+(L?(TCX-x):(x-TCX))*.06*s;B.set(x+dx,y+dy,c,1)}
  B.outline();
  const g=t<AM_TC?0:Math.min(1,(t-AM_TC)/12);if(g>0)for(let i=0;i+1<AMCRACK.length;i++){const a=AMCRACK[i],b=AMCRACK[i+1],f0=i/(AMCRACK.length-1),f1=(i+1)/(AMCRACK.length-1);if(g<=f0)break;const u=Math.min(1,(g-f0)/(f1-f0)),q=[lerp(a[0],b[0],u),lerp(a[1],b[1],u)];
   for(const side of s>0?[-1,1]:[0]){const o=[side*sx,sy];B.line(TCX+a[0]*K2+o[0],TCY+a[1]*K2+o[1],TCX+q[0]*K2+o[0],TCY+q[1]*K2+o[1],AMVOID,2)}}
  if(s>0)for(const ly of[-7,-1.6,6]){const lx=amCxAt(ly),y=TCY+ly*K2+sy,x0=TCX+lx*K2-sx,x1=TCX+lx*K2+sx;for(let x=x0+1;x<x1;x++)B.set(x,y+Math.sin((x-x0)*.7+t*.2)*.8,(x|0)%3?INK.col:INK.lo,3)}
  const d=t-AM_TK;if(d>=0&&d<8){const p=SH.tip;for(let i=0;i<8;i++){const a=i/8*TAU,r=2+d*1.4;B.set(p[0]+Math.cos(a)*r,p[1]+Math.sin(a)*r,i%2?AMHSL[1]:AMHSL[0],4)}}
  return B}
 function amFront(e){const R=st(e);if(R.tipAt==null)return;const d=G.anim-R.tipAt;if(d<0||d>=AM_TIP_LEN){if(d>=AM_TIP_LEN)R.tipAt=null;return}
  /* 場面のまん中の上に、盾だけを浮かべて出す（位置は → 仮）。まえは黒い枠の板にのせていたが、黒いカードのようで演出のじゃまだった（2026-12-16 Ibuki。T215）。盾の輪郭だけで背景から浮くので、枠はつけず、出入りを薄くする */
  const B=amTipImg(d,AMV[e.tint]||AMV.n),X=Math.round((HX+EX)/2)-(AMTW>>1),Y=AM_TIP_Y,fi=Math.max(1,P.amTipFadeF|0),a=Math.min(1,(d+1)/fi,(AM_TIP_LEN-d)/fi);
  l.globalAlpha=Math.max(0,a);for(let y=0;y<B.h;y++)for(let x=0;x<B.w;x++){const c=B.c[y*B.w+x];if(c)px(X+x,Y+y,c)}l.globalAlpha=1}
 const AM_TIP_Y=10;
 /* ---- 登録（T132の形）。T155 で ?new なしでも新しい絵にした（neu を外した）。技は T153、パリィされ・ブレイク・やられは T154（own）、出現・ひまなとき・撃破は T155 ----
    still：盾を床に突き立てて立つので、ゲームの上下の揺れ（idle）をかけない（揺れると盾の先が床から浮く） */
 defKind({is:isAM,nat:true,noTint:true,act:true,own:true,dx:true,still:true,/* 踏みこみは骨組みの x で歩くので、ゲームの寄せは重ねない */slide:()=>0,
  size:[AMW,AMHH],posture:amPose,
  draw:(B,e,R,posture,t)=>{const T=new Buf(AMW,AMHH+AMUB),V=AMV[e.tint]||AMV.n,J=armorFig(T,AMOX,AMFL,AMS,Object.assign({tint:e.tint||'n'},posture),t);
   if(R.enterT!=null)amEnterFx(T,J,R.enterT,V);else if(R.downT!=null)amDownFx(T,J,R.downT,V);else{amFx(T,J,e,R,t);if(R.boredT!=null){amClank(T,J.visor,R.boredT-AMB_B+2);amClank(T,J.shTop,R.boredT-AMB_F-4)}}
   /* 床より上は絵へ、床から下は床の石とひび（tag 4）だけを R.under へ（足や縁どりが床にもぐって見えないように） */
   const U=[];for(let y=0;y<T.h;y++)for(let x=0;x<T.w;x++){const i=y*T.w+x,c=T.c[i];if(!c)continue;if(y<AMFL)B.set(x,y,c,T.t[i]);else if(T.t[i]===4)U.push([x,y,c])}R.under=U;return J},
  /* 合図の場所：盾の前の上の角（資料集の cues） */
  tip:(e,R,x,y)=>scr(R.J.tip,x,y,AMW,AMHH),star:(J,x,y)=>scr(add(J.head,[2,-3]),x,y,AMW,AMHH)/* 資料集の星は頭の上14（ゲームは中心から11上に回す） */,
  fx:(e,x,y)=>{amFloor(e,x,y);return tip(e,x,y)},front:amFront,
  down:e=>({len:downLen(e),flash:AM_FLASH,y:AM_FLASH_Y,mat:KOAM}),
  bored:()=>({len:AM_BORED_LEN,taps:[]}),
  enter:()=>AM_ENTER_LEN,
  shw:()=>12});
});
