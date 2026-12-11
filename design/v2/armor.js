/* ===== 鉄の守り手（モブ。拾われたもの） =====
   中身のない鎧。だれかの前に立って守った者の鎧で、その者は倒れ、体はもうない。くらやみは鎧だけを拾い、つなぎ直して返した。
   つなぎ直されたとき残ったのは、その者が最後にしたこと＝盾を掲げることだけ。だから盾で守り、攻めるときも盾ごと打つ（剣は持っていない）。
   見た目の決まり（T072）：
   - 人型（中身のない鎧）の骨格。主人公より背は高いが、頭身は主人公に近い（約3頭身。大きさは盾と肩当ての幅で出す）。息をしないので、待機でも胸が上下しない。
   - 板金と板金のすき間（首・腰・ひじ・ひざ）の奥は、何もない暗がり。兜ののぞき穴の奥も、目のない暗がり。
   - 手前の手に、背丈の半分をこえる鉄の大盾。盾の面に、受けとめた剣の傷が横に何本も残る。盾がこの組の攻撃するもの。
   - いちばん大事な原則：技は「盾ごと打つ」一つ。盾を肩へ引きつけ、腰を落として止まる構え。合図は盾の前の上の角。
   - 体の色は光らない。鉄は合図の白より暗く、銀は使わない（銀は、のまれないもの。拾われてつなぎ直されたものに、銀はない）。 */
const AMV={
 n:{lbl:'覚悟1 ふつう',name:'鉄の守り手',pl:['#252a34','#424a58','#5e6878','#7c8696'],sh:['#2a2e36','#464c58','#626a78','#828a98'],strap:1,rust:0,gap:0,ink:0,eye:0},
 r:{lbl:'覚悟2 赤い',name:'赤い鉄の守り手',pl:['#2a1610','#52291c','#72402a','#8e5a3e'],sh:['#2c1812','#4c2a1c','#683c28','#84563c'],strap:0,rust:1,gap:0,ink:0,eye:0},
 k:{lbl:'覚悟3 黒い',name:'黒い鉄の守り手',pl:['#141318','#2a2630','#403b48','#56505e'],sh:['#161419','#2c2832','#423d4a','#585262'],strap:0,rust:0,gap:1.5,ink:1,eye:0},
 v:{lbl:'覚悟4 紫の',name:'紫の鉄の守り手',pl:['#1a1226','#322448','#4a3866','#645084'],sh:['#1a1224','#302444','#46365e','#5e4c7a'],strap:0,rust:0,gap:2.4,ink:2,eye:1}};
const AMVOID='#050306',AMSTRAP=['#24180f','#3e2a1a','#58402a'],AMRUST=['#5a2a18','#7a3e22'],AMEYE='#7a3a50',AMCLANK=['#5e6470','#8a909c'];
Object.assign(PDEF,{shT:0,shDn:0,shX:0,shY:0,rat:0});
/* 大盾：c が盾のまん中、a が傾き（0＝まっすぐ立てる。正で上が主人公の側へ倒れる）。面は主人公の側を向き、厚みが体の側に見える。
   面には受けとめた剣の傷が横に何本も。返すのは前の上の角（攻撃するもの＝合図の場所） */
