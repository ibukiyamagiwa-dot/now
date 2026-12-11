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
Object.assign(PDEF,{shT:0,shDn:0,shX:0,shY:0,rat:0,plant:0});
/* 大盾：c が盾のまん中、a が傾き（0＝まっすぐ立てる。正で上が主人公の側へ倒れる）。面は主人公の側を向き、厚みが体の側に見える。
   描きこみは三つだけ：ふちの鉄の帯／受けとめた剣の傷（斜め横に、長さも場所もばらばら）／まん中の銀の突起の座。
   銀は、のまれないもの。くらやみは鎧を拾ったが、盾の銀の突起だけは拾えず、座の輪だけが残ってまん中が穴になった（奥は暗がり）。
   穴の大きさは、主人公の「はじまり」の盾の銀の突起と同じ（考察した人だけが気づく手がかり。毒キノコが倒れて床に残す、あの突起）。
   返すのは前の上の角（攻撃するもの＝合図の場所） */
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
function amVisor(B,H,V,P,hk){const C=V.pl,hg=H([-4.5,3]),an=-.18+(P.rat||0)*.4+(P.vis||0)*.6,pv=v=>add(hg,rot([v[0]*hk,v[1]*hk],an));
 /* 蝶番から下は、頭の傾きに関係なく、重さでまっすぐ下へ垂れる */
 B.poly([pv([-.8,0]),pv([1.2,-.2]),pv([1.6,5.2]),pv([.2,6]),pv([-1,4.8])],C[2],C[3],OUT);
 B.line(...pv([.3,1.6]),...pv([.5,4.4]),AMVOID,1);B.line(...pv([-.5,.4]),...pv([-.7,4.4]),C[3],1);B.disc(hg[0],hg[1],.7*hk,C[3],C[3],C[0])}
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
 const hk=k*(S.hk||PRO.hk),a=-J.lean-(P.hd||0),hc=add(J.head,rot([0,-g-(P.rat||0)*.5],-J.lean)),H=v=>add(hc,rot([v[0]*hk,v[1]*hk],a));
 amGap(B,add(J.neck,rot([0,-g*.5],-J.lean)),2*k+g*.3);amInk(B,J.neck,V,T,2);
 const visor=amHelm(B,H,V);
 /* 手前の腕と肩当て（一枚。ひもが切れると少し垂れる）、ぶら下がる面頬、大盾 */
 amSeg(B,J.shF,J.elF,2*k,V,true);amGap(B,J.elF,.9*k+g*.4);amSeg(B,[lerp(J.elF[0],J.hdF[0],.15+g*.04),lerp(J.elF[1],J.hdF[1],.15+g*.04)],J.hdF,1.9*k,V,true);
 {const sx=J.shF[0],sy=J.shF[1]+(V.strap?0:.8*k),r=2.8*k;B.disc(sx+.4*k,sy,r,C[1],C[2],C[0]);B.line(sx-r*.6,sy+r*.55,sx+r*.7,sy+r*.55,C[3],1)}
 amInk(B,J.elF,V,T,3);amInk(B,J.elB,V,T,4);
 amVisor(B,H,V,P,hk);
 let sc=add(J.hdF,[(P.shX||0)*k-1.6*k,(P.shY||0)*k+2.6*k]),sa=(P.shT||0)+(P.shDn||0)*.5;
 if(P.plant>0){/* 床に突き立てる：盾の下の先を床に刺し、上のふちに手をかける（盾の向きは、刺した先から手へ）。plant は 0〜1 で、手に持つ形とまぜる（床から抜く・刺す途中） */const w=Math.min(1,P.plant),ft=[J.hdF[0]+(P.shX||0)*k,oy+2.6*k],dx=J.hdF[0]-ft[0],dy=J.hdF[1]+1.2*k-ft[1],l=Math.hypot(dx,dy)||1,pa=Math.atan2(dx,-dy),pc=[ft[0]+dx/l*13*k,ft[1]+dy/l*13*k];sc=[lerp(sc[0],pc[0],w),lerp(sc[1],pc[1],w)];sa=lerp(sa,pa,w)}
 const SH=amShield(B,sc,sa,k,V,T);
 if(P.plant>.5){/* 上のふちにかけた手（盾より手前） */B.disc(J.hdF[0],J.hdF[1]+.4*k,1.8*k,C[1],C[2],OUT);B.line(J.hdF[0]-1.2*k,J.hdF[1]+1.6*k,J.hdF[0]+1*k,J.hdF[1]+1.6*k,C[0],1)}
 Object.assign(J,{shield:SH.c,tip:SH.tip,shTop:SH.top,shFoot:SH.foot,hole:SH.hole,visor});return J}
