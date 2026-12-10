/* ===== 資料集の骨組みで描く。影の組（T094）・居合の組（T097）・からくりの組（T100）・小鬼の組（T103）はいつも、門番と黒い門番（T084）と竜（T041）はまだ URL に ?new をつけたときだけ =====
   見本は design/v2（engine.js の Buf、rig.js の knight、specs.js の SPEC.gate、moves.js の g_two・g_kneel、parried.js の g_pry・g_brk・g_rec、hurt.js の g_hurt）。
   門番に要る部品だけを移し、名前はすべて RIG の中に閉じこめる（ゲームの OUT・knight・ring などとぶつけない）。
   手触りは変えない：体の動きは、ゲームの合図と当たりの時刻（G.strikes の cue・impact）から決め、踏みこみの距離はゲームの lungeDist のまま。 */
/* 骨組みは、この共有の部分（head・tail）と、敵ごとのファイル（js/24r-rig-<敵>.js）に分けてある（T129）。
   どれも RIG.def(名前, function(){…}) で中身を登録するだけで、ORDER の最後の一つがそろったら、中身をこの順につないで一つの関数として読み直す（build）。
   中身は前の一つのファイルと同じ一つの入れ物の中にあるので、名前はファイルをまたいで使える（ゲームの名前とはぶつからない）。
   敵のファイルを足すときは、ORDER に名前を足し、index.html の読みこみに足す。エラーの行は 24r-rig-all.js の行で出る（「==== 名前 ====」の印から数える）。 */
const RIG=(()=>{const parts={},ORDER=['head','gate','shade','iai','doll','imp','red','dragon','boar','tail'],me={};
 const body=f=>{const s=f.toString();return s.slice(s.indexOf('{')+1,s.lastIndexOf('}'))};
 function build(){const src=ORDER.map(n=>'/* ==== '+n+' ==== */'+body(parts[n])).join('\n');Object.assign(me,(0,eval)('(()=>{'+src+'})()\n//# sourceURL=24r-rig-all.js'))}
 me.def=(name,f)=>{parts[name]=f;if(ORDER.every(n=>parts[n]))build()};
 return me})();