function amShield(B,c,a,k,V,T){const hw=4.4*k,hh=11*k,Q=v=>add(c,rot(v,a)),S=V.sh;
 const face=[[-hw,-hh],[hw,-hh],[hw,hh*.5],[0,hh],[-hw,hh*.5]];
 B.poly(face.map(v=>Q([v[0]+1.6*k,v[1]+.4*k])),S[0],S[1],OUT);/* 厚み（体の側） */
 B.poly(face.map(Q),S[1],S[2],S[0]);
 B.poly(face.map(Q),S[2],S[3],S[0]);/* ふちの鉄帯（T072 の見直しで足した）：面より一段明るい鉄の帯 */
 B.poly([[-hw+1.6*k,-hh+1.6*k],[hw-1.6*k,-hh+1.6*k],[hw-1.6*k,hh*.44],[0,hh-2*k],[-hw+1.6*k,hh*.44]].map(Q),S[1],S[0],S[2]);/* ふちの内側（面）。帯との境に影 */
 for(let i=0;i<6;i++){/* 受けとめた剣の傷：斜め横に、長さも場所もばらばら。上ほど多い（剣は上から来る） */const y=-hh+3.2*k+Math.pow(i/5,1.4)*(hh*1.25)+hsh(i,2)*1.2*k,x0=-hw+1.6*k+hsh(i,5)*(hw*1.1),L=(1.6+hsh(i,7)*2.6)*k,dy=(hsh(i,9)-.3)*2.4*k,p=Q([x0,y]),q=Q([Math.min(hw-1.4*k,x0+L),y+dy]);B.line(p[0],p[1],q[0],q[1],S[0],1);B.line(p[0],p[1]-1,q[0],q[1]-1,S[3],1)}
 for(const v of[[-hw+1.1*k,-hh+1.1*k],[hw-1.1*k,-hh+1.1*k],[-hw+1.1*k,hh*.42],[hw-1.1*k,hh*.42],[-hw+.8*k,-hh*.25],[hw-.8*k,-hh*.25],[0,-hh+.8*k]])B.set(...Q(v),S[0],1);/* 帯の鋲（帯が明るいので、鋲は影の色） */
 {const b=Q([.2*k,-hh*.12]);B.disc(b[0],b[1],2.3*k,S[0],S[0],S[0]);B.disc(b[0],b[1],1.6*k,S[2],S[3],S[1]);B.set(b[0]-.6,b[1]-.6,S[3],1)}/* まん中の鉄の突起（影の輪で面から浮かせる） */
 if(V.rust)for(let i=0;i<3;i++){/* 赤い段から：鋲の下にさびの筋 */const x=[-hw+1.1*k,hw-1.1*k,-hw+1.1*k][i],y0=[-hh+2*k,-hh+2*k,hh*.42+1][i];for(let j=0;j<3+V.rust*2;j++)B.set(...Q([x,y0+j]),j%2?AMRUST[0]:AMRUST[1],1)}
 return{tip:Q([-hw,-hh]),c,top:Q([0,-hh]),foot:Q([0,hh])}}
/* 板金の腕・脚：板金の筒。つなぎ目に暗がりが見える */
function amSeg(B,a,b,r,V,front){const C=V.pl;B.thick(a,b,r,front?C[1]:C[0],front?C[2]:C[1],front?C[0]:OUT)}
function amGap(B,p,r){B.disc(p[0],p[1],r,AMVOID,AMVOID,AMVOID)}
function amInk(B,p,V,T,i){/* 黒い段から：すき間の暗がりから、くらやみが垂れる（板金をつないでいるのは、もうくらやみだけ） */if(!V.ink)return;const n=V.ink+2;for(let j=0;j<n;j++){const x=p[0]-2+j*1.4,L=2+((j*5+i*3)%3)+V.ink,d=((T>>2)+i*5+j*3)%(L+5);for(let q=0;q<Math.min(d,L);q++)B.set(x,p[1]+q,q===0?INK.hi:q<L-1?INK.col:INK.lo,1);if(d>L+1&&d<L+4)B.set(x,p[1]+L+d-L-1,INK.lo,1)}}
/* 兜（T072 の見直し 2026-12-12：「頭がダサい」）。頭の案を3つ描いて、比べて選んでもらう（`am_helmA`〜`C`）。
   どの案も、のぞき穴の奥は空っぽの暗がり。紫の段で、その奥に目が一つ開く。返すのは目の位置（カタリと鳴る所）。
   A＝前へとがった面頬（豚の鼻のような突き出し）。のぞき穴は細い横線2本。
   B＝首まで覆うつば付きの兜（サレット）。まん中の稜と、止めの金具。
   C＝筒形の兜。折れた羽根飾りの根元と、へこみ。 */
