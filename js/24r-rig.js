/* ===== 資料集の骨組みで描く。影の組（T094）・居合の組（T097）・からくりの組（T100）・小鬼の組（T103）はいつも、門番と黒い門番（T084）と竜（T041）はまだ URL に ?new をつけたときだけ =====
   見本は design/v2（engine.js の Buf、rig.js の knight、specs.js の SPEC.gate、moves.js の g_two・g_kneel、parried.js の g_pry・g_brk・g_rec、hurt.js の g_hurt）。
   門番に要る部品だけを移し、名前はすべて RIG の中に閉じこめる（ゲームの OUT・knight・ring などとぶつけない）。
   手触りは変えない：体の動きは、ゲームの合図と当たりの時刻（G.strikes の cue・impact）から決め、踏みこみの距離はゲームの lungeDist のまま。 */
const RIG=(()=>{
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
 const W_ROT={len:17,w:1.4,col:'#8a70b0',hi:'#c8b0f0',lo:'#22142e',guard:'#4a3058',guardHi:'#7a50a0',grip:'#1a1220',gw:2.5};
 const DGATE={k:1,hk:1.3,lk:.8,cuff:true,cuffC:['#2a2434','#4a3058'],dangleC:['#22142e','#4e2c70',4],w:W_ROT,w2:W_ROT,lean:.08,
  pal:{arm:'#4a4458',armHi:'#6e6880',armLo:'#262234',trim:'#4a3058',trimHi:'#7a50a0',trimLo:'#22142e',chest:'#4e4860',glove:'#1a1220',under:'#2a2030',underHi:'#40304a',underLo:'#140c18',foot:'#262234',footHi:'#4a4458'},
  helm:{band:['#4a3058','#7a50a0'],dents:[[-3,-2],[2,1]],cracks:[[2,-4],[2.5,-3],[3,-2]],eyes:true},
  tabard:{len:12,w:4.3,col:'#202a56',hi:'#33407a',lo:'#10142e',edge:'#6a5030',mark:'#8a7040',stain:'#3e2458'},
  aura:{r:3,c1:'#2a1840',c2:'#1e1230',rim:'#6a3a90'},
  cape:{len:13,col:'#22142e',hi:'#3a2450',lo:'#0c0614',tatter:4,extra:(B,J,T,c)=>{const k=J.k;for(let i=0;i<3;i++){const x=lerp(c.d[0],c.e[0],i/2),y=lerp(c.d[1],c.e[1],i/2),w=Math.sin(T*.1+i*2)*3;tentacle(B,[x,y-1],[x+2+w,y+4],[x-2+w*1.5,y+8],1.3*k,.4*k,false)}}},
  /* くらやみが背中から這い上がる筋 */
  mid:(B,J,T)=>{const k=J.k,ln=(a,b)=>B.line(a[0],a[1],b[0],b[1],INK.hi,1);const a=add(J.sc,[5*k,2*k]),b=add(J.sc,[2*k,-2*k]),c=add(J.sc,[3*k,-5*k]);ln(a,b);ln(b,c);ln(add(J.hip,[4*k,-2*k]),add(J.hip,[1*k,-6*k]))},
  front:(B,J,T)=>{for(const tp of[J.tip,J.tip2])if(tp&&(T%20)<10)B.set(tp[0],tp[1]+2+((T/2|0)%3),INK.eye,5);
   /* 長く黒い鎖が床を引きずる */const fy=J.footF[1]-1,h=J.hdB;for(let i=1;i<=22;i++){const t=i/22,x=h[0]+3+t*26,y=Math.min(fy,h[1]+t*40);B.set(x,y,i%2?'#22142e':'#4e2c70',1)}}};
 /* くらやみのオーラ（rig.js の aura）：体のまわりに紫のにじみ、背中側（右と上）のふちに紫の光。暗い背景に溶けないように */
 function aura(B,A,T){const w=B.w,h=B.h,d=new Int8Array(w*h).fill(-1),q=[];for(let i=0;i<w*h;i++){const t=B.t[i];if(t===1||t===2||t===3){d[i]=0;q.push(i)}}
  for(let n=0;n<q.length;n++){const i=q[n];if(d[i]>=A.r)continue;const x=i%w,y=i/w|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=w||ny>=h)continue;const j=ny*w+nx;if(d[j]<0){d[j]=d[i]+1;q.push(j)}}}
  for(let i=0;i<w*h;i++){if(d[i]<=0)continue;const x=i%w,y=i/w|0,t=B.t[i];if(t===1||t===2||t===4)continue;const n=d[i],fl=((x*7+y*13+(T>>2))%11);if(t===7)continue;
   if(n===1&&(x+y)%2===0)B.set(x,y,A.c1,9);else if(n===2&&(x+y)%3===0&&fl>2)B.set(x,y,A.c2,9);else if(n>=3&&fl===0&&y<h-8)B.set(x,y-((T>>3)%2),A.c2,9)}
  for(let i=0;i<w*h;i++){if(B.t[i]!==3)continue;const x=i%w,y=i/w|0;const r=B.tag(x+1,y),u=B.tag(x,y-1);if((r!==1&&r!==2&&r!==3)&&(u!==1&&u!==2&&u!==3)&&B.tag(x-1,y)===1)B.set(x,y,A.rim,3);else if(r!==1&&r!==3&&B.tag(x-1,y)===1&&(x+y)%2)B.set(x,y,A.rim,3)}}
 /* ---- 門のぬし（design/v2/specs.js の SPEC.lord。T085）：黒い門番と同じ骨組みに、ぬしの部品を足す。体は門番の1.3倍。
    角の兜（門のアーチ）、鍵の大剣、背中から門へつながる三本の鎖、胸の金の封印（ひびの奥に赤い目、くらやみの筋としずく）、色あせた紺の前垂れとくらやみの染み、
    肩当ての鋲、鎖かたびら、紫の煙、長く裂けたマントの裏の赤い目、マントの裾から這い出る触手、足元のくらやみの溜まり、体のまわりのくらやみのオーラ ---- */
 const W_KEY={key:true,len:28,w:1.8,col:'#8a8090',hi:'#c8c0d0',lo:'#3a3446',guard:'#b8902a',guardHi:'#f0c850',pom:'#b8902a',grip:'#241c2a',gw:3.5};
 /* 鎖：門のぬしと背後の大門をつなぐ。ぬしが倒れない限り門は開かない（specs.js の chain） */
 /* 鎖は印7で描く：体ではないので、くらやみのオーラの元にも、縁どりの元にもしない（長い鎖にオーラがつくと太い帯になる） */
 function chain(B,a,b,col,hi){const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2.2);for(let i=0;i<=n;i++){const t=i/n,x=lerp(a[0],b[0],t),y=lerp(a[1],b[1],t)+Math.sin(t*Math.PI)*4;B.set(x,y,i%2?col:hi,7);if(i%2)B.set(x,y-1,col,7)}}
 function smoke(B,x,y,T,n,col){for(let i=0;i<n;i++){const ph=(T*.6+i*17)%24,xx=x+Math.sin((T+i*40)*.08)*3+(i%3-1)*2,yy=y-ph;if(ph<20)B.set(xx,yy,ph<10?col:'#3a2450',5)}}
 /* 鎖かたびらの目：下着の色の上に、細かい輪の点 */
 function mail(B,J,under,dot){const k=J.k,x0=Math.round(J.hip[0]-10*k),x1=Math.round(J.hip[0]+10*k),y0=Math.round(J.sc[1]-4*k),y1=Math.round(J.footF[1]);for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(B.get(x,y)===under&&(x+y*2)%3===0)B.set(x,y,dot,B.tag(x,y))}
 /* 封印のひびから走る、くらやみの筋としずく */
 function veins(B,c,k,T,n,col,hi){for(let i=0;i<n;i++){let x=c[0],y=c[1];const a0=-2.4+i*(4.8/Math.max(1,n-1));for(let j=0;j<7+i%3*2;j++){const a=a0+Math.sin(j*1.7+i)*.5;x+=Math.cos(a)*1.2*k;y+=Math.sin(a)*1.2*k+.3*k;B.set(x,y,(j+(T>>3))%4?col:hi,2)}}}
 function drips(B,c,k,T,n,col){for(let i=0;i<n;i++){const x=c[0]+(-2+i*2)*k,ph=(T*.3+i*9)%16;for(let j=0;j<3+i%2*3;j++)B.set(x,c[1]+j+1,col,2);if(ph<8)B.set(x,c[1]+7+ph,col,2)}}
 function rivets(B,c,k,r,n,col){for(let i=0;i<n;i++){const a=-2.8+i*(2.6/(n-1));B.set(c[0]+Math.cos(a)*r*k,c[1]+Math.sin(a)*r*k,col,2)}}
 function crk(B,pts,col){for(let i=0;i+1<pts.length;i++)B.line(...pts[i],...pts[i+1],col,1)}
 /* 足元のくらやみの溜まり：門の下から漏れ続けたものが、ぬしの足元に溜まっている */
 function pool(B,J,T,w){const k=J.k,y=Math.round(J.footF[1]),x0=J.footF[0]-4*k,x1=J.footB[0]+(w||14)*k;for(let x=Math.round(x0);x<=x1;x++){const h=1+((x*7+Math.floor(T/8))%5===0?1:0);for(let i=0;i<h;i++)B.set(x,y-1-i,i?INK.hi:INK.col,5)}
  for(let i=0;i<4;i++){const ph=(T*.4+i*11)%18,x=lerp(x0,x1,(i*.27+.1)%1);if(ph<12)B.set(x,y-3-ph,ph<6?INK.hi:INK.col,5)}}
 /* マントの裏の目：閉じ込めたものが、ぬしの影から外をのぞいている */
 function capeEyes(B,J,T,n,col){const k=J.k;for(let i=0;i<n;i++){const op=((T/6|0)+i*3)%11>1;const x=J.hip[0]+(6+(i%3)*2.5)*k,y=J.hip[1]+(3+i*3.2)*k;if(B.get(x,y))B.set(x,y,op?col:'#140a10',2)}}
 const LORD={k:1.3,hk:1.1,lk:.9,tk:.95,one:true,w:W_KEY,
  pal:{foot:'#1c1824',footHi:'#3a3446',arm:'#3a3446',armHi:'#5e566e',armLo:'#1c1824',trim:'#b8902a',trimHi:'#f0c850',trimLo:'#6a4a14',chest:'#42384e',glove:'#1c1824',under:'#241c2a',underHi:'#3a2e40',underLo:'#100c14'},
  helm:{type:'bhorn',rings:'#b8902a',band:['#6a5020','#b8902a'],glow:'#ff3050',dents:[[-3.5,-1.5],[1,1.5],[-1,-3]],cracks:[[3,-4],[3.4,-3],[3,-2],[3.6,-1]],crackCol:'#ff3050',horn:'#2a2434',hornHi:'#6e6680',hornLo:'#120e18'},
  tabard:{len:14,w:5,col:'#263264',hi:'#3a4c8c',lo:'#121a3a',edge:'#9a7a30',mark:'#b8902a',stain:'#3a2058'},
  aura:{r:3,c1:'#341a4c',c2:'#22122e',rim:'#8a4ab8'},
  cape:{len:28,col:'#1c1622',hi:'#342a3c',lo:'#0c0a10',tatter:7,extra:(B,J,T)=>capeEyes(B,J,T,6,'#ff3050')},
  /* 背中の鎖：門まで。キャンバスの右の端までは絵で描き、その先は画面で門（画面の右の外）までつなぐ（lordFx） */
  behind:(B,J,T)=>{const k=J.k;J.chains=[];for(let i=0;i<3;i++){const a=add(J.sc,[3*k,(-2+i*4)*k]),b=[B.w-1,a[1]-10+i*12];chain(B,a,b,'#5e566e','#b8902a');J.chains.push(b)}},
  /* 封印：胸の金の封。ひびの奥に赤い目がのぞく。ひびからくらやみの筋が走り、前垂れへしたたる */
  chest:(B,R,k,T)=>{const c=R([0,-9*k]);veins(B,c,k,T,5,'#4e2c70','#9a5ad0');drips(B,[c[0],c[1]+3*k],k,T,3,'#2e1a44');B.disc(c[0],c[1],3.2*k,'#b8902a','#f0c850','#6a4a14');B.disc(c[0],c[1],1.6*k,'#140a10',null,null);B.set(c[0],c[1],'#ff3050',2);crk(B,[[c[0]-3*k,c[1]-2*k],[c[0]-1*k,c[1]],[c[0]-2*k,c[1]+3*k]],'#140a10')},
  mid:(B,J,T)=>{smoke(B,J.sc[0],J.sc[1]-6,T,10,'#5e3a88');mail(B,J,'#241c2a','#3a2e40')},
  front:(B,J,T)=>{pool(B,J,T,18);cuff(B,J.hdF,J.k,['#3a3446','#6a6080']);rivets(B,J.shF,J.k,3.2,5,'#b8902a');
   /* マントの裾から這い出るくらやみ */for(let i=0;i<3;i++){const x=J.hip[0]+(8+i*3)*J.k,y=J.footF[1]-1;tentacle(B,[x,y-2],[x+2+Math.sin(T*.07+i)*2,y-6],[x+(i%2?4:-1),y-10-i*2],1.2*J.k,.3*J.k,i===1)}}};
 /* ---- 暗い門のぬし（design/v2/specs.js の SPEC.lord2。T086）：門のぬしの骨組みと部品のまま、ここだけ差しかえる。
    兜が割れてひとつ目がのぞく、紫に染まった鍵、後ろの腕が触手（tentB）、千切れた二本の鎖（門との結びつきが切れた）、背中の触手三本（目の光る順に来る）、
    胸の封印が扉になって開く（体そのものが門）、破れて短い前垂れ（紋章なし、染みだけ）、裂けの多いマントの裏の目九つ、濃い煙と筋、大きな溜まり、強いオーラ ---- */
 const W_KEY2=Object.assign({},W_KEY,{col:'#5e4a78',hi:'#9a80c0',lo:'#22142e'});
 /* 背中の触手 i 本目：根元、休んでいる先（ゆらぎつき）、引いた先（ex＜0。moves.js の l2bTip） */
 const l2Root=(J,i)=>add(J.sc,[4*J.k,(-4+i*3)*J.k]);
 const l2Rest=(J,i,T)=>{const k=J.k,r=l2Root(J,i);return[r[0]+(10+i*3)*k,r[1]-(16-i*7)*k+Math.sin(T*.06+i*2)*3]};
 const l2Tip=(J,i,ex,T)=>{const r=l2Root(J,i),q=l2Rest(J,i,T);return ex>=0?q:[lerp(q[0],r[0]+3*J.k,-ex),lerp(q[1],r[1],-ex)]};
 const LORD2=Object.assign({},LORD,{tentB:true,w:W_KEY2,
  helm:Object.assign({},LORD.helm,{extra:(B,R,k)=>{crk(B,[R([0,-7*k]),R([.5*k,-3*k]),R([-.5*k,1*k])],'#140a10');B.disc(...R([-1.5*k,-2*k]),1.6*k,'#ff3050','#ffb0a0','#a01030');B.set(...R([-2*k,-2*k]),'#140a10',2)}}),
  tabard:{len:8,w:5,col:'#1a2046',hi:'#2a3466',lo:'#0c1028',edge:'#5a4418',mark:null,stain:'#5e3a88'},
  aura:{r:4,c1:'#46205e',c2:'#2a1238',rim:'#b060ff'},
  cape:{len:28,col:'#140e1a',hi:'#2a1e34',lo:'#06040a',tatter:9,extra:(B,J,T)=>capeEyes(B,J,T,9,'#ff3050')},
  /* 千切れた鎖と、背中の触手三本。主人公へのびている触手（ex＞0）は画面に描く（ldFx）。J.bk に根元と伸びを残す */
  behind:(B,J,T,Q)=>{const k=J.k;for(let i=0;i<2;i++){const a=add(J.sc,[3*k,(-1+i*5)*k]);chain(B,a,[a[0]+(14+i*4)*k,a[1]+(8+Math.sin(T*.1+i)*3)*k],'#5e566e','#b8902a')}
   const ten=Q.ten||[0,0,0];J.bk=[];for(let i=0;i<3;i++){const r=l2Root(J,i),ex=Math.max(-1,Math.min(1,ten[i]||0));J.bk.push({r,ex});if(ex>0)continue;
    const tp=l2Tip(J,i,ex,T),md=[r[0]+(14+i*2)*k,r[1]-(6-i*4)*k];tentacle(B,r,md,tp,2.3*k,.6*k,false);B.set(...tp.map(Math.round),Q.eyeOn&&Q.eyeOn[i]?'#ffffff':INK.eye,2)}},
  /* 胸の扉（door＝開き。0 で閉じ、1.8 で大きく開く）：奥に歯と赤い目 */
  chest:(B,R,k,T,Q)=>{const o=Q&&Q.door!=null?Q.door:1,c=R([0,-9*k]);B.disc(c[0],c[1],4*k,'#0a0306',null,null);for(let i=-3;i<=3;i+=2){B.set(c[0]+i*k,c[1]-3*k,'#e8e0d0',2);B.set(c[0]+i*k,c[1]+3*k,'#e8e0d0',2)}
   B.disc(c[0],c[1],1.8*k,'#ff3050','#ffb0a0','#a01030');B.set(c[0]-.5*k,c[1],'#140a10',2);
   for(const sd of[-1,1]){const h=R([sd*4*k,-9*k]),ex=h[0]+sd*o*4*k;B.poly([[h[0],h[1]-4*k],[ex,h[1]-5*k],[ex,h[1]+5*k],[h[0],h[1]+4*k]],'#42384e','#5e566e','#1c1824')}},
  mid:(B,J,T)=>{smoke(B,J.sc[0],J.sc[1]-6,T,14,'#7a4ab0');mail(B,J,'#241c2a','#4e2c70');veins(B,add(J.sc,[0,5*J.k]),J.k,T,7,'#6a3a90','#c080ff')},
  front:(B,J,T)=>{pool(B,J,T,26);rivets(B,J.shF,J.k,3.2,5,'#6a4a14');cuff(B,J.hdF,J.k,['#3a3446','#6a6080']);dangle(B,J.hdF,J.k,T,0,['#5e566e','#b8902a',5])}});
 /* ---- 影の剣士・うそつきの影（design/v2/shade.js の SPEC.shadeK・SPEC.shadeMK・SHV・shadeDraw） ----
   2体とも影の剣士の大きさ（k=.86）で描く。うそつきの影の1.25倍は、ゲームがキャンバスごと拡大する（EN の sc）ので、資料集の k=1.075 と同じ大きさになる */
 const W_LONG={len:21,w:1.1,col:'#d8dce8',hi:'#ffffff',lo:'#7a8098',guard:'#2a1a22',guardHi:'#6a4a50',grip:'#2a1a22',gw:2};
 const PAL_GUARD={arm:'#6a7488',armHi:'#9aa4b8',armLo:'#3a4054',trim:'#8a6a3a',trimHi:'#c8a050',trimLo:'#4a3420',chest:'#707a90',glove:'#3a2a24',eye:'#ffe08a',under:'#2e3040',underHi:'#464a5c',underLo:'#181a24',foot:'#3a4054',footHi:'#6a7488'};
 const SHADE={hk:1.2,lk:.9,k:.86,pal:PAL_GUARD,helm:{type:'kettle'},cape:{len:11,col:'#3a4054',hi:'#6a7488',lo:'#1a1c24',tatter:3},w:W_LONG,
  pose:{ua:1.85,fa:2.75,sw:3.7,ua2:1.45,fa2:1.85,ff:-6,fb:6,cr:1.5,lean:.1}};
 const SHADE_M=Object.assign({},SHADE,{cape:{len:16,col:'#3a4054',hi:'#6a7488',lo:'#1a1c24',tatter:6}});
 /* 剣は体より明るい灰紫（合図が出る場所）。覚悟の段：拾われた影がくらやみにのまれていく。剣の色は変えない。のまれるほど影にない目が開く（光らない） */
 const SHBL=['#3a3250','#6a5e8a','#a89cc8'],SHEYE='#7a2a4a';
 const SHV={n:{body:['#08060e','#120d1c','#1c1529','#2a2040'],rim:'#56467a',tail:'#0a0710',rip:0,eyes:0,tailW:1},
  r:{body:['#0c0408','#1c0a12','#2c121c','#40202c'],rim:'#6a3a4e',tail:'#100608',rip:.35,eyes:0,tailW:1},
  k:{body:['#030205','#09070c','#110e16','#1c1824'],rim:'#46405a',tail:'#020103',rip:.35,eyes:1,tailW:2},
  v:{body:['#0a0414','#180a2a','#28143e','#3c2058'],rim:'#6a4a96',tail:'#0c0418',rip:.5,eyes:3,tailW:2}};
 /* ふつうの騎士として描いてから、明るさで3段の影色に置きかえる。剣（剣なしで描いたときにない画素）だけ明るい灰紫（design/v2/shade.js の shadeDraw）。
    stretch＝後ろのかかとより前を、前へ引きのばす（のびる）／flat＝床へ倒れて平たくなる（0〜1）／rip＝輪郭のゆらぎ／cut＝斬られた筋（すき間）。
    先に影色の絵を作ってから、出力の画素ごとに元の画素を引く（のばしても、すき間ができない）。背中側（上と右）の内側1画素を明るくして、暗い背景に溶けないようにする */
 function shadeDraw(B,ox,oy,S,posture,T,tint){const V=SHV[tint]||SHV.n;
  /* mimic＝主人公の形（丸い兜・羽根飾り・マント・盾）に入れかわる（shM_bored）。形だけ主人公の骨組み（js/24h-hero.js）から借りる */
  let W1,J,W2;if((posture.mimic||0)>.5&&typeof HERO!=='undefined'){const a=HERO.fig(B.w,B.h,ox,oy,posture,T,S.k,true);W1=a.B;J=a.J;W2=HERO.fig(B.w,B.h,ox,oy,posture,T,S.k,false).B}
  else{W1=new Buf(B.w,B.h);J=knight(W1,ox,oy,S,posture,T);W2=new Buf(B.w,B.h);knight(W2,ox,oy,S,Object.assign({},posture,{sw:null,sw2:null}),T)}
  const flat=posture.flat||0,st=posture.stretch||0,rip=Math.max(posture.rip||0,V.rip),ax=J.footB?J.footB[0]:ox,cut=posture.cut||0;
  const X=(x,y)=>{let nx=x<ax?ax-(ax-x)*(1+st):x;if(rip)nx+=Math.round(Math.sin(y*.9+T*.6)*rip);return nx},Y=y=>oy-(oy-y)*(1-flat);
  const tx=Math.round(X(ax,oy-1));for(let x=tx-2;x<B.w;x++){B.set(x,oy-1,V.tail,3);if(V.tailW>1&&(x<tx+30||(x*3+T)%7))B.set(x,oy-2,V.tail,3)}
  const L=c=>{if(!c||c[0]!=='#')return .2;const n=parseInt(c.slice(1),16);return(((n>>16)&255)*.3+((n>>8)&255)*.59+(n&255)*.11)/255};
  const src=new Buf(B.w,B.h);let x0=B.w,x1=0,y0=B.h;
  for(let i=0;i<W1.c.length;i++){const c=W1.c[i];if(!c)continue;const x=i%B.w,y=(i/B.w)|0,blade=!W2.c[i],l=L(c),SP=V.body;
   if(cut&&!blade){const ly=oy-cut*.62*J.k*14+(x-ox)*.45;if(Math.abs(y-ly)<1)continue}
   src.set(x,y,blade?(l>.75?SHBL[2]:l>.45?SHBL[1]:SHBL[0]):(l>.5?SP[3]:l>.3?SP[2]:l>.15?SP[1]:SP[0]),blade?2:1);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y)}
  const out=new Buf(B.w,B.h),dx0=Math.floor(X(x0,y0))-4,dy0=Math.floor(Y(y0))-1;
  for(let y=Math.max(0,dy0);y<=Math.min(B.h-1,oy+1);y++)for(let x=Math.max(0,dx0);x<=Math.min(B.w-1,x1+4);x++){
   let sx=x;if(rip)sx-=Math.round(Math.sin(y*.9+T*.6)*rip);if(sx<ax)sx=ax-(ax-sx)/(1+st);const sy=oy-(oy-y)/Math.max(1-flat,.07);
   let ssx=Math.round(sx),ssy=Math.round(sy);if(cut&&ssy<oy-cut*.62*J.k*14+(ssx-ox)*.45)ssx-=1;
   const c=src.get(ssx,ssy);if(c)out.set(x,y,c,src.tag(ssx,ssy))}
  if(flat<.6)for(let i=0;i<out.c.length;i++){if(out.t[i]!==1)continue;const x=i%B.w,y=(i/B.w)|0;if(!out.get(x,y-1)||!out.get(x+1,y))out.c[i]=V.rim}
  for(let i=0;i<out.c.length;i++)if(out.c[i]){B.c[i]=out.c[i];B.t[i]=out.t[i]}
  if(V.eyes&&flat<.5){const ey=[[J.sc,[0,1]],[J.head,[-2,0]],[J.head,[1,0]]].slice(0,V.eyes);for(const[p0,o]of ey){const q=[Math.round(X(p0[0],p0[1])+o[0]),Math.round(Y(p0[1])+o[1])];if(B.get(q[0],q[1])&&(T+q[0]*7)%140>6)B.set(q[0],q[1],SHEYE,1)}}
  const tr=v=>Array.isArray(v)?(v.length===2&&typeof v[0]==='number'?[X(v[0],v[1]),Y(v[1])]:v.map(tr)):v;for(const k in J)if(k!=='k')J[k]=tr(J[k]);return J}
 /* 立ち絵（sh_idle・shM_idle）：腰が120Fでゆっくり上下し、90Fに一度、10Fだけ輪郭がゆらぐ */
 const SH_IDLE=t=>Object.assign({},PDEF,SHADE.pose,{cr:1.9-.4*Math.cos(t/120*TAU),rip:(t%90<10)?.6:0});
 /* ---- 影の技（design/v2/shade.js の sh_strike・sh_feint・sh_two・shM_feint・shM_dfeint）：資料集のキーを、ゲームの撃の時刻に置き直す ----
    キーは基本の姿勢（PDEF＋SHADE.pose）との差。補間は行き先のキーの ease（無ければ io）。足は動かさない（寄るのはゲームの lungeDist、体は stretch でのびる） */
 const SHW={ua:-2.4,fa:-1.8,sw:-1.2,lean:-.12,cr:2.2},SHS={ua:2.75,fa:2.55,sw:2.3,lean:.32,cr:1,stretch:.85};/* 振りかぶり／のびる斬りの当たり */
 const SHL={ua:1.25,fa:.75,sw:.45,lean:-.04,cr:3.2},SHR={ua:-2.55,fa:-2.75,sw:-2.65,lean:.22,cr:1,stretch:.85};/* 脇構え（剣を低く後ろへ）／すくい上げの当たり */
 const SHF={ua:3.3,fa:3.5,sw:3.4,lean:.2,cr:1.5,stretch:.35,rip:1.6},SHF0=Object.assign({},SHF,{stretch:0,rip:2}),SHF1=Object.assign({},SHF,{stretch:0,rip:.4});/* ふり／縮む／縮んで止まった姿勢（うそつきの影） */
 const SHBASE=Object.assign({},PDEF,{ua:1.85,fa:2.75,sw:3.7,ua2:1.45,fa2:1.85,ff:-6,fb:6,cr:1.5,lean:.1,flat:0,stretch:0,rip:0,cut:0});
 const EZ={lin:u=>u,io:u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,out:u=>1-Math.pow(1-u,3),in:u=>u*u*u,snap:u=>u<1?0:1};
 function shKeys(){const ss=G.strikes.filter(s=>!s.cx&&!s.ping),ks=[{t:0,p:{}}];let last=0;
  const put=(t,p,e)=>{t=Math.max(t,last);ks.push({t,p,e});last=t};
  for(let i=0;i<ss.length;i++){const s=ss[i],nx=ss[i+1],pv=ss[i-1],liar=pv&&pv.fake&&pv.aft==='afShadeM';
   if(s.fake){/* ふり：振りかぶって止まり（紫の輪）、ふりの時刻にのびかけて止まり、縮む。影の剣士は振りかぶりへ戻り、うそつきの影は縮んだ姿勢のまま */
    if(liar){put(s.fk-4,SHF1);put(s.fk,Object.assign({},SHF,{stretch:.5}),'in');put(s.fk+6,SHF1)}
    else{put(s.cue-14,{});put(s.cue,SHW,'out');put(s.fk-4,SHW);put(s.fk,SHF,'in');if(s.aft==='afShadeM')put(s.fk+8,SHF1);else{put(s.fk+8,SHF0);put(s.fk+16,SHW,'io')}}
    continue}
   const h=s.impact;
   if(nx&&!nx.fake&&nx.iv){/* 本物が2回続く：脇構えで止まり、すくい上げて頭上で止まる */put(s.cue-14,{});put(s.cue,SHL,'out');put(h-4,SHL);put(h,SHR,'in');put(h+3,SHR);put(h+6,SHW,'out');continue}
   if(liar)put(h-4,SHF1);else if(s.iv||(pv&&pv.fake))put(h-4,SHW);else{put(s.cue-14,{});put(s.cue,SHW,'out');put(h-4,SHW)}
   put(h,SHS,'in');put(h+8,SHS);if(!nx){put(h+12,Object.assign({},SHS,{stretch:.3}));put(h+26,{},'io')}else put(h+20,{},'io')}
  return ks}
 function shAtkAt(e,T){const R=st(e);if(R.skFor!==G.strikes){R.skFor=G.strikes;R.sk=shKeys()}const ks=R.sk;let a=ks[0],b=ks[0];
  for(let i=0;i<ks.length;i++){if(ks[i].t<=T)a=ks[i];if(ks[i].t>=T){b=ks[i];break}if(i===ks.length-1)b=ks[i]}
  const A=Object.assign({},SHBASE,a.p),Bp=Object.assign({},SHBASE,b.p);if(a===b||b.t===a.t)return A;
  const u=EZ[b.e||'io'](cl01((T-a.t)/(b.t-a.t))),o={};for(const k in Bp)o[k]=typeof A[k]==='number'&&typeof Bp[k]==='number'?A[k]+(Bp[k]-A[k])*u:(u<.5?A[k]:Bp[k]);return o}
 /* パリィされ（design/v2/shade.js の SK＝knightKit＋影）：小＝剣がはね上がり、のびた体が一瞬で縮んで輪郭がゆらぐ。大＝床へ半分倒れて平たくなり、ゆらぎながら起き上がる */
 function shPry(kind,hp){if(kind==='s')return{ua:hp.ua+.55,fa:hp.fa+1.2,sw:hp.sw+1.9,x:(hp.x||0)+3,lean:(hp.lean||0)-.2,hd:-.15,stretch:0,rip:2};
  return{ua:4.9,fa:5.4,sw:5.8,ua2:.6,fa2:.3,x:(hp.x||0)+4,lean:-.4,hd:-.35,cr:1.5,stretch:-.1,flat:.45,rip:3}}
 /* ブレイク（sh_brk）：床へ倒れて平たい影になり、剣士の形のまま床に伸びる。ときどき輪郭がゆらぐ */
 const SHBRK=t=>Object.assign({},SHBASE,{flat:.86+Math.sin(t*.07)*.02,rip:.6,ua:1.6,fa:1.9,sw:2.5,lean:.15,hd:.4,cr:3});
 /* ---- 影の出現・ひまなとき・撃破（design/v2/shade.js の sh_enter・shM_enter・sh_bored・shM_bored・sh_down・shM_down。T009） ----
    キーは基本の姿勢との差。補間は資料集と同じ（行き先のキーの ease、角度もそのまま）。x（横へすべる）は、骨組みの中ではなく画面で動かす（キャンバスからはみ出すので） */
 const KS=a=>a.map(([t,p,e])=>({t,p,e}));
 function keyAt(ks,T){let a=ks[0],b=null;for(const k of ks){if(k.t<=T)a=k;if(k.t>=T){b=k;break}}const A=Object.assign({},SHBASE,a.p);if(!b||b===a)return A;
  const Bp=Object.assign({},SHBASE,b.p),u=EZ[b.e||'io'](cl01((T-a.t)/(b.t-a.t))),o={};for(const k in Bp)o[k]=typeof A[k]==='number'&&typeof Bp[k]==='number'?A[k]+(Bp[k]-A[k])*u:(u<.5?A[k]:Bp[k]);return o}
 /* 出現：床の影のまますべってきて、一気に立ち上がる（少し背が伸びすぎて収まる）。110F */
 const SH_ENTER=KS([[0,{x:-30,flat:1}],[40,{x:0,flat:1},'out'],[52,{x:0,flat:-.08},'out'],[58,{flat:.04}],[62,{flat:0}],[110,{}]]),SH_ENTER_LEN=110;
 const shEnter=T=>{const o=keyAt(SH_ENTER,T);if(T>=40&&T<58)o.rip=1.2;return o};
 /* ひまなとき：影の剣士は首だけ後ろへ向けて尾の先（持ち主のほう）を見る（160F）。うそつきの影は主人公の形に入れかわって同じ構えで息をする（180F）。光らない */
 const SH_BORED=KS([[0,{}],[30,{}],[44,{hd:-.35,lean:-.15,sw:3.2},'io'],[96,{hd:-.35,lean:-.15,sw:3.2}],[110,{},'io'],[160,{}]]);
 const SHM_MIM={ua:2.2,fa:2.0,sw:-2.3,lean:.05,cr:1},SHM_BORED=KS([[0,{}],[40,{}],[48,SHM_MIM,'io'],[130,SHM_MIM],[140,{},'io'],[180,{}]]);
 function shBored(e,T){if(e.key!=='shadeM'){const o=keyAt(SH_BORED,T);o.rip=(T%90<10)?.6:0;return o}
  const o=keyAt(SHM_BORED,T);o.mimic=T>=46&&T<132?1:0;if(T>=44&&T<50||T>=128&&T<134)o.rip=2;return o}
 /* 撃破：輪郭が大きくゆらいで床に倒れ、平たい影になって、尾をたどって画面の外へ引きずられる。資料集の130Fを【撃破の長さ】へ縮める（ko2.js の koCore） */
 const SH_DOWN=KS([[0,{}],[6,{lean:-.3,hd:-.3,rip:3},'out'],[20,{flat:1,rip:1},'in'],[36,{flat:1}],[110,{flat:1,x:70},'in'],[130,{flat:1,x:70}]]),SH_DOWN_SRC=130;
 const downLen=e=>e.mid?P.koLenMid:P.koLenMob;
 function shDown(e,d){const T=Math.round(Math.max(0,d)*SH_DOWN_SRC/downLen(e)),o=keyAt(SH_DOWN,T);if(T<20)o.rip=2.5*(1-T/20);return o}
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
 /* 撃破の閃光は倒れはじめの10F後（ko2.js の影の F＝[10,16]）、高さは床から16画素（中ボスは1.25倍） */
 const SH_FLASH=10,SH_FLASH_Y=16;
 /* 居合の撃破の芯：最後の一撃の14F後に閃光、かけらは浸食の黒い粒（ko2.js の sm、F＝[14,16]） */
 const KOSM={frag:['#07050a','#16121c','#3a2e4a','#0e0a12'],smoke:['#120e16','#241c2c']},SM_FLASH=14,SM_FLASH_Y=16;
 /* からくりの撃破の芯：最後の一撃の8F後に閃光、かけらは木くずと真鍮の歯（3つに1つは歯車。ko2.js の dl、F＝[8,18]） */
 const KODL={frag:['#6a4a2e','#4a3220','#806428','#3a2818'],smoke:['#5a4630','#6e5a40'],gear:true},DL_FLASH=8,DL_FLASH_Y=18;
 const downOf=e=>!on(e)?null:isGK(e)?{len:DG_DOWN_LEN,flash:DG_FLASH,y:DG_FLASH_Y,mat:KODG}:e.kind==='shade'?{len:downLen(e),flash:SH_FLASH,y:SH_FLASH_Y,mat:KOSH}:e.kind==='samurai'?{len:downLen(e),flash:SM_FLASH,y:SM_FLASH_Y,mat:KOSM}:e.kind==='doll'?{len:downLen(e),flash:DL_FLASH,y:DL_FLASH_Y,mat:KODL}:e.kind==='imp'?{len:downLen(e),flash:IM_FLASH,y:IM_FLASH_Y,mat:KOIM}:isBR(e)?BOR.down(e):null;
 function koFx(e){const D=downOf(e);if(!G.ko||G.ko.down0==null||!D)return;const d=koDownD(),k=e.mid?1.25:1;koBurst([G.ko.ex,FLOOR-D.y*k],d-D.flash,e.mid?P.koFragMid:P.koFragMob,k,!!e.mid,D.mat)}
 /* 影の姿勢を1フレームに1回進める（門番の pose と同じ組み立て。撃破は T009 まで、倒れる前の姿勢のまま） */
 function shState(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;
  let key,T;
  if(G.ko){key='ko';T=G.ko.down0!=null?shDown(e,koDownD()):(R.prev||SH_IDLE(t))}
  else if(G.state==='enter'&&G.enter&&G.enter.rig){key='enter';T=shEnter(G.enter.t)}
  else if(e.broken){key='brk';T=SHBRK(t)}
  else if(G.state==='enemy'&&G.strikes&&G.strikes.length){key='atk';T=shAtkAt(e,G.et)}
  else if(G.bored&&G.state==='cmd'&&e===G.en){key='bored';T=shBored(e,t-G.bored.at)}
  else{key='idle';T=SH_IDLE(t)}
  if(key!==R.key){const old=R.key;R.key=key;R.from=R.prev;R.at=t;
   if(key==='brk'){R.dur=16;R.ez='s'}else if(old==='brk'){R.dur=5;R.ez='back'}else if(key==='idle'){R.dur=20;R.ez='io'}else{R.dur=6;R.ez='io'}}
  let posture=T;if(R.from&&t-R.at<R.dur&&key!=='ko'&&key!=='enter'){const u=ease[R.ez](cl01((t-R.at)/R.dur));posture=mixP(R.from,T,u)}
  /* 出現と撃破は資料集のキーのまま（弾かれ・斬られを重ねない）。横へすべる分は画面で動かす */
  if(key==='enter'||(key==='ko'&&G.ko.down0!=null)){R.sdx=(posture.x||0)*SHADE.k*(e.sc||1);posture=Object.assign({},posture,{x:0});R.prev=posture;R.posture=posture;return posture}
  R.sdx=0;
  if(G.state==='enemy'&&G.strikes){const ss=G.strikes.filter(isMain),last=ss[ss.length-1];for(const s of ss){if(s.done&&s.res==='parry'&&!R.seen.has(s)){R.seen.add(s);const kind=s===last?'b':'s';R.rx.push({at:t-Math.max(0,G.et-s.impact),kind,T:shPry(kind,shAtkAt(e,s.impact))})}}}
  R.rx=R.rx.filter(r=>t-r.at<STOP+60);
  for(const r of R.rx){const w=pryW(r,t-r.at);if(w>0)posture=mixP(posture,r.T,w)}
  /* 弾かれた側は横にだけ大きく震えて、だんだん小さく（ゲームの止まり12Fのあいだ） */
  for(const r of R.rx){const d=t-r.at;if(d>=0&&d<STOP){posture=Object.assign({},posture);posture.x=(posture.x||0)+((t&1)?1:-1)*(r.kind==='b'?2:1.4)*(1-d/STOP)}}
  /* やられ（sh_hurt）：刃の通った筋が細いすき間になり、上半分がずれて、ゆらいで閉じる。血も火花も押し下がりも無い。ブレイク中は輪郭が大きくゆらぐだけ（sh_rec） */
  if(e.hurt>0&&!R.lastHurt){const two=R.hurt.length&&t-R.hurt[R.hurt.length-1].at<30;R.hurt.push({at:t,two})}R.lastHurt=e.hurt;
  R.hurt=R.hurt.filter(h=>t-h.at<60);
  if(R.hurt.length){let A=0,Bk=0;for(const h of R.hurt){if(h.two)Bk=Math.max(Bk,kb(t-h.at,9));else A=Math.max(A,kb(t-h.at,6))}const m=Math.max(A,Bk);posture=Object.assign({},posture);
   if(key==='brk')posture.rip=Math.max(posture.rip||0,3*m);else{posture.cut=m>.15?(Bk>A?1.3:1):0;posture.rip=Math.max(posture.rip||0,2.2*m);posture.x=(posture.x||0)+2*A+3*Bk}}
  R.prev=posture;R.posture=posture;return posture}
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

 /* ---- 居合の剣士・居合のおかしら（design/v2/iai.js の SPEC.samurai・SPEC.samuraiM・SMV・smDraw。T010） ----
    2体とも居合の剣士の大きさ（k=.86）で描く。おかしらの1.25倍は、ゲームがキャンバスごと拡大する（EN の sc）ので、資料集の k=1.075 と同じ大きさになる。
    刀はいつも鞘の中（sw＝null）。抜くのは斬る一瞬だけ。合図は笠の下の目に出る（目は光らない暗い色）。刀を持つ右腕が黒い（浸食） */
 const W_KATA={len:20,w:1,col:'#c8ccd8',hi:'#ffffff',lo:'#6a7088',guard:'#2a2420',guardHi:'#6a5a40',grip:'#1a1420',gw:1.5};
 /* 覚悟の段：浸食が広がる段階。lv＝浸食の深さ（モブ0から、おかしらは+1） */
 const SMV={n:{lv:0,robe:['#3a4468','#5a6890','#1e2440']},r:{lv:1,robe:['#5a2a38','#80404e','#2e121c']},k:{lv:2,robe:['#26222e','#3e3848','#100e16']},v:{lv:3,robe:['#3a2458','#563880','#1c0e2e']}};
 const INK2=['#141018','#2a2234','#08060c'],SMEYE='#6a2a2a',SMEYE2='#7a2a4a',STRAW=['#7a6a48','#a08a5e','#3e3422'];
 const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],mul=(a,s)=>[a[0]*s,a[1]*s],norm=a=>{const l=Math.hypot(a[0],a[1])||1;return[a[0]/l,a[1]/l]};
 /* 着物の前垂れ（体の中に着る。rig.js の drawTorso の前垂れ） */
 function drawRobe(B,S,J){const k=S.k,L=-J.lean,h=J.hip,R=v=>add(h,rot([v[0],v[1]*(v[1]<0?(S.tk||PRO.tk):1)],L)),t=S.robe;
  B.poly([R([-4*k,-1*k]),R([4*k,-1*k]),R([3.5*k,t.len*k]),R([0,(t.len+1.5)*k]),R([-3.5*k,t.len*k])],t.col,t.hi,t.lo)}
 /* 鞘：腰から後ろ上へ。sa＝鞘の角度、notch＝刻みの数（おかしら）、notchHi＝なぞっている刻み */
 function smSheath(B,J,T,Q,S){const k=J.k,a=add(J.hip,[-1*k,1*k]),sa=Q.sa==null?-.37:Q.sa,b=add(a,dir(sa,19*k));
  B.thick(a,b,1.2*k,'#1e1418','#3a2a30','#0c0608');B.disc(...b,1*k,'#6a5a40','#8a7a58',OUT);
  for(let i=0;i<(S.notch||0);i++){const q=add(a,dir(sa,(6+i*1.2)*k));B.set(q[0],q[1]-1,(Q.notchHi!=null&&Math.abs(Q.notchHi-i)<.5)?'#d8c8a0':'#8a7a5e',2)}}
 /* 笠と顔。hat＝笠がはね上がって顔がのぞく（0〜1）、drop＝笠が落ちる */
 function smHead(B,R,k,T,Q){const lv=Q._lv||0,h=Q.hat||0;
  B.poly([R([-3.2*k,3.6*k]),R([3*k,3.6*k]),R([3.4*k,-.5*k]),R([-3.4*k,-.5*k])],'#2a2026','#4a3a40','#120a0e');
  if(h>.3){for(let i=0;i<3;i++)B.set(...R([(-2.6+i*.4)*k,(3.2-i*.9)*k]),INK2[0],2);B.line(...R([-2.8*k,2.6*k]),...R([-1*k,2.9*k]),'#8a4a4a')}
  const eyes=[[-2.6,1.2],[-1.2,1.2]];if(lv>=3)eyes.push([-1.9,2.4]);for(const e of eyes)B.set(...R([e[0]*k,e[1]*k]),lv>=3?SMEYE2:SMEYE,2);
  if(Q.drop>0)return;
  const tilt=-h*.6,lift=h*3,QT=v=>{const c=Math.cos(tilt),s=Math.sin(tilt);return R([v[0]*c-v[1]*s,v[0]*s+v[1]*c-lift*k])};
  B.poly([QT([-9.5*k,.2*k]),QT([-4*k,-2.6*k]),QT([.6*k,-5.4*k]),QT([5*k,-2.8*k]),QT([9*k,.2*k]),QT([0,-.6*k])],STRAW[0],STRAW[1],STRAW[2]);
  for(let x=-8;x<=8;x+=2)B.set(...QT([x*k,-.1*k]),STRAW[2],2);
  if(lv>=2)for(const x of[-9,-6.5,7.5])B.set(...QT([x*k,1*k]),STRAW[2],2)}
 function smHatOnFloor(B,x,y){const c=STRAW;for(let i=-8;i<=8;i++){B.set(x+i,y,c[i<-3?2:i<3?1:0],2);if(Math.abs(i)<6)B.set(x+i,y-1,c[i<0?1:0],2);if(Math.abs(i)<3)B.set(x+i,y-2,c[1],2)}B.set(x-9,y,OUT,2);B.set(x+9,y,OUT,2)}
 /* 柄（koi＝鯉口を切って刃が少し見える、grip＝柄を握っている） */
 function smHilt(B,J,Q){const k=J.k,a=add(J.hip,[-1*k,1*k]),sa=Q.sa==null?-.37:Q.sa;
  if(Q.sheath){const koi=Q.koi||0,u=Q.grip?norm(sub(J.hdF,a)):dir(sa+Math.PI,1),m=add(a,mul(u,koi*5*k)),g=add(m,mul(u,6*k));
   if(koi)B.thick(a,m,.9*k,'#d8dce8','#ffffff','#6a7088');B.thick(add(m,[-u[1]*1.6*k,u[0]*1.6*k]),add(m,[u[1]*1.6*k,-u[0]*1.6*k]),.8*k,'#2a2420','#6a5a40',OUT);B.thick(m,g,1*k,'#1a1420','#3a2a30',OUT)}}
 /* 浸食：刀を持つ右腕から広がる黒。光らない */
 function smInk(B,J,T,Q,S){smHilt(B,J,Q);const k=J.k,lv=(S.lvBase||0)+(Q._lv||0);
  B.thick(J.elF,J.hdF,1.6*k,INK2[0],INK2[1],INK2[2]);B.disc(J.hdF[0],J.hdF[1],1.7*k,INK2[0],INK2[1],INK2[2]);
  if(lv>=1){B.thick(J.shF,J.elF,1.5*k,INK2[0],INK2[1],INK2[2]);for(let i=0;i<4;i++){const t=i/4;B.set(lerp(J.shF[0],J.neck[0],t)+(i%2),lerp(J.shF[1],J.neck[1],t)-i,INK2[1],2)}}
  if(lv>=2)for(let j=0;j<3;j++){const s=add(J.shF,[j*1.5*k,1*k]);for(let i=0;i<5+j*2;i++)B.set(s[0]+i*.6*k+Math.sin(i+j)*.6,s[1]+i*1*k,INK2[(i+j)%2],2)}
  if(lv>=3){for(const e of[[.35,1],[.7,-1]]){const q=[lerp(J.elF[0],J.hdF[0],e[0]),lerp(J.elF[1],J.hdF[1],e[0])];B.set(q[0]+e[1],q[1],SMEYE2,2)}}}
 const SM_PAL=Object.assign({},PAL_GUARD,{trim:'#6a5030',trimHi:'#9a7a48',trimLo:'#3a2a18',glove:'#2a2026',under:'#22202c',underHi:'#34303e',underLo:'#121018',foot:'#2a2228',footHi:'#4a3e44'});
 const SAMU={k:.86,hk:1.2,lk:.92,pal:SM_PAL,helm:{type:'kasa'},robe:{len:12,col:'#3a4468',hi:'#5a6890',lo:'#1e2440'},w:W_KATA,lvBase:0,notch:0,
  pose:{ua:1.5,fa:1.75,sw:null,sheath:1,ua2:1.55,fa2:2.5,ff:-5,fb:5,cr:.8,lean:.04}};
 const SAMU_M=Object.assign({},SAMU,{lvBase:1,notch:9});
 /* 段の色で着物を塗りかえて描く（smDraw）。drop＝撃破で笠が落ちる */
 function smDraw(B,ox,oy,S0,posture,T,tint){const V=SMV[tint]||SMV.n,Q=Object.assign({},PDEF,S0.pose,posture,{_lv:V.lv});
  const S=Object.assign({},S0,{pal:Object.assign({},S0.pal,{arm:V.robe[0],armHi:V.robe[1],armLo:V.robe[2],chest:V.robe[0]}),robe:Object.assign({},S0.robe,{col:V.robe[0],hi:V.robe[1],lo:V.robe[2]}),
   sheath:(B2,J2,T2,P2)=>smSheath(B2,J2,T2,P2,S0),front:(B2,J2,T2,P2)=>smInk(B2,J2,T2,P2,S0)});
  const J=knight(B,ox,oy,S,Q,T);
  if(Q.drop>0){const f=Math.min(1,Q.drop),hx=lerp(J.head[0],J.head[0]+10,f),hy=lerp(J.head[1]-3,oy,Math.pow(f,1.6));
   if(f<1){const W2=new Buf(B.w,B.h);smHead(W2,v=>add([hx,hy],rot(v,f*1.4)),S.k*S.hk,T,Object.assign({},Q,{drop:0,hat:0}));for(let i=0;i<W2.c.length;i++)if(W2.c[i]&&(W2.c[i]===STRAW[0]||W2.c[i]===STRAW[1]||W2.c[i]===STRAW[2])){B.c[i]=W2.c[i];B.t[i]=2}}
   else smHatOnFloor(B,Math.round(hx),oy-1)}
  return J}
 /* 合図の場所：笠の下の目（iai.js の eyeAt） */
 const eyeAt=J=>add(J.head,[-2.4*J.k*1.2,1.2*J.k*1.2]);
 /* 立ち絵（sm_idle・smM_idle）：自然体。左手は鞘、右手は下げたまま。腰が96Fでゆっくり上下する */
 const SMI={ua:1.5,fa:1.75,sw:null,sheath:1,grip:0,koi:0,sa:-.37,ua2:1.55,fa2:2.5,ff:-5,fb:5,cr:.8,lean:.04,hd:0};
 const SM_IDLE=t=>Object.assign({},PDEF,SMI,{cr:SMI.cr+Math.sin(t*TAU/96)*.35});
 /* ---- 居合の技（iai.js の sm_iai・sm_kamae・sm_counter・smM_ni。T096）：資料集のキーを、ゲームの撃の時刻（構え始め・合図・当たり）に置き直す ----
    補間は資料集と同じ（行き先のキーの ease、角度もそのまま。頭上へ返す SMU は +2π で、刀を体の前に通す）。
    体が前へ出る分（x）はゲームの寄せ（lungeDist）にまかせ、骨組みでは動かさない（門番と同じ。手触りは変えない） */
 const SMK={ua:1.95,fa:1.55,sw:null,sheath:1,grip:1,sa:-.3,ua2:1.35,fa2:2.6,ff:-11,fb:8,cr:4,lean:.22,hd:.12};/* 居合の構え：腰を落として柄に手 */
 const SMR=Object.assign({},SMK,{cr:5.3,lean:.28,ff:-12,fb:9,koi:1});/* 返しの構え：さらに沈み、鯉口を切る（刃が見える） */
 const SMN={ua:2.15,fa:1.3,sw:null,sheath:1,grip:1,sa:-1.05,ua2:.25,fa2:-.35,ff:-13,fb:10,cr:6,lean:.36,hd:.2};/* 二の太刀の構え：さらに低く、左手で鞘を背中へ引き上げる */
 const SMS={ua:3.08,fa:3.12,sw:3.16,ua2:.6,fa2:.1,sheath:0,grip:0,sa:-.5,lean:.26,cr:4.6,ff:-14,fb:10,hd:.05};/* 一閃（抜いた瞬間＝当たり） */
 const SMF=Object.assign({},SMS,{ua:2.5,fa:2.05,sw:2.45,lean:.22,cr:4});/* 血振り */
 const SMU={ua:-2.2+TAU,fa:-1.95+TAU,sw:-1.55+TAU,ua2:-2.0+TAU,fa2:-1.7+TAU,sheath:0,lean:-.06,cr:3,ff:-13,fb:10,hd:-.05};/* 頭上へ返す（刀を前から上へ。背中側を回さない） */
 const SMD={ua:2.7,fa:2.45,sw:2.3,ua2:2.6,fa2:2.35,sheath:0,lean:.34,cr:4.8,ff:-14,fb:10};/* 唐竹（打ち下ろし） */
 const SMDF=Object.assign({},SMD,{ua:2.95,fa:2.9,sw:3.05,lean:.38,cr:5});/* 振り切り */
 const SMUP={ua:-2.45,fa:-2.75,sw:-2.0,ua2:.4,fa2:.8,sheath:0,lean:.0,cr:2.4,ff:-15,fb:11,grip:0};/* 返し斬り：抜きざまの斬り上げ */
 const SMUP2=Object.assign({},SMUP,{ua:-2.15,fa:-2.25,sw:-1.65});
 const SMF_UP=Object.assign({},SMF,{ua:SMF.ua-TAU,fa:SMF.fa-TAU,sw:SMF.sw-TAU});/* 斬り上げからの血振り（角度を同じ回りで続ける） */
 const SMBASE=Object.assign({},PDEF,SAMU.pose,{sheath:1,grip:0,koi:0,sa:-.37,hat:0,drop:0,notchHi:null,x:0});
 /* 撃の並びから、キー（ゲームの et の時刻）を作る。chin＝納刀（チン）の時刻 */
 function smKeys(){const ss=G.strikes.filter(isMain),ks=[];let last=0,chin=null;const put=(t,p,e)=>{t=Math.max(t,last);ks.push({t,p,e});last=t};
  const sink=(s,P0)=>{put(s.start+Math.max(1,Math.min(10,s.cue-s.start-2)),P0,'out')};
  for(let i=0;i<ss.length;i++){const s=ss[i],nx=ss[i+1],h=s.impact;
   if(s.counter){/* 返し斬り：受け流されて押され、合図までに深く沈みきり、抜きざまに斬り上げる（sm_counter） */
    put(s.start,Object.assign({},SMR,{lean:.12,cr:4.6}));put(s.cue,Object.assign({},SMR,{cr:6,lean:.34,ff:-14,fb:10}),'out');put(h-1,Object.assign({},SMR,{cr:6.1,lean:.36,ff:-14,fb:10}));
    put(h,SMUP,'snap');put(h+4,SMUP2,'out');put(h+34,SMUP2);put(h+48,SMF_UP,'io');put(h+56,Object.assign({},SMK,{grip:1}),'snap');chin=h+56;put(h+84,SMI,'io');continue}
   if(s.mv==='ni'){/* 二の太刀：鞘引きで止まり、一閃→斬った形で止め→頭上へ返して止め→打ち下ろし（smM_ni、RESPACE 後） */
    put(s.start,SMI);sink(s,SMN);put(h-1,SMN);put(h,SMS,'snap');put(h+3,SMS);put(h+7,SMU,'out');
    const h2=nx&&nx.mv==='ni2'?nx.impact:h+44;put(h2-3,SMU);put(h2,SMD,'in');put(h2+5,SMDF,'out');put(h2+27,SMDF);put(h2+37,SMF,'io');put(h2+49,Object.assign({},SMK,{grip:1}),'snap');chin=h2+49;put(h2+87,SMI,'io');i++;continue}
   /* 居合：腰を落として柄に手をかけて止まり、目が光ってから一閃。斬ったまま残心→血振り→チンと納める（sm_iai） */
   put(s.start,SMI);sink(s,SMK);put(h-1,Object.assign({},SMK,{cr:4.3}));put(h,SMS,'snap');put(h+24,SMS);put(h+30,SMF,'out');put(h+40,SMF);put(h+48,Object.assign({},SMK,{grip:1}),'snap');chin=h+48;put(h+56,SMK);put(h+82,SMI,'io')}
  return{ks,end:last,chin}}
 function smKeyAt(ks,T,keepX){let a=ks[0],b=null;for(const k of ks){if(k.t<=T)a=k;if(k.t>=T){b=k;break}}const A=Object.assign({},SMBASE,a.p);if(!b||b===a)return keepX?A:Object.assign(A,{x:0});
  const Bp=Object.assign({},SMBASE,b.p),u=EZ[b.e||'io'](cl01((T-a.t)/(b.t-a.t))),o={};for(const k in Bp)o[k]=typeof A[k]==='number'&&typeof Bp[k]==='number'?A[k]+(Bp[k]-A[k])*u:(u<.5?A[k]:Bp[k]);if(!keepX)o.x=0;return o}
 /* ---- 居合のパリィされ・ブレイク・やられ（iai.js の sm_pry・sm_brk・sm_rec・sm_hurt、smM_…。T011） ----
    パリィされ（knightKit）：小＝刀ごと腕がはね上がる（二の太刀の一太刀目。そのまま頭上へ返して二太刀目へ）／大＝刀ごと腕がはね上げられてのけぞり、笠がはね上がって顔がのぞく。
    ブレイク：居合返しで崩れる。抜き身の刀が床近くまで垂れ、鞘は腰からずれ、笠が傾いたまま肩で息をする。立て直しは一瞬で納刀（チン）して居合の構え。
    やられ：のけぞって笠がはね上がる。傷から出るのは血ではなく黒いもの（腕と同じ浸食） */
 function smPry(kind,hp){if(kind==='s')return{ua:hp.ua+.55,fa:hp.fa+1.2,sw:(hp.sw==null?3.16:hp.sw)+1.9,x:3,lean:(hp.lean||0)-.2,hd:-.15};
  return{ua:4.9,fa:5.4,sw:5.8,ua2:.6,fa2:.3,x:11,lean:-.4,hd:-.35,cr:1.5}}
 /* 刀の先が床に刺さらないように、剣の角度を上へ寄せる（parried.js の noStab） */
 function smNoStab(Q){for(let n=0;n<40;n++){const J=joints(OX,H,SAMU,Q),tp=add(J.hdF,dir(Q.sw,W_KATA.len*SAMU.k));if(tp[1]<=H-1)break;Q.sw+=Math.cos(Q.sw)<0?.06:-.06}return Q}
 const SMBRK=t=>smNoStab(Object.assign({},SMBASE,{x:2,ua:1.55,fa:1.75,sw:2.3+Math.sin(t*.05)*.05,sheath:0,grip:0,ua2:1.4,fa2:1.3,sa:-.6,lean:.26+Math.sin(t*TAU/40)*.03,hd:.45,cr:3.2+Math.sin(t*TAU/40)*.4,hat:.35}));
 const SMREC=Object.assign({},SMBASE,SMK,{grip:1,x:0});/* 立て直し：納刀して居合の構え */
 /* 傷からにじむ黒（hurt.js の ooze。血ではない） */
 function smOoze(B,c,d,n,cols){if(d<0||d>26)return;for(let i=0;i<n;i++){const h=hs(i,7),a=-2.6+h*2.2,v=.9+hs(i,3)*1.2,x=c[0]+Math.cos(a)*v*d*.9+3,y=c[1]+Math.sin(a)*v*d*.9+.05*d*d;if(y<H)B.set(x,y,cols[i%cols.length],4)}}
 /* ---- 居合の出現・ひまなとき・撃破（iai.js の sm_enter・smM_enter・sm_bored・smM_bored・sm_down・smM_down。T012） ----
    補間は資料集と同じ。腕を上げる動き（笠を上げる手・黒い手）は +2π の角度で、体の前を通す。横へ歩く分（x）は画面で動かす */
 const SMKS=a=>a.map(([t,p,e])=>({t,p:Object.assign({},SMI,p),e}));
 /* 出現：構えずに歩いてきて止まり、笠のふちを指で上げて値踏みし、下ろして待つ（130F） */
 const SM_ENTER=SMKS([[0,{x:44}],[48,{x:0},'lin'],[60,{}],[70,{ua:-2.6+TAU,fa:-1.0+TAU,hat:.45},'out'],[96,{ua:-2.6+TAU,fa:-1.0+TAU,hat:.45}],[106,{},'io'],[130,{}]]),SM_ENTER_LEN=130;
 function smEnter(T){const o=smKeyAt(SM_ENTER,T,true);if(T<48){const s=Math.sin(T*TAU/16);o.ff=-5+s*4;o.fb=5-s*4;o.cr=(o.cr||0)+Math.abs(s)*.6}return o}
 /* ひまなとき：居合の剣士は黒い右手を顔の前で握っては開いて眺め、肩を揺らして笑う（170F）。おかしらは鞘を傾けて刻みを一つずつなぞり、数え終えると主人公を見る（190F）。光らない */
 const SMB_H=v=>({ua:2.9,fa:v+TAU,hd:.25});
 const SM_BORED=SMKS([[0,{}],[24,{}],[36,Object.assign(SMB_H(-2.5),{lean:0}),'io'],[60,SMB_H(-2.2)],[70,SMB_H(-2.6)],[80,SMB_H(-2.2)],[120,SMB_H(-2.5)],[134,{},'io'],[170,{}]]);
 const SMM_CNT={sa:.15,ua2:1.9,fa2:1.2,hd:.45,lean:.12},SMM_LOOK={sa:.15,ua2:1.9,fa2:1.2,hd:-.05,lean:.06};
 const SMM_BORED=SMKS([[0,{}],[24,{}],[38,SMM_CNT,'io'],[120,SMM_CNT],[132,SMM_LOOK,'io'],[160,Object.assign({},SMM_LOOK,{lean:SMI.lean})],[176,{},'io'],[190,{}]]);
 function smBored(e,T){const M=e.key==='samuraiM',o=smKeyAt(M?SMM_BORED:SM_BORED,T,true);o.cr=(o.cr||0)+Math.sin(T*TAU/96)*.35;
  if(M)o.notchHi=T>=40&&T<120?Math.floor((T-40)/9):null;else if(T>=84&&T<120)o.cr+=((T>>2)&1)*.5;return o}
 /* 撃破：のけぞってひざをつき、笠が落ちる。右腕の黒が一気に全身へ広がり、下から崩れて消える。床には笠だけ。資料集の150Fを【撃破の長さ】へ縮める（ko2.js の koCore） */
 const SMKN={kn:1,lean:.35,hd:.35,ua:1.6,fa:1.5,ua2:1.4,fa2:1.6,x:4};
 const SM_DOWN=SMKS([[0,{}],[6,{lean:-.3,hd:-.3,x:4},'out'],[26,SMKN,'in'],[150,Object.assign({},SMKN,{lean:.38,hd:.42})]]),SM_DOWN_SRC=150;
 function smDown(e,d){const T=Math.round(Math.max(0,d)*SM_DOWN_SRC/downLen(e)),o=smKeyAt(SM_DOWN,T,true);o.drop=T<20?0:Math.min(1,(T-20)/14);return o}
 /* 黒が手から全身へ広がり（縮めた時刻の40F〜）、84F から下から崩れる。床に落ちた笠は残す（ko2.js が縮めずに渡す post と同じ時刻） */
 function smDownPost(B,J,d){const c=J.hdF;if(d<40||!c)return;const u=Math.min(1,(d-40)/30),Rr=u*40,v=d<84?0:Math.min(1,(d-84)/40),W2=B.w;
  for(let i=0;i<B.c.length;i++){const ty=B.t[i];if(ty!==1&&ty!==2)continue;const col=B.c[i];if((col===STRAW[0]||col===STRAW[1]||col===STRAW[2])&&i/W2>H-4)continue;const x=i%W2,y=i/W2|0,dd=Math.hypot(x-c[0],y-c[1]);
   if(dd<Rr+hs(x,y)*6){if(v>0&&hs(x*3,y*5)<v*1.7*(1.2-(H-y)/50)){B.c[i]=0;B.t[i]=0;continue}B.c[i]=(x+y)%3?INK2[0]:INK2[1]}}
  if(v>0)for(let i=0;i<14;i++){const h=hs(i,9),x=c[0]-14+h*30,y=H-2-((d-84)*.35+hs(9,i)*10)%18;if(hs(i,d>>3)<1-v*.6)B.set(x,y,INK2[1],5)}}
 /* 居合の姿勢を1フレームに1回進める。技のあとの残心・血振り・納刀は、敵の番が終わっても続けて見せる（返しの構えに入るときは、納刀までで切る） */
 function smState(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;
  let key,T;
  const has=G.strikes&&G.strikes.some(isMain);if(has&&R.skFor!==G.strikes){R.skFor=G.strikes;R.sm=smKeys()}
  /* 技の時刻：敵の番のあいだは G.et、番が終わったあとは G.et＋（番が終わってからのフレーム。G.eEnd は 21-enemy-turn.js が覚える） */
  const T0=!has?null:G.state==='enemy'?G.et:(G.state==='cmd'||G.state==='hero')&&G.eEnd!=null?G.et+(t-G.eEnd):null;R.curT=T0;
  if(G.ko){key='ko';T=G.ko.down0!=null?smDown(e,koDownD()):(R.prev||SM_IDLE(t))}
  else if(G.state==='enter'&&G.enter&&G.enter.rig){key='enter';T=smEnter(G.enter.t)}
  else if(e.broken){key='brk';T=SMBRK(t)}
  else if(T0!=null&&G.state==='enemy'){key='atk';T=smKeyAt(R.sm.ks,T0)}
  else if(R.recAt!=null&&t-R.recAt<30){key='rec';T=SMREC}
  else if(T0!=null&&T0<=(e.stance&&R.sm.chin!=null?R.sm.chin:R.sm.end)){key='atk';T=smKeyAt(R.sm.ks,T0)}
  else if(e.stance){key='stance';T=Object.assign({},SMBASE,SMR,{x:0})}
  else if(G.bored&&G.state==='cmd'&&e===G.en){key='bored';T=smBored(e,t-G.bored.at)}
  else{key='idle';T=SM_IDLE(t)}
  if(key!==R.key){const old=R.key;R.key=key;R.from=R.prev;R.at=t;
   if(key==='brk'){R.dur=16;R.ez='s'}else if(old==='brk'){R.dur=5;R.ez='back';if(key!=='ko'){R.recAt=t;key='rec';R.key='rec';T=SMREC}}else if(key==='stance'){R.dur=10;R.ez='io'}else if(key==='idle'){R.dur=20;R.ez='io'}else{R.dur=6;R.ez='io'}}
  /* 出現と撃破は資料集のキーのまま（弾かれ・斬られを重ねない）。横へ歩く・ずれる分は画面で動かす */
  if(key==='enter'||(key==='ko'&&G.ko.down0!=null)){R.sdx=(T.x||0)*SAMU.k*(e.sc||1);const o=Object.assign({},T,{x:0});R.chinD=null;R.downD=key==='ko'?koDownD():null;R.prev=o;R.posture=o;return o}
  R.sdx=0;R.downD=null;
  let posture=T;if(R.from&&t-R.at<R.dur&&key!=='atk'&&key!=='ko'&&key!=='bored'){posture=mixP(R.from,T,ease[R.ez](cl01((t-R.at)/R.dur)))}
  if(key==='stance')posture=Object.assign({},posture,{koi:cl01((t-R.at)/10)});
  if(key==='rec'&&t-R.recAt>=2)posture=Object.assign({},posture,{sheath:1,sw:null,grip:1,hat:0});
  /* パリィされた撃を拾う（最後の撃なら大） */
  if(G.state==='enemy'&&has){const ss=G.strikes.filter(isMain),last=ss[ss.length-1];for(const s of ss){if(s.done&&s.res==='parry'&&!R.seen.has(s)){R.seen.add(s);const kind=s===last?'b':'s';R.rx.push({at:t-Math.max(0,G.et-s.impact),kind,T:smPry(kind,smKeyAt(R.sm.ks,s.impact))})}}}
  R.rx=R.rx.filter(r=>t-r.at<STOP+60);
  if(key!=='ko'){for(const r of R.rx){const w=pryW(r,t-r.at);if(w>0)posture=mixP(posture,r.T,w)}
   /* 大のパリィされ：笠がはね上がって顔がのぞき、しばらくして下ろす */
   for(const r of R.rx){if(r.kind!=='b')continue;const d=t-r.at,hat=d<0?0:d<STOP?Math.min(1,(d+1)/4):Math.max(0,1-(d-STOP-14)/14);if(hat>0)posture=Object.assign({},posture,{hat:Math.max(posture.hat||0,hat)})}}
  /* 斬られた瞬間を拾う（30F以内の二太刀目は大きく） */
  if(e.hurt>0&&!R.lastHurt){const two=R.hurt.length&&t-R.hurt[R.hurt.length-1].at<30;R.hurt.push({at:t,two})}R.lastHurt=e.hurt;
  R.hurt=R.hurt.filter(h=>t-h.at<60);
  if(R.hurt.length&&key!=='ko'){let A=0,Bk=0;for(const h of R.hurt){if(h.two)Bk=Math.max(Bk,kb(t-h.at,9));else A=Math.max(A,kb(t-h.at,6))}const m=Math.max(A,Bk);posture=Object.assign({},posture);
   if(key==='brk'){posture.lean-=.2*A+.25*Bk;posture.x=(posture.x||0)+2*A+3*Bk}
   else{posture.lean=(posture.lean||0)-.25*A-.3*Bk;posture.x=(posture.x||0)+2*A+3*Bk;posture.hd=(posture.hd||0)-.2*m;posture.hat=Math.max(posture.hat||0,.5*m)}}
  R.chinD=key==='atk'&&R.sm&&R.sm.chin!=null?T0-R.sm.chin:key==='rec'?t-R.recAt-2:null;
  R.prev=posture;R.posture=posture;return posture}
 /* 納刀の「チン」：柄の口から左右へ広がる小さな弧（iai.js の chinRing。光らない灰） */
 function chinFx(B,J,d){if(d<0||d>12||!J.hip)return;const c=add(J.hip,[-1*J.k,1*J.k]);for(let q=0;q<2;q++){const r=2+d*1.1+q*3;for(let a=-.8;a<=.8;a+=.16){B.set(c[0]-Math.cos(a)*r,c[1]+Math.sin(a)*r,q?'#6a6278':'#d8dce8',4);B.set(c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r,q?'#6a6278':'#d8dce8',4)}}}
 /* ---- からくり人形・大からくり人形（design/v2/doll.js の SPEC.doll・SPEC.dollM・DLV・dlFig。T013） ----
    2体ともからくり人形の大きさ（k=.8）で描く。大からくり人形の1.25倍は、ゲームがキャンバスごと拡大する（EN の sc）ので、資料集の k=1 と同じ大きさになる。
    木と真鍮の人形。門番の兜をまねた木の面、背中にぜんまいの鍵、胸にランプ四つ（目盛りで合図ではない。光らせない）、空洞の腹に歯車。刃は光らない */
 const DLV={n:{wood:['#4a3020','#7a5434','#a07448','#c09060'],mask:['#5e4228','#9a7a52','#c4a272'],stain:0,eyes:0},
  r:{wood:['#4a2a1e','#7a4632','#9a6044','#b47a58'],mask:['#5e3a28','#94664c','#b88a66'],stain:1,eyes:0},
  k:{wood:['#1e1614','#3a2c24','#544034','#6a5444'],mask:['#2a201a','#4e3e30','#6a5644'],stain:2,eyes:1},
  v:{wood:['#1e1624','#3a2c44','#544060','#6a5478'],mask:['#2a2032','#4e3e5a','#6a5678'],stain:2,eyes:3}};
 /* 真鍮はくすませる（合図の金と分ける）。ランプは【ランプの消えた色】【ランプの灯った色】（大の2×2の左上だけ明るい） */
 const DLBR=['#4e3c18','#806428','#a88a40'],DLHOLE='#1a100c',DLLAMP=['#3a2418','#b8642c','#d88a48'],DLSTEEL=['#6a7084','#b4b8c4','#dcdfe6'],DLEYE='#7a3a50',DLMUD=['#140c18','#22142e','#3a2048'];
 const lerpP=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)];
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

 /* ===== 石なげ小鬼・小鬼のおかしら（design/v2/imp.js。T017） =====
    騎士の部品は使わない、小鬼だけの体（impFig）。約2頭身、猫背で腹が出て、腕が長く手が大きい。顔は1画素ずつ手で打ったドット絵（IMHEAD）。
    顔のドットを崩さないため、おかしら（1.25倍）はキャンバスを拡大せず、資料集と同じ k=.875 でそのまま描く（nat）。石は光らない */
 const IMV={n:{skin:['#34461e','#5e7a3a','#7e9a52','#9cb46a'],vein:0,eyes:0},r:{skin:['#4a2420','#8a4a3a','#aa6a52','#c4846a'],vein:1,eyes:0},
  k:{skin:['#1c1e1a','#3e4038','#5a5c52','#74766a'],vein:2,eyes:1},v:{skin:['#2a1c3a','#4e3a64','#6a5084','#8468a0'],vein:2,eyes:2}};
 const IMEYE='#cabe84',IMEYE2='#8a3a4a',IMTOOTH='#cfc6a6',IMMOUTH='#3a141a',IMTONGUE='#8a3a40',IMHAIR=['#d6caa4','#ece2c2','#a2967a'],IMSCAR='#a87a68',IMNAIL='#d8d0b4',
  ROCK=['#7a6e66','#a0948a','#463e3a'],ROCKHI='#cec4b6',SEAL=['#5e5a66','#807a8a','#33303a'],SEALG='#8a7030',
  IMRAG=['#5a4430','#7a6044','#2a1e14'],IMROPE='#9a8a64',IMNAVY=['#2e3a5e','#404e7a','#181e34'],IMNAVYG='#8a7030';
 const mixC=(a,b,t)=>{const A=[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)),Bc=[1,3,5].map(i=>parseInt(b.slice(i,i+2),16));return'#'+A.map((v,i)=>Math.round(v+(Bc[i]-v)*t).toString(16).padStart(2,'0')).join('')};
 /* 頭：記号は imp.js と同じ（x 黒の線／1〜4 肌／e 白目（にごった黄。光らない）／p 黒目／m 口の中／t 歯／n 耳の内側／o 舌／w u v 白い毛／s 古傷） */
 const IMHEAD={
  imp:{piv:[11,14],ctr:[8,7],
   face:["......xxxxx......","....xx443332x....","...x4433322221x..","...x433221222221x","..x4332212222221x",".x443333222222221x",".xx1111xx22222221x","..x1pee1122222221x","..xx1ee1122222221x",".x3x1122222222221x","x43x2222222222221x","x321x1xxxxx222221x",".x21xtmtmtx22221x.","..xx.xmmmtm1221x..","......x222221xx...",".......xxxxxx....."],
   ear:{at:[12,0],rows:["........xx",".......x4x","......x44x",".....x4n2x","....x4nn1x","...x3nn21x","..x3nn21x.",".x3nn21x..","x3nn21x...","x2221x....","xxxx......"]},
   earFlat:{at:[13,4],rows:["...xxxxx...","xxx44443xx.","x33nnnn21xx","x2211111x..","xxxxxxx...."]},
   mouth:{y:11,laugh:["x321xtmtmtx22221x",".x21xmmmmmx2221x.","..xx.xmoomt1221x.","......xt22221xx.."],o:["x321x1xxx1222221x",".x21xmmmx122221x.","..xx.xmmx11221x..","......x222221xx.."]},
   eye:[[4,7],[5,7],[6,7],[5,8],[6,8]],eyes:{wide:'epeee',shut:'xx1x2',daze:'xexxe'},
   vein:[[9,2],[10,3],[10,4],[11,5],[12,6]],third:[[7,3],[8,3]],more:[[[12,9],[13,9]],[[11,2],[12,2]]]},
  impM:{piv:[14,19],ctr:[11,9],front:15,
   face:["........xxxxxx........","......xx4443332x......",".....x44433322221x....","....x4433221111221x...","...x443322222222221x..","...x4332211111122221x.","..x43322222222222221x.",".xuuuuu43222222222221x","xuuwwwwwv22222222221x.",".xvwvwvvx12222222221x.","..xx1eeesx12222222221x.","...x1111x1s222222221x..","...x112222222222222x...","...x222222222222221x...","...x12222222222221x....","...xuuuuuuuuu12221x...","..xuuuuuuuuuuuuu221x","..xuuuwuuuuwuuuuw121x",".xuwwwwuwwwwwwwwv121x..",".xvxwvxwwvxwvxwvx1x....","....xwwvwwvwwvwwx1x....","....xwwvwwvwwvwx.......",".....xwvwwvwwvx........",".....xwvwwvwvx.........","......xvwwvwx..........","......xwvwvx...........",".......xvwx............"],
   ear:{at:[15,0],rows:["...........ww","..........xwx",".........x4nx","........x4n.x",".......x4nn1x","......x4nnn1x",".....x3nnn21x","....x3nnn21x.","...x3nnn21x..","..x3nn221x...",".x32n21x.....","x22221x......","xxxxx........"]},
   earFlat:{at:[16,6],rows:["...xxxxxxx....","xxx4444443xxww","x33nnnn.n21xx.","x22111111x....","xxxxxxxxx....."]},
   mouth:{y:19,laugh:[".xvxxmoomxxwvxwvx1x"],o:[".xvxwxmmxwxwvxwvx1x"]},
   eye:[[5,9],[6,9],[7,9],[5,10],[6,10]],eyes:{wide:'epeee',shut:'xx1x2',daze:'xexxe'},
   vein:[[12,2],[13,3],[14,4],[15,5],[16,6],[17,7]],third:[[9,4],[10,4]],more:[[[16,11],[17,11]],[[14,1],[15,1]]],beard:[9,26]}};
 function imGrid(Hd,Q){const g=Hd.face.map(r=>r.split(''));const put=(ox,oy,rows)=>rows.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='.')return;const Y=oy+y,X=ox+x;while(g.length<=Y)g.push([]);while(g[Y].length<=X)g[Y].push('.');g[Y][X]=c}));
  const ear=Q.ear>=.5?Hd.earFlat:Hd.ear;put(ear.at[0],ear.at[1],ear.rows);
  const g2=Q.grin||0;if(Q.ear>=.5)put(0,Hd.mouth.y,Hd.mouth.o);else if(g2>=.6)put(0,Hd.mouth.y,Hd.mouth.laugh);
  const es=Q.daze?'daze':(Q.ear>=.5||Q.ear<=-.5)?'wide':g2>=.9?'shut':null;if(es)Hd.eye.forEach(([x,y],i)=>{g[y][x]=Hd.eyes[es][i]});
  const at=(x,y)=>(g[y]&&g[y][x])||'.';return g.map((r,y)=>r.map((c,x)=>c==='x'&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>at(x+a,y+b)==='.')?'.':c))}
 function imStamp(B,Hd,Q,at,a,V,y0){y0=y0||0;const g=imGrid(Hd,Q),sk=V.skin,col={'1':sk[0],'2':sk[1],'3':sk[2],'4':sk[3],x:OUT,p:OUT,e:IMEYE,m:IMMOUTH,t:IMTOOTH,n:mixC(sk[0],'#9a4a4a',.45),o:IMTONGUE,w:IMHAIR[0],u:IMHAIR[1],v:IMHAIR[2],s:IMSCAR,k:sk[0]};
  const ax=Math.round(at[0]),ay=Math.round(at[1]),[px0,py0]=Hd.piv,c=Math.cos(a),sn=Math.sin(a),h=g.length,w=Math.max(...g.map(r=>r.length));
  const L2D=(lx,ly)=>{const dx=lx+.5-px0,dy=ly+.5-py0;return[ax+dx*c-dy*sn,ay+dx*sn+dy*c]};
  if(a===0){g.forEach((r,y)=>r.forEach((ch,x)=>{if(ch!=='.'&&y>=y0)B.set(ax+x-px0,ay+y-py0,col[ch],1)}))}
  else{const Rr=Math.hypot(w,h)+2;for(let Y=Math.floor(ay-Rr);Y<=ay+Rr;Y++)for(let X=Math.floor(ax-Rr);X<=ax+Rr;X++){const dx=X+.5-ax,dy=Y+.5-ay,lx=Math.floor(dx*c+dy*sn+px0),ly=Math.floor(-dx*sn+dy*c+py0);const ch=ly>=y0&&g[ly]&&g[ly][lx];if(ch&&ch!=='.')B.set(X,Y,col[ch],1)}}
  const put=(x,y,cc)=>{const d=L2D(x,y);B.set(Math.floor(d[0]),Math.floor(d[1]),cc,1)};
  if(y0)return{ctr:L2D(Hd.ctr[0],Hd.ctr[1]),L2D};
  /* 覚悟の段：頭に黒い筋、光らない目が増える */
  if(V.vein>=1)Hd.vein.forEach(([x,y])=>put(x,y,'#1a1220'));
  if(V.eyes>=1){put(Hd.third[0][0],Hd.third[0][1],IMEYE2);put(Hd.third[1][0],Hd.third[1][1],OUT)}
  if(V.eyes>=2)for(const e2 of Hd.more){put(e2[0][0],e2[0][1],IMEYE2);put(e2[1][0],e2[1][1],OUT)}
  return{ctr:L2D(Hd.ctr[0],Hd.ctr[1]),L2D}}
 /* 石：光らせず、ふちの明るい一点で数えやすくする。封印の石には閉じた門の紋章（くすんだ金）と爪で削った欠け */
 function rock(B,x,y,r,c){B.disc(x,y,r,(c||ROCK)[0],(c||ROCK)[1],(c||ROCK)[2]);if(!c&&r>=1.5)B.set(x-r*.45,y-r*.45,ROCKHI,1)}
 const BIGR=7.4,impRockR=k=>2.2*k/.7;
 function sealRock(B,x,y,r){rock(B,x,y,r,SEAL);for(let a=Math.PI;a<=Math.PI*2.01;a+=.3)B.set(x+Math.cos(a)*r*.5,y+Math.sin(a)*r*.5+r*.1,SEALG,2);B.line(x-r*.5,y+r*.12,x-r*.5,y+r*.5,SEALG);B.line(x+r*.5,y+r*.12,x+r*.5,y+r*.5,SEALG);B.line(x,y-r*.35,x,y+r*.5,SEALG);
  B.line(x+r*.35,y-r*.8,x+r*.75,y-r*.15,SEAL[2]);B.line(x+r*.42,y-r*.7,x+r*.8,y-r*.1,SEAL[2]);for(const[dx,dy]of[[-.3,-.6],[.6,.3],[-.7,.0]])B.set(x+r*dx,y+r*dy,SEAL[2],2)}
 function imArm(B,sh,el,hd,k,sk,front){const b=front?sk[1]:sk[0],h=front?sk[2]:sk[1],l=sk[0];
  B.thick(sh,el,1.05*k,b,h,l);B.thick(lerpP(el,hd,.1),lerpP(el,hd,.8),1.35*k,b,h,l);B.disc(el[0],el[1],1.25*k,b,h,l);imHand(B,el,hd,k,sk,front,true)}
 function imHand(B,el,hd,k,sk,front,arm){const b=front?sk[1]:sk[0],h=front?sk[2]:sk[1],l=sk[0];const u=[hd[0]-el[0],hd[1]-el[1]],L=Math.hypot(u[0],u[1])||1,d=[u[0]/L,u[1]/L],n=[-d[1],d[0]];B.disc(hd[0],hd[1],1.75*k,b,h,l);
  for(const s2 of[-1,0,1]){const p=[hd[0]+d[0]*2.2*k+n[0]*s2*1.3*k,hd[1]+d[1]*2.2*k+n[1]*s2*1.3*k];B.set(p[0],p[1],front||!arm?b:l,1);B.set(p[0]+d[0]*1.1,p[1]+d[1]*1.1,IMNAIL,1)}}
 function imLeg(B,hp,kn,ft,k,sk,front){const b=front?sk[1]:sk[0],h=front?sk[2]:sk[1],l=sk[0];
  B.thick(hp,kn,1.55*k,b,h,l);const an=[ft[0]+.5*k,ft[1]-1.6*k];B.thick(kn,an,1.05*k,b,h,l);B.disc(kn[0],kn[1],1.3*k,b,h,l);
  B.poly([[ft[0]-5.5*k,ft[1]],[ft[0]+2.2*k,ft[1]],[ft[0]+1.8*k,ft[1]-2.4*k],[ft[0]-1.6*k,ft[1]-2.2*k],[ft[0]-4.5*k,ft[1]-1.2*k]],b,h,l);
  for(const i of[0,1.6])B.set(ft[0]-5.8*k+i*k,ft[1]-.6,IMNAIL,1)}
 /* 背中側の封印の石（おかしら）と、手の石・お手玉・頭の上の大岩 */
 function impBehind(B,J,S,Q){if(S.big&&!(Q.bigUp>0)&&!Q.bigGone)sealRock(B,J.hip[0]+(14*J.k)+3+(Q.bigX||0),H-BIGR+.5,BIGR)}
 function impFront(B,J,S,Q,T){const k=J.k,rr=impRockR(k);
  if(Q.rF)rock(B,J.hdF[0]-1,J.hdF[1]-rr*.7,rr);if(Q.rB)rock(B,J.hdB[0],J.hdB[1]-rr*.7,rr);
  if(Q.jug>0&&Q.jn>0){const c=J.jc||[J.head[0]-13*k/.7,J.head[1]+1],per=Q.jugP||39,TJ=Q.jT!=null?Q.jT:T;for(let i=0;i<Q.jn;i++){const a=(TJ/per+i/3)*TAU;rock(B,c[0]+Math.cos(a)*4*k,c[1]+Math.sin(a)*7*k,rr)}}
  if(Q.bigUp&&J.big)sealRock(B,J.big[0],J.big[1],BIGR)}
 /* 描く順：封印の石→マント→奥の腕→奥の脚→胴（こぶ・腹・腰巻・袋）→手前の脚→（大岩なら手前の腕）→首と頭→あごひげ→手前の腕→ひげの手前側→石 */
 function imDraw(B,ox,oy,S,P0,T,tint){const Q=Object.assign({},PDEF,IMPOSE,P0);Q.cr=(Q.cr||0)*.62;
  const J=joints(ox,oy,S,Q);J.P=Q;const k=S.k,V=IMV[tint]||IMV.n,sk=V.skin,L=-J.lean,h=J.hip,R=v=>add(h,rot(v,L)),isM=!!S.big;
  impBehind(B,J,S,Q);
  if(isM){const w=Math.sin(T*.06)*1.2,top=[R([-1.5*k,-11.5*k]),R([3*k,-12*k]),R([7*k,-9*k]),R([(10.5+w*.5)*k,-2*k])],hem=[],n=6,x0=h[0]+(11+w)*k,x1=h[0]+.5*k;
   for(let i=0;i<=n;i++){const t2=i/n;hem.push([lerp(x0,x1,t2),oy-2-((i%2)?3.5*k:0)-t2*3*k])}B.poly([...top,...hem,R([0,-2*k])],IMNAVY[0],IMNAVY[1],IMNAVY[2]);
   for(let i=0;i<=24;i++){const u=i/24;if(hs(i,7)<.3)continue;const p=u<.5?lerpP(top[2],top[3],u*2):lerpP(top[3],hem[0],(u-.5)*2);B.set(p[0],p[1],IMNAVYG,2)}
   const m=R([7*k,-5*k]);for(let a2=Math.PI;a2<=Math.PI*1.55;a2+=.3)B.set(m[0]+Math.cos(a2)*2,m[1]+Math.sin(a2)*2,IMNAVYG,2);B.line(m[0]-2,m[1],m[0]-2,m[1]+2,IMNAVYG,2)}
  const hb=R([-1.8*k,-10.5*k]),HD=IMHEAD[isM?'impM':'imp'];let a=-Q.lean*.35-Q.hd;if(Math.abs(a)<.12)a=0;
  {const dx=HD.ctr[0]+.5-HD.piv[0],dy=HD.ctr[1]+.5-HD.piv[1];J.head=[Math.round(hb[0])+dx*Math.cos(a)-dy*Math.sin(a),Math.round(hb[1])+dx*Math.sin(a)+dy*Math.cos(a)]}
  if(Q.bigUp){const top=J.head[1]-HD.ctr[1]-1,c1=[J.head[0]+1,top-BIGR+3],c0=[J.hip[0]+(14*k)+3,oy-BIGR+.5],u=Math.min(1,Q.bigUp),e2=u*u*(3-2*u),c=[c0[0]+(c1[0]-c0[0])*e2,c0[1]+(c1[1]-c0[1])*e2];J.big=c;
   for(const[s2,sh,ky]of[[-1,J.shF,'F'],[1,J.shB,'B']]){const hd=[c[0]+s2*(BIGR-1),c[1]+2],d=Math.hypot(hd[0]-sh[0],hd[1]-sh[1]),Lr=Math.max(7*k,d/2+.6);J['hd'+ky]=hd;J['el'+ky]=ik(sh,hd,Lr,Lr,s2<0?1:-1)}}
  if(Q.jug>0&&Q.jn>0){const kk=k/.7,c=[J.head[0]-13*kk,J.head[1]+1],per=Q.jugP||39;J.jc=c;const bob=Math.sin((Q.jT!=null?Q.jT:T)/per*Math.PI*6)*1;for(const[s2,sh,ky]of[[-1,J.shF,'F'],[1,J.shB,'B']]){const hd=[c[0]+s2*3*k,c[1]+7*k+(s2<0?bob:-bob)],d=Math.hypot(hd[0]-sh[0],hd[1]-sh[1]),Lr=Math.max(7*k,d/2+.6);J['hd'+ky]=hd;J['el'+ky]=ik(sh,hd,Lr,Lr,1)}}
  imArm(B,J.shB,J.elB,J.hdB,k,sk,false);imLeg(B,J.hpB,J.kneeB,J.footB,k,sk,false);
  B.poly([R([-2.5*k,-9.5*k]),R([2.5*k,-10.5*k]),R([5*k,-6.5*k]),R([3.5*k,.5*k]),R([-2.5*k,.5*k]),R([-4.5*k,-4*k])],sk[1],sk[2],sk[0]);
  B.disc(...R([2.4*k,-8*k]),3.2*k,sk[1],sk[2],sk[0]);
  const bc=R([-2.2*k,-3.6*k]);B.disc(bc[0],bc[1],5.3*k,sk[1],sk[3],sk[0]);
  B.set(bc[0]-1,bc[1]+1,sk[0],1);for(let i=0;i<3;i++)B.set(...R([(-1+i*.9)*k,(-6.8+i*.2)*k]),sk[0],1);
  for(let i=0;i<3;i++)B.set(...R([(4.6-i*.3)*k,(-7-i*1.6)*k]),sk[3],1);
  const rg=[R([-4.6*k,-.8*k]),R([4*k,-1*k]),R([4.6*k,2.6*k]),R([3*k,1.8*k]),R([2*k,3.4*k]),R([.4*k,2.2*k]),R([-1*k,3.8*k]),R([-2.6*k,2.4*k]),R([-4.2*k,3*k])];
  B.poly(rg,IMRAG[0],IMRAG[1],IMRAG[2]);
  for(let i=0;i<=8;i++){const p=R([lerp(-4.6,4.2,i/8)*k,(-.9-(i%2)*.3)*k]);B.set(p[0],p[1],i%2?IMROPE:mixC(IMROPE,'#000000',.4),1)}
  if(!Q.noPouch){const pc=R([3.6*k,1.8*k]);B.disc(pc[0],pc[1],2.5*k,IMRAG[0],IMRAG[1],IMRAG[2]);B.line(pc[0]-1,pc[1]-2.2*k,pc[0]+1,pc[1]-2.2*k,IMROPE);B.set(pc[0]-1,pc[1]-2.6*k,ROCK[1],1);B.set(pc[0]+1,pc[1]-2.8*k,ROCK[0],1)}
  imLeg(B,J.hpF,J.kneeF,J.footF,k,sk,true);
  if(Q.bigUp)imArm(B,J.shF,J.elF,J.hdF,k,sk,true);
  B.thick(R([-.5*k,-9*k]),hb,1.6*k,sk[1],sk[2],sk[0]);
  const ST=imStamp(B,HD,Q,hb,a,V);J.head=ST.ctr;J.hb=hb;
  if(HD.beard){const kk=k/.7,c0=ST.L2D(HD.beard[0],HD.beard[1]-.5),sw=Math.sin(T*.07)*1+Q.lean*4,up=Q.ear>=.5?1:0;
   const end=[c0[0]+sw+(up?-5*kk:1.5*kk),c0[1]+(up?2:3.5)*kk],mid=[lerp(c0[0],end[0],.5)+(up?-2:1.2)*kk,lerp(c0[1],end[1],.5)];
   J.beard=[mid,end];J.beardDraw=()=>{B.tube(c0,mid,end,1.1*kk,.5*kk,IMHAIR[0],IMHAIR[1],IMHAIR[2],1);B.set(end[0],end[1]-1,IMROPE,1);B.set(end[0]+1,end[1]-1,IMROPE,1);B.disc(end[0]+.5,end[1]+1.4,1.2*kk,SEAL[0],SEAL[1],SEAL[2],1);B.set(end[0]+.5,end[1]+1.4,SEALG,1)}}
  if(Q.stroke>0&&J.beard){const b=ST.L2D(9,22.5+Math.sin(T*.22)*2.5),hd=[b[0]+1,b[1]],d=Math.hypot(hd[0]-J.shF[0],hd[1]-J.shF[1]),L2=Math.max(7*k,d/2+.6),u2=Math.min(1,Q.stroke);J.hdF=lerpP(J.hdF,hd,u2);J.elF=ik(J.shF,J.hdF,L2,L2,1)}
  if(!Q.bigUp)imArm(B,J.shF,J.elF,J.hdF,k,sk,true);
  if(HD.front){imStamp(B,HD,Q,hb,a,V,HD.front);if(J.beardDraw)J.beardDraw();if(Q.stroke>.5&&!Q.bigUp)imHand(B,J.elF,J.hdF,k,sk,true)}
  if(V.vein>=2){for(const[a2,b2]of[[J.shF,J.elF],[J.elF,J.hdF]])for(let i=0;i<4;i++)B.set(lerp(a2[0],b2[0],i/4)+(i%2),lerp(a2[1],b2[1],i/4),'#1a1220',2)}
  impFront(B,J,S,Q,T);
  return J}
 const IMPOSE={ua:2.0,fa:2.4,sw:null,ua2:1.5,fa2:2.0,ff:-6,fb:6,cr:2.4,lean:.16,hd:-.05};
 const IMP={k:.7,hk:2.05,lk:.5,tk:.66},IMP_M=Object.assign({},IMP,{k:.875,big:true});
 const IMBASE=Object.assign({},PDEF,IMPOSE,{x:0,ear:0,grin:0,rF:0,rB:0,jug:0,jn:0,bigUp:0,bigGone:0,bigX:0,daze:0,stroke:0});
 /* 立ち絵（im_idle・imM_idle）：息で腰がわずかに上下する（96F） */
 const imIdlePP=(Q,t)=>{Q.cr=(Q.cr||0)+Math.abs(Math.sin(t*Math.PI/48))*.5;return Q};
 const imIdle=t=>imIdlePP(Object.assign({},IMBASE),t);
 /* ---- 小鬼の技（imp.js の im_two・imM_three・imM_big。T102）：資料集のキーを、ゲームの撃の時刻（構え始め・ポイ・赤い光・当たり）に置き直す ----
    構えで数が分かる：両手に一つずつ＝二つ、お手玉＝三つ、封印の石を頭の上へ＝大きな岩。ポイの2F前に振りかぶり、ポイで投げる。
    ひざ（二つ投げ）とお手玉（三つ投げ）で、最初のポイの1拍前から拍をとる。手の石は投げたら減る */
 const IMW1={ua:-2.5,fa:-2.0,rF:1},IMW1J={ua:-2.5,fa:-2.0},IMR1={ua:-1.0,fa:-.55,rF:0,lean:.24},IMW2={ua2:-2.3,fa2:-1.9,rB:1},IMR2={ua2:-1.0,fa2:-.6,rB:0,lean:.24};
 const IM2={ua:1.6,fa:-.4,ua2:1.3,fa2:-.7,rF:1,rB:1,cr:3.2,lean:.12,grin:.6};/* 二つ投げ：両手に石を一つずつ */
 const IMJ={ua:2.6,fa:-2.3,ua2:2.4,fa2:-2.0,jug:1,jn:3,cr:2.6,lean:.02,hd:-.25,grin:.8};/* 三つ投げ：三つでお手玉 */
 const IMB={ua:-1.85,fa:-1.6,ua2:-1.4,fa2:-1.75,bigUp:1,cr:4.2,lean:-.04,ff:-8,fb:8,hd:-.1,grin:.2};/* 大きな岩：封印の石を頭の上へ */
 const IMBT={ua:2.5,fa:2.8,ua2:2.3,fa2:2.7,bigUp:0,cr:3,lean:.42,ff:-9,fb:7,grin:1};/* 投げつけたあと */
 const IMBIG_FLY=8;/* 大きな岩は、当たりの8F前に手を離れる（ゲームの BIG_FLY と同じ） */
 const imMain=s=>isMain(s)&&(s.lob||s.mv==='big');
 const IA=(...o)=>Object.assign({},...o);
 function imKeys(e){const ss=G.strikes.filter(imMain),ks=[];let last=0;const put=(t,p,ez)=>{t=Math.max(t,last);ks.push({t,p,e:ez});last=t};if(!ss.length)return{ks:[{t:0,p:{}}],ss,end:0};
  const s0=ss[0],L=ss[ss.length-1];
  if(s0.mv==='big'){const S=s0.start,Hh=s0.impact;put(S,{});put(S+10,IMB,'out');put(Hh-14,IMB);put(Hh-12,IA(IMB,{lean:-.2,cr:3.6}),'out');put(Hh-IMBIG_FLY,IMBT,'in');put(Hh-2,IMBT);put(Hh+22,IMBT);put(Hh+42,{},'io');put(Hh+62,{})}
  else if(s0.lob&&e.key==='impM'){const J0=IMJ;put(s0.start,{});put(s0.start+8,J0,'out');
   ss.forEach((s,i)=>{put(s.cue-2,IA(J0,IMW1J),'out');put(s.cue,IA(J0,IMR1),'in')});put(L.cue+16,{grin:1},'io');put(L.impact+30,{},'io')}
  else{put(s0.start,{});put(s0.start+8,IM2,'out');const a=ss[0],b=ss[1];put(a.cue-4,IM2);put(a.cue-2,IA(IM2,IMW1),'out');put(a.cue,IA(IM2,IMR1),'in');
   if(b){put(b.cue-4,IA(IM2,IMR1,IMW2),'out');put(b.cue-2,IA(IM2,IMR1,IMW2));put(b.cue,IA(IM2,IMR1,IMR2),'in')}put(L.cue+17,{grin:1},'io');put(L.impact+30,{},'io')}
  return{ks,ss,end:last}}
 function imKeyAt(ks,T){let a=ks[0],b=null;for(const k of ks){if(k.t<=T)a=k;if(k.t>=T){b=k;break}}const A=Object.assign({},IMBASE,a.p);if(!b||b===a)return A;
  const Bp=Object.assign({},IMBASE,b.p),u=EZ[b.e||'io'](cl01((T-a.t)/(b.t-a.t))),o={};for(const k in Bp)o[k]=typeof A[k]==='number'&&typeof Bp[k]==='number'?A[k]+(Bp[k]-A[k])*u:(u<.5?A[k]:Bp[k]);return o}
 /* 拍：二つ投げはひざで1拍、三つ投げはお手玉（石の数は投げるたびに減る）、大きな岩は重くてひざがふるえる */
 function imPP(Q,T,ss,M){const s0=ss[0];if(!s0||T<s0.start)return Q;
  if(s0.mv==='big'){if(T>=s0.start+10&&T<s0.impact-12){const q=(T>>1)&1;Q.x=(Q.x||0)+(q?.6:-.6);Q.cr=(Q.cr||0)+q*.5}if(T>=s0.impact-IMBIG_FLY)Q.bigGone=1;return Q}
  const B=s0.beats?s0.beats[0]:13,C=s0.cue;
  if(M){let n=0;for(const s of ss)if(T<s.cue)n++;Q.jn=n;if(!n)Q.jug=0;Q.jugP=3*B;Q.jT=T-(C-30)}
  else{if(T>=C-B&&T<C)Q.cr=(Q.cr||0)+Math.abs(Math.sin((T-(C-B))*Math.PI/B))*.9;if(T>=C)Q.rF=0;if(ss[1]&&T>=ss[1].cue)Q.rB=0}
  return Q}
 /* ---- 小鬼のパリィされ・ブレイク・やられ・撃破（imp.js の im_pry・imM_pry・imM_prybig・im_brk・im_rec・im_hurt・im_down。T018） ----
    弾かれるのは石。小鬼は、小＝びくっと首をすくめて目をむく、大（最後の一つ・大きな岩）＝両手を振り上げて地団駄（遊びをじゃまされた子ども） */
 function imPry(kind,hp){return kind==='s'?{ear:-1,hd:(hp.hd||0)-.25,x:(hp.x||0)+1,grin:0}:{ear:1,grin:0,ua:-2.6,fa:-2.3,ua2:-2.4,fa2:-2.1,lean:-.3,hd:-.3,cr:1}}
 /* ブレイク：しりもちをついて、後ろ手をつき、頭をふらふらさせて目を回す。袋から石がこぼれる */
 const IMBRK=t=>Object.assign({},IMBASE,{cr:7.5,lean:-.32+Math.sin(t*.1)*.04,ff:-12,fb:-3,ua:1.0,fa:.6,ua2:.8,fa2:.4,hd:.32+Math.sin(t*.13)*.12,ear:1,grin:0,x:2,daze:1});
 /* 撃破：飛び上がってひっくり返り、袋の石がころがり出る。体が足元の暗がりへ沈み、石だけが残る。資料集の140Fを【撃破の長さ】へ縮める */
 const IM_DOWN_SRC=140,IMDN={cr:7.5,lean:-.8,ff:-14,fb:-1,ua:-.6,fa:-.9,ua2:-.4,fa2:-.7,hd:.5,ear:1,daze:1};
 const IM_DOWN=[{t:0,p:{}},{t:6,p:{lift:6,ear:1,lean:-.3},e:'out'},{t:16,p:IMDN,e:'in'},{t:40,p:IA(IMDN,{ff:-12,fb:-3,ua:1.0,fa:.6,ua2:.8,fa2:.4,hd:.4})},{t:100,p:IA(IMDN,{lift:-62}),e:'in'},{t:140,p:IA(IMDN,{lift:-62})}];
 const imDownT=(e,d)=>Math.round(Math.max(0,d)*IM_DOWN_SRC/downLen(e));
 const KOIM={frag:['#5a5048','#3e3832','#8a7e70','#4a423a'],smoke:['#4a4038','#5e5248']},IM_FLASH=10,IM_FLASH_Y=12;
 function imState(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;const M=e.key==='impM';
  const has=G.strikes&&G.strikes.some(imMain);if(has&&R.skFor!==G.strikes){R.skFor=G.strikes;R.ik=imKeys(e)}
  const T0=!has?null:G.state==='enemy'?G.et:(G.state==='cmd'||G.state==='hero')&&G.eEnd!=null?G.et+(t-G.eEnd):null;R.curT=T0;
  let key,T;
  if(G.ko){key='ko';T=G.ko.down0!=null?imKeyAt(IM_DOWN,imDownT(e,koDownD())):(R.prev||imIdle(t))}
  else if(G.state==='enter'&&G.enter&&G.enter.rig){key='enter';T=imEnter(M,G.enter.t)}
  else if(e.broken){key='brk';T=IMBRK(t)}
  else if(R.recAt!=null&&t-R.recAt<12){key='rec';T=IA(imIdle(t),{grin:.4})}
  else if(T0!=null&&(G.state==='enemy'||T0<=R.ik.end)){key='atk';T=imPP(imKeyAt(R.ik.ks,T0),T0,R.ik.ss,M)}
  else if(G.bored&&G.state==='cmd'&&e===G.en){key='bored';T=imBored(M,t-G.bored.at)}
  else{key='idle';T=imIdle(t)}
  if(key!==R.key){const old=R.key;R.key=key;R.from=R.prev;R.at=t;
   if(key==='brk'){R.dur=16;R.ez='io';R.brkAt=t}else if(old==='brk'&&key!=='ko'){/* 立て直し：ぴょんと飛び起きて身構える（少し低くしゃがみすぎてから収まる） */R.dur=4;R.ez='back';R.recAt=t;key='rec';R.key='rec';T=IA(imIdle(t),{grin:.4})}else{R.dur=key==='idle'?20:6;R.ez='io'}}
  R.downD=key==='ko'&&G.ko.down0!=null?koDownD():null;if(R.downD!=null){R.prev=T;R.posture=T;return T}
  /* 出現は資料集のキーのまま。高さと横は画面の上でずらす */
  R.enterT=key==='enter'?G.enter.t:null;R.boredT=key==='bored'?t-G.bored.at:null;
  if(key==='enter'){R.sdx=Math.round((T.x||0)*(M?IMP_M:IMP).k);R.sdy=Math.round((T.lift||0)*(M?IMP_M:IMP).k);const o=IA(T,{x:0,lift:0});R.prev=o;R.posture=o;return o}R.sdx=0;R.sdy=0;
  let posture=T;if(R.from&&t-R.at<R.dur&&key!=='ko')posture=mixP(R.from,T,ease[R.ez](cl01((t-R.at)/R.dur)));
  if(key==='atk'||key==='bored'){for(const k of['jn','jug','jugP','jT','rF','rB','bigUp','bigGone','stroke'])if(T[k]!=null)posture[k]=T[k]}
  if(key==='brk'||key==='rec'){posture.daze=key==='brk'?1:0;posture.ear=key==='brk'?1:posture.ear}
  /* パリィされた撃を拾う（最後の撃なら大） */
  if(G.state==='enemy'&&has){const ss=G.strikes.filter(imMain),last=ss[ss.length-1];for(const s of ss){if(s.done&&s.res==='parry'&&!R.seen.has(s)){R.seen.add(s);const kind=s===last?'b':'s';
   R.rx.push({at:t-Math.max(0,G.et-s.impact),kind,T:imPry(kind,imPP(imKeyAt(R.ik.ks,s.impact),s.impact,R.ik.ss,M))})}}}
  R.rx=R.rx.filter(r=>t-r.at<STOP+60);
  if(key!=='ko'){for(const r of R.rx){const w=pryW(r,t-r.at);if(w>0){posture=mixP(posture,r.T,w);for(const k of['ear','grin'])if(w>.5)posture[k]=r.T[k]}}
   for(const r of R.rx){const d=t-r.at;if(d>=0&&d<STOP){posture=Object.assign({},posture);posture.x=(posture.x||0)+((t&1)?1:-1)*(r.kind==='b'?2:1.4)*(1-d/STOP)}
    /* 大：地団駄（4Fごとに足を踏みかえる） */const q=d-STOP;if(r.kind==='b'&&q>=0&&q<36&&key!=='brk'){const s2=(q>>2)&1;posture.ff=s2?-9:-5;posture.fb=s2?3:7;posture.cr=(posture.cr||0)+s2*.8}}}
  /* やられ：ぎゃっと飛び上がって耳を寝かせ、着地するとまたにやける（こりない）。ブレイク中は、頭をのけぞらせるだけ */
  if(e.hurt>0&&!R.lastHurt){const two=R.hurt.length&&t-R.hurt[R.hurt.length-1].at<30;R.hurt.push({at:t,two})}R.lastHurt=e.hurt;
  R.hurt=R.hurt.filter(h=>t-h.at<60);
  if(R.hurt.length&&key!=='ko'){let A=0,Bk=0;for(const h of R.hurt){if(h.two)Bk=Math.max(Bk,kb(t-h.at,9));else A=Math.max(A,kb(t-h.at,6))}const m=Math.max(A,Bk),lastH=t-R.hurt[R.hurt.length-1].at;posture=Object.assign({},posture);
   if(key==='brk'){posture.hd=(posture.hd||0)-.4*m;posture.ear=1}
   else{posture.lift=(posture.lift||0)+4*m;posture.ear=m>.3?1:0;posture.grin=m>.3?0:(lastH>=12?1:posture.grin);posture.lean=(posture.lean||0)-.25*m;posture.x=(posture.x||0)+2*A+3*Bk}}
  R.prev=posture;R.posture=posture;return posture}
 /* ブレイクで袋からこぼれた石（崩れてから20F後、腰の前の床に三つ） */
 function imSpill(B,J,R,t){if(R.key!=='brk'||R.brkAt==null||t-R.brkAt<20)return;for(let i=0;i<3;i++)rock(B,J.hip[0]+8+i*4,H-2,impRockR(J.k)*.8)}
 /* 撃破の後味：体が沈むあいだに足元へ暗がりが広がり、袋の石がころがり出て、石だけが残る（資料集の時刻で） */
 function imDownPost(B,J,e,d){const T=imDownT(e,d),k=J.k;
  for(let i=0;i<B.c.length;i++){const y=i/W|0;if(y>=H-0&&(B.t[i]===1||B.t[i]===2||B.t[i]===3)){B.c[i]=0;B.t[i]=0}}
  if(T>=40){const u=Math.min(1,(T-40)/60),x0=J.hip[0];for(let dx=-14;dx<=14;dx++){if(Math.abs(dx)<14*Math.min(1,u*1.5)+2&&hs(dx,T>>3)<.8)B.set(x0+dx,H-1,'#0c0910',4)}}
  if(T>=16){if(R_IMROCK[e.key]==null||T<20)R_IMROCK[e.key]=J.hip[0];const hx=R_IMROCK[e.key],n=e.key==='impM'?3:2;for(let i=0;i<n;i++){const u=Math.min(1,(T-16)/20);rock(B,hx-6+i*7+u*(i-1)*6,H-2,impRockR(k)*.9)}}}
 const R_IMROCK={};
 /* 石を投げる手（imp.js の handF）：飛ぶ石は、ここから出る */
 function hand(e,x,y){const R=st(e);if(!R.J)render(e,'n');const J=R.J;return scr(add(J.hip,[-5*J.k,-20*J.k]),x,y)}
 /* お手玉の音の輪（imM_three の fx）：受けるたびに小さな輪。光らない */
 function imJugFx(B,J,ss,T){const s0=ss[0];if(!s0||!s0.lob||!J.sc)return;const Bt=s0.beats[0],c=add(J.sc,[-5*J.k,-18*J.k]);for(const s of[{cue:s0.cue-Bt},...ss]){const d=T-s.cue;if(d<0||d>=3)continue;const r=2+d*.9;for(let a=-.8;a<=.8;a+=.2){B.set(c[0]-Math.cos(a)*r,c[1]+Math.sin(a)*r,'#a8a0b0',4);B.set(c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r,'#a8a0b0',4)}}}
 /* ---- 小鬼の出現・ひまなとき（imp.js の im_enter・imM_enter・im_bored・imM_bored。T019）。光らない ----
    出現：小鬼は上の暗がりから飛び降りて、しゃがんで着地し、ケケケと肩をゆらして笑う（110F）。
    おかしらは封印の石を背中で引きずって歩いてきて、止まって石をぽんとたたき、にやりとする（110F）。
    高さ（lift）と横（x）は、キャンバスの外へ出るので画面の上でずらす（dx・dy） */
 const IM_ENTER_LEN=110,IM_BORED_LEN=150,IMM_BORED_LEN=210,IM_DROP=[18,26];
 const IMK=a=>a.map(([t,p,e])=>({t,p,e}));
 const IM_ENTER=IMK([[0,{lift:70,ua:-2.4,fa:-2.2,ua2:-2.2,fa2:-2.0,cr:0}],[18,{lift:0,ua:-2.4,fa:-2.2,ua2:-2.2,fa2:-2.0,cr:0},'in'],[22,{cr:6,lean:.3}],[30,{cr:1.5},'out'],[40,{grin:1}],[70,{grin:1}],[90,{},'io'],[110,{}]]);
 const IMM_ENTER=IMK([[0,{x:44,ua2:.4,fa2:.2,lean:.3}],[56,{x:0,ua2:.4,fa2:.2,lean:.3},'lin'],[60,{ua2:-.9,fa2:-1.5,lean:.1},'out'],[64,{ua2:.6,fa2:.1,lean:.2},'in'],[68,{grin:1},'io'],[110,{}]]);
 function imEnter(M,t){const Q=imKeyAt(M?IMM_ENTER:IM_ENTER,t);if(M&&t<56){const s=Math.sin(t*TAU/16);Q.ff=-6+s*3;Q.fb=6-s*3}if(t>=40&&t<70)Q.lean=(Q.lean||0)+((t>>2)&1)*.06;return Q}
 /* 着地の土ぼこり（小鬼） */
 function imEnterFx(B,J,t){if(t<IM_DROP[0]||t>=IM_DROP[1])return;for(let i=0;i<6;i++)B.set(J.footF[0]-6+i*3,H-1-((t+i)%2),'#6a6278',4)}
 const IM_BORED=IMK([[0,{}],[16,{}],[28,{ua:2.6,fa:2.2,lean:.45,cr:4,hd:.3},'io'],[44,{ua:2.6,fa:2.2,lean:.45,cr:4,hd:.3}],[56,{ua:-2.6,fa:-2.6,rF:1,lean:.05,hd:-.2},'io'],[84,{ua:-2.6,fa:-2.6,rF:1,lean:.05,hd:-.2}],[92,{ua:-1.2,fa:-.4,rF:0,lean:-.12,hd:-.35,grin:1},'out'],[120,{grin:1},'io'],[150,{}]]);
 const IMM_BORED=IMK([[0,{}],[20,{}],[34,{ua2:.3,fa2:.15,hd:.7,lean:-.08},'io'],[130,{ua2:.3,fa2:.15,hd:.7,lean:-.08}],[144,{grin:1,stroke:1},'io'],[190,{grin:1,stroke:1}],[210,{}]]);
 function imBored(M,t){const Q=imIdlePP(imKeyAt(M?IMM_BORED:IM_BORED,t),t);
  if(M){if(t>=34&&t<130)Q.fa2=.15+Math.sin(t*.8)*.25}else{Q.rF=t>=44&&t<92?1:0;if(t>=92&&t<120)Q.cr+=((t>>2)&1)*.6}return Q}
 /* 小鬼：後ろへぽいと放った小石／おかしら：封印の石から飛ぶ石くず */
 function imBoredFx(B,J,M,t){if(!M){if(t>=92&&t<130){const d=t-92;rock(B,J.head[0]+4+d*1.6,J.head[1]-6-d*1.2+d*d*.09,1.6)}return}
  if(t>=36&&t<130&&(t%6)<2){const c=[J.hip[0]+12*J.k,H-9];for(let i=0;i<3;i++)B.set(c[0]+i-1,c[1]-((t+i)%3),ROCK[1],4)}}
 /* ---- 姿勢（moves.js・parried.js・hurt.js の門番） ---- */
 const BASE=Object.assign({},PDEF,{ua:1.75,fa:-.5,sw:-2.25,ua2:1.4,fa2:-2.5,sw2:-.85,ff:-6,fb:6});/* 交差の構え */
 const KNEEL=Object.assign({},BASE,{kn:1,lean:.35,ua:1.5,fa:1.7,sw:1.45,ua2:1.7,fa2:1.4,sw2:1.2,hd:.3});
 /* 後ろの腕（moves.js の g_two と同じ値）：BL＝剣を下げる、BU＝二撃目の構え（腕を後ろから頭上へ、剣は肩の後ろ）、BM＝振りの途中（頭上の前）、BS＝二撃目の当たり */
 const BL={ua2:.8,fa2:.9,sw2:1.35},BU={ua2:-1.55,fa2:-.95,sw2:-.45},BM={ua2:3.13,fa2:-2.65,sw2:-2.12},BS={ua2:1.55,fa2:1.95,sw2:2.5};
 const W1=Object.assign({},BASE,{ua:-2.4,fa:-1.6,sw:-1.2,x:4,cr:2},BL);/* 一撃目の構え：前の剣を頭上へ */
 const S1=Object.assign({},BASE,{ua:2.8,fa:2.6,sw:2.2,lean:.3},BL);/* 一撃目の当たり */
 const W2=Object.assign({},S1,BU,{lean:.2});/* 二撃目の構え：前の剣は下げたまま、後ろの剣を頭上へ（兜に腕を重ねない） */
 const M2=Object.assign({},S1,BM,{lean:.28});/* 二撃目の振りの途中：頭上を越えて前へ（近い回り道だと体の後ろを回ってしまうので、ここを通す） */
 const S2=Object.assign({},BASE,{ua:2.6,fa:2.4,sw:2.0,lean:.35},BS);/* 二撃目の当たり */
 const BRK=t=>Object.assign({},BASE,{ua:1.45,fa:1.75,sw:2.5+Math.sin(t*.05)*.05,ua2:1.25,fa2:.9,sw2:.75+Math.sin(t*.05+1)*.05,lean:.2,hd:.45+Math.sin(t*.09+1)*.06,cr:3.5+Math.sin(t*.09)*.6,x:2});/* 交差がほどけて、待つ */
 const IDLE=t=>Object.assign({},BASE,{cr:.5-.5*Math.cos(t/80*TAU)});/* 息で腰がわずかに上下する（80F） */
 /* ひまなとき（moves.js の g_bored）：剣先で床を二度叩き（34F・44F）、肩越しに背後の門をふり返り、構え直す。光らない。
    資料集と同じく角度もそのまま補間する（近い回り道にすると、剣が床へ下りる向きが逆になる） */
 const BTAP={sw:2.2,fa:2.4,cr:1},BTAP2={sw:2.0,fa:2.3,cr:1.2},BLOOK={hd:-.35,lean:-.12,x:3};
 const BORED=[[0,{}],[20,BTAP,'io'],[34,BTAP2],[38,BTAP],[44,BTAP2],[48,BTAP],[70,BLOOK,'io'],[120,BLOOK],[128,{hd:.05,cr:.6},'io'],[150,{},'io'],[200,{}]].map(([t,p,e])=>({t,p:Object.assign({},BASE,p),e}));
 const BORED_LEN=200,BORED_TAPS=[34,44];
 function boredPose(d){let a=BORED[0],b=null;for(const k of BORED){if(k.t<=d)a=k;if(k.t>=d){b=k;break}}if(!b||b===a)return Object.assign({},a.p);
  const u=ease[b.e||'io'](cl01((d-a.t)/(b.t-a.t))),o={};for(const k of new Set([...Object.keys(a.p),...Object.keys(b.p)])){const A=a.p[k]??PDEF[k]??0,Bv=b.p[k]??PDEF[k]??0;o[k]=typeof A==='number'&&typeof Bv==='number'?A+(Bv-A)*u:(u<.5?A:Bv)}return o}
 /* 床を叩いた跡：剣先の下で左右へ広がる灰の点（光らせない。白は叩いた瞬間の1点だけ） */
 function tapFx(B,x,d){for(const s0 of BORED_TAPS){const q=d-s0;if(q<0||q>6)continue;B.set(x-q,H-1,'#c8c0b4',4);B.set(x+q,H-1,'#c8c0b4',4);if(q<2)B.set(x,H-2,'#ffffff',4)}}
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

 /* 攻撃：構えて止まり、当たりの4F前から振る（番人系統の決まり）。当たったポーズで3F止まってから、次の構えか待機へ */
 const SWING=4,HOLD=3,RET=22,WIND=14;
 const isMain=s=>!s.fake&&!s.cx&&!s.ping;
 function afterHit(s,d,t){const SW=s.mv==='cut2'?S2:S1;return d<HOLD?SW:mixP(SW,IDLE(t),ease.io(cl01((d-HOLD)/RET)))}
 function attackPose(t){const ss=G.strikes.filter(isMain);let i=-1;for(let j=0;j<ss.length;j++)if(G.et>=ss[j].start)i=j;
  if(i<0)return IDLE(t);
  const s=ss[i],d=G.et-s.impact;if(d>=0)return afterHit(s,d,t);
  const prev=ss[i-1],from=prev?afterHit(prev,s.start-prev.impact,t):IDLE(t),WU=s.mv==='cut2'?W2:W1,SW=s.mv==='cut2'?S2:S1;
  if(G.et<s.impact-SWING){const span=Math.max(1,Math.min(WIND,s.cue>s.start?s.cue-s.start:s.impact-SWING-s.start-2));/* 間が短い連撃は合図が前の撃の最中に来るので、振る前に止まる2Fを残して構えへ移る */return mixP(from,WU,ease.out(cl01((G.et-s.start)/span)))}
  const u=ease.in(cl01((G.et-(s.impact-SWING))/SWING));if(s.mv==='cut2')return u<.5?mixP(WU,M2,u*2):mixP(M2,SW,(u-.5)*2);
  return mixP(WU,SW,u)}

 /* パリィされ（knightKit）：小＝連撃の途中、前の剣だけがはね上がる／大＝最後の一撃、二本の剣がこじ開けられて体ごとのけぞる */
 const STOP=12;
 function pryTarget(kind,which){const posture=which===2?S2:S1;
  if(kind==='s'){const T={ua:posture.ua+.55,fa:posture.fa+1.2,sw:posture.sw+1.9};return Object.assign(T,{x:(posture.x||0)+3,lean:(posture.lean||0)-.2,hd:-.15})}
  const T={ua2:4.9,fa2:5.4,sw2:5.8,ua:5.0,fa:5.5,sw:5.9};if(which!==2)Object.assign(T,{ua:4.9,fa:5.4,sw:5.8,ua2:.6,fa2:.3,sw2:.1});
  return Object.assign(T,{x:(posture.x||0)+11,lean:-.4,hd:-.35,cr:1.5})}
 function pryW(r,d){if(d<0)return 0;if(d<STOP)return Math.min(1,(d+1)/4);const e=d-STOP;if(r.kind==='s')return 1-ease.s(cl01(e/6));return e<10?1:1-ease.s(cl01((e-10)/18))}
 /* やられ（g_hurt）：体ごと押されるが、交差はほどかない。二太刀目で腰が落ちる */
 const kb=(a,dur)=>a<0?0:a<4?Math.sin(a/4*Math.PI/2):Math.exp(-(a-4)/dur);

 /* 敵ごとの姿勢の覚え。G.anim は戦いごとに0に戻るので、時計が戻ったら覚えを捨てる（T107。前の戦いの姿勢で固まらないように） */
 const R0=()=>({key:'',from:null,at:0,dur:1,ez:'io',prev:null,rx:[],seen:new WeakSet(),hurt:[],lastHurt:0,memo:-1,posture:null,J:null,img:{},last:-1});
 function st(e){const R=e._rig||(e._rig=R0()),t=G.anim;if(t<R.last)Object.assign(R,R0());R.last=t;return R}
 /* 1フレームに1回だけ姿勢を進める（同じフレームで何度呼ばれても同じ結果） */
 function pose(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;
  let key,T;
  const LD=isLD(e),L2=isL2(e);if(LD)ldAimAll();
  if(G.ko&&isGK(e)){key='ko';const k=gtKoT(R);T=mixP(R.koFrom||(R.koFrom=Object.assign({},R.prev||BASE)),DGDN,ease.out(cl01(k/30)))}/* 黒い門番（dg_down2。T088） */
  else if(G.ko&&L2){key='ko';T=ldK(L2DK,gtKoT(R))}/* 暗い門のぬし（l2_down。T088） */
  else if(G.ko){key='ko';const k=G.t-6;T=k<10?(R.prev||(LD?LDI(t):IDLE(t))):mixP(R.koFrom||(R.koFrom=Object.assign({},R.prev||(LD?LI:BASE))),LD?LKN:KNEEL,ease.out(cl01((k-10)/24)))}
  else if(e.broken){key='brk';T=L2?L2BRK(t):LD?LBRK(t):BRK(t)}
  else if(LD&&(T=ldLose(e,R,L2))){key='lose'}/* 打ち返しを受けて片ひざ（T127） */
  else if(G.state==='enemy'&&G.strikes&&(G.strikes.some(isMain)||(LD&&G.strikes.some(s=>s.fake)))){key='atk';T=isGK(e)?gkAtk(t):LD?ldAtk(t,L2):attackPose(t)}
  else if(L2&&G.state==='roar'){key='open';T=ldK(L2OP,30+Math.max(0,G.t-26)*70/54)}/* 形態の切りかわり：咆哮の26F（くらやみを解き放つ）から80Fまでに、l2_open の30〜100F */
  else if(LD&&!L2&&G.state==='roar'){key='kneelA';if(R.key!=='kneelA')R.rA=t;R.knK=t-R.rA;T=ldK(LKNK,R.knK)}/* 門のぬしが膝をつく（l_kneel。T088） */
  else if(G.state==='bintro'&&e.key==='samuraiB'){key='enter';T=ldK(GENKS,G.t)}/* 門番の登場（g_enter。T088） */
  else if(isGK(e)&&G.state==='enter'&&G.enter){key='enter';T=gkTurnPose(G.enter.t)}/* 黒い門番になる場面（dg_turn。T005） */
  else if(LD&&G.state==='enter'&&G.enter){key='enter';T=ldEnter(G.enter.t,L2?L2DI(t):LDI(t))}/* 門のぬしの登場（l_enter。T088） */
  else if(G.bored&&G.state==='cmd'&&e===G.en){key='bored';T=LD?ldBored(t-G.bored.at,L2):boredPose(t-G.bored.at)}
  else if(LD&&!L2&&!e.tn&&G.state!=='enemy'){key='plant';T=LPL(t)}
  else if(L2&&!e.bFirst&&G.state!=='enemy'){key='threat';T=L2TH(t)}/* 第二形態の最初の番まで：扉を開いて立つ *//* 戦う前の番人の姿：最初の番まで、鍵を床に突いて立つ */
  else{key='idle';T=isGK(e)?DGI(t):L2?L2DI(t):LD?LDI(t):IDLE(t)}
  if(key!=='ko')R.koFrom=null;
  if(key!==R.key){const old=R.key;R.key=key;R.from=R.prev;R.at=t;
   if(key==='brk'){R.dur=16;R.ez='s'}else if(old==='brk'){R.dur=5;R.ez='back'}else if(key==='idle'||old==='lose'){R.dur=20;R.ez='io'}else{R.dur=6;R.ez='io'}}
  let posture=T;if(R.from&&t-R.at<R.dur&&key!=='ko'){const u=ease[R.ez](cl01((t-R.at)/R.dur));posture=mixP(R.from,T,u)}
  /* パリィされた撃を拾う（最後の撃なら大） */
  if(G.state==='enemy'&&G.strikes){const ss=G.strikes.filter(isMain),last=ss[ss.length-1];for(const s of ss){if(s.done&&s.res==='parry'&&!R.seen.has(s)&&!(LD&&(s.rally||s.crush||s.dmag))){/* 門のぬしの打ち合いは、はね返らずにぶつかり合う（T127） */R.seen.add(s);const which=s.mv==='cut2'?2:1,kind=s===last?'b':'s';R.rx.push({at:t-Math.max(0,G.et-s.impact),kind,which,T:LD?ldPry(kind,s,L2):pryTarget(kind,which)})}}}
  R.rx=R.rx.filter(r=>t-r.at<STOP+60);
  for(const r of R.rx){const w=pryW(r,t-r.at);if(w>0)posture=mixP(posture,r.T,w)}
  /* 斬られた瞬間を拾う（30F以内の二太刀目は大きく） */
  if(e.hurt>0&&!R.lastHurt){const two=R.hurt.length&&t-R.hurt[R.hurt.length-1].at<30;R.hurt.push({at:t,two})}R.lastHurt=e.hurt;
  R.hurt=R.hurt.filter(h=>t-h.at<60);
  for(const h of R.hurt){const q=gtHurt(e,h),a=kb(t-h.at,q.d),o=q.o;posture=Object.assign({},posture);for(const k in o)posture[k]=(posture[k]||0)+o[k]*a;if(q.tr&&t-h.at>8&&t-h.at<40)posture.x+=t%5<2?.8:0}
  if(isGK(e)&&key!=='enter')posture=Object.assign({},posture,{eyes:gkEyes()});
  if(LD&&key!=='plant'&&key!=='ko'&&key!=='open'&&key!=='kneelA')posture=ldLift(posture);
  if(e.key==='samuraiB'){R.sdx=key==='enter'?(posture.x||0)*GATE.k:0;if(key==='enter')posture=Object.assign({},posture,{x:0})}
  /* 背中の触手の伸び（ten）と目（eyeOn）。切りかわりでは一本ずつ広がる（l2_open の pp） */
  if(L2){posture=Object.assign({},posture);const q=key==='atk'&&l2Ten();if(q){posture.ten=q.ten;posture.eyeOn=q.eye}else if(key==='ko'){const u=Math.min(1,Math.max(0,(gtKoT(R)-30)/40));posture.ten=[-.8*u,-.8*u,-.8*u]}/* l2_down：触手が引っこむ */else if(key==='open'){const ot=30+Math.max(0,G.t-26)*70/54;posture.ten=[0,1,2].map(i=>Math.min(0,-.8+Math.max(0,(ot-70-i*8)/20)))}else posture.ten=null}
  R.prev=posture;R.posture=posture;return posture}

 /* ---- 黒い門番の立ち絵と技（moves.js の dg_idle・dg_sweep・dg_feint・dg_eyes。dg_two は門番の二連撃と同じ流れ。T084） ----
    時刻はゲームの撃（構え始め・合図・当たり、手元の触手のふりは紫の輪とふり）から決める。触手が主人公へ届くあいだは画面に描く（gkFx） */
 const isGK=e=>!!e&&e.key==='gateK';
 /* 立ち絵（dg_idle）：門番と同じ構えで、わずかに前へかがみ、ゆっくり沈み（45Fで一往復）、23Fごとに小さく震える */
 const DGI=t=>{const u=.5-.5*Math.cos(t/45*TAU);return Object.assign({},BASE,{cr:u,lean:.08+.02*u,x:t%23<2?(t%2?1:-1):0})};
 const DGSW={cr:4,lean:-.1},DGSH={cr:4,lean:.2,x:-6};/* マントの触手払い：体を沈める／払う */
 const DGFE={ua:2.9,fa:3.0,sw:-1.5,x:-2};/* 手元の触手：手を前へ突き出す */
 const dgK=(ks,T,base)=>{let a=ks[0],b=null;for(const k of ks){if(k.t<=T)a=k;if(k.t>=T){b=k;break}}const A=Object.assign({},base,a.p);if(!b||b===a)return A;return mixP(A,Object.assign({},base,b.p),ease[b.e||'io'](cl01((T-a.t)/Math.max(1,b.t-a.t))))};
 const gkMain=()=>G.strikes.filter(isMain),gkFake=()=>G.strikes.find(s=>s.fake&&s.mv==='yank');
 function gkAtk(t){const T=G.et,I=DGI(t),ss=gkMain(),f=gkFake();
  if(f&&ss[0]&&T<ss[0].start)return dgK([{t:f.cue-16,p:{}},{t:f.cue,p:DGFE},{t:f.cue+20,p:DGFE},{t:f.fk+4,p:{},e:'io'}],T,I);
  const c=ss.find(s=>s.mv==='cape');if(c)return dgK([{t:c.start,p:{}},{t:c.cue,p:DGSW},{t:c.impact,p:DGSH,e:'in'},{t:c.impact+46,p:{}}],T,I);
  if(ss.some(s=>s.mv==='vlash'))return I;
  /* 鎖の拍（dg_beat。T033）：鎖の腕（後ろの腕）を肩の上へ振り上げ（U）、打つ8F前（一つ目は6F前）から振り下ろす（D）。4拍目は半歩前へ */
  const ch=ss.find(s=>s.mv==='chain');if(ch){const b=ch.beats.map(x=>ch.cue+x),h=ch.impact,U={ua2:-1.2,fa2:-.6},D={ua2:.6,fa2:1.4};
   return dgK([{t:ch.start,p:{}},{t:b[0]-6,p:U},{t:b[0],p:D,e:'in'},{t:b[1]-8,p:U},{t:b[1],p:D,e:'in'},{t:b[2]-8,p:U},{t:b[2],p:D,e:'in'},{t:h-6,p:D},{t:h,p:{ua2:.2,fa2:.3,lean:.2,x:-4},e:'in'},{t:h+18,p:{ua2:.2,fa2:.3}},{t:h+52,p:{}}],T,I)}
  return attackPose(t)}
 /* 兜の目：構えに入ると閉じ、予告のたびに一つずつ開く（目の数＝来る回数） */
 const gkEyes=()=>{if(G.state!=='enemy'||!G.strikes||!G.strikes.some(s=>s.mv==='vlash'))return 3;return(G.pings||[]).filter(p=>G.et>=p.t-4).length};
 /* 予告の小さな星（解錠のカチと同じ「見せる光」。予兆の星より小さい） */
 function ykStar(B,p,d){if(d<0||d>=8)return;const n=[2,3,3,2,2,1,1,1][d],x=Math.round(p[0]),y=Math.round(p[1]);B.set(x,y,'#ffffff',4);for(let i=1;i<n;i++){B.set(x+i,y,'#d8d0e8',4);B.set(x-i,y,'#d8d0e8',4);B.set(x,y+i,'#d8d0e8',4);B.set(x,y-i,'#d8d0e8',4)}}
 /* 兜の目→触手（dg_eyes）：目が開くとすそから一本のぞき（4F）、予告で先が小さく光る。三本そろうと全部うしろへ引いて止まり（予兆の10F前から8F）、当たる5F前からは画面に描く */
 function gkTents(B,J,R){R.gkT=[];if(G.state!=='enemy'||!G.strikes)return;const ss=gkMain().filter(s=>s.mv==='vlash');if(!ss.length)return;const T=G.et,k=J.k,pg=G.pings||[],back=ss[0].cue-10;
  ss.forEach((s,i)=>{const pe=pg[i]?pg[i].t:s.start,r=[J.hip[0]+6*k,J.hip[1]+(2+i*5)*k],tipB=[r[0]+11*k,r[1]-7*k];R.gkT[i]={r,tipB};if(T<pe-4||T>=s.impact-5)return;
   const pk=Math.min(1,(T-(pe-4))/4),bk=T<back?0:Math.min(1,(T-back)/8),tip0=[r[0]+6*k*pk,r[1]],tw=[lerp(tip0[0],tipB[0],bk),lerp(tip0[1],tipB[1],bk)],mid=[lerp(r[0]+2*k,r[0]+4*k,bk),lerp(r[1]-4*k,r[1]-10*k,bk)];
   tentacle(B,r,mid,tw,2*k,.5*k,true);ykStar(B,tip0,T-pe)})}
 /* 手元の触手（dg_feint）：紫の輪から12Fで手から触手がのびかけ、止まって16Fで引っこむ */
 function gkHand(B,J){if(G.state!=='enemy'||!G.strikes)return;const f=gkFake();if(!f)return;const d=G.et-f.cue;if(d<0||d>=28)return;const u=d<12?d/12:1-(d-12)/16,k=J.k;tentacle(B,J.hdF,add(J.hdF,[-8*u,-4]),add(J.hdF,[-24*u,2]),1.6*k,.4*k,true)}
 /* くらやみの吸い寄せ（moves.js の darkGather。禍々しい者）：合図の14F前から、黒いすじ（ふちはくすんだ灰）が刃へ吸い寄せられる */
 function gkGather(B,J,L){if(G.state!=='enemy'||!G.strikes)return;for(const s of L||gkMain()){if(s.mv!=='cut'&&s.mv!=='cut2'&&s.mv!=='reach'||s.nolight)continue;const d=s.cue-G.et;if(d<=0||d>14)continue;const tg=(s.mv==='cut2'?J.tip2:J.tip)||J.hdF,c=s.cue;
  for(let q=0;q<12;q++){const a=q*.52+c*.7,r=3+d*1.8+hs(q,c)*3,x=tg[0]+Math.cos(a)*r,y=tg[1]+Math.sin(a)*r*.8;B.line(x,y,x-Math.cos(a)*3,y-Math.sin(a)*2.4,INK.lo,4);B.set(x,y,q%3?'#4a4450':'#6a6470',4)}}}
 /* 画面に描くもの：主人公へ届く触手（兜の目・マントの払い）と、当たりで裂けて噴き出すくらやみ（darkBurst）。合図の場所を返す */
 function gkFx(e,x,y,v){const R=st(e);if(!R.J)render(e,'n');const J=R.J,S=p=>{const q=scr(p,x,y);return[q.x,q.y]};G.lordTip=null;if(G.state!=='enemy'||!G.strikes)return tip(e,x,y);
  const ss=gkMain(),cur=ss.find(s=>!s.done),T=G.et;
  ss.filter(s=>s.mv==='vlash').forEach((s,i)=>{const g=R.gkT&&R.gkT[i];if(!g)return;const d=T-s.impact;if(d<-5||d>12)return;/* 根元はすそだが、突くときの曲がり（根元から6画素下）が床にもぐらないよう、画面では床の8画素上までにする */const r0=S(g.r),r=[r0[0],Math.min(r0[1],FLOOR-8)];tentStab(s,r,S(g.tipB),[r[0]+2,r[1]+2],[HX+16,FLOOR-20],v,e,cur,2.2)});
  for(const s of ss){if(s.mv!=='cape')continue;const d=T-s.impact;if(d<-8||d>=12)continue;const r=S(add(J.hip,[6*J.k,8*J.k])),u=d<0?Math.min(1,(d+8)/8):1-d/12,E=[lerp(r[0],HX+14,u),lerp(r[1],FLOOR-4,u)];
   lordTent([r,[r[0]-4,FLOOR-3],[lerp(r[0],E[0],.6),FLOOR-3],E],2.4,1.2,v,e,30);if(s===cur)G.lordTip={x:Math.round(E[0]),y:Math.round(E[1])}}
  /* 当たりで主人公のところにくらやみが裂けて噴き出す（資料集の18F）。体ではなく効果なので、描くのは RIG.darkBurst（tests/soak.mjs は合図の星と同じく重なりの点検から外す） */
  /* 鎖の拍（T033）：鎖は後ろの手から。打ち跡は床に残るもの（drawFloorMarks） */
  for(const s of ss)if(s.mv==='chain')drawChainBeat(s,S(J.hdB),v,e,cur);drawFloorMarks();
  for(const s of ss){const d=T-s.impact;if(d<0||d>18)continue;RIG.darkBurst([HX+5,FLOOR-12],d,s.nth*7+(s.impact%97))}
  return G.lordTip||tip(e,x,y)}
 /* 禍々しい者（黒い門番など）の当たりで、主人公のところにくらやみが裂けて噴き出し、その中で赤い目が一瞬開く（design/v2/moves.js の darkBurst。T084）。
    d＝当たりからのフレーム（0〜18）。体ではなく効果なので、RIG.darkBurst として外から呼び分けられるようにする（tests/soak.mjs の「静かなときの重なり」の点検では、合図の星と同じく描かない）。床より下には描かない */
 function darkBurst(c,d,seed){const dot=(x,y,col)=>{if(y<FLOOR)px(Math.round(x),Math.round(y),col)},LO='#0c0614';
  for(let q=0;q<7;q++){const a=-3.0+q*.55+hs(q,seed)*.3,L=Math.min(1,(d+1)/3)*(12+hs(seed,q)*10)*(d<11?1:1-(d-11)/7),bend=Math.sin(d*.4+q)*.6;let p=c;for(let k=0;k<L;k+=1){const aa=a+bend*k/L,np=[p[0]+Math.cos(aa),p[1]+Math.sin(aa)*.85],th=k<L*.5?2:1;for(let o=0;o<th;o++)dot(np[0],np[1]+o,LO);dot(np[0],np[1]-1,'#5a5460');if(k>L-2)dot(np[0],np[1],'#6a6470');p=np}}
  if(d>=3&&d<11){const e=[c[0]+5+(seed%3),c[1]-8-(seed%4)];for(let xx=-1;xx<=3;xx++)for(const yy of[-1,0,1])dot(e[0]+xx,e[1]+yy,LO);dot(e[0]+1,e[1],'#ff3050');dot(e[0]+2,e[1],'#ff9aa8')}}
 /* ---- 門のぬしの立ち絵と技（moves.js の l_idle・l_plant・l_seal・l_two・l_rev・l_feint。T085） ----
    値は資料集の最後のキー（RESPACE・COMBO・手首の直しを通したあと）。時刻はゲームの撃（構え始め・合図・当たり、ふりは紫の輪）から決める。
    赤い突き l_thrust と解錠は T031、打ち合いは T032 で入れる。それまで突き（thr）は l_thrust の形を、いまのゲームの時刻に置いて動かす。第二形態（form B）は T086 までいまの絵 */
 const isLD=e=>!!e&&e.key==='lord',isL2=e=>isLD(e)&&e.form==='B';/* 門のぬし（T085）と、第二形態の暗い門のぬし（T086） */
 const LDW=200,LDH=96,LOX=100;/* ぬしのキャンバス：鍵の大剣（36画素）を頭上に振り上げても、前へ突いても切れない大きさ。足元のまん中が LOX */
 const LI=Object.assign({},PDEF,{ua:1.8,fa:2.9,sw:-1.75,ua2:1.6,fa2:2.4,ff:-7,fb:7,cr:1.5,lean:.1});
 /* 立ち絵（l_idle・l_seal）：鍵の大剣を立て、120Fで一度ゆっくり沈む */
 const LDI=t=>{const u=.5-.5*Math.cos(t/120*TAU);return Object.assign({},LI,{cr:1.5+u})};
 /* 派生の立ち絵：鍵を床に突く（l_plant）。戦う前の番人の姿（最初の番まで） */
 const LPL=t=>{const u=.5-.5*Math.cos(t/120*TAU);return Object.assign({},LI,{ua:2.2,fa:1.3,sw:1.57,ua2:2.0,fa2:1.4,cr:1.5+u,lean:.05+.03*u})};
 /* 打ち下ろし（cut）とすくい上げ（cut2）：W＝構え（予兆の間は止まる）、S＝当たり、F＝振り切り。x は一撃目と二撃目で資料集のとおり変える */
 const LW_={down:{ua:4.383,fa:4.683,sw:-.7,lean:-.15,cr:2.5},up:{ua:1.9,fa:1.4,sw:-4.283,lean:.2,cr:4.2}};
 const LS_={down:{ua:1.9,fa:2.2,sw:-3.633,lean:.32,cr:3.6,ff:-13,fb:9},up:{ua:3.533,fa:3.383,sw:-2.3,lean:.05,cr:2.6,ff:-12,fb:9}};
 const LF_={down:{ua:1.65,fa:1.95,sw:-3.883,lean:.36,cr:4,ff:-13,fb:9},up:{ua:4.083,fa:3.983,sw:-1.75,lean:-.05,cr:2.2,ff:-12,fb:9}};
 /* 突きの当たりは、鍵の先を主人公の胸の高さ（足元から【門のぬしの突きの高さ】）へ向ける：資料集の姿勢のままだと、主人公より大きいぬしの鍵が主人公の頭の上を通るため。
    手首を折らずに腕ごと下げる（ldLift の逆）。突き・伸びる刃・解錠の当たりに使う */
 function ldAim(Q){Q=Object.assign({},Q);for(let n=0;n<60;n++){const J=joints(LOX,LDH,LORD,Object.assign({},LI,Q)),ty=J.hdF[1]+Math.sin(Q.sw)*W_KEY.len*LORD.k;if(ty>=LDH-P.posLordThrY)break;Q.ua-=.02;Q.fa-=.02;Q.sw-=.02}return Q}
 const LDP={ua:.2,fa:2.69,sw:-3.143,ua2:.3,fa2:2.89,x:8,lean:-.3,cr:6},LTH0={ua:3.1,fa:3.12,sw:-3.143,ua2:3,fa2:3.1,x:-22,lean:.25,cr:3,ff:-12};let LTH=null;/* 突き：深く引いて止まり、体ごと一突き */
 const LBK={ua:1.04,fa:.74,sw:-3.143,ua2:1.24,fa2:.84,x:4,lean:-.15,cr:2};/* 突きのフェイント：鍵を引くが、突かずに戻す */
 const LKN=Object.assign({},LI,{kn:1,lean:.3,ua:2.2,fa:1.3,sw:-4.713,ua2:2,fa2:1.4,hd:.4});/* 膝をつく（l_kneel。撃破は T088） */
 /* ブレイク（l_brk。parried.js の kBrk('lord',{bob:.8})）：鍵の先が床まで落ち、肩が落ちて頭が垂れる。90Fで一度ゆっくり息。剣先は床の上（ldLift）。T087 */
 const LBRK=t=>{const b=Math.sin(t*TAU/90);return Object.assign({},LI,{x:2,ua:1.5,fa:1.7,sw:2.3+Math.sin(t*.05)*.05,ua2:1.3,fa2:1.2,lean:.22+b*.03,hd:.42+b*.05,cr:3.5+b*.8})};
 const ldK=(ks,T)=>{let a=ks[0],b=null;for(const k of ks){if(k.t<=T)a=k;if(k.t>=T){b=k;break}}if(!b||b===a)return Object.assign({},a.p);return mixP(a.p,b.p,ease[b.e||'io'](cl01((T-a.t)/Math.max(1,b.t-a.t))))};
 const P_=(o,x)=>Object.assign({},LI,o,x==null?{}:{x});
 /* ふり（l_feint）：紫の輪で鍵を引いて止まり（16F）、6Fで突くふりをして止め、16Fで引き戻す */
 const ldFeint=(c,I,PB=P_)=>[{t:c-18,p:I},{t:c,p:PB(LBK)},{t:c+16,p:PB(LBK)},{t:c+22,p:PB(LBK,-2)},{t:c+38,p:PB(LBK)},{t:c+82,p:I}];
 /* 解錠（l_unlock。T031）：鍵を顔の前に立て（LKU）、カチとまわして見せ（LKT）、引いて止まり（LBK）、突き刺し（LUA）、刺したまま逆へひねり戻して止まり（LUR）、ひねる（LUT）。
    時刻はゲームの撃（予告のカチ二つ、三つの当たり）から決める。最後のひねりは半歩踏みこむ */
 const LKU={ua:2.4,fa:4.263,sw:-1.57,ua2:2.2,fa2:4.263,x:2,cr:1},LKT={ua:2.5,fa:4.883,sw:-.95,ua2:2.3,fa2:4.883,x:2,cr:1};
 const LUA0={ua:3.1,fa:9.403,sw:-3.143,ua2:3,fa2:9.383,x:-16,lean:.25,cr:3,ff:-12},LUR0=Object.assign({},LUA0,{fa:9.566,sw:-3.283}),LUT0=Object.assign({},LUA0,{fa:9.283,sw:-2.983,x:-20,lean:.37});let LUA,LUR,LUT,LUTZ,AIMV=null;
 /* 突きの姿勢を、いまの【門のぬしの突きの高さ】で作り直す（開発パネルで変えたら次の絵から効く） */
 function ldAimAll(){if(AIMV===P.posLordThrY)return;AIMV=P.posLordThrY;LTH=ldAim(LTH0);const d=Object.assign({},LUA0),a=ldAim(d),dd=a.ua-d.ua,sh=Q=>Object.assign({},Q,{ua:Q.ua+dd,fa:Q.fa+dd,sw:Q.sw+dd});LUA=a;LUR=sh(LUR0);LUT=sh(LUT0);LUTZ=Object.assign({},LUT,{x:-22});RLV=null;for(const k in LFR)delete LFR[k]}
 function ldUnl(ss,I){const pg=(G.pings||[]).filter(p=>p.yk==='tip'),c1=ss[0].cue,p2=pg[1]?pg[1].t:c1-6,p1=pg[0]?pg[0].t:p2-8,[a,b,c]=ss.map(s=>s.impact),t0=ss[0].start;
  const ks=[[t0,I],[Math.max(t0+1,p1-12),LKU,'out'],[p1-2,LKU],[p1,LKT,'in'],[p1+3,LKU],[p2-2,LKU],[p2,LKT,'in'],[p2+3,LKU],[c1,LBK],[a-4,LBK],[a,LUA,'in'],[a+3,LUA,'io'],[a+6,LUR]];
  if(b!=null)ks.push([b-4,LUR],[b,LUT,'in'],[b+3,LUT,'io'],[b+7,LUR]);
  const z=c??b??a;if(c!=null)ks.push([c-4,LUR,'io'],[c,LUTZ,'in']);ks.push([z+8,c!=null?LUTZ:b!=null?LUT:LUA],[z+14,LUA0,'io'],[z+36,LUA0],[z+60,I]);/* 最後の当たりのあとは、鍵を資料集の高さ（水平）へ上げてから戻る */
  return ks.filter((k,i)=>!i||k[0]>ks[i-1][0]).map(([t,p,e])=>({t,p:p===I?p:P_(p),e}))}
 /* ---- 暗い門のぬし（moves.js の lord2）：後ろの腕は触手なので、立ち姿の後ろの腕だけ変わる（L2I） ---- */
 const L2I=Object.assign({},LI,{ua2:1.0,fa2:1.4,cr:2,lean:.14,door:1});
 /* ブレイク（l2_brk）：鍵が床に落ち、触手の腕はだらりと垂れて、ときどき勝手にひくつく（T087） */
 const L2BRK=t=>Object.assign({},LBRK(t),{door:1,ua2:1.6+Math.sin(t*.07)*.15+(t%70<6?Math.sin(t%70)*.25:0),fa2:1.9});
 /* 立ち絵（l2_idle）：120Fで沈み、胸の扉がわずかに閉じる。派生（l2_threat）：扉を大きく開き、背中の触手を広げて立つ（第二形態の最初の番まで） */
 const L2DI=t=>{const u=.5-.5*Math.cos(t/120*TAU);return Object.assign({},L2I,{cr:1.5+1.5*u,door:1-.2*u})};
 const L2TH=t=>{const u=.5-.5*Math.cos(t/120*TAU);return Object.assign({},L2I,{door:1.5+.3*u,lean:-.15-.05*u,cr:1+u})};
 /* 形態の切りかわり（l2_open）：膝をついたまま扉を閉じ、立ち上がり、扉が開き、触手が一本ずつ広がる */
 const L2OP=[[0,{door:0,kn:1,lean:.3}],[30,{door:0,kn:1,lean:.3}],[60,{door:0,kn:0,lean:-.2,cr:0},'out'],[80,{door:1.2,lean:-.3,cr:0},'out'],[100,{door:1}]].map(([t,p,e])=>({t,p:Object.assign({},L2I,p),e}));
 /* ささやき（l2_dark）：鍵を振り上げて（L2UP）、ゆっくり振り下ろす（L2DN）。光らない技なので、最後の4Fで振る決まりの外 */
 const L2EXT=30;/* 伸びる刃で、鍵の先からのびるくらやみの長さ（l2_ext の fx）。伸びる刃は寄せない（drawEnemy の寄せが0） */
 const L2UP={ua:4.183,fa:4.983,sw:-.5,ua2:-1.9,fa2:-1.2,cr:2,x:3,lean:-.1},L2DN={ua:1.835,fa:2.195,sw:-3.593,ua2:-4.648,fa2:-4.088,x:-12,lean:.3,cr:3};
 /* 伸びる刃のふり（l2_extf）：鍵を引いて止まり（紫の輪）、突きかけて止め、引き戻す */
 const l2Feint=(c,I,PB)=>[{t:c-18,p:I},{t:c-2,p:PB(LBK)},{t:c+22,p:PB(LBK)},{t:c+34,p:PB(LBK,-2)},{t:c+52,p:PB(LBK)},{t:c+92,p:I}];
 /* 背中の触手（l2_back の pp）：予告で目が開き（白）、最後の予告の10F後に三本とも根元へ引いて止まり、当たりの6F前から伸びる */
 function l2Ten(){const T=G.et,ss=G.strikes.filter(s=>isMain(s)&&s.mv==='bk');if(!ss.length)return null;const pg=(G.pings||[]).filter(p=>p.yk==='bk'),back=pg.length?Math.max(...pg.map(p=>p.t))+10:0,ten=[0,0,0],eye=[0,0,0];
  for(const s of ss){const i=s.ten||0,d=T-s.impact,bk=T<back?0:-.45*Math.min(1,(T-back)/8);ten[i]=d<-6?bk:d<0?lerp(bk,1,(d+6)/6):d<10?1:Math.max(0,1-(d-10)/12)}
  for(const p of pg){const i=p.yi||0,s=ss.find(x=>(x.ten||0)===i);eye[i]=T>=p.t&&(!s||T<s.impact+10)?1:0}return{ten,eye}}
 function ldAtk(t,L2){const T=G.et,I=L2?L2DI(t):LDI(t),PB=L2?(o,x)=>Object.assign({},L2I,o,x==null?{}:{x}):P_,ss=G.strikes.filter(isMain),f=G.strikes.find(s=>s.fake),FK=f&&L2&&f.mv!=='thr'?l2Feint:ldFeint;
  {const dm=ss.find(s=>s.dmag);if(dm)return ldDm(T,dm,I)}/* くらやみのまほう（T111） */
  if(ss.some(s=>s.rally||s.crush))return ldRl(T,I,L2,ss);/* 打ち合い（T127） */
  if(f&&(!ss[0]||T<ss[0].start))return ldK(FK(f.cue,I,PB),T);
  if(ss.length&&ss.every(s=>s.mv==='bk'))return I;
  if(ss[0]&&ss[0].mv==='unl')return ldK(ldUnl(ss,I),T);
  /* 足元の溜まりから（l2_pool）：少し前へかがみ、腰を落として、溜まりを送り出したまま待つ */
  if(ss[0]&&ss[0].mv==='lpool'){const s=ss[0],h=s.impact,Q=PB({lean:.15,cr:3});return ldK([{t:s.start,p:I},{t:s.start+16,p:Q,e:'io'},{t:h+70,p:Q},{t:h+78,p:I,e:'io'}],T)}
  /* 門の向こうの指（l2_gate）：胸の扉を大きく開き、少しのけぞって、指が出てくるあいだ立っている */
  if(ss[0]&&ss[0].mv==='fing'){const pg=(G.pings||[]).filter(p=>p.yk==='fing'),b=(pg.length?pg[0].t:ss[0].start)-P.preLord2YkFing,l=ss[ss.length-1].impact,Q=PB({door:1.4,lean:-.2});return ldK([{t:b,p:I},{t:b+20,p:Q,e:'io'},{t:l+30,p:Q},{t:l+56,p:I,e:'io'}],T)}/* 背中の触手：体は立ったまま（触手の動きは l2Ten） */
  const ks=[];let prev=null,pk=null;
  ss.forEach((s,i)=>{const h=s.impact,mv=s.mv,dk=L2&&s.nolight,th=mv==='thr',base=i?pk:I;let W,S,sw,wt;
   /* 腕の触手（l2_arm）：触手の腕を後ろへしならせて止まり、最後の4Fでのばす。三連の三撃目は、剣を振り切った姿のまま触手だけ */
   if(mv==='arm'){W=Object.assign({},base,{ua2:-.4,fa2:-.9});S=Object.assign({},base,{ua2:-3.283,fa2:-3.183,lean:i?(base.lean||0)+.26:.26,x:(base.x||0)-4});sw=4;wt=s.cue}
   /* 伸びる刃（l2_ext）：鍵を引いて止まり、合図のあと最後の4Fで突く。刃先からくらやみがのびる（ldFx） */
   else if(mv==='reach'){W=PB(LBK);S=PB(LTH,-4);sw=4;wt=s.cue-2}
   /* 胸の口（l2_maw）：扉を開いて止まり、前へ出てかみつき、扉を閉じる */
   else if(mv==='maw'){W=Object.assign({},I,{door:1.6,lean:-.2});S=Object.assign({},I,{door:1.8,lean:.4,x:-14});sw=4;wt=s.cue-4}
   else if(dk){W=PB(L2UP);S=PB(L2DN);sw=26;wt=h-26}
   else{const kd=th?'th':mv==='cut2'?'up':'down';W=th?PB(LDP):PB(LW_[kd],i?(kd==='up'?-10:-8):(kd==='up'?2:4));S=th?PB(LTH):PB(LS_[kd],i?(kd==='up'?-14:-12):-12);sw=th?6:3;wt=th?s.cue-2:s.cue}
   if(!i){const from=f?ldK(FK(f.cue,I,PB),s.start):I;ks.push({t:s.start,p:from});if(dk)ks.push({t:h-40,p:I});ks.push({t:Math.min(h-sw-1,Math.max(s.start+2,wt)),p:W,e:dk?'io':'out'})}
   else{const hp=prev.impact,g=Math.max(2,Math.min(4,Math.floor((h-hp-6)/2)));ks.push({t:hp+3,p:pk});ks.push({t:Math.min(h-sw-1,hp+3+g),p:W,e:'out'})}
   if(!dk)ks.push({t:h-sw,p:W});ks.push({t:h,p:S,e:'in'});prev=s;pk=S;
   if(i===ss.length-1){
    if(mv==='arm'){ks.push({t:h+(i?30:16),p:S});ks.push({t:h+(i?62:56),p:I,e:'io'})}
    else if(mv==='reach'){ks.push({t:h+16,p:S});ks.push({t:h+64,p:I,e:'io'})}
    else if(mv==='maw'){ks.push({t:h+8,p:Object.assign({},S,{door:.6})});ks.push({t:h+62,p:I,e:'io'})}
    else if(dk){const F2=PB({ua:2.15,fa:2.65,sw:-3.033,ua2:-4.333,fa2:-3.633,x:-12,lean:.36,cr:3});ks.push({t:h+5,p:F2,e:'out'});ks.push({t:h+20,p:F2});ks.push({t:h+37,p:PB({ua:1.8,fa:2.9,sw:-2.45,ua2:-5.283,fa2:-4.883,cr:.6}),e:'io'});ks.push({t:h+50,p:I})}
    else if(th){/* 当たりで胸へ向けた鍵は、寄せが戻るあいだに資料集の高さ（水平）へ上げてから戻る */ks.push({t:h+8,p:S});ks.push({t:h+14,p:PB(LTH0),e:'io'});ks.push({t:h+26,p:PB(LTH0)});ks.push({t:h+64,p:I,e:'io'})}
    else{const kd=mv==='cut2'?'up':'down',F=PB(LF_[kd],S.x);ks.push({t:h+3,p:S});ks.push({t:h+8,p:F,e:'out'});ks.push({t:h+30,p:F});ks.push({t:h+56,p:I,e:'io'})}}});
  return ks.length?ldK(ks,T):I}
 /* ---- 打ち合い（T127。moves.js の l_r_* と l2_r_*）：撃の印 s.rk（js/09-rally.js の頭の説明）で構えと当たりを選ぶ。時刻はゲームの撃から決める。
    資料集の x は踏みこんだ位置（RX＝−14）からの値なので RX を引いて持つ（ゲームでは踏みこみは rallyW と寄せがする）。暗い門のぬしは、後ろの腕（触手）だけ L2X で変える */
 const RLX=p=>Object.assign({},p,{ua2:p.ua2!=null?p.ua2*.6+.6:1.0,fa2:1.4});
 const LRI={ua:2.2,fa:2.0,sw:2.6,ua2:2.0,fa2:2.0,x:0,cr:3,lean:.1},LOPEN={ua:-2.5,fa:-2.0,sw:.3,ua2:-2.3,fa2:-1.8,cr:3,lean:-.15,x:2},LDNO={ua:2.7,fa:2.6,sw:2.45,ua2:2.5,fa2:2.6,x:-12,lean:.3,cr:3},
  LOVR={ua:-2.75,fa:-2.75,sw:-1.55,ua2:-2.6,fa2:-2.6,cr:4.5,lean:-.22,x:4},LARC={ua:3.0,fa:2.6,sw:2.1,ua2:2.8,fa2:2.5,x:-6,lean:.4,ff:-12,fb:9,cr:5},
  LLO={ua:.9,fa:2.4,sw:3.0,ua2:.9,fa2:2.2,x:4,cr:4,lean:-.05},LJAB0={ua:3.1,fa:3.12,sw:3.14,ua2:3.0,fa2:3.1,x:-6,lean:.3,cr:3,ff:-12},
  LUPR={ua:-2.1,fa:-1.3,sw:-.5,ua2:-1.9,fa2:-1.2,cr:2,x:2,lean:-.1},LDNR=Object.assign({},LDNO,{x:-6}),LFH=Object.assign({},LUPR,{ua:.4,fa:.2,sw:1.6,x:-4,lean:.2}),
  LLOCK={ua:2.2,fa:.9,sw:2.35,ua2:2.0,fa2:.9,x:-4,lean:.42,cr:4.5,ff:-11,fb:9},LSHOVE={ua:2.9,fa:2.9,sw:2.0,ua2:2.8,fa2:2.8,x:8,lean:-.25,cr:2},
  LSPIN={ua:-2.4,fa:-1.0,sw:.6,ua2:-2.2,fa2:-1.0,x:10,cr:5.5,lean:-.35},LLAST={ua:2.9,fa:2.9,sw:2.6,ua2:2.8,fa2:2.8,x:-6,lean:.55,cr:6,ff:-14,fb:10},
  LSTAG={ua:1.0,fa:.2,sw:-.6,ua2:.8,fa2:.4,x:6,lean:-.45,cr:1},LSTAGK=Object.assign({},LSTAG,{kn:.8,lean:.2,ua:2.2,fa:1.3,sw:1.57,ua2:2.0,fa2:1.4,hd:.3}),LSIDE={ua:-.3,fa:-1.2,sw:.2,ua2:-.1,fa2:-1.0,x:6,cr:4,lean:-.2},
  LHW=Object.assign({},LDP,{x:12,ua2:.6,fa2:.4}),LTW=Object.assign({},LLO,{x:16});
 /* 突きの当たり（詰め・突きのフェイントの本物・重い合・くずし）は、鍵の先を主人公の胸へ向ける（ldAim）。突きのフェイントの止まりは、構えから本物へ3割（moves.js の tfe） */
 let LJAB,LHS,LCRH,LTF,RLV=null;
 function ldRlAim(){if(RLV===P.posLordThrY)return;RLV=P.posLordThrY;LJAB=ldAim(LJAB0);LHS=ldAim(Object.assign({},LJAB0,{x:-14}));LCRH=ldAim(Object.assign({},LJAB0,{sw:2.6,fa:2.4,x:-8}));LTF={};for(const k in LJAB)LTF[k]=typeof LJAB[k]==='number'&&typeof LTW[k]==='number'?lerp(LTW[k],LJAB[k],.3):LJAB[k]}
 /* 撃の印ごとの構え（W）・当たり（S）・振りの長さ（sw）・構えに入る時刻（wt。合図から） */
 function rlWS(s){ldRlAim();const r=s.crush?'crush':s.rk;
  if(r==='open')return{W:LOPEN,S:LDNO,sw:4,wt:0};
  if(r==='tame')return{W:LOVR,S:LARC,sw:2,wt:-12};
  if(r==='tsume')return{W:LLO,S:LJAB,sw:2,wt:-2};
  if(r==='feint')return{W:LUPR,S:LDNR,sw:2,wt:-4};
  if(r==='tfeint')return{W:LTW,S:LJAB,sw:2,wt:-4};
  if(r==='heavy')return{W:LHW,S:LHS,sw:2,wt:-2};
  if(r==='last')return{W:LSPIN,S:LLAST,sw:2,wt:-2};
  if(r==='crush')return{W:LSIDE,S:LCRH,sw:2,wt:-2};
  if(s.mv==='thr')return{W:LDP,S:LTH,sw:6,wt:-2};
  const up=s.mv==='cut2';return{W:Object.assign({},LW_[up?'up':'down'],{x:0}),S:Object.assign({},LS_[up?'up':'down'],{x:-6}),sw:3,wt:-6}}
 function ldRl(T,I,L2){const RP=o=>L2?Object.assign({},L2I,RLX(o)):P_(o),RI=RP(LRI),ss=G.strikes.filter(isMain),fk=G.strikes.filter(s=>s.fake);
  let ks=[],prev=null,pk=null;const at=(t,p,e)=>ks.push({t,p,e});
  ss.forEach((s,i)=>{const h=s.impact,hp=prev?prev.impact:null;
   /* くずし斬り（l_r_crush）：はね上げ（LUPR→LDNR）、鍵を横に低く引いて止まり（LSIDE）、赤く光って重い横薙ぎ。前の合の戻りは捨てる */
   if(s.crush){ks=ks.filter(k=>k.t<h-46);at(h-46,RP(LUPR));at(h-42,RP(LDNR),'in');at(h-34,RP(LDNR));at(h-26,RP(LSIDE),'out');at(h-2,RP(LSIDE));at(h,RP(LCRH),'in');at(h+24,RP(LCRH));at(h+64,I,'io');prev=s;pk=RP(LCRH);return}
   const q=rlWS(s);let W=RP(q.W),S=RP(q.S);
   /* 触手の合（l2_r_arm）：鍵は構えたまま、触手の腕を後ろへしならせて、横から巻きこむ */
   if(s.mv==='arm'){W=Object.assign({},RI,{ua2:-.4,fa2:-.9});S=Object.assign({},RI,{ua2:3.0,fa2:3.1})}
   if(i===0)at(s.start,I);
   else{at(hp+3,pk);
    /* 鍔迫り合い（l_r_lock）：かみ合ったまま押し合い（LLOCK）、構えの前に突き放す（LSHOVE） */
    if(s.lock){at(hp+8,RP(LLOCK),'out');at(s.start-6,RP(LLOCK));at(s.start,RP(LSHOVE),'out')}
    /* フェイント（l_r_feint・l_r_tfeint）：紫の輪で構え、振りかけて／突きかけて止め、引き戻す。本物はその構えから */
    const f=fk.find(x=>x.cue>hp&&x.cue<h);
    if(f){const c=f.cue,th=f.mv==='thr',FW=RP(th?LTW:LUPR),FH=RP(th?LTF:LFH);at(Math.max(hp+5,c-6),FW,'out');at(c+(th?8:4),FW);at(c+(th?14:10),FH,'in');at(c+(th?28:24),FH);at(c+(th?36:34),FW,'io')}}
   at(Math.min(h-q.sw-1,Math.max(i?hp+5:s.start+2,s.cue+q.wt)),W,'out');at(h-q.sw,W);at(h,S,'in');prev=s;pk=S;
   if(i===ss.length-1){
    /* 最後のひと振り（FINALE）：弾かれたら当たりの姿勢で止まり、打ち返しで斬れてからは負け方（ldLose）。当たったら戻る */
    if(s.rk==='last'&&s.res==='parry'){at(h+120,S)}
    else{at(h+8,S);at(h+30,s.rally?RI:S,'io');at(h+56,I,'io')}}});
  ks.sort((a,b)=>a.t-b.t);ks=ks.filter((k,i)=>!i||k.t>ks[i-1].t);
  return ks.length?ldK(ks,T):I}
 /* 打ち返しを受けたあと（FINALE の R・R2）：よろめいて（LSTAG）、鍵を床に突いて片ひざをつく（LSTAGK。資料集の R2 は鍵が後ろに上がったままなので、説明文のとおり鍵を前の床に突く形にした。腕は l_plant と同じ）。次の番が来るまで、ひざをついたまま */
 /* ---- 門の系統の出現と撃破（T088。moves.js の g_enter・l_enter・dg_down2・l_kneel・l2_down） ---- */
 /* 門番の登場（g_enter）：剣を下げて歩み出て（x は画面でずらす：RIG.dx）、二本の剣を振り上げ、目の前で打ち合わせて交差させる（72F でキン）。ボスの名乗り（bintro）の時刻に合わせる */
 const GEN0={ua:1.6,fa:1.8,sw:1.3,ua2:1.4,fa2:1.6,sw2:1.6},GENKS=[{t:0,p:Object.assign({},BASE,GEN0,{x:30})},{t:40,p:Object.assign({},BASE,GEN0,{x:10,cr:1})},{t:60,p:Object.assign({},BASE,{x:0,ua:-1.6,fa:-1.2,sw:-1.5,ua2:-1.3,fa2:-1.6,sw2:-1.4,cr:0})},{t:72,p:Object.assign({},BASE),e:'in'}];
 /* 門のぬしの登場（l_enter）：鎖を引きずって、一歩ずつ。前へ出るのはゲームの歩み（G.enter.dx）で、足音（24・40・56・72F）ごとに腰が沈む */
 const ldEnter=(t,I)=>{let c=0;for(const s of[24,40,56,72]){const d=t-s;if(d>=-4&&d<12)c=Math.max(c,d<0?(d+4)/4:1-d/12)}return Object.assign({},I,{cr:(I.cr||0)+1.5*c})};
 /* 門のぬしが膝をつく（l_kneel）：HP が尽きると、咆哮（roar）の「膝をついた……」の間に、鍵を床に突き立てて膝をつき（40F）、胸の封印のひびが走る。くらやみを解き放つところからは l2_open */
 const LKNK=[{t:0,p:LI},{t:14,p:Object.assign({},LI,{lean:-.15,x:3})},{t:40,p:Object.assign({},LI,{kn:1,lean:.3,ua:2.2,fa:1.3,sw:1.57,ua2:2.0,fa2:1.4,hd:.4}),e:'out'}];
 /* 暗い門のぬしがたおれる（l2_down）：胸の扉が閉じ、膝をつき、触手が引っこみ、体がくらやみに溶けて床に刺さった鍵だけが残る */
 const L2DK=[{t:0,p:L2I},{t:30,p:Object.assign({},L2I,{door:0,lean:-.2})},{t:70,p:Object.assign({},L2I,{door:0,kn:1,lean:.5,ua:2.2,fa:1.3,sw:1.57,hd:.6}),e:'out'}];
 /* 黒い門番がたおれる（dg_down2）：膝をつき、体がくらやみに溶けて、交差した剣と黒い鎖だけが残る */
 const DGDN=Object.assign({},KNEEL,{sw:-2.25,ua:1.75,fa:-.5,sw2:-.85,ua2:1.4,fa2:-2.5});
 const KODG={frag:['#0c0614','#22142e','#4e2c70','#16121c'],smoke:['#120e16','#22142e']},DG_FLASH=30,DG_FLASH_Y=18,DG_DOWN_LEN=140;
 /* 撃破からのフレーム（勝ちの画面へ移っても数え続ける）。自前の撃破（RIG.down）は koDownD、ボスは撃破の G.t（ヒットストップでは進まない。lordKoStep と同じ時計）。勝ちの画面では1フレームずつ足す */
 function gtKoT(R){if(typeof koDownD==='function'&&G.ko&&G.ko.down0!=null)return koDownD();if(R.koFor!==G.ko){R.koFor=G.ko;R.koK=0;R.koAt=-1}if(R.koAt!==G.anim){R.koAt=G.anim;R.koK=G.state==='ko'?G.t:R.koK+1}return R.koK}
 /* 体が溶ける（dg_down・l2_down の post）：武器の色を残して、体の画素が少しずつくらやみへ。床の高さはくらやみのしみ */
 function gtMelt(B,u,keep){if(u<=0)return;for(let i=0;i<B.c.length;i++){if(B.t[i]!==1||!B.c[i]||keep.has(B.c[i]))continue;const x=i%B.w,y=i/B.w|0;if(((x*13+y*7)%17)/17<u){B.c[i]=y>B.h-3?INK.col:(x+y)%3?INK.col:0;B.t[i]=B.c[i]?5:0}}}
 const DGKEEP=new Set([W_ROT.col,W_ROT.hi,W_ROT.lo,W_ROT.guard,W_ROT.guardHi,W_ROT.grip,'#5e566e','#b8902a']),L2KEEP=new Set([W_KEY2.col,W_KEY2.hi,W_KEY2.lo,W_KEY2.guard,W_KEY2.guardHi,W_KEY2.grip,W_KEY2.pom]);
 /* 撃破・登場の、キャンバスに足すもの（輪郭の前）。登場の「キン」と、膝をついた門のぬしの封印のひびは輪郭のあと（gtFx2） */
 function gtDown(B,J,e,R){if(R.key!=='ko')return;const k=gtKoT(R);if(isGK(e))gtMelt(B,Math.min(1,(k-40)/50),DGKEEP);else if(isL2(e))gtMelt(B,Math.min(1,(k-90)/50),L2KEEP)}
 function gtFx2(B,J,e,R,t){if(R.key==='bored'&&G.bored&&isLD(e))ldBoredFx(B,J,e,t-G.bored.at);if(R.key==='enter'&&e.key==='samuraiB'){const d=(G.t|0)-72;if(d>=0&&d<8&&J.hdF&&J.hdB)kin(B,J,d)}
  if(R.key==='kneelA'&&J.sc){const k=J.k,c=add(J.sc,[-1*k,5*k]),u=Math.min(1,Math.max(0,((R.knK||0)-40)/40));if(u>0){const ln=(a,b)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1]));for(let i=0;i<=n;i++)B.set(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,'#ff3050',4)};ln(c,add(c,[-4*k*u,-3*k*u]));ln(add(c,[-4*k*u,-3*k*u]),add(c,[-6*k*u,1*k*u]));ln(c,add(c,[4*k*u,3*k*u]))}}}
 /* ---- 門のぬし・暗い門のぬしのひまなとき（T089。moves.js の l_bored・l2_bored）。光らず、撃を作らない ---- */
 /* 門のぬし：鍵の先を床に下ろし、半歩さがってから、ゆっくり半歩前へ。鍵の先が床をこすって火花（gtFx2）。二度くり返して構え直す */
 const LDRAG=Object.assign({},LI,{sw:2.0,fa:2.2,cr:1.5}),LBOR=[[0,LI],[24,LDRAG,'io'],[50,{x:7,lean:-.08},'io'],[84,{x:-2,lean:.08},'io'],[110,{x:7,lean:-.08},'io'],[144,{x:-2,lean:.08},'io'],[180,LI,'io'],[220,LI]].map(([t,p,e])=>({t,p:p===LI?p:Object.assign({},LDRAG,p),e}));
 /* 暗い門のぬし：首をかしげて、じっとささやきを聞く（背中の触手が兜の耳もとへ寄る：gtFx2）。やがて向き直る */
 const L2BOR=[[0,{}],[70,{hd:.32,lean:-.06},'io'],[150,{hd:.36,lean:-.06}],[176,{hd:0},'io'],[220,{},'io']].map(([t,p,e])=>({t,p:Object.assign({},L2I,p),e}));
 const ldBored=(d,L2)=>ldK(L2?L2BOR:LBOR,d);
 function ldBoredFx(B,J,e,d){if(isL2(e)){if(!J.head||!J.sc)return;const u=d<40?0:d<70?(d-40)/30:d<150?1:d<176?1-(d-150)/26:0;if(u>0){const s=add(J.sc,[5*J.k,-1*J.k]),en=add(J.head,[(5+Math.sin(d*.2))*J.k,(-1+Math.sin(d*.13))*J.k]),p1=add(s,[8*J.k,-6*J.k]),tip=[p1[0]+(en[0]-p1[0])*u,p1[1]+(en[1]-p1[1])*u],q=add(s,[12*J.k*u,-16*J.k*u]);tentacle(B,s,q,tip,1.6*J.k,.5*J.k,false);B.set(tip[0],tip[1],'#c070ff',4)}
   if(d>=80&&d<150&&(d>>3)%2){const h=J.head;B.set(h[0]+3,h[1]-4,'#8a7aa8',4);B.set(h[0]+5,h[1]-6,'#4e2c70',4)}return}
  /* 鍵の先が床をこする火花（ギィ……）。光らない */if(J.tip&&((d>54&&d<84)||(d>114&&d<144))&&d%3===0){const x=Math.round(J.tip[0]);B.set(x+2,B.h-1,'#ffd27a',4);B.set(x+4,B.h-2,'#d88a2a',4)}}
 /* ---- 黒い門番になる場面（T005。moves.js の dg_turn）：黒い門番の出現（RIG.enter の 210F）。
    門番の絵（GATE）の背中の下から、くらやみが這い上がる。前かがみに震えながら交差はほどかない。138〜150F で粒ごとに黒い門番の絵（DGATE）へ溶けかわり、兜の目が一つずつ開く ---- */
 const DG_TURN_LEN=210,DG_TURN_SWAP=150;
 const DGTK=[[0,{}],[30,{}],[90,{lean:.18,cr:1.5,hd:.25}],[140,{lean:.32,cr:3,hd:.45}],[150,{lean:.3,cr:3,hd:.4}],[172,{lean:.08,cr:0,hd:0},'out'],[210,{lean:.08}]].map(([t,p,e])=>({t,p:Object.assign({},BASE,p),e}));
 const gkTurning=(e,R)=>isGK(e)&&R.key==='enter'&&G.state==='enter'&&G.enter&&G.enter.t<DG_TURN_SWAP;
 function gkTurnPose(t){const P0=ldK(DGTK,t);P0.eyes=t<174?0:t<182?1:t<190?2:3;if(t>40&&t<150){const a=Math.min(1,(t-40)/80);P0.x=(P0.x||0)+((t%4<2)?.5:-.5)*a}return P0}
 const hex3=c=>{const n=parseInt(c.slice(1),16);return[n>>16&255,n>>8&255,n&255]};
 /* 侵食の前線：背中の下（門のある側）から距離で広がる。進み方ははじめ遅く、だんだん速い。のまれた色は黒い門番の鋼の色（入れかわりで明るさが跳ねないように） */
 function gkTurnPost(B,J,posture,tt){const t=G.enter.t;if(t>=DG_TURN_SWAP)return;const o=[J.hip[0]+7*J.k,B.h-2],prog=t<24?0:Math.min(1.25,Math.pow((t-24)/112,1.7)*1.25),GG=['#4a4458','#262234','#6e6880'];
  if(prog>0)for(let i=0;i<B.c.length;i++){if((B.t[i]!==1&&B.t[i]!==2)||!B.c[i])continue;const x=i%B.w,y=i/B.w|0,f=Math.hypot((x-o[0])*1.25,y-o[1])/64+hs(x>>1,y>>1)*.12;
   if(f<prog-.07){const q=hex3(B.c[i]),L=(q[0]+q[1]+q[2])/765,tr=q[0]>150&&q[1]>110&&q[2]<120,bl=q[2]>q[0]+45&&q[2]>q[1]+30;B.c[i]=bl?mixC(B.c[i],'#120c1c',.45):hs(x,y)>.93||((x+y*2+Math.floor(f*30))%17===0)?INK.col:tr?(L>.5?'#7a50a0':'#4a3058'):L>.55?GG[2]:L>.3?GG[0]:GG[1]}
   else if(f<prog)B.c[i]=(x+y)&1?'#5a2a78':INK.hi;
   else if(f<prog+.14&&((x*3+y*2+Math.floor(f*40))%13===0))B.c[i]=INK.col}
  /* 足元から、くらやみが染み出す */if(t>=20){const r=Math.min(14,(t-20)*.2);for(let x=-r;x<=r;x++){const xx=Math.round(o[0]+x);if((xx+t>>2)%3)B.set(xx,B.h-1,INK.col,5)}}
  /* 入れかわり：のまれた門番から、粒ごとに黒い門番の絵へ溶けかわる（白く光らせない） */
  if(t>=138){const u=(t-138)/12,Bd=new Buf(B.w,B.h);knight(Bd,OX,H,DGATE,posture,tt);for(let i=0;i<B.c.length;i++){const x=i%B.w,y=i/B.w|0;if(hs(x+7,y+3)<u){if(Bd.c[i]){B.c[i]=Bd.c[i];B.t[i]=Bd.t[i]}else if(B.t[i]===1){B.c[i]=0;B.t[i]=0}}}}}
 /* ---- くらやみのまほう：鍵で呼ぶ（T111。moves.js の l_dmagic・l_dmagic_hit）。時刻は dmT()（【くらやみのまほうの…】）から。
    鍵を体の前へのばして床に突き立て、両手で押さえる。弾かれると鍵を引き抜かれてのけぞり、当たれば振り切って構えへ戻る ---- */
 const DMP0={ua:3.3,fa:1.12,sw:1.87,ua2:3.35,fa2:1.12,cr:2,lean:.2},DMLB=['#d8f2ff','#9fd8ff','#5aa8d8'];/* 主人公のうすい青 */
 function ldDm(T,s,I){const D=dmT(),t=T-s.start,h=s.impact-s.start,P0=P_(DMP0),P1=P_(Object.assign({},DMP0,{lean:.3,cr:3})),U=P_({ua:2.6,fa:.6,ua2:2.65,fa2:.6,cr:1,lean:.05}),REC=P_({ua:1.4,fa:.3,sw:1.2,ua2:1.45,fa2:.3,lean:-.28,cr:.4,x:6});
  const K=(t,p,e)=>({t,p,e}),ks=[K(0,I),K(5,U,'out'),K(D.plant,P0,'in'),K(h-4,P0),K(h-1,P1,'in')];
  if(s.done&&s.res==='parry')ks.push(K(h,P1),K(h+4,REC,'out'),K(h+30,REC),K(h+48,I,'io'));else ks.push(K(h+28,P1),K(h+40,U,'io'),K(h+56,I,'io'));
  return ldK(ks,t)}
 const dmOf=()=>G.state==='enemy'&&G.strikes?G.strikes.find(x=>x.dmag&&!x.cx&&G.et-x.impact<60):null;
 /* 刃が切っ先からつばへ黒く満ちる。弾かれると、はがれ落ちる */
 function ldDmFill(B,J){const s=dmOf();if(!s||!J.tip||!J.hdF)return;const D=dmT(),t=G.et-s.start,a=G.et-s.impact;let u=t<D.ab[0]?0:Math.min(1,(t-D.ab[0])/Math.max(1,P.preDmSuck));
  if(s.done&&s.res==='parry'&&a>0){const sh=Math.min(1,a/6);u*=1-sh;if(a<18)for(let i=0;i<16;i++){const q=hs(i,2),p=[lerp(J.tip[0],J.hdF[0],q),lerp(J.tip[1],J.hdF[1],q)];B.set(p[0]+(hs(i,4)-.3)*a*1.4,p[1]-a*.6+a*a*.1*hs(i,6),i%3?'#000000':'#5a5460',5)}}
  if(u<=0)return;const L=Math.hypot(J.tip[0]-J.hdF[0],J.tip[1]-J.hdF[1]);
  for(let q=0;q<=L*u;q++){const f=q/L,x=Math.round(lerp(J.tip[0],J.hdF[0],f)),y=Math.round(lerp(J.tip[1],J.hdF[1],f));for(let dx=-3;dx<=3;dx++){if(!B.tag(x+dx,y))continue;const ed=!B.tag(x+dx-1,y)||!B.tag(x+dx+1,y);B.set(x+dx,y,ed?(((q+(G.anim>>1))%4)?'#5a5460':'#8a8494'):'#000000',5)}}}
 /* 画面に描く分（敵と主人公の前に描く。部屋だけが暗くなる）：暗さ・吸われる光・床のひび・足元の閉じた門・くらやみの柱・戻る光 */
 const dmGX=()=>HX;
 const dmCue=()=>({x:dmGX(),y:FLOOR+1});
 function dmBack(){if(!G.en||typeof dmLv!=='function')return;const lv=dmLv();
  if(lv>0)for(let i=0;i<10;i++){const a=lv*(i?.07:.62);if(a<=0)continue;const m=i*4;l.fillStyle=`rgba(4,2,8,${a.toFixed(3)})`;if(!i){l.fillRect(0,0,LW,LH);continue}l.fillRect(0,0,LW,Math.max(0,40-m));l.fillRect(0,0,Math.max(0,40-m),LH);l.fillRect(LW-Math.max(0,40-m),0,Math.max(0,40-m),LH)}/* 端から暗くなる */
  const s=dmOf();if(!s)return;const D=dmT(),t=G.et-s.start,h=s.impact-s.start,a=G.et-s.impact,gx=dmGX(),R=st(G.en),tp=R.scTip||{x:EX-30,y:FLOOR},hd=R.scHd||tp,par=s.done&&s.res==='parry',FY=FLOOR+1,dot=(x,y,c)=>px(x,y,c);
  const mote=(n,seed,t0,span,dur,from,to,cols,lift,tt)=>{for(let i=0;i<n;i++){const s0=t0+hs(i,seed)*span,u=(tt-s0)/dur;if(u<0||u>=1)continue;const A=from(i),B2=to(i),e=u*u*(3-2*u),m=[(A[0]+B2[0])/2,Math.min(A[1],B2[1])-(lift||10)*(.4+hs(i,seed+3))],Q=w=>[(1-w)*(1-w)*A[0]+2*(1-w)*w*m[0]+w*w*B2[0],(1-w)*(1-w)*A[1]+2*(1-w)*w*m[1]+w*w*B2[1]],p=Q(e),q=Q(Math.max(0,e-.07));dot(q[0],q[1],cols[2]);dot(p[0],p[1],cols[i%2])}};
  /* 吸う：天井の燭のあたりの光が粒になって、鍵の刃へ */
  if(t>=D.ab[0]&&t<D.ab[1]+4)mote(48,3,D.ab[0],Math.max(1,dmSpan(D)),11,i=>[4+hs(i,11)*(LW-8),2+hs(i,12)*26],i=>{const q=.1+hs(i,5)*.8;return[lerp(tp.x,hd.x,q),lerp(tp.y,hd.y,q)]},['#a8a4b4','#8a8494','#3a3440'],8,t);
  /* 床のすき間（黒いひび）が、鍵の先から主人公の足元へ走る */
  if(t>=D.crawl[0]&&a<12){const p=Math.min(1,(t-D.crawl[0])/Math.max(1,D.crawl[1]-D.crawl[0])),xe=lerp(tp.x,gx,p);for(let x=Math.round(xe);x<=tp.x;x++){const y=FY+(((x*7)>>1)%3===0?1:0);dot(x,y,'#000000');dot(x,y+1,'#000000');if(((x+t)%7)===0)dot(x,y-1,'#6a6470')}if(p<1)for(let i=0;i<4;i++)dot(xe+(hs(i,t)-.5)*5,FLOOR-hs(t,i)*4,'#8a8494')}
  /* 足元の閉じた門。外の輪に封印と同じ3つの印。予兆で合わせ目がわずかに開き、最後の3Fで開ききる */
  const gk=t<D.gate[0]?0:Math.min(1,(t-D.gate[0])/Math.max(1,D.gate[1]-D.gate[0])),op=t<D.cue?0:a<-3?.14:a<0?.14+.86*(a+3)/3:par?(G.stop>0&&a===0?1:Math.max(0,1-a/4)):(a<20?1:Math.max(0,1-(a-20)/8)),gEnd=par?a<8:a<34;
  if(gk>0&&gEnd){const rx=18*gk,ry=4*gk,ix=13*gk,iy=3*gk,g=op*ix,ring=t<D.cue-2?'#4a4450':'#4a4450';for(let k=0;k<120;k++){const th=k/120*6.2832;dot(gx+Math.cos(th)*rx,FY+Math.sin(th)*ry,ring)}
   for(let y=-Math.ceil(iy);y<=Math.ceil(iy);y++){const w=ix*Math.sqrt(Math.max(0,1-(y*y)/(iy*iy||1)));for(let x=-Math.round(w);x<=Math.round(w);x++){const ax=Math.abs(x);if(ax<g){dot(gx+x,FY+y,'#000000');continue}dot(gx+x,FY+y,ax>=Math.round(w)||Math.abs(ax-g)<1?'#6a6470':((x+y)&1?'#1a1622':'#14101a'))}}
   for(const th of[3.67,5.76,1.57]){const x=gx+Math.cos(th)*rx,y=FY+Math.sin(th)*ry;dot(x,y,'#a8a4b4');dot(x,y-1,'#6a6470');dot(x,y+1,'#6a6470')}}
  /* くらやみの柱（幅24）：もう一段黒い芯と灰のふち、昇る粒。弾けば止めのあいだ主人公の刃の一筋が縦に割り、明けたら左右に割れて灰に。当たれば門へ沈む */
  if(a>=-3){const fz=par&&G.stop>0,grow=a<0?Math.min(1,(a+3)/3):1,dl=16,end=par?a<dl+2:a<32;if(end){const sp=par&&!fz?a*1.4:0,diss=par&&!fz?Math.min(1,a/dl):0,sink=!par&&a>=20?Math.min(1,(a-20)/10):0,top=Math.round(FY-FY*grow),bot=FY,wd=a<0?24*.4:Math.min(24,24*.6+Math.max(0,a)*2),tt=fz?0:G.anim;
   for(let y=top;y<=bot;y++){if(sink>0&&y<top+(bot-top)*sink)continue;const fr=y-top<8?(y-top)/8:1,jag=Math.round(Math.sin(y*.55+tt*.45)*1.6),w=wd/2*(.5+.5*fr);
    for(let x=Math.round(gx-w-2+jag);x<=gx+w+2-jag;x++){if(diss>0&&hs(x,y+(G.anim>>1))<diss)continue;const side=x<gx?-1:1,core=Math.abs(x-gx)<=w-1.5;dot(x+side*sp,y,core?'#000000':((x+y+(tt>>1))&1?'#6a6470':'#1a1622'))}}
   if(diss<.8&&sink<1)for(let q=0;q<10;q++){const y=FY-((q*13+G.anim*2)%(FY+1)),x=gx+(hs(q,5)-.5)*wd*.8;if(y>=top)dot(x+(x<gx?-sp:sp),y,q%3?'#5a5460':'#8a8494')}
   if(par&&(fz||a<6)){const f=fz?1:1-a/6;for(let y=top;y<=bot;y++){if(hs(y,G.anim)>f+.1)continue;dot(gx,y,y%3?DMLB[0]:DMLB[1]);if(fz){dot(gx-1,y,DMLB[2]);dot(gx+1,y,DMLB[2])}}}
   if(diss>0)for(let i=0;i<18;i++){const y=FLOOR-((i*9+a*1.2)%(FLOOR-6)),x=gx+((i%2)?1:-1)*(sp+5+hs(i,7)*8);if(hs(i,G.anim>>2)<1-diss*.7)dot(x,y,i%3?'#4a4450':'#6a6470')}}}
  /* 光が戻る（弾いた）：奪われた光の粒が、鍵から主人公の剣へ。当たれば主人公の光が柱へ吸い上げられる */
  if(par&&a>0&&a<26)mote(48,8,0,12,12,i=>{const q=hs(i,5)*.9;return[lerp(tp.x,hd.x,q),lerp(tp.y,hd.y,q)]},i=>[HX+4+hs(i,9)*10,FLOOR-30+hs(i,9)*14],[DMLB[0],DMLB[1],DMLB[2]],14,a);
  if(s.done&&!par&&a>=2&&a<28)mote(16,12,2,8,12,i=>[HX-8+hs(i,1)*16,FLOOR-28+hs(i,2)*24],()=>[gx,2],[DMLB[1],DMLB[2],'#2a2632'],2,a)}
 const dmSpan=D=>D.ab[1]-D.ab[0]-9;
 function ldLose(e,R,L2){const k=typeof rlLoseT==='function'?rlLoseT():-1;if(k<0||R.loseDone===G.rlLose)return null;if(R.loseFor!==G.rlLose){R.loseFor=G.rlLose;R.loseSS=G.strikes}
  if(G.state==='enemy'&&G.strikes!==R.loseSS){R.loseDone=G.rlLose;return null}
  const RP=o=>L2?Object.assign({},L2I,RLX(o)):P_(o);return ldK([{t:0,p:RP(LLAST)},{t:6,p:RP(LSTAG),e:'out'},{t:38,p:RP(LSTAG)},{t:54,p:RP(LSTAGK),e:'io'}],k)}
 /* 鍵の先は床に刺さない（bannin.md）：刺さるぶんだけ、手首を折らずに腕ごと持ち上げる（cards.js の liftTip）。鍵を床に突く・膝をつく・ブレイクは床で止まるまで */
 function ldLift(Q){if(Q.sw==null)return Q;Q=Object.assign({},Q);for(let n=0;n<70;n++){const J=joints(LOX,LDH,LORD,Q),ty=J.hdF[1]+Math.sin(Q.sw)*W_KEY.len*LORD.k;if(ty<=LDH)break;const s=Math.cos(Q.sw)<0?.04:-.04;Q.ua+=s;Q.fa+=s;Q.sw+=s}return Q}
 /* 当たりの姿勢で、体のいちばん前（足元のまん中からの画素、前が負） */
 /* 当たりの姿勢（寄せの長さを決める）。触手の撃（腕・背中）は体が前へ出ないので null */
 function ldS(s){if((s.rally||s.crush)&&s.mv!=='arm'){const q=rlWS(s);return P_(q.S)}if(s.mv==='arm'||s.mv==='bk'||s.mv==='lpool'||s.mv==='fing')return null;if(s.mv==='unl')return P_(s.nth?LUT:LUA);if(s.mv==='thr')return P_(LTH);if(s.mv==='reach')return P_(LTH,-4);if(s.mv==='maw')return Object.assign({},L2I,{door:1.8,lean:.4,x:-14});if(s.nolight)return P_(L2DN);const up=s.mv==='cut2';return P_(LS_[up?'up':'down'],s.nth&&up?-14:-12)}
 const LFR={};function ldFront(s){ldAimAll();const kd=s.mv+(s.nth?1:0)+(s.nolight?'n':'')+(s.rally||s.crush?':'+(s.crush?'crush':s.rk):'');if(!(kd in LFR)){const Q=ldS(s),J=Q&&joints(LOX,LDH,LORD,Q);LFR[kd]=J?Math.min(J.hip[0],J.sc[0],J.head[0],J.footF[0],J.kneeF[0],J.shF[0],J.elF[0])-LOX:null}return LFR[kd]}
 /* パリィされ（門番と同じ二段。崩れ方は T087）：小＝鍵がはね上がる／大＝体ごとのけぞる */
 function ldPry(kind,s,L2){/* 触手の腕（l2_pry の三撃目）：触手が縮んで腕へ逃げこみ、腕ごと後ろへはじかれて体がのけぞる（TENT_B） */if(s&&s.mv==='arm')return{ua2:.5,fa2:.2,x:9,lean:-.35,hd:-.3,cr:1.5};
  /* 突き（l_pryT。knightKit({lurch:.5})）：切っ先がそれて前へつんのめりかけるが、手首の鎖が引き止めて半歩で止まる */if(s&&(s.mv==='thr'||s.mv==='reach'||s.mv==='unl')){const S=P_(LTH);if(kind==='s')return{ua:S.ua,fa:S.fa+.3,sw:S.sw+.7,x:S.x-.75,lean:Math.min(.6,S.lean+.1)};return{ua:S.ua+.2,fa:S.fa+.5,sw:S.sw+1.2,x:S.x-1.5,lean:Math.min(.55,S.lean+.15),hd:.25,ff:-13,cr:2.5}}
  const S=P_(LS_.down,-12);if(kind==='s')return{ua:S.ua+.55,fa:S.fa+1.2,sw:S.sw+1.9,x:S.x+3,lean:S.lean-.2,hd:-.15};return{ua:5.0,fa:5.5,sw:5.9,x:S.x+11,lean:-.4,hd:-.35,cr:1.5}}
 /* やられ（hurt.js）とブレイク中のやられ（parried.js の *_rec）：一太刀目と二太刀目（two）の押され方。d＝戻る速さ。tr＝しばらく小刻みに震える（黒い門番）。T087 */
 function gtHurt(e,h){const b=e.broken,B=h.two,LD=isLD(e);
  if(LD&&b)return B?{d:8,o:{x:5,lean:-.15,hd:-.25}}:{d:6,o:{x:3,lean:-.1}};
  if(isL2(e))return B?{d:9,o:{x:4,lean:-.2,hd:-.2}}:{d:6,o:{x:2,lean:-.12}};/* 裂けて、くらやみが噴き出す */
  if(LD)return B?{d:12,o:{x:2,lean:-.06,cr:2.5}}:{d:5,o:{x:1.2,lean:-.08}};/* ほとんど下がらない。二太刀目は腰を沈めて受け止める */
  if(b)return B?{d:9,o:{x:8,lean:-.2,hd:-.35}}:{d:7,o:{x:5,lean:-.15,hd:-.3}};
  if(isGK(e))return B?{d:10,o:{x:6,lean:-.25,hd:.3},tr:1}:{d:7,o:{x:4,lean:-.2}};
  return B?{d:9,o:{x:7,lean:-.3,hd:-.3,cr:2}}:{d:6,o:{x:4,lean:-.22,hd:-.25}}}
 /* 崩れた隙間から、くらやみが漏れる（parried.js の leak）。光らない */
 function gtLeak(B,c,t){for(let i=0;i<5;i++){const ph=(t*.45+i*9)%26;if(ph>20)continue;const x=c[0]+((i*5)%7)-3+Math.sin((t+i*13)*.12),y=c[1]-ph*.8;B.set(x,y,ph<12?'#1a0f24':'#2c1a3c',5);if(ph<8)B.set(x+1,y,'#3a2450',5)}}
 /* 斬られたところからしみ出るくらやみ（hurt.js の ooze） */
 function gtOoze(B,c,d,n,cols){if(d<0||d>26)return;for(let i=0;i<n;i++){const h=hs(i,7),a=-2.6+h*2.2,v=.9+hs(i,3)*1.2,x=c[0]+Math.cos(a)*v*d*.9+3,y=c[1]+Math.sin(a)*v*d*.9+.05*d*d;if(y<B.h)B.set(x,y,cols[i%cols.length],4)}}
 const GINK=['#22142e','#4e2c70','#0c0614'];
 /* 門の系統のパリィされ・ブレイク・やられの、体の外に出るもの（T087）。光らないものだけ */
 function gtFx(B,J,e,R,t){const GK=isGK(e),LD=isLD(e),L2=isL2(e);if(!GK&&!LD)return;
  /* パリィされ（大）：こじ開けられた胸（黒い門番）・触手の付け根（暗い門のぬし）から、くらやみがしばらく漏れる */
  for(const r of R.rx){if(r.kind!=='b')continue;const d=t-r.at-STOP;if(d>=0&&d<30){if(GK&&J.sc)gtLeak(B,J.sc,t);else if(L2&&J.hdB)gtLeak(B,J.hdB,t)}}
  /* ブレイク：胸の隙間・胸のひびから、くらやみが立ちのぼり続ける */
  if(R.key==='brk'&&t-R.at>=10&&J.sc&&(GK||L2))gtLeak(B,J.sc,t);
  for(const h of R.hurt){const d=t-h.at,c=J.sc?[J.sc[0]-4,J.sc[1]+3]:null;if(!c)continue;
   if(GK){gtOoze(B,c,d,h.two?14:10,GINK);if(h.two&&d<26&&J.hip){const u=Math.sin(Math.min(1,d/10)*Math.PI),r=add(J.hip,[5*J.k,-8*J.k]);tentacle(B,r,add(r,[8*u+3,-10*u-2]),add(r,[14*u+2,-4*u-1]),1.8*J.k,.4,false)}}
   else if(L2){gtOoze(B,c,d,h.two?18:12,h.two?GINK.concat(['#ff3050']):GINK);if(h.two&&d<22){const u=Math.sin(Math.min(1,d/9)*Math.PI);for(let i=0;i<3;i++){const a2=-2.4+i*.55,L=(6+i*2)*u;tentacle(B,c,add(c,[Math.cos(a2)*L*.5,Math.sin(a2)*L*.5]),add(c,[Math.cos(a2+.4)*L,Math.sin(a2+.4)*L]),1.2,.3,false)}if(d>=3&&d<7){B.set(c[0]+1,c[1],'#ff3050',4);B.set(c[0]+2,c[1],'#ff3050',4)}}}
   else{/* 門のぬし：足が床を少し削る。封印のひびから、くらやみの筋が一本走る */if(d<14&&J.footF)for(let i=0;i<5;i++)B.set(J.footF[0]+4+i*2+d*.4,B.h-1-((i*3+d)%3),'#4a4058',5);if(h.two&&d>=2&&d<30)for(let i=0;i<Math.min(6,d/2);i++)B.set(J.sc[0]-1+i*.3,J.sc[1]+2+i,'#4e2c70',4)}}}
 /* 暗い門のぬしのキャンバスに足すもの：剣の撃の前のくらやみの吸い寄せ（禍々しい者）、胸の口の歯、ささやきの暗がり（l2_dark の post） */
 function l2Post(B,J){if(G.state!=='enemy'||!G.strikes)return;const T=G.et,ss=G.strikes.filter(isMain);gkGather(B,J,ss);
  for(const s of ss){const d=T-s.impact;if(s.mv==='maw'&&d>=-4&&d<8){const c=add(J.sc,[-4,10]),u=(d+4)/12;for(let i=0;i<7;i++){B.set(c[0]-10-i*2,c[1]-6+u*5,'#e8e0d0',4);B.set(c[0]-10-i*2,c[1]+6-u*5,'#e8e0d0',4)}}
   /* ささやき：体が闇に沈む（鍵の刃の色だけ残す）。鍵を振り上げる間、兜の耳もとに小さな声の点 */
   if(s.nolight){const t=T-(s.impact-70),u=t<20?t/20:t<90?1:Math.max(0,1-(t-90)/20);if(u<=0)continue;const keep=new Set([W_KEY2.col,W_KEY2.hi]);
    for(let i=0;i<B.c.length;i++){const tg=B.t[i];if(!tg||tg===4||(tg===1&&keep.has(B.c[i])&&u>.3))continue;const x=i%B.w,y=i/B.w|0;if(((x+y)%2===0&&u>.3)||u>.8)B.c[i]='#06040a'}
    if(u>.3&&t>=40&&t<70&&(t/5|0)%2){const p=add(J.head,[-14,-6]);for(let i=0;i<3;i++)B.set(p[0]-i*3,p[1]+(i%2),'#6a6080',4)}}}}
 /* 画面に描くもの：背中の鎖の続き（キャンバスの右の端から、画面の右の外の門まで）。合図の場所を返す */
 function ldFx(e,x,y,v){const R=st(e);if(!R.J)render(e,'n');const J=R.J;if(J.tip){R.scTip=scr(J.tip,x,y,LDW,LDH);R.scHd=J.hdF?scr(J.hdF,x,y,LDW,LDH):R.scTip}if(J.chains)for(const b of J.chains){const q=scr(b,x,y,LDW,LDH);for(let i=0;q.x+i<=LW+2;i++){const c=i%2?'#5e566e':'#b8902a';px(q.x+i,q.y,nCol(c,v,e.tint));if(i%2)px(q.x+i,q.y-1,nCol('#5e566e',v,e.tint))}}
  if(isL2(e)&&G.state==='enemy'&&G.strikes)return l2Fx(e,J,x,y,v)||tip(e,x,y);
  /* 解錠：見せるカチ（予告）は鍵の先の小さな星（白・赤）。ひねりの当たりで、鍵の先の少し前に星 */
  if(G.state==='enemy'&&G.strikes&&J.tip){const q=scr(J.tip,x,y,LDW,LDH);for(const pg of G.pings||[]){if(pg.yk!=='tip'||pg.at==null)continue;const d=G.et-pg.at;if(d>=0&&d<8)pxStar(q.x,q.y,[2,3,3,2,2,1,1,1][d],pg.col==='r'?'#ff5a5a':'#ffffff')}
   for(const s of G.strikes){if(s.mv!=='unl'||!s.nth)continue;const d=G.et-s.impact;if(d>=0&&d<6)pxStar(q.x+5,q.y,[3,2,3,2,1,1][d],s.red?'#ff5a5a':'#ffffff')}}
  return tip(e,x,y)}
 /* 暗い門のぬしの、画面に描くもの（主人公へ届くもの）：のびる背中の触手と腕の触手、伸びる刃のくらやみ、背中の触手の予告の星、当たりで噴き出すくらやみ。合図の場所を返す */
 function l2Fx(e,J,x,y,v){const S=p=>{const q=scr(p,x,y,LDW,LDH);return[q.x,q.y]},T=G.et,k=J.k,ss=G.strikes.filter(isMain),cur=ss.find(s=>!s.done),f=G.strikes.find(s=>s.fake&&s.mv!=='thr');let tp=null;
  const eye=(p,c)=>px(Math.round(p[0]),Math.round(p[1]),nCol(c,v,e.tint));
  /* 背中の触手：のびているもの（ex＞0）。休んでいる・引いているものはキャンバスの絵 */
  if(J.bk)J.bk.forEach((b,i)=>{const s=ss.find(q=>q.mv==='bk'&&(q.ten||0)===i);if(b.ex<=0){if(s&&s===cur)tp=S(l2Tip(J,i,b.ex,G.anim));return}
   const r=S(b.r),q=S(l2Rest(J,i,G.anim)),tg=[HX+8,FLOOR-14],ex=b.ex,E=[lerp(q[0],tg[0],ex),lerp(q[1],tg[1],ex)],M=[lerp(r[0]+(14+i*2)*k,(r[0]+tg[0])/2,ex),r[1]-(20+i*4)*k*ex-(6-i*4)*k*(1-ex)];
   lordTent([r,M,M,E],2.3*k,.6*k,v,e,26);eye(E,s&&T<s.impact+10?'#ffffff':INK.eye);if(s&&s===cur)tp=E});
  /* 腕の触手：当たりの4F前から主人公へのび、8F粘って12Fで戻る */
  for(const s of ss){if(s.mv!=='arm')continue;const d=T-s.impact;if(d<-4||d>=20){if(s===cur)tp=S(J.hdB);continue}const u=d<0?(d+4)/4:d<8?1:1-(d-8)/12,h=S(J.hdB),C=[h[0]-16*u,h[1]-6],E=[lerp(h[0],HX+10,u),lerp(h[1],FLOOR-12,u)];
   lordTent([h,C,C,E],1.8*k,.5*k,v,e,24);if(s===cur)tp=E}
  /* 伸びる刃：鍵の先からくらやみがのびる（合図で半分、当たりで全部）。ふりは紫の輪から26F後に縮む。合図は、のびた先（鍵の先の20画素前） */
  const ext=(c,u)=>{if(!J.tip||u<=0)return;const p=S(J.tip);for(let i=0;i<L2EXT*u;i++){const xx=p[0]-i,yy=p[1]+Math.sin(i*.6+c*.4)*(i/L2EXT);px(Math.round(xx),Math.round(yy),nCol(INK.col,v,e.tint));px(Math.round(xx),Math.round(yy)-1,nCol(i%3?INK.hi:INK.eye,v,e.tint))}};
  if(f&&T>=f.cue&&T<f.cue+42)ext(T,Math.min(1,(T-f.cue)/12)*.5*(T<f.cue+26?1:Math.max(0,1-(T-f.cue-26)/16)));
  if(f&&J.tip&&(!cur||T<cur.start)){const p=S(J.tip);tp=[p[0]-20,p[1]]}
  for(const s of ss){if(s.mv!=='reach')continue;if(T>=s.cue&&T<s.impact+20)ext(T,T<s.impact?Math.min(1,(T-s.cue)/12)*.5:T<s.impact+8?1:1-(T-s.impact-8)/12);if(s===cur&&J.tip){const p=S(J.tip);tp=[p[0]-20,p[1]]}}
  if(cur&&cur.mv==='maw')tp=S(add(J.sc,[0,9*k]));
  /* 予告の星：背中の触手の先（休んでいる先） */
  for(const pg of G.pings||[]){if(pg.yk!=='bk'||pg.at==null)continue;const d=T-pg.at;if(d<0||d>=8)continue;const p=S(l2Tip(J,pg.yi||0,0,G.anim));pxStar(p[0],p[1],[2,3,3,2,2,1,1,1][d],'#ffffff')}
  {const n=l2New(e,v,cur);if(n)tp=[n.x,n.y]}
  for(const s of ss){const d=T-s.impact;if(d<0||d>18)continue;RIG.darkBurst([HX+5,FLOOR-12],d,s.nth*7+(s.impact%97))}
  return tp?{x:Math.round(tp[0]),y:Math.round(tp[1])}:null}
 /* ---- 暗い門のぬしの新しい技（T034）：足元の溜まりから（l2_pool）・門の向こうの指（l2_gate）。主人公へ届くものなので画面に描き、?new のありなしで同じものを描く ----
    門の指の根元は画面の右の外の門（資料集の「キャンバスの右の端から12画素」を画面の右の端に置く）。ねらう所は資料集の GFT（主人公の頭・胸・足もと） */
 const FGR=i=>[LW-12,FLOOR-72+i*14],FGT=i=>[[HX+6,FLOOR-30],[HX+12,FLOOR-17],[HX+6,FLOOR-5]][i];
 const fgList=()=>G.state==='enemy'&&G.strikes?G.strikes.filter(s=>isMain(s)&&s.mv==='fing'):[];
 /* 指の一本の時刻（資料集の L2G）：b＝技の始まり、back＝最後の予告の10F後（三本とも奥へ引く）、last＝最後の当たり */
 function fgTime(ss){const pg=(G.pings||[]).filter(p=>p.yk==='fing'),b=(pg.length?pg[0].t:ss[0].start)-P.preLord2YkFing,back=pg.length?Math.max(...pg.map(p=>p.t))+10:b,last=ss[ss.length-1].impact;return{pg,b,back,last}}
 /* のび（資料集の GFU2）：縁にかかって指先がのぞく→奥へ引いて止まる（構え）→3Fで突き出る→伸びたまま8F粘る→22Fかけて戻る */
 const fgU=(T,h,back,i)=>T<back?.1+.05*Math.sin(T*.31+i*2):T<h-3?Math.max(.02,.1-(T-back)*.0135):T<h?lerp(.02,1,(T-(h-3))/3):T<h+8?1:Math.max(.1,1-(T-h-8)/22)+.04*Math.sin(T*.5+i);
 /* 体より後ろに描くもの（敵を描く前）：床を這って広がる溜まり、門のすき間（紫の光がもれる） */
 function l2Back(){const e=G.en;if(!e||e.key!=='lord'||G.state!=='enemy'||!G.strikes)return;const T=G.et,C=c=>nCol(c,'n',e.tint);
  const ps=G.strikes.find(s=>isMain(s)&&s.mv==='lpool');if(ps){const u=Math.min(1,Math.max(0,(T-ps.start)/Math.max(1,ps.cue-ps.start)))*(T<ps.impact+50?1:Math.max(0,1-(T-ps.impact-50)/20));
   /* 資料集は床の線の上に紫の一本だけ。暗い床では見えないので、三つ首の竜のたまり（drawHPool）と同じく、黒いふちのある薄い膜にする。先は少し盛り上がる */
   if(T>=ps.start&&u>0){const x0=Math.round(lerp(EX-10,HX-4,u));for(let x=x0;x<EX;x++){const hd=x<x0+3?3:2;px(x,FLOOR-hd-1,OUT);for(let q=1;q<=hd;q++)px(x,FLOOR-q,C(q===hd?'#4e2a64':'#2a1838'));px(x,FLOOR,C(INK.lo));if((x+(T>>2))%5===0)px(x,FLOOR-hd,C('#9a62b4'))}}}
  const ss=fgList();if(ss.length){const{b,last}=fgTime(ss),o=Math.min(1,(T-b)/20,Math.max(0,1-(T-last-30)/10))*4;if(o>0){const cx=LW-12;
   for(let y=FLOOR-88;y<FLOOR;y++)for(let x=cx-6;x<=cx+6;x++){const g=Math.abs(x-cx)<o+(y%7?0:1);if(g)px(x,y,C(((x+y+(T>>2))%5)?'#1a0a2a':'#c070ff'));else if(Math.abs(x-cx)<o+2)px(x,y,C('#2a2232'))}}}}
 /* 体より前に描くもの：泡・突き上がる触手、門の指と予告の星。合図の場所を返す */
 function l2New(e,v,cur){if(G.state!=='enemy'||!G.strikes)return null;const T=G.et,C=c=>nCol(c,v,e.tint);let tp=null;
  const ps=G.strikes.find(s=>isMain(s)&&s.mv==='lpool');if(ps){const h=ps.impact;
   /* 泡：合図の4F前から当たりの4F前まで、主人公の足もとで紫にまたたく（光る合図は泡の白い星） */
   if(T>=ps.cue-4&&T<h-4&&(T>>2)%2){px(HX+5,FLOOR-2,C('#9a5ad0'));px(HX+8,FLOOR-3,C('#9a5ad0'))}
   /* 真下から三本の触手が突き上がる（4F）、20Fで床へもどる */
   if(T>=h-4&&T<h+20){const u=T<h?(T-(h-4))/4:1-(T-h)/20;for(let i=0;i<3;i++){const x=HX+3+i*3;lordTent([[x,FLOOR-1],[x+(i-1),FLOOR-7*u],[x+(i-1)*3,FLOOR-15*u],[x+(i-1)*4,FLOOR-1-21*u]],2,.5,v,e,20)}}
   if(ps===cur)tp=[HX+6,FLOOR-2]}
  const ss=fgList();if(ss.length){const{pg,b,back,last}=fgTime(ss),t=T-b;if(t>=12&&T<last+40){const em=Math.min(1,(t-12)/10,Math.max(0,1-(T-last-30)/10)),B=new Buf(LW,LH),st=[];
   for(const i of[2,0,1]){const s=ss.find(x=>(x.ten||0)===i);if(!s)continue;const p=pg.find(x=>(x.yi||0)===i),h=s.impact,u=fgU(T,h,back,i);
    const r=DRG.finger(B,FGR(i),FGT(i),i,{k:1,T,u:u*em,lit:!!p&&T>=p.t&&T<p.t+8,eye:T>=h-18,mouth:T>=h-1&&T<h+14?1-Math.max(0,T-h)/14:0,crack:T>=h-3&&T<h+2});
    if(p&&p.at!=null&&T-p.at>=0&&T-p.at<8)st.push([r.tip,T-p.at]);
    if(T>=h&&T<h+10){const d=T-h;for(let q=0;q<7;q++){const a=-2.6+q*.8+hs(q,i)*.4,rr=2+d*1.6;B.set(r.tip[0]+Math.cos(a)*rr,r.tip[1]+Math.sin(a)*rr*.8+d*d*.06,q%2?INK.hi:INK.col,4)}}
    if(s===cur)tp=r.tip}
   /* 下の指は主人公の足もとをねらうので、床より下は描かない（床で切る。指は床の上をすべって来る） */
   B.outline();const nB=FLOOR*B.w;for(let i=0;i<nB;i++)if(B.c[i])px(i%B.w,i/B.w|0,C(B.c[i]));
   for(const[q,d]of st)pxStar(q[0],q[1],[2,3,3,2,2,1,1,1][d],'#ffffff')}}
  return tp?{x:Math.round(tp[0]),y:Math.round(tp[1])}:null}
 /* 交差に戻るときの「キン」：両手の間に小さな十字 */
 /* ---- 赤い騎士（design/v2/specs.js の SPEC.red。T003）：門のぬしと同じ骨組み・大きさ（約4頭身）の、のまれなかった世界線の騎士。
    兜（ぬしと同じ筒形。角・ひび・鎖はない。白い羽根飾り、まっすぐな目の切れ込みと貫く縦の線、息穴なし）、誓いの赤の鎧、ひびのない金の封印、
    赤い前垂れと「閉じた門」の金の紋章、裏地が金の赤いマント、鍵の輪の柄頭を持つ細い銀の剣（W_RED）、空の鞘、肩当ての鋲・肘とひざの金・胸板の筋・籠手の金（redDetail）。
    くらやみのものではないので、オーラも煙もない。本気（e.rage）は SPEC.red2 の絵（T024） ---- */
 const isRD=e=>!!e&&(e.key==='red'||e.key==='fallen');/* 赤い門のぬし（T035）も同じ骨組みと技の組み立てで動かす */
 const RDW=380,ROX=190,RDH=124;/* RDH：赤の系統のキャンバスの高さ。第二形態の背中の門のアーチ（T036）が頭の上に出ても切れない *//* 赤い騎士のキャンバス：踏みこみ（rdStep でのばした x）のまま突いても、剣先が前で切れない幅。足元のまん中が ROX（キャンバスのまん中） */
 const W_RED={len:27,w:1.1,col:'#d8dce8',hi:'#ffffff',lo:'#7a8098',guard:'#2a1a22',guardHi:'#6a4a50',grip:'#2a1a22',gw:2,ring:'#d8b050',ringHi:'#ffe080'};
 /* 鞘：赤い騎士の腰。ふだんは空のまま（specs.js の sheathDraw） */
 function rdSheath(B,J,T,Q){const k=J.k,h=J.hip,a=add(h,[-1*k,1*k]),b=add(h,[13*k,-5*k]);B.thick(a,b,1.2*k,'#2a1a22','#4a3038','#120810');B.line(a[0],a[1],a[0]+1*k,a[1],'#c8a050');
  if(Q&&Q.sheath){const g=add(a,[-4*k,2*k]);B.thick(a,g,1*k,'#2a1a22','#4a3038','#120810');B.thick(add(g,[-.5*k,-2*k]),add(g,[.5*k,2*k]),.8*k,'#6a4a50','#8a6a70','#120810')}}
 /* 赤い鎧の作りこみ：肩当ての鋲、肘とひざの金の縁、胸板の筋、籠手の金（specs.js の redDetail） */
 function redDetail(B,J,g1,g2){const k=J.k;rivets(B,J.shF,k,3.2,5,g1);for(const K of[J.kneeF,J.elF])for(let a=0;a<6.28;a+=.45)B.set(K[0]+Math.cos(a)*1.9*k,K[1]+Math.sin(a)*1.9*k,(a*3|0)%2?g1:g2,2);
  for(let i=0;i<3;i++){const y=J.sc[1]+(2+i*1.6)*k;B.set(J.sc[0]-4.5*k,y,g1,2);B.set(J.sc[0]-5*k,y,'#5e1626',2)}
  const h=J.hdF;for(let a=-1.2;a<=1.2;a+=.4)B.set(h[0]+Math.cos(a)*1.7*k,h[1]+Math.sin(a)*1.7*k,g1,2)}
 const RED={k:1.25,hk:1.1,lk:.9,tk:.95,one:true,w:W_RED,sheath:rdSheath,
  pal:{arm:'#a8303a',armHi:'#d85a58',armLo:'#5e1626',trim:'#2a1a22',trimHi:'#4a3038',trimLo:'#160c12',chest:'#b8363e',glove:'#2a1a22',under:'#2e2430',underHi:'#4a3c4a',underLo:'#1a1220',foot:'#2a1a22',footHi:'#4a3038'},
  helm:{band:['#d8b050','#ffe080'],glow:'#ffe08a',dents:[[2,1]],plume:'#e8e0d0',plumeHi:'#ffffff',plumeLo:'#9a9080',noHoles:true},
  tabard:{len:14,w:5,col:'#6a1020',hi:'#922030',lo:'#3a0812',edge:'#e0c070',mark:'#f0c850'},
  /* マントの裏地は金：誓いの金 */
  cape:{len:28,wide:1.2,col:'#5a0e1c',hi:'#8a2030',lo:'#2a0610',extra:(B,J,T,c)=>{for(let i=0;i<=8;i++){const u=i/8;B.set(lerp(c.b[0],c.d[0],u),lerp(c.b[1],c.d[1],u),'#b8902a',2)}}},
  /* ひびのない封印：のまれなかった世界線では、封印は割れていない */
  chest:(B,R,k)=>{const c=R([0,-9*k]);B.disc(c[0],c[1],3.2*k,'#d8b050','#ffe080','#8a6a20');B.disc(c[0],c[1],1.5*k,'#a8303a','#d85a58','#5e1626')},
  front:(B,J)=>redDetail(B,J,'#d8b050','#ffe080')};
 /* ---- 赤い騎士の立ち絵と技（design/v2/moves.js の r_idle・r_stance、T003。技は T025） ----
    立ち絵：肩をいからせた前のめりの構え（RI）。切っ先は相手の顔。肩で速く息をし（約35Fで一往復）、ときどき（72Fおき）柄をぎゅっと握り直す
    （そのたびに肩が上がり、切っ先がわずかに沈む）。待機の握り直しは光らず鳴らない（予告の握り直しとまぎれないように。red.md の「構えの予告」） */
 const RI=Object.assign({},PDEF,{ua:2.05,fa:2.55,sw:3.35,ua2:1.65,fa2:2.25,cr:2.6,lean:.1,ff:-10,fb:8});
 /* 構え（r_stance）：正眼（RI）→八相（上から打ち下ろす）・下段（下からすくい上げる）・脇（剣を隠す）。技の構えはこの形から始まる */
 const R8={ua:-.9,fa:-2.6,sw:-1.3,ua2:-.6,fa2:-2.8,cr:2},RG={ua:1.6,fa:1.9,sw:2.35,ua2:1.4,fa2:2.1,cr:3},RWK={ua:-.3,fa:0,sw:.45,ua2:-.5,fa2:.3,cr:2.5,lean:-.1};
 /* 力み（moves.js の赤い騎士の pp）：息・握り直し・振ったあとの泳ぎ。sq＝握り直す時刻（なければ72Fおき）、hs＝当たりの時刻、tt＝その時刻の数え方 */
 const RD_BREATH=.18,RD_SQZ=72;
 function rdPP(Q,t,tt,sq,hs){Q=Object.assign({},Q);Q.cr=(Q.cr||0)+Math.sin(t*RD_BREATH)*.35;hs=hs||[];
  const near=hs.some(h=>tt>h-14&&tt<h+18),ph=sq?Math.max(0,...sq.map(s=>tt>=s&&tt<s+10?Math.sin(Math.PI*(tt-s)/10):0)):(tt%RD_SQZ<10?Math.sin(Math.PI*(tt%RD_SQZ)/10):0);
  if(!near&&ph>0){const m=P.posRedSqz;Q.cr+=.5*ph*m;if(Q.sw!=null)Q.sw-=.07*ph*m;Q.lean=(Q.lean||0)+.04*ph*m}
  for(const h of hs){const d=tt-h;if(d>=0&&d<16){const u=1-d/16;Q.lean=(Q.lean||0)+.14*u*u;Q.ff=(Q.ff!=null?Q.ff:-10)-2*u}}return Q}
 const rdIdle=t=>rdPP(RI,t,t);
 /* ---- 本気の赤い騎士（design/v2/specs.js の SPEC.red2、moves.js の r2_idle。T024） ----
    マントは斬り落としてない。目の光が白く、白い尾を引く。待機は抜き身の剣を両手で握った低い正眼（R2G）で、鞘に納めた居合の構えにはしない。
    削ぎ落とし（moves.js の本気の pp）：切っ先は動かず、握り直さない。ゆっくり深く息をし（約84Fで一往復）、斬るときは吐く息と一緒に腰が沈む */
 const RED2=Object.assign({},RED,{cape:null,helm:Object.assign({},RED.helm,{glow:'#ffffff',extra:(B,R,k)=>{for(let i=1;i<7;i++)B.set(...R([(-4+i*1.6)*k,(-.4+i*.12)*k]),i<3?'#ffffff':'#bfe8ff',5)}})});
 const R2G=Object.assign({},PDEF,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:.22,ff:-11,fb:9});
 function rd2PP(Q,t,tt,hs){Q=Object.assign({},Q);Q.cr=(Q.cr||0)+Math.sin(t*.075)*.3;for(const h of hs||[]){const d=tt-h;if(d>=0&&d<12)Q.cr+=1.0*(1-d/12)}return Q}
 const rd2Idle=t=>rd2PP(R2G,t,t);
 /* ---- 赤い門のぬし（design/v2/specs.js の SPEC.fallen。T035）：赤い騎士の骨組みのまま、くらやみにのまれた姿 ----
    片方だけの角の兜（fallenHelm。羽根飾りの代わりに、くらやみが垂れる）、くすんだ赤の鎧、斬り捨てたマントの代わりのくらやみの触手四本（fallenCape）、
    ひびのある封印（sealCracked）、鎧のひびからにじむくらやみと煙、紋章に染みのある短い前垂れ、くすんだ金の作りこみと籠手からのしたたり、くらやみのオーラ */
 const FALLEN=Object.assign({},RED,{cape:null,
  pal:{arm:'#6e1a2a',armHi:'#9a3040',armLo:'#30081a',trim:'#1a0f24',trimHi:'#3a2450',trimLo:'#0c0614',chest:'#7a1e2e',glove:'#1a0f24',under:'#22142e',underHi:'#3e2456',underLo:'#0c0614',foot:'#1a0f24',footHi:'#3a2450'},
  helm:{type:'bhorn',sides:[1],band:['#6a5020','#9a7a30'],glow:'#ff3050',dents:[[-3,-1],[1,2]],cracks:[[-2,-4],[-1.5,-3],[-2,-2],[-1.5,-1]],crackCol:'#9a5ad0',horn:'#2a2434',hornHi:'#6e6680',hornLo:'#120e18',rings:'#8a6a2a',noHoles:true,
   extra:(B,R,k,T)=>B.tube(R([.5*k,-6*k]),R([6*k,-6*k]),R([8*k,2*k+Math.sin(T*.1)*1.5]),1.5*k,.4*k,INK.col,INK.hi,INK.lo)},
  tabard:{len:11,w:5,col:'#3a0a16',hi:'#5a1424',lo:'#1e040a',edge:'#6a5020',mark:'#8a6a2a',stain:'#4e2c70'},
  chest:(B,R,k,T)=>{const c=R([0,-9*k]);B.disc(c[0],c[1],3.2*k,'#8a6a20','#b8902a','#4a3414');B.disc(c[0],c[1],1.6*k,'#140a10',null,null);B.set(c[0],c[1],'#ff3050',2);crk(B,[[c[0]-3*k,c[1]-2*k],[c[0]-1*k,c[1]],[c[0]-2*k,c[1]+3*k]],'#140a10');veins(B,c,k,T,5,'#4e2c70','#9a5ad0')},
  aura:{r:3,c1:'#3a1430',c2:'#22102a',rim:'#c04070'},
  behind:(B,J,T)=>{const k=J.k;for(let i=0;i<4;i++){const r=add(J.shB,[(1+i)*k,(1+i)*k]),w=Math.sin(T*.07+i*1.3)*3;tentacle(B,r,[r[0]+(6+i*2)*k+w,r[1]+12*k],[r[0]+(4+i*3)*k+w*1.6,r[1]+(24-i*2)*k],1.8*k,.5*k,i===1)}},
  mid:(B,J,T)=>{const k=J.k;crk(B,[add(J.sc,[-4*k,1*k]),add(J.sc,[-2*k,4*k]),add(J.sc,[-3*k,8*k])],INK.eye);crk(B,[add(J.kneeF,[-1*k,1*k]),add(J.kneeF,[0,4*k])],INK.eye);crk(B,[add(J.shF,[-2*k,-1*k]),add(J.shF,[0,2*k]),add(J.shF,[-1*k,4*k])],INK.eye);smoke(B,J.sc[0]+2,J.sc[1]-4,T,9,'#5e3a88');mail(B,J,'#22142e','#4e2c70')},
  front:(B,J,T)=>{redDetail(B,J,'#6a5020','#9a7a30');drips(B,add(J.elF,[0,1*J.k]),J.k,T,2,INK.col)}});
 /* 立ち絵（f_idle）：赤い騎士の正眼のまま、切っ先は動かない。ときどき体ごと「ずれる」（moves.js の glitch）。息も握り直しもない */
 const FLI=Object.assign({},PDEF,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2.0,ff:-9,fb:7,cr:1.5});
 function flPP(Q,t){Q=Object.assign({},Q);const g=(t*7919)%97;if(g<6){Q.x=(Q.x||0)+(g%2?2:-2);Q.hd=(Q.hd||0)+.25}return Q}
 /* ---- 赤い門のぬし 第二形態（design/v2/specs.js の SPEC.fallen2。T036）：中身のない鎧。ひとまわり大きい（k=1.35） ----
    両方の角、割れの多い兜、後ろの腕が触手、背中の触手が門のアーチをつくる（彼自身が門になった。輪の内側は門の向こう、輪の目が赤く光る）、
    胸の板の隙間から核の赤、胸と腰から煙、紫の筋、強いオーラ。足元の水面には、のまれる前の赤い騎士が同じ構えで映る（rdFx の flReflect） */
 function f2Arch(B,J,T){const k=J.k,c=add(J.sc,[4*k,-4*k]),R0=19*k;
  for(let y=-R0;y<=R0*.9;y++)for(let x=-R0;x<=R0;x++){const d=Math.hypot(x,Math.min(0,y));if(d<R0-2&&((x+y)&1)===0)B.set(c[0]+x,c[1]+y,'#120a1c',6)}
  const pts=[add(c,[-R0,R0*.9])];for(let i=0;i<=24;i++){const a=Math.PI+i/24*Math.PI;pts.push(add(c,dir(a,R0)))}pts.push(add(c,[R0,R0*.9]));
  for(let i=0;i+1<pts.length;i++)B.thick(pts[i],pts[i+1],2.2*k,INK.col,INK.hi,INK.lo);
  for(let i=1;i<pts.length-1;i+=3){const p=pts[i],o=dir(Math.atan2(p[1]-c[1],p[0]-c[0])+Math.sin(T*.06+i)*.4,7*k);tentacle(B,p,add(p,[o[0]*.6-1,o[1]*.6]),add(p,o),1.3*k,.4*k,false)}
  for(let i=2;i<pts.length-1;i+=4)B.set(...pts[i].map(Math.round),((T/7|0)+i)%5?INK.eye2:'#140a10',2)}
 const FALLEN2=Object.assign({},RED,{k:1.35,cape:null,tabard:null,tentB:true,
  pal:{arm:'#5a1424',armHi:'#8a2838',armLo:'#2a0614',trim:'#1a0f24',trimHi:'#3a2450',trimLo:'#0c0614',chest:'#1a0f24',glove:'#22142e',under:'#1a0f24',underHi:'#4e2c70',underLo:'#0a0510',foot:'#1a0f24',footHi:'#3a2450'},
  helm:{type:'bhorn',band:['#4a3414','#6a5020'],glow:'#ff3050',dents:[],cracks:[[-2,-4],[-1.5,-3],[-2,-2],[2,-4],[2.5,-3]],crackCol:'#c080ff',horn:'#2a2434',hornHi:'#6e6680',hornLo:'#120e18',rings:'#6a4a14',noHoles:true},
  behind:(B,J,T)=>f2Arch(B,J,T),
  chest:(B,R,k,T,Q)=>{const c=R([0,-9*k]),cs=1+((Q&&Q.core)||0);B.disc(c[0],c[1],2.2*k*cs,'#ff3050','#ffb0a0','#a01030');B.set(c[0],c[1],'#ffffff',2);for(const sd of[-1,1])B.poly([R([sd*1.8*k,-13*k]),R([sd*6*k,-13*k]),R([sd*5*k,-6*k]),R([sd*1.8*k,-7*k])],'#5a1424','#8a2838','#2a0614')},
  mid:(B,J,T)=>{smoke(B,J.sc[0],J.sc[1]-6,T,10,'#7a4ab0');smoke(B,J.hip[0],J.hip[1],T+9,8,'#7a4ab0');veins(B,add(J.sc,[0,5*J.k]),J.k,T,6,'#6a3a90','#c080ff')},
  front:null,aura:{r:4,c1:'#46205e',c2:'#2a1238',rim:'#ff4a8a'}});
 /* 立ち絵（f2_idle）：ゆっくり腰が上下する（cr 2↔3、120Fで一往復）。ずれはない */
 const F2I=Object.assign({},PDEF,{ua:1.95,fa:2.7,sw:3.5,ua2:1.2,fa2:1.8,ff:-9,fb:7,cr:2,lean:.05});
 const f2Idle=t=>Object.assign({},F2I,{cr:2.5-Math.cos(t*TAU/120)*.5});
 /* 水面の映り姿（moves.js の reflection）：のまれる前の赤い騎士が、本体と同じ構えで映る。足元から下へ半分の高さに、ゆらいで、市松に間引いて暗く */
 function flReflect(e,x,y,posture){const B=new Buf(RDW,RDH);knight(B,ROX,RDH,RED,posture,G.anim);B.outline();const t=G.anim;
  for(let yy=0;yy<RDH;yy++)for(let xx=0;xx<RDW;xx++){const c=B.c[yy*RDW+xx];if(!c)continue;const sy=y+2+Math.round((RDH-yy)*.5),sx=Math.round(x-ROX+xx+Math.sin(sy*.5+t*.12));if((sx+sy)%2===0)px(sx,sy,mixC(c,'#0c0a14',.45))}}
 const isFL=e=>!!e&&e.key==='fallen';
 /* 膝をつく（撃破は T040）・ブレイク（parried.js の R_BRK：切っ先が床まで落ち、肩でとても速く息をし、ときどき柄を握り直して上げようとして上がらない。崩れ方は T030） */
 const RKN=Object.assign({},RI,{kn:1,lean:.3,ua:2.2,fa:1.3,sw:1.57,ua2:2,fa2:1.4,hd:.4});
 const RBRK=t=>{const b=Math.sin(t*TAU/24),g=t%48<8?Math.sin((t%48)/8*Math.PI):0;return Object.assign({},RI,{x:2,ua:1.85+g*.3,fa:1.8+g*.35,sw:2.45,ua2:1.75+g*.3,fa2:1.7+g*.35,lean:.08,hd:.5,cr:4.6+b*1.1})};
 /* ---- 赤い騎士の技（design/v2/moves.js の r_two・r_swap・r_three・r_combo4・r_delay・r_thrust・r_feint・r_kamae・r_counter・r_seefeint・r_zanshin・r_zanpunish。T025） ----
    キーは資料集の最後のキー（RESPACE・COMBO・YK・角度の回り道の直しを通したあと）を写したもの。c＝合図、h＝当たり、yk＝予告の握り直し（資料集のカードの時刻）。
    ゲームの撃の時刻（構え始め・予告・合図・当たり）はカードと同じなので、それを区切りにして資料集の時刻へ写す（開発パネルで間を変えても、区切りの間だけが伸び縮みする）。
    両手で叩き払う（r_parry）は、ゲームでは打ち合いの中にしか出ないので T028 で入れる */
 const RDMV=(I=>({
  two:{id:'r_two',c:[70,100],h:[98,128],yk:[22,52],k:[[0,I],[14,{ua:5.083,fa:3.383,sw:5.683,ua2:-0.6,fa2:3.483,cr:3,lean:-0.2,x:6}],[70,{ua:5.083,fa:3.383,sw:5.683,ua2:-0.6,fa2:3.483,cr:3,lean:-0.2,x:6},'lin'],[92,{ua:5.083,fa:3.383,sw:5.783,ua2:-0.6,fa2:3.483,cr:3.2,lean:-0.22,x:7}],[95,{ua:3.883,fa:3.783,sw:4.283,ua2:-2.2,fa2:3.683,x:-10,lean:0.15,cr:3},'in'],[98,{ua:2.2,fa:2,sw:2.5,ua2:-4.283,fa2:1.9,x:-40,lean:0.4,ff:-15,fb:10,cr:4.2},'in'],[102,{ua:1.6,fa:1.5,sw:2.15,ua2:-4.883,fa2:1.4,x:-44,lean:0.5,ff:-18,fb:12,cr:5.5},'out'],[107,{ua:1,fa:1.15,sw:1.65,ua2:-5.383,fa2:1.05,x:-42,lean:0.38,ff:-18,fb:12,cr:5.6},'io'],[123,{ua:1,fa:1.15,sw:1.65,ua2:-5.383,fa2:1.05,x:-42,lean:0.38,ff:-18,fb:12,cr:5.6},'lin'],[128,{ua:3.683,fa:3.333,sw:3.933,ua2:-2.75,fa2:3.233,x:-36,lean:0.05,ff:-15,fb:10,cr:3},'in'],[133,{ua:4.283,fa:4.083,sw:4.683,ua2:-2.15,fa2:3.983,x:-34,lean:-0.12,ff:-14,fb:10,cr:2.2},'out'],[156,{ua:4.283,fa:4.083,sw:4.683,ua2:-2.15,fa2:3.983,x:-34,lean:-0.1,ff:-14,fb:10,cr:2.6}],[176,{ua:2.05,fa:2.55,sw:3.35,ua2:-4.633,fa2:2.25,cr:2.6,lean:0.1,ff:-10,fb:8},'io']]},
  swap:{id:'r_swap',c:[82,124],h:[110,152],yk:[22,64],k:[[0,I],[14,{ua:1.9,fa:1.4,sw:2,lean:0.2,cr:4.2,x:2,ua2:1.7,fa2:1.3}],[82,{ua:1.9,fa:1.4,sw:2,lean:0.2,cr:4.2,x:2,ua2:1.7,fa2:1.3},'lin'],[107,{ua:1.9,fa:1.4,sw:2,lean:0.2,cr:4.2,x:2,ua2:1.7,fa2:1.3}],[110,{ua:3.533,fa:3.383,sw:3.983,lean:0.05,cr:2.6,ff:-12,fb:9,x:-44,ua2:3.333,fa2:3.283},'in'],[113,{ua:3.533,fa:3.383,sw:3.983,lean:0.05,cr:2.6,ff:-12,fb:9,x:-44,ua2:3.333,fa2:3.283}],[117,{ua:4.383,fa:4.683,sw:5.583,lean:-0.15,cr:2.5,x:-40,ua2:4.183,fa2:4.583},'out'],[149,{ua:4.383,fa:4.683,sw:5.583,lean:-0.15,cr:2.5,x:-40,ua2:4.183,fa2:4.583}],[152,{ua:1.9,fa:2.2,sw:2.65,lean:0.32,cr:3.6,ff:-13,fb:9,x:-46,ua2:1.7,fa2:2.1},'in'],[155,{ua:1.9,fa:2.2,sw:2.65,lean:0.32,cr:3.6,ff:-13,fb:9,x:-46,ua2:1.7,fa2:2.1}],[160,{ua:1.65,fa:1.95,sw:2.4,lean:0.36,cr:4,ff:-13,fb:9,x:-46,ua2:1.45,fa2:1.85},'out'],[182,{ua:1.65,fa:1.95,sw:2.4,lean:0.36,cr:4,ff:-13,fb:9,x:-46,ua2:1.45,fa2:1.85}],[200,I,'io']]},
  tri:{id:'r_three',c:[112,148,184],h:[140,176,212],yk:[22,58,94],k:[[0,I],[14,{ua:1.2,fa:3,sw:3.14,lean:-0.14,cr:3.2,x:10,ua2:1,fa2:2.9}],[112,{ua:1.2,fa:3,sw:3.14,lean:-0.14,cr:3.2,x:10,ua2:1,fa2:2.9},'lin'],[137,{ua:1.2,fa:3,sw:3.14,lean:-0.14,cr:3.2,x:10,ua2:1,fa2:2.9}],[140,{ua:3.1,fa:3.12,sw:3.14,lean:0.3,cr:3.6,ff:-14,fb:10,x:-40,ua2:2.9,fa2:3.02},'in'],[143,{ua:3.1,fa:3.12,sw:3.14,lean:0.3,cr:3.6,ff:-14,fb:10,x:-40,ua2:2.9,fa2:3.02}],[147,{ua:1.2,fa:3,sw:3.14,lean:-0.14,cr:3.2,x:-30,ua2:1,fa2:2.9},'out'],[173,{ua:1.2,fa:3,sw:3.14,lean:-0.14,cr:3.2,x:-30,ua2:1,fa2:2.9}],[176,{ua:3.1,fa:3.12,sw:3.14,lean:0.3,cr:3.6,ff:-14,fb:10,x:-40,ua2:2.9,fa2:3.02},'in'],[179,{ua:3.1,fa:3.12,sw:3.14,lean:0.3,cr:3.6,ff:-14,fb:10,x:-40,ua2:2.9,fa2:3.02}],[183,{ua:1.2,fa:3,sw:3.14,lean:-0.14,cr:3.2,x:-30,ua2:1,fa2:2.9},'out'],[209,{ua:1.2,fa:3,sw:3.14,lean:-0.14,cr:3.2,x:-30,ua2:1,fa2:2.9}],[212,{ua:3.1,fa:3.12,sw:3.14,lean:0.3,cr:3.6,ff:-14,fb:10,x:-40,ua2:2.9,fa2:3.02},'in'],[215,{ua:3.1,fa:3.12,sw:3.14,lean:0.3,cr:3.6,ff:-14,fb:10,x:-40,ua2:2.9,fa2:3.02}],[220,{ua:3.1,fa:3.12,sw:3.14,lean:0.34,cr:3.8,ff:-14,fb:10,x:-40,ua2:2.9,fa2:3.02},'out'],[242,{ua:3.1,fa:3.12,sw:3.14,lean:0.34,cr:3.8,ff:-14,fb:10,x:-40,ua2:2.9,fa2:3.02}],[270,I,'io']]},
  combo4:{id:'r_combo4',c:[172,214,256,306],h:[200,242,284,334],yk:[20,62,104,154],k:[[0,I],[12,{ua:4.383,fa:4.683,sw:5.583,lean:-0.15,cr:2.5,x:4,ua2:4.183,fa2:4.583}],[172,{ua:4.383,fa:4.683,sw:5.583,lean:-0.15,cr:2.5,x:4,ua2:4.183,fa2:4.583},'lin'],[197,{ua:4.383,fa:4.683,sw:5.583,lean:-0.15,cr:2.5,x:4,ua2:4.183,fa2:4.583}],[200,{ua:1.9,fa:2.2,sw:2.65,lean:0.32,cr:3.6,ff:-13,fb:9,x:-44,ua2:1.7,fa2:2.1},'in'],[203,{ua:1.9,fa:2.2,sw:2.65,lean:0.32,cr:3.6,ff:-13,fb:9,x:-44,ua2:1.7,fa2:2.1}],[207,{ua:1.9,fa:1.4,sw:2,lean:0.2,cr:4.2,x:-42,ua2:1.7,fa2:1.3},'out'],[239,{ua:1.9,fa:1.4,sw:2,lean:0.2,cr:4.2,x:-42,ua2:1.7,fa2:1.3}],[242,{ua:3.533,fa:3.383,sw:3.983,lean:0.05,cr:2.6,ff:-12,fb:9,x:-44,ua2:3.333,fa2:3.283},'in'],[245,{ua:3.533,fa:3.383,sw:3.983,lean:0.05,cr:2.6,ff:-12,fb:9,x:-44,ua2:3.333,fa2:3.283}],[249,{ua:4.383,fa:4.683,sw:5.583,lean:-0.15,cr:2.5,x:-40,ua2:4.183,fa2:4.583},'out'],[281,{ua:4.383,fa:4.683,sw:5.583,lean:-0.15,cr:2.5,x:-40,ua2:4.183,fa2:4.583}],[284,{ua:1.9,fa:2.2,sw:2.65,lean:0.32,cr:3.6,ff:-13,fb:9,x:-44,ua2:1.7,fa2:2.1},'in'],[287,{ua:1.9,fa:2.2,sw:2.65,lean:0.32,cr:3.6,ff:-13,fb:9,x:-44,ua2:1.7,fa2:2.1}],[291,{ua:1.2,fa:3,sw:3.14,lean:-0.14,cr:3.2,x:-34,ua2:1,fa2:2.9},'out'],[331,{ua:1.2,fa:3,sw:3.14,lean:-0.14,cr:3.2,x:-34,ua2:1,fa2:2.9}],[334,{ua:3.1,fa:3.12,sw:3.14,lean:0.3,cr:3.6,ff:-14,fb:10,x:-40,ua2:2.9,fa2:3.02},'in'],[337,{ua:3.1,fa:3.12,sw:3.14,lean:0.3,cr:3.6,ff:-14,fb:10,x:-40,ua2:2.9,fa2:3.02}],[342,{ua:3.1,fa:3.12,sw:3.14,lean:0.34,cr:3.8,ff:-14,fb:10,x:-40,ua2:2.9,fa2:3.02},'out'],[364,{ua:3.1,fa:3.12,sw:3.14,lean:0.34,cr:3.8,ff:-14,fb:10,x:-40,ua2:2.9,fa2:3.02}],[400,I,'io']]},
  delay:{id:'r_delay',c:[52],h:[80],k:[[0,I],[14,{ua:1.2,fa:3,sw:3.14,x:4,cr:3}],[60,{ua:1.2,fa:3,sw:3.14,x:5,cr:3.5}],[76,{ua:1.2,fa:3,sw:3.14,x:5,cr:3.5},'io'],[80,{ua:3.1,fa:3.12,sw:3.14,ua2:2.8,fa2:2.9,x:-40,lean:0.2,ff:-13,fb:9},'in'],[100,{ua:3.1,fa:3.12,sw:3.14,ua2:2.8,fa2:2.9,x:-40,lean:0.2,ff:-13,fb:9}],[126,I]]},
  thrust:{id:'r_thrust',c:[18],h:[46],k:[[0,I],[18,{ua:1.2,fa:3,sw:3.14,x:4,cr:3}],[32,{ua:1.2,fa:3,sw:3.14,x:4,cr:3}],[42,{ua:1.2,fa:3,sw:3.14,x:4,cr:3},'io'],[46,{ua:3.1,fa:3.12,sw:3.14,ua2:2.8,fa2:2.9,x:-40,lean:0.2,ff:-13,fb:9},'in'],[70,{ua:3.1,fa:3.12,sw:3.14,ua2:2.8,fa2:2.9,x:-40,lean:0.2,ff:-13,fb:9}],[104,I]]},
  feint:{id:'r_feint',c:[20],h:[],k:[[0,I],[18,I],[22,{ua:-0.5,fa:3.983,sw:5.283,ua2:-0.6,fa2:3.483,cr:3,x:-6,lean:0.12},'out'],[34,{ua:-0.5,fa:3.983,sw:5.283,ua2:-0.6,fa2:3.483,cr:3,x:-6,lean:0.12}],[50,I,'io'],[100,I]]},
  kamae:{id:'r_kamae',c:[],h:[],k:[[0,{ua:-0.4,fa:-0.1,sw:0.35,ua2:-0.3,fa2:0.1,cr:3.5,lean:-0.05,ff:-10,fb:8}],[120,{ua:-0.4,fa:-0.1,sw:0.35,ua2:-0.3,fa2:0.1,cr:3.5,lean:-0.05,ff:-10,fb:8}]]},
  counter:{id:'r_counter',c:[32],h:[60],k:[[0,{ua:-0.4,fa:-0.1,sw:0.35,ua2:-0.3,fa2:0.1,cr:3.5,lean:-0.05,ff:-10,fb:8}],[20,{ua:-0.4,fa:-0.1,sw:0.35,ua2:-0.3,fa2:0.1,cr:3.5,lean:-0.05,ff:-10,fb:8}],[26,{ua:2.6,fa:-2.65,sw:-2.2,ua2:1,fa2:2,cr:2}],[32,{ua:5.383,fa:-2.6,sw:-1.3,ua2:-0.6,fa2:3.483,cr:2}],[58,{ua:5.383,fa:-2.6,sw:-1.3,ua2:-0.6,fa2:3.483,cr:2}],[60,{ua:7.793,fa:-4.473,sw:-4.023,ua2:1.41,fa2:1.71,x:-44,lean:0.25,ff:-12,fb:9},'in'],[65,{ua:7.863,fa:-4.603,sw:-4.233,ua2:1.48,fa2:1.58,x:-44,lean:0.31,ff:-12,fb:9},'out'],[90,{ua:7.863,fa:-4.603,sw:-4.233,ua2:1.48,fa2:1.58,x:-44,lean:0.31,ff:-12,fb:9}],[112,{ua:5.883,fa:-6.383,sw:-5.233,ua2:-0.3,fa2:0.1,cr:4.1,lean:-0.05,ff:-10,fb:8},'io'],[130,{ua:5.883,fa:-6.383,sw:-5.933,ua2:-0.3,fa2:0.1,cr:3.5,lean:-0.05,ff:-10,fb:8}]]},
  see:{id:'r_seefeint',c:[20,34],h:[62],k:[[0,I],[12,I],[18,{ua:-0.5,fa:3.983,sw:5.283,ua2:-0.6,fa2:3.483,cr:3,x:-6,lean:0.12},'out'],[30,{ua:-0.5,fa:3.983,sw:5.283,ua2:-0.6,fa2:3.483,cr:3,x:-6,lean:0.12}],[34,{ua:-0.9,fa:3.683,sw:4.983,ua2:-0.6,fa2:3.483,cr:2}],[60,{ua:-0.9,fa:3.683,sw:4.983,ua2:-0.6,fa2:3.483,cr:2}],[62,{ua:1.51,fa:1.81,sw:2.26,ua2:1.41,fa2:1.71,x:-44,lean:0.25,ff:-12,fb:9},'in'],[67,{ua:1.58,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-44,lean:0.31,ff:-12,fb:9},'out'],[92,{ua:1.58,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-44,lean:0.31,ff:-12,fb:9}],[114,{ua:2.05,fa:2.55,sw:4.05,ua2:1.65,fa2:2.25,cr:3.2,lean:0.1,ff:-10,fb:8},'io'],[132,I]]},
  zan:{id:'r_zanshin',c:[12],h:[40],k:[[0,I],[14,{ua:-0.9,fa:3.683,sw:4.983,ua2:-0.6,fa2:3.483,cr:2}],[28,{ua:-0.9,fa:3.683,sw:4.983,ua2:-0.6,fa2:3.483,cr:2}],[36,{ua:-0.9,fa:3.683,sw:4.983,ua2:-0.6,fa2:3.483,cr:2},'io'],[40,{ua:1.962,fa:1.902,sw:2.05,ua2:2.262,fa2:2.202,x:-44,lean:0.25,ff:-12,fb:9},'in'],[45,{ua:2.095,fa:1.895,sw:2.05,ua2:2.395,fa2:2.195,x:-44,lean:0.31,ff:-12,fb:9},'out'],[100,{ua:2.095,fa:1.895,sw:2.05,ua2:2.395,fa2:2.195,x:-44,lean:0.31,ff:-12,fb:9}],[114,{ua:2.05,fa:2.55,sw:4.05,ua2:1.65,fa2:2.25,cr:3.2,lean:0.1,ff:-10,fb:8},'io'],[126,I]]},
  zanp:{id:'r_zanpunish',c:[12,66],h:[40,94],k:[[0,I],[12,{ua:-0.9,fa:3.683,sw:4.983,ua2:-0.6,fa2:3.483,cr:2}],[28,{ua:-0.9,fa:3.683,sw:4.983,ua2:-0.6,fa2:3.483,cr:2}],[36,{ua:-0.9,fa:3.683,sw:4.983,ua2:-0.6,fa2:3.483,cr:2},'io'],[40,{ua:1.962,fa:1.902,sw:2.05,ua2:2.262,fa2:2.202,x:-44,lean:0.25,ff:-12,fb:9},'in'],[43,{ua:1.962,fa:1.902,sw:2.05,ua2:2.262,fa2:2.202,x:-44,lean:0.25,ff:-12,fb:9},'io'],[45,{ua:2.095,fa:1.895,sw:2.05,ua2:2.395,fa2:2.195,x:-44,lean:0.31,ff:-12,fb:9},'out'],[60,{ua:2.095,fa:1.895,sw:2.05,ua2:2.395,fa2:2.195,x:-44,lean:0.31,ff:-12,fb:9}],[66,{ua:2,fa:3.433,sw:3.883,ua2:2.9,fa2:2.6,x:-44,lean:0.25,ff:-12,fb:9}],[92,{ua:2,fa:3.433,sw:3.883,ua2:2.9,fa2:2.6,x:-44,lean:0.25,ff:-12,fb:9}],[94,{ua:2.15,fa:2.45,sw:2.9,ua2:1.95,fa2:2.05,x:-48,lean:0.25,ff:-12,fb:9},'in'],[120,{ua:2.15,fa:2.45,sw:2.9,ua2:1.95,fa2:2.05,x:-48,lean:0.25,ff:-12,fb:9}],[146,I]]} }))(RI);
 const RD_ONE=new Set(['two','swap','tri','combo4','thrust','delay']);
 const EZR={lin:u=>u,io:u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,out:u=>1-Math.pow(1-u,3),in:u=>u*u*u,snap:u=>u<1?0:1};
 /* 資料集の poseAt0（キーの外は端のキー、足りない項目は立ち絵 RI から） */
 function rdAt(ks,t,I0){const I=I0||RI;if(t<=ks[0][0])return Object.assign({},I,ks[0][1]);const Z=ks[ks.length-1];if(t>=Z[0])return Object.assign({},I,Z[1]);
  let a=ks[0],b=Z;for(const k of ks){if(k[0]<=t)a=k;if(k[0]>=t){b=k;break}}if(a===b||a[0]===b[0])return Object.assign({},RI,a[1]);
  const u=EZR[b[2]||'io']((t-a[0])/(b[0]-a[0])),o=Object.assign({},RI);for(const q of new Set([...Object.keys(a[1]),...Object.keys(b[1])])){const A=a[1][q]!==undefined?a[1][q]:RI[q],Bq=b[1][q]!==undefined?b[1][q]:RI[q];o[q]=typeof A==='number'&&typeof Bq==='number'?lerp(A,Bq,u):(u<.5?A:Bq)}return o}
 /* ゲームの時刻 → 資料集の時刻：区切り（ゲーム, 資料集）のあいだは直線で、外は同じ速さで */
 function rdMap(A){const S2=[];for(const p of A.filter(p=>p[0]!=null&&isFinite(p[0])).sort((x,y)=>x[0]-y[0])){const l=S2[S2.length-1];if(l&&(p[0]<=l[0]||p[1]<=l[1]))continue;S2.push(p)}
  return g=>{if(!S2.length)return g;if(g<=S2[0][0])return S2[0][1]+(g-S2[0][0]);const Z=S2[S2.length-1];if(g>=Z[0])return Z[1]+(g-Z[0]);for(let i=1;i<S2.length;i++)if(g<=S2[i][0]){const a=S2[i-1],b=S2[i];return a[1]+(g-a[0])*(b[1]-a[1])/(b[0]-a[0])}return g}}
 /* 一つの撃だけを型にあてる（打ち合い・切り返しなど、資料集に同じカードがない撃）：打ち下ろし＝四連撃の一撃目、すくい上げ＝逆の二連撃の一撃目、突き＝突き */
 const rdOne=s=>{const[m,i]=s.mv==='cut'?['combo4',0]:s.mv==='cut2'?['swap',0]:s.mv==='zan'?['zan',0]:['thrust',0],M=RDMV[m];return{M,seg:'1'+s.mv+s.impact,map:rdMap([[s.cue,M.c[i]],[s.impact,M.h[i]]]),hs:[M.h[i]]}};
 /* いまの撃から、資料集のどの技を、どの区切りで動かすか */
 function rdPlan(e){const all=G.strikes||[],ss=all.filter(isMain),f=all.find(s=>s.fake),kae=ss.find(s=>s.kae),mn=ss.filter(s=>!s.kae);
  /* 切り返し（こちらが斬った直後の素早いひと振り）は、それが終わるまでそれだけを動かす */
  if(kae&&(G.et<kae.impact+10||!mn.length))return rdOne(kae);
  let id=null,A=[];
  if(mn.length===1&&mn[0].counter){id='counter';const s=mn[0];A=[[s.start,20],[s.cue,32],[s.impact,60]]}
  else if(mn.length===1&&mn[0].see){id='see';const s=mn[0];A=[[f?f.cue:s.start-14,20],[s.cue,34],[s.impact,62]]}
  else if(mn[0]&&mn[0].mv==='zan'){const z=mn[0],s2=mn[1];id=z.zp||s2?'zanp':'zan';A=[[z.cue,12],[z.impact,40]];if(s2)A.push([s2.cue,66],[s2.impact,94])}
  else if(!mn.length&&f){id='feint';A=[[f.cue,20]]}
  else if(RD_ONE.has(e.lastMv)&&RDMV[e.lastMv].h.length===mn.length){id=e.lastMv;const M=RDMV[id],pg=(G.pings||[]).filter(p=>p.yk==='ring').map(p=>p.t).sort((a,b)=>a-b);
   A.push([mn[0].start,0]);mn.forEach((s,i)=>A.push([s.cue,M.c[i]],[s.impact,M.h[i]]));if(M.yk)M.yk.forEach((b,i)=>{if(pg[i]!=null)A.push([pg[i],b])})}
  if(!id){const cur=ss.find(s=>!s.done)||ss[ss.length-1];return cur?rdOne(cur):null}
  const M=RDMV[id];return{M,seg:id,map:rdMap(A),hs:M.h,sq:id==='delay'?[22,34,46,58]:M.yk}}
 /* ---- 本気の赤い騎士の技（design/v2/moves.js の r2_iai・r2_iai2・r2_hold・r2_holdfeint・r2_thrust・r2_silent・r2_moon・r2_tsubame・r2_juji・r2_double・r2_seefeint・r2_kamae・r2_counter・r2_zanpunish。T026） ----
    キーは資料集の最後のキー（居合の納刀 IAIWRAP・予告 YK・連撃の間を通したあと）を写したもの。c＝本物の合図、f＝紫の輪（フェイント）、h＝当たり、yk＝予告（切っ先が光って鍔が鳴る。弐の居合は目）。
    sw:null は剣が鞘の中（居合の技は、正眼から納刀のチンで始まり、斬り終えたら抜き身のまま正眼に戻る）。区切りの写し方は赤い騎士と同じ（rdMap）。参段は後回し（入れない）。
    打ち合い（rally）は T028 まで、撃ごとに型をあてる */
 const RD2MV={
  iai:{id:'r2_iai',c:[34],f:[],h:[62],k:[[0,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}],[8,{ua:1.7,fa:2.2,sw:3.05,ua2:1.4,fa2:2.6,cr:4,lean:0.15,ff:-11,fb:8,sheath:0},'io'],[10,{ua:1.7,fa:2.2,sw:null,sheath:1,ua2:1.4,fa2:2.6,ff:-12,fb:8,cr:4.5,lean:0.18,hd:0.1},'snap'],[20,{ua:1.7,fa:2.2,sw:null,sheath:1,ua2:1.4,fa2:2.6,ff:-12,fb:8,cr:4.5,lean:0.18,hd:0.1}],[60,{ua:1.7,fa:2.2,sw:null,sheath:1,ua2:1.4,fa2:2.6,ff:-12,fb:8,cr:4.5,lean:0.18,hd:0.1}],[61,{ua:3.1,fa:3,sw:6.4332,ua2:0.9,fa2:0.6,sheath:0,x:-66,lean:0.2,cr:5,ff:-14,fb:10},'snap'],[110,{ua:3.1,fa:3,sw:6.4332,ua2:0.9,fa2:0.6,sheath:0,x:-66,lean:0.2,cr:5,ff:-14,fb:10}],[128,{ua:2.45,fa:1.85,sw:8.9832,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0},'io'],[140,{ua:2.45,fa:1.85,sw:8.9832,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}]]},
  iai2:{id:'r2_iai2',c:[122,184],f:[],h:[150,212],yk:[42,104],k:[[0,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}],[8,{ua:1.7,fa:2.2,sw:3.05,ua2:1.4,fa2:2.6,cr:4,lean:0.15,ff:-11,fb:8,sheath:0},'io'],[10,{ua:1.7,fa:2.2,sw:null,sheath:1,ua2:1.4,fa2:2.6,ff:-12,fb:8,cr:4.5,lean:0.18,hd:0.1},'snap'],[20,{ua:1.7,fa:2.2,sw:null,sheath:1,ua2:1.4,fa2:2.6,ff:-12,fb:8,cr:4.5,lean:0.18,hd:0.1}],[32,{ua:1.7,fa:2.2,sw:null,sheath:1,ua2:1.4,fa2:2.6,ff:-5,fb:15,cr:4,lean:0.38,hd:0.1,x:4},'out'],[34,{ua:1.7,fa:2.2,sw:null,sheath:1,ua2:1.4,fa2:2.6,ff:-5,fb:15,cr:4,lean:0.38,hd:0.1,x:4}],[122,{ua:1.7,fa:2.2,sw:null,sheath:1,ua2:1.4,fa2:2.6,ff:-5,fb:15,cr:4,lean:0.38,hd:0.1,x:4},'lin'],[149,{ua:1.7,fa:2.2,sw:null,sheath:1,ua2:1.4,fa2:2.6,ff:-5,fb:15,cr:4,lean:0.38,hd:0.1,x:4}],[150,{ua:3.1,fa:3,sw:6.4332,ua2:0.9,fa2:0.6,sheath:0,x:-66,lean:0.2,cr:5,ff:-14,fb:10},'snap'],[161,{ua:3.1,fa:3,sw:6.4332,ua2:0.9,fa2:0.6,sheath:0,x:-66,lean:0.2,cr:5,ff:-14,fb:10}],[162,{ua:1.7,fa:2.2,sw:null,sheath:1,ua2:1.4,fa2:2.6,ff:-12,fb:8,cr:4.5,lean:0.18,hd:0.1,x:-62},'snap'],[182,{ua:1.7,fa:2.2,sw:null,sheath:1,ua2:1.4,fa2:2.6,ff:-12,fb:8,cr:4.5,lean:0.18,hd:0.1,x:-62},'lin'],[211,{ua:1.7,fa:2.2,sw:null,sheath:1,ua2:1.4,fa2:2.6,ff:-12,fb:8,cr:4.5,lean:0.18,hd:0.1,x:-62}],[212,{ua:3.1,fa:3,sw:6.4332,ua2:0.9,fa2:0.6,sheath:0,x:0,lean:-0.1,cr:5,ff:-14,fb:10},'snap'],[238,{ua:3.1,fa:5.9832,sw:6.4332,ua2:0.9,fa2:0.6,sheath:0,x:0,lean:0.2,cr:5,ff:-14,fb:10}],[256,{ua:2.45,fa:8.1332,sw:8.9832,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0},'io'],[298,{ua:2.45,fa:8.1332,sw:8.9832,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}]]},
  hold:{id:'r2_hold',c:[78],f:[],h:[106],k:[[0,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}],[20,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:5.5,lean:0.28,ff:-11,fb:9,sheath:0}],[105,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:5.5,lean:0.28,ff:-11,fb:9,sheath:0}],[106,{ua:3.1,fa:3.12,sw:3.14,ua2:2.85,fa2:2.95,x:-54,lean:0.38,ff:-15,fb:11,cr:4.5,sheath:0},'in'],[140,{ua:3.1,fa:3.12,sw:3.14,ua2:2.85,fa2:2.95,x:-54,lean:0.38,ff:-15,fb:11,cr:4.5,sheath:0}],[160,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0},'io'],[180,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}]]},
  holdfeint:{id:'r2_holdfeint',c:[94],f:[48],h:[122],k:[[0,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}],[20,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:5.5,lean:0.28,ff:-11,fb:9,sheath:0}],[48,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:5.9,lean:0.32,ff:-11,fb:9,sheath:0}],[54,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:5.5,lean:0.28,ff:-11,fb:9,sheath:0}],[121,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:5.5,lean:0.28,ff:-11,fb:9,sheath:0}],[122,{ua:3.1,fa:3.12,sw:3.14,ua2:2.85,fa2:2.95,x:-54,lean:0.38,ff:-15,fb:11,cr:4.5,sheath:0},'in'],[150,{ua:3.1,fa:3.12,sw:3.14,ua2:2.85,fa2:2.95,x:-54,lean:0.38,ff:-15,fb:11,cr:4.5,sheath:0}],[170,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0},'io'],[190,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}]]},
  thrust:{id:'r2_thrust',c:[14],f:[],h:[42],k:[[0,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}],[14,{ua:1.2,fa:3,sw:3.14,ua2:1,fa2:2.8,x:8,cr:5.5,lean:-0.1,ff:-12,fb:10,sheath:0},'out'],[41,{ua:1.2,fa:3,sw:3.14,ua2:1,fa2:2.8,x:8,cr:5.5,lean:-0.1,ff:-12,fb:10,sheath:0}],[42,{ua:3.05,fa:3,sw:3.14,ua2:0.35,fa2:0.6,lean:0.45,ff:-16,fb:12,cr:4.5,x:-56,sheath:0},'in'],[80,{ua:3.05,fa:3,sw:3.14,ua2:0.35,fa2:0.6,lean:0.45,ff:-16,fb:12,cr:4.5,x:-56,sheath:0}],[110,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0},'io'],[140,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}]]},
  silent:{id:'r2_silent',c:[],f:[],h:[62],k:[[0,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}],[8,{ua:1.7,fa:2.2,sw:3.05,ua2:1.4,fa2:2.6,cr:4,lean:0.15,ff:-11,fb:8,sheath:0},'io'],[10,{ua:1.7,fa:2.2,sw:null,sheath:1,ua2:1.4,fa2:2.6,ff:-12,fb:8,cr:4.5,lean:0.18,hd:0.1},'snap'],[20,{ua:1.7,fa:2.2,sw:null,sheath:1,ua2:1.4,fa2:2.6,ff:-12,fb:8,cr:4.5,lean:0.18,hd:0.1}],[34,{ua:1.7,fa:2.2,sw:null,sheath:1,ua2:1.4,fa2:2.6,ff:-12,fb:8,cr:4.8,lean:0.18,hd:0.1}],[61,{ua:1.7,fa:2.2,sw:null,sheath:1,ua2:1.4,fa2:2.6,ff:-12,fb:8,cr:4.8,lean:0.18,hd:0.1}],[62,{ua:3.1,fa:3,sw:6.4332,ua2:0.9,fa2:0.6,sheath:0,x:-66,lean:0.2,cr:5,ff:-14,fb:10},'snap'],[110,{ua:3.1,fa:3,sw:6.4332,ua2:0.9,fa2:0.6,sheath:0,x:-66,lean:0.2,cr:5,ff:-14,fb:10}],[128,{ua:2.45,fa:1.85,sw:8.9832,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0},'io'],[160,{ua:2.45,fa:1.85,sw:8.9832,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}]]},
  moon:{id:'r2_moon',c:[14],f:[],h:[42],k:[[0,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}],[10,{ua:1.95,fa:2.7,sw:3.5,ua2:1.5,fa2:2.3,sheath:0,cr:3,lean:0.15}],[14,{ua:3.6832,fa:4.0832,sw:6.4832,sheath:0,cr:2,lean:-0.1}],[34,{ua:3.6832,fa:4.0832,sw:6.4832,sheath:0,cr:2.2,lean:-0.12}],[39,{ua:3.5832,fa:3.5332,sw:4.2832,ua2:3.7832,fa2:3.4832,x:-24,lean:0.1,cr:3,sheath:0},'in'],[42,{ua:1.6,fa:1.9,sw:2.35,ua2:1.4,fa2:1.8,x:-46,lean:0.32,ff:-13,fb:9,cr:4.2,sheath:0},'in'],[46,{ua:2.2875,fa:2.2875,sw:2.25,ua2:2.0875,fa2:2.1875,x:-46,lean:0.38,ff:-14,fb:10,cr:5,sheath:0},'out'],[56,{ua:1.75,fa:2.15,sw:2.6,ua2:1.6,fa2:2.05,x:-38,lean:0.26,ff:-14,fb:10,cr:5.2,sheath:0},'io'],[80,{ua:1.75,fa:2.15,sw:2.6,ua2:1.6,fa2:2.05,x:-38,lean:0.24,ff:-14,fb:10,cr:5.2,sheath:0}],[108,{ua:1.95,fa:2.7,sw:3.5,ua2:1.5,fa2:2.3,sheath:0,cr:3,lean:0.15},'io'],[130,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0},'io']]},
  tsubame:{id:'r2_tsubame',c:[90,140],f:[],h:[118,168],yk:[22,72],k:[[0,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}],[14,{ua:4.3832,fa:4.6832,sw:5.5832,lean:-0.15,cr:2.5,x:4,ua2:4.1832,fa2:4.5832}],[90,{ua:4.3832,fa:4.6832,sw:5.5832,lean:-0.15,cr:2.5,x:4,ua2:4.1832,fa2:4.5832},'lin'],[115,{ua:4.3832,fa:4.6832,sw:5.5832,lean:-0.15,cr:2.5,x:4,ua2:4.1832,fa2:4.5832}],[118,{ua:1.9,fa:2.2,sw:2.65,lean:0.32,cr:3.6,ff:-13,fb:9,x:-46,ua2:1.7,fa2:2.1},'in'],[121,{ua:1.9,fa:2.2,sw:2.65,lean:0.32,cr:3.6,ff:-13,fb:9,x:-46,ua2:1.7,fa2:2.1}],[125,{ua:1.9,fa:1.4,sw:2,lean:0.2,cr:4.2,x:-44,ua2:1.7,fa2:1.3},'out'],[165,{ua:1.9,fa:1.4,sw:2,lean:0.2,cr:4.2,x:-44,ua2:1.7,fa2:1.3}],[168,{ua:3.5332,fa:3.3832,sw:3.9832,lean:0.05,cr:2.6,ff:-12,fb:9,x:-46,ua2:3.3332,fa2:3.2832},'in'],[171,{ua:3.5332,fa:3.3832,sw:3.9832,lean:0.05,cr:2.6,ff:-12,fb:9,x:-46,ua2:3.3332,fa2:3.2832}],[176,{ua:4.0832,fa:3.9832,sw:4.5332,lean:-0.05,cr:2.2,ff:-12,fb:9,x:-46,ua2:3.8832,fa2:3.8832},'out'],[198,{ua:4.0832,fa:3.9832,sw:4.5332,lean:-0.05,cr:2.2,ff:-12,fb:9,x:-46,ua2:3.8832,fa2:3.8832}],[256,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0},'io']]},
  juji:{id:'r2_juji',c:[54,68],f:[],h:[82,96],yk:[22,36],k:[[0,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}],[10,{ua:-0.3,fa:0,sw:0.45,ua2:-0.5,fa2:0.3,cr:4,lean:-0.1,sheath:0}],[14,{ua:-0.3,fa:0,sw:0.45,ua2:-0.5,fa2:0.3,cr:4.0204,lean:-0.1,sheath:0,x:0.1633}],[54,{ua:-0.3,fa:0,sw:0.45,ua2:-0.5,fa2:0.3,cr:4.0204,lean:-0.1,sheath:0,x:0.1633},'lin'],[78,{ua:-0.3,fa:0,sw:0.45,ua2:-0.5,fa2:0.3,cr:4.5,lean:-0.1,sheath:0,x:4}],[82,{ua:-3.2832,fa:3,sw:3,ua2:2.6,fa2:2.8,x:-44,lean:0.25,ff:-13,fb:9,cr:4,sheath:0},'in'],[85.5,{ua:-2.2,fa:4.5332,sw:4.9832,x:-44,lean:-0.05,cr:3,sheath:0}],[92,{ua:-2.2,fa:4.5332,sw:4.9832,x:-44,lean:-0.05,cr:3,sheath:0},'io'],[96,{ua:-3.6182,fa:2.305,sw:8.0432,x:-48,lean:0.35,ff:-13,fb:9,cr:5,sheath:0},'in'],[101,{ua:-3.9332,fa:1.85,sw:7.4832,x:-48,lean:0.41,ff:-13,fb:9,cr:5,sheath:0},'out'],[130,{ua:-3.9332,fa:1.85,sw:7.4832,x:-48,lean:0.41,ff:-13,fb:9,cr:5,sheath:0}],[163,{ua:-3.8332,fa:1.85,sw:9.6832,ua2:2.25,fa2:1.75,cr:5.1,lean:0.22,ff:-11,fb:9,sheath:0},'io'],[190,{ua:-3.8332,fa:1.85,sw:8.9832,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}]]},
  dfeint:{id:'r2_double',c:[68],f:[16,42],h:[96],k:[[0,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}],[16,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:5.2,lean:0.26,ff:-11,fb:9,sheath:0}],[22,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}],[42,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:5.2,lean:0.26,ff:-11,fb:9,sheath:0}],[48,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}],[52,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}],[66,{ua:5.3832,fa:3.6832,sw:4.9832,ua2:-0.6,fa2:3.4832,cr:4,sheath:0,ff:-11,fb:9},'out'],[94,{ua:5.3832,fa:3.6832,sw:4.9832,ua2:-0.6,fa2:3.4832,cr:4,sheath:0,ff:-11,fb:9}],[96,{ua:7.8982,fa:1.855,sw:2.26,ua2:1.515,fa2:1.755,x:-48,lean:0.35,ff:-12,fb:9,cr:5,sheath:0},'in'],[101,{ua:7.8632,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-48,lean:0.41,ff:-12,fb:9,cr:5,sheath:0},'out'],[118,{ua:7.8632,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-48,lean:0.41,ff:-12,fb:9,cr:5,sheath:0}],[130,{ua:8.7332,fa:1.85,sw:3.4,ua2:2.25,fa2:1.75,cr:5.1,lean:0.22,ff:-11,fb:9,sheath:0},'io'],[140,{ua:8.7332,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0},'io']]},
  see:{id:'r2_seefeint',c:[34],f:[16],h:[62],k:[[0,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}],[16,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:5.2,lean:0.26,ff:-11,fb:9,sheath:0}],[22,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}],[34,{ua:5.3832,fa:3.6832,sw:4.9832,ua2:-0.6,fa2:3.4832,cr:4,sheath:0,ff:-11,fb:9},'out'],[58,{ua:5.3832,fa:3.6832,sw:4.9832,ua2:-0.6,fa2:3.4832,cr:4,sheath:0,ff:-11,fb:9}],[62,{ua:7.8982,fa:1.855,sw:2.26,ua2:1.515,fa2:1.755,x:-46,lean:0.35,ff:-12,fb:9,cr:5,sheath:0},'in'],[67,{ua:7.8632,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-46,lean:0.41,ff:-12,fb:9,cr:5,sheath:0},'out'],[96,{ua:7.8632,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-46,lean:0.41,ff:-12,fb:9,cr:5,sheath:0}],[115,{ua:8.7332,fa:1.85,sw:3.4,ua2:2.25,fa2:1.75,cr:5.1,lean:0.22,ff:-11,fb:9,sheath:0},'io'],[130,{ua:8.7332,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0},'io'],[150,{ua:8.7332,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}]]},
  kamae:{id:'r2_kamae',c:[],f:[],h:[],k:[[0,{ua:1.75,fa:2.3,sw:null,sheath:1,ua2:1.3,fa2:2.4,cr:5.5,lean:0.25,ff:-13,fb:9,hd:0.12}],[120,{ua:1.75,fa:2.3,sw:null,sheath:1,ua2:1.3,fa2:2.4,cr:5.5,lean:0.25,ff:-13,fb:9,hd:0.12}]]},
  counter:{id:'r2_counter',c:[32],f:[],h:[60],k:[[0,{ua:1.75,fa:2.3,sw:null,sheath:1,ua2:1.3,fa2:2.4,cr:5.5,lean:0.25,ff:-13,fb:9,hd:0.12}],[20,{ua:1.75,fa:2.3,sw:null,sheath:1,ua2:1.3,fa2:2.4,cr:5.5,lean:0.25,ff:-13,fb:9,hd:0.12}],[26,{ua:1.75,fa:2.3,sw:null,sheath:1,ua2:1.3,fa2:2.4,cr:4.5,lean:0.05,ff:-13,fb:9,hd:0.12}],[34,{ua:1.75,fa:2.3,sw:null,sheath:1,ua2:1.3,fa2:2.4,cr:6.2,lean:0.36,ff:-15,fb:11,hd:0.12},'out'],[59,{ua:1.75,fa:2.3,sw:null,sheath:1,ua2:1.3,fa2:2.4,cr:6.3,lean:0.38,ff:-15,fb:11,hd:0.12}],[60,{ua:3.8332,fa:3.5332,sw:4.2832,ua2:0.4,fa2:0.8,x:-24,lean:0.12,cr:2.6,ff:-16,fb:11,sheath:0},'snap'],[65,{ua:4.3332,fa:4.2332,sw:4.7832,ua2:0.35,fa2:0.7,x:-26,lean:-0.08,cr:2,ff:-16,fb:11,sheath:0},'out'],[96,{ua:4.3332,fa:4.2332,sw:4.7832,ua2:0.35,fa2:0.7,x:-26,lean:-0.06,cr:2.2,ff:-16,fb:11,sheath:0}],[116,{ua:1.7,fa:2.2,sw:3.05,ua2:1.4,fa2:2.6,cr:4,lean:0.15,ff:-11,fb:8,sheath:0,x:-12},'io'],[118,{ua:1.75,fa:2.3,sw:null,sheath:1,ua2:1.3,fa2:2.4,cr:5.5,lean:0.25,ff:-13,fb:9,hd:0.12,x:-12},'snap'],[150,{ua:1.75,fa:2.3,sw:null,sheath:1,ua2:1.3,fa2:2.4,cr:5.5,lean:0.25,ff:-13,fb:9,hd:0.12},'io']]},
  zanp:{id:'r2_zanpunish',c:[12,66],f:[],h:[40,94],k:[[0,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}],[12,{ua:5.3832,fa:3.6832,sw:4.9832,ua2:-0.6,fa2:3.4832,cr:2,sheath:0}],[28,{ua:5.3832,fa:3.6832,sw:4.9832,ua2:-0.6,fa2:3.4832,cr:2,sheath:0}],[36,{ua:5.3832,fa:3.6832,sw:4.9832,ua2:-0.6,fa2:3.4832,cr:2,sheath:0},'io'],[40,{ua:2.2495,fa:2.0395,sw:2.05,ua2:-3.7337,fa2:2.3395,x:-44,lean:0.25,ff:-12,fb:9,sheath:0},'in'],[43,{ua:2.2495,fa:2.0395,sw:2.05,ua2:-3.7337,fa2:2.3395,x:-44,lean:0.25,ff:-12,fb:9,sheath:0},'io'],[45,{ua:2.3825,fa:2.0325,sw:2.05,ua2:-3.6007,fa2:2.3325,x:-44,lean:0.31,ff:-12,fb:9,sheath:0},'out'],[60,{ua:2.3825,fa:2.0325,sw:2.05,ua2:-3.6007,fa2:2.3325,x:-44,lean:0.31,ff:-12,fb:9,sheath:0}],[66,{ua:2,fa:3.4332,sw:3.8832,ua2:-3.3832,fa2:2.6,x:-44,lean:0.25,ff:-12,fb:9,sheath:0}],[92,{ua:2,fa:3.4332,sw:3.8832,ua2:-3.3832,fa2:2.6,x:-44,lean:0.25,ff:-12,fb:9,sheath:0}],[94,{ua:2.15,fa:2.45,sw:2.9,ua2:-4.3332,fa2:2.05,x:-48,lean:0.25,ff:-12,fb:9,sheath:0},'in'],[120,{ua:2.15,fa:2.45,sw:2.9,ua2:-4.3332,fa2:2.05,x:-48,lean:0.25,ff:-12,fb:9,sheath:0}],[146,{ua:2.45,fa:1.85,sw:2.7,ua2:-4.0332,fa2:1.75,cr:4.5,lean:0.22,ff:-11,fb:9,sheath:0}]]}};
 /* 返しの構え（r2_kamae）は鞘に納めた居合の構え。待機にはしない（技を使うときだけ） */
 function rdPlan2(e){const all=G.strikes||[],ss=all.filter(isMain),fk=all.filter(s=>s.fake).sort((a,b)=>a.cue-b.cue),kae=ss.find(s=>s.kae),mn=ss.filter(s=>!s.kae);
  if(kae&&(G.et<kae.impact+10||!mn.length))return rdOne(kae);
  if(!e.rage){const cur=ss.find(s=>!s.done)||ss[ss.length-1];return cur?rdOne(cur):null}/* 赤い門のぬし（T035・T036）：技の写しは後で */
  let id=null,A=[];const s0=mn[0];
  if(mn.length===1&&s0.counter){id='counter';A=[[s0.start,20],[s0.cue,32],[s0.impact,60]]}
  else if(mn.length===1&&s0.see){id='see';A=[[fk.length?fk[fk.length-1].cue:s0.start-18,16],[s0.cue,34],[s0.impact,62]]}
  else if(s0&&s0.mv==='zan'){id='zanp';A=[[s0.cue,12],[s0.impact,40]];if(mn[1])A.push([mn[1].cue,66],[mn[1].impact,94])}
  else if(RD2MV[e.lastMv]&&e.lastMv!=='kamae'&&RD2MV[e.lastMv].h.length===mn.length&&mn.length){id=e.lastMv;const M=RD2MV[id];A.push([mn[0].start,0]);
   fk.forEach((f,i)=>{if(M.f[i]!=null)A.push([f.cue,M.f[i]])});
   mn.forEach((s,i)=>{if(M.c[i]!=null&&isFinite(s.cue)&&!s.nolight)A.push([s.cue,M.c[i]]);A.push([s.impact,M.h[i]])});
   if(M.yk){const tag=id==='iai2'?'eye':'tip',pg=(G.pings||[]).filter(p=>p.yk===tag).map(p=>p.t).sort((a,b)=>a-b);M.yk.forEach((b,i)=>{if(pg[i]!=null)A.push([pg[i],b])})}}
  if(!id){const cur=ss.find(s=>!s.done)||ss[ss.length-1];return cur?rdOne(cur):null}
  const M=RD2MV[id];return{M,seg:'2'+id,map:rdMap(A),hs:M.h,base:R2G}}
 /* 技の姿勢：資料集の時刻 tt の姿勢に力み（息・握り直し・泳ぎ）をかける */
 /* 踏みこみ：資料集の x（前が負）は、資料集のカードの間合い（66画素）で決めた長さ。ゲームの間合いは広いので、ゲームの寄せ（slide）は重ねず、
    技ごとに一つの倍率で前への x をのばし、最初の当たりの姿勢で体のいちばん前が主人公の【門のぬしが踏みこんで止まる位置】に来るようにする（moves.js の fixPose と同じ「体は重ねない、剣は届く」） */
 const rdSp=e=>isFL(e)?(e.p2?FALLEN2:FALLEN):e.rage?RED2:RED;/* 体の大きさは姿ごと（第二形態は k=1.35） */
 const rdFront0=(Q,sw,S=RED)=>{const J=joints(ROX,LDH,S,Object.assign({},Q,{x:0}));return Math.min(J.hip[0],J.sc[0],J.head[0],J.footF[0],J.kneeF[0],J.shF[0],J.elF[0],...(sw?[J.hdF[0],Q.sw!=null?J.hdF[0]+dir(Q.sw,1)[0]*W_RED.len*S.k:J.hdF[0]]:[]))-ROX};/* sw：剣先と手も入れる */
 function rdStep(e,L){const Q=rdAt(L.M.k,L.hs[0]),xh=(Q.x||0)*rdSp(e).k;if(xh>=0)return 1;const need=(HX+P.posLordNear)-(ENX(e)+rdFront0(Q,0,rdSp(e)));return Math.max(.5,Math.min(3,need/xh))}
 function rdAtkAt(e,gt,t){const L=e.rage||isFL(e)?rdPlan2(e):rdPlan(e);if(!L)return null;const tt=L.map(gt),T=isFL(e)&&e.p2?rdAt(L.M.k,tt):isFL(e)?flPP(rdAt(L.M.k,tt),t):e.rage?rd2PP(rdAt(L.M.k,tt,L.base),t,tt,L.hs):rdPP(rdAt(L.M.k,tt),t,tt,L.sq,L.hs);if(T.x<0&&L.seg!=='2iai2'){T.x*=rdStep(e,L);const hl=L.hs.length?L.hs[L.hs.length-1]:Infinity,bk=ease.io(cl01((tt-hl)/P.posRedBackF)),lim=((HX+P.posLordNear-ENX(e)-rdFront0(T,0,rdSp(e)))*(1-bk)+(HX+P.posRedBack-ENX(e)-rdFront0(T,1,rdSp(e)))*bk)/rdSp(e).k;/* 最後の当たりのあとは、剣先も入れて【赤い騎士が当たりのあとに下がる位置】まで下がる */if(T.x<lim)T.x=Math.min(0,lim)}/* どの姿勢でも体は止まる位置より前に出さない */if(L.seg==='2iai2')T.x=(T.x||0)*(ENX(e)-HX)/66;/* 弐の居合のすれちがい：主人公に重ならない決まりの例外。資料集のカードの間合い（66画素）との比で伸ばす */return{T,seg:L.seg,end:tt>L.M.k[L.M.k.length-1][0]}}
 /* 剣先は床に刺さない（bannin.md。cards.js の liftTip）：刺さるぶんだけ、手首を折らずに腕ごと持ち上げる */
 function rdLift(Q,S=RED){if(Q.sw==null)return Q;Q=Object.assign({},Q);for(let n=0;n<70;n++){const J=joints(ROX,LDH,S,Q),ty=J.hdF[1]+Math.sin(Q.sw)*W_RED.len*S.k;if(ty<=LDH-1)break;const s=Math.cos(Q.sw)<0?.04:-.04;Q.ua+=s;Q.fa+=s;Q.sw+=s}return Q}
 /* パリィされ（門番と同じ二段。崩れ方は T030）：小＝剣がはね上がる／大＝体ごとのけぞる */
 function rdPry(kind){const S=rdAt(RDMV.combo4.k,200);if(kind==='s')return{ua:S.ua+.55,fa:S.fa+1.2,sw:S.sw+1.9,x:S.x+3,lean:S.lean-.2,hd:-.15};return{ua:5.0,fa:5.5,sw:5.9,x:S.x+11,lean:-.4,hd:-.35,cr:1.5}}
 /* 1フレームに1回だけ姿勢を進める（pose と同じ形）。返しの構え（r_kamae）は、構えているあいだ（こちらの番と、斬りかかってくるあいだ） */
 function rdState(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;let key,T;
  const has=G.strikes&&G.strikes.some(s=>isMain(s)||s.fake),gt=!has?null:G.state==='enemy'?G.et:(G.state==='cmd'||G.state==='hero')&&G.eEnd!=null?G.et+(t-G.eEnd):null,A=gt!=null&&!e.broken&&!G.ko&&!(e.stance&&G.state!=='enemy')?rdAtkAt(e,gt,t):null;
  if(G.ko){key='ko';const k=G.t-6;T=k<10?(R.prev||rdIdle(t)):mixP(R.koFrom||(R.koFrom=Object.assign({},R.prev||RI)),RKN,ease.out(cl01((k-10)/24)))}
  else if(e.broken){key='brk';T=RBRK(t)}
  else if(A&&(G.state==='enemy'||!A.end)){key='atk:'+A.seg;T=A.T}
  else if(e.stance&&e.rage){key='kamae2';T=rd2PP(rdAt(RD2MV.kamae.k,0,R2G),t,t)}
  else if(e.stance){key='kamae';T=rdPP(rdAt(RDMV.kamae.k,0),t,t)}
  else if(isFL(e)&&e.p2){key='idleF2';T=f2Idle(t)}
  else if(isFL(e)){key='idleF';T=flPP(FLI,t)}
  else if(e.rage){key='idle2';T=rd2Idle(t)}
  else{key='idle';T=rdIdle(t)}
  if(key!=='ko')R.koFrom=null;
  if(key!==R.key){const old=R.key;R.key=key;R.from=R.prev;R.at=t;
   if(key==='brk'){R.dur=16;R.ez='s'}else if(old==='brk'){R.dur=5;R.ez='back'}else if(key==='idle'||key==='idle2'||key==='idleF'||key==='idleF2'){R.dur=key==='idle2'&&old==='idle'?40:20;R.ez='io'}else if(key==='kamae'){R.dur=10;R.ez='io'}else if(old&&old.startsWith('atk')&&key.startsWith('atk')){R.dur=8;R.ez='io'}else{R.dur=6;R.ez='io'}}
  let posture=T;if(R.from&&t-R.at<R.dur&&key!=='ko'){const u=ease[R.ez](cl01((t-R.at)/R.dur));posture=mixP(R.from,T,u)}
  if(G.state==='enemy'&&G.strikes){const ss=G.strikes.filter(isMain),last=ss[ss.length-1];for(const s of ss){if(s.done&&s.res==='parry'&&!R.seen.has(s)){R.seen.add(s);const kind=s===last?'b':'s';R.rx.push({at:t-Math.max(0,G.et-s.impact),kind,T:rdPry(kind)})}}}
  R.rx=R.rx.filter(r=>t-r.at<STOP+60);for(const r of R.rx){const w=pryW(r,t-r.at);if(w>0)posture=mixP(posture,r.T,w)}
  if(e.hurt>0&&!R.lastHurt){const two=R.hurt.length&&t-R.hurt[R.hurt.length-1].at<30;R.hurt.push({at:t,two})}R.lastHurt=e.hurt;R.hurt=R.hurt.filter(h=>t-h.at<60);
  for(const h of R.hurt){const a=kb(t-h.at,h.two?9:6),o=h.two?{x:7,lean:-.3,hd:-.3,cr:2}:{x:4,lean:-.22,hd:-.25};posture=Object.assign({},posture);for(const k in o)posture[k]=(posture[k]||0)+o[k]*a}
  if(key!=='ko')posture=rdLift(posture,rdSp(e));
  const quiet=G.state!=='enemy'||(G.strikes&&G.strikes.every(s=>s.done?G.et-(s.impact===Infinity?s.end:s.impact)>=P.posRedBackF:G.et<s.start));
  if(quiet&&key!=='ko'&&key!=='brk'){const lim=(HX+P.posRedBack-ENX(e)-rdFront0(posture,1,rdSp(e)))/rdSp(e).k;if((posture.x||0)<lim)posture=Object.assign({},posture,{x:Math.min(0,lim)})}/* 振っていないとき（技を選ぶ間、敵の番で構えより前か当たりの【赤い騎士が下がるまで】あと）は、剣先も主人公の剣と重ねない */
  R.prev=posture;R.posture=posture;return posture}
 /* 画面に描くもの：予告の握り直し（柄頭の鍵の輪が小さく光り、籠手がギュッと鳴る音の輪。moves.js の YK の ring と ykSnd）。合図の場所（剣先）を返す */
 const rdRing=J=>{const L=Math.hypot(J.tip[0]-J.hdF[0],J.tip[1]-J.hdF[1])||1,u=5.6*J.k/L;return[J.hdF[0]+(J.hdF[0]-J.tip[0])*u,J.hdF[1]+(J.hdF[1]-J.tip[1])*u]};
 function rdFx(e,x,y,v){const R=st(e);if(!R.J)render(e,'n');const J=R.J;if(isFL(e)&&e.p2&&R.posture){const Q=R.posture;floorPx(()=>flReflect(e,x,y,Q))}/* 本気（T026）：予告は切っ先（弐の居合は目）が光る。居合の技と返し斬りの合図は目（刃が鞘の中。red.md の「合図の場所」） */
  const eye=J.head?scr(add(J.head,[-3*J.k,0]),x,y,RDW,RDH):null;
  if(e.rage&&G.state==='enemy'&&G.pings)for(const pg of G.pings){if((pg.yk!=='tip'&&pg.yk!=='eye')||pg.at==null)continue;const d=G.et-pg.at;if(d<0||d>=8)continue;const q=pg.yk==='eye'?eye:J.tip?scr(J.tip,x,y,RDW,RDH):null;if(q)pxStar(q.x,q.y,[2,3,3,2,2,1,1,1][d],pg.col==='r'?'#ff5a5a':'#ffffff')}
  const cur=e.rage&&(G.strikes||[]).find(s=>isMain(s)&&!s.done);if(cur&&eye&&(cur.mv==='iai'||cur.counter))return eye;
  if(!J.tip)return eye||tip(e,x,y);
  if(G.state==='enemy'&&G.pings){const q=scr(rdRing(J),x,y,RDW,RDH);for(const pg of G.pings){if(pg.yk!=='ring'||pg.at==null)continue;const d=G.et-pg.at;if(d<0||d>=10)continue;
   if(d<8)pxStar(q.x,q.y,[2,3,3,2,2,1,1,1][d],pg.col==='r'?'#ff5a5a':'#ffffff');for(let o=0;o<2;o++){const r=2+d+o*3;for(let a=-.8;a<=.8;a+=.2){const c=o?'#6a6278':'#a8a0b0';px(Math.round(q.x-Math.cos(a)*r),Math.round(q.y+Math.sin(a)*r),c);px(Math.round(q.x+Math.cos(a)*r),Math.round(q.y+Math.sin(a)*r),c)}}}}
  return scr(J.tip,x,y,RDW,RDH)}
 function kin(B,J,e){const c=[(J.hdF[0]+J.hdB[0])/2,(J.hdF[1]+J.hdB[1])/2-9];for(let i=-3+(e>>1);i<=3-(e>>1);i++){B.set(c[0]+i,c[1],'#c8ccd8',4);B.set(c[0],c[1]+i,'#c8ccd8',4)}}
 /* ---- くらやみの竜（T041）：design/v2/dragon.js の DR・DPDEF・drawDragon をそのまま移し、SPEC.dragon の煙のオーラ（rig.js の auraSmoke）と、moves.js の d_idle・d_slam・d_stab・d_tail・d_breath・d_feel・d_dive・d_rage のキーを足したもの。
   竜は騎士の骨組みではないので、描き方をまるごと DRG の中に閉じこめる（名前は資料集のまま。RIG のほかの名前とぶつけない）。?new のときだけ。
   キャンバスは主人公の足元まで届く大きさにする（尾の薙ぎ払いとあごの触手は、主人公まで届く）。資料集の HXX（主人公の位置）は、ゲームの主人公の位置をキャンバスの座標にした hx。
   姿勢は、ゲームの撃（G.strikes の start・cue・拍・impact）から資料集のキーを組み立てて決める。資料集の時刻は T115 でゲームとそろえてあるので、キーの時刻も撃の時刻から出す（手触りは変えない） ---- */
 const DRG=(()=>{
  const W=256,H=84,FL=H,mix=mixC;let HXX=14;
  const DR={
   n:{out:'#c8a2f4',lbl:'覚悟1 ふつう',name:'くらやみの竜',sk:['#0b0711','#1e1129','#312040','#4c3462','#74549a'],rim:'#a47cd6',bel:['#22182c','#3e2e48','#5c4866','#7a6684'],mem:['#0c0714','#1a0f27','#2a1a3c','#42285a'],vein:'#5e3676',bone:['#3a3040','#76687a','#b0a2ac','#e4d8de'],eye:'#ffd75e',gold:['#5a3e12','#a8822a','#e8c050'],crack:'#3a1a30',weye:0,feel:5,frill:1,smoke:0,drip:1,more:0},
   r:{out:'#f0909e',lbl:'覚悟2 赤い',name:'赤いくらやみの竜',sk:['#100508','#280c16','#3e1622','#5c2434','#84384c'],rim:'#c4626e',bel:['#2a0e14','#4a2228','#683a40','#8a565c'],mem:['#120408','#200a10','#32121c','#4a1a2c'],vein:'#7a2434',bone:['#3e2c30','#7a6264','#b49c9c','#e6d4d2'],eye:'#ffd75e',gold:['#5a3e12','#a8822a','#e8c050'],crack:'#5a1424',weye:1,feel:7,frill:3,smoke:0,drip:2,more:0},
   k:{out:'#9a86c4',lbl:'覚悟3 黒い',name:'黒いくらやみの竜',sk:['#06050b','#18141f','#2c2636','#423a50','#5e5470'],rim:'#8a78b2',bel:['#1a1620','#2a2636','#3e3848','#544c60'],mem:['#0a0812','#16121f','#241e32','#362e48'],vein:'#3c3052',bone:['#2e2a36','#5a5462','#8c8494','#b4acb8'],eye:'#ff4040',gold:['#2e2410','#5a4a24','#8a7640'],crack:'#24101c',weye:2,feel:10,frill:5,smoke:2,drip:3,more:0},
   v:{out:'#d0a8ff',lbl:'覚悟4 紫の',name:'紫のくらやみの竜',sk:['#0a0418','#1a0a30','#2c1450','#44247a','#6438a8'],rim:'#a676f4',bel:['#20103a','#3a2260','#56387e','#72549a'],mem:['#08021a','#120630','#200c46','#341662'],vein:'#6a34aa',bone:['#3a2a50','#74609a','#ac9ad0','#e0d2f4'],eye:'#ff6ad8',gold:['#3e2a14','#7a5a2a','#b08a44'],crack:'#3a1050',weye:2,feel:12,frill:7,smoke:1,drip:2,more:1}};
  const DPDEF={wcount:-1,tcount:-1,ccount:-1,x:0,cr:0,nx:0,ny:0,hy:0,jaw:0,wing:0,lift:0,rage:0,dead:0,eyes:3,fl:0,fr:0,tailUp:0,slap:0,sweep:0,sac:0,feel:0,melt:0,slip:0,quiver:0,twitch:0,puppet:0,ceye:0,cjaw:0};
  const MK=(x,y)=>(y+1024)*4096+x+1024,UK=k=>[(k%4096)-1024,Math.floor(k/4096)-1024];
  /* 速さのため（ゲームでは毎フレーム描く）：でこぼこの半径は r×(1±L) の中にあるので、見る範囲をその外側1画素までにし、内は角度を計算せずに入れる。結果は資料集と同じ */
  function dDisc(m,cx,cy,r,lump,seed){const L=lump||0,s=seed||0,lo=r*(1-L),hi=r*(1+L),lo2=lo>0?lo*lo:0,hi2=hi*hi,R1=Math.min(r*1.3,hi)+1;for(let y=Math.floor(cy-R1);y<=Math.ceil(cy+R1);y++)for(let x=Math.floor(cx-R1);x<=Math.ceil(cx+R1);x++){const dx=x+.5-cx,dy=y+.5-cy,d2=dx*dx+dy*dy;if(d2>hi2)continue;if(d2<lo2){m.add(MK(x,y));continue}const a=Math.atan2(dy,dx),rr=r*(1+L*(Math.sin(a*5+s)*.6+Math.sin(a*3-s*1.7)*.4));if(d2<=rr*rr)m.add(MK(x,y))}return m}
  function dCurve(m,f,r0,r1,N,lump,seed){for(let i=0;i<=N;i++){const t=i/N,p=f(t);dDisc(m,p[0],p[1],typeof r0==='function'?r0(t):lerp(r0,r1,t),lump,(seed||0)+i*.9)}return m}
  const cub=(a,b,c,d)=>t=>{const u=1-t;return[u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]]};
  const LP=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
  /* ぬれた肉の陰影：上が明るく、下が暗い。背中側のふちに光。重なりの境目は暗い線で分ける */
  /* 速さのため：形の中かどうかを、形を囲む四角の配列で引く（Set を何度も引かない）。結果は資料集と同じ */
  function dShade(B,m,R,rim,seamC,useSeam){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const xy=[];for(const k of m){const x=(k%4096)-1024,y=Math.floor(k/4096)-1024;xy.push(x,y);if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
   const gw=x1-x0+11,gh=y1-y0+11,g=new Uint8Array(gw>0&&gh>0?gw*gh:1);for(let i=0;i<xy.length;i+=2)g[(xy[i+1]-y0+5)*gw+xy[i]-x0+5]=1;
   const has=(x,y)=>{const gx=x-x0+5,gy=y-y0+5;return gx>=0&&gy>=0&&gx<gw&&gy<gh&&g[gy*gw+gx]===1},out=[];
   for(let q=0;q<xy.length;q+=2){const x=xy[q],y=xy[q+1];let seam=false;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(useSeam&&!has(x+dx,y+dy)&&B.tag(x+dx,y+dy)===1)seam=true;
    const run=(dx,dy)=>{let n=0;while(n<4&&has(x+dx*(n+1),y+dy*(n+1)))n++;return n},u=run(0,-1),d=run(0,1),l=run(-1,0),r=run(1,0),ul=run(-1,-1);
    let s=0;if(u===0)s+=2;else if(u===1)s+=1;if(ul<=1&&u<=2)s+=1;if(l===0)s+=1;if(d===0)s-=2;else if(d===1)s-=1;if(r===0)s-=1;if(d===2&&u>=3&&((x+y)&1))s-=1;
    let c=s>=3?R[4]:s>=2?R[3]:s>=0?R[2]:s>=-1?R[1]:R[0];if(rim&&r===0&&u<=2&&l>0)c=rim;if(seam)c=seamC||R[1];out.push([x,y,c])}
   for(const[x,y,c]of out)B.set(x,y,c,1);return m}
  function dTent(B,pts,r0,r1,R,rim,sm){const m=new Set();for(let i=0;i+1<pts.length;i++){const N=Math.max(2,Math.ceil(Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1])));for(let j=0;j<=N;j++){const t=(i+j/N)/(pts.length-1);dDisc(m,lerp(pts[i][0],pts[i+1][0],j/N),lerp(pts[i][1],pts[i+1][1],j/N),lerp(r0,r1,t))}}return dShade(B,m,R,rim,null,sm)}
  function dClr(B,x,y){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=B.w||y>=B.h)return;const i=y*B.w+x;B.c[i]=0;B.t[i]=0}
  const hsh=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
  function drawDragon(B,ox,oy,S,P0,T){const ps=Object.assign({},DPDEF,S.pose||{});for(const[a,v]of Object.entries(P0||{}))if(v!==undefined&&!(typeof v==='number'&&!isFinite(v)))ps[a]=v;
   const pre0=ps.slip>0?B.c.slice():null;/* ほどけるときに、竜が描いた画素だけをずらす（主人公はずらさない） */
   const k=S.k||1,D=DR[ps.tint||S.tint||'n'],dd=Math.max(0,Math.min(1,ps.dead)),rg=ps.rage>0,fd=c=>dd>0?mix(c,'#07040b',.3*dd):c;
   const SK=D.sk.map(fd),BE=D.bel.map(fd),ME=D.mem.map(fd),BO=D.bone.map(c=>dd>0?mix(c,'#1a1222',.45*dd):c),/* 亡骸の骨（角・とげ）は暗く沈める：指の白い爪と見分ける */FAR=a=>a.map(c=>mix(c,'#000000',.4)),rim=dd>.5?null:fd(D.rim);
   const bx=ox+ps.x*k,br=Math.sin(T*.07)*(1-dd),qv=ps.quiver?Math.sin(T*1.7)*ps.quiver:0;
   const wl=x=>Math.max(0,Math.min(1.2,(14-x)/34)),Q=(x,y)=>[bx+(x+qv)*k,oy+(y+ps.cr*(y<-6?.7:.25)-ps.lift*wl(x)+dd*Math.max(0,-y-4)*.5)*k];
   const tops=[],J={k,D,dead:dd};
   /* ===== 背の扇の翼（奥）：膜の内側がこちらを向く。膜の目、ふちから垂れる細い触手 ===== */
   const wg=lerp(ps.wing,-1.7,dd),W=Q(-1,-41-4*wg+br*.6),S0=Q(-5,-27),A=[Q(17,-22),Q(9,-27)];
   const TP=[[-15,-53,8],[-1,-63,10],[14,-61,9],[25,-52,7],[29,-39,4]].map(([x,y,a],i)=>Q(x+Math.sin(T*.03+i)*.4,y-a*wg));
   const SC=[];for(let i=0;i<4;i++)SC.push(LP(LP(TP[i],TP[i+1],.5),W,.36));SC.push(LP(LP(TP[4],A[0],.5),W,.24));
   const wp=[W,TP[0],SC[0],TP[1],SC[1],TP[2],SC[2],TP[3],SC[3],TP[4],SC[4],A[0],A[1],S0],wm=B.mask(wp),md=Math.max(...TP.map(t=>Math.hypot(t[0]-W[0],t[1]-W[1])));
   const segd=(p,a,b)=>{const vx=b[0]-a[0],vy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*vx+(p[1]-a[1])*vy)/(vx*vx+vy*vy)));return Math.hypot(p[0]-a[0]-vx*t,p[1]-a[1]-vy*t)};
   for(const key of wm){const[x,y]=UK(key),p=[x+.5,y+.5],nb=Math.min(...TP.map(t=>segd(p,W,t))),dw=Math.hypot(p[0]-W[0],p[1]-W[1])/md;B.set(x,y,dw>.8?ME[0]:nb<1.8?ME[3]:nb<3.4?ME[2]:ME[1],1)}
   /* 膜の血管：骨から枝分かれ */for(let i=0;i<5;i++){const a=LP(W,TP[i],.45),b=SC[i],c=LP(a,b,.55);B.line(a[0],a[1],c[0],c[1],fd(D.vein),1);B.line(c[0],c[1],c[0]+(b[0]-a[0])*.3+1,c[1]+(b[1]-a[1])*.3,fd(D.vein),1);const a2=LP(W,TP[i],.75);if(i<4){const c2=LP(a2,SC[i],.4);B.line(a2[0],a2[1],c2[0],c2[1],fd(D.vein),1)}}
   /* 破れ */for(const[i,s,r]of[[0,.7,1],[1,.62,1.5],[2,.8,1],[3,.66,1.2]]){const p=LP(W,SC[i],s),rr=r+D.more*.8+(D.frill>4?.5:0);for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)if(x*x+y*y*1.4<=rr*rr)dClr(B,p[0]+x,p[1]+y)}
   /* ふちのぎざぎざ */for(let i=0;i<5;i++)for(let s=.1;s<.92;s+=.13){const a=i<4?TP[i]:TP[4],b=SC[i],p=LP(a,b,s);if(hsh(i,s*9)>.45){dClr(B,p[0],p[1]+1);dClr(B,p[0]+1,p[1]+1)}}
   /* 腕と指（肉）、先は骨のとげ */dTent(B,[S0,LP(S0,W,.5),W],2.6,1.8,SK,rim);for(const t of TP){const m1=LP(W,t,.55);dTent(B,[W,[m1[0]-1,m1[1]-1],LP(W,t,.78)],1.6,.9,SK,rim);dTent(B,[LP(W,t,.74),t],1,.4,BO)}
   tops.push(...TP.map(t=>t[1]));
   /* 膜の目：のまれるほど開く。こちらを見る */if(dd<.5)for(let i=0;i<3;i++){const p=LP(LP(LP(W,TP[i+1],.55),LP(W,TP[i+2],.55),.5),W,.05),x=Math.round(p[0]),y=Math.round(p[1]),bl=((T>>1)+i*37)%97<4,cnt=ps.wcount>=0,lv=cnt?(i<ps.wcount?3:0):bl?0:D.weye;
    B.line(x-1,y-1,x+1,y-1,fd(D.vein),1);if(lv===3){B.line(x-2,y-1,x+2,y-1,fd(D.vein),1);B.line(x-2,y,x+2,y,D.eye,2);B.set(x,y,'#120008',2);B.line(x-1,y+1,x+1,y+1,mix(D.eye,'#000000',.45),2)}else if(lv===0){B.line(x-1,y,x+1,y,ME[0],1)}else if(lv===1){B.set(x-1,y,ME[0],1);B.set(x,y,D.eye,2);B.set(x+1,y,ME[0],1)}else{B.set(x-1,y,D.eye,2);B.set(x,y,D.eye,2);B.set(x+1,y,mix(D.eye,'#000000',.4),2);B.set(x-1,y,'#100008',2);B.set(x,y+1,ME[0],1)}}
   /* ふちから垂れる細い触手（覚悟で長くなる） */if(dd<.8)for(let i=0;i<5;i++){const a=SC[i],L=D.frill+(i%2),sw=Math.sin(T*.05+i*1.9)*1.5;const pts=[a,[a[0]+sw*.5,a[1]+L*.5],[a[0]+sw,a[1]+L]];for(let j=0;j<L;j++){const q=LP(pts[0],pts[2],j/L);B.set(q[0]+Math.sin(j*.8+T*.06+i)*.8,q[1],j<L-1?ME[2]:ME[3],1)}}
   /* ===== 奥の脚 ===== */
   const lift=Math.max(0,ps.lift-6)*.9,legHind=(hx,ft,R,thr)=>{const H=Q(hx,-17),F=[bx+ft*k-dd*4,oy],Kn=[lerp(H[0],F[0],.5)-6*k,lerp(H[1],F[1],.45)],An=[F[0]+4*k,F[1]-4*k];
     dDisc(new Set(),0,0,0);const m=new Set();dDisc(m,H[0],H[1],thr*k,.06,hx);dCurve(m,t=>LP(H,Kn,t),thr*.7*k,2.6*k,8);dCurve(m,t=>LP(Kn,An,t),2.6*k,1.9*k,8);dCurve(m,t=>LP(An,F,t),1.9*k,1.4*k,5);dShade(B,m,R,R===SK?rim:null,null,R===SK);
     for(let i=0;i<3;i++){const c=[F[0]-1-i*2.2,F[1]];B.line(c[0],c[1]-1,c[0]-2,c[1],BO[2],1);B.set(c[0]-2,c[1],BO[3],1)}};
   const legFront=(sx,fx,up,R,thr)=>{const Sh=Q(sx,-21),F=[bx+fx*k-up*2-dd*6,oy-up*11*k-lift*k],El=[lerp(Sh[0],F[0],.45)+6*k,lerp(Sh[1],F[1],.5)-2*k],Wr=[F[0]+2.5*k,F[1]-3*k];
     const m=new Set();dDisc(m,Sh[0],Sh[1],thr*k,.06,sx);dCurve(m,t=>LP(Sh,El,t),thr*.7*k,2.4*k,8);dCurve(m,t=>LP(El,Wr,t),2.4*k,1.8*k,8);dDisc(m,Wr[0],Wr[1],2*k);dShade(B,m,R,R===SK?rim:null,null,R===SK);
     /* 長すぎる四本の指 */for(let i=0;i<4;i++){const e=[F[0]-5*k+i*1.6*k,F[1]+(up>.2?-1+i*.8:0)],c=R===SK?BO:FAR(BO);dTent(B,[Wr,LP(Wr,e,.6),e],.8,.5,R);B.set(e[0]-1,e[1],c[3],1);B.set(e[0]-2,e[1]+(up>.2?1:0),c[2],1)}return F};
   legHind(16,14,FAR(SK),5);const FF=legFront(-8,-14,ps.fr,FAR(SK),4);
   /* ===== 尾：床をなでて、先が三つに裂ける。途中に門の要石が肉に埋まっている ===== */
   const tb=Q(17,-19),rest=Q(32,-39+Math.sin(T*.04)*2),UP=Q(26,-58),SL=[bx+28*k,oy-1],SW=[HXX+16,oy-3],LM=[bx+33*k,oy-2];
   let tip=rest;tip=LP(tip,UP,ps.tailUp);tip=LP(tip,SL,ps.slap);tip=LP(tip,SW,ps.sweep);tip=LP(tip,LM,dd);tip=[tip[0]-ps.twitch*3,tip[1]-ps.twitch*7];
   const c1=LP(LP(Q(32,-10),Q(30,-2),ps.sweep),Q(32,-6),dd),c2=[lerp(c1[0],tip[0],.5)+6*(1-ps.sweep)*(1-dd)*(1-ps.slap),lerp(c1[1],tip[1],.6)+(ps.slap>.5?-8*ps.slap:0)];
   const tf0=cub(tb,c1,c2,tip),wv=(1-dd)*(1-ps.sweep)*(1-ps.slap),tf=t=>{const p=tf0(t),q=tf0(Math.min(1,t+.02)),a=Math.atan2(q[1]-p[1],q[0]-p[0])+1.57,o=Math.sin(T*.06-t*5)*1.6*t*wv;return[p[0]+Math.cos(a)*o,p[1]+Math.sin(a)*o]};
   {const m=new Set();dCurve(m,tf,t=>(5.6-4.4*t)*k,0,36,.04,3);dShade(B,m,SK,rim);
    for(let i=1;i<9;i++){const t=i/10,p=tf(t),q=tf(t+.02),a=Math.atan2(q[1]-p[1],q[0]-p[0])-1.57,L=(3.2-t*2.4)*k,r=(5.6-4.4*t)*k;const b=[p[0]+Math.cos(a)*(r-.5),p[1]+Math.sin(a)*(r-.5)];if(i!==5)dTent(B,[b,[b[0]+Math.cos(a+.5)*L,b[1]+Math.sin(a+.5)*L]],.9,.3,BO)}
    /* 要石：門のアーチのいちばん上の石。肉に半分埋まっている */{const p=tf(.68),q=tf(.7),a=Math.atan2(q[1]-p[1],q[0]-p[0]),L=v=>add(p,rot(v,a)),G=['#2a2632','#5a5466','#8a8498','#b8b2c4'].map(fd);B.poly([L([-2.2,-2]),L([2.2,-2]),L([3.2,-6.4]),L([-3.2,-6.4])],G[1],G[3],G[0]);B.line(...L([0,-3]),...L([0,-5.6]),G[0],1);for(const s of[-2.6,2.6]){const e=L([s,-2.4]);B.set(e[0],e[1],SK[3],1)}const e=L([0,-1.6]);B.set(e[0],e[1],SK[3],1)}
    /* 先は三つに裂けた触手 */const te=tf(1),tq=tf(.96),ta=Math.atan2(te[1]-tq[1],te[0]-tq[0]);J.tendrils=[];for(let i=-1;i<=1;i++){const a=ta+i*.7+Math.sin(T*.08+i)*.25*(1-dd),L=(4+(i===0?1.5:0)+D.more*2)*k,m1=[te[0]+Math.cos(a)*L*.5,te[1]+Math.sin(a)*L*.5],e=[m1[0]+Math.cos(a+.6*Math.sin(T*.06+i))*L*.5,m1[1]+Math.sin(a+.6*Math.sin(T*.06+i))*L*.5];dTent(B,[te,m1,e],1.1,.35,SK);J.tendrils.push(e)}
    J.tail=te}
   /* ===== 胴：肩が高く、あばらが浮く。ぬれた光 ===== */
   const tor=new Set();dDisc(tor,...Q(-11,-20),(8.2+br*.4)*k,.05,1);dDisc(tor,...Q(-4,-24),8.4*k,.05,2);dDisc(tor,...Q(4,-20),7.2*k,.05,3);dDisc(tor,...Q(13,-19),7*k,.05,4);dShade(B,tor,SK,rim);
   {const has=(x,y)=>tor.has(MK(x,y));for(const key of tor){const[x,y]=UK(key);if(B.tag(x,y)!==1)continue;let d=0;while(d<5&&has(x,y+d+1))d++;if(d<4&&x<bx+17*k&&B.get(x,y)!==SK[0]){const f=(x+Math.round(y*.3))%3===0;B.set(x,y,d===0?BE[0]:f?BE[1]:d===1?BE[1]:d===2?BE[2]:BE[3],1)}}}
   /* あばら：息にあわせて動く */for(let i=0;i<4;i++){const x0=-7+i*5+br*.3,f=t=>Q(x0-t*3,-27+t*12+Math.abs(i-1.5)*.5);for(let t=.08;t<.86;t+=.06){const p=f(t),x=Math.round(p[0]),y=Math.round(p[1]);if(B.get(x,y)===SK[2]||B.get(x,y)===SK[3]){B.set(x,y,SK[1],1);if(B.get(x-1,y)===SK[2])B.set(x-1,y,SK[3],1)}}}
   /* 胴の三つの筋：ふだんは閉じた、ぬれた肉の裂け目（ふちが腫れ、血管がのびる）。尾の技では、床を打つたびに後ろから一つずつ開いて目になる */{const lip=mix(SK[3],'#b04a66',.5),lipH=mix(SK[4],'#e0809a',.45),lipD=mix(SK[1],'#4a1028',.5),vn=mix(SK[2],'#6a2040',.6);
    for(let i=0;i<3;i++){const p=Q([9,2,-5][i],[-25,-27,-25][i]).map(Math.round),x=p[0],y=p[1],op=ps.tcount>i,pul=Math.sin(T*.11+i*2)>.6?1:0;
     for(const[vx,vy]of[[-4,-2],[4,-2],[-3,2],[3,2],[0,-3]]){B.set(x+vx,y+vy,vn,1);B.set(x+Math.round(vx*.6),y+Math.round(vy*.6),vn,1)}
     B.line(x-2,y-1,x+2,y-1,lip,1);B.set(x-1,y-2,lipH,1);B.set(x,y-2,lipH,1);B.set(x+1,y-2,lip,1);B.line(x-3,y,x-3,y,lip,1);B.set(x+3,y,lip,1);B.line(x-2,y+1+(op?1:0),x+2,y+1+(op?1:0),lipD,1);B.set(x,y+2+(op?1:0),lip,1);
     if(op){B.line(x-2,y,x+2,y,D.eye,2);B.line(x-2,y+1,x+2,y+1,mix(D.eye,'#000000',.4),2);B.set(x,y,'#120008',2);B.set(x,y+1,'#120008',2);B.set(x-1,y-1,lipH,1)}
     else{B.line(x-2,y,x+2,y,'#1a0410',1);if(pul)B.set(x-1+i%3,y,mix('#1a0410',D.eye,.35),1);B.set(x,y+1,lipD,1)}}}
   /* いぼ、ぬれた光 */for(const[x,y]of[[-9,-26],[-3,-29],[6,-25],[12,-24],[-14,-24]]){const p=Q(x,y);if(B.get(Math.round(p[0]),Math.round(p[1]))){B.set(p[0],p[1],SK[3],1);B.set(p[0],p[1]+1,SK[1],1)}}
   if(dd<.5)for(const[x,y]of[[-6,-31],[-5,-31],[3,-27]]){const p=Q(x,y);if(B.tag(Math.round(p[0]),Math.round(p[1]))===1)B.set(p[0],p[1],mix(SK[4],'#ffffff',.45),1)}
   /* ===== 手前の後ろ脚 ===== */legHind(12,10,SK,6.8);
   /* ===== 首：弓なりに上がって、頭は低く前へ。のどの板、埋まった金のかせ、のど袋 ===== */
   const jb=dd>0?0:ps.jaw,Hb0=dd>0?LP(Q(-23-ps.nx,-19+ps.ny),[bx-30*k,oy-5],dd):Q(-23-ps.nx,-19+ps.ny),Hb1=[Hb0[0]+jb*2*k+(ps.droop||0)*3*k,Hb0[1]+jb*1.5*k-(ps.droop||0)*7*k],/* 頭を垂らした分だけ付け根を上げて、鼻先を床の上に収める */Hb=ps.puppet>0?LP(Hb1,Q(-24,-40+Math.sin(T*.3)*1.5),ps.puppet):Hb1,N0=Q(-13,-25),N1=LP(Q(-16-ps.nx*.2,-39+ps.ny*.1),Q(-18,-14),dd*(1-ps.puppet*.7)),N2=LP(Q(-22-ps.nx*.6,-33+ps.ny*.6),Q(-28,-8),dd),nf=cub(N0,N1,N2,Hb),nr=t=>(6.6-2.6*t)*k;
   const nm=new Set();dCurve(nm,nf,nr,0,40,.05,5);
   /* 皮膚の下を這うもの */const cp=(T%240)/70;if(cp<1&&dd<.3){const p=nf(cp),q=nf(Math.min(1,cp+.02)),a=Math.atan2(q[1]-p[1],q[0]-p[0])-1.57;dDisc(nm,p[0]+Math.cos(a)*(nr(cp)-1),p[1]+Math.sin(a)*(nr(cp)-1),2.2*k)}
   dShade(B,nm,SK,rim,null,true);
   const nrm=t=>{const p=nf(t),q=nf(Math.min(1,t+.02)),pp=nf(Math.max(0,t-.02)),a=Math.atan2(q[1]-pp[1],q[0]-pp[0]);return[p,[Math.sin(a),-Math.cos(a)],a]};
   /* のどの板（下側） */for(let i=2;i<38;i++){const t=i/40,[p,n]=nrm(t),dn=n[1]>0?n:[-n[0],-n[1]];for(let j=1;j<=2;j++){const q=[p[0]+dn[0]*(nr(t)-j),p[1]+dn[1]*(nr(t)-j)];if(B.tag(Math.round(q[0]),Math.round(q[1]))===1)B.set(q[0],q[1],i%3===0?BE[1]:j===1?BE[2]:BE[3],1)}}
   /* 首の背のとげ */for(let i=1;i<7;i++){const t=i/7.5,[p,n]=nrm(t),up=n[1]<0?n:[-n[0],-n[1]],r=nr(t),b=[p[0]+up[0]*(r-.5),p[1]+up[1]*(r-.5)],L=(3.2-t*1.2)*k*(1-dd*.5);dTent(B,[b,[b[0]+up[0]*L+1.6*L*.4,b[1]+up[1]*L]],.9,.3,BO)}
   /* 金のかせ：昔ぬしがつないだ輪。肉が両側から盛り上がって、埋まっている。片側で割れている */{const t=.34,[c,n,a]=nrm(t),r=nr(t),G=D.gold.map(fd),tg=[Math.cos(a),Math.sin(a)];
    for(const s of[-2.4,2.4]){const m=new Set();dDisc(m,c[0]+tg[0]*s,c[1]+tg[1]*s,r+1,.08,s);dShade(B,m,SK,rim)}
    for(let q=0;q<6.28;q+=.07){if(q>3.6&&q<4.4)continue;const p=[c[0]+n[0]*Math.cos(q)*(r+.4)+tg[0]*Math.sin(q)*1.4,c[1]+n[1]*Math.cos(q)*(r+.4)+tg[1]*Math.sin(q)*1.4];if(Math.sin(q)>.55)continue;B.set(p[0],p[1],Math.cos(q)>.6?G[2]:Math.cos(q)<-.5?G[0]:G[1],1)}
    for(const q of[.3,1.2,2.5]){const p=[c[0]+n[0]*Math.cos(q)*(r+.4),c[1]+n[1]*Math.cos(q)*(r+.4)];B.set(p[0],p[1]-1,SK[3],1)}const g=[c[0]+n[0]*(r-.6),c[1]+n[1]*(r-.6)];if(dd<.5)B.set(g[0],g[1],'#fff0b0',2)}
   /* のど袋：炎の前にふくらむ。うすい皮の向こうに火が透ける */if(ps.sac>.02){const[p,n]=nrm(.6),dn=n[1]>0?n:[-n[0],-n[1]],r=nr(.6),R0=(1.6+ps.sac*5.2)*k,c=[p[0]+dn[0]*(r-1+ps.sac*2.4),p[1]+dn[1]*(r-1+ps.sac*2.4)],m=new Set();dDisc(m,c[0],c[1],R0,.06,T*.2);
    const hot=['#3a0c14','#7a1e1c','#c2402a','#ff7a3a','#ffc070'],sc=ps.sac;dShade(B,m,[mix(BE[0],hot[0],sc),mix(BE[1],hot[1],sc),mix(BE[2],hot[2],sc*.85),mix(BE[3],hot[3],sc*.8),mix(BE[3],hot[4],sc*.7)],null);
    for(let i=0;i<3;i++){const a=i*2.1+.4;B.line(c[0],c[1],c[0]+Math.cos(a)*R0*.9,c[1]+Math.sin(a)*R0*.9,mix(BE[0],'#200408',.5),1)}if(sc>.4){B.set(c[0],c[1],'#ffe0a0',1);B.set(c[0]+1,c[1],'#ffc070',1)}J.sac=c}
   /* ===== 頭：低く、前へ。ずれて並ぶ三つの目、裂ける口、あごの下の触手 ===== */
   const hs=1.15*k,jw=dd>0?0:ps.jaw,ha=-ps.hy*.02-dd*.3-(ps.droop||0)-ps.puppet*1.1+jw*.45+Math.max(0,jw-.7)*.4,ja=dd>0?.25*dd+ps.cjaw*.9:.06+jw*.55+Math.max(0,jw-.7)*.7,R=v=>add(Hb,rot([v[0]*hs,v[1]*hs],ha)),hg=[2,1],Jw=v=>add(R(hg),rot([(v[0]-hg[0])*hs,(v[1]-hg[1])*hs],ha-ja));
   /* 奥の角 */dTent(B,[R([3,-6]),R([10,-12]),R([7,-19])],1.4,.4,FAR(BO));
   /* 下あご */{const m=new Set();dCurve(m,t=>LP(Jw([1,2.2]),Jw([-15,1.8]),t),t=>(3-1.2*t)*hs,0,14,.04,7);dShade(B,m,SK,rim)}
   if(ja>.04){const m=B.mask([R([3,1]),R([-17,.6]),Jw([-16,1.4]),Jw([3,2])]);for(const key of m){const[x,y]=UK(key);B.set(x,y,(x+y)%5?'#2a0612':'#3e0c1c',1)}
    if(rg)for(let i=0;i<4;i++){const p=LP(R([0,1.5]),Jw([0,2]),.5);B.set(p[0]-i*2,p[1],i%2?'#ff6030':'#ffb060',1)}
    /* 奥の歯の列（開くほど見える） */const rows=ps.jaw>.7?3:1;for(let r=0;r<rows;r++)for(let x=-14+r*3;x<=0;x+=2){const p=LP(R([x,.8]),Jw([x,1.8]),.3+r*.2);B.set(p[0],p[1],BO[2+(x&1)],1)}}
   /* 頭蓋と鼻先 */{const m=new Set();dDisc(m,...R([-1,-4]),5.4*hs,.06,8);dCurve(m,t=>LP(R([-4,-3.4]),R([-16,-1.2]),t),t=>(4-1.4*t)*hs,0,14,.04,9);dDisc(m,...R([-7,-6.2]),2.3*hs);dDisc(m,...R([1,-1]),4*hs,.05,10);dShade(B,m,SK,rim,null,true)}
   /* 裂ける口：大きく開くと、口の端がほおの奥まで裂ける */if(ps.jaw>.7){const a=R([-2,1.2]),b=R([6,-1]);B.line(a[0],a[1],b[0],b[1],'#2a0612',1);for(let x=-1;x<6;x+=2){const p=LP(a,b,(x+2)/8);B.set(p[0],p[1]-1,BO[3],1);B.set(p[0]+1,p[1]+1,BO[2],1)}}
   /* 歯：ふぞろいの細い歯 */const tl=[2,1,2,1,2,1,1,1],open_=ja>.15;for(let i=0;i<8;i++){const x=-15+i*2;if(!open_&&i%2)continue;for(let j=0;j<tl[i];j++){B.set(...R([x,1.2+j*.9]),j?BO[2]:BO[3],1);if(open_||i%4===2)B.set(...Jw([x+1,1.4-j*.9]),j?BO[2]:BO[3],1)}}B.line(...R([-16,1]),...R([1,1.6]),'#1a040c',1);
   /* 鼻のすじ、鼻の穴、目のくぼみ、ぬれた光 */B.line(...R([-6,-5.2]),...R([-16,-3]),SK[3],1);B.set(...R([-15,-2]),SK[0],1);B.set(...R([-14,-2.2]),SK[0],1);
   if(dd<.5){B.set(...R([-3,-8.8]),mix(SK[4],'#ffffff',.5),1);B.set(...R([-11,-5.4]),mix(SK[4],'#ffffff',.35),1)}
   /* 目：大きいのが一つ、小さいのが二つ。ずれて並び、ばらばらにまばたく */const eyes=[[-9,-4.4,2],[-5.4,-6.4,1],[-4.4,-3.2,1]];const ep=eyes.map(([x,y])=>R([x,y]).map(Math.round));eyes.forEach(([x,y,w],i)=>{const[px,py]=ep[i];for(let yy=-1;yy<=1;yy++)for(let xx=-1;xx<=w;xx++)B.set(px+xx,py+yy,SK[0],1)});
   {const a=R([-12,-6.2]),b=R([-6,-7.8]);B.line(a[0],a[1],b[0],b[1],SK[4],1);B.line(a[0],a[1]+1,b[0],b[1]+1,SK[3],1)}
   J.eyeP=ep;eyes.forEach(([x,y,w],i)=>{const[px,py]=ep[i];if(dd>=.95&&ps.ceye>i){for(let j=0;j<w;j++)B.set(px+j,py,'#e8e2ea',2);if(w===2)B.set(px,py+1,'#8a8090',2);return}const open=ps.eyes>i&&dd<.95&&!(((T>>1)+i*29+40)%83<3),ec=rg?mix(D.eye,'#ffffff',.3):D.eye,ww=w+(rg&&w===2?1:0);
    for(let j=0;j<ww;j++)B.set(px+j,py,open?ec:SK[1],open?2:1);if(open&&w===2){B.set(px+1,py,'#120008',2);B.set(px,py+1,mix(D.eye,'#000000',.55),2)}});
   /* 手前の角：門のアーチの曲がり方。節のある骨 */{const h=[R([0,-7.6]),R([7,-15]),R([2,-22])];dTent(B,[h[0],LP(h[0],h[1],.6),LP(h[1],h[2],.45),h[2]],1.9*hs,.4,BO,null,true);for(const s of[.2,.36,.52,.68]){const p=bz2(h,s);B.set(p[0],p[1],BO[0],1);B.set(p[0]+1,p[1],BO[1],1)}tops.push(h[2][1])}
   /* ほおと後頭部の小さなとげ */for(const[a,b]of[[[4,-3],[8,-2]],[[3,-6],[7,-7]],[[2,1],[6,2.5]]])dTent(B,[R(a),R(b)],.8,.3,BO);
   /* あごの下の触手：ふだんは垂れて揺れる。のびて刺すこともある */J.feelers=[];const nf_=D.feel,cnt=3+D.more*2;for(let i=0;i<cnt;i++){const s=Jw([-12+i*(10/(cnt-1)),3.6]),sw=Math.sin(T*.07+i*1.7)*1.6*(1-ps.feel),L=(nf_+(i%2)*2)*k*(dd>.5?.6:1),
     rest=[s[0]+sw-(rg?2:0)*(i-1),s[1]+L],/* 逆立てる（feel<0）ときは、資料集の主人公の位置（竜の70画素前）を使う。ゲームは主人公が遠いので、そのままだと触手がうしろへ伸びすぎる */tgt=[(ps.feel<0?bx-70:HXX)+8+i*2,oy-15+i*3],e=LP(rest,tgt,ps.feel),m=[lerp(s[0],e[0],.5)+Math.sin(T*.09+i)*1.2,lerp(s[1],e[1],.5)];dTent(B,[s,m,e],1.1+ps.feel*.5,.35+ps.feel*.3,SK);J.feelers.push(e)}
   /* くらやみのよだれ */if(dd<.5){const ph=(T*.25+3)%22,p=Jw([-14,3]);for(let j=0;j<Math.min(ph,7);j++)B.set(p[0],p[1]+j,j>4?D.sk[1]:D.sk[2],1)}
   /* ===== 手前の前脚 ===== */const NF=legFront(-10,-18,ps.fl,SK,5.4);
   /* ===== ひび：ふだんは古い傷あと。怒ると皮が裂けて、中の赤が光る（光の赤＝重い） ===== */
   /* 三本の大きな傷：尾の側から順に、肩、首。炎の前に一度消え、拍ごとに一本ずつ赤がたまる */const cr=[[[11,-26],[13,-21],[10,-16]],[[0,-31],[2,-26],[0,-21],[3,-16]],[[-12,-28],[-15,-23],[-12,-18]],[[-6,-18],[-8,-14]]];cr.forEach((c,ci)=>{const pts=c.map(p=>Q(...p)),on=rg&&(ps.ccount<0||(ci<3&&ci<ps.ccount)),full=ps.ccount>=0&&ci<ps.ccount;for(let i=0;i+1<pts.length;i++){B.line(...pts[i],...pts[i+1],on?'#ff4a3a':fd(D.crack),1);if(on&&full){const w=LP(pts[i],pts[i+1],.5);B.set(w[0]+1,w[1],'#ff4a3a',1)}if(on){const m=LP(pts[i],pts[i+1],.5);B.set(m[0],m[1],'#ffc070',1);B.set(m[0]-1,m[1],SK[3],1)}}});
   if(rg&&(ps.ccount<0||ps.ccount>=3)){for(const t of[.3,.55,.8]){const[p]=nrm(t);B.line(p[0]-1,p[1]-2,p[0]+1,p[1]+1,'#ff4a3a',1);B.set(p[0],p[1],'#ffc070',1)}}
   /* ===== 紫の段：目が体じゅうに増える（上位の存在の視線） ===== */
   if(D.more&&dd<.5){const sp=[nf(.22),nf(.5),nf(.72),Q(-12,-16),tf(.3),tf(.55)];sp.forEach((p,i)=>{const o=((T>>1)+i*41)%71>3,x=Math.round(p[0]),y=Math.round(p[1]);B.set(x-1,y-1,SK[1],1);B.set(x,y-1,SK[1],1);B.set(x+1,y-1,SK[1],1);if(o){B.set(x-1,y,D.eye,2);B.set(x,y,'#120008',2);B.set(x+1,y,D.eye,2)}else B.line(x-1,y,x+1,y,SK[0],1)})}
   /* ===== 黒い段から：背から、くらやみがのぼる ===== */
   if(D.smoke&&dd<.5){for(let i=0;i<10*D.smoke;i++){const s=(i*37%100)/100,b=LP(LP(Q(-6,-30),Q(14,-24),s),Q(4,-31),.2),ph=(T*.35+i*13)%18,x=b[0]+Math.sin(ph*.4+i)*1.3,y=b[1]-ph-2;if(!B.get(Math.round(x),Math.round(y)))B.set(x,y,ph<9?INK.hi:INK.col,4)}}
   /* しずく：腹とあごから */if(dd<.5)for(let i=0;i<D.drip;i++){const p=[Q(-6,-12),Q(6,-13),Jw([-8,4])][i%3],ph=(T*.4+i*23)%26,y=p[1]+ph*.7;if(y<oy-1){B.set(p[0],y,D.sk[2],4);if(ph>3)B.set(p[0],y-1,D.sk[1],4)}}
   /* ===== シルエット：背中側（上と右）のふちを、体の内側の一画素だけ明るくする。外に線を足さないので浮かない。
     死にゆくとき・溶けるときは、ふちの光が点々と少しずつ減って消える（ぱっと消えない） ===== */{const f=Math.max(0,Math.min(1,(.75-dd)/.35))*Math.max(0,1-(ps.melt||0)*1.6);if(f>0){const oc=fd(D.out||D.rim),L=[];for(let y=1;y<B.h-1;y++)for(let x=1;x<B.w-1;x++){const i=y*B.w+x;if(B.t[i]!==1||y>=oy-1)continue;const up=B.t[i-B.w]===0,rt=B.t[i+1]===0;if((up||rt)&&hsh(x,y)<f)L.push(i)}for(const i of L){B.c[i]=mix(B.c[i],oc,.6);B.t[i]=3}}}
   /* ===== 溶ける／形になる：melt=1で床のくらやみだけ。上から消え、境目は液のしずく ===== */
   if(ps.melt>0){const yT=oy-76*(1-ps.melt);for(let y=0;y<B.h;y++)for(let x=0;x<B.w;x++){const i=y*B.w+x;if(B.t[i]!==1&&B.t[i]!==2)continue;const h=hsh(x,y);if(y<yT-h*3)dClr(B,x,y);else if(y<yT+3+h*2){B.c[i]=h<.5?INK.hi:INK.col;B.t[i]=1}}
    for(let x=Math.round(bx-30*k);x<bx+40*k;x++){const w=Math.sin((x-bx)*.15+T*.1);if(ps.melt>.05&&B.get(x,oy-1)===0&&hsh(x,1)<.85)B.set(x,oy-1,w>0?INK.hi:INK.col,1)}}
   /* ===== ほどける（ひまなとき）：影もぐりのように上から床へ沈むのではなく、形がその場でずれる。体は横の帯ごとに左右へすべり、三つの目は顔から垂れ落ち、
     あごの下と腹からくらやみが糸を引く。slip=1 でいちばんずれる。光らない（目は暗いまま垂れる） ===== */
   if(ps.slip>0){const s=ps.slip,W=B.w,H=B.h,c0=B.c.slice(),t0=B.t.slice(),top=Math.round(oy-70*k);
    for(let y=top;y<oy-1;y++){const band=Math.floor((y-top)/4),sh=Math.round(s*(2.6*Math.sin(band*2.1+1.3)+1.2*Math.sin(T*.04+band)));if(!sh)continue;
     for(let x=0;x<W;x++){const i=y*W+x;if((t0[i]===1||t0[i]===2)&&c0[i]!==pre0[i]){B.c[i]=0;B.t[i]=0}}
     for(let x=0;x<W;x++){const i=y*W+x;if((t0[i]!==1&&t0[i]!==2)||c0[i]===pre0[i])continue;const nx=x+sh;if(nx<0||nx>=W)continue;const j=y*W+nx;if(B.t[j]===4||B.t[j]===3)continue;B.c[j]=c0[i];B.t[j]=t0[i]}}
    /* 目が垂れ落ちる：もとの場所は暗いくぼみ、目は下へすべり、通り道に暗い筋 */if(J.eyeP&&dd<.5)J.eyeP.forEach(([px,py],i)=>{const drop=Math.round(s*(4+i*2.5)),bs=Math.round(s*(2.6*Math.sin(Math.floor((py-top)/4)*2.1+1.3)+1.2*Math.sin(T*.04+Math.floor((py-top)/4))));const x=px+bs;
     B.set(x,py,SK[0],1);for(let d=1;d<drop;d++)B.set(x,py+d,d%2?SK[1]:mix(D.eye,'#000000',.7),1);B.set(x,py+drop,mix(D.eye,'#000000',.35),1);B.set(x+1,py+drop,mix(D.eye,'#000000',.55),1)});
    /* 糸を引くくらやみ：あごの下と腹から、床へ */for(const[q,L]of[[Jw([-10,3]),10],[Jw([-4,3]),7],[Q(-8,-12),9],[Q(4,-13),6]]){const n=Math.round(L*s);for(let d=0;d<n;d++){const y=q[1]+d;if(y>=oy)break;B.set(q[0]+Math.sin(d*.5+T*.05)*.6,y,d<n-1?INK.col:INK.hi,1)}}}
   Object.assign(J,{chead:R([-8,-3]),hip:Q(13,-19),sc:Q(-4,-30),top:Math.min(...tops),head:R([-6,-4]),mouth:R([-16,1.5]),chest:Q(-5,-21),foot:NF,ffoot:FF,k});return J}
  function bz2(h,t){const u=1-t;return[u*u*h[0][0]+2*u*t*h[1][0]+t*t*h[2][0],u*u*h[0][1]+2*u*t*h[1][1]+t*t*h[2][1]]}
  /* 体にくっついた煙（rig.js の auraSmoke）：縁のすぐ外にうすい点描、背の上から立ちのぼる煙、背中側のふちの光。足元のにじみは床の下なので、ゲームでは床で切れる */
  function auraSmoke(B,A,T,k){const W=B.w,H=B.h,isB=i=>{const t=B.t[i];return t===1||t===2||t===3};const hs=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};if(k<=0)return;
   const top=[],foot=new Set();for(let i=0;i<W*H;i++){if(!isB(i))continue;const x=i%W,y=i/W|0;if(y>0&&!isB(i-W))top.push([x,y]);if(y>=FL-3)foot.add(x)}
   /* 縁のすぐ外：上半分だけ、うすく。場所で決まる点描 */for(const[x,y]of top){if(y>FL-10)continue;const h=hs(x,y);if(h<.55*k&&B.t[(y-1)*W+x]===0)B.set(x,y-1,A.c1,9)}
   /* 立ちのぼる煙：背の上の決まった場所から、4Fに1ドットの速さでゆっくり上がり、上ほど途切れて消える */for(const[x,y]of top){const h=hs(x*3,y*7);if(h>.1*k||y>FL-12)continue;const ph=h*97,L=14;const o=((T*.25+ph)%L);const yy=y-2-o,xx=x+Math.round(Math.sin((T+ph*10)*.05)*1.2);const fade=o/L;if(hs(xx,Math.round(yy))<1-fade*1.1&&yy>2)B.set(xx,yy,fade<.4?A.c1:A.c2,9)}
   /* 足元のにじみ */for(const x of foot)for(const dx of[-2,-1,0,1,2]){const xx=x+dx;if(xx<0||xx>=W)continue;if(hs(xx,FL+1)<.8*k)B.set(xx,FL+1,A.c1,9);if(Math.abs(dx)<2&&hs(xx,FL+2)<.5*k)B.set(xx,FL+2,A.c2,9)}
   /* 背中側のふちの光（体の内側に描くので浮かない） */for(let i=0;i<W*H;i++){if(B.t[i]!==3)continue;const x=i%W,y=i/W|0;const rr=B.tag(x+1,y),u=B.tag(x,y-1);if(hs(x,y)>k)continue;if((rr!==1&&rr!==2&&rr!==3)&&(u!==1&&u!==2&&u!==3)&&B.tag(x-1,y)===1)B.set(x,y,A.rim,3);else if(rr!==1&&rr!==3&&B.tag(x-1,y)===1&&(x+y)%2)B.set(x,y,A.rim,3)}}
  /* ---- ゲームの撃から姿勢を組み立てる（moves.js の K と motion.js の poseAt と同じ補間） ---- */
  const EZ={io:t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,out:t=>1-Math.pow(1-t,3),in:t=>t*t*t},DI={cr:0,nx:0,ny:0,hy:0,jaw:0,wing:0},K=(t,p,e)=>({t,p,e});
  function poseAt(ks,t){if(t<=ks[0].t)return Object.assign({},ks[0].p);const Z=ks[ks.length-1];if(t>=Z.t)return Object.assign({},Z.p);let a=ks[0],b=Z;for(const q of ks){if(q.t<=t)a=q;if(q.t>=t){b=q;break}}
   if(a===b||a.t===b.t)return Object.assign({},a.p);const u=EZ[b.e||'io']((t-a.t)/(b.t-a.t)),o={};for(const n of new Set([...Object.keys(a.p),...Object.keys(b.p)])){const A=a.p[n]!==undefined?a.p[n]:DPDEF[n],Bv=b.p[n]!==undefined?b.p[n]:DPDEF[n];o[n]=typeof A==='number'&&typeof Bv==='number'?A+(Bv-A)*u:(u<.5?A:Bv)}return o}
  /* 拍の時刻：合図＋bo＋拍の長さ×n（buildStrikes の数え方） */
  const beats=s=>s.beat?[1,2,3].map(n=>s.cue+(s.bo||0)+(s.bf||9)*n):[];
  /* 噛みつき（d_stab）：構え（合図で止まる）と当たり。一度目、二度目は口を大きく、三度目は口の端がほおまで裂ける */
  const BW=[[{nx:-6,ny:-6,hy:-4,jaw:.4},{nx:-7,ny:-7,hy:-5,jaw:.6}],[{nx:-5,ny:-5,jaw:.85,x:-6},{nx:-5,ny:-5,jaw:.85,x:-6}],[{nx:-6,ny:-6,jaw:1,x:-6,hy:-6},{nx:-6,ny:-6,jaw:1,x:-6,hy:-6}]],
   BA=[{nx:12,ny:5,hy:3,jaw:.1,x:-10},{nx:12,ny:6,hy:3,jaw:.1,x:-12},{nx:13,ny:6,hy:3,jaw:.1,x:-12}];
  /* 立ち絵（d_idle）、怒り（d_rage）、弾かれたあとの赤い噛みつき（blown） */
  const IDLE=[K(0,DI),K(80,{cr:1,wing:.12,hy:-2,ny:1}),K(160,DI)],
   RAGE=[K(0,DI),K(22,{cr:4,ny:4,hy:4,wing:-.4}),K(44,{lift:9,hy:-10,ny:-8,jaw:1,wing:1.1,quiver:.7},'out'),K(110,{lift:9,hy:-10,ny:-8,jaw:1,wing:1.1,quiver:.5}),K(140,{wing:.3}),K(170,DI)],
   BLOWN=[K(0,DI),K(16,{nx:-7,ny:-7,hy:-5,jaw:.6}),K(34,{nx:12,ny:5,hy:3,jaw:.1,x:-10},'in'),K(40,{nx:12,ny:5,hy:3,jaw:.1,x:-10}),K(60,DI)];
  /* 一つの番の撃から、資料集のキーを組み立てる。キーの時刻は撃の時刻（構え・合図・拍・当たり）から出す */
  function keysOf(ss){const ks=[K(ss[0].start,DI)];let nb=0,last=null;
   for(const s of ss){const c=s.cue,I=s.impact,b=beats(s),pI=last?last.impact:null;
    if(s.mv==='slam'){/* d_slam：頭を上げて止まり、拍ごとに前足で踏み鳴らし、立ち上がって落ちる */ks.push(K(c,{ny:-4,hy:-4,wing:.3}));b.forEach((t,i)=>{const f=i%2?'fr':'fl',w=.3+.05*i;ks.push(K(t-4,{[f]:1,cr:-1,ny:i===2?-6:-5,wing:w}),K(t,{[f]:0,cr:2,ny:-1,wing:w},'in'))});ks.push(K(I-4,{lift:16,cr:-2,ny:-8,hy:-6,wing:1,jaw:.5},'out'),K(I,{lift:0,cr:6,x:-20,ny:4,hy:3,wing:.3},'in'))}
    else if(s.mv==='stab'){const n=Math.min(2,nb++),w=BW[n];if(pI!=null&&c-pI>12)ks.push(K(pI+10,{nx:-4,ny:-3,jaw:w[0].jaw*.7,x:-6},'out'));ks.push(K(c,w[0],pI!=null?'out':'io'),K(I-4,w[1]),K(I,BA[n],'in'),K(I+4,BA[n]))}
    else if(s.mv==='tail'){/* d_tail：尾を高く上げて止まり、拍ごとに床を打ち、低く薙ぎ払う */ks.push(K(c,{tailUp:1,cr:1}));b.forEach((t,i)=>{ks.push(i===0?K(t-4,{tailUp:1}):K(t-5,{tailUp:1+.1*(i-1),slap:0}),K(t,{tailUp:.3,slap:1,cr:2},'in'))});ks.push(K(I-4,{tailUp:1.2,slap:0,x:6,cr:1,ny:-3}),K(I,{tailUp:0,sweep:1,x:-8,cr:3,ny:2},'in'),K(I+4,{sweep:1,x:-8,cr:3}))}
    else if(s.mv==='breath'){/* d_breath：拍ごとに首をしゃくって飲みこみ、のど袋がふくらむ */const s1=[.12,.42,.72],s2=[.4,.7,1];ks.push(K(c,{ny:-4,hy:-6,sac:.1}));b.forEach((t,i)=>ks.push(K(t-3,{ny:-7,hy:-8,sac:s1[i]}),K(t,{ny:-2,hy:-3,sac:s2[i]},'in')));ks.push(K(I-4,{ny:-9,hy:-10,sac:1,lift:6,wing:.8}),K(I,{ny:2,hy:2,jaw:1,sac:.1,x:-4,wing:.6},'in'),K(I+4,{ny:2,hy:2,jaw:1,x:-4,wing:.6}))}
    else if(s.mv==='feel'){/* d_feel：頭を下げ、あごの下の触手をゆっくり逆立てて止まり、のびて刺す */ks.push(K(s.start+10,{ny:-1,hy:-1,feel:-.05}),K(c-2,{ny:-3,hy:-3,jaw:.15,feel:-.5}),K(I-2,{ny:-3,hy:-3,jaw:.15,feel:-.55}),K(I,{ny:1,feel:1,x:-6},'in'),K(I+4,{ny:1,feel:1,x:-6}))}
    else if(s.mv==='dive'){/* d_dive：頭からくずれて床のくらやみになる（水たまりと突き上げる首は、ゲームの drawBossFX のまま） */ks.push(K(s.start+8,{cr:4,ny:4}),K(s.start+30,{melt:1,cr:6},'in'),K(I+4,{melt:1}))}
    else ks.push(K(c,{ny:-4,hy:-4}),K(I,{nx:10,ny:4,x:-8},'in'),K(I+4,{nx:10,ny:4,x:-8}));
    last=s}
   /* 最後の撃のあと：技ごとの戻り（資料集のキーの終わり） */const I=last.impact,m=last.mv;
   if(m==='slam')ks.push(K(I+40,{cr:6,x:-20,ny:4,hy:3}),K(I+88,DI));else if(m==='tail')ks.push(K(I+22,{sweep:1,x:-8,cr:3}),K(I+54,{sweep:0,x:0,cr:0}),K(I+100,DI));
   else if(m==='breath')ks.push(K(I+30,{ny:2,hy:2,jaw:1,x:-4}),K(I+100,DI));else if(m==='feel')ks.push(K(I+20,{ny:1,feel:1,x:-6}),K(I+42,{feel:0}),K(I+92,DI));
   else if(m==='dive')ks.push(K(I+56,{melt:1}),K(I+86,{melt:0},'out'),K(I+102,DI));else ks.push(K(I+24,DI));
   return ks.sort((a,b)=>a.t-b.t)}
  /* いまの姿勢。拍の数え（扇の目・胴の筋の目・ひびの赤）も撃の時刻から決める（moves.js の pp） */
  function pose(e,R){const ss=G.state==='enemy'&&G.strikes&&G.strikes.length?G.strikes:null;let ps;
   if(G.state==='roar'){ps=poseAt(RAGE,G.t);ps.rage=G.t>=60?1:0}
   else if(G.state==='blown')ps=poseAt(BLOWN,G.t);
   else if(ss){if(R.drSS!==ss){R.drSS=ss;R.drKs=keysOf(ss)}ps=poseAt(R.drKs,G.et)}
   else ps=poseAt(IDLE,G.anim%160);
   if(ps.rage==null)ps.rage=e.rage?1:0;ps.tint=e.tint||'n';
   if(ss){const t=G.et;ss.forEach((s,i)=>{if(!s.beat)return;const n=beats(s).filter(b=>t>=b).length,on=t>=s.cue,nx=ss[i+1];
     if(s.mv==='slam')ps.wcount=on&&t<s.impact+18?n:-1;else if(s.mv==='tail')ps.tcount=on&&t<s.impact+(nx?6:18)?n:-1;else if(s.mv==='breath')ps.ccount=on&&t<s.impact+6?n:-1});
    /* 怒りの尾から噛みつき：尾の合図から噛みつきの構えまで、赤いひびを暗く沈める（T115 の dragonCrackSunk） */if(dragonCrackSunk())ps.ccount=0}
   return ps}
  /* キャンバスに描く。hx＝主人公の位置（キャンバスの座標）。足元のまん中は、キャンバスのまん中から【竜の立つ位置】だけうしろ */
  function draw(B,e,R,hx){HXX=hx;const ps=pose(e,R);R.drP=ps;const J=drawDragon(B,(W>>1)+P.posDr,H,{k:1,pose:{}},ps,G.anim);B.outline();auraSmoke(B,AURA,G.anim,1);return J}
  const AURA={smoke:1,r:2,c1:'#1e1228',c2:'#160c1e',rim:'#6a3a90'};
  /* 合図の場所（moves.js の cues の at）：のしかかりは頭、尾は尾の先、あごの触手はまん中の触手の先、ほか（噛みつき・赤い炎）は口 */
  function tipOf(J){const s=G.state==='enemy'&&G.strikes&&G.strikes.find(s=>!s.done);if(!s)return J.mouth;return s.mv==='slam'?J.head:s.mv==='tail'?J.tail:s.mv==='feel'&&J.feelers?J.feelers[1]:J.mouth}
  /* ---- 門の向こうの指（design/v2/dragon.js の gateFinger。三つ首の竜と同じ手の指。暗い門のぬしの l2_gate、T034）：灰紫の皮、三つの節と節ごとの横じわ、肉色の腹、白い平たい爪。
     上の指は爪がはがれ、下の指には古い金の指輪。指先の目（lit＝予告の白い光、eye＝赤い目）。mouth＝当たりで指先の腹が縦に裂けた口。crack＝節が鳴る白い破片。
     資料集のままだと、ゲームの間合い（資料集の約1.7倍）でのびきった節の円がとぎれるので、節を描く円の数だけ長さに合わせて増やす ---- */
  const HFG=[{L:[14,12,10],th:.82,nail:.85},{L:[17,16,13],th:1.06,nail:1},{L:[11,9,5],th:1.32,nail:1.3}];
  const HSK=['#14111a','#332d3d','#544b60','#7a7086','#a69cb0'],HPAD=['#3a2e3a','#5e4a58','#86707e'],HNAIL=['#8a8278','#c8c0b4','#ece6da','#ffffff'];
  function glowW(B,x,y,r,c){for(let yy=-r;yy<=r;yy++)for(let xx=-r;xx<=r;xx++){if(xx*xx+yy*yy<=r*r&&B.get(x+xx,y+yy)===0&&((xx+yy)&1))B.set(x+xx,y+yy,c,5)}}
  function finger(B,root,tgt,i,o){const k=o.k||1,T=o.T||0,u=o.u||0,L=HFG[i].L.map(v=>v*.88*k),Ls=L[0]+L[1]+L[2];
   const dx=tgt[0]-root[0],dy=tgt[1]-root[1],D=Math.hypot(dx,dy)||1,ux=dx/D,uy=dy/D,reach=Math.min(D,lerp(Ls*.3,Math.max(D,Ls),u));/* 届かなければ、節が不気味に伸びる */
   const bend=((1-u)*.9+.18)*(i===2?.45:1)+(i===0?Math.sin(T*.9)*.06:0),ch=[root];let a=Math.atan2(uy,ux)-bend*1.2;const sc=reach/Ls;
   for(let j=0;j<3;j++){const p=ch[j];ch.push([p[0]+Math.cos(a)*L[j]*sc*1.08,p[1]+Math.sin(a)*L[j]*sc*1.08]);a+=bend}
   const th=HFG[i].th,m=new Set(),segR=[[3.6*th,3*th],[3*th,2.6*th],[2.6*th,1.8*th]];for(let j=0;j<3;j++){const N=Math.max(10,Math.ceil(Math.hypot(ch[j+1][0]-ch[j][0],ch[j+1][1]-ch[j][1])/1.5));dCurve(m,t=>LP(ch[j],ch[j+1],t),segR[j][0]*k,segR[j][1]*k,N,.02,i*3+j);dDisc(m,ch[j][0],ch[j][1],(segR[j][0]+.5)*k,.05,i+j)}
   dShade(B,m,HSK,mix(HSK[4],'#d8cce0',.3),null,true);
   {const has=(x,y)=>m.has(MK(x,y));for(const key of m){const[x,y]=UK(key);if(B.tag(x,y)!==1)continue;let dd=0;while(dd<3&&has(x+1,y+dd+1))dd++;if(dd<2&&has(x,y-2)&&B.get(x,y)!==HSK[0])B.set(x,y,dd===0?HPAD[0]:HPAD[1],1)}}
   for(let j=1;j<3;j++){const p=ch[j],q=ch[j+1],aa=Math.atan2(q[1]-p[1],q[0]-p[0])+1.57;for(let w=-1;w<=1;w++){const of=[Math.cos(aa-1.57)*w*1.2,Math.sin(aa-1.57)*w*1.2];for(let s2=-2.6;s2<=1.4;s2+=.5){const x=p[0]+of[0]+Math.cos(aa)*s2*k,y=p[1]+of[1]+Math.sin(aa)*s2*k;if(B.tag(Math.round(x),Math.round(y))===1)B.set(x,y,HSK[1],1)}}}
   if(i===2){const p0=ch[1],p1=ch[2],aa=Math.atan2(p1[1]-p0[1],p1[0]-p0[0]),c2=LP(p0,p1,.45),GD=['#4a3010','#9a7424','#e0b848','#fff4c0'],r=3.4*k;for(let w=-1.6;w<=1.6;w+=.4)for(let s2=-r;s2<=r;s2+=.4){const x=c2[0]+Math.cos(aa)*w+Math.cos(aa+1.57)*s2,y=c2[1]+Math.sin(aa)*w+Math.sin(aa+1.57)*s2;B.set(x,y,Math.abs(w)>1.2?GD[0]:s2<-r*.4?GD[2]:s2>r*.5?GD[0]:GD[1],1)}B.set(c2[0]+Math.cos(aa+1.57)*-1.8,c2[1]+Math.sin(aa+1.57)*-1.8,GD[3],2)}
   const tp=ch[3],bp=ch[2],aa=Math.atan2(tp[1]-bp[1],tp[0]-bp[0]),Rh=v=>add(tp,rot([v[0]*k,v[1]*k],aa));
   const ns=HFG[i].nail,Rn=v=>Rh([v[0]*ns,v[1]*ns]),nail=[Rn([-5.5,-2.4]),Rn([-1,-3.6]),Rn([2.6,-3]),Rn([3.4,-1.6]),Rn([-5,-1.2])];
   if(i===0){B.poly(nail,'#5a1a2c','#9a4a5c','#2a0812');B.line(...Rh([-5,-1.6]),...Rh([2.6,-2.2]),'#2a0812',1);B.set(...Rh([-1,-2.6]),'#c87a86',1)}else{B.poly(nail,HNAIL[1],HNAIL[3],HNAIL[0]);B.line(...Rh([-5,-1.4]),...Rh([2.8,-1.8]),HNAIL[0],1);B.set(...Rh([0,-3]),HNAIL[3],1)}
   const mo=o.mouth||0;if(mo>.1){B.poly([Rh([3,.2]),Rh([-5,0]),Rh([-5,.4+mo*3]),Rh([3,.8+mo*4.5])],'#2a0612','#3e0c1c','#14040a');for(let q=0;q<4;q++){B.set(...Rh([2-q*2,.6]),HNAIL[2],1);B.set(...Rh([1.6-q*2,.4+mo*3.6]),HNAIL[2],1)}}
   if(o.lit){const g=Rh([-1,-.5]);glowW(B,Math.round(g[0]),Math.round(g[1]),4,'#ffffff');B.set(...Rh([-1.8,-.6]),'#ffffff',2);B.set(...Rh([-3.4,-.2]),'#ffffff',2)}else if(o.eye){B.set(...Rh([-1.8,-.6]),'#ff3050',2);B.set(...Rh([-3.4,-.2]),'#ff3050',2)}else B.line(...Rh([-3.6,-.4]),...Rh([-1.4,-.7]),HSK[0],1);
   if(o.crack){for(let j=1;j<3;j++){const p=ch[j];B.set(p[0]-1,p[1]-3,'#ece6da',4);B.set(p[0]+2,p[1]-4,'#ece6da',4);B.set(p[0]-3,p[1]-2,'#c8c0b4',4)}}
   return{tip:Rh([3.6,.6]),ch}}
  return{W,H,draw,tipOf,finger,fx:{dDisc,dCurve,cub,LP,UK,dShade,hsh}}})();
 const isDR=e=>!!e&&e.kind==='dragon';

 /* ---- 突進イノシシ・暴れ大イノシシ（T020）：design/v2/boar.js の BMUD・BV・BPDEF・drawBoar をそのまま移したもの（下の「資料集から」の間。直すときは資料集を先に直して写し直す）。
   四つ足は騎士の骨組みではないので、竜と同じく描き方をまるごと BOR の中に閉じこめる。形を作る部品（dDisc・dCurve・dShade など）は竜と同じものを使う。?new のときだけ。
   大イノシシは資料集どおり同じ骨格の1.25倍で描く（ゲームの拡大 sc はかけない＝nat）。足元のまん中は、資料集のカードと同じく敵の位置から BOAR の ox だけうしろ。
   覚悟の段は BV の色そのもので出すので、ゲームの段の色（nCol の tint）は重ねない。姿勢は立ち絵（b_idle・bM_idle の boarIdle）。技の動きは T105 ---- */
 const BRW=96,BOX=48;
 const BOR=(()=>{
  const{dDisc,dCurve,cub,LP,UK,dShade,hsh}=DRG.fx,mix=mixC;
  /* ---- 資料集から（design/v2/boar.js）。ちがうのは、姿勢の入れ物の名前 P を BP にしたことだけ（台帳の P とぶつけない。CLAUDE.md の決まり⑤）---- */
  const BMUD=['#07060a','#110d17','#1d1728'];/* 下の階の泥：黒に、ほんの少しの紫 */
  const BV={
   n:{lbl:'覚悟1 ふつう',name:'突進イノシシ',coat:['#140c0a','#2e1c14','#4c3020','#6a4630','#8a6244'],mane:['#0c0706','#1e120e','#342018'],tusk:['#5e5446','#a89a84','#e8dcc6','#fffaf0'],mud:BMUD,eye:'#ffb070',sclera:'#d8d0c4',mudH:.35,smoke:0,third:0,vein:0},
   r:{lbl:'覚悟2 赤い',name:'赤い突進イノシシ',coat:['#160808','#341414','#52201c','#72322a','#94483c'],mane:['#0e0505','#220c0a','#3a1612'],tusk:['#5e5446','#a89a84','#e8dcc6','#fffaf0'],mud:BMUD,eye:'#ff5a3c',sclera:'#e8c8c0',mudH:.75,smoke:0,third:0,vein:1},
   k:{lbl:'覚悟3 黒い',name:'黒い突進イノシシ',coat:['#08070a','#1a171e','#2c2832','#423c48','#5c5464'],mane:['#050406','#121016','#221e28'],tusk:['#5e5446','#a89a84','#e8dcc6','#fffaf0'],mud:BMUD,eye:'#ff4040',sclera:'#c8c0c8',mudH:1.3,smoke:1,third:0,vein:1},
   v:{lbl:'覚悟4 紫の',name:'紫の突進イノシシ',coat:['#0c0614','#22122e','#3a2050','#56347a','#7650a0'],mane:['#08040e','#180c24','#2a163c'],tusk:['#5e5446','#a89a84','#e8dcc6','#fffaf0'],mud:BMUD,eye:'#ff6ad8',sclera:'#e0d0f0',mudH:1.7,smoke:1,third:1,vein:2}};
  const BPDEF={calm:0,fs:1,seep:0,trem:0,look:0,x:0,y:0,cr:0,hd:0,run:0,runA:0,gal:0,paw:0,pawL:0,brs:0,roll:0,dead:0,blink:0,snort:0,dust:0,lean:0,daze:0,jaw:0};
  function drawBoar(B,ox,oy,S,P0,T){const BP=Object.assign({},BPDEF,S.pose||{});for(const[a,v]of Object.entries(P0||{}))if(v!==undefined&&!(typeof v==='number'&&!isFinite(v)))BP[a]=v;
   if(BP.hide)return{k:S.k||1,D:BV[BP.tint||'n'],hoofs:[],gone:true};
   const k=S.k||1,D=BV[BP.tint||S.tint||'n'],M=!!S.mid,dd=Math.max(0,Math.min(1,BP.dead)),fd=c=>dd>0?mix(c,'#0a0608',.35*dd):c;
   const C=D.coat.map(fd),MA=D.mane.map(fd),TU=D.tusk,MU=D.mud.map(fd),FAR=a=>a.map(c=>mix(c,'#000000',.45));
   /* 体の回転（壁に激突・たおれる）：腰のあたりを中心に回す */
   const fs=BP.fs,sg=fs<0?-1:1,ro=BP.roll,cx=ox+(BP.x+(BP.trem?Math.sin(T*2.3)*.6*BP.trem:0))*k,cy=oy+BP.y*k,piv=[cx,cy-10*k];
   const MX=x=>-8+(x+8)*fs;/* 向きの鏡写しは体の真ん中（x=-8）を軸にする */
   const Q=(x,y)=>{let p=[cx+MX(x)*k,cy+(y+BP.cr*(y<-4?.8:.2))*k];if(ro){const d=[p[0]-piv[0],p[1]-piv[1]],r=rot(d,ro);p=[piv[0]+r[0],piv[1]+r[1]]}return p};
   const br=Math.sin(T*.11)*(1-dd)*(BP.runA?0:1);/* 息：おびえて浅く速い */
   const J={k,D};
   /* ===== 脚：肩と腰から、ひざ、ひづめ。足の運びは run（位相）と runA（振れ幅） ===== */
   const legs=[{h:[-9,-9],far:1,ph:.5,fr:1},{h:[9,-8],far:1,ph:0,fr:0},{h:[-7,-9],far:0,ph:0,fr:1},{h:[11,-8],far:0,ph:.5,fr:0}];
   const legL=M?[5.2,5]:[4.6,4.4],hoofs=[];
   function leg(L){const hp=Q(L.h[0],L.h[1]+(L.fr?br*.2:0));const ph=(BP.run+L.ph)*Math.PI*2,A=BP.runA;
    let fx=L.h[0]+(L.fr?-1:1)+Math.cos(ph)*5*A*(BP.gal?1.3:1),fy=-Math.max(0,Math.sin(ph))*3.2*A;
    if(L.fr&&!L.far&&(BP.paw||BP.pawL)){fx+=-4*BP.paw+BP.pawL*7;fy=-8*BP.paw}/* 前足で地をかく：持ち上げて、後ろへかく */
    let ft=[cx+MX(fx)*k,cy+fy*k];if(ro){const d=[ft[0]-piv[0],ft[1]-piv[1]],r=rot(d,ro);ft=[piv[0]+r[0],piv[1]+r[1]]}
    if(dd>.6&&L.fr)ft=LP(ft,add(hp,[-6*k,3*k]),(dd-.6)/.4);
    const kn=ik(hp,ft,legL[0]*k,legL[1]*k,(L.fr?-1:1)*sg);
    const R=L.far?FAR(C):C,m=new Set();dCurve(m,t=>LP(hp,kn,t),3*k,1.7*k,6);dCurve(m,t=>LP(kn,ft,t),1.6*k,1.2*k,6);dShade(B,m,R,null,null,false);
    /* くらやみの泥：下の階を走ってきた跡。覚悟が上がるほど上までのぼる */
    const mh=Math.min(1,D.mudH+BP.seep);for(const key of m){const[x,y]=UK(key),u=(ft[1]-y)/((ft[1]-hp[1])||1);if(u<mh*1.02+(hsh(x,0)-.5)*.18)B.set(x,y,L.far?MU[0]:(u<mh*.5?MU[1]:MU[2]),1)}
    /* ひづめ：二つに割れた黒いひづめ。中ボスは割れが深く、すり減っている（地をかく癖） */
    const hc=L.far?'#060406':'#16100e';B.set(ft[0]-1,ft[1]-1,hc,1);B.set(ft[0],ft[1]-1,M&&L.fr?'#2a2220':hc,1);B.set(ft[0]+1,ft[1]-1,hc,1);B.set(ft[0]-1,ft[1],hc,1);B.set(ft[0]+1,ft[1],hc,1);
    hoofs.push(ft)}
   legs.filter(L=>L.far).forEach(leg);
   /* ===== 胴：高い肩、低い腰。前が重い ===== */
   const body=new Set();const sp=cub([14,-11],[8,-15],[-2,-22],[-10,-21]);
   dCurve(body,t=>Q(...sp(t)),t=>lerp(6.2,9.2,t)*(M?1.08:1),0,12,.03,1);
   dDisc(body,...Q(12,-11),6.4,0,0);dDisc(body,...Q(-11,-15+br*.4),7.6*(M?1.06:1),.04,2);
   /* 腹の下がわは、えぐれて細い（やせて逃げてきた） */
   dShade(B,body,C,null,null,false);
   for(const key of body){const[x,y]=UK(key);const lo=Q(0,-8)[1];if(y>lo-1&&D.mudH+BP.seep>1){const u=(y-(lo-1))/4;if(u<D.mudH+BP.seep-1+hsh(x,y)*.4)B.set(x,y,y>lo+1?MU[1]:MU[2],1)}}
   /* 毛並み：胴に斜めの短い毛のすじ（ドットを一つおきに暗く） */
   for(const key of body){const[x,y]=UK(key);if(hsh(x,y)>.82&&B.get(x,y)===C[2]&&B.get(x,y-1)===C[2])B.set(x,y,C[1],1);else if(hsh(x,y)>.93&&B.get(x,y)===C[3])B.set(x,y,C[2],1)}
   /* 尾：短く、先に房。おびえると巻き上がる */
   {const a=Q(16,-12),b=add(a,rot([3*k*fs,(-1-BP.brs*2)*k],ro)),c=add(b,rot([1*k*fs,(2-BP.brs*4)*k],ro));B.line(a[0],a[1],b[0],b[1],C[1]);B.line(b[0],b[1],c[0],c[1],MA[1]);B.set(c[0],c[1]+1,MA[0],1)}
   /* ===== たてがみ：背の高いところに逆立つ硬い毛。おびえと怒りで立つ（brs）。中ボスは長く黒い ===== */
   const nb=M?13:9;for(let i=0;i<nb;i++){const t=i/(nb-1),p=sp(lerp(.15,1.05,t)),root=Q(p[0],p[1]-2.5),H=(M?3.2:2.2)+Math.sin(t*Math.PI)*(M?2.6:1.8)+BP.brs*(M?2.2:1.6)+(i%2)*.8,a=-Math.PI/2+.55-t*.5+Math.sin(T*.3+i)*.04*BP.brs+ro,dv=dir(a,H*k),tip=add(root,[dv[0]*fs,dv[1]]);
    const mid=LP(root,tip,.55);B.line(root[0],root[1],mid[0],mid[1],MA[2]);B.line(mid[0],mid[1],tip[0],tip[1],i%3?MA[1]:MA[0]);
    if(D.smoke&&!dd&&i%2===0){/* 黒い段から：毛の先から細い黒い煙 */const ph=(T*.5+i*7)%14;for(let j=0;j<3;j++){const q=add(tip,[Math.sin((ph+j*4)*.4+i)*1.2,-(ph*.6+j*2)]);if(ph+j*2<12)B.set(q[0],q[1],j?MU[1]:MU[2],5)}}}
   legs.filter(L=>!L.far).forEach(leg);
   /* ===== 頭：低く、前へ。鼻先は地面に近い。hd で下げる（突進の構え） ===== */
   const hA=-.12+BP.hd*.55-BP.snort*.12+BP.daze*.3-BP.look*.5,hb=Q(-16,-15),hq=(x,y)=>{const r=rot([x*k,y*k],hA+ro);return[hb[0]+r[0]*fs,hb[1]+r[1]]};
   const head=new Set();dCurve(head,t=>hq(lerp(2,-15,t),lerp(-3.5,.8,t)),t=>lerp(7,3.4,t)*(M?1.06:1),0,12,.02,3);dDisc(head,...hq(-2,-1),5.6,0,0);
   dShade(B,head,C,null,null,false);
   /* 鼻先（平たい円盤）。中ボスは鼻すじに古い傷 */
   const sn=hq(-17,1.2);B.disc(sn[0],sn[1],2.4*k,C[3],C[4],C[1],1);B.set(sn[0]-sg*k,sn[1]-.4*k,'#120a08',1);B.set(sn[0]-sg*k,sn[1]+.8*k,'#120a08',1);
   if(BP.snort>0&&!dd){/* 鼻息：白い小さな息が二つ */for(let j=0;j<2;j++){const q=add(sn,[sg*(-3*k-BP.snort*4-j*2),(j?2:-1)+Math.sin(T*.5+j)]);B.set(q[0],q[1],'#9a9090',5);B.set(q[0]-sg,q[1],'#6a6266',5)}}
   /* 耳：寝かせた三角（おびえ） */{const e0=hq(0,-6.5),e1=hq(5.5,-9-BP.brs*1.5),e2=hq(3,-4);B.poly([e0,e1,e2],C[2],C[3],C[1],1);B.set(...hq(3,-5.5),MA[1],1)}
   /* 中ボス：割れた額。何度も壁にぶつかってきた（弾かれると壁に激突する、の物語） */
   if(M){const a=hq(-4,-6),b=hq(-6.5,-4.5),c=hq(-6,-2.5);B.line(a[0],a[1],b[0],b[1],C[0]);B.line(b[0],b[1],c[0],c[1],C[0]);B.set(...hq(-3.5,-5.5),C[4],1);B.set(...hq(-7,-4),C[0],1)}
   /* 目：小さく、白目をむいている（おびえ）。紫の段では額に三つ目の細い目が開く（のまれるほど目が増える） */
   {const e=hq(-5,-3);if(!(BP.blink>0||dd>.7)){B.set(e[0],e[1],D.sclera,2);B.set(e[0]-sg,e[1],dd>.3?C[1]:D.eye,2);B.set(e[0]+sg,e[1],D.sclera,2);if(!BP.calm)B.set(e[0],e[1]+1,D.sclera,2);/* calm：気がそれている間は白目をむかない */B.set(e[0]-sg,e[1]-1,C[0],1);B.set(e[0],e[1]-1,C[0],1)}else B.line(e[0]-1,e[1],e[0]+1,e[1],C[0]);J.eye=e;
    if(D.third&&dd<.5){const f=hq(-2,-6);B.set(f[0],f[1]-1,D.eye,2);B.set(f[0],f[1],D.sclera,2);B.set(f[0],f[1]+1,D.eye,2)}
    if(D.vein){/* 赤い段から：目のまわりから首へ、くらやみの筋 */for(let i=0;i<2+D.vein;i++){const q=hq(-2+i*2.2,-1+((i*7)%3)*.8);B.set(q[0],q[1],MU[2],1)}}}
   /* 下あご（jaw）と牙。牙は体でいちばん明るい：合図はいつも牙の先に出る。中ボスの手前の牙は折れている */
   const jw=hq(-13,2.8+BP.jaw*2);{const m=new Set();dCurve(m,t=>LP(hq(-1,2.8),jw,t),2.8*k,1.6*k,8);dShade(B,m,C.map(c=>mix(c,'#000000',.15)),null,null,false)}
   const tusk=(base,far,broken)=>{const L=(M?11:9.5)*(broken?.38:1),pts=[];for(let i=0;i<=10;i++){const t=i/10,p=hq(base[0]-Math.sin(t*2.6)*L*.42+t*L*.2,base[1]-t*L*.9);pts.push(p)}
    const lit=!far||M;for(let i=0;i<pts.length;i++){const p=pts[i],c=!lit?TU[1]:i>pts.length-3?TU[3]:i>3?TU[2]:TU[1];if(i)B.line(pts[i-1][0],pts[i-1][1],p[0],p[1],c,2);else B.set(p[0],p[1],c,2);if(i<6&&!far){B.set(p[0]+sg,p[1],TU[1],2)}if(i<3)B.set(p[0]+sg,p[1]+1,TU[0],2)}
    if(broken){const e=pts[pts.length-1];B.set(e[0]-1,e[1],TU[0],2);B.set(e[0],e[1]-1,TU[2],2)}return pts[pts.length-1]};
   const tf=tusk([-13.5,1.4],true,false);J.tip=tusk([-15.5,2.2],false,M);if(M)J.tip=tf;/* 中ボスは折れていない奥の牙が合図の場所 */
   J.tipNear=J.tip;J.head=hq(-6,-3);J.snout=sn;J.hoofs=hoofs;J.back=Q(-6,-24);J.hip=Q(10,-10);J.tail=Q(16,-12);
   /* 気絶：頭のまわりを小さな星がまわる（ただの飾り、合図の色は使わない） */
   if(BP.daze>0)for(let i=0;i<3;i++){const a=T*.18+i*2.1,q=add(hq(-3,-9),[Math.cos(a)*5*k,Math.sin(a)*1.6*k]);B.set(q[0],q[1],'#b8b0a0',5);B.set(q[0],q[1]-1,'#6a645a',5)}
   /* 土ぼこり（足元） */
   if(BP.dust>0)for(let i=0;i<6;i++){const h=hsh(i,Math.floor(T/3)),q=[cx+MX(10+i*3+h*4)*k,cy-1-h*3*BP.dust];B.set(q[0],q[1],i%2?'#4a4048':'#6a5c64',5)}
   return J}
  /* ---- 資料集からここまで ---- */
  const BOAR={boar:{k:1,ox:8},boarM:{k:1.25,ox:4}};/* mobs.js の BOAR（k と、敵の位置から足元のまん中までのずれ ox） */
  /* 立ち絵（mobs.js の boarIdle）：まばたき、たてがみが息で少し立つ、ときどき鼻を鳴らす */
  function boarIdle(BP,t){BP.blink=(t%67<3)?1:0;BP.brs=.25+.15*Math.sin(t*.09);BP.snort=(t%53<6)?Math.sin((t%53)/6*Math.PI)*.6:0}
  /* ---- 姿勢（T105・T021・T022）：資料集のカード（mobs.js の boarCharge・b_wall・b_bored・bM_look・b_down、parried.js の boarBreak、hurt.js の b_hurt・b_enter）を、
     ゲームの撃の時刻で動かす。横の移動（後ずさり・走る・壁へ飛ぶ・戻る）はゲームの boarX が受け持つので、ここでは体の動きと、その場の小さなずれだけ ---- */
  const B_SPIN=[26,50,68,82,92],B_BACK=116;/* ひまなとき（b_bored）：向きを変え始める時刻と、主人公に気づいて向き直る時刻 */
  function boarFs(t){let s=1,v=1;for(const f of B_SPIN.concat([B_BACK])){if(t>=f+3)s=-s;else if(t>=f){const u=(t-f)/3;v=s*(1-2*u);return Math.abs(v)<.35?(v<0?-.35:.35):v}}return s}
  function boarMoth(t){const fl=Math.sin(t*1.3)*1.2;if(t<10)return[14+(10-t)*2,-26+fl+(10-t)];if(t<104)return[17,-15+fl];const d=t-104;return[17+d*.6,-15-d*1.1+fl]}
  const BDOWN={boar:{cover:[6,30],flash:36,n:18,len:96},boarM:{cover:[6,36],flash:42,n:28,len:110}};
  const ENTER_LEN={boar:150,boarM:170},BORED_LEN2={boar:176,boarM:150};
  /* 立ち絵（b_idle・bM_idle） */
  function stand(BP,t){boarIdle(BP,t);BP.cr=Math.max(0,Math.sin(t*.11))*.6;if(t%80>60&&t%80<70)BP.look=.3}
  /* 突進（boarCharge）：後ずさる（boarBk）→ 構えで止まる（はじめの5Fで頭を下げる。溜め突進は地を三回かいて鼻を鳴らす）→ 合図で走る → すくい上げ4F・粘り8F → 後ずさって戻る */
  function charge(BP,s,T){const bk=boarBk(s.back),crs=s.start+bk,c=s.cue,h=s.impact;
   if(T<crs){if(T>s.start){BP.run=-(T-s.start)/9;BP.runA=.55}return}
   if(T<c){const u=Math.min(1,(T-crs)/5);BP.hd=u;BP.cr=2*u;BP.x=1.5*u;BP.brs=.6+.4*u;BP.blink=0;
    if(s.red){const d=T-crs,pw=P.pawBoarM,iv=pw/3,n=Math.min(3,Math.floor(d/iv)),v=(d%iv)/iv;if(d<pw){BP.paw=Math.sin(v*Math.PI);BP.pawL=v;BP.dust=v>.5?1:0;BP.cr=-1.2*BP.paw}else BP.paw=0;BP.brs=.6+n*.3;BP.snort=(d>=pw&&d<pw+6)?1:0;BP.hd=Math.min(1,.4+n*.2)}return}
   if(T<h){BP.run=(T-c)/7;BP.runA=1;BP.gal=1;BP.hd=1;BP.brs=1;BP.dust=1;BP.blink=0;return}
   const d=T-h;if(s.res==='parry'){wall(BP,d);return}
   if(d<4){BP.hd=-.6;BP.jaw=1;BP.cr=-1;BP.brs=1;BP.blink=0}else if(d<12){BP.hd=-.4;BP.jaw=.6;BP.brs=1}else{BP.brs=.8;BP.trem=.4;if(d<40){BP.run=-(d-12)/9;BP.runA=.55}}}
  /* 弾くと壁に激突（b_wall の 36F から）：はね返って回りながら【壁へ】→ ひっくり返って足が宙をかく【宙をかく】→ 背中で一度はねて起き（中割りしない）→ 戻る */
  function wall(BP,d){const W0=P.wallBoar0,W1=P.wallBoar1;
   if(d<W0){const u=d/W0;BP.y=-Math.sin(u*Math.PI)*7;BP.roll=Math.PI*u;BP.hd=-.4;BP.brs=1;return}
   if(d<W0+W1){const q=d-W0;BP.roll=Math.PI;BP.y=q<6?-3*Math.sin(q/6*Math.PI):-2;BP.run=q/5;BP.runA=q<W1*.55?.5:.2;BP.daze=1;BP.blink=q%20<4?1:0;return}
   const q=d-W0-W1;BP.roll=q<3?Math.PI:0;BP.y=q<3?-2-q*2:q<8?-6*(1-(q-3)/5):0;BP.dust=q>=6&&q<14?1:0;BP.daze=q<20?1:0;BP.trem=.6;if(q>P.wallBoar2&&q<P.wallBoar2+P.wallBoar3){BP.run=q/6;BP.runA=.6}}
  /* ブレイク（b_brk）：ひっくり返ったまま、起きられない。足が弱く宙をかき、ときどき震える */
  function brk(BP,t){BP.x=4;BP.roll=Math.PI;BP.y=-2;BP.run=t/9;BP.runA=.15+Math.max(0,Math.sin(t*.05))*.1;BP.daze=0;BP.hd=(BP.hd||0)+.3;BP.trem=(t%60<14)?.5:0;BP.blink=t%24<5?1:0}
  /* 立て直し（b_rec の after＝壁の起き上がり）：背中で一度はねて、ぱっと起きる */
  function rec(BP,d){BP.roll=d<3?Math.PI:0;BP.y=d<3?-2-d*2:d<8?-6*(1-(d-3)/5):0;BP.dust=d>=6&&d<14?1:0;BP.daze=d<20?1:0;BP.trem=.6;BP.x=4*(1-Math.min(1,d/20))}
  /* 出現（b_enter・bM_enter）。x は画面の上でずらす（sdx） */
  function enter(BP,M,t){if(!M){if(t<24){BP.x=lerp(34,6,t/24);BP.run=t/6;BP.runA=1;BP.gal=1;BP.hd=.3;BP.dust=1}
    else if(t<34){const u=(t-24)/10;BP.x=lerp(6,0,Math.sin(u*Math.PI/2));BP.hd=-.5;BP.cr=-1;BP.brs=1.5;BP.dust=1;BP.runA=0}
    else if(t<70){BP.hd=-.3;BP.brs=1.5;BP.trem=1;BP.look=t<50?.6:0;BP.x=t<50?0:lerp(0,3,(t-50)/20)}
    else{const u=Math.min(1,(t-70)/14);BP.x=3*(1-Math.min(1,(t-84)/30>0?(t-84)/30:0));BP.hd=lerp(-.3,0,u);BP.brs=lerp(1.5,.3,u);BP.trem=1-u}return}
   if(t<60){BP.x=lerp(30,0,t/60);BP.run=t/12;BP.runA=.55;BP.hd=.2}else if(t<90){BP.hd=-.35;BP.snort=(t%14<5)?1:0;BP.brs=.6}
   else if(t<120){const u=(t-90)/30;BP.look=Math.sin(u*Math.PI*4)*.35*(1-u);BP.brs=1.2;BP.trem=.6}else{const u=Math.min(1,(t-120)/12);BP.hd=lerp(-.1,0,u);BP.brs=lerp(1.2,.3,u)}}
  /* ひまなとき：突進イノシシは尾を追って回る（b_bored）、大イノシシは下をかいでおびえる（bM_look）。光らない */
  function bored(BP,M,t){if(M){if(t>=10&&t<50){const u=Math.min(1,(t-10)/8);BP.hd=1.3*u;BP.cr=1.5*u;BP.snort=(t%8<3)?.8:0}
    if(t>=50&&t<56){BP.hd=-.2;BP.look=1;BP.brs=1.4;BP.x=2}if(t>=56&&t<110){BP.hd=-.1;BP.look=.8;BP.brs=1.4;BP.x=2+Math.min(3,(t-56)*.2);BP.trem=1;BP.blink=0}
    if(t>=110){const u=Math.min(1,(t-110)/20);BP.look=.8*(1-u);BP.brs=1.4-u;BP.x=5*(1-u);BP.trem=1-u}return}
   BP.fs=boarFs(t);BP.calm=t<B_BACK?1:0;if(t>=12&&t<26){BP.brs=.5+.3*Math.sin(t*.9);BP.look=.25}
   if(t>=26&&t<104){const sp=t<68?.6:.9;BP.run=(t-26)/(t<68?6:4.5);BP.runA=sp;BP.hd=.15;BP.brs=.7;BP.x=Math.sin((t-26)*.12)*3;BP.snort=(t%19<3)?.5:0}
   if(t>=104&&t<B_BACK){BP.run=0;BP.runA=0;BP.hd=-.1;BP.look=.6;BP.x=3}
   if(t>=B_BACK&&t<146){const d=t-B_BACK;BP.x=3-Math.min(3,d*.5);BP.y=d<8?-Math.sin(d/8*Math.PI)*3:0;BP.brs=1.4;BP.look=d<4?.8:.3;BP.trem=d<24?1:0;BP.blink=0}
   if(t>=146){const u=Math.min(1,(t-146)/16);BP.brs=1.4-1.1*u;BP.snort=(t>=150&&t<158)?.9:0}}
  /* 撃破（b_down・bM_down）：鳴いて前足が折れ、泥が足元から全身をのぼり、閃光とともに消える（閃光とかけらは koFx） */
  function down(BP,M,t){const D=BDOWN[M?'boarM':'boar'];if(t<6){BP.hd=-.5;BP.brs=1.4;BP.x=2;BP.jaw=1}
   else if(t<=D.flash){const u=Math.min(1,(t-6)/16);BP.dead=u*.7;BP.cr=3*u;BP.hd=1.1*u;BP.y=4*u;BP.brs=1.4*(1-u);BP.x=2;if(t>D.flash-8){BP.trem=2;BP.y-=.5}}else BP.hide=1}
  /* やられ（b_hurt・bM_hurt）：鳴いて頭をはね上げ、二太刀目で後ろへずり下がって震える。大はほとんど下がらず、首を振る */
  function hurt(BP,M,a,b){const A=kb(a,6),Bk=kb(b,9),s=M?.55:1;BP.x=(BP.x||0)+(3*A+6*Bk)*s;BP.hd=(BP.hd||0)-.6*A-.5*Bk;BP.jaw=(BP.jaw||0)+A+Bk;if(A+Bk>.05)BP.brs=1;
   if(b>=0&&b<30){BP.trem=1;BP.blink=b<6?1:0}if(M&&b>16&&b<40)BP.look=(BP.look||0)+Math.sin((b-16)*.7)*.4*(1-(b-16)/24)}
  /* いまの姿勢：1フレームに1回。R は骨組みの状態（st） */
  function pose(e,R){const M=e.key==='boarM',t=G.anim,BP={tint:e.tint||'n'};boarIdle(BP,t);let key;const s=typeof boarStrike==='function'&&boarStrike();
   if(G.ko){key='ko';if(G.ko.down0!=null)down(BP,M,koDownD());else stand(BP,t)}
   else if(G.state==='enter'&&G.enter&&G.enter.rig){key='enter';enter(BP,M,G.enter.t)}
   else if(e.broken){key='brk';if(R.key!=='brk')R.brkAt=t;/* はね返って回り、ひっくり返ってから（b_brk は壁の動きから） */if(s&&s.res==='parry'&&G.et-s.impact<P.wallBoar0)wall(BP,G.et-s.impact);else brk(BP,t-R.brkAt)}
   else if(R.recAt!=null&&t-R.recAt<P.wallBoar2+20){key='rec';rec(BP,t-R.recAt)}
   else if(s){key='atk';charge(BP,s,G.et)}
   else if(G.bored&&G.state==='cmd'&&e===G.en){key='bored';bored(BP,M,t-G.bored.at)}
   else{key='idle';stand(BP,t)}
   if(key!==R.key){if(R.key==='brk'&&key!=='ko'){R.recAt=t;key='rec';rec(BP,0)}if(R.key==='bored'&&R.fs<0){R.turnAt=t}R.key=key}
   /* ひまなときを背を向けた所で打ち切ったら、3Fで主人公へ向き直る（背を向けたまま構えへ飛ばない） */
   if(key!=='bored'&&R.turnAt!=null&&t-R.turnAt<3){const u=(t-R.turnAt)/3,v=-1+2*u;BP.fs=Math.abs(v)<.35?(v<0?-.35:.35):v}
   R.fs=BP.fs==null?1:BP.fs;
   if(e.hurt>0&&!R.lastHurt){const two=R.hurt.length&&t-R.hurt[R.hurt.length-1].at<30;R.hurt.push({at:t,two})}R.lastHurt=e.hurt;R.hurt=R.hurt.filter(h=>t-h.at<60);
   if(key!=='ko'&&key!=='brk'&&R.hurt.length){let a=-1,b=-1;for(const h of R.hurt){if(h.two)b=t-h.at;else a=t-h.at}hurt(BP,M,a,b)}
   /* 出現の横のずれは画面の上で（sdx） */R.sdx=key==='enter'?Math.round((BP.x||0)*BOAR[M?'boarM':'boar'].k):0;if(key==='enter')BP.x=0;
   R.boredT=key==='bored'?t-G.bored.at:null;R.downD=key==='ko'&&G.ko.down0!=null?koDownD():null;return BP}
  /* 撃破の泥（b_down の fx）：泥が足元から全身をのぼり、のぼりきると体は泥の塊になる */
  function mud(B,J,M,d){const D=BDOWN[M?'boarM':'boar'],k=BOAR[M?'boarM':'boar'].k,u=Math.max(0,Math.min(1,(d-D.cover[0])/(D.cover[1]-D.cover[0])));if(u<=0||J.gone)return;
   const top=H-u*u*(3-2*u)*30*k;for(let i=0;i<B.c.length;i++){if(B.t[i]!==1||!B.c[i])continue;const x=i%B.w,y=i/B.w|0,edge=top+(hsh(x,3)-.5)*3;if(y>=edge){const L=parseInt(B.c[i].slice(1,3),16)+parseInt(B.c[i].slice(3,5),16)+parseInt(B.c[i].slice(5,7),16);const top1=y>0&&B.t[i-B.w]!==1;B.c[i]=y<edge+1.5||top1?'#3e2e54':L/765>.35?BMUD[2]:L/765>.18?BMUD[1]:BMUD[0]}}
   if(u<1)for(let x=0;x<B.w;x+=3)if(B.tag(x,Math.round(top))===1&&hsh(x,Math.floor(d/3))>.5)B.set(x,top-1,'#4e2c70',4)}
  /* ひまなときの羽虫（b_bored の fx）。光らない、くすんだ色 */
  function moth(B,J,t){if(t>=136||!J.tail)return;const m=boarMoth(t),s=boarFs(t)<0?-1:1,o=[J.tail[0]+(m[0]-16)*s*J.k,J.tail[1]+(m[1]+12)*J.k],w=(t>>1)&1;B.set(o[0],o[1],'#4a4238',5);B.set(o[0]-1,o[1]-w,'#2e2a26',5);B.set(o[0]+1,o[1]-w,'#2e2a26',5)}
  /* 溜め突進の土くれ（bM_paw の fx）と、走るときの速さの線（boarCharge の fx） */
  function chargeFx(B,J,s,T){if(!s)return;const c=s.cue,h=s.impact;if(T>=c&&T<h)for(let i=0;i<4;i++){const y=J.back[1]+6+i*4,x=J.hip[0]+6+((T*3+i*5)%9);B.line(x,y,x+5+i,y,s.red?'#7a3038':'#4a4458',5)}
   if(s.red){const d=T-(s.start+boarBk(s.back));if(d>=0&&d<P.pawBoarM&&d%(P.pawBoarM/3)>=P.pawBoarM/6){const f=J.hoofs[2]||J.hoofs[0];if(f)for(let i=0;i<4;i++)B.set(f[0]+4+i*2+((d*3+i)%3),f[1]-1-((i*5+d)%3),i%2?'#4a4048':'#6a5c64',5)}}}
  function draw(B,e){const R=st(e),M=e.key==='boarM',B0=BOAR[M?'boarM':'boar'],BP=pose(e,R),J=drawBoar(B,BOX+Math.round(B0.ox*B0.k),H,{k:B0.k,mid:M},BP,G.anim);
   if(R.downD!=null)mud(B,J,M,R.downD);if(R.boredT!=null&&!M)moth(B,J,R.boredT);if(R.key==='atk'&&!J.gone)chargeFx(B,J,boarStrike(),G.et);return J}
  /* 牙の先が、足元の画面の x からどれだけ前に出るか（当たりの姿勢。boarC で牙が主人公に届く位置を決める） */
  const TIP={};function tipOff(key){if(TIP[key]==null){const M=key==='boarM',B0=BOAR[key],B=new Buf(BRW,H),BP={};boarIdle(BP,0);Object.assign(BP,{hd:-.6,jaw:1,cr:-1,brs:1,blink:0});const J=drawBoar(B,BOX+Math.round(B0.ox*B0.k),H,{k:B0.k,mid:M},BP,0);TIP[key]=J.tip[0]-(BRW>>1)}return TIP[key]}
  return{draw,tipOff,enterLen:e=>ENTER_LEN[e.key==='boarM'?'boarM':'boar'],boredLen:e=>BORED_LEN2[e.key==='boarM'?'boarM':'boar'],down:e=>{const D=BDOWN[e.key==='boarM'?'boarM':'boar'];return{len:D.len,flash:D.flash,y:9,mat:{frag:['#1d1728','#2c2238','#7a4aa8','#110d17'],smoke:['#2c2238','#43365a']}}}}})();
 const isBR=e=>!!e&&e.kind==='boar';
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
 return{dmBack,dmCue,on,nat,mouth,shw,still,cut,gkFx,ldFx,rdFx,rdFront:e=>{const J=isRD(e)&&e._rig&&e._rig.J;return J?ENX(e)+Math.min(J.hip[0],J.sc[0],J.head[0],J.footF[0],J.kneeF[0],J.shF[0],J.elF[0])-ROX:null},l2Back,l2New,darkBurst,hand,reach,bored,enter,dx,dy,down:downOf,koFx,keep:e=>on(e)&&(e.key==='samuraiB'||isLD(e)),own:e=>on(e)&&(e.key==='samuraiB'||e.key==='gateK'||isLD(e)||e.kind==='shade'||e.kind==='samurai'||e.kind==='doll'||e.kind==='imp'||isBR(e)),boarTip:e=>BOR.tipOff(e.key==='boarM'?'boarM':'boar'),act,slide,img:render,tip,brkStars,tail}})();
