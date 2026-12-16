/* ===== 鉄の守り手（モブ。拾われたもの） =====
   中身のない鎧。だれかの前に立って守った者の鎧で、その者は倒れ、体はもうない。くらやみは鎧だけを拾い、つなぎ直して返した。
   つなぎ直されたとき残ったのは、その者が最後にしたこと＝盾を掲げることだけ。だから盾で守り、攻めるときも盾ごと打つ（剣は持っていない）。
   見た目の決まり（T072。頭・体・盾は 2026-12-12 Ibuki が「銀の抜けた盾」の案に決めた）：
   - 描きこみの足し引きは、すべて設定の意味で決める。描きこみは盾に集め（攻略でいちばん大事）、体は大きな形と暗がりだけ。
   - 銀は、のまれないもの。盾の銀の突起だけは拾えず、座の輪だけが残ってまん中が穴になった。体を支えるものがないので、盾の下の先を床に突き立て、上のふちに手をかけて体をあずけて立つ（plant＝1。0〜1 で手に持つ形とまぜる）。
   - 胸板がなく、背中の板と三本の帯のあいだは空っぽ。兜の顔の穴も空っぽの暗がりで、面頬は前の下の蝶番一つでぶら下がる。板金と板金のすき間（首・腰・ひじ・ひざ）の奥も暗がり。
   - 人型の骨格。主人公より背は高いが、頭身は主人公に近い（約3頭身）。息をしないので、待機でも胸が上下しない。
   - いちばん大事な原則：技は「盾ごと打つ」一つ。守りは盾を床に突き立ててもたれ、構えは盾を肩へ引きつけて体をうしろへ起こす。合図は盾の前の上の角。
   - 体の色は光らない。鉄は合図の白より暗く、銀は使わない。 */
const AMV={
 n:{lbl:'覚悟1 ふつう',name:'鉄の守り手',pl:['#252a34','#424a58','#5e6878','#7c8696'],sh:['#2a2e36','#464c58','#626a78','#828a98'],strap:1,rust:0,gap:0,ink:0,eye:0},
 r:{lbl:'覚悟2 赤い',name:'赤い鉄の守り手',pl:['#2a1610','#52291c','#72402a','#8e5a3e'],sh:['#2c1812','#4c2a1c','#683c28','#84563c'],strap:0,rust:1,gap:0,ink:0,eye:0},
 k:{lbl:'覚悟3 黒い',name:'黒い鉄の守り手',pl:['#141318','#2a2630','#403b48','#56505e'],sh:['#161419','#2c2832','#423d4a','#585262'],strap:0,rust:0,gap:1.5,ink:1,eye:0},
 v:{lbl:'覚悟4 紫の',name:'紫の鉄の守り手',pl:['#1a1226','#322448','#4a3866','#645084'],sh:['#1a1224','#302444','#46365e','#5e4c7a'],strap:0,rust:0,gap:2.4,ink:2,eye:1}};
const AMVOID='#050306',AMSTRAP=['#24180f','#3e2a1a','#58402a'],AMRUST=['#5a2a18','#7a3e22'],AMEYE='#7a3a50',AMCLANK=['#5e6470','#8a909c'];
const AMDIG=4;/* 床に突き立てた盾の先が、床の下へ刺さっている深さ（k をかける前。盾の高さ 26 のうち 4。先の細りの半分が床に入り、残りの細りが床へ吸いこまれて見える） */
Object.assign(PDEF,{amMark:0,amCrk:1,shT:0,shDn:0,shX:0,shY:0,rat:0,plant:0,hdTurn:1,shAw:0,shAx:0,shAy:0,shAa:0,gapX:0,amSink:0});
/* 大盾：c が盾のまん中、a が傾き（0＝まっすぐ立てる。正で上が主人公の側へ倒れる）。面は主人公の側を向き、厚みが体の側に見える。
   描きこみは三つだけ：ふちの鉄の帯／受けとめた剣の傷（斜め横に、長さも場所もばらばら）／まん中の銀の突起の座。
   銀は、のまれないもの。くらやみは鎧を拾ったが、盾の銀の突起だけは拾えず、座の輪だけが残ってまん中が穴になった（奥は暗がり）。
   穴の大きさは、主人公の「はじまり」の盾の銀の突起と同じ（考察した人だけが気づく手がかり。毒キノコが倒れて床に残す、あの突起）。
   返すのは前の上の角（攻撃するもの＝合図の場所） */
/* 床に刺さった盾：床より下は写さない（刺さって見えない）。刺さった口には、割れて押しのけられた床の石と、床へ走るひびを描く（mark） */
function amShieldIn(B,c,a,k,V,T,mark,crk){const T2=new Buf(B.w,B.h),R=amShield(T2,c,a,k,V,T);let x0=1e9,x1=-1e9;
 for(let y=0;y<B.h;y++)for(let x=0;x<B.w;x++){const i=y*B.w+x;if(!T2.c[i])continue;if(y<FL)B.set(x,y,T2.c[i],T2.t[i]);else if(y===FL){x0=Math.min(x0,x);x1=Math.max(x1,x)}}
 if(x1>=x0){R.inX=[x0,x1];if(mark)amHole(B,x0,x1,crk==null?1:crk,false)}
 return R}
/* 刺さった口（x0〜x1）：盾の幅いっぱいの暗いすき間。その両わきに、割れて押しのけられた床の石が小さく盛り上がり（盾に寄りかかる形）、口の角から床の面へ、ひびが横へ走る。crk＝0〜1 はひびののび（刺さった瞬間に走る）。empty＝盾を抜いたあとの穴（すき間が広く、石は寄りかかるものがない） */
function amHole(B,x0,x1,crk,empty){if(crk<=0)return;
 for(let x=x0-1;x<=x1+1;x++)B.set(x,FL,AMVOID,4);if(empty)for(let x=x0;x<=x1;x++)B.set(x,FL+1,AMVOID,4);
 if(crk>.3)for(const[sx,e,hs]of[[-1,x0,[3,2,1,1]],[1,x1,[2,2,1]]])hs.forEach((h,i)=>{const x=e+sx*(i+1+(empty?1:0)),hh=empty?Math.max(1,h-1):h;for(let j=1;j<=hh;j++)B.set(x,FL-j,j===hh?'#7a7280':i===0&&j===1?'#3a3442':'#55505e',4)});
 for(const[px,dx,L]of[[x0-1,-1,7],[x1+1,1,6]]){let x=px,y=FL+1;const n=Math.round(L*Math.min(1,crk));for(let q=0;q<n;q++){B.set(x,y,'#0e0c12',4);x+=dx;if(q%3===1)y++}if(crk>=1){const bx=px+dx*2;B.set(bx,FL+2,'#0e0c12',4);B.set(bx,FL+3,'#0e0c12',4)}}}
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
function amVisor(B,H,V,P,hk){const C=V.pl,hg=H([-4.5,3]),an=-.18+(P.rat||0)*.4+(P.vis||0)*.6,tn0=P.hdTurn==null?1:P.hdTurn,tn=(tn0<0?-1:1)*Math.max(.4,Math.abs(tn0)),pv=v=>add(hg,rot([v[0]*hk*tn,v[1]*hk],an*(tn<0?-1:1)));
 /* 蝶番から下は、頭の傾きに関係なく、重さでまっすぐ下へ垂れる */
 B.poly([pv([-.8,0]),pv([1.2,-.2]),pv([1.6,5.2]),pv([.2,6]),pv([-1,4.8])],C[2],C[3],OUT);
 B.line(...pv([.3,1.6]),...pv([.5,4.4]),AMVOID,1);B.line(...pv([-.5,.4]),...pv([-.7,4.4]),C[3],1);B.disc(hg[0],hg[1],.7*hk,C[3],C[3],C[0])}