const AMHELM='A';
function amSlit(B,H,a,b){B.line(...H(a),...H(b),AMVOID,1)}
function amEye(B,p){B.set(p[0],p[1],AMEYE,2);B.set(p[0]+1,p[1],AMEYE,2)}
function amHelm(B,H,V,type,T){const C=V.pl;
 if(type==='A'){
  B.poly([H([-1.4,4.4]),H([3.8,4.6]),H([4.6,-.8]),H([3.8,-4.4]),H([1.2,-5.8]),H([-1.6,-5.4]),H([-3.4,-3.4]),H([-8,.4]),H([-7.6,1.4]),H([-3.6,3.2])],C[1],C[2],C[0]);
  B.poly([H([-1.2,-5.1]),H([-3,-3.3]),H([-7.4,.2]),H([-6,.3]),H([-2.6,-2.4]),H([-.4,-4.4])],C[2],C[3],C[1]);/* 面頬の上の面（光が当たる） */
  B.line(...H([-7.4,1.2]),...H([-3.4,3]),C[0],1);/* 鼻の下のかげ */
  B.line(...H([-.2,-5.4]),...H([.6,3.8]),C[0],1);B.line(...H([.6,-5.4]),...H([1.4,3.8]),C[2],1);/* 面頬と鉢の継ぎ目 */
  B.set(...H([1.4,-.8]),C[3],1);B.set(...H([1.6,2.4]),C[3],1);/* 面頬を留める金具 */
  amSlit(B,H,[-4.8,-1.6],[-.8,-1.6]);amSlit(B,H,[-4.4,.4],[-1,.4]);/* のぞき穴：細い横線2本。奥は空っぽ */
  B.line(...H([-1.6,4.4]),...H([3.6,4.6]),C[3],1);/* 首まわりのふち */
  if(V.eye)amEye(B,H([-2.8,-1.4]));return H([-2.6,-.4])}
 if(type==='B'){
  B.poly([H([-4.6,1.4]),H([-4.8,-2.6]),H([-3,-5.4]),H([.2,-6.4]),H([3.2,-5.6]),H([4.8,-3.2]),H([5.6,-.4]),H([7,2.4]),H([7.2,4.4]),H([4.6,3.8]),H([2.6,2.2]),H([1.2,1.6])],C[1],C[2],C[0]);/* 鉢と、首を覆うつば */
  B.poly([H([-4.4,1.2]),H([1.4,1.4]),H([1.8,4.8]),H([-.2,5.2]),H([-3.8,4.6])],C[1],C[2],C[0]);/* あご当て */
  B.line(...H([-4,1.2]),...H([1.4,1.4]),C[3],1);
  B.line(...H([-4.4,-3]),...H([-2.6,-5.2]),C[3],1);B.line(...H([-2.6,-5.2]),...H([.2,-6.2]),C[3],1);B.line(...H([.2,-6.2]),...H([3.4,-5.2]),C[3],1);B.line(...H([3.4,-5.2]),...H([5.2,-2.6]),C[3],1);/* まん中の稜 */
  B.line(...H([5,-.2]),...H([6.4,2.6]),C[3],1);B.line(...H([4.6,3.6]),...H([7,4.2]),C[0],1);/* つばの張り出しと、ふち */
  amSlit(B,H,[-5,-1.4],[.4,-1.4]);/* のぞき穴 */
  for(const v of[[-3.2,-3.4],[2.6,-3.8],[4.6,-.6],[.6,3.2]])B.set(...H(v),C[3],1);/* 止めの金具 */
  if(V.eye)amEye(B,H([-3,-1.4]));return H([-2,-1])}
 /* C：筒形の兜 */
 B.poly([H([.6,-5.2]),H([2.8,-5.2]),H([2.6,-7.4]),H([.8,-7.4])],C[1],C[2],C[0]);/* 羽根飾りの受け口 */
 B.poly([H([1,-7.2]),H([2.4,-7.2]),H([3.6,-8.4]),H([2.6,-9.2]),H([1.8,-8.2]),H([1.2,-8.8])],'#4a4036','#5e5244','#2a241e');/* 折れた羽根の根元（くすんだ茶。ささくれて折れている） */
 B.poly([H([-4,4.2]),H([3.8,4.4]),H([4.4,-2.6]),H([3.4,-5.4]),H([-3.2,-5.6]),H([-4.4,-2.6])],C[1],C[2],C[0]);
 B.poly([H([-4,-1]),H([-2.2,-1]),H([-2.2,3.8]),H([-4,3.8])],C[2],C[3],C[1]);/* 正面の稜 */
 B.poly([H([-4.8,-.9]),H([.6,-.9]),H([.6,.5]),H([-4.8,.5])],AMVOID,null,null,1);/* のぞき穴：奥は空っぽ */
 B.line(...H([-3.4,-5.4]),...H([3.2,-5.4]),C[3],1);B.line(...H([-3.8,-3.2]),...H([4,-3.2]),C[0],1);/* 鉢を巻く帯 */
 for(const d of[[1.6,-1.8],[2.4,2.2]]){B.set(...H(d),C[0],1);B.set(...H([d[0]+.6,d[1]+.4]),C[0],1);B.set(...H([d[0]-.6,d[1]-.4]),C[3],1)}/* へこみ */
 if(V.eye){B.set(...H([-2.8,-.3]),AMEYE,2);B.set(...H([-2.2,-.3]),AMEYE,2);B.set(...H([-2.5,.3]),AMEYE,2)}return H([-2,-.2])}