SPEC.armor={name:'鉄の守り手',k:1.16,hk:1.42,lk:.8,tk:.9,pal:PAL.guard,w:{len:0},pose:{ua:2.75,fa:2.85,sw:null,ua2:1.85,fa2:2.1,lean:.36,cr:1.5,hd:.34,ff:-8,fb:11,plant:1,shX:-.6},/* 立ち＝盾に体をあずける（AMI と同じ） */
 draw:(B,ox,oy,S,P,T)=>armorFig(B,ox,oy,S,P,T),knightLike:true,tintable:true};
SPEC['armor@w']=flashSpec('armor');

/* ===== 技（T072） ===== */
const AMI={ua:2.75,fa:2.85,ua2:1.85,fa2:2.1,lean:.36,cr:1.5,hd:.34,ff:-8,fb:11,plant:1,shX:-.6},/* 立ち：盾の下の先を床に突き立て、それにもたれる */
 AMST={plant:0,ua:1.25,fa:-2.6,ua2:1.6,fa2:1.2,lean:-.3,cr:3.5,hd:-.12,ff:-10,fb:7,x:6,shT:-.32,shY:-2},/* 盾ごと打つ：床から盾を抜いて肩へ引きつけ、体をうしろへ起こして止まる */
 AMTH={plant:0,ua:3.1,fa:3.05,ua2:1.4,fa2:1.2,lean:.36,cr:3,hd:-.08,ff:-14,fb:11,x:-30,shT:.06},/* 打つ：盾ごと前へ */
 AMDN={plant:0,ua:2.2,fa:2.1,ua2:1.55,fa2:1.7,lean:.62,cr:5.5,hd:.55,ff:-10,fb:12,shT:1.05,shX:-4,shY:-1,vis:.6};/* 盾が崩れたあと：もたれていた盾が前へ倒れ、体ごとくずれてかがむ */