function armorFig(B,ox,oy,S,P0,T){const P=Object.assign({},PDEF,S.pose||{},P0||{});
 if(P.amSink>0||P.amGone){/* 床の下にある（出現で、くずれた山から起き上がる途中）か、もう体がない（撃破のあと）。体は床より上だけを写し、盾は床に立てたまま別に描く */
  const T2=new Buf(B.w,B.h),J0=armorFig(T2,ox,oy+(P.amSink||0),S,Object.assign({},P0,{amSink:0,amGone:0,noSh:1}),T);
  if(!P.amGone)for(let y=0;y<oy;y++)for(let x=0;x<B.w;x++){const i=y*B.w+x;if(T2.c[i])B.set(x,y,T2.c[i],T2.t[i])}
  if(!P.noSh&&P.shAw>0){const SH=amShieldIn(B,[ox+P.shAx,oy+P.shAy],P.shAa,S.k,AMV[P.tint]||AMV.n,T,!!P.amMark,P.amCrk);Object.assign(J0,{shield:SH.c,tip:SH.tip,shTop:SH.top,shFoot:SH.foot,hole:SH.hole,shA:P.shAa})}
  return J0}
 const J=joints(ox,oy,S,P);J.P=P;const k=S.k,V=AMV[P.tint]||AMV.n,C=V.pl,L=-J.lean,h=J.hip,tk=S.tk||PRO.tk,g=(V.gap+(P.gapX||0))*k;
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
 const hk=k*(S.hk||PRO.hk),a=-J.lean-(P.hd||0),tn0=P.hdTurn==null?1:P.hdTurn,tn=(tn0<0?-1:1)*Math.max(.4,Math.abs(tn0)),hc=add(J.head,rot([0,-g-(P.rat||0)*.5],-J.lean)),H=v=>add(hc,rot([v[0]*hk*tn,v[1]*hk],a));/* hdTurn：1＝前を向く、−1＝うしろを向く（横の幅を4割までつぶして裏返す。細い棒に見えないように） */
 amGap(B,add(J.neck,rot([0,-g*.5],-J.lean)),2*k+g*.3);amInk(B,J.neck,V,T,2);
 const visor=amHelm(B,H,V);
 /* 手前の腕と肩当て（一枚。ひもが切れると少し垂れる）、ぶら下がる面頬、大盾 */
 amSeg(B,J.shF,J.elF,2*k,V,true);amGap(B,J.elF,.9*k+g*.4);amSeg(B,[lerp(J.elF[0],J.hdF[0],.15+g*.04),lerp(J.elF[1],J.hdF[1],.15+g*.04)],J.hdF,1.9*k,V,true);
 {const sx=J.shF[0],sy=J.shF[1]+(V.strap?0:.8*k),r=2.8*k;B.disc(sx+.4*k,sy,r,C[1],C[2],C[0]);B.line(sx-r*.6,sy+r*.55,sx+r*.7,sy+r*.55,C[3],1)}
 amInk(B,J.elF,V,T,3);amInk(B,J.elB,V,T,4);
 amVisor(B,H,V,P,hk);
 let sc=add(J.hdF,[(P.shX||0)*k-1.6*k,(P.shY||0)*k+2.6*k]),sa=(P.shT||0)+(P.shDn||0)*.5;
 if(P.plant>0){/* 床に突き立てる：盾の下の先を床に刺し、上のふちに手をかける（盾の向きは、刺した先から手へ）。plant は 0〜1 で、手に持つ形とまぜる（床から抜く・刺す途中） */const w=Math.min(1,P.plant),ft=[J.hdF[0]+(P.shX||0)*k,oy+AMDIG*k],dx=J.hdF[0]-ft[0],dy=J.hdF[1]+1.2*k-ft[1],l=Math.hypot(dx,dy)||1,pa=Math.atan2(dx,-dy),pc=[ft[0]+dx/l*13*k,ft[1]+dy/l*13*k];sc=[lerp(sc[0],pc[0],w),lerp(sc[1],pc[1],w)];sa=lerp(sa,pa,w)}
 if(P.shAw>0){/* 手を離れた盾：床に倒れる・床に立つ（ox・oy からの位置と傾き）。0〜1 で手の盾とまぜる */const w=Math.min(1,P.shAw);sc=[lerp(sc[0],ox+P.shAx,w),lerp(sc[1],oy+P.shAy,w)];sa=lerp(sa,P.shAa,w)}
 if(P.noSh){Object.assign(J,{visor});return J}
 const dig=(P.plant>.9&&!(P.shAw>.5))||(P.shAw>.5&&P.amMark),SH=dig||P.plant>.3||P.shAw>.3?amShieldIn(B,sc,sa,k,V,T,dig,P.amCrk):amShield(B,sc,sa,k,V,T);
 if(P.plant>.5&&!(P.shAw>.5)){/* 上のふちにかけた手（盾より手前） */B.disc(J.hdF[0],J.hdF[1]+.4*k,1.8*k,C[1],C[2],OUT);B.line(J.hdF[0]-1.2*k,J.hdF[1]+1.6*k,J.hdF[0]+1*k,J.hdF[1]+1.6*k,C[0],1)}
 Object.assign(J,{shield:SH.c,tip:SH.tip,shTop:SH.top,shFoot:SH.foot,hole:SH.hole,shA:sa,visor,shIn:SH.inX,dug:!!dig});return J}
SPEC.armor={name:'鉄の守り手',k:1.16,hk:1.42,lk:.8,tk:.9,pal:PAL.guard,w:{len:0},pose:{ua:2.6,fa:2.7,sw:null,ua2:1.85,fa2:2.1,lean:.36,cr:2.3,hd:.34,ff:-8,fb:11,plant:1,shX:-3},/* 立ち＝盾に体をあずける（AMI と同じ） */
 draw:(B,ox,oy,S,P,T)=>armorFig(B,ox,oy,S,P,T),knightLike:true,tintable:true};
SPEC['armor@w']=flashSpec('armor');

/* ===== 技（T072） ===== */
const AMI={ua:2.6,fa:2.7,ua2:1.85,fa2:2.1,lean:.36,cr:2.3,hd:.34,ff:-8,fb:11,plant:1,shX:-3},/* 立ち：盾の下の先を床に突き立て、それにもたれる */
 AMST={plant:0,ua:1.25,fa:-2.6,ua2:1.6,fa2:1.2,lean:-.3,cr:3.5,hd:-.12,ff:-10,fb:7,x:6,shT:-.32,shY:-2},/* 盾ごと打つ：床から盾を抜いて肩へ引きつけ、体をうしろへ起こして止まる */
 AMTH={plant:0,ua:3.1,fa:3.05,ua2:1.4,fa2:1.2,lean:.36,cr:3,hd:-.08,ff:-14,fb:11,x:-19,shT:.06},/* 打つ：盾ごと前へ */
 AMDN={plant:0,ua:2.5,fa:2.4,ua2:1.7,fa2:1.9,lean:.45,cr:4.2,hd:.5,ff:-3,fb:9,vis:.6,shAw:1,shAx:-26,shAy:-7,shAa:1.62};/* 盾が崩れたあと（変更 T220）：盾は手を離れて前の床に落ち（あお向け、穴が上）、支えを失った体は、からっぽの手をだらりと盾の上へ下げたまま、かがんでふらつく。
   前（T072〜T211）は、盾を手に持ったまま前へ傾けてかがむ形（ua 2.2・fa 2.1・lean .62・cr 5.5・shT 1.05）で、盾を落としたのか構えているのかが分かりにくかった */