/* 腰の下の鎖かたびら（T072 の見直しで足した）：腰板の下から太ももの上まで。すそは裂けて、ところどころ穴があき、奥は暗がり */
function amMail(B,R,k,V){const C=V.pl,y0=3.4*k,xs=[-5,-4,-3,-2,-1,0,1,2,3,4,5],hem=[2.6,3.4,2,1.2,2.8,3.6,2.2,1,2.8,3.2,2.2];
 for(let i=0;i<xs.length;i++){const x=xs[i]*k*.92,n=Math.round(hem[i]*k);for(let j=0;j<n;j++){const p=R([x,y0+j+.5]);B.set(p[0],p[1],(i+j)%2?C[0]:C[2],1)}const q=R([x,y0+n+.5]);if(hem[i]>2.4)B.set(q[0],q[1],C[0],1)}
 for(const h of[[-2.6,1.4],[2.4,.8]]){const p=R([h[0]*k,y0+h[1]*k]);B.set(p[0],p[1],AMVOID,1)}}
function armorFig(B,ox,oy,S,P0,T){const P=Object.assign({},PDEF,S.pose||{},P0||{}),J=joints(ox,oy,S,P);J.P=P;const k=S.k,V=AMV[P.tint]||AMV.n,C=V.pl,L=-J.lean,h=J.hip,tk=S.tk||PRO.tk,g=V.gap*k;
 const R=v=>add(h,rot([v[0],v[1]*(v[1]<0?tk:1)],L));
 /* 奥の腕（盾を持たない手。だらりと下げる）と、奥の脚 */
 amSeg(B,J.shB,J.elB,1.9*k,V,false);amGap(B,J.elB,.9*k+g*.4);amSeg(B,[lerp(J.elB[0],J.hdB[0],.15+g*.04),lerp(J.elB[1],J.hdB[1],.15+g*.04)],J.hdB,1.8*k,V,false);B.disc(J.hdB[0],J.hdB[1],1.7*k,C[0],C[1],OUT);
 amSeg(B,J.hpB,J.kneeB,2.3*k,V,false);amGap(B,J.kneeB,1*k);amSeg(B,[lerp(J.kneeB[0],J.footB[0],.18),lerp(J.kneeB[1],J.footB[1],.18)],J.footB,2*k,V,false);
 B.poly([[J.footB[0]-4.6*k,oy],[J.footB[0]+2.4*k,oy],[J.footB[0]+2*k,oy-3*k],[J.footB[0]-2*k,oy-3.2*k]],C[0],C[1],OUT);
 /* 腰の暗がり（胴と腰板のすき間）。中身がないので、何もない */
 B.poly([R([-4.4*k,-1*k]),R([4.4*k,-1*k]),R([4.2*k,-4.2*k-g]),R([-4.2*k,-4.2*k-g])],AMVOID,AMVOID,OUT);
 /* 腰板：二段の鉄の帯 */
 B.poly([R([-5*k,3.4*k]),R([5*k,3.4*k]),R([4.6*k,-1.2*k]),R([-4.6*k,-1.2*k])],C[1],C[2],C[0]);B.line(...R([-4.8*k,1.2*k]),...R([4.8*k,1.2*k]),C[0],1);
 /* 胴：樽のような胸板。前（主人公の側）が少し張り出す */
 const up=-g;B.poly([R([-4.6*k,-3.6*k+up]),R([4.4*k,-3.6*k+up]),R([5.4*k,-9*k+up]),R([4.6*k,-14.6*k+up]),R([-4.4*k,-14.6*k+up]),R([-6.2*k,-9.6*k+up])],C[1],C[2],C[0]);
 B.poly([R([-5*k,-8.6*k+up]),R([-2.6*k,-8.6*k+up]),R([-2.4*k,-13.6*k+up]),R([-3.8*k,-13.6*k+up])],C[2],C[3],C[1]);/* 胸板の光の当たる面 */
 B.line(...R([-5.6*k,-8.4*k+up]),...R([4.8*k,-8.4*k+up]),C[0],1);/* 胸板と腹板の継ぎ目 */
 for(const x of[-1.4,1.2]){B.line(...R([x*k,-9.2*k+up]),...R([(x+.2)*k,-14*k+up]),C[0],1);B.line(...R([(x-.6)*k,-9.2*k+up]),...R([(x-.4)*k,-14*k+up]),C[3],1)}/* 胸板の縦の溝（ふちに光） */
 B.line(...R([-4.2*k,-14.2*k+up]),...R([4.2*k,-14.2*k+up]),C[3],1);B.line(...R([-5.6*k,-9*k+up]),...R([-6*k,-9.6*k+up]),C[3],1);/* 胸板のふちの明るい線 */
 B.line(...R([-4.8*k,-1*k]),...R([4.4*k,-1*k]),C[3],1);/* 腰板の上のふち */
 if(V.strap){const a=R([-4*k,-4.6*k+up]),b=R([4*k,-4.6*k+up]);B.line(a[0],a[1],b[0],b[1],AMSTRAP[1],1);B.set(...R([-1*k,-4.6*k+up]),AMSTRAP[2],1)}
 else{const a=R([-4*k,-4.6*k+up]),b=R([-1.6*k,-4.6*k+up]);B.line(a[0],a[1],b[0],b[1],AMSTRAP[0],1);const e=R([-1.2*k,-3.4*k+up]);B.set(e[0],e[1],AMSTRAP[0],1)}/* 赤い段から：腰の革ひもが切れて垂れる */
 amInk(B,R([-1*k,-2.6*k]),V,T,0);
 /* 手前の脚 */
 amSeg(B,J.hpF,J.kneeF,2.4*k,V,true);amGap(B,J.kneeF,1.05*k);amSeg(B,[lerp(J.kneeF[0],J.footF[0],.18),lerp(J.kneeF[1],J.footF[1],.18)],J.footF,2.1*k,V,true);
 B.disc(J.kneeF[0]-.6*k,J.kneeF[1]-1.2*k,1.5*k,C[2],C[3],C[0]);/* ひざ当て */
 B.poly([[J.footF[0]-5*k,oy],[J.footF[0]+2.4*k,oy],[J.footF[0]+2*k,oy-3.2*k],[J.footF[0]-2.2*k,oy-3.4*k]],C[1],C[2],OUT);
 amMail(B,R,k,V);
 amInk(B,J.kneeF,V,T,1);
 /* 首の暗がりと兜。のぞき穴の奥に目はない。紫の段で、一つだけ目が開く */
 const hk=k*(S.hk||PRO.hk),a=-J.lean-(P.hd||0),hc=add(J.head,rot([0,-g-(P.rat||0)*.5],-J.lean)),H=v=>add(hc,rot([v[0]*hk,v[1]*hk],a));
 amGap(B,add(J.neck,rot([0,-g*.5],-J.lean)),2*k+g*.3);amInk(B,J.neck,V,T,2);
 const visor=amHelm(B,H,V,P.helm||AMHELM,T);
 /* 手前の腕と、大盾。肩当ては大きく */
 amSeg(B,J.shF,J.elF,2*k,V,true);amGap(B,J.elF,.9*k+g*.4);amSeg(B,[lerp(J.elF[0],J.hdF[0],.15+g*.04),lerp(J.elF[1],J.hdF[1],.15+g*.04)],J.hdF,1.9*k,V,true);
 {const dy=V.strap?0:.8*k,sx=J.shF[0],sy=J.shF[1]+dy;/* 肩当て：三枚の板が下へ重なる（ひもが切れると少し垂れる） */
  for(let i=2;i>=1;i--){const c=[lerp(sx,J.elF[0],.2+.18*i),lerp(sy,J.elF[1],.2+.18*i)],r=(2.7-.35*i)*k;B.disc(c[0],c[1]+.4*k,r,C[1],C[2],C[0]);B.line(c[0]-r+1,c[1]+.4*k+r-1,c[0]+r-1,c[1]+.4*k+r-1,C[3],1)}
  B.disc(sx+.4*k,sy,3*k,C[1],C[2],C[0]);B.line(sx-2*k,sy+1.6*k,sx+2.4*k,sy+1.6*k,C[3],1);B.set(sx-.4*k,sy-1.2*k,C[3],1)}
 amInk(B,J.elF,V,T,3);amInk(B,J.elB,V,T,4);
 const sc=add(J.hdF,[(P.shX||0)*k-1.6*k,(P.shY||0)*k+2.6*k]),SH=amShield(B,sc,(P.shT||0)+(P.shDn||0)*.5,k,V,T);
 Object.assign(J,{shield:SH.c,tip:SH.tip,shTop:SH.top,shFoot:SH.foot,visor});return J}