/* ---- 共有の部分：画素の入れ物・騎士の骨組み・姿勢の補間・撃破の芯など、どの敵も使うもの ---- */
RIG.def('head',function(){
 const OUT='#120910',W=72,H=64,OX=36,TAU=Math.PI*2;
 /* ---- 画素の入れ物：多角形は画素の中心で判定し、左上を明るく右下を暗く塗る ---- */
 class Buf{
  constructor(w,h){this.w=w;this.h=h;this.c=new Array(w*h).fill(0);this.t=new Uint8Array(w*h)}
  set(x,y,c,tag=1){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=this.w||y>=this.h||!c)return;const i=y*this.w+x;this.c[i]=c;this.t[i]=tag}
  tag(x,y){if(x<0||y<0||x>=this.w||y>=this.h)return 0;return this.t[y*this.w+x]}
  get(x,y){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=this.w||y>=this.h)return 0;return this.c[y*this.w+x]}
  mask(pts){const m=new Set();let y0=Infinity,y1=-Infinity;for(const p of pts){y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}
   for(let y=Math.floor(y0);y<=Math.ceil(y1);y++){const yy=y+.5,xs=[];for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];if((a[1]<=yy&&b[1]>yy)||(b[1]<=yy&&a[1]>yy))xs.push(a[0]+(yy-a[1])/(b[1]-a[1])*(b[0]-a[0]))}
    xs.sort((a,b)=>a-b);for(let k=0;k+1<xs.length;k+=2)for(let x=Math.ceil(xs[k]-.5);x<=Math.floor(xs[k+1]-.5);x++)m.add((y+1024)*4096+x+1024)}return m}
  shade(m,base,hi,lo,tag=1){for(const k of m){const x=(k%4096)-1024,y=Math.floor(k/4096)-1024;const L=!m.has(k-1),T=!m.has(k-4096),R=!m.has(k+1),D=!m.has(k+4096);
   this.set(x,y,(R||D)&&lo?lo:(L||T)&&hi?hi:base,tag)}}
  poly(pts,base,hi,lo,tag){this.shade(this.mask(pts),base,hi,lo,tag)}
  disc(cx,cy,r,base,hi,lo,tag){const m=new Set();for(let y=Math.floor(cy-r);y<=Math.ceil(cy+r);y++)for(let x=Math.floor(cx-r);x<=Math.ceil(cx+r);x++){const dx=x+.5-cx,dy=y+.5-cy;if(dx*dx+dy*dy<=r*r)m.add((y+1024)*4096+x+1024)}this.shade(m,base,hi,lo,tag)}
  line(x0,y0,x1,y1,c,tag=1){x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;for(let n=0;n<400;n++){this.set(x0,y0,c,tag);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}}
  thick(a,b,r,base,hi,lo,tag){const n=Math.max(2,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])));const m=new Set();for(let i=0;i<=n;i++){const t=i/n,cx=a[0]+(b[0]-a[0])*t,cy=a[1]+(b[1]-a[1])*t;for(let y=Math.floor(cy-r);y<=Math.ceil(cy+r);y++)for(let x=Math.floor(cx-r);x<=Math.ceil(cx+r);x++){const dx=x+.5-cx,dy=y+.5-cy;if(dx*dx+dy*dy<=r*r)m.add((y+1024)*4096+x+1024)}}this.shade(m,base,hi,lo,tag)}
  tube(p0,p1,p2,r0,r1,base,hi,lo,tag=1){const m=new Set();const N=60;for(let i=0;i<=N;i++){const t=i/N,u=1-t,cx=u*u*p0[0]+2*u*t*p1[0]+t*t*p2[0],cy=u*u*p0[1]+2*u*t*p1[1]+t*t*p2[1],r=r0+(r1-r0)*t;for(let y=Math.floor(cy-r);y<=Math.ceil(cy+r);y++)for(let x=Math.floor(cx-r);x<=Math.ceil(cx+r);x++){const dx=x+.5-cx,dy=y+.5-cy;if(dx*dx+dy*dy<=r*r)m.add((y+1024)*4096+x+1024)}}this.shade(m,base,hi,lo,tag)}
  /* 輪郭線：体（tag 1）のまわりの空いた画素を黒で縁どる */
  outline(){const a=[];for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++){if(this.t[y*this.w+x])continue;if(this.tag(x-1,y)===1||this.tag(x+1,y)===1||this.tag(x,y-1)===1||this.tag(x,y+1)===1)a.push(x,y)}for(let i=0;i<a.length;i+=2)this.set(a[i],a[i+1],OUT,3)}
 }
 const rot=(p,a)=>[p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a)],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],dir=(a,L)=>[Math.cos(a)*L,Math.sin(a)*L],lerp=(a,b,t)=>a+(b-a)*t;
 function ik(Hp,F,a,b,bend){const dx=F[0]-Hp[0],dy=F[1]-Hp[1];let d=Math.hypot(dx,dy);d=Math.min(d,a+b-.01);const A=Math.atan2(dy,dx),c=Math.acos(Math.max(-1,Math.min(1,(a*a+d*d-b*b)/(2*a*d))));return add(Hp,dir(A+bend*c,a))}

 /* ---- 騎士の骨組み（rig.js）：角度は画面の向き。0＝右、π/2＝下、π＝左（主人公の方） ---- */
 const PDEF={x:0,lean:0,cr:0,ff:-6,fb:5,kn:0,ua:1.95,fa:2.75,sw:3.4,ua2:1.75,fa2:1.9,sw2:null,hd:0,lift:0};
 const PRO={hk:1.45,lk:.74,tk:.86};
 function joints(ox,oy,S,posture){const k=S.k,lk=S.lk||PRO.lk,tk=S.tk||PRO.tk,hk=S.hk||PRO.hk;
  const cr=posture.cr+posture.kn*9*k*lk,hip=[ox+posture.x*k,oy-20*k*lk+cr-posture.lift*k];
  const sc=add(hip,rot([0,-14*k*tk],-posture.lean)),neck=add(sc,rot([0,-2*k],-posture.lean)),head=add(neck,rot([0,-5*k*hk],-posture.lean-posture.hd));
  const shF=add(sc,rot([-3.5*k,-.5*k],-posture.lean)),shB=add(sc,rot([4*k,-.5*k],-posture.lean));
  const elF=add(shF,dir(posture.ua,7*k)),hdF=add(elF,dir(posture.fa,6.5*k)),elB=add(shB,dir(posture.ua2,7*k)),hdB=add(elB,dir(posture.fa2,6.5*k));
  let footF=[hip[0]+posture.ff*k,oy-posture.lift*k],footB=[hip[0]+posture.fb*k,oy-posture.lift*k],kneeF,kneeB;
  const hpF=add(hip,[-2*k,0]),hpB=add(hip,[2*k,0]);
  if(posture.kn>0){const kb0=ik(hpB,footB,10*k*lk,10*k*lk,1);kneeB=[lerp(kb0[0],hip[0]+3*k,posture.kn),lerp(kb0[1],oy-1.5*k,posture.kn)];footB=[lerp(footB[0],kneeB[0]+9*k,posture.kn),oy];kneeF=ik(hpF,footF,10*k*lk,10*k*lk,1)}
  else{kneeF=ik(hpF,footF,10*k*lk,10*k*lk,1);kneeB=ik(hpB,footB,10*k*lk,10*k*lk,1)}
  return{k,hip,sc,neck,head,shF,shB,elF,hdF,elB,hdB,footF,footB,kneeF,kneeB,hpF,hpB,lean:posture.lean}}
 function drawLeg(B,S,Hp,K,F,front){const k=S.k,p=S.pal,d=front?0:1;
  const U=p.under,UH=p.underHi,UL=p.underLo;B.thick(Hp,K,2.2*k,d?UL:U,d?U:UH,UL);B.thick(K,F,1.8*k,d?UL:U,d?U:UH,UL);
  const sh=[lerp(K[0],F[0],.15),lerp(K[1],F[1],.15)],sf=[lerp(K[0],F[0],.8),lerp(K[1],F[1],.8)];B.thick(sh,sf,2*k,d?p.armLo:p.arm,d?p.arm:p.armHi,p.armLo);
  B.disc(K[0],K[1],1.9*k,d?p.arm:p.armHi,p.armHi,p.armLo);
  B.poly([[F[0]-5*k,F[1]],[F[0]+2.5*k,F[1]],[F[0]+2.5*k,F[1]-3.5*k],[F[0]-1.5*k,F[1]-4*k]],p.foot,p.footHi,p.trimLo)}
 function drawTorso(B,S,J){const k=S.k,p=S.pal,L=-J.lean,h=J.hip,R=v=>add(h,rot([v[0],v[1]*(v[1]<0?(S.tk||PRO.tk):1)],L));
  B.poly([R([-5*k,-2*k]),R([5*k,-2*k]),R([6*k,4*k]),R([1*k,5*k]),R([-1*k,5*k]),R([-6*k,4*k])],p.armLo,p.arm,p.armLo);
  B.poly([R([-4*k,0]),R([4*k,0]),R([4.5*k,-6*k]),R([-4.5*k,-6*k])],p.under,p.underHi,p.underLo);
  B.poly([R([-3*k,-5*k]),R([3*k,-5*k]),R([7*k,-11*k]),R([6*k,-15*k]),R([-6*k,-15*k]),R([-7*k,-11*k])],p.arm,p.armHi,p.armLo);
  B.poly([R([-2.5*k,-6*k]),R([2.5*k,-6*k]),R([5.5*k,-12*k]),R([-5.5*k,-12*k])],p.chest,p.armHi,p.armLo);
  B.poly([R([-4.5*k,-1*k]),R([4.5*k,-1*k]),R([4.5*k,-2.6*k]),R([-4.5*k,-2.6*k])],p.trim,p.trimHi,p.trimLo)}
 /* 前垂れ：紺に金のふち、「閉じた門」の紋章。門番が誰の家来かを示す */
 function drawTabard(B,S,J,posture,T){const k=S.k,L=-J.lean,h=J.hip,R=v=>add(h,rot([v[0],v[1]*(v[1]<0?(S.tk||PRO.tk):1)],L)),t=S.tabard,tw=t.w;
  B.poly([R([-tw*k,-12*k]),R([tw*k,-12*k]),R([(tw-.5)*k,t.len*k]),R([0,(t.len+1.5)*k]),R([-(tw-.5)*k,t.len*k])],t.col,t.hi,t.lo);
  for(let y=-12;y<=t.len;y+=.5){B.set(...R([-(tw-.2-(y+12)/(t.len+12)*.5)*k,y*k]),t.edge,2);B.set(...R([(tw-.2-(y+12)/(t.len+12)*.5)*k,y*k]),t.edge,2)}
  for(let x=-(tw-.5);x<=tw-.5;x+=.5)B.set(...R([x*k,(t.len+1.5-Math.abs(x)/(tw-.5)*1.5)*k]),t.edge,2);
  const M=v=>R([v[0],v[1]-7*k]),q=k*1.2;if(t.mark){B.poly([M([-2*q,1*q]),M([2*q,1*q]),M([2*q,6*q]),M([-2*q,6*q])],t.mark,null,null);B.line(...M([0,1.5*q]),...M([0,6*q]),'#140a10')}/* 紋章なし（暗い門のぬし）：染みだけ */
  if(t.stain)for(let i=0;i<9;i++)B.set(...M([(-3+((i*5)%7))*q,(2+((i*3)%10))*q]),t.stain,2);
  if(S.chest)S.chest(B,R,k,T||0,posture)}/* 胸の封印（門のぬし）：前垂れの上に描く（rig.js の drawTabardFront） */
 /* 筒形の兜：ぬしの兜をまねた形（主従の印）。目の切れ込みと、上から下まで貫く縦の線 */
 function drawHead(B,S,J,posture,T){const k=S.k*(S.hk||PRO.hk),p=S.pal,a=-J.lean-posture.hd,R=v=>add(J.head,rot(v,a)),hm=S.helm;
  /* 笠（居合）：兜はなく、笠と暗い顔だけ（iai.js の smHead） */
  if(hm.type==='kasa'){smHead(B,R,k,T,posture);return}
  /* 鍋形の兜（影の剣士。主人公の丸い兜と見分ける） */
  if(hm.type==='kettle'){B.poly([R([-4*k,-1*k]),R([4*k,-1*k]),R([4*k,4*k]),R([-4*k,4*k])],p.armLo,p.arm,p.armLo);B.poly([R([-7*k,-1*k]),R([7*k,-1*k]),R([6*k,-3*k]),R([-6*k,-3*k])],p.trim,p.trimHi,p.trimLo);B.disc(...R([0,-4*k]),4.3*k,p.arm,p.armHi,p.armLo);
   B.set(...R([-2.5*k,1.5*k]),p.eye,1);B.set(...R([-1.5*k,1.5*k]),p.eye,1);B.line(...R([-4*k,0]),...R([-4*k,3*k]),p.armLo);return}
  /* 角（門のぬし、rig.js の bhorn）：門のアーチの形。金の輪と、角の先に下がる小さな灯 */
  if(hm.type==='bhorn')for(const sd of hm.sides||[-1,1]){const pts=[];for(let i=0;i<=10;i++){const a=i/10*Math.PI*.95;pts.push(R([sd*(3+Math.sin(a)*4.5)*k,(-5-(1-Math.cos(a))*4.2)*k]))}
   for(let i=0;i<10;i++)B.thick(pts[i],pts[i+1],(1.5-i*.08)*k,hm.horn,hm.hornHi,hm.hornLo);if(hm.rings)for(const i of[2,5]){B.set(...pts[i],hm.rings,2);B.set(pts[i][0]+1,pts[i][1],hm.rings,2)}
   const lp=R([sd*7.3*k,-8.5*k]);B.line(lp[0],lp[1],lp[0],lp[1]+2*k,'#5e566e');B.disc(lp[0],lp[1]+3*k,1.1*k,'#8a6a2a','#b8902a','#4a3414')}
  /* 白い羽根飾り（赤い騎士。rig.js の bucket の plume）：兜のうしろへ流れる */if(hm.plume){const w=Math.sin(T*.08)*1.2;for(let i=0;i<6;i++){const u=i/5;B.disc(...R([(.5+u*8)*k,(-5.4-1.2+u*u*5+w*u)*k]),(1.5-u*.6)*k,hm.plume,hm.plumeHi,hm.plumeLo)}}
  B.poly([R([-4.3*k,4.2*k]),R([4.3*k,4.2*k]),R([4.3*k,-4.2*k]),R([3.6*k,-4.8*k]),R([-3.6*k,-4.8*k]),R([-4.3*k,-4.2*k])],p.arm,p.armHi,p.armLo);
  for(let x=-4;x<=4;x+=.5)B.set(...R([x*k,-3.4*k]),hm.band[0],2);for(let x=-3.5;x<=3.5;x+=1.4)B.set(...R([x*k,-3.4*k]),hm.band[1],2);
  for(let x=-4.2;x<=1.2;x+=.5)B.set(...R([x*k,-.4*k]),hm.glow||OUT,2);/* 目の切れ込み（ぬしは赤く光る） */for(let y=-2;y<=2.6;y+=.5)B.set(...R([-1.6*k,y*k]),OUT,2);
  /* 息穴（赤い騎士は出さない：点が目に見えて、情けない顔に見えたため。red.md の「見直し」） */if(!hm.noHoles)for(let i=0;i<3;i++)for(let j=0;j<2;j++)B.set(...R([(1.2+j*1.2)*k,(1.6+i*.9)*k]),OUT,2);
  for(const d of hm.dents)for(let i=0;i<3;i++)B.set(...R([(d[0]+i*.4)*k,(d[1]+(i===1?.4:0))*k]),p.armLo,2);
  if(hm.cracks)for(const c of hm.cracks)B.set(...R([c[0]*k,c[1]*k]),hm.crackCol||'#4e2c70',2);
  /* 黒い門番の兜の目（specs.js の SPEC.dgate）：開いている数＝のまれ具合（兜の目→触手では、来る回数） */
  if(hm.eyes){const op=posture.eyes!=null?posture.eyes:3;for(let i=0;i<3;i++)B.set(...R([(-2.4+i*2)*k,-2*k]),i<op?INK.eye:'#140a10',2)}
  if(hm.extra)hm.extra(B,R,k,T,posture)}/* 兜に足すもの（暗い門のぬしの割れ目とひとつ目） */
 function drawArm(B,S,sh,el,hd,front){const k=S.k,p=S.pal;B.thick(sh,el,1.7*k,front?p.under:p.underLo,front?p.underHi:p.under,p.underLo);B.thick([lerp(el[0],hd[0],.1),lerp(el[1],hd[1],.1)],[lerp(el[0],hd[0],.75),lerp(el[1],hd[1],.75)],1.9*k,front?p.arm:p.armLo,front?p.armHi:p.arm,p.armLo);B.disc(hd[0],hd[1],1.9*k,p.glove,p.arm,OUT);B.poly([[sh[0]-4*k,sh[1]+2*k],[sh[0]-3.5*k,sh[1]-2.5*k],[sh[0],sh[1]-3.5*k],[sh[0]+3.5*k,sh[1]-2.5*k],[sh[0]+4*k,sh[1]+2*k],[sh[0],sh[1]+3*k]],front?p.arm:p.armLo,front?p.armHi:p.arm,p.armLo)}
 /* マント（rig.js の drawCape）：背中から腰の後ろへ。tatter で裾を裂く */
 function drawCape(B,S,J,T){const c=S.cape;if(!c)return;const k=S.k,w=Math.sin(T*.07+(c.ph||0))*1.6,L=c.len*k*(S.lk||PRO.lk),h=J.hip;
  const cw=c.wide||1,a=add(J.shB,[3.5*k*cw,1*k]),b=[h[0]+(11*cw+w)*k,h[1]+L*.5],d=[h[0]+(9*cw+w*1.3)*k,h[1]+L],e=[h[0]+2*k,h[1]+L*.92];
  const pts=[J.neck,J.shB,a,b],n=c.tatter||0;if(n){for(let i=0;i<=n;i++){const t=i/n,x=lerp(b[0]+2*k,e[0],t),y=lerp(d[1],e[1],t)+((i%2)?-3*k:0);pts.push([x,y])}}else pts.push(d,e);pts.push(add(h,[2*k,-2*k]));
  B.poly(pts,c.col,c.hi,c.lo);if(c.extra)c.extra(B,J,T,{b,d,e,w})}
 /* 刃は必ず黒で縁どる：パリィのゲームでは刃の位置がいちばん大事な情報 */
 function drawBlade(B,S,hd,ang,Wp){const k=S.k,len=Wp.len*k,wd=Wp.w*k,u=dir(ang,1),n=[-u[1],u[0]],Q=(a,b)=>[hd[0]+u[0]*a+n[0]*b,hd[1]+u[1]*a+n[1]*b];
  B.thick(Q(-3*k,0),Q(-1*k,0),1.1*k,Wp.grip,Wp.grip,OUT);B.disc(...Q(-3.6*k,0),1.3*k,Wp.pom||Wp.guard,Wp.guard,OUT);/* 柄頭の鍵の輪（赤い騎士の剣。予告で光る） */if(Wp.ring){B.disc(...Q(-5.6*k,0),1.9*k,Wp.ring,Wp.ringHi||Wp.ring,OUT);B.disc(...Q(-5.6*k,0),.8*k,OUT,null,null)}
  /* 鍵の大剣（門のぬし。specs.js の W_KEY）：門を閉じる鍵そのもの。歯の形が刃先に残る */
  if(Wp.key){B.poly([Q(1*k,-wd*1.4),Q(len*.86,-wd*1.1),Q(len,0),Q(len*.86,wd*1.1),Q(1*k,wd*1.4)],Wp.col,Wp.hi,Wp.lo);
   for(let i=0;i<3;i++){const a=len*(.55+i*.1);B.poly([Q(a,wd*1.1),Q(a+2*k,wd*1.1),Q(a+2*k,wd*2.6),Q(a,wd*2.6)],Wp.col,Wp.hi,Wp.lo)}
   B.disc(...Q(-5.5*k,0),2.6*k,Wp.guard,Wp.guardHi,OUT);B.disc(...Q(-5.5*k,0),1.2*k,OUT,null,null);
   B.thick(Q(.5*k,-Wp.gw*k),Q(.5*k,Wp.gw*k),.9*k,Wp.guard,Wp.guardHi,OUT);return Q(len,0)}
  B.poly([Q(0,-wd-1),Q(len*.9,-wd*.8-1),Q(len+1.5,0),Q(len*.9,wd*.8+1),Q(0,wd+1)],OUT,null,null,1);B.poly([Q(1*k,-wd),Q(len*.9,-wd*.8),Q(len,0),Q(len*.9,wd*.8),Q(1*k,wd)],Wp.col,Wp.hi,Wp.lo);
  B.thick(Q(.5*k,-Wp.gw*k),Q(.5*k,Wp.gw*k),.9*k,Wp.guard,Wp.guardHi,OUT);return Q(len,0)}
 /* かせ：手首の鉄の輪と、短く垂れる鎖（門に仕える誓い） */
 function cuff(B,h,k,C){C=C||['#5a5e6c','#9aa0b4'];B.disc(h[0]+.5*k,h[1]-1.2*k,1.6*k,C[0],C[1],'#1a1820',1)}
 function dangle(B,h,k,T,ph,C){C=C||['#5a5e6c','#9aa0b4',3];for(let i=1;i<=C[2];i++){const x=h[0]+1*k+Math.sin(T*.08+i*.7+ph)*.6*i*.4,y=h[1]-.5*k+i*1.7*k;B.set(x,y,i%2?C[0]:C[1],1);if(i%2)B.set(x+1,y,C[0],1)}}
 const W_SHORT={len:17,w:1.3,col:'#c8ccd8',hi:'#ffffff',lo:'#6a7088',guard:'#8a6a3a',guardHi:'#c8a050',grip:'#4a3420',gw:2.5};
 const GATE={k:1,hk:1.3,lk:.8,cuff:true,
  pal:{arm:'#6a7488',armHi:'#9aa4b8',armLo:'#3a4054',trim:'#8a6a3a',trimHi:'#c8a050',trimLo:'#4a3420',chest:'#707a90',glove:'#3a2a24',under:'#2e3040',underHi:'#464a5c',underLo:'#181a24',foot:'#3a4054',footHi:'#6a7488'},
  helm:{band:['#8a6a3a','#c8a050'],dents:[[-3,-2],[2,1]]},
  tabard:{len:12,w:4.3,col:'#2e4288',hi:'#4a62b8',lo:'#1a2658',edge:'#c8a050',mark:'#e0b860'}};
 /* ---- 黒い門番（design/v2/specs.js の SPEC.dgate。T084）：門番と同じ骨組みと構えで、色と部品だけを差しかえる（ほかの番人にも同じ形で広げる）。
    兜の目が三つ、背中から這い上がるくらやみの筋、暗い紺の前垂れの染み、裾の裂けたマントと、すそから垂れる短い触手、くさった刃（紫）、刃先のしずく、
    手首の黒いかせと長い鎖（床を引きずる）、体のまわりのくらやみのオーラ（rig.js の aura）。紫は刃とオーラと目だけ */
 const INK={col:'#22142e',hi:'#4e2c70',lo:'#0c0614',eye:'#c070ff',eye2:'#ff3050'};
 function tentacle(B,p0,p1,p2,r0,r1,eye){B.tube(p0,p1,p2,r0,r1,INK.col,INK.hi,INK.lo,1);if(eye){const t=.35,u=1-t;B.set(u*u*p0[0]+2*u*t*p1[0]+t*t*p2[0],u*u*p0[1]+2*u*t*p1[1]+t*t*p2[1],eye===true?INK.eye:eye,2)}}
 /* くらやみのオーラ（rig.js の aura）：体のまわりに紫のにじみ、背中側（右と上）のふちに紫の光。暗い背景に溶けないように */
 function aura(B,A,T){const w=B.w,h=B.h,d=new Int8Array(w*h).fill(-1),q=[];for(let i=0;i<w*h;i++){const t=B.t[i];if(t===1||t===2||t===3){d[i]=0;q.push(i)}}
  for(let n=0;n<q.length;n++){const i=q[n];if(d[i]>=A.r)continue;const x=i%w,y=i/w|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=w||ny>=h)continue;const j=ny*w+nx;if(d[j]<0){d[j]=d[i]+1;q.push(j)}}}
  for(let i=0;i<w*h;i++){if(d[i]<=0)continue;const x=i%w,y=i/w|0,t=B.t[i];if(t===1||t===2||t===4)continue;const n=d[i],fl=((x*7+y*13+(T>>2))%11);if(t===7)continue;
   if(n===1&&(x+y)%2===0)B.set(x,y,A.c1,9);else if(n===2&&(x+y)%3===0&&fl>2)B.set(x,y,A.c2,9);else if(n>=3&&fl===0&&y<h-8)B.set(x,y-((T>>3)%2),A.c2,9)}
  for(let i=0;i<w*h;i++){if(B.t[i]!==3)continue;const x=i%w,y=i/w|0;const r=B.tag(x+1,y),u=B.tag(x,y-1);if((r!==1&&r!==2&&r!==3)&&(u!==1&&u!==2&&u!==3)&&B.tag(x-1,y)===1)B.set(x,y,A.rim,3);else if(r!==1&&r!==3&&B.tag(x-1,y)===1&&(x+y)%2)B.set(x,y,A.rim,3)}}
 function smoke(B,x,y,T,n,col){for(let i=0;i<n;i++){const ph=(T*.6+i*17)%24,xx=x+Math.sin((T+i*40)*.08)*3+(i%3-1)*2,yy=y-ph;if(ph<20)B.set(xx,yy,ph<10?col:'#3a2450',5)}}
 const PAL_GUARD={arm:'#6a7488',armHi:'#9aa4b8',armLo:'#3a4054',trim:'#8a6a3a',trimHi:'#c8a050',trimLo:'#4a3420',chest:'#707a90',glove:'#3a2a24',eye:'#ffe08a',under:'#2e3040',underHi:'#464a5c',underLo:'#181a24',foot:'#3a4054',footHi:'#6a7488'};
 const EZ={lin:u=>u,io:u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,out:u=>1-Math.pow(1-u,3),in:u=>u*u*u,snap:u=>u<1?0:1};
 /* ---- 影の出現・ひまなとき・撃破（design/v2/shade.js の sh_enter・shM_enter・sh_bored・shM_bored・sh_down・shM_down。T009） ----
    キーは基本の姿勢との差。補間は資料集と同じ（行き先のキーの ease、角度もそのまま）。x（横へすべる）は、骨組みの中ではなく画面で動かす（キャンバスからはみ出すので） */
 const KS=a=>a.map(([t,p,e])=>({t,p,e}));
 function keyAt(ks,T){let a=ks[0],b=null;for(const k of ks){if(k.t<=T)a=k;if(k.t>=T){b=k;break}}const A=Object.assign({},SHBASE,a.p);if(!b||b===a)return A;
  const Bp=Object.assign({},SHBASE,b.p),u=EZ[b.e||'io'](cl01((T-a.t)/(b.t-a.t))),o={};for(const k in Bp)o[k]=typeof A[k]==='number'&&typeof Bp[k]==='number'?A[k]+(Bp[k]-A[k])*u:(u<.5?A[k]:Bp[k]);return o}
 const downLen=e=>e.mid?P.koLenMid:P.koLenMob;
 /* 撃破の芯（全員共通、mobs.js の flashCore・ko2.js の koBurst）：閃光（白に黒のふち→黒紫の暗い衝撃の輪）、影のしぶきのかけら、残煙。画面に直接描く */
 const FLSPK=[[-.35,1.0],[.45,.62],[1.25,.85],[1.95,.5],[2.55,1.1],[3.35,.7],[4.3,.9],[5.1,.55]];
 const hs=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
 function vn2(x){const i=Math.floor(x),f=x-i,h=n=>{const s=Math.sin(n*127.1)*43758.5;return s-Math.floor(s)};return h(i)+(h(i+1)-h(i))*f*f*(3-2*f)}
 const KOSH={frag:['#0e0a14','#1c1626','#3a3048','#120e18'],smoke:['#1c1626','#2e2638']};/* 影のしぶき */
 function flashCore(c,d,k){if(d<-1||d>=7)return;const put=(x,y,col)=>{if(col)px(Math.round(c[0]+x),Math.round(c[1]+y),col)},Wc='#ffffff',D='#000000';
  if(d===-1){for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++){const q=Math.hypot(x,y*1.2);if(q<=4*k)put(x,y,Wc);else if(q<=6*k&&(x+y)&1)put(x,y,D)}return}
  if(d<=1){const R=(d?13:10)*k;for(let y=-R;y<=R;y++)for(let x=-R;x<=R;x++){const q=Math.hypot(x,y*1.25);if(q<=R-1.5)put(x,y,Wc);else if(q<=R+.5)put(x,y,(x+y)&1?D:Wc)}
   for(const[a,l]of FLSPK){const L=(18+l*20)*k*(d?1.25:1),w0=(d?2:3)*k;for(let r=R-2;r<L;r+=.5){const w=Math.max(.5,w0*(1-(r-R)/(L-R)));const x=Math.cos(a)*r,y=Math.sin(a)*r*.8,nx=-Math.sin(a),ny=Math.cos(a);for(let o=-w-1;o<=w+1;o+=.5){const col=Math.abs(o)>w?D:Wc;if(col===D&&r>L-3)continue;put(Math.round(x+nx*o),Math.round(y+ny*o*.8),col)}}}
   for(let x=-46*k;x<=34*k;x++){if(Math.abs(x)<R)continue;put(x,0,Math.abs(x)>(x<0?40:28)*k?((x&1)?Wc:null):Wc);if(Math.abs(x)<(x<0?30:20)*k)put(x,1,D)}return}
  const u=d-2,R=(15+u*4)*k;
  for(const[a,l]of FLSPK){const L=(18+l*20)*k*1.3;for(let r=R*.6;r<L*(1+u*.15);r+=3+u){if(hs(Math.round(r),Math.round(a*10)+d)<.35+u*.12)continue;put(Math.round(Math.cos(a)*r),Math.round(Math.sin(a)*r*.8),u<2?'#d8d0e0':'#43365a')}}
  for(let t=0;t<Math.PI*2;t+=.6/R){if(vn2(t*3+d*.7)>.62)continue;for(let w=0;w<(u<2?3:2);w++){const r=R-w;put(Math.round(Math.cos(t)*r),Math.round(Math.sin(t)*r*.75),w===0?((Math.round(t*20))&1?D:'#3e2e54'):u<1?'#d8d0e0':'#2c2238')}}}
 function koBurst(c,d,n,k,mid,m){const FL=FLOOR;flashCore(c,d,k);
  for(let i=0;i<n;i++){const a=-Math.PI*(.08+.84*hs(i,1)),v=(1.4+hs(i,2)*2.6)*k,s=hs(i,3)>.45?3:2,tl=d-1;if(tl<0)continue;let x=c[0]+Math.cos(a)*v*tl,y=c[1]+Math.sin(a)*v*tl+.11*tl*tl;const land=y>=FL;if(land){y=FL;x=c[0]+Math.cos(a)*v*Math.min(tl,(Math.sqrt(Math.max(0,(Math.sin(a)*v)**2+.44*(FL-c[1])))-Math.sin(a)*v)/.22)}
   const life=34+hs(i,4)*14;if(d<1||tl>life)continue;
   if(m.gear&&i%3===0&&!land){for(const[dx,dy]of[[0,-1],[1,0],[0,1],[-1,0],[-1,-1],[1,1]])px(Math.round(x)+dx+1,Math.round(y)+dy-1,dx===0&&dy===0?'#2a1e10':m.frag[2]);continue}
   const fade=land?Math.max(0,1-(tl-life*.55)/(life*.45)):1;if(fade<=0||(land&&hs(i,tl)>fade))continue;
   for(let yy=0;yy<s;yy++)for(let xx=0;xx<s+(land?1:0);xx++)px(Math.round(x+xx),Math.round(y-yy),(yy===s-1||xx===0)&&!land?m.frag[2]:land?m.frag[3]:(i+xx)%2?m.frag[0]:m.frag[1])}
  if(d>=4&&d<44)for(let i=0;i<(mid?7:5);i++){const u=(d-4)/40,x=c[0]+(hs(i,5)-.5)*16*k+Math.sin(d*.15+i)*2,y=c[1]-u*18*k-hs(i,6)*4,r=(1.5+u*3)*k;for(let yy=-r;yy<=r;yy++)for(let xx=-r;xx<=r;xx++){if(xx*xx+yy*yy>r*r)continue;if(hs(Math.round(x+xx),Math.round(y+yy)+d)<.5-u*.45)px(Math.round(x+xx),Math.round(y+yy),(xx+yy)&1?m.smoke[0]:m.smoke[1])}}}
 /* 描く順：後ろの腕→後ろの剣→後ろの脚→胴→前の脚→前垂れ→兜→前の剣→前の腕→かせ */
 function knight(B,ox,oy,S,posture,T){const J=joints(ox,oy,S,posture);
  if(S.behind)S.behind(B,J,T,posture);/* 門のぬし（T085）：背中から門へのびる鎖 */
  drawCape(B,S,J,T);
  if(S.tentB)tentacle(B,J.shB,add(J.elB,[2*S.k,-2*S.k]),J.hdB,2*S.k,.7*S.k,true);else drawArm(B,S,J.shB,J.elB,J.hdB,false);/* tentB：後ろの腕が触手（暗い門のぬし） */
  drawLeg(B,S,J.hpB,J.kneeB,J.footB,false);
  if(S.sheath)S.sheath(B,J,T,posture);if(S.robe)drawRobe(B,S,J);
  drawTorso(B,S,J);drawLeg(B,S,J.hpF,J.kneeF,J.footF,true);if(S.tabard)drawTabard(B,S,J,posture,T);else if(S.chest)S.chest(B,v=>add(J.hip,rot([v[0],v[1]*(v[1]<0?(S.tk||PRO.tk):1)],-J.lean)),S.k,T||0,posture);/* 前垂れのない鎧（赤い門のぬし 第二形態）も胸は描く */
  drawHead(B,S,J,posture,T);
  if(posture.sw2!=null&&!S.one)J.tip2=drawBlade(B,S,J.hdB,posture.sw2,S.w2||W_SHORT);/* one：剣は一本（門のぬしの鍵） */
  if(S.mid)S.mid(B,J,T,posture);
  if(posture.sw!=null)J.tip=drawBlade(B,S,J.hdF,posture.sw,S.w||W_SHORT);
  drawArm(B,S,J.shF,J.elF,J.hdF,true);
  if(S.front)S.front(B,J,T,posture);
  if(S.cuff){cuff(B,J.hdF,S.k,S.cuffC);dangle(B,J.hdF,S.k,T,0,S.dangleC);cuff(B,J.hdB,S.k,S.cuffC);dangle(B,J.hdB,S.k,T,1,S.dangleC)}
  return J}
 const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],mul=(a,s)=>[a[0]*s,a[1]*s],norm=a=>{const l=Math.hypot(a[0],a[1])||1;return[a[0]/l,a[1]/l]};
 const lerpP=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)];
 const mixC=(a,b,t)=>{const A=[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)),Bc=[1,3,5].map(i=>parseInt(b.slice(i,i+2),16));return'#'+A.map((v,i)=>Math.round(v+(Bc[i]-v)*t).toString(16).padStart(2,'0')).join('')};
 const ANG=['ua','fa','sw','ua2','fa2','sw2'];
 const ease={io:u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,out:u=>1-Math.pow(1-u,3),in:u=>u*u*u,s:u=>u*u*(3-2*u),back:u=>{const c=1.9,v=u-1;return 1+(c+1)*v*v*v+c*v*v}};
 const cl01=u=>u<0?0:u>1?1:u;
 /* 角度は近い回り道で補間する（半周をこえる差は、体の後ろを大回りしてしまう） */
 function nearTo(from,to){const o=Object.assign({},to);for(const k of ANG)if(o[k]!=null&&from[k]!=null){while(o[k]-from[k]>Math.PI)o[k]-=TAU;while(o[k]-from[k]<-Math.PI)o[k]+=TAU}return o}
 const WR=a=>{while(a>Math.PI)a-=TAU;while(a<-Math.PI)a+=TAU;return a};
 /* 後ろの腕は、ひじ（前腕−上腕）と手首（剣−前腕）の曲がりを補間する。角度をばらばらに補間すると、途中でひじや手首が逆に折れることがある */
 function mixP(A,Bp,u){if(u<=0)return Object.assign({},A);const T=nearTo(A,Bp),o=Object.assign({},A);for(const k in T){if(typeof T[k]!=='number')continue;const a=A[k]==null?(PDEF[k]||0):A[k];o[k]=a+(T[k]-a)*u}
  if([A.ua2,A.fa2,A.sw2,T.ua2,T.fa2,T.sw2].every(v=>typeof v==='number')){const e0=WR(A.fa2-A.ua2),e1=WR(T.fa2-T.ua2),w0=WR(A.sw2-A.fa2),w1=WR(T.sw2-T.fa2);o.fa2=o.ua2+e0+(e1-e0)*u;o.sw2=o.fa2+w0+(w1-w0)*u}
  return o}
 const isMain=s=>!s.fake&&!s.cx&&!s.ping;

 /* パリィされ（knightKit）：小＝連撃の途中、前の剣だけがはね上がる／大＝最後の一撃、二本の剣がこじ開けられて体ごとのけぞる */
 const STOP=12;
 function pryW(r,d){if(d<0)return 0;if(d<STOP)return Math.min(1,(d+1)/4);const e=d-STOP;if(r.kind==='s')return 1-ease.s(cl01(e/6));return e<10?1:1-ease.s(cl01((e-10)/18))}
 /* やられ（g_hurt）：体ごと押されるが、交差はほどかない。二太刀目で腰が落ちる */
 const kb=(a,dur)=>a<0?0:a<4?Math.sin(a/4*Math.PI/2):Math.exp(-(a-4)/dur);

 /* 敵ごとの姿勢の覚え。G.anim は戦いごとに0に戻るので、時計が戻ったら覚えを捨てる（T107。前の戦いの姿勢で固まらないように） */
 const R0=()=>({key:'',from:null,at:0,dur:1,ez:'io',prev:null,rx:[],seen:new WeakSet(),hurt:[],lastHurt:0,memo:-1,posture:null,J:null,img:{},last:-1});
 function st(e){const R=e._rig||(e._rig=R0()),t=G.anim;if(t<R.last)Object.assign(R,R0());R.last=t;return R}
});
/* ---- 入口：どの敵を骨組みで描くか、キャンバスにする、合図の場所など。ゲームのほかのファイルはここから RIG.on などで呼ぶ ---- */
RIG.def('tail',function(){
 const downOf=e=>!on(e)?null:isGK(e)?{len:DG_DOWN_LEN,flash:DG_FLASH,y:DG_FLASH_Y,mat:KODG}:e.kind==='shade'?{len:downLen(e),flash:SH_FLASH,y:SH_FLASH_Y,mat:KOSH}:e.kind==='samurai'?{len:downLen(e),flash:SM_FLASH,y:SM_FLASH_Y,mat:KOSM}:e.kind==='doll'?{len:downLen(e),flash:DL_FLASH,y:DL_FLASH_Y,mat:KODL}:e.kind==='imp'?{len:downLen(e),flash:IM_FLASH,y:IM_FLASH_Y,mat:KOIM}:isBR(e)?BOR.down(e):null;
 function koFx(e){const D=downOf(e);if(!G.ko||G.ko.down0==null||!D)return;const d=koDownD(),k=e.mid?1.25:1;koBurst([G.ko.ex,FLOOR-D.y*k],d-D.flash,e.mid?P.koFragMid:P.koFragMob,k,!!e.mid,D.mat)}
 /* 骨組みを画素にし、ゲームの色の決まり（nCol：白い光・覚悟の色・ブレイクの色あせ）を通して、キャンバスにする */
 function render(e,v){const R=st(e),DRx=isDR(e),SH=e.kind==='shade',SM=e.kind==='samurai',DL=e.kind==='doll',IM=e.kind==='imp',posture=SH?shState(e):SM?smState(e):DL?dlState(e):IM?imState(e):isBR(e)?null:isRD(e)?rdState(e):pose(e),t=G.anim,k=t+'|'+v+'|'+(e.tint||'');if(R.img.k===k)return R.img.c;
  /* 影は立ち絵・技（T093）・パリィされ・ブレイク・やられ（T008）。覚悟の段は影の色そのもので出すので、ゲームの段の色（nCol の tint）は重ねない */
  /* 竜（T041）：キャンバスは主人公の足元まで届く大きさ。覚悟の段は竜の色そのもの（DR）で出すので、ゲームの段の色は重ねない */
  const LD=isLD(e),RDx=isRD(e),BRx=isBR(e),B=DRx?new Buf(DRG.W,DRG.H):LD?new Buf(LDW,LDH):RDx?new Buf(RDW,RDH):BRx?new Buf(BRW,H):new Buf(W,H),J=DRx?DRG.draw(B,e,R,HX-2-(drX(e)-(DRG.W>>1))):BRx?BOR.draw(B,e):SH?shadeDraw(B,OX,H,e.key==='shadeM'?SHADE_M:SHADE,posture,t,e.tint):SM?smDraw(B,OX,H,e.key==='samuraiM'?SAMU_M:SAMU,posture,t,e.tint):DL?dlDraw(B,OX,H,e.key==='dollM'?DOLL_M:DOLL,posture,t,e.tint):IM?imDraw(B,OX,H,e.key==='impM'?IMP_M:IMP,posture,t,e.tint):LD?knight(B,LOX,LDH,isL2(e)?LORD2:LORD,posture,t):RDx?knight(B,ROX,RDH,rdSp(e),posture,t):knight(B,OX,H,isGK(e)&&!gkTurning(e,R)?DGATE:GATE,posture,t);R.J=J;
  if(isGK(e)&&!gkTurning(e,R)){gkTents(B,J,R);gkHand(B,J)}
  if(isGK(e)&&R.key==='enter'&&G.enter)gkTurnPost(B,J,posture,t);/* T005 */
  if(!DRx&&!LD&&!RDx&&!BRx)for(const r of R.rx){if(r.kind!=='b')continue;const d=t-r.at-(STOP+38);if(d>=0&&d<8)kin(B,J,d)}
  if(LD||isGK(e))gtDown(B,J,e,R);/* 門の系統の撃破で体が溶ける（T088） */
  if(!DRx)B.outline();
  if(!SH&&!SM&&!DL&&!LD&&!BRx&&R.key==='bored'&&G.bored&&J.tip)tapFx(B,Math.round(J.tip[0]),t-G.bored.at);
  if(SM&&R.chinD!=null)chinFx(B,J,R.chinD);
  if(SM&&R.downD!=null)smDownPost(B,J,R.downD);
  if(DL&&R.key==='atk'&&R.dk)dlRcFx(B,J,R.dk.ss,R.curT);
  if(IM&&R.key==='atk'&&R.ik&&e.key==='impM')imJugFx(B,J,R.ik.ss,R.curT);
  gtFx(B,J,e,R,t);/* 門の系統のパリィされ・ブレイク・やられ（T087） */gtFx2(B,J,e,R,t);if(isLD(e))ldDmFill(B,J);
  if(isGK(e)&&!gkTurning(e,R)){aura(B,DGATE.aura,t);gkGather(B,J)}
  if(isFL(e)){aura(B,(e.p2?FALLEN2:FALLEN).aura,t);gkGather(B,J,(G.strikes||[]).filter(isMain))}/* 赤い門のぬしのくらやみのオーラと、合図の前の吸い寄せ（禍々しい者。T035・T036） */
  if(LD&&isL2(e)){aura(B,LORD2.aura,t);l2Post(B,J)}
  else if(LD){aura(B,LORD.aura,t);/* 封印が脈打つ（l_seal）：一度斬られてからは、胸の封印のひびの奥の赤い目が40Fごとに脈打つ */if(e.hp<e.hpMax&&(R.key==='idle'||R.key==='brk')&&(t%40)<20){const c=add(J.sc,[0,5*J.k]);for(let yy=-3;yy<=3;yy++)for(let xx=-3;xx<=3;xx++)if(xx*xx+yy*yy<=9&&((xx+yy)&1))B.set(c[0]+xx,c[1]+yy,'#ff3050',5)}}
  if(IM){imSpill(B,J,R,t);if(R.downD!=null)imDownPost(B,J,e,R.downD);if(R.enterT!=null&&e.key==='imp')imEnterFx(B,J,R.enterT);if(R.boredT!=null)imBoredFx(B,J,e.key==='impM',R.boredT)}
  if(DL){dlTeeth(B,J,R,t);dlChips(B,J,R,t);if(R.downD!=null)dlDownPost(B,J,R.downD);if(R.enterT!=null&&e.key==='dollM')dlEnterFx(B,J,R.enterT);if(R.boredT!=null)dlTapFx(B,J,R.boredT)}
  if(SM&&J.sc)for(const h of R.hurt){const c=[J.sc[0]-4,J.sc[1]+3];smOoze(B,h.two?[c[0]+1,c[1]-3]:c,t-h.at,h.two?7:6,h.two?[INK2[0],INK2[1],'#3a2a4a']:[INK2[0],INK2[1]])}
  const cv=document.createElement('canvas');cv.width=B.w;cv.height=B.h;const cx=cv.getContext('2d'),im=cx.createImageData(B.w,B.h),memo={},memoN={};
  for(let i=0;i<B.c.length;i++){const c0=B.c[i];if(!c0)continue;const c=memo[c0]||(memo[c0]=B.t[i]===4?c0:nCol(c0,v,SH||SM||DL||IM||DRx||BRx?null:e.tint)),n=memoN[c]??(memoN[c]=parseInt(c.slice(1),16));im.data[i*4]=n>>16&255;im.data[i*4+1]=n>>8&255;im.data[i*4+2]=n&255;im.data[i*4+3]=255}
  cx.putImageData(im,0,0);R.img={k,c:cv};return cv}
 /* 画面の座標：絵は足元のまん中を (x, y) に合わせて置かれる（drawEnemy と同じ） */
 const scr=(p,x,y,w=W,h=H)=>({x:Math.round(x-(w>>1)+p[0]),y:Math.round(y-h+p[1])});
 /* 竜の足元の画面の x（drawEnemy と同じ：構えの前のめり lean×5 を足す。竜は寄せ lunge を使わない） */
 const drX=e=>Math.round(ENX(e)+enemyPose().lean*5);
 function tip(e,x,y){const R=st(e);if(!R.J)render(e,'n');if(isBR(e))return R.J.tip?scr(R.J.tip,x,y,BRW,H):{x,y:y-12};/* イノシシ：合図はいつも牙の先（大イノシシは折れていない奥の牙） */if(isDR(e)){/* 影もぐりは、こちらの足元の床（ゲームの場所のまま） */const s=G.state==='enemy'&&G.strikes&&G.strikes.find(s=>!s.done);return s&&s.mv==='dive'?{x:HX+16,y:FLOOR-3}:scr(DRG.tipOf(R.J),x,y,DRG.W,DRG.H)}const J=R.J,s=G.state==='enemy'&&G.strikes&&G.strikes.find(s=>!s.done&&isMain(s));/* 門のぬし：合図は鍵の先（二連撃・突き・ふりの紫の輪とも） */if(isLD(e))return scr(J.tip||J.hdF,x,y,LDW,LDH);/* 赤い騎士：合図は剣先（抜き身で斬る技。red.md の「合図の場所」） */if(isRD(e))return scr(J.tip||J.hdF,x,y,RDW,RDH);const p=e.kind==='samurai'?(s&&s.mv==='ni2'&&J.tip?J.tip:eyeAt(J)):e.kind==='doll'?(s&&s.nth>0&&J.tip2?J.tip2:J.tip):e.kind==='imp'?(J.big||J.hdF):isGK(e)?gkTip(J,s,R):s&&s.mv==='cut2'&&J.tip2?J.tip2:J.tip;return scr(p,x,y)}
 /* 黒い門番の合図の場所（moves.js の cues の at）：手元の触手は手、マントの払いは裾、兜の目は引いて止まった触手の先、二連撃は刃 */
 function gkTip(J,s,R){const f=G.state==='enemy'&&G.strikes&&gkFake();if(f&&G.et<=f.fk+4&&(!s||G.et<s.start))return J.hdF;if(!s)return J.tip;
  if(s.mv==='cape')return add(J.hip,[8,10]);if(s.mv==='vlash'){const i=gkMain().filter(x=>x.mv==='vlash').indexOf(s),g=R.gkT&&R.gkT[i];return g?g.tipB:J.tip}return s.mv==='cut2'&&J.tip2?J.tip2:J.tip}
 /* ブレイクの印：主人公の色（うすい青）の小さな星を3つ、頭の上で回す（光らせない。金は打ち合いの合図の色なので使わない） */
 function brkStars(e,x,y){const R=st(e);if(!R.J)return;/* 影は床に伸びているので、星は床の少し上（sh_brk） */const c=isLD(e)?scr(R.J.head,x,y,LDW,LDH):isRD(e)?scr(R.J.head,x,y,RDW,RDH):isBR(e)?scr(R.J.head,x,y,BRW,H):scr(e.kind==='shade'?[R.J.hip[0],H-1]:R.J.head,x,y),HSL=['#dff2ff','#8ab8e0','#5a7ca8'];
  for(let i=0;i<3;i++){const a=G.anim*.09+i*TAU/3,sx=Math.round(c.x+Math.cos(a)*6),sy=Math.round(c.y-11+Math.sin(a)*1.8),back=Math.sin(a)<0;
   px(sx,sy,back?HSL[1]:HSL[0]);const cc=back?HSL[2]:HSL[1];px(sx+1,sy,cc);px(sx-1,sy,cc);px(sx,sy+1,cc);px(sx,sy-1,cc)}}
 /* 影の尾の続き：キャンバスの右の端から画面の外まで（かかとから床の線にも）。影は持ち主から離れられない */
 function tail(e,x,y){const R=st(e);if(!R.J)render(e,'n');const V=SHV[e.tint]||SHV.n,sc=e.sc||1,x0=Math.round(x+(W>>1)*sc),hx=Math.round(x+(R.J.footB[0]-OX)*sc),T=G.anim;
  for(let q=hx;q<LW+4;q++){if(q<hx+18||(q+T)%5)px(q,y,V.tail);if(q>=x0){px(q,y-1,V.tail);if(V.tailW>1&&(q*3+T)%7)px(q,y-2,V.tail)}}}
 /* どの敵を骨組みで描くか：作り直せた敵から順に ?new なしでも新しい絵にする（GAME_REQUESTS の「入れ方」）。影の組は T094、居合の組は T097、からくりの組は T100、小鬼の組は T103 から常に、門番・黒い門番・竜はまだ ?new のときだけ */
 const on=e=>!!e&&(e.kind==='shade'||e.kind==='samurai'||e.kind==='doll'||e.kind==='imp'||isBR(e)||e.key==='samuraiB'||e.key==='gateK'||isLD(e)/* 門の系統は T091 から ?new なしでも */||(typeof NEWDRAW!=='undefined'&&NEWDRAW&&(e.kind==='dragon'||isRD(e))));
 /* nat：キャンバスを拡大せず、そのままの大きさで描く敵（顔を1画素ずつ打った小鬼。おかしらは資料集の k=.875 で描く） */
 const nat=e=>on(e)&&(e.kind==='imp'||isBR(e));
 /* own：パリィされ・やられまで骨組みで出す敵（ゲームの押し下がりを重ねない）。act：技の動きを骨組みで出す敵（ゲームの予備動作の伸び縮みを重ねない） */
 /* 影ののびる斬りの当たり（SHS）で、剣先が足元のまん中からどれだけ前に出るか（画素、前が負）。ゲームの寄せ（lungeDist）を、剣先が主人公に届く長さにするのに使う */
 const RCH={};function reach(e){const k=e.key==='shadeM'?'M':'n';if(RCH[k]==null){const B=new Buf(W,H),J=shadeDraw(B,OX,H,k==='M'?SHADE_M:SHADE,Object.assign({},SHBASE,SHS),0,null);RCH[k]=J.tip[0]-OX}return RCH[k]}
 const bored=e=>!on(e)?null:e.key==='samuraiB'?{len:BORED_LEN,taps:BORED_TAPS}:isLD(e)?{len:220,taps:[]}:e.kind==='doll'?{len:DL_BORED_LEN,taps:DL_TAPS}:e.kind==='shade'?{len:e.key==='shadeM'?180:160,taps:[]}:e.kind==='samurai'?{len:e.key==='samuraiM'?190:170,taps:[]}:e.kind==='imp'?{len:e.key==='impM'?IMM_BORED_LEN:IM_BORED_LEN,taps:[]}:isBR(e)?{len:BOR.boredLen(e),taps:[]}:null;
 const act=e=>on(e)&&(e.key==='samuraiB'||e.key==='gateK'||isLD(e)||isRD(e)||e.kind==='shade'||e.kind==='samurai'||e.kind==='doll'||e.kind==='imp'||isBR(e));
 const enter=e=>!on(e)?0:isGK(e)?DG_TURN_LEN:e.kind==='shade'?SH_ENTER_LEN:e.kind==='samurai'?SM_ENTER_LEN:e.kind==='doll'?(e.key==='dollM'?DLM_ENTER_LEN:DL_ENTER_LEN):e.kind==='imp'?IM_ENTER_LEN:isBR(e)?BOR.enterLen(e):0,dx=e=>on(e)&&(e.kind==='shade'||e.kind==='samurai'||e.kind==='imp'||e.key==='samuraiB'||isBR(e))?Math.round(st(e).sdx||0):0,dy=e=>on(e)&&e.kind==='imp'?Math.round(st(e).sdy||0):0;
 /* 竜の口（画面の座標。赤い炎の出どころ）、影の幅、ゲームの上下の揺れを止める敵 */
 const mouth=(e,x,y)=>{const R=st(e);if(!R.J)render(e,'n');return scr(R.J.mouth,x,y,DRG.W,DRG.H)},shw=e=>isDR(e)&&on(e)?26:(isLD(e)||isRD(e))&&on(e)?22:isBR(e)&&on(e)?(e.key==='boarM'?24:19):0,still=e=>isDR(e)&&on(e),cut=e=>still(e)?{l:(DRG.W>>1)+P.posDr-56,w:104}:isLD(e)&&on(e)?{l:LOX-28,w:56}:isRD(e)&&on(e)?{l:ROX-28,w:56}:null;
 return{dmBack,dmCue,on,nat,mouth,shw,still,cut,gkFx,ldFx,rdFx,rdFront:e=>{const J=isRD(e)&&e._rig&&e._rig.J;return J?ENX(e)+Math.min(J.hip[0],J.sc[0],J.head[0],J.footF[0],J.kneeF[0],J.shF[0],J.elF[0])-ROX:null},l2Back,l2New,darkBurst,hand,reach,bored,enter,dx,dy,down:downOf,koFx,keep:e=>on(e)&&(e.key==='samuraiB'||isLD(e)),own:e=>on(e)&&(e.key==='samuraiB'||e.key==='gateK'||isLD(e)||e.kind==='shade'||e.kind==='samurai'||e.kind==='doll'||e.kind==='imp'||isBR(e)),boarTip:e=>BOR.tipOff(e.key==='boarM'?'boarM':'boar'),act,slide,img:render,tip,brkStars,tail}
});