/* 盾が崩れたあいだ：支えがないので、じっと立っていられない。前へゆっくり傾いては戻り（96Fで一往復）、カタリと鳴るたびに少しずり落ちて止まる。ひざはつかない（ひざをつくのはブレイク） */
const amDnPP=(P,t)=>{const w=Math.sin(t*TAU/96);P.lean+=.04*w;P.hd+=.03*w;P.cr+=.4*Math.max(0,w);const d=t%64;P.rat=d<2?1:d<4?.4:0;if(d<6){P.lean+=d<3?.04:.02;P.cr+=d<3?.6:.25}};
/* 息をしない。かわりに、ときどき兜がカタリと鳴る（板金のどこにも支えがないので） */
const amIdlePP=(P,t)=>{const d=t%64;P.rat=d<2?1:d<4?.4:0;if(P.plant>.9&&d<6){P.lean+=d<3?.035:.015;P.cr+=d<3?.5:.2}};/* 盾にあずけた体が、カタリと鳴るたびに少しずり落ちて止まる */
const AMJ={};function amJ(M,t){const key=M.id+'@'+t;if(AMJ[key])return AMJ[key];const S=SPEC.armor,ox=EXX+(M.ox||0),base=Object.assign({},PDEF,S.pose),P=poseAt0(M,t,base);if(M.pp)M.pp(P,t);fixPose(S,M,P,ox);return AMJ[key]=armorFig(new Buf(CW,CH),ox,FL,S,P,t)}
function amClank(B,p,d){if(d<0||d>=5)return;for(let i=0;i<3;i++){const a=-1.2+i*.9;B.set(p[0]+Math.cos(a)*(2+d),p[1]+Math.sin(a)*(2+d),d<2?AMCLANK[1]:AMCLANK[0],5)}}
/* 盾の先が床をこする・床に刺さる：先のまわりに、床のかけらが小さく跳ねる */
function amDust(B,p,d){if(!p||d<0||d>=7)return;for(let i=0;i<5;i++){const sx=(i-2)*(1.4+d*.6),y=FL-(d<3?d:6-d)*.8*(1+(i%2));B.set(p[0]+sx,y,d<3?'#6a6270':'#4a4452',4)}}
function amCards(){const f='armor',ox=4,bg='def';
 mv({f,ox,id:'am_idle',n:'立ち絵',bg,len:96,keys:[K(0,AMI),K(96,AMI)],pp:amIdlePP,
  cap:'鉄の大盾の下の先を床に突き立て（先の細りの半分は床に刺さって見えず、刺さった口のまわりは床の石が割れて盛り上がり、ひびが走っている）、上のふちに手をかけて、それに体をあずけて立つ、中身のない鎧。盾は刺さった先を支点に、少し体のほうへ傾いている。盾のまん中は、銀の突起の座の輪だけが残って穴になっている。胸板がなく、背中の板と三本の帯のあいだは空っぽ。兜の顔の穴も何もない暗がりで、面頬は前の下の蝶番一つでぶら下がる。息をしないので胸は動かず、ときどき兜がカタリと鳴り、面頬がゆれるだけ。剣は持っていない。',
  why:'だれかの前に立って守った者の鎧を、くらやみが拾った。体はもうない。つなぎ直されたとき残ったのは、その者が最後にしたこと＝盾を掲げることだけ。銀は、のまれないもの。盾の銀の突起だけは拾えず、穴になった。体を支えるものがないので、盾にもたれてやっと立つ（パリィで盾が崩れると、受けとめる体がない）。盾の面の傷は、その者が受けとめた剣の跡（上から振り下ろされた剣なので、前の上に集まる。一本は、ふちを欠いている）。'});
 /* 盾ごと打つ：床から盾を抜いて肩へ引きつけ、体をうしろへ起こして止まる（14F）。盾の前の上の角が光り（20F。いまのゲームの待ち20Fのまま）、28Fで盾ごと前へ打ちこむ */
 {const C=20,H=C+28;
  mv({f,ox,id:'am_bash',n:'盾ごと打つ（白・一撃）',bg,len:110,
   keys:[K(0,AMI),K(14,AMST,'out'),K(H-3,Object.assign({},AMST,{x:2,cr:4.4})),K(H,AMTH,'in'),K(H+14,AMTH),K(H+44,AMI,'io'),K(110,AMI)],
   cues:[{t:C,col:'w',at:J=>J.tip}],hits:[H],
   fx:(B,J,t)=>{/* 盾が走った跡：盾の上下のふちから、うしろへ短い線 */const d=t-H+3;if(d>=0&&d<5&&J.shTop){for(const p of[J.shTop,J.shield,J.shFoot])for(let i=0;i<5+d;i++)B.set(p[0]+4+i*1.6,p[1]+(p===J.shield?0:(p===J.shTop?1:-1)),i<3?FXC.w[1]:FXC.w[0],4)}
    if(!J.dug){const I=amJ(MV.find(m=>m.id==='am_idle'),0);if(I.shIn)amHole(B,I.shIn[0],I.shIn[1],1,true)}/* 盾を抜いたあとの穴が床に残る */
    amDust(B,J.shFoot,t-1);amDust(B,J.shFoot,t-(H+41));amClank(B,J.shTop,t-(H+41));/* 床から盾を抜く・突き立て直す */
    amClank(B,J.footF,t-14);const g=t-H;if(g>=0&&g<8)for(let q=0;q<6;q++)B.set(J.footF[0]-4+q*3,FL-((g+q)%3),'#5a5260',5)},
   cap:'床から盾を引き抜き（先が床をこする。床には刺さっていた穴が残る）、肩へ引きつけて、もたれていた体をうしろへ反らして止まる（この構えが「盾ごと打つ」）。盾の前の上の角が光り、28Fで踏みこんで、盾ごと前へ打ちこむ。一撃。',
   why:'剣を持たないので、攻めるのも盾。守るときは盾を床に突き立ててもたれ、打つときだけ盾を床から引き抜いて肩へ引きつけ、体をうしろへ起こす＝盾の高さと体の傾きで、守りか攻めかが分かる。弾けば、盾ごと打った力が中身のない腕に返り、盾が崩れる（パリィで盾を崩せる）。'})}
 /* 盾で剣を防ぐ：盾を構えているあいだは、主人公の剣が通らない（キン）。中身がないので、押されても体はのけぞらず、盾だけが鳴る */
 {const A=20,HT=A+6;
  mv({f,ox:-6,id:'am_block',n:'盾で剣を防ぐ（盾を構えているあいだ）',bg,len:90,noHero:false,
   keys:[K(0,AMI),K(HT,AMI),K(HT+2,Object.assign({},AMI,{x:2,shX:-4.7,shT:.06}),'in'),K(HT+12,AMI,'io'),K(90,AMI)],pp:amIdlePP,
   heroP:t=>t>=A&&t<A+16?HA:null,
   fx:(B,J,t)=>{const d=t-HT;if(d>=0&&d<6&&J.shield){const p=[J.shield[0]-4,J.shield[1]-6];for(let i=0;i<6;i++){const a=Math.PI*.6+i*.35;if(i%2||d<3)B.set(p[0]+Math.cos(a)*(1+d*1.1),p[1]+Math.sin(a)*(1+d),d<2?HSL[1]:HSL[0],4)}}},
   cap:'盾を構えているあいだに斬りかかると、剣は盾の面で止められ、キンと鳴って小さく暗い火花が散る。鎧は少し押されるだけで、のけぞらない。いまのゲームの「盾：構え中」。',
   why:'盾の面の傷は、こうして受けとめた剣の跡。火花が小さく暗いのは、受けとめられただけで、見切ってはいないから（見切りの光はこぼれない）。まほうは上から来るので、前にしか向かない盾では防げない。'})}
 /* 盾が崩れたあいだの立ち絵（変更 T220、2026-12-16 Ibuki「新しく盾自体を落としているような立ち絵が必要」）：盾は床に落ち、体は支えなしでふらつく */
 mv({f,ox,id:'am_dn',n:'立ち絵：盾が崩れたあいだ',bg,len:192,keys:[K(0,AMDN),K(192,AMDN)],pp:amDnPP,
  cap:'パリィで盾が崩れると、盾は手を離れて前の床に落ちる（あお向けで、まん中の穴が上を向く。割れはしない）。支えを失った体は、からっぽの手を盾の上へだらりと下げたまま、かがんで立つ。じっとしていられず、前へゆっくり傾いては戻り（96Fで一往復）、ときどき兜がカタリと鳴って、少しずり落ちて止まる。ひざはつかない。主人公の番が終わるまで、この姿のまま（剣で斬れるとき）。',
  why:'体がないので、盾がなければ立っているのを支えるものがない。それでも倒れないのは、板金をつないでいるくらやみが、まだ形を保っているから（ブレイクでは、それもゆるんでひざをつく）。盾は前に落ちる＝鎧と主人公のあいだに、構えていない盾がある。手が盾の上に下がったままなのは、残ったのが盾を掲げることだけだから。'});
 /* 盾を構え直す：盾が崩れたあと、主人公の番が終わると、盾を床から拾って構え直す（ガシャン） */
 {const U=20,S0=30;/* 変更 T233（ゲームの T225 に合わせた）：つかむ 30F → 20F、突き立てる 44F → 30F。時刻の割合は前のまま */
  mv({f,ox,id:'am_reguard',n:'盾を構え直す',bg,len:90,
   keys:[K(0,AMDN),K(15,AMDN),K(U,Object.assign({},AMDN,{lean:.72,cr:6,hd:.6,ua:2.95,fa:3.0}),'io'),K(23,Object.assign({},AMDN,{lean:.74,cr:6.2,hd:.62,ua:3.0,fa:3.05})),K(S0-3,Object.assign({},AMI,{shT:-.1,cr:2,hd:.1}),'io'),K(S0,AMI,'in'),K(90,AMI)],pp:(P,t)=>{if(t<15)amDnPP(P,t);if(t>=S0+4)amIdlePP(P,t-S0-4)},/* 変更 T220：床の盾へ手をのばしてふちをつかみ（U）、引き起こして突き立てる */
   fx:(B,J,t)=>{amClank(B,J.shield,t-U-1);amClank(B,J.shTop||J.tip,t-S0);amDust(B,J.shFoot,t-S0+1);if(t>=S0&&t<S0+3)amClank(B,J.visor,t-S0)},
   cap:'盾が崩れたあいだの姿（立ち絵 `am_dn`）から始まる。主人公の番が終わると、からっぽの手を床の盾へのばしてふちをつかみ（カタリ）、一気に引き起こして、ガシャンと床に突き立て直し、またもたれる。いまのゲームの「盾を構え直した」。',
   why:'覚えているのは盾を掲げることだけなので、何度崩されても、同じように構え直す。盾を拾う手つきだけは迷わない。'})}
}
amCards();
/* ===== 出現・ひまなとき・パリィされ・ブレイク・やられ・撃破・初めて盾が崩れたときの説明の絵（T073） =====
   どの動きも、T072 の一本の筋（守った者の鎧。残ったのは盾を掲げることだけ。体がないので盾にもたれて立つ）から決める。
   裏の筋（考察した人だけが気づく）：盾を床に突き立てた形は、倒れた者の墓じるしの形でもある。撃破の最後の絵（立った盾と、その足もとの鉄の山）と、出現の最初の絵が同じ。 */
