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
 const AMW=72,AMHH=60,AMUB=4/* 床から下に描く段（盾の刺さった口と床のひび） */,AM_OX=4,AMFL=AMHH;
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
 const AMDN={plant:0,ua:2.2,fa:2.1,ua2:1.55,fa2:1.7,lean:.62,cr:5.5,hd:.55,ff:-10,fb:12,shT:1.05,shX:-4,shY:-1,vis:.6};/* 盾が崩れたあと */
 const AMRG=Object.assign({},AMI,{shT:-.1,cr:2,hd:.1});/* 構え直す：突き立てる直前 */
 const AM_LIFT=14,AM_DASH=6,AM_END=62/* 当たりから立ち絵に戻りきるまで（資料集の len 110 − 当たり 48） */,AM_PLANT=41/* 当たりから、盾を床に突き立て直すまで */,AM_DN=16,AM_RG=14,AM_RGQ=8;
 const AM_REACH=()=>(EX-HX-(92+AM_OX-26))/AMS.k/* 資料集のカードとゲームの間合いの差（k をかける前） */;
 const AMFXW=['#ffffff','#bfe8ff'],AMHSL=['#dff2ff','#8ab8e0','#5a7ca8'];
 function amKeyAt(ks,T){let a=ks[0],b=null;for(const k of ks){if(k.t<=T)a=k;if(k.t>=T){b=k;break}}const A=Object.assign({},AMBASE,a.p);if(!b||b===a)return A;
  const Bp=Object.assign({},AMBASE,b.p),u=EZ[b.e||'io'](cl01((T-a.t)/(b.t-a.t))),o={};for(const k in Bp)o[k]=typeof A[k]==='number'&&typeof Bp[k]==='number'?A[k]+(Bp[k]-A[k])*u:(u<.5?A[k]:Bp[k]);return o}
 const AM_RG_KS=[{t:0,p:AMDN},{t:AM_RG-4,p:AMRG,e:'io'},{t:AM_RG,p:AMI,e:'in'}];
 /* この番の盾ごと打つ：時刻はゲームの撃から（始まり・合図・撃）。rg：番の始めに盾を構え直す（崩れたあとの番） */
 function amPlan(L,rg){const s=L.find(q=>!q.cx&&!q.fake);if(!s)return null;const st=s.start,c=s.cue,h=s.impact,q=cl01((c-st)/20),G0=rg?AM_RGQ:0,ks=[];let last=-1e9;const put=(t,p,ez)=>{t=Math.max(t,last);ks.push({t,p,e:ez});last=t};
  const TH=Object.assign({},AMTH,{x:P.amStep-AM_REACH()}),up=Math.min(c,st+G0+AM_LIFT*q);
  if(rg){put(st,AMDN);put(st+G0-2,AMRG,'io');put(st+G0,AMI,'in')}else put(st,AMI);
  put(up,AMST,'out');put(h-AM_DASH,Object.assign({},AMST,{x:2,cr:4.4}),'io');put(h,TH,'in');put(h+14,TH);put(h+44,AMI,'io');
  return{s,st,c,h,up,b0:st+G0,ks,back:h+AM_END,rgS:rg?st+G0:null}}
 function amPose(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;
  /* 盾が崩れた・構え直した（ゲームの e.guardUp の変わり目） */
  const up=e.guardUp!==false;if(R.up==null)R.up=up;
  if(R.up&&!up){R.dnAt=t;R.rgAt=R.rgS=null;if(G.mode==='run'&&typeof TIPS==='object'&&!TIPS.amTip){TIPS.amTip=1;try{localStorage.setItem('parryRPG.tips',JSON.stringify(TIPS))}catch(_){}R.tipAt=t}}
  if(!R.up&&up){R.rgAt=t;R.dnAt=null}
  R.up=up;
  if(G.state==='enemy'&&G.en===e&&G.strikes&&R.amL!==G.strikes){R.amL=G.strikes;R.pl=amPlan(G.strikes,R.rgAt!=null&&t-R.rgAt<4);if(R.pl&&R.pl.rgS!=null)R.rgAt=null}
  const inTurn=G.state==='enemy'&&G.en===e&&R.amL===G.strikes;if(inTurn)R.base=t-G.et;
  const pl=R.pl,T=pl?t-R.base:0;let o,key;R.rgS=pl&&pl.rgS!=null?R.base+pl.rgS:R.rgAt!=null?R.rgAt+AM_RG:R.rgS;
  if(pl&&T>=pl.ks[0].t&&T<pl.back){key='atk';o=amKeyAt(pl.ks,T)}
  else if(!up){key='dn';o=Object.assign({},AMBASE,AMDN)}
  else if(R.rgAt!=null&&t-R.rgAt<AM_RG){key='rg';o=amKeyAt(AM_RG_KS,t-R.rgAt)}
  else{key='idle';o=Object.assign({},AMBASE,R.rgS!=null&&t>=R.rgS?amIdle(t-R.rgS):amIdle(t))}
  if(key!=='atk'&&!inTurn)R.pl=null;
  if(key!==R.key){R.key=key;R.from=R.prev;R.at=t;R.dur=key==='rg'||key==='idle'&&R.from&&R.rgAt!=null?0:6}
  if(R.from&&t-R.at<R.dur)o=mixP(R.from,o,ease.io(cl01((t-R.at)/R.dur)));
  o=Object.assign({},o);
  /* 弾かれて盾が崩れる：打った形から、盾が前へ倒れて体がくずれる（横の位置は技のまま戻る） */
  if(!up&&key==='atk'&&R.dnAt!=null){const x=o.x;o=mixP(o,Object.assign({},AMBASE,AMDN),ease.io(cl01((t-R.dnAt)/AM_DN)));o.x=x}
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
  /* 構え直す：ガシャン */if(R.rgS!=null){const d=t-R.rgS;amClank(B,J.shTop||J.tip,d);amDust(B,J.shFoot,d+1);if(d>=0&&d<3)amClank(B,J.visor,d)}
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
  /* 場面のまん中の上に、枠つきの小さな絵として出す（位置と枠は → 仮） */
  const B=amTipImg(d,AMV[e.tint]||AMV.n),X=Math.round((HX+EX)/2)-(AMTW>>1),Y=AM_TIP_Y;
  l.fillStyle='#08060b';l.fillRect(X-2,Y-2,AMTW+4,AMTH2+4);l.fillStyle='#3a3442';l.fillRect(X-2,Y-2,AMTW+4,1);l.fillRect(X-2,Y+AMTH2+1,AMTW+4,1);l.fillRect(X-2,Y-2,1,AMTH2+4);l.fillRect(X+AMTW+1,Y-2,1,AMTH2+4);
  for(let y=0;y<B.h;y++)for(let x=0;x<B.w;x++){const c=B.c[y*B.w+x];if(c)px(X+x,Y+y,c)}}
 const AM_TIP_Y=10;
 /* ---- 登録（T132の形）。?new のときだけ（neu）。技は T153。パリィされ・ブレイク・やられ・出現などは T154・T155 ----
    still：盾を床に突き立てて立つので、ゲームの上下の揺れ（idle）をかけない（揺れると盾の先が床から浮く） */
 defKind({is:isAM,neu:true,nat:true,noTint:true,act:true,dx:true,still:true,/* 踏みこみは骨組みの x で歩くので、ゲームの寄せは重ねない */slide:()=>0,
  size:[AMW,AMHH],posture:amPose,
  draw:(B,e,R,posture,t)=>{const T=new Buf(AMW,AMHH+AMUB),J=armorFig(T,(AMW>>1)+AM_OX,AMFL,AMS,Object.assign({tint:e.tint||'n'},posture),t);amFx(T,J,e,R,t);
   /* 床より上は絵へ、床から下は床の石とひび（tag 4）だけを R.under へ（足や縁どりが床にもぐって見えないように） */
   const U=[];for(let y=0;y<T.h;y++)for(let x=0;x<T.w;x++){const i=y*T.w+x,c=T.c[i];if(!c)continue;if(y<AMFL)B.set(x,y,c,T.t[i]);else if(T.t[i]===4)U.push([x,y,c])}R.under=U;return J},
  /* 合図の場所：盾の前の上の角（資料集の cues） */
  tip:(e,R,x,y)=>scr(R.J.tip,x,y,AMW,AMHH),star:(J,x,y)=>scr(J.head,x,y,AMW,AMHH),
  fx:(e,x,y)=>{amFloor(e,x,y);return tip(e,x,y)},front:amFront,
  shw:()=>12});
});