/* 息をしない。かわりに、ときどき兜がカタリと鳴る（板金のどこにも支えがないので） */
const amIdlePP=(P,t)=>{const d=t%64;P.rat=d<2?1:d<4?.4:0;if(P.plant>.9&&d<6){P.lean+=d<3?.035:.015;P.cr+=d<3?.5:.2}};/* 盾にあずけた体が、カタリと鳴るたびに少しずり落ちて止まる */
const AMJ={};function amJ(M,t){const key=M.id+'@'+t;if(AMJ[key])return AMJ[key];const S=SPEC.armor,ox=EXX+(M.ox||0),base=Object.assign({},PDEF,S.pose),P=poseAt0(M,t,base);if(M.pp)M.pp(P,t);fixPose(S,M,P,ox);return AMJ[key]=armorFig(new Buf(CW,CH),ox,FL,S,P,t)}
function amClank(B,p,d){if(d<0||d>=5)return;for(let i=0;i<3;i++){const a=-1.2+i*.9;B.set(p[0]+Math.cos(a)*(2+d),p[1]+Math.sin(a)*(2+d),d<2?AMCLANK[1]:AMCLANK[0],5)}}
/* 盾の先が床をこする・床に刺さる：先のまわりに、床のかけらが小さく跳ねる */
function amDust(B,p,d){if(!p||d<0||d>=7)return;for(let i=0;i<5;i++){const sx=(i-2)*(1.4+d*.6),y=FL-(d<3?d:6-d)*.8*(1+(i%2));B.set(p[0]+sx,y,d<3?'#6a6270':'#4a4452',4)}}
function amCards(){const f='armor',ox=4,bg='def';
 mv({f,ox,id:'am_idle',n:'立ち絵',bg,len:96,keys:[K(0,AMI),K(96,AMI)],pp:amIdlePP,
  cap:'鉄の大盾の下の先を床に突き立て、上のふちに手をかけて、それに体をあずけて立つ、中身のない鎧。盾のまん中は、銀の突起の座の輪だけが残って穴になっている。胸板がなく、背中の板と三本の帯のあいだは空っぽ。兜の顔の穴も何もない暗がりで、面頬は前の下の蝶番一つでぶら下がる。息をしないので胸は動かず、ときどき兜がカタリと鳴り、面頬がゆれるだけ。剣は持っていない。',
  why:'だれかの前に立って守った者の鎧を、くらやみが拾った。体はもうない。つなぎ直されたとき残ったのは、その者が最後にしたこと＝盾を掲げることだけ。銀は、のまれないもの。盾の銀の突起だけは拾えず、穴になった。体を支えるものがないので、盾にもたれてやっと立つ（パリィで盾が崩れると、受けとめる体がない）。盾の面の傷は、その者が受けとめた剣の跡（上から振り下ろされた剣なので、前の上に集まる。一本は、ふちを欠いている）。'});
 /* 盾ごと打つ：床から盾を抜いて肩へ引きつけ、体をうしろへ起こして止まる（14F）。盾の前の上の角が光り（20F。いまのゲームの待ち20Fのまま）、28Fで盾ごと前へ打ちこむ */
 {const C=20,H=C+28;
  mv({f,ox,id:'am_bash',n:'盾ごと打つ（白・一撃）',bg,len:110,
   keys:[K(0,AMI),K(14,AMST,'out'),K(H-3,Object.assign({},AMST,{x:2,cr:4.4})),K(H,AMTH,'in'),K(H+14,AMTH),K(H+44,AMI,'io'),K(110,AMI)],
   cues:[{t:C,col:'w',at:J=>J.tip}],hits:[H],
   fx:(B,J,t)=>{/* 盾が走った跡：盾の上下のふちから、うしろへ短い線 */const d=t-H+3;if(d>=0&&d<5&&J.shTop){for(const p of[J.shTop,J.shield,J.shFoot])for(let i=0;i<5+d;i++)B.set(p[0]+4+i*1.6,p[1]+(p===J.shield?0:(p===J.shTop?1:-1)),i<3?FXC.w[1]:FXC.w[0],4)}
    amDust(B,J.shFoot,t-1);amDust(B,J.shFoot,t-(H+41));amClank(B,J.shTop,t-(H+41));/* 床から盾を抜く・突き立て直す */
    amClank(B,J.footF,t-14);const g=t-H;if(g>=0&&g<8)for(let q=0;q<6;q++)B.set(J.footF[0]-4+q*3,FL-((g+q)%3),'#5a5260',5)},
   cap:'床から盾を引き抜き（先が床をこする）、肩へ引きつけて、もたれていた体をうしろへ反らして止まる（この構えが「盾ごと打つ」）。盾の前の上の角が光り、28Fで踏みこんで、盾ごと前へ打ちこむ。一撃。',
   why:'剣を持たないので、攻めるのも盾。守るときは盾を床に突き立ててもたれ、打つときだけ盾を床から引き抜いて肩へ引きつけ、体をうしろへ起こす＝盾の高さと体の傾きで、守りか攻めかが分かる。弾けば、盾ごと打った力が中身のない腕に返り、盾が崩れる（パリィで盾を崩せる）。'})}
 /* 盾で剣を防ぐ：盾を構えているあいだは、主人公の剣が通らない（キン）。中身がないので、押されても体はのけぞらず、盾だけが鳴る */
 {const A=20,HT=A+6;
  mv({f,ox:-6,id:'am_block',n:'盾で剣を防ぐ（盾を構えているあいだ）',bg,len:90,noHero:false,
   keys:[K(0,AMI),K(HT,AMI),K(HT+2,Object.assign({},AMI,{x:2,shX:.8,shT:.06}),'in'),K(HT+12,AMI,'io'),K(90,AMI)],pp:amIdlePP,
   heroP:t=>t>=A&&t<A+16?HA:null,
   fx:(B,J,t)=>{const d=t-HT;if(d>=0&&d<6&&J.shield){const p=[J.shield[0]-4,J.shield[1]-6];for(let i=0;i<6;i++){const a=Math.PI*.6+i*.35;if(i%2||d<3)B.set(p[0]+Math.cos(a)*(1+d*1.1),p[1]+Math.sin(a)*(1+d),d<2?HSL[1]:HSL[0],4)}}},
   cap:'盾を構えているあいだに斬りかかると、剣は盾の面で止められ、キンと鳴って小さく暗い火花が散る。鎧は少し押されるだけで、のけぞらない。いまのゲームの「盾：構え中」。',
   why:'盾の面の傷は、こうして受けとめた剣の跡。火花が小さく暗いのは、受けとめられただけで、見切ってはいないから（見切りの光はこぼれない）。まほうは上から来るので、前にしか向かない盾では防げない。'})}
 /* 盾を構え直す：盾が崩れたあと、主人公の番が終わると、盾を持ち上げて構え直す（ガシャン） */
 {const U=30,S0=U+14;
  mv({f,ox,id:'am_reguard',n:'盾を構え直す',bg,len:90,
   keys:[K(0,AMDN),K(U,AMDN),K(S0-4,Object.assign({},AMI,{shT:-.1,cr:2,hd:.1}),'io'),K(S0,AMI,'in'),K(90,AMI)],pp:(P,t)=>{if(t>=S0+4)amIdlePP(P,t-S0-4)},
   fx:(B,J,t)=>{amClank(B,J.shTop||J.tip,t-S0);amDust(B,J.shFoot,t-S0+1);if(t>=S0&&t<S0+3)amClank(B,J.visor,t-S0)},
   cap:'盾が崩れると（初めて崩れたときだけは、説明の絵で「盾が割れて落ちる」を見せる。T073）、ふだんは、もたれていた盾が前へ倒れ、支えを失った体がその上へ折れるようにくずれ、面頬が大きくぶら下がる。主人公の番が終わると、腕だけが盾を持ち上げ、ガシャンと床に突き立て直して、またもたれる。いまのゲームの「盾を構え直した」。',
   why:'覚えているのは盾を掲げることだけなので、何度崩されても、同じように構え直す。盾が倒れて体がくずれている間（この絵の姿）が、剣で斬れるとき。'})}
}
amCards();
/* 資料集に入れる */
MOVES_OF.armor=['am_idle','am_bash','am_block','am_reguard'];
FORMS.push({key:'armor',ttl:'鉄の守り手',en:'THE HOLLOW WARDEN · モブ',stage:[],sox:62,vt:'AMV',old:'armor',vnote:'覚悟の段は、くらやみに拾われたものが、さらにのまれていく段階。赤い段で鉄がさび、腰の革ひもが切れて垂れる。黒い段で板金と板金のあいだが開き、すき間の暗がりから、くらやみが垂れる（もう、くらやみだけで板金をつないでいる）。紫の段で、空っぽだった兜の顔の穴の奥に、目が一つ開く。',
 variants:[['n','鉄の色'],['r','さびた鉄。革ひもが切れる'],['k','黒い鉄。すき間が開き、くらやみが垂れる'],['v','紫の鉄。顔の穴に目が一つ']],
 lore:'だれかの前に立って守った者の鎧。その者は倒れ、体はもうない。くらやみは鎧だけを拾い、つなぎ直して返した。つなぎ直されたとき残ったのは、その者が最後にしたこと＝盾を掲げることだけ。だから盾で守り、盾ごと打つ。銀は、のまれないもの。盾の銀の突起だけは拾えず、穴になった。体を支えるものがないので、盾にもたれてやっと立つ。中身がないので、打った力を弾き返されると、受けとめる体がなく、盾が崩れる。',
 parts:[['兜の顔の穴','面頬は蝶番一つでぶら下がり、顔の穴は丸ごと空っぽの暗がり。紫の段で目が一つ開く（のまれたものほど目が増える）'],['盾のまん中の穴','銀の突起が抜けた跡。座の輪だけが残る（銀は、のまれないもの）'],['胸','胸板がなく、背中の板と三本の帯のあいだが空っぽ'],['鉄の板のすき間','首・腰・ひじ・ひざ。奥に体がない。黒い段から開いて、くらやみがつなぐ'],['鉄の大盾','攻撃するもの。合図は前の上の角（欠けていない）。面の傷は、受けとめた剣の跡で、前の上に集まり、一本はふちを欠く。前にしか向かないので、上から来るまほうは防げない'],['剣を持たない手','奥の手はだらりと下げたまま。攻めるのも盾']],
 pal:[['#5e6878','鉄（体）','光らない。合図の白より暗い。銀は使わない'],['#626a78','大盾','傷は一段明るい鉄の色'],['#050306','すき間の暗がり','体のない所。いちばん暗い'],['#7a3a50','紫の段の目','光らない。ほかの敵の三つ目と同じ色']]});