SPEC.armor={name:'鉄の守り手',k:1.16,hk:1.42,lk:.8,tk:.9,pal:PAL.guard,w:{len:0},pose:{ua:2.05,fa:2.75,sw:null,ua2:1.62,fa2:1.5,cr:1,lean:.04,hd:0,ff:-6,fb:6},
 draw:(B,ox,oy,S,P,T)=>armorFig(B,ox,oy,S,P,T),knightLike:true,tintable:true};
SPEC['armor@w']=flashSpec('armor');

/* ===== 技（T072） ===== */
const AMI={},/* 立ち：盾を体の前に立てる */
 AMST={ua:1.0,fa:-2.75,ua2:1.9,fa2:1.4,lean:-.16,cr:4,hd:.05,ff:-9,fb:8,x:4,shT:-.12},/* 盾ごと打つ：盾を肩へ引きつけ、腰を落として止まる */
 AMTH={ua:3.1,fa:3.05,ua2:1.4,fa2:1.2,lean:.36,cr:3,hd:-.08,ff:-14,fb:11,x:-30,shT:.06},/* 打つ：盾ごと前へ */
 AMDN={ua:1.5,fa:1.75,ua2:1.62,fa2:1.5,lean:.1,cr:2,hd:.22,ff:-6,fb:6,shT:.1,shDn:.3,shX:1,shY:1};/* 盾を下げた（崩れたあと） */