const AMBRK={plant:0,kn:.8,lean:.7,hd:.55,cr:4.5,ua:2.55,fa:2.35,ua2:1.6,fa2:1.9,ff:-8,fb:7,shAw:1,shAx:-34,shAy:-7,shAa:1.62,vis:.9,gapX:.8};/* 崩れ待機：盾は床にあお向けに倒れ（穴が上を向く）、ひざをつき、手前の手を盾へのばしたまま届かない */
/* 鉄の山：鎧がくずれて、床に突き立った盾の足もとに積もる（撃破の最後と出現の最初）。u：山の残り（1＝全部。出現で起き上がるにつれて減る）。破片ごとに向きも大きさもばらばら */
function amHeap(B,ox,V,u,hd){const C=V.pl,k=1.16,f=FL,P=(x,y)=>[ox+x*k,f+y*k],ok=th=>u>th;
 if(ok(.85))B.poly([P(-15,0),P(-4.5,0),P(-3.6,-2.6),P(-9,-4.2),P(-14.2,-2.2)],C[0],C[1],OUT);/* 背中の板（いちばん下） */
 if(ok(.55)){B.thick(P(-19.5,-1.2),P(-12.5,-2.4),2.1*k,C[0],C[1],OUT);B.thick(P(-1.6,-1.4),P(4.8,-.6),2*k,C[1],C[2],C[0]);B.disc(...P(-12.8,-2.6),1*k,AMVOID,AMVOID,AMVOID)}/* すね当て二本。一本の口の奥は暗がり */
 if(ok(.4))B.poly([P(-6.4,-1.6),P(2.8,-2.4),P(3.4,-4.6),P(-5.6,-4.2)],C[1],C[2],C[0]);/* 腰板 */
 if(ok(.3))for(const[a,b]of[[[-11,-4.6],[-6.6,-6.4]],[[-4.2,-5.2],[1.6,-4.8]]]){const p=P(...a),q=P(...b);B.thick(p,q,.9*k,C[1],C[2],C[0])}/* 胸の帯（三本のうち二本。一本は山の下） */
 if(ok(.2)){const c=P(-7.6,-6.2);B.disc(c[0],c[1],2.6*k,C[1],C[2],C[0]);B.line(c[0]-1.6,c[1]+1.4,c[0]+1.8,c[1]+1.2,C[3],1)}/* 肩当て */
 if(ok(.1)){const c=P(-20.6,-1.2);B.disc(c[0],c[1],1.7*k,C[1],C[2],OUT)}/* 手：山の中でも、盾の足もとにふれている */
 if(hd){/* 兜：盾の足もとへ転がって、あお向けに止まる（顔の穴が上を向く。奥は空っぽ） */const hk=k*1.42,hc=[hd[0],hd[1]],a=hd[2],H=v=>add(hc,rot([v[0]*hk,v[1]*hk],a));amHelm(B,H,V);
  const hg=H([-4.5,3]);B.poly([hg,add(hg,[2.2,.6]),add(hg,[2.6,2.6]),add(hg,[.4,2.2])],C[2],C[3],OUT)}}/* 面頬は蝶番からはずれかけて、床に垂れる */