/* 息をしない。かわりに、ときどき兜がカタリと鳴る（板金のどこにも支えがないので） */
const amIdlePP=(P,t)=>{const d=t%64;P.rat=d<2?1:d<4?.4:0};
const AMJ={};function amJ(M,t){const key=M.id+'@'+t;if(AMJ[key])return AMJ[key];const S=SPEC.armor,ox=EXX+(M.ox||0),base=Object.assign({},PDEF,S.pose),P=poseAt0(M,t,base);if(M.pp)M.pp(P,t);fixPose(S,M,P,ox);return AMJ[key]=armorFig(new Buf(CW,CH),ox,FL,S,P,t)}
function amClank(B,p,d){if(d<0||d>=5)return;for(let i=0;i<3;i++){const a=-1.2+i*.9;B.set(p[0]+Math.cos(a)*(2+d),p[1]+Math.sin(a)*(2+d),d<2?AMCLANK[1]:AMCLANK[0],5)}}
function amCards(){const f='armor',ox=4,bg='def';
 mv({f,ox,id:'am_idle',n:'立ち絵',bg,len:96,keys:[K(0,AMI),K(96,AMI)],pp:amIdlePP,
  cap:'鉄の大盾を体の前に立てた、中身のない鎧。のぞき穴の奥も、板金のすき間の奥も、何もない暗がり。息をしないので胸は動かず、ときどき兜がカタリと鳴るだけ。剣は持っていない。',
  why:'だれかの前に立って守った者の鎧を、くらやみが拾った。体はもうない。つなぎ直されたとき残ったのは、その者が最後にしたこと＝盾を掲げることだけ。盾の面の横の傷は、その者が受けとめた剣の数。'});
 /* 頭の案（T072 の見直し）：3つを同じ立ち絵で並べ、比べて選んでもらう */
 for(const[h,ttl,cap]of[['A','前へとがった面頬','面頬が前へとがって突き出す（豚の鼻のような形）。のぞき穴は、その上の細い横線2本だけ。'],['B','首まで覆うつばの兜','首のうしろまでつばが伸びる兜（サレット）。鉢のまん中に稜が一本走り、止めの金具が残る。下はあご当て。'],['C','筒形の兜','筒形の兜。てっぺんに、折れた羽根飾りの根元（受け口）だけが残り、横にへこみが二つ。']])
  mv({f,ox,id:'am_helm'+h,n:'頭の案'+h+'：'+ttl,bg,len:96,keys:[K(0,AMI),K(96,AMI)],pp:(P,t)=>{P.helm=h;amIdlePP(P,t)},cap,
   why:'どの案も、のぞき穴の奥は空っぽの暗がり（紫の段で、その奥に目が一つ開く）。決まるまで、ほかの絵は案'+AMHELM+'で描く。'});
 /* 盾ごと打つ：盾を肩へ引きつけ、腰を落として止まる（14F）。盾の前の上の角が光り（20F。いまのゲームの待ち20Fのまま）、28Fで盾ごと前へ打ちこむ */
 {const C=20,H=C+28;
  mv({f,ox,id:'am_bash',n:'盾ごと打つ（白・一撃）',bg,len:110,
   keys:[K(0,AMI),K(14,AMST,'out'),K(H-3,Object.assign({},AMST,{x:2,cr:4.4})),K(H,AMTH,'in'),K(H+14,AMTH),K(H+44,AMI,'io'),K(110,AMI)],
   cues:[{t:C,col:'w',at:J=>J.tip}],hits:[H],
   fx:(B,J,t)=>{/* 盾が走った跡：盾の上下のふちから、うしろへ短い線 */const d=t-H+3;if(d>=0&&d<5&&J.shTop){for(const p of[J.shTop,J.shield,J.shFoot])for(let i=0;i<5+d;i++)B.set(p[0]+4+i*1.6,p[1]+(p===J.shield?0:(p===J.shTop?1:-1)),i<3?FXC.w[1]:FXC.w[0],4)}
    amClank(B,J.footF,t-14);const g=t-H;if(g>=0&&g<8)for(let q=0;q<6;q++)B.set(J.footF[0]-4+q*3,FL-((g+q)%3),'#5a5260',5)},
   cap:'盾を肩へ引きつけ、腰を落として止まる（この構えが「盾ごと打つ」）。盾の前の上の角が光り、28Fで踏みこんで、盾ごと前へ打ちこむ。一撃。',
   why:'剣を持たないので、攻めるのも盾。守るときは盾を体の前に立て、打つときだけ肩へ引きつける＝盾の高さと向きで、守りか攻めかが分かる。弾けば、盾ごと打った力が中身のない腕に返り、盾が崩れる（パリィで盾を崩せる）。'})}
 /* 盾で剣を防ぐ：盾を構えているあいだは、主人公の剣が通らない（キン）。中身がないので、押されても体はのけぞらず、盾だけが鳴る */
 {const A=20,HT=A+6;
  mv({f,ox:-6,id:'am_block',n:'盾で剣を防ぐ（盾を構えているあいだ）',bg,len:90,noHero:false,
   keys:[K(0,AMI),K(HT,AMI),K(HT+2,Object.assign({},AMI,{x:2,shX:.8,shT:.06}),'in'),K(HT+12,AMI,'io'),K(90,AMI)],pp:amIdlePP,
   heroP:t=>t>=A&&t<A+16?HA:null,
   fx:(B,J,t)=>{const d=t-HT;if(d>=0&&d<6&&J.shield){const p=[J.shield[0]-4,J.shield[1]-6];for(let i=0;i<6;i++){const a=Math.PI*.6+i*.35;if(i%2||d<3)B.set(p[0]+Math.cos(a)*(1+d*1.1),p[1]+Math.sin(a)*(1+d),d<2?HSL[1]:HSL[0],4)}}},
   cap:'盾を構えているあいだに斬りかかると、剣は盾の面で止められ、キンと鳴って小さく暗い火花が散る。鎧は少し押されるだけで、のけぞらない。いまのゲームの「盾：構え中」。',
   why:'盾の面の横の傷は、こうして受けとめた剣の跡。火花が小さく暗いのは、受けとめられただけで、見切ってはいないから（見切りの光はこぼれない）。まほうは上から来るので、前にしか向かない盾では防げない。'})}
 /* 盾を構え直す：盾が崩れたあと、主人公の番が終わると、盾を持ち上げて構え直す（ガシャン） */
 {const U=30,S0=U+14;
  mv({f,ox,id:'am_reguard',n:'盾を構え直す',bg,len:90,
   keys:[K(0,AMDN),K(U,AMDN),K(S0-4,Object.assign({},AMI,{shT:-.1,cr:2,hd:.1}),'io'),K(S0,AMI,'in'),K(90,AMI)],pp:(P,t)=>{if(t>=S0+4)amIdlePP(P,t-S0-4)},
   fx:(B,J,t)=>{amClank(B,J.shTop||J.tip,t-S0);if(t>=S0&&t<S0+3)amClank(B,J.visor,t-S0)},
   cap:'盾が崩れると（初めて崩れたときだけは、説明の絵で「盾が割れて落ちる」を見せる。T073）、ふだんは盾を足もとへ下げたまま、兜を少しうつむける。主人公の番が終わると、腕だけが盾を持ち上げ、ガシャンと体の前に立て直す。いまのゲームの「盾を構え直した」。',
   why:'覚えているのは盾を掲げることだけなので、何度崩されても、同じように構え直す。盾を下げている間（この絵の姿）が、剣で斬れるとき。'})}
}
amCards();
/* 資料集に入れる */
KSTAND.push('am_helmA','am_helmB','am_helmC');/* 頭の案は派生の立ち絵（技ではない） */
MOVES_OF.armor=['am_idle','am_helmA','am_helmB','am_helmC','am_bash','am_block','am_reguard'];
FORMS.push({key:'armor',ttl:'鉄の守り手',en:'THE HOLLOW WARDEN · モブ',stage:[],sox:62,vt:'AMV',old:'armor',vnote:'覚悟の段は、くらやみに拾われたものが、さらにのまれていく段階。赤い段で鉄がさび、腰と肩の革ひもが切れて垂れる。黒い段で板金と板金のあいだが開き、すき間の暗がりから、くらやみが垂れる（もう、くらやみだけで板金をつないでいる）。紫の段で、空っぽだったのぞき穴の奥に、目が一つ開く。',
 variants:[['n','鉄の色'],['r','さびた鉄。革ひもが切れる'],['k','黒い鉄。すき間が開き、くらやみが垂れる'],['v','紫の鉄。のぞき穴に目が一つ']],
 lore:'だれかの前に立って守った者の鎧。その者は倒れ、体はもうない。くらやみは鎧だけを拾い、つなぎ直して返した。つなぎ直されたとき残ったのは、その者が最後にしたこと＝盾を掲げることだけ。だから盾で守り、盾ごと打つ。中身がないので、打った力を弾き返されると、受けとめる体がなく、盾が崩れる。',
 parts:[['のぞき穴','奥は空っぽの暗がり。紫の段で目が一つ開く（のまれたものほど目が増える）'],['鉄の板のすき間','首・腰・ひじ・ひざ。奥に体がない。黒い段から開いて、くらやみがつなぐ'],['鉄の大盾','攻撃するもの。合図は前の上の角。面の横の傷は、受けとめた剣の跡。前にしか向かないので、上から来るまほうは防げない'],['剣を持たない手','奥の手はだらりと下げたまま。攻めるのも盾']],
 pal:[['#5e6878','鉄（体）','光らない。合図の白より暗い。銀は使わない'],['#626a78','大盾','傷は一段明るい鉄の色'],['#050306','すき間の暗がり','体のない所。いちばん暗い'],['#7a3a50','紫の段の目','光らない。ほかの敵の三つ目と同じ色']]});