/* くらやみの糸：山のすき間から立ちのぼり、盾の上のふちのほうへゆらぎながらのびる（出現。拾い直す手） */
function amThreads(B,ox,u,t){for(let i=0;i<4;i++){const x0=ox+(-17+i*4.6+hsh(i,9)*2)*1.16,L=(14+hsh(i,4)*16)*u,ph=hsh(i,6)*6;for(let q=0;q<L;q++){const x=x0+Math.sin(q*.22+t*.12+ph)*1.6-q*.18*(i<2?1:-.3),y=FL-2-q;B.set(x,y,q>L-3?INK.hi:q%3?INK.col:INK.lo,3)}}}
function amCards2(){const f='armor',ox=4,bg='def';
 const I0=amJ(MV.find(m=>m.id==='am_idle'),0),SHI={shAx:I0.shield[0]-(EXX+ox),shAy:I0.shield[1]-FL,shAa:I0.shA,amMark:1};/* 立ち絵で床に突き立てた盾の位置 */
 const HELM=[EXX+ox-14,FL-4.4,1.75];/* 山の上の兜（あお向け） */
 /* 出現：床に突き立った盾と、その足もとの鉄の山（撃破の最後と同じ絵）から、くらやみの糸が立ちのぼり、鎧が山から起き上がる。先にのびるのは、盾の上のふちへの手 */
 const TH=8,R0=26,RG=R0+22,R1=80,AMRISE={plant:1,ua:3.9,fa:4.05,ua2:2.5,fa2:2.7,lean:1.02,cr:6,hd:1.05,ff:-6,fb:9};/* 起き上がるときは、前へ深くかがんで頭を下げ、手を盾の上のふちへのばす（手がいちばん先に出る） */
 mv({f,ox,id:'am_enter',n:'出現：盾の足もとの鉄の山から起き上がる',bg,len:130,
  keys:[K(0,Object.assign({},AMRISE,{amSink:44})),K(R0,Object.assign({},AMRISE,{amSink:44})),K(RG,Object.assign({},AMRISE,{amSink:0}),'out'),K(RG+8,AMRISE),K(R1-6,Object.assign({},AMI,{lean:.52,cr:3,hd:.32}),'io'),K(R1,AMI,'in'),K(130,AMI)],
  pp:(P,t)=>{P.shAw=t<R1+2?1:0;Object.assign(P,P.shAw?SHI:{});if(t<R0)P.amGone=1;if(t>=R1+2)amIdlePP(P,t-R1-2);if(t>=R1&&t<R1+6){P.vis=(P.vis||0)+(t<R1+3?.9:.4);P.rat=1}},
  fx:(B,J,t)=>{const u=t<R0?1:Math.max(0,1-(t-R0)/(RG-R0));if(u>0)amHeap(B,EXX+ox,AMV[J.P&&J.P.tint]||AMV.n,u,t<R0+2?HELM:null);
   if(t>=TH&&t<R0+20)amThreads(B,EXX+ox,Math.min(1,(t-TH)/14)*(t<R0?1:Math.max(0,1-(t-R0)/20)),t);
   amClank(B,J.shTop,t-RG);amClank(B,J.shTop,t-R1);amDust(B,J.shFoot,t-R1+1);if(t>=R0&&t<R0+12)amDust(B,[EXX+ox-6,FL],t-R0)},
  cap:'床に鉄の大盾が一枚、下の先を突き立てて立っている。その足もとに、くずれた鉄の板が山になり、兜があお向けに転がっている（撃破の最後の絵と同じ）。山のすき間から、くらやみの糸が何本も立ちのぼって、盾のほうへゆらぐ。やがて鎧が山から起き上がる。先にのびてくるのは手前の手で、盾の上のふちをつかみ、体がそれにすがるように起きて、もたれる。面頬がカタリとゆれて、止まる。光らない。',
  why:'倒れたものは、くらやみに拾われる。その場面そのもの。残ったのは盾を掲げることだけなので、起き上がるより先に、手が盾をさがす。盾が最初から床に立っているのは、倒れた者の上に、だれか（守られた者）が墓じるしとして突き立てたから（言葉では言わない。撃破の最後の絵と見くらべた人だけが気づく）。だから、この鎧がもたれて立つ盾は、自分の墓じるし。'});
 /* ひまなとき：兜をゆっくりうしろへ向け、自分のうしろ（守っていた者がいた側）をたしかめる。だれもいない。前へ向き直り、盾にあずけた体が少しずり落ちる */
 const BT=24,BB=36,BH=84,BF=96;
 mv({f,ox,id:'am_bored',n:'ひまなとき：うしろをたしかめる',bg,len:150,
  keys:[K(0,AMI),K(BT,AMI),K(BB,Object.assign({},AMI,{hdTurn:-1,hd:.18,lean:.3,ua2:1.35,fa2:1.25}),'io'),K(BH,Object.assign({},AMI,{hdTurn:-1,hd:.18,lean:.3,ua2:1.35,fa2:1.25})),K(BF,AMI,'io'),K(150,AMI)],
  pp:(P,t)=>{const d=t-BF-4;if(d>=0&&d<8){P.rat=d<2?1:.3;P.lean+=d<3?.05:.03;P.cr+=d<3?.8:.4}else if(d>=8)P.lean+=.03,P.cr+=.4},
  fx:(B,J,t)=>{amClank(B,J.visor,t-BB+2);amClank(B,J.shTop,t-BF-4)},
  cap:'盾にもたれたまま、兜だけをゆっくりうしろへ回して、自分の背中の側をのぞく。奥のだらりとした手が、うしろへ少しだけ開く。だれもいない。兜を前へ戻すと、盾にあずけた体がカタリと鳴って、少しずり落ちて止まる。光らない。',
  why:'だれかの前に立って守った鎧なので、守る相手は、いつもうしろにいた。体はなくなっても、うしろをたしかめるくせだけが残っている。盾は床に突き立てたまま、体の傾きも立ち絵とほぼ同じなので、盾ごと打つ構え（盾を肩へ引きつけ、体をうしろへ反らす）とも、崩れた姿（盾が倒れる）とも取り違えない。'});
 /* パリィされ（大）：盾ごと打ったところを、銀の剣ではね上げられる。盾が上へはね、中身のない腕ごと持っていかれて、体がうしろへのけぞる */
 const kitP=(kind,th,P)=>({plant:0,ua:4.25,fa:4.6,ua2:1.3,fa2:1.0,lean:-.42,cr:2.5,hd:-.42,ff:-12,fb:9,x:(P.x||0)+7,shT:-.75,shY:-3,rat:1,vis:.8});
 const holeLight=(B,J,t,Hc,stop)=>{const d=t-Hc[0];if(d>=0&&d<stop-6&&J.hole){const c=J.hole;B.disc(c[0],c[1],1.4,d<3?HSL[1]:HSL[0],d<3?HSL[1]:HSL[0],HSL[0],4)}amClank(B,J.shTop,t-Hc[0]-stop);amClank(B,J.visor,t-Hc[0]-stop-2)};
 parriedCard({id:'am_pry',src:'am_bash',n:'パリィされ：盾がはね上がる（大）',kit:kitP,rx:[{kind:'b'}],minX:-14,fx:holeLight,
  cap:'盾ごと打ってきたところを弾くと、盾が上へ大きくはね上がる。中身のない腕は盾についていくだけで、体ごとうしろへのけぞり、兜がカタリと浮いて、面頬が大きく振れる。弾いた瞬間だけ、盾のまん中の穴に、主人公の光（うすい青）がのぞく。',
  why:'攻撃した部位（盾）がはね上がる。技が一つなので、パリィされは大だけ。腕に重さがないので、はね上がるのは腕より盾が先。穴に光がのぞくのは、穴が主人公の「はじまり」の盾の銀の突起と同じ大きさだから（考察した人だけが気づく手がかり）。'});
 /* ブレイク：盾が手を離れて前へ倒れ、床にあお向けに落ちる。支えを失った体はひざをつき、手前の手を盾へのばしたまま届かない */
 const BRK=t=>Object.assign({},AMBRK,{fa:AMBRK.fa+Math.sin(t*.5)*.035,hd:AMBRK.hd+Math.sin(t*.06)*.03});
 const brkFx=(B,J,t,Hc,stop)=>{holeLight(B,J,t,Hc,stop);const T0=Hc[0]+stop+6;amDust(B,[EXX+ox-34*1,FL],t-T0-12);amClank(B,J.shield,t-T0-12)};
 parriedCard({id:'am_brk',src:'am_bash',n:'ブレイク：盾が倒れ、ひざをつく',len:220,kit:kitP,rx:[{kind:'b'}],minX:-14,fx:brkFx,brk:{at:6,P:BRK,star:J=>add(J.head,[2,-14])},
  cap:'弾かれてのけぞったあと、盾が手を離れて前へ倒れ、床にあお向けに落ちる（ガシャン。まん中の穴が上を向く）。支えを失った体はひざをつき、頭が垂れて、面頬がぶら下がる。手前の手を盾へのばしたまま、届かず、指先が小さくふるえる。板金と板金のすき間が少し開く。頭の上をうすい青の星が回る。',
  why:'もたれていた盾がない＝打てない、守れない＝いま斬れる。ふだん盾が崩れたとき（盾が床に落ち、体はふらつきながらも立っている。`am_dn`）より深く、体もひざをつく。それでも手が盾へのびているのは、残ったのが盾を掲げることだけだから。すき間が開くのは、板金をつないでいるくらやみがゆるんだ印。'});
 recoverCard({id:'am_rec',f,ox,bg,n:'ブレイク：斬られて、盾を突き立て直す',P:BRK,idle:()=>Object.assign({},AMI,{shAw:0,shAx:0,shAy:0,shAa:0,gapX:0,kn:0,vis:0}),snap:6,star:J=>add(J.head,[2,-14]),
  react:(P,a,b)=>{const A=kb(a,6),Bk=kb(b,9),m=Math.max(A,Bk);P.x=(P.x||0)+1*A+2*Bk;P.rat=(P.rat||0)+m;P.gapX=(P.gapX||0)+.8*m},
  fx:(B,J,t,R0)=>{amDust(B,J.shFoot,t-R0-4);amClank(B,J.shTop,t-R0-4);amClank(B,J.visor,t-R0-6)},
  cap:'ひざをついたまま斬られる。二太刀目のあと、のばしていた手が床の盾のふちをつかみ、一気に引き起こして、ガシャンと床に突き立て直す。体がそれにすがって起き、少し行き過ぎてから、もたれて止まる。',
  why:'立て直しは一瞬。真っ先に盾をつかむ。体より先に盾が立つのは、盾がなければ立てないから。'});
 /* やられ：盾が崩れているあいだに斬られる。重い鉄なので体はあまり押されないが、つなぎ目が鳴って兜が浮き、すき間から暗がりが少しこぼれる */
 const FDN=frontOf({id:'am_dn#f',f,ox,len:60,keys:[K(0,Object.assign({},AMDN,{noSh:1}))]});/* 床に落ちた盾ではなく、体の前で測る（変更 T220） */
 hurtMove(f,'am_hurt',{hp:[FDN.x+9,FDN.y-2],react:(P,a,b)=>{const x=P.x||0,A=kb(a,6),Bk=kb(b,9),m=Math.max(A,Bk);Object.assign(P,AMDN);P.x=x+1.4*A+2.4*Bk;P.rat=(P.rat||0)+1.2*m;P.vis=(P.vis||0)+.7*m;P.gapX=(P.gapX||0)+1.4*m;P.lean-=.1*Bk;P.hd-=.35*A-.15*Bk},
  fx:(B,J,t,a,b,hp)=>{for(const d of[a,b]){if(d<0||d>=16)continue;for(const[p,n]of[[J.neck,3],[J.hip,4]]){if(!p)continue;for(let i=0;i<n;i++){const h=hsh(i,d===a?5:8),x=p[0]+2+d*(.5+h)*.8,y=p[1]-2-d*(.4+h)*.7;if(d<12||(d+i)%2)B.set(x,y,d<4?INK.hi:d<9?INK.col:INK.lo,5)}}}},
  cap:'盾が崩れているあいだに斬ると、重い鉄の体はあまり押されないが、板金のつなぎ目がいっせいに鳴って、兜がカタリと浮き、面頬が振れる。板金と板金のすき間が一瞬開いて、首と腰のすき間から、くらやみが少しこぼれて消える。血も光も出ない。',
  why:'中身がないので、斬られて痛がる体はない。手応えは「つなぎ目のゆるみ」で見せる（こぼれるのは、板金をつないでいるくらやみ）。盾を構えているあいだは斬れないので、やられは崩れた姿から始まる。'});
 /* まほうのやられ（2026-12-12 Ibuki「足す」）：まほうは盾を無視する。盾にもたれたまま、頭上に開いた門のすき間から、ひかりの一筋が首のすき間へ落ちる。
    中身がないので、光は体の中をそのまま通りぬけ、胸の帯のあいだが内側から光って（空っぽなのが、光で初めて見える）、両脚のあいだの床に光の輪が落ちる。
    体は上から押されて盾の上へ沈み、つなぎ目がいっせいにゆるんで兜がカタリと浮き、上のふちにかけた手がずり落ちてかけ直す。盾は刺さったまま動かない */
 {const MC=[0,6],HC=8,OPN=16,HM=22,MS=4,MR=MS+12,AMCOL=['#7fe3ff','#e8fbff'];/* 主人公：構え（8F）→ 門が開く（16F）→ 当たる（22F。止め4F） */
  const HKEYS={keys:[K(0,{}),K(HC,HP_.magic,'out'),K(HM-2,HP_.magic),K(HM+2,{ua:-1.5,fa:-1.7,sw:-1.05,lean:.05,x:-2},'in'),K(HM+MS+10,{ua:-1.5,fa:-1.7,sw:-1.05,lean:.05,x:-2}),K(HM+MS+36,{},'io'),K(120,{})]};
  const DN=Object.assign({},AMI,{cr:AMI.cr+2.8,hd:AMI.hd+.3,lean:AMI.lean+.08,gapX:1.6,ua:AMI.ua+.18,fa:AMI.fa+.2});/* 上から押されて沈む：腰が落ち、頭が下がり、すき間が開き、手が上のふちからずり落ちる（腕がのびる） */
  mv({f,ox,id:'am_mhurt',n:'やられ：まほう（盾を無視して上から）',bg,len:120,noHero:false,heroP:t=>poseAt0(HKEYS,t,hbase()),
   keys:[K(0,AMI),K(HM,AMI),K(HM+MS,DN,'out'),K(HM+MS+8,DN),K(HM+MS+16,Object.assign({},AMI,{cr:AMI.cr+.6,gapX:.3}),'io'),K(HM+MS+22,AMI,'in'),K(120,AMI)],
   pp:(P,t)=>{const d=t-HM;if(d>=0&&d<MS)P.x=(P.x||0)+((t&1)?.8:-.8)*(1-d/MS);/* 止めの震え（重い鉄なので小さく） */
    if(d>=0&&d<MS+6){P.rat=1;P.vis=(P.vis||0)+.9}else if(d>=MS+20&&d<MS+24){P.rat=1;P.vis=(P.vis||0)+.4}/* 当たって兜が浮き面頬が振れる。かけ直した手が鳴って、もう一度カタリ */
    if(t>=HM+MS+26)amIdlePP(P,t-HM-MS-26)},
   fx:(B,J,t)=>{const d=t-HM,cx=Math.round(J.neck[0]),c=AMCOL;
    if(t>=HC&&t<HM+2){const k=Math.min(1,(t-HC)/6),rx=10*k;for(let a=0;a<48;a++){const th=a/48*TAU;B.set(HXX+Math.cos(th)*rx,FL+1+Math.sin(th)*3,c[0],4)}const tp=heroTip(t,HKEYS);if(t>=HC+4)for(let i=-2;i<=2;i++){B.set(tp[0]+i,tp[1],i?c[1]:'#ffffff',5);B.set(tp[0],tp[1]+i,i?c[1]:'#ffffff',5)}}/* 足元の魔法陣、剣先の星 */
    const op=t<OPN?0:t<HM+MS+6?Math.min(.25,(t-OPN)/3):Math.max(0,.25*(1-(t-HM-MS-6)/6));skyGate(B,cx,6,op,SPDN[1],'#c8f4ff');/* 頭上の門のすき間 */
    if(t>=HM-2&&t<HM+MS+8){const k=t<HM?1:Math.max(0,1-Math.max(0,d-MS)/8),y1=t<HM?2+(J.neck[1]-2)*(t-HM+2)/2:J.neck[1];lightRay(B,cx,y1,k,c)}/* 一筋：首のすき間まで */
    if(d>=0&&d<MS+10){/* 中身がない：光が体の中を通りぬける。帯のあいだの暗がりが内側から光り、両脚のあいだの床に輪が落ちる */
     const x0=Math.min(J.hpF[0],J.head[0])-8,x1=J.hpB[0]+8,y0=J.neck[1]-2,y1=J.hip[1]+4,u=d<MS?1:1-(d-MS)/10;
     for(let y=Math.floor(y0);y<=y1;y++)for(let x=Math.floor(x0);x<=x1;x++){const i=y*CW+x;if(B.c[i]===AMVOID&&B.t[i]===1&&(d<MS||hsh(x,y)<u))B.c[i]=d<2?'#ffffff':(x+y)&1?c[1]:c[0]}
     const fx0=(J.footF[0]+J.footB[0])/2,r=2+Math.min(d,MS+10)*.9;for(let a=0;a<32;a++){const th=a/32*TAU;if(a%2)B.set(fx0+Math.cos(th)*r,FL+1+Math.sin(th)*r*.25,d<MS+3?c[1]:c[0],4)}
     for(let y=Math.round(J.hip[1]);y<FL&&d<MS+4;y++)if((y+t)&1)B.set(Math.round(lerp(J.hip[0],fx0,(y-J.hip[1])/(FL-J.hip[1]))),y,c[0],5)}/* 腰から床へ、ぬけた光の糸 */
    if(d>=0&&d<MS+1&&J.shield){const sv=B.c.slice(),sx=J.shield[0]+6,sy=J.shTop[1]-1;rimEnemy(B,'top',[d<2?'#ffffff':c[1]],t);for(let i=0;i<B.c.length;i++){const x=i%CW,y=(i/CW)|0;if(x<=sx&&y>=sy)B.c[i]=sv[i]}}/* 上の輪郭だけが縁どられる（盾の面は光らない＝盾は関係ない） */
    if(d>=MS&&d<MS+18)for(const[p,n]of[[J.neck,3],[J.hip,3]]){for(let i=0;i<n;i++){const h=hsh(i,9),e=d-MS,x=p[0]+1+e*(.4+h)*.7,y=p[1]-1-e*(.4+h)*.6;if(e<12||(e+i)%2)B.set(x,y,e<4?INK.hi:e<10?INK.col:INK.lo,5)}}/* 光がぬけたあと、すき間から、くらやみが少しこぼれる */
    amClank(B,J.head,d);amClank(B,J.hdF,d-MS-20)},
   cap:'まほうは盾を無視する。盾にもたれたまま、頭上に細いすき間が開き、ひかりの一筋が首のすき間へ落ちる。光は体の中をそのまま通りぬけ、胸の帯のあいだが内側から水色に光って、両脚のあいだの床に光の輪が落ちる。上から押された体は盾の上へ沈み、つなぎ目がいっせいにゆるんで兜がカタリと浮き、上のふちにかけた手がずり落ちて、かけ直す（カタリ）。盾は床に刺さったまま動かず、盾の面は光らない。',
   why:'まほうは上から来る。盾は前にしか向かないので、まほうは盾を無視する（ゲームのルールと同じ筋）。光が通りぬけるのは、中身がないから。ふだんは暗がりで見えない胸の内側が、この一瞬だけ光で空っぽだと分かる（よく見た人だけが気づく）。'})}
 /* 撃破：崩れた姿で最後の一撃を受け、最後の力で盾を床に突き立てる。閃光のあと、鎧はくずれて盾の足もとに鉄の山になり、兜が転がって盾の足もとで止まる。盾だけが立ち残る（出現の最初の絵と同じ） */
 const DP=12,DG=15;
 mv({f,ox,id:'am_down',n:'撃破：盾を突き立て、その足もとにくずれる',bg,len:96,
  keys:[K(0,AMDN),K(3,Object.assign({},AMDN,{x:3,hd:.2,lean:.45}),'out'),K(DP-2,Object.assign({},AMI,{lean:.55,cr:4,hd:.55,ua:2.95,fa:2.95}),'io'),K(DP,Object.assign({},AMI,{lean:.55,cr:4,hd:.55}),'in'),K(96,Object.assign({},AMI,{lean:.55,cr:4,hd:.55}))],
  pp:(P,t)=>{P.rat=t<4?1:0;P.vis=t<6?.8:t<DP+3?.5:0;P.amCrk=Math.max(0,Math.min(1,(t-DP+1)/3));if(t>=DG){Object.assign(P,SHI);P.shAw=1;P.amGone=1}},
  fx:(B,J,t)=>{amDust(B,J.shFoot,t-DP);amClank(B,J.shTop,t-DP);if(t<DG)return;const d=t-DG,V=AMV[J.P&&J.P.tint]||AMV.n;
   /* 兜：頭の高さから落ち、一度はねて、盾の足もとへ転がって止まる */const u=Math.min(1,d/12),x=lerp(EXX+ox-2,HELM[0],Math.min(1,d/26)),y=u<1?lerp(FL-36,HELM[1],u*u):HELM[1]-(d<20?Math.abs(Math.sin((d-12)/8*Math.PI))*2.5:0),a=lerp(-.2,HELM[2],Math.min(1,d/26));
   amHeap(B,EXX+ox,V,1,[x,y,a]);amDust(B,[EXX+ox-6,FL],d-1);if(d>=12&&d<20&&d%4===0)amClank(B,[x,y-4],0)},
  cap:'崩れた姿で最後の一撃を受けると、のばした手が最後に盾をつかんで、床に突き立てる（ガシャン。刺さった口から床にひびが走る）。閃光のあと、鎧はつなぎ目から一度にくずれ、盾の足もとに鉄の板の山になる。兜は落ちて一度はね、盾の足もとへ転がって、あお向けに止まる（顔の穴の奥は空っぽ）。盾だけが、床に立ち残る。',
  why:'最後にすることも、盾を掲げること。そして残った絵（突き立った盾と、その足もとの鎧）は、墓じるしの形で、出現の最初の絵と同じ。倒れたものはまた、くらやみに拾われる。残煙が黒紫なのは、板金をつないでいたくらやみが抜けていくから。'});
 /* 初めて盾が崩れたときの説明の絵（「盾が崩れた！」の文と一度だけ出る）：盾の前の上の角を弾くと、盾が古い剣の傷から割れ、銀の抜けた穴を通って二つに裂けて落ちる。裂け目のあいだに、くらやみの糸が残る */
 const TK=14,TC=16,TS=30,K2=2.2,TCX=EXX-26,TCY=56;
 const crack=[[.6,-11.1],[.9,-8.6],[1.2,-6.4],[.5,-3.9],[.2,-1.6],[-.6,1.2],[.5,4.4],[-.3,7.6],[.2,10.4],[0,13]];
 const cxAt=ly=>{for(let i=0;i+1<crack.length;i++){const a=crack[i],b=crack[i+1];if(ly<=b[1])return lerp(a[0],b[0],Math.max(0,(ly-a[1])/(b[1]-a[1])))}return 0};
 mv({f,ox,id:'am_tip',n:'説明の絵：盾が崩れた！（初めてだけ）',bg,len:110,noHero:true,keys:[K(0,{amGone:1,noSh:1}),K(110,{amGone:1,noSh:1})],
  fx:(B,J,t)=>{const V=AMV[J.P&&J.P.tint]||AMV.n,T2=new Buf(B.w,B.h),SH=amShield(T2,[TCX,TCY],0,K2,V,t),s=t<TS?0:Math.min(1,(t-TS)/22),sx=s*9,sy=Math.min(7.6,s*s*14);
   for(let y=0;y<B.h;y++)for(let x=0;x<B.w;x++){const c=T2.c[y*B.w+x];if(!c)continue;const lx=(x-TCX)/K2,ly=(y-TCY)/K2,L=lx<cxAt(ly),dx=L?-sx:sx,dy=sy+(L?(TCX-x):(x-TCX))*.06*s;B.set(x+dx,y+dy,c,1)}
   /* 裂け目：前の上の角を弾いた光のあと、ふちの切れこみから、傷をたどって穴を通り、下の先まで走る */
   const g=t<TC?0:Math.min(1,(t-TC)/12);if(g>0)for(let i=0;i+1<crack.length;i++){const a=crack[i],b=crack[i+1],f0=i/(crack.length-1),f1=(i+1)/(crack.length-1);if(g<=f0)break;const e=Math.min(1,(g-f0)/(f1-f0)),q=[lerp(a[0],b[0],e),lerp(a[1],b[1],e)];
    for(const side of s>0?[-1,1]:[0]){const o=[side*sx,sy];B.line(TCX+a[0]*K2+o[0],TCY+a[1]*K2+o[1],TCX+q[0]*K2+o[0],TCY+q[1]*K2+o[1],AMVOID,2)}}
   /* 裂けた二つのあいだに、くらやみの糸が三本残る（いずれ、つなぎ直される） */if(s>0)for(const ly of[-7,-1.6,6]){const lx=cxAt(ly),y=TCY+ly*K2+sy,x0=TCX+lx*K2-sx,x1=TCX+lx*K2+sx;for(let x=x0+1;x<x1;x++)B.set(x,y+Math.sin((x-x0)*.7+t*.2)*.8,(x|0)%3?INK.col:INK.lo,3)}
   /* 弾いた光：前の上の角（合図の場所）に、主人公のうすい青 */const d=t-TK;if(d>=0&&d<8){const p=SH.tip;for(let i=0;i<8;i++){const a=i/8*TAU,r=2+d*1.4;B.set(p[0]+Math.cos(a)*r,p[1]+Math.sin(a)*r,i%2?HSL[1]:HSL[0],4)}}},
  cap:'盾だけを大きく描いた、一度だけの説明の絵（文は「盾が崩れた！」）。盾の前の上の角に主人公の光が当たると、上のふちの切れこみから裂け目が走り、受けとめた剣の古い傷をたどって、まん中の銀の抜けた穴を通り、下の先まで裂ける。盾は二つに割れて左右へ開きながら落ちる。割れた二つのあいだには、くらやみの細い糸が三本だけ残る。',
  why:'「パリィで盾が崩れる」を、一度で覚えられるように大げさに見せる絵（場面の中では、盾は割れずに倒れるだけ）。割れるのは、古い傷と、銀の抜けた穴の所＝この盾のいちばん弱い所。銀がそこにあれば割れなかった。くらやみの糸が残るのは、盾がまたつなぎ直されて、構え直してくるから。'});
}
amCards2();
/* 資料集に入れる */
MOVES_OF.armor=['am_idle','am_bored','am_bash','am_block','am_dn','am_reguard','am_tip'];
Object.assign(MCAT_ENTER,{armor:['am_enter']});Object.assign(MCAT_DOWN,{armor:['am_down']});Object.assign(MCAT_HURT,{armor:['am_hurt','am_mhurt']});
Object.assign(MCAT_PARRY,{armor:['am_pry']});Object.assign(MCAT_BREAK,{armor:['am_brk','am_rec']});
FORMS.push({key:'armor',ttl:'鉄の守り手',en:'THE HOLLOW WARDEN · モブ',stage:[],sox:62,vt:'AMV',old:'armor',vnote:'覚悟の段は、くらやみに拾われたものが、さらにのまれていく段階。赤い段で鉄がさび、腰の革ひもが切れて垂れる。黒い段で板金と板金のあいだが開き、すき間の暗がりから、くらやみが垂れる（もう、くらやみだけで板金をつないでいる）。紫の段で、空っぽだった兜の顔の穴の奥に、目が一つ開く。',
 variants:[['n','鉄の色'],['r','さびた鉄。革ひもが切れる'],['k','黒い鉄。すき間が開き、くらやみが垂れる'],['v','紫の鉄。顔の穴に目が一つ']],
 lore:'だれかの前に立って守った者の鎧。その者は倒れ、体はもうない。くらやみは鎧だけを拾い、つなぎ直して返した。つなぎ直されたとき残ったのは、その者が最後にしたこと＝盾を掲げることだけ。だから盾で守り、盾ごと打つ。銀は、のまれないもの。盾の銀の突起だけは拾えず、穴になった。体を支えるものがないので、盾にもたれてやっと立つ。中身がないので、打った力を弾き返されると、受けとめる体がなく、盾が崩れる。',
 parts:[['兜の顔の穴','面頬は蝶番一つでぶら下がり、顔の穴は丸ごと空っぽの暗がり。紫の段で目が一つ開く（のまれたものほど目が増える）'],['盾のまん中の穴','銀の突起が抜けた跡。座の輪だけが残る（銀は、のまれないもの）'],['胸','胸板がなく、背中の板と三本の帯のあいだが空っぽ'],['鉄の板のすき間','首・腰・ひじ・ひざ。奥に体がない。黒い段から開いて、くらやみがつなぐ'],['鉄の大盾','攻撃するもの。合図は前の上の角（欠けていない）。面の傷は、受けとめた剣の跡で、前の上に集まり、一本はふちを欠く。前にしか向かないので、上から来るまほうは防げない'],['剣を持たない手','奥の手はだらりと下げたまま。攻めるのも盾']],
 pal:[['#5e6878','鉄（体）','光らない。合図の白より暗い。銀は使わない'],['#626a78','大盾','傷は一段明るい鉄の色'],['#050306','すき間の暗がり','体のない所。いちばん暗い'],['#7a3a50','紫の段の目','光らない。ほかの敵の三つ目と同じ色']]});
