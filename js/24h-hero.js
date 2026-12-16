/* ===== 資料集の骨組みで描く主人公（URL に ?new をつけたときだけ） =====
   見本は design/v2（engine.js の Buf、rig.js の knight、specs.js の SPEC.hero・heroShield、hurt.js の HUP・HDN・HDN2・HUPS・HREST、heromv.js の HATK・HP_）。
   主人公に要る部品だけを移し、名前はすべて HERO の中に閉じこめる（ゲームの knight・OUT などとぶつけない）。
   手触りは変えない：こうげきの体の動きは、ゲームの時刻（G.act の C＝剣先が光る、I＝当たる）と【こうげきの斬り下ろしフレーム】から決め、
   踏みこみの距離はゲームの lungeK・lungeD のまま（姿勢の x は使わない）。
   いま資料集のとおりに動くのは、構え・待機・こうげき3種（T004）と、まもる・かいふく・出現・やられ・撃破（T082）、まほう（T083）。 */
const HERO=(()=>{
 const OUT='#120910',W=64,H=60,OX=30,OY=H-3,TAU=Math.PI*2;
 /* ---- 画素の入れ物（engine.js の Buf） ---- */
 class Buf{
  constructor(w,h){this.w=w;this.h=h;this.c=new Array(w*h).fill(0);this.t=new Uint8Array(w*h)}
  set(x,y,c,tag=1){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=this.w||y>=this.h||!c)return;const i=y*this.w+x;this.c[i]=c;this.t[i]=tag}
  tag(x,y){if(x<0||y<0||x>=this.w||y>=this.h)return 0;return this.t[y*this.w+x]}
  mask(pts){const m=new Set();let y0=Infinity,y1=-Infinity;for(const p of pts){y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}
   for(let y=Math.floor(y0);y<=Math.ceil(y1);y++){const yy=y+.5,xs=[];for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];if((a[1]<=yy&&b[1]>yy)||(b[1]<=yy&&a[1]>yy))xs.push(a[0]+(yy-a[1])/(b[1]-a[1])*(b[0]-a[0]))}
    xs.sort((a,b)=>a-b);for(let k=0;k+1<xs.length;k+=2)for(let x=Math.ceil(xs[k]-.5);x<=Math.floor(xs[k+1]-.5);x++)m.add((y+1024)*4096+x+1024)}return m}
  shade(m,base,hi,lo,tag=1){for(const k of m){const x=(k%4096)-1024,y=Math.floor(k/4096)-1024;const L=!m.has(k-1),T=!m.has(k-4096),R=!m.has(k+1),D=!m.has(k+4096);
   this.set(x,y,(R||D)&&lo?lo:(L||T)&&hi?hi:base,tag)}}
  poly(pts,base,hi,lo,tag){this.shade(this.mask(pts),base,hi,lo,tag)}
  disc(cx,cy,r,base,hi,lo,tag){const m=new Set();for(let y=Math.floor(cy-r);y<=Math.ceil(cy+r);y++)for(let x=Math.floor(cx-r);x<=Math.ceil(cx+r);x++){const dx=x+.5-cx,dy=y+.5-cy;if(dx*dx+dy*dy<=r*r)m.add((y+1024)*4096+x+1024)}this.shade(m,base,hi,lo,tag)}
  thick(a,b,r,base,hi,lo,tag){const n=Math.max(2,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])));const m=new Set();for(let i=0;i<=n;i++){const t=i/n,cx=a[0]+(b[0]-a[0])*t,cy=a[1]+(b[1]-a[1])*t;for(let y=Math.floor(cy-r);y<=Math.ceil(cy+r);y++)for(let x=Math.floor(cx-r);x<=Math.ceil(cx+r);x++){const dx=x+.5-cx,dy=y+.5-cy;if(dx*dx+dy*dy<=r*r)m.add((y+1024)*4096+x+1024)}}this.shade(m,base,hi,lo,tag)}
  line(x0,y0,x1,y1,c,tag=1){if(!(isFinite(x0)&&isFinite(y0)&&isFinite(x1)&&isFinite(y1)))return;x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;for(;;){this.set(x0,y0,c,tag);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}}
  tube(p0,p1,p2,r0,r1,base,hi,lo,tag=1){const m=new Set();const N=60;for(let i=0;i<=N;i++){const t=i/N,u=1-t,cx=u*u*p0[0]+2*u*t*p1[0]+t*t*p2[0],cy=u*u*p0[1]+2*u*t*p1[1]+t*t*p2[1],r=r0+(r1-r0)*t;for(let y=Math.floor(cy-r);y<=Math.ceil(cy+r);y++)for(let x=Math.floor(cx-r);x<=Math.ceil(cx+r);x++){const dx=x+.5-cx,dy=y+.5-cy;if(dx*dx+dy*dy<=r*r)m.add((y+1024)*4096+x+1024)}}this.shade(m,base,hi,lo,tag)}
  outline(){const a=[];for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++){if(this.t[y*this.w+x])continue;if(this.tag(x-1,y)===1||this.tag(x+1,y)===1||this.tag(x,y-1)===1||this.tag(x,y+1)===1)a.push(x,y)}for(let i=0;i<a.length;i+=2)this.set(a[i],a[i+1],OUT,3)}
 }
 const rot=(p,a)=>[p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a)],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],dir=(a,L)=>[Math.cos(a)*L,Math.sin(a)*L],lerp=(a,b,t)=>a+(b-a)*t;
 function ik(Hp,F,a,b,bend){const dx=F[0]-Hp[0],dy=F[1]-Hp[1];let d=Math.hypot(dx,dy);d=Math.min(d,a+b-.01);const A=Math.atan2(dy,dx),c=Math.acos(Math.max(-1,Math.min(1,(a*a+d*d-b*b)/(2*a*d))));return add(Hp,dir(A+bend*c,a))}
 const ez={io:t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,out:t=>1-Math.pow(1-t,3),in:t=>t*t*t};

 /* ---- 騎士の骨組み（rig.js）：角度は描く向き。0＝右、π＝左。左を向いて描き、最後に左右を返して右向きにする ---- */
 const PDEF={x:0,lean:0,cr:0,ff:-6,fb:5,kn:0,ua:1.95,fa:2.75,sw:3.4,ua2:1.75,fa2:1.9,hd:0,lift:0};
 const PRO={lk:.74,tk:.86};
 /* 主人公の形と色（specs.js の PAL.hero・SPEC.hero・W_HERO） */
 const S={k:.72,hk:1.45,
  pal:{arm:'#b8bcc8',armHi:'#e8eaf0',armLo:'#686c7e',trim:'#8a8ea0',trimHi:'#c8ccd8',trimLo:'#4a4e5e',chest:'#c4c8d4',glove:'#5a4a40',eye:'#ffffff',under:'#4a4850',underHi:'#6a6870',underLo:'#2a2830',foot:'#686c7e',footHi:'#a0a4b4'},
  helm:{plume:'#a83a3e',plumeHi:'#d06060',plumeLo:'#6a2028'},
  cape:{len:20,wide:1.5,col:'#8a2a30',hi:'#b84448',lo:'#4a1420'},
  w:{len:28,w:1.25,col:'#c0c6d6',hi:'#c0c6d6',lo:'#7c84a0',guard:'#e8d8a0',guardHi:'#ffffff',grip:'#3a2a24',gw:2},/* 剣28、刃は手元の銀を土台に一色（先だけ白くならない） */
  pose:{ua:1.95,fa:2.85,sw:-2.6,ua2:1.75,fa2:1.95,ff:-5,fb:5}};/* 肘を曲げて前腕を前へ。剣は手首から立てる */
 function joints(ox,oy,Q){const k=S.k,lk=PRO.lk,tk=PRO.tk,hk=S.hk;
  const cr=Q.cr+Q.kn*9*k*lk,hip=[ox+Q.x*k,oy-20*k*lk+cr-Q.lift*k];
  const sc=add(hip,rot([0,-14*k*tk],-Q.lean)),neck=add(sc,rot([0,-2*k],-Q.lean)),head=add(neck,rot([0,-5*k*hk],-Q.lean-Q.hd));
  const shF=add(sc,rot([-3.5*k,-.5*k],-Q.lean)),shB=add(sc,rot([4*k,-.5*k],-Q.lean));
  const elF=add(shF,dir(Q.ua,7*k)),hdF=add(elF,dir(Q.fa,6.5*k)),elB=add(shB,dir(Q.ua2,7*k)),hdB=add(elB,dir(Q.fa2,6.5*k));
  let footF=[hip[0]+Q.ff*k,oy-Q.lift*k],footB=[hip[0]+Q.fb*k,oy-Q.lift*k],kneeF,kneeB;
  const hpF=add(hip,[-2*k,0]),hpB=add(hip,[2*k,0]);
  if(Q.kn>0){const kb=ik(hpB,footB,10*k*lk,10*k*lk,1);kneeB=[lerp(kb[0],hip[0]+3*k,Q.kn),lerp(kb[1],oy-1.5*k,Q.kn)];footB=[lerp(footB[0],kneeB[0]+9*k,Q.kn),oy];kneeF=ik(hpF,footF,10*k*lk,10*k*lk,1)}
  else{kneeF=ik(hpF,footF,10*k*lk,10*k*lk,1);kneeB=ik(hpB,footB,10*k*lk,10*k*lk,1)}
  return{k,hip,sc,neck,head,shF,shB,elF,hdF,elB,hdB,footF,footB,kneeF,kneeB,hpF,hpB,lean:Q.lean}}
 function drawLeg(B,Hp,K,F,front){const k=S.k,p=S.pal,d=front?0:1;
  B.thick(Hp,K,2.2*k,d?p.underLo:p.under,d?p.under:p.underHi,p.underLo);B.thick(K,F,1.8*k,d?p.underLo:p.under,d?p.under:p.underHi,p.underLo);
  const sh=[lerp(K[0],F[0],.15),lerp(K[1],F[1],.15)],sf=[lerp(K[0],F[0],.8),lerp(K[1],F[1],.8)];B.thick(sh,sf,2*k,d?p.armLo:p.arm,d?p.arm:p.armHi,p.armLo);
  B.disc(K[0],K[1],1.9*k,d?p.arm:p.armHi,p.armHi,p.armLo);
  B.poly([[F[0]-5*k,F[1]],[F[0]+2.5*k,F[1]],[F[0]+2.5*k,F[1]-3.5*k],[F[0]-1.5*k,F[1]-4*k]],p.foot,p.footHi,p.trimLo)}
 function drawTorso(B,J){const k=S.k,p=S.pal,L=-J.lean,h=J.hip,R=v=>add(h,rot([v[0],v[1]*(v[1]<0?PRO.tk:1)],L));
  B.poly([R([-5*k,-2*k]),R([5*k,-2*k]),R([6*k,4*k]),R([1*k,5*k]),R([-1*k,5*k]),R([-6*k,4*k])],p.armLo,p.arm,p.armLo);
  B.poly([R([-4*k,0]),R([4*k,0]),R([4.5*k,-6*k]),R([-4.5*k,-6*k])],p.under,p.underHi,p.underLo);
  B.poly([R([-3*k,-5*k]),R([3*k,-5*k]),R([7*k,-11*k]),R([6*k,-15*k]),R([-6*k,-15*k]),R([-7*k,-11*k])],p.arm,p.armHi,p.armLo);
  B.poly([R([-2.5*k,-6*k]),R([2.5*k,-6*k]),R([5.5*k,-12*k]),R([-5.5*k,-12*k])],p.chest,p.armHi,p.armLo);
  B.poly([R([-4.5*k,-1*k]),R([4.5*k,-1*k]),R([4.5*k,-2.6*k]),R([-4.5*k,-2.6*k])],p.trim,p.trimHi,p.trimLo)}
 /* 丸い兜：顔は見せない。羽根飾りは前へ進む者の印 */
 function drawHead(B,J,Q,T){const k=S.k*S.hk,p=S.pal,hm=S.helm,a=-J.lean-Q.hd,R=v=>add(J.head,rot(v,a));
  const w=Math.sin(T*.08)*1,pk=hm.pk||1,pn=hm.pn||5;for(let i=0;i<pn;i++){const t=i/(pn-1);B.disc(...R([(1+t*7*pk)*k,(-5.5-(pk-1)*2+t*t*4*pk+w*t)*k]),(1.6-t*.6)*pk*k,hm.plume,hm.plumeHi,hm.plumeLo)}
  B.poly([R([-3.2*k,3.8*k]),R([3.6*k,3.8*k]),R([4.2*k,-1*k]),R([3*k,-4*k]),R([0,-5.4*k]),R([-3*k,-4*k]),R([-4.2*k,-1*k])],p.arm,p.armHi,p.armLo);
  for(let x=-4;x<=.6;x+=.5)B.set(...R([x*k,-.3*k]),OUT,2);for(let x=-3.6;x<=.4;x+=.5)B.set(...R([x*k,.2*k]),p.armLo,2);
  for(let y=-5;y<=-1;y+=.5)B.set(...R([-1.4*k,y*k]),hm.ridge||p.armHi,2);for(let i=0;i<3;i++)B.set(...R([(-2.6+i*1)*k,2*k]),OUT,2)}
 function drawArm(B,sh,el,hd,front){const k=S.k,p=S.pal;B.thick(sh,el,1.7*k,front?p.under:p.underLo,front?p.underHi:p.under,p.underLo);B.thick([lerp(el[0],hd[0],.1),lerp(el[1],hd[1],.1)],[lerp(el[0],hd[0],.75),lerp(el[1],hd[1],.75)],1.9*k,front?p.arm:p.armLo,front?p.armHi:p.arm,p.armLo);B.disc(hd[0],hd[1],1.9*k,p.glove,p.arm,OUT);B.poly([[sh[0]-4*k,sh[1]+2*k],[sh[0]-3.5*k,sh[1]-2.5*k],[sh[0],sh[1]-3.5*k],[sh[0]+3.5*k,sh[1]-2.5*k],[sh[0]+4*k,sh[1]+2*k],[sh[0],sh[1]+3*k]],front?p.arm:p.armLo,front?p.armHi:p.arm,p.armLo)}
 /* 刃は必ず黒で縁どる：パリィのゲームでは刃の位置が一番大事な情報 */
 function drawBlade(B,hd,ang){const W2=S.w,k=S.k,len=W2.len*k,wd=W2.w*k,u=dir(ang,1),n=[-u[1],u[0]],Pp=(a,b)=>[hd[0]+u[0]*a+n[0]*b,hd[1]+u[1]*a+n[1]*b];
  B.thick(Pp(-3*k,0),Pp(-1*k,0),1.1*k,W2.grip,W2.grip,OUT);B.disc(...Pp(-3.6*k,0),1.3*k,W2.guard,W2.guard,OUT);
  B.poly([Pp(0,-wd-1),Pp(len*.9,-wd*.8-1),Pp(len+1.5,0),Pp(len*.9,wd*.8+1),Pp(0,wd+1)],OUT,null,null,1);B.poly([Pp(1*k,-wd),Pp(len*.9,-wd*.8),Pp(len,0),Pp(len*.9,wd*.8),Pp(1*k,wd)],W2.col,W2.hi,W2.lo);
  B.thick(Pp(.5*k,-W2.gw*k),Pp(.5*k,W2.gw*k),.9*k,W2.guard,W2.guardHi,OUT);return Pp(len,0)}
 function drawCape(B,J,T,ink){const c=S.cape,k=S.k,w=Math.sin(T*.07)*1.6,L=c.len*k*PRO.lk,h=J.hip,cw=c.wide;
  const a=add(J.shB,[3.5*k*cw,1*k]),b=[h[0]+(11*cw+w)*k,h[1]+L*.5],d=[h[0]+(9*cw+w*1.3)*k,h[1]+L],e=[h[0]+2*k,h[1]+L*.92];
  B.poly([J.neck,J.shB,a,b,d,e,add(h,[2*k,-2*k])],c.col,c.hi,c.lo);if(ink)INKCAPE(B,J,T,{b,d,e,w})}

 /* ---- ごほうびの差分（T279）：design/v2/hero.js の HSH・OPENGATE・GOLDEDGE・INKCAPE・TAB・PLU・GPAL・GSH の写し（GSH は名前がぶつかるので HVGSH）。
    もらい方は design/chars/hero.md（マスは FINISH.md）：傷だらけの盾＝W3／開いた門＝K5／白い大羽根＝B8／くらやみのマント＝B9／金の縁どり＝K10。
    自分の手で取ったしるしなので、かなづちで割ったことは数えない（この5マスはもともと割れない）。いくつ取っても重ねて描く（資料集の「ぜんぶ」） */
 const INK={col:'#22142e',hi:'#4e2c70',lo:'#0c0614',eye:'#c070ff',eye2:'#ff3050'};
 function tentacle(B,p0,p1,p2,r0,r1,eye){B.tube(p0,p1,p2,r0,r1,INK.col,INK.hi,INK.lo,1);if(eye){const t=.35,u=1-t;B.set(u*u*p0[0]+2*u*t*p1[0]+t*t*p2[0],u*u*p0[1]+2*u*t*p1[1]+t*t*p2[1],eye===true?INK.eye:eye,2)}}
 const OPENGATE=(col)=>(B,R,k)=>{/* 開いた門：門を越えた者の印 */B.poly([R([-2.2*k,1*k]),R([-.5*k,1*k]),R([-.5*k,6*k]),R([-2.2*k,6*k])],col,null,null);B.poly([R([.5*k,1*k]),R([2.2*k,1*k]),R([2.2*k,6*k]),R([.5*k,6*k])],col,null,null)};
 const SCR=(B,a,b,hi,lo)=>{B.line(a[0],a[1],b[0],b[1],hi,2);B.line(a[0]+1,a[1]+1,b[0]+1,b[1]+1,lo,2)};
 /* 盾への描きこみ：差分の中心は盾。盾を見れば「どこまで来た騎士か」が読める */
 const HSH={
  scar:(B,c,k)=>{/* 大きな斜めの切り傷と、ふちの刻み：番人たちと渡り合った跡 */SCR(B,[c[0]-3*k,c[1]-3.5*k],[c[0]+2.5*k,c[1]+3*k],'#e8dcc0','#1a120c');SCR(B,[c[0]+1.5*k,c[1]-4*k],[c[0]+3*k,c[1]-1*k],'#e8dcc0','#1a120c');for(let i=0;i<5;i++){const x=c[0]-3*k+i*1.5*k;B.set(x,c[1]-5.4*k,0,0);B.set(x,c[1]-4.9*k,'#1a120c',2)}},
  gate:(B,c,k)=>{/* 開いた門：金の門枠と、内側へ開いた二枚の扉（暗い金）。まん中は門の向こうの暗がり（閉じた門の紋は、まん中に扉の合わせ目の線がある）。小さいので1画素ずつ置く */const G='#f0c850',D='#140e1a',x0=Math.round(c[0])-3,y0=Math.round(c[1]-4*k);
   const g='#9a7224',bm=['.GGGGG.','GGDDDGG','GgDDDgG','GgDDDgG','GgDDDgG','GgDDDgG','GgDDDgG','GG...GG'];bm.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch!=='.')B.set(x0+x,y0+y,ch==='G'?G:ch==='g'?g:D,2)}))},
  plume:(B,c,k)=>{/* 盾の面に、斜めの白い大羽根（赤い騎士の羽根）。はみ出さない */for(let i=0;i<8;i++){const t=i/7,x=c[0]+lerp(-2.6,2.4,t)*k,y=c[1]+lerp(3.2,-3.6,t)*k;B.set(x,y,i>5?'#ffffff':'#e8e0d0',2);if(i>0&&i<7){B.set(x-1,y-1+(i%2),'#c8c0b0',2);B.set(x+1,y+1,'#9a9080',2)}}},
  ink:(B,c,k)=>{/* ふちからにじむくらやみ */for(let i=0;i<10;i++){const a=-2.6+i*.55,x=c[0]+Math.cos(a)*3.6*k,y=c[1]+Math.sin(a)*4.6*k;B.set(x,y,INK.col,2);B.set(x,y+1,INK.hi,2);if(i%3===0)B.set(x,y+2,INK.col,2)}},
 };
 const GOLDEDGE=(B,J)=>{const k=J.k,G=['#f0c850','#b8902a'];
  for(const s of[J.shF])for(let a=-2.6;a<=-.4;a+=.2)B.set(s[0]+Math.cos(a)*4*k,s[1]-.5*k+Math.sin(a)*3.6*k,G[0],2);
  for(const K of[J.kneeF])for(let a=0;a<6.28;a+=.5)B.set(K[0]+Math.cos(a)*1.9*k,K[1]+Math.sin(a)*1.9*k,G[(a*2|0)%2],2);
  for(let x=-4;x<=4;x+=.5)B.set(J.hip[0]+x*k,J.hip[1]-1.8*k,G[1],2)};
 const INKCAPE=(B,J,T,c)=>{const k=J.k;for(let i=0;i<B.c.length;i++){if(!B.c[i])continue;const x=i%B.w,y=i/B.w|0;if(['#8a2a30','#b84448','#4a1420'].includes(B.c[i]))B.c[i]=y<J.sc[1]+3*k?B.c[i]:y<J.sc[1]+6*k?((x+y)%2?INK.hi:'#8a2a30'):(B.c[i]==='#b84448'?INK.hi:B.c[i]==='#4a1420'?INK.lo:INK.col)}
  for(let i=0;i<4;i++){const x=lerp(c.d[0],c.e[0],i/3)+1,y=lerp(c.d[1],c.e[1],i/3);tentacle(B,[x,y-1],[x+2+i,y+3],[x+(i%2?3:-1),y+6+i%2*2],1.1*k,.3*k,false)}};
 const TAB={len:14,col:'#323e68',hi:'#46568a',lo:'#161e34',mark:OPENGATE('#e0c070')};
 const PLU={plume:'#e8e0d0',plumeHi:'#ffffff',plumeLo:'#9a9080',pk:1.45,pn:7};
 const GPAL={trim:'#b8902a',trimHi:'#f0c850',trimLo:'#6a4a14',foot:'#8a6a2a',footHi:'#c8a050'};
 const HVGSH={rim:'#f0c850',face:'#3a3e68',faceHi:'#5a5e90',faceLo:'#1a1e3a'};
 const PAL0=S.pal,HELM0=S.helm;
 let HVF=null;/* 試しに見るとき：HERO.vars({scar:1,...}) */
 const mdc=c=>typeof MDL==='object'&&MDL[c]&&MDL[c][2]?!!MDL[c][2]():false;
 /* 取った差分は、すがたの画面（T281）で一つずつ着る。取っただけでは姿を変えない（2026-12-16 Ibuki「差分を入手すると強制的にその姿になる」）。着たものは REC.lookOn に持つ */
 function hvNow(){if(HVF)return HVF;const on=(typeof REC==='object'&&REC.lookOn)||{},g=(k,c)=>mdc(c)&&!!on[k];return{scar:g('scar','W3'),gate:g('gate','K5'),plume:g('plume','B8'),ink:g('ink','B9'),gold:g('gold','K10')}}
 function drawTabardFront(B,J,t){const k=S.k,L=-J.lean,h=J.hip,R=v=>add(h,rot([v[0],v[1]*(v[1]<0?PRO.tk:1)],L)),tw=t.w||4.5;
  B.poly([R([-tw*k,-12*k]),R([tw*k,-12*k]),R([(tw-.5)*k,t.len*k]),R([0,(t.len+1.5)*k]),R([-(tw-.5)*k,t.len*k])],t.col,t.hi,t.lo);
  if(t.mark)t.mark(B,v=>R([v[0],v[1]-7*k]),k*1.2)}
 /* はじまりの盾：鉄のふちと木の面、中央の鉄の突起だけ。差分（T279）は specs.js の heroShield のとおり、ふち・面の色と、盾の形で切り抜いた描きこみ */
 function drawShield(B,J,front,V){const k=J.k*1.55,c=add(J.hdB,[front?-.5*k:2.6*k,front?1.5*k:-.5*k]);V=V||{};const rim=V.rim||'#b8bcc8',face=V.face||'#76563c',fh=V.faceHi||'#9a7250',fl=V.faceLo||'#36281e';
  const P0=[[c[0]-4*k,c[1]-5*k],[c[0]-1.5*k,c[1]-5.6*k],[c[0]+1.5*k,c[1]-5.6*k],[c[0]+4*k,c[1]-5*k],[c[0]+3.8*k,c[1]+.5*k],[c[0]+2*k,c[1]+4*k],[c[0],c[1]+5.6*k],[c[0]-2*k,c[1]+4*k],[c[0]-3.8*k,c[1]+.5*k]];
  B.poly(P0,rim,'#e8eaf0','#565a6c');B.poly(P0.map(p=>[c[0]+(p[0]-c[0])*.8,c[1]+(p[1]-c[1])*.82]),face,fh,fl);
  const mk=V.marks||[];if(!mk.length&&!V.face)B.disc(c[0],c[1]-.5*k,1.3*k,rim,'#ffffff','#565a6c');/* 中央の突起は、はじまりの盾だけ */
  if(mk.length){const T2=new Buf(B.w,B.h);for(const m of mk)m(T2,c,k,V,B);const M=B.mask(P0);for(const key of M){const x=(key%4096)-1024,y=Math.floor(key/4096)-1024;if(x<0||y<0||x>=B.w||y>=B.h)continue;const i=y*B.w+x;if(T2.c[i]){B.c[i]=T2.c[i];B.t[i]=2}}}}
 function knight(B,ox,oy,Q,T){const hv=hvNow();S.pal=hv.gold?Object.assign({},PAL0,GPAL):PAL0;S.helm=Object.assign({},HELM0,hv.plume?PLU:{},hv.gold?{ridge:'#f0c850'}:{});
  const V=Object.assign({},hv.gold?HVGSH:{},{marks:[hv.gate&&HSH.gate,hv.scar&&HSH.scar,hv.ink&&HSH.ink,hv.plume&&HSH.plume].filter(Boolean)});
  const J=joints(ox,oy,Q);
  drawCape(B,J,T,hv.ink);drawArm(B,J.shB,J.elB,J.hdB,false);drawLeg(B,J.hpB,J.kneeB,J.footB,false);
  drawTorso(B,J);drawLeg(B,J.hpF,J.kneeF,J.footF,true);if(hv.gate)drawTabardFront(B,J,TAB);drawHead(B,J,Q,T);
  drawShield(B,J,Q.shieldFront,V);J.tip=drawBlade(B,J.hdF,Q.sw);drawArm(B,J.shF,J.elF,J.hdF,true);if(hv.gold)GOLDEDGE(B,J);S.pal=PAL0;S.helm=HELM0;return J}

 /* ---- 姿勢（hurt.js・heromv.js）。振りの向きが補間で逆回りしないよう、同じ角度を2πずらして書いてある ---- */
 const HUP={ua:-1.9,fa:-2.3,sw:-1.2,lean:-.1,cr:1,ff:-8,fb:6},HDN={ua:-3.5,fa:-3.75,sw:-3.25,lean:.3,ff:-10,fb:6},HDN2={ua:-3.7,fa:-3.95,sw:-3.45,lean:.35,ff:-10,fb:6,cr:1},HUPS={ua:-2.5,fa:-2.2,sw:-1.7,lean:.15,ff:-10,fb:6},HREST={ua:1.95-TAU,fa:2.85-TAU,sw:-2.6};
 /* 資料集の主人公の構え（heromv.js の HP_ の写し）。x は資料集の立ち位置（左を向いて描くので、正の x が後ろ）。
    ゲームがすでに動かしている分（ジャスト回避の -11・やられの -3・パリィの +2）は、evShift で差し引いて重ねない */
 const HK={guard:{ua:1.25,fa:-.2,sw:-1.3,ua2:2.95,fa2:3.05,cr:2,lean:-.08},parry:{ua:2.9,fa:-2.6,sw:-2.2,lean:.15,x:-2},parryFT:{ua:-2.75,fa:-2.2,sw:-1.75,lean:.22,x:-4},
  parryH:{ua:2.7,fa:-2.4,sw:-2.0,cr:3,lean:.1,ff:-9,fb:8},parryHFT:{ua:-2.8,fa:-2.25,sw:-1.8,cr:2,lean:.15,ff:-9,fb:8},dodge:{x:12,lean:-.35,cr:3,ff:-3,fb:8,ua:1.6,fa:1.9,sw:2.6},
  hurt:{x:6,lean:-.3,hd:-.3,ua:1.2,fa:1.0,sw:2.4,cr:1},magic:{ua:2.2,fa:-1.9,sw:-1.57,cr:.5,hd:.15},kneel:{kn:1,lean:.35,ua:1.5,fa:1.7,sw:1.45,hd:.3},early:{ua:2.75,fa:-2.45,sw:-2.0,lean:-.12,cr:-.5}};
 /* 赤のパリィの立ち位置は、ゲームの押しこまれ（hvX）がすでに動かすので、資料集の x を入れない */
 const BASE=Object.assign({},PDEF,S.pose);
 const K=(t,p,e)=>({t,p,e});
 function keyAt(keys,t){let a=keys[0],b=keys[0];for(let i=0;i<keys.length;i++){if(keys[i].t<=t)a=keys[i];if(keys[i].t>=t){b=keys[i];break}if(i===keys.length-1)b=keys[i]}
  if(a===b||b.t===a.t)return Object.assign({},BASE,a.p);const u=ez[b.e||'io']((t-a.t)/(b.t-a.t)),o=Object.assign({},BASE);
  for(const k of new Set([...Object.keys(a.p),...Object.keys(b.p)])){const A=a.p[k]!==undefined?a.p[k]:BASE[k],Bv=b.p[k]!==undefined?b.p[k]:BASE[k];o[k]=typeof A==='number'&&typeof Bv==='number'?lerp(A,Bv,u):(u<.5?A:Bv)}return o}
 /* こうげき（heromv.js の HATK と heroAtkCard）。資料集は光る時刻 HGL＝20、当たり HHIT＝光って20F後。ゲームでは C と I に合わせる */
 function atkKeys(A){const C=A.C,I=A.I,SW=P.heroSwingF,D=A.d||0;
  /* 高く飛ぶ敵（夜のコウモリの骨組み）には跳んで斬る（絵だけ。剣が届きにくいルールは変えない。T158） */const LF=typeof RIG==='object'&&G.en?RIG.heroLift(G.en):0,Lf=o=>LF?Object.assign({},o,{lift:LF}):o;
  const L=[K(0,{}),K(Math.max(D,C-10),{}),K(C,Lf(HUP),'out'),K(I-SW,Lf(HUP)),K(I,Lf(HDN),'in'),K(I+4,Lf(HDN2))];
  if(A.chase==='ok')return L.concat([K(I+5,Lf(HDN2)),K(I+8,Lf(HUPS),'in'),K(I+12,Lf(HUPS)),K(I+22,HREST,'out')]);/* 追撃：斬り下ろしのあとに斬り上げる */
  if(A.chase==='crit')return L.concat([K(I+12,Lf(HDN2)),K(I+16,HREST,'out')]);/* 重い一撃：振り切って粘る */
  return L.concat([K(I+8,LF?Object.assign({},HDN2,{lift:0}):HDN2,LF?'in':undefined)])}
 /* ---- まもる・かいふく・出現・やられ・撃破（T082、heromv.js の hh_*）----
    資料集は門番の当たり（HIT＝48F）を0にした時刻で書いてある。ゲームでは、その動きが始まった瞬間（pose を出した時刻 G.hpose.at）を0にする。
    出現は戦いが始まったとき、かいふくは「かいふく」の行動のあいだ、撃破は力尽きたときを0にする。 */
 const ow=(a,b)=>Object.assign({},a,b),FALL=ow(HK.kneel,{x:7,lean:.9,hd:.9,ua:1.8,fa:1.6,sw:.6}),HL={ua:1.7,fa:2.0,sw:2.6,cr:1},HD=ow(HL,{hd:-.45,ua2:-2.2,fa2:-2.6});
 const TL={
  enter:[K(0,{x:40,ff:-8,fb:6}),K(10,{x:32,ff:-2,fb:2}),K(20,{x:24,ff:-8,fb:6}),K(30,{x:16,ff:-2,fb:2}),K(40,{x:8,ff:-8,fb:6}),K(52,{x:0,ff:-5,fb:5,ua:1.6,fa:1.9,sw:2.4}),K(64,{ua:1.6,fa:1.9,sw:2.4}),K(70,{},'out'),K(110,{})],
  guardPre:[K(0,{}),K(6,HK.guard,'out')],
  guard:[K(0,HK.guard),K(3,ow(HK.guard,{x:4,lean:-.15})),K(14,ow(HK.guard,{x:3})),K(30,{},'io')],
  parryPre:[K(-3,{}),K(0,HK.parry,'in')],justPre:[K(-4,{}),K(0,HK.dodge,'out')],
  parry:[K(0,HK.parry),K(3,HK.parryFT,'out'),K(22,HK.parryFT),K(38,{},'io')],/* 止まりが解けてからの時刻 */
  parryH:[K(0,HK.parryH),K(3,HK.parryHFT,'out'),K(22,HK.parryHFT),K(38,{},'io')],
  dodge:[K(0,HK.dodge),K(18,HK.dodge),K(40,{},'io')],
  hit:[K(0,{}),K(3,HK.hurt,'out'),K(16,HK.hurt),K(40,{},'io')],
  down:[K(0,{}),K(3,HK.hurt,'out'),K(14,ow(HK.hurt,{x:8})),K(34,ow(HK.kneel,{x:6}),'io'),K(70,ow(HK.kneel,{x:6})),K(96,FALL,'in'),K(152,FALL)],
  /* かいふく：資料集は120F。ゲームの「かいふく」は20Fで敵の番に移るので、時刻を半分にして収める（→ 仮） */
  heal:[K(0,{}),K(5,HL,'out'),K(10,HD),K(22,HD),K(28,ow(HL,{cr:0}),'io'),K(38,{},'io')]};
 const EVLEN={enter:110,guard:30,parry:38,parryH:38,dodge:40,hit:40,early:0,heal:38,down:1e9};
 /* ゲームがすでに主人公を動かしている分（js/25-draw.js の drawHero）。動いているのは pose が生きているあいだだけ */
 const GSH={dodge:11,hit:3,parry:-2};
 function evShift(ev){return ev&&G.hpose&&G.hpose===ev.src?GSH[ev.k]||0:0}
 /* いまの動き（ev）を決める：新しい pose・戦いの始まり・かいふく・力尽きる */
 function evNow(k,t){let ev=R.ev;const hp=G.hpose;
  if(R.en!==G.en){R.en=G.en;ev=G.en&&G.mode!=='title'&&G.en.key!=='hydra'/* 三つ首は、主人公の目の前の竜の亡骸から出てくるので、歩いて入らない（T216） */?{k:'enter',t0:t}:null}
  if(hp&&hp!==R.src){R.src=hp;const pend=G.strikes&&G.strikes.find(s=>!s.done&&s.res);
   ev={k:hp.k,t0:hp.at!=null?hp.at:t,src:hp,pre:hp.k==='ready'?(pend&&pend.res==='just'?'justPre':'parryPre'):hp.k==='guard'&&pend?'guardPre':null}}
  if(k==='down'&&(!ev||ev.k!=='down'))ev={k:'down',t0:t};
  const A=G.act&&G.act.n===3?G.act:null;if(A){if(!ev||ev.act!==A)ev={k:'heal',act:A};ev.t0=t-A.t}
  if(ev&&ev.pre&&hp!==ev.src)ev=null;/* 受ける前の構えは、その pose が終われば終わり（ブレイクで攻撃が消えたときなど） */
  if(ev&&!ev.pre&&!A&&EVLEN[ev.k]!=null&&ev.k!=='early'&&ev.k!=='parry'&&ev.k!=='parryH'&&t-ev.t0>EVLEN[ev.k])ev=null;
  return R.ev=ev}
 function evPose(ev,t){const e=t-ev.t0;
  if(ev.pre==='guardPre')return keyAt(TL.guardPre,e);
  if(ev.pre){const rem=G.hpose?G.hpose.t-1:0;return keyAt(TL[ev.pre],-rem)}
  if(ev.k==='parry'||ev.k==='parryH'){if(ev.se==null){if(G.stop>0||t<=ev.t0)return Object.assign({},BASE,ev.k==='parry'?HK.parry:HK.parryH);ev.se=t}
   const u=t-ev.se;return u>EVLEN[ev.k]?null:keyAt(TL[ev.k],u)}
  if(ev.k==='early'){const L=P.earlyLockF;if(e>L+20)return null;const o=keyAt([K(0,{}),K(3,HK.early,'in'),K(Math.max(4,L-1),HK.early),K(L+2,ow(HK.early,{cr:0})),K(L+20,{},'io')],e);if(e>=3&&e<L)o.x+=(e%6<3)?.4:-.4;return o}
  if(ev.k==='hit'){const o=keyAt(TL.hit,e);if(e>=0&&e<6)o.x+=((t&1)?1.4:-1.4)*(1-e/6);return o}
  if(ev.k==='ready'||ev.k==='guard'&&!TL.guard)return null;
  return TL[ev.k]?keyAt(TL[ev.k],e):null}
 const ANG=['ua','fa','sw','ua2','fa2'];
 function nearTo(from,to){const o=Object.assign({},to);for(const k of ANG)if(typeof o[k]==='number'&&typeof from[k]==='number'){while(o[k]-from[k]>Math.PI)o[k]-=TAU;while(o[k]-from[k]<-Math.PI)o[k]+=TAU}return o}
 function mixP(A,B2,u){const T=nearTo(A,B2),o=Object.assign({},A);for(const k in T)if(typeof T[k]==='number'&&typeof A[k]==='number')o[k]=A[k]+(T[k]-A[k])*u;return o}
 const R0=()=>({key:'',from:null,at:0,prev:null,memo:-1,memoK:'',P:null,J:null,img:{},last:-1,ev:null,src:null,en:undefined,cx:null}),R=R0();
 /* G.anim は戦いごとに0に戻る。時計が戻ったら、前の戦いの姿勢・つなぎ・絵の覚えを捨てる（T107：t-R.at がマイナスになり、姿勢が引き伸ばされていた） */
 function clock(t){if(t<R.last)Object.assign(R,R0());R.last=t}
 function target(k){const A=G.act&&G.act.n===1?G.act:null,t=G.anim;
  if(A){/* 出現の歩きの途中で斬りかかったら、歩いていた位置から 8F で寄せる（ぱっと飛ばない） */if(R.ev&&R.ev.k==='enter'){const q=keyAt(TL.enter,t-R.ev.t0);R.cx={x:q.x,at:t}}R.ev=null;
   const o=keyAt(atkKeys(A),A.t);if(R.cx){const u=(t-R.cx.at)/8;if(u>=1)R.cx=null;else o.x+=R.cx.x*(1-ez.io(Math.max(0,u)))}return['atk',o]}
  {const M=mClock();if(M&&(!M.F||!(G.hpose&&G.hpose.at>M.F.a0))&&M.t<M.hit+M.S+60){R.ev=null;return['mag'+M.lv,keyAt(mKeys(M),M.t)]}}/* まほう（T083） */
  const stop=G.stop>0;
  /* くらやみのまほう（T128）：弾けば、止めと払い上げのあと、取り返した光でまほうの構え。当たれば、やられのあと膝をつく */
  const D=!stop&&dmHr();
  if(D&&D.res==='parry'&&D.a>=2&&D.a<P.dmHrMagicF&&(!k||k==='idle'||k==='parry'||k==='parryH'))return['dmMagic',Object.assign({},BASE,HK.magic)];
  if(D&&!D.res&&D.a<P.dmHrRiseAt&&(!k||k==='idle'||k==='hit'))return D.a<P.dmHrKneelAt?['hurt',keyAt(TL.hit,D.a)]:['down',Object.assign({},BASE,HK.kneel)];
  const ev=evNow(k,t);if(ev){const o=evPose(ev,t);if(o)return['ev:'+ev.k+(ev.pre||'')+':'+ev.t0,o];R.ev=null}
  /* 動きの記録がないとき（立ち合い G.uk の絵など、pose を通さずに姿勢だけ渡されたとき）は、その構えで止める */
  const st=o=>{const q=Object.assign({},BASE,o);q.x=0;return q};
  if(k==='guard')return['guard',st(HK.guard)];
  if(k==='parry')return[stop?'parry':'parryFT',st(stop?HK.parry:HK.parryFT)];
  if(k==='parryH')return[stop?'parryH':'parryHFT',st(stop?HK.parryH:HK.parryHFT)];
  if(k==='dodge')return['dodge',st(HK.dodge)];
  if(k==='early')return['early',st(HK.early)];
  if(k==='hit')return['hurt',st(HK.hurt)];
  if(k==='down')return['down',st(HK.kneel)];
  /* 待機：肘を曲げた構えで、ゆっくり息（hh_idle） */
  const P0=Object.assign({},BASE);P0.cr+=Math.max(0,Math.sin(t*.105))*.8;return['idle',P0]}
 /* 1フレームに1回だけ姿勢を進める。姿勢の種類が変わったら、前の姿勢から 6F でつなぐ */
 function pose(k){const t=G.anim;clock(t);const mk=t+'|'+k;if(R.memoK===mk&&R.P)return R.P;R.memoK=mk;
  const[key,T]=target(k);if(key!==R.key){R.key=key;R.from=R.prev;R.at=t}
  let P0=T;if(R.from&&key!=='atk'&&t-R.at<6)P0=mixP(R.from,T,ez.io(Math.min(1,Math.max(0,(t-R.at)/6))));
  R.prev=P0;const sh=key.startsWith('ev:')?evShift(R.ev):key==='hurt'&&G.hpose&&G.hpose.k==='hit'?GSH.hit:0;if(sh){P0=Object.assign({},P0);P0.x-=sh/S.k}/* ゲームの押し下がりと重ねない（つなぎのあとで引く） */
  R.P=P0;return P0}
 /* 姿勢から絵へ。fl＝光る（'w' パリィの白、'r' やられの白と赤）：資料集どおり、体（縁どりでない画素）を市松に塗る */
 const FLC={w:['#ffffff','#d8f2ff'],r:['#ff9a8a','#ffffff']};
 function render(P0,fl,sil){const t=G.anim,k=JSON.stringify(P0)+'|'+(fl||0)+(sil?1:0)+'|'+t;if(R.img.k===k)return R.img.c;
  const B=new Buf(W,H),J=knight(B,W-OX,OY,P0,t);R.J=J;B.outline();
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d'),im=cx.createImageData(W,H),FC=fl&&FLC[fl];
  const edge=i=>{const x=i%W;return x===0||x===W-1||!B.c[i-1]||!B.c[i+1]||!B.c[i-W]||!B.c[i+W]};
  for(let i=0;i<B.c.length;i++){const c0=B.c[i];if(!c0)continue;const x=i%W,y=(i/W)|0,c=sil?(edge(i)?'#8a8494':'#000000'):FC&&B.t[i]===1?FC[(x+y)&1]:c0,n=parseInt(c.slice(1),16),j=(y*W+(W-1-x))*4;
   im.data[j]=n>>16&255;im.data[j+1]=n>>8&255;im.data[j+2]=n&255;im.data[j+3]=255}
  cx.putImageData(im,0,0);R.img={k,c:cv};return cv}
 /* ジャスト回避の残像：いた場所に、待機の形をうすい緑の市松で残す（hh_just） */
 function ghost(col){const t=G.anim,k=col+'|'+(t&1);if(R.gh&&R.gh.k===k)return R.gh.c;const B=new Buf(W,H);knight(B,W-OX,OY,Object.assign({},BASE),t);
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d'),im=cx.createImageData(W,H),n=parseInt(col.slice(1),16);
  for(let i=0;i<B.c.length;i++){if(!B.c[i])continue;const x=i%W,y=(i/W)|0;if((x+y+t)&1)continue;const j=(y*W+(W-1-x))*4;im.data[j]=n>>16&255;im.data[j+1]=n>>8&255;im.data[j+2]=n&255;im.data[j+3]=255}
  cx.putImageData(im,0,0);R.gh={k,c:cv};return cv}
 /* 画面の座標（左右を返したあと）：絵は足元のまん中を (x, FLOOR) に合わせて置く */
 const scr=(p,x,y)=>({x:Math.round(x-OX+(W-1-p[0])),y:Math.round(y-OY+p[1])});
 /* 剣の手元と剣先（跡を描くため、ある時刻の姿勢で） */
 function bladeAt(P0,x,y){const J=joints(W-OX,OY,P0),tp=add(J.hdF,dir(P0.sw,S.w.len*S.k));return[scr(J.hdF,x,y),scr(tp,x,y)]}
 const HSL=['#dff2ff','#8ab8e0','#5a7ca8'];
 /* 刃の跡：振った道すじを、刃の外側半分に、うすい青で */
 function trail(A,x,y,t0,t1){for(let s=t0;s<=t1;s+=.25){const[h,tp]=bladeAt(keyAt(atkKeys(A),s),x,y),u=(s-t0)/Math.max(1,t1-t0);for(let q=.45;q<=1.02;q+=.05)px(lerp(h.x,tp.x,q),lerp(h.y,tp.y,q),q>.85||u>.7?HSL[0]:HSL[1])}}
 /* くらやみのまほうを弾いたあと：剣がつばから剣先へうすい青に満ち、剣先から上へひとすじのきらめき（合図の星と見分けるため十字にしない） */
 function dmShine(x,y,a){const[h,tp]=bladeAt(Object.assign({},BASE,HK.magic),x,y),u=Math.min(1,(a-8)/Math.max(1,P.dmHrFillF)),end=P.dmHrMagicF-12,fade=a<end?1:1-(a-end)/10;
  if(u>0&&fade>0){const L=Math.hypot(tp.x-h.x,tp.y-h.y);for(let q=0;q<=L*u;q++){if(((q*7+G.anim*3)%10)/10>=fade)continue;px(lerp(h.x,tp.x,q/L),lerp(h.y,tp.y,q/L),q%3?'#9fd8ff':'#d8f2ff')}}
  const d=a-P.dmHrGlintAt;if(d>=0&&d<12){const L=d<6?2+d:8-(d-6);for(let n=1;n<=L;n++)px(tp.x,tp.y-n,n<3?'#9fd8ff':'#5aa8d8')}}
 /* 刃の振りの跡（太い三日月）：keys の t0〜t1 の剣先を、手元から扇で塗る（heromv.js の bladeArc） */
 function arc(keys,t0,t1,x,y,cols){const sh=evShift(R.ev)/S.k;for(let s=t0;s<t1;s+=.25){const q0=keyAt(keys,s);q0.x-=sh;const[h,tp]=bladeAt(q0,x,y),u=(s-t0)/Math.max(.01,t1-t0);
  for(let q=.45;q<=1.02;q+=.03)px(lerp(h.x,tp.x,q),lerp(h.y,tp.y,q),q>.85||u>.7?cols[0]:cols[1])}}
 /* 動きにつく光（heromv.js の fx・post）。火花の輪と粒は、ゲームがもう出しているので重ねない */
 function evFx(x,y){const ev=R.ev,t=G.anim;if(!ev)return;const d=t-ev.t0;
  if((ev.k==='parry'||ev.k==='parryH')&&!ev.pre){const cx=x+16,cy=y-20,c=['#ffffff','#bfe8ff'];
   /* 止まりのあいだ、弾いた点から集中線 */if(ev.se==null&&d>=0&&d<40)for(let i=0;i<16;i++){const a=i/16*TAU+.2,r0=9+(i%3)*2,r1=r0+5+((i*7)%5)-d*.3;for(let r=r0;r<r1;r++)px(Math.round(cx+Math.cos(a)*r),Math.round(cy+Math.sin(a)*r*.75),i%2?c[1]:c[0])}
   if(d>=0&&d<2)arc(TL.parryPre,-3,0.01,x,y,['#ffffff','#7cc8f0']);
   if(ev.se!=null){const e=t-ev.se;if(e>=0&&e<8)arc(TL[ev.k],Math.max(0,e-4),Math.min(e,3)+.01,x,y,e<3?['#ffffff','#7cc8f0']:['#bfe8ff','#3a6a90'])}}
  else if(ev.k==='guard'&&!ev.pre&&d>=0&&d<6&&R.pt){/* 受けた重さ：盾の後ろへ、押された線が3本 */const sh=R.pt.sh;for(let i=0;i<3;i++)for(let j=0;j<4-d/2;j++)px(sh.x-6-j-d,sh.y-4+i*4,'#7c84a0')}
  else if(ev.k==='early'&&d>=3&&d<P.earlyLockF){/* 固まっているあいだ、頭の上に小さな汗 */const yy=Math.round(y-34-((d-3)%12)*.3);px(x-2,yy,'#8ab8e0');px(x-2,yy+1,'#5a7ca8')}
  else if(ev.k==='down'&&d>100){/* 足元に、くらやみがほんの少しにじむ */const r=Math.min(12,(d-100)*.25);for(let q=-r;q<=r;q++)if((q+(t>>2))%3)px(Math.round(x+q),y+1,'#22142e')}
  else if(ev.k==='heal'){const u2=d*2;/* 時刻は資料集の倍の速さ */
   if(u2>=14&&u2<48){/* 小瓶：盾の手で、かぶとの口元へ傾ける */const p0=Math.round(x+3-(u2<20?(20-u2)*.4:0)),p1=Math.round(y-28+(u2<20?(20-u2)*.8:0));for(let yy=0;yy<4;yy++)for(let xx=0;xx<3;xx++)px(p0+xx,p1+yy,yy===0?'#d8d0c0':(xx===1&&yy===1)?'#d8ffe8':'#4ac078');px(p0+1,p1-1,'#8a6a4a')}
   if(u2>=28&&u2<84)for(let i=0;i<12;i++){const u=((u2-28)*1.1+i*7)%34,xx=x-8+((i*5)%18),yy=y-1-u;if(u<30){px(Math.round(xx),Math.round(yy),u<14?'#8dffb0':'#4ac078');if(u<8)px(Math.round(xx),Math.round(yy-1),'#d8ffe8')}}}}
 /* まほう（T083。heromv.js の magicCard）：剣を顔の前に立て（構え）、見切りの光が刃に満ちて剣先が星になり、放つと相手の頭上に門が開く。
    時刻は資料集のまま。当たりまでは行動の時刻 G.act.t、当たってからは spellHit が残す G.mfx からの実時間（止めを含む）で数える。
    行動が終わって敵の番になっても、新しい pose が来るまでは、構えから戻る動きと火の名残りを続ける */
 const MGC=[null,['#7fe3ff','#e8fbff'],['#ffe14a','#fff6b0'],['#ff9a3a','#ffd27a']],MGD=[null,'#2a6a80','#6a5a1a','#7a3a14'],MGIN=[null,'#c8f4ff','#fff6c8','#fffbe0'];
 const MGFIN=[null,{ua:-1.5,fa:-1.7,sw:-1.05,lean:.05,x:-2},{ua:-1.9,fa:-1.7,sw:-1.3,lean:-.1},{ua:1.5,fa:1.7,sw:1.45,kn:.6,lean:.2}];
 const hsh=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
 function mClock(){const A=G.act&&G.act.n===2?G.act:null,F=G.mfx,t=G.anim;
  if(A&&!(F&&F.act===A))return{lv:A.lv,t:A.t,hit:magT(A.lv),S:P['stopMag'+A.lv+'F']};
  if(F&&t>=F.a0){const m=F.hit+(t-F.a0);if(m<F.hit+F.S+100)return{lv:F.lv,t:m,hit:F.hit,S:F.S,F}}
  return null}
 function mKeys(M){const c0=P.magPoseF,cast=magCast(),e=M.hit+M.S;return[K(0,{}),K(6,{}),K(c0,HK.magic,'out'),K(cast-2,HK.magic),K(cast+2,MGFIN[M.lv],'in'),K(e+8,MGFIN[M.lv]),K(e+40,{},'io'),K(e+60,{})]}
 /* 主人公についた光：刃に満ちる光・剣先の星・足元の魔法陣（段が上がるほど大きい）・かみなりの小さな雷 */
 function magFx(x,y){const M=mClock();if(!M||!R.bl)return;const{lv,t,hit}=M,c0=P.magPoseF,full=c0+P.magFillF,cast=magCast(),col=MGC[lv],[h,tp]=R.bl;
  if(t>=c0&&t<cast+6&&(t<cast||((t-cast)&1)===0)){const u=t<cast?Math.min(1,(t-c0)/P.magFillF):1-(t-cast)/6,dx=tp.x-h.x,dy=tp.y-h.y,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,n=Math.ceil(L);
   for(let i=3;i<=n;i++){const q=i/n;if(q>u)break;const xx=h.x+dx*q,yy=h.y+dy*q;px(xx+nx,yy+ny,col[0]);px(xx-nx,yy-ny,col[0]);if((i+t)&1)px(xx+nx*2,yy+ny*2,col[0]);else px(xx-nx*2,yy-ny*2,col[0]);px(xx,yy,q>u-.12?'#ffffff':col[1])}}
  if(t>=full&&t<cast){const r=t-full<2?6:3+((t>>1)&1);for(let i=-r;i<=r;i++){px(tp.x+i,tp.y,Math.abs(i)<2?'#ffffff':col[1]);px(tp.x,tp.y+i,Math.abs(i)<2?'#ffffff':col[1])}}
  if(t>=c0&&t<hit+4){const k=Math.min(1,(t-c0)/6),rx=(10+lv*3)*k,ry=2+lv;for(let a=0;a<64;a++){const th=a/64*TAU;px(x+Math.cos(th)*rx,y+1+Math.sin(th)*ry,col[0])}
   for(let i=0;i<4+lv*2;i++){const th=t*.1+i*TAU/(4+lv*2);px(x+Math.cos(th)*rx,y+1+Math.sin(th)*ry,'#ffffff')}
   if(t>=full&&t<cast+2){const w=Math.round(rx*.45),hh=Math.max(1,ry-1);for(const s of[-1,1]){for(let i=0;i<=w;i++){px(x+s*(1+i),y+1-hh+Math.round(i*.35),MGD[lv]);px(x+s*(1+i),y+1+Math.round(i*.15),MGD[lv])}for(let yy=y+1-hh;yy<=y+1;yy++)px(x+s*(1+w),yy,MGD[lv])}}}
  if(lv===2&&t>=cast&&t<hit&&(t>>1)%2)for(let i=0;i<5;i++)px(tp.x+(hsh(i,t)-.5)*9,tp.y+(hsh(t,i)-.5)*9,col[i%2])}
 /* 一筋の光：門のすき間から床まで。芯は1画素の白、まわりはかすかに広がる */
 function ray(cx,y0,y1,k,col,faint){if(k<=0)return;for(let y=y0;y<=y1;y++){if(faint){if((y+(k*7|0))&1)px(cx,y,col[0]);continue}const hw=(y-y0+2)*.14;
  for(let xx=Math.round(cx-hw);xx<=cx+hw;xx++){const e=1-Math.abs(xx-cx)/(hw+.01);if(xx===Math.round(cx)){px(xx,y,y%4?'#ffffff':col[1]);px(xx+1,y,col[1])}else if(((xx+y)&1)&&hsh(xx,y)<k*e*.9)px(xx,y,col[0])}}}
 const FLM=['#fffbe0','#ffe680','#ffb040','#ff7a1a','#d8401a','#7a1a10','#2a0a08'];
 function flame(cx,by,H,Wd,t,sd){for(let y=0;y<H;y++){const q=y/H,w=Wd*(1-q*.85)*(.75+.25*Math.sin(y*.45+t*.7+sd));for(let xx=Math.round(cx-w);xx<=cx+w;xx++){const e=Math.abs(xx-cx)/(w+.01),v=q*1.1+e*.6+hsh(xx+sd*7,y+(t*2>>0))*.35-.15;if(v>1.05)continue;px(xx,by-y,FLM[Math.max(0,Math.min(6,Math.floor(v*6.2)))])}}}
 /* 相手の側の絵：頭上の門、ひかりの一筋、かみなりの三本の雷、ほのおの火の塊・火柱・炎の波・火の粉・煙。相手の輪郭の縁どりは、敵ごとのまほうのやられが描く */
 function spellFx(){const M=mClock();if(!M)return;const{lv,t,hit,S}=M,F=M.F,FL=FLOOR,GY=PORTV?P.magGateYPort:P.magGateY,/* スマホ縦は上のHPの枠が画面の外なので、門をもっと上に出す（T211） */c0=P.magPoseF,cast=magCast(),col=MGC[lv],dk=MGD[lv],W=[0,4,9,18][lv];
  const TH=!!G.en&&G.en.kind==='shade'/* 影：雷・火の塊は中身のない影をすり抜けて床に届く（sh_mhurtx。T188） */,HY=!!G.en&&G.en.kind==='hydra'&&G.en._hyHitS/* 三つ首：光はまん中の首の頭に落ちる（h_mhurt。T189） */,ex=HY?HY.x:Math.round(EXc())-6,ey=HY?HY.y:FL-20,RAY=lv===1?cast+2:cast+5,SND=cast+12,dR=t-hit,SL=lv===3?P.fireSlowF:0,d=dR<0?dR:dR<S?Math.min(dR,2):dR-S<SL*2?2+(dR-S)*.5:dR-S-SL+2;
  /* 倒したときも、まほうは最後まで描く（前は当たりの一瞬で消していた。2026-12-16 Ibuki「魔法で倒した時　トドメ演出で魔法が全て消えている」） */
  const op=t<cast?0:lv===1?Math.min(.25,(t-cast)/2):lv===2?(t<SND?Math.min(.25,(t-cast)/8):Math.min(.6,.25+(t-SND)/8)):(t<SND?Math.min(.25,(t-cast)/8):Math.min(1,.25+(t-SND)/10)),close=hit+S+(lv===3?26:6),oc=t<close?op:op*Math.max(0,1-(t-close)/6);
  if(oc>0){const g=Math.max(1,Math.round((W+2)*oc));for(let xx=-g;xx<=g;xx++){px(ex+xx,GY,MGIN[lv]);if(oc>.4)px(ex+xx,GY+1,MGIN[lv])}for(const s of[-1,1])for(let i=0;i<=W+2-g+3;i++)px(ex+s*(g+i),GY+Math.round(i*oc*.5),dk)}
  if(lv===1){if(t>=RAY-2&&t<hit+S+10){const yE=HY?ey-1:FL,k=t<hit?1:1-Math.max(0,d-4)/6,y1=t<RAY?GY+1+(yE-GY-1)*(t-RAY+2)/2:yE;ray(ex,GY+1,y1,Math.max(0,k),col)}
   if(d>=0&&d<14){const r=2+d*1.6;if(!HY)for(let a=0;a<40;a++){const th=a/40*TAU;if(a%2)px(ex+Math.cos(th)*r,FL+1+Math.sin(th)*r*.22,d<5?col[1]:col[0])}
    if(d<3)for(let i=-7;i<=7;i++)px(ex+i,ey,Math.abs(i)<3?'#ffffff':col[1]);
    if(d<10)for(let i=0;i<6;i++){const th=i*1.047+.3,r2=3+d*1.3,xx=ex+Math.cos(th)*r2,yy=ey+Math.sin(th)*r2*.8;px(xx,yy-1,col[1]);px(xx-1,yy,col[0]);px(xx+1,yy,col[0]);px(xx,yy+1,col[1]);if(d<4)px(xx,yy,'#ffffff')}}}
  if(lv>=2&&t>=RAY-2&&t<RAY+3)ray(ex,GY+1,ey,1,['#4a7a90'],true);/* 先の光：かすかな糸一本 */
  const snd=lv===2?hit+S+5:lv===3?SND:-99;if(snd>0&&t>=snd&&t<snd+10){const dd=t-snd;for(let q=0;q<2;q++){const r=4+dd*3+q*5;for(let a=0;a<36;a++){const th=a/36*TAU;if(a%2)px(ex+Math.cos(th)*r,(lv===2?ey:GY+5)+Math.sin(th)*r*.45,q?'#5a5460':dk)}}}
  if(lv===2){if(d>=0&&d<10)for(let b=0;b<3;b++){if(d<b*2&&dR>=S)continue;let xx=ex+(b-1)*6,yy=GY+1;const x1=ex+(b-1)*3,sd=b*97+(t>>1)%3*13;
     for(let i=1;i<=9;i++){const nx=lerp(ex+(b-1)*6,x1,i/9)+(i<9?(hsh(i,sd)-.5)*14:0),ny=GY+1+((TH?FL:ey+4)-GY-1)*i/9;pxLine(xx,yy,nx,ny,b===1?'#ffffff':col[0]);pxLine(xx+1,yy,nx+1,ny,b===1?col[1]:'#a88a20');xx=nx;yy=ny}}
   if(d>=0&&d<30)for(let i=0;i<10;i++)if(hsh(i,7)<.7)px(ex-12+i*2.6,FL+1,d<8?col[0]:'#2a2418')}
  if(lv===3){if(t>=SND&&t<hit+30){const a=Math.min(1,(t-SND)/10)*(t<hit+16?1:1-(t-hit-16)/14);/* 後光：門から斜めに差す光の筋 */
    for(let r=0;r<7;r++){const ang=-.9+r*.3,len=40+r%3*14;for(let s=2;s<len;s++){const xx=ex+Math.sin(ang)*s*1.1,yy=GY+Math.cos(ang)*s*.9;if(yy>FL-4)break;if(((s+r+(t>>1))%(s<20?1:2))===0&&hsh(r,s)<a*(s<20?.9:.55))px(xx,yy,s<10?'#fff0b0':s<24?'#c89050':'#7a4a24')}}}
   const fall0=SND+8;if(t>=fall0&&t<hit){const k=(t-fall0)/(hit-fall0),yy=lerp(GY+7,TH?FL-6:ey-4,k*k),r=6+k*8;/* 火の塊：重く、ゆっくり、最後に速く */
    for(let i=1;i<24;i++){const ty=yy-i*2-r*.6,tw=Math.max(0,r*.9*(1-i/24)),wob=Math.sin(i*.8+t*.5)*1.5;for(let xx=-tw;xx<=tw;xx++){const v=i/24+Math.abs(xx)/(tw+1)*.5+hsh(i,xx+t)*.2;if(v<1){const c=FLM[Math.min(6,1+Math.floor(v*5.5))];px(ex+xx+wob,ty,c);px(ex+xx+wob,ty+1,c)}}}
    disc(ex,yy,r+2,'#2a0a08');disc(ex,yy,r+1,'#d8401a');disc(ex,yy,r,'#ff9a3a');disc(ex,yy,r*.7,'#ffd27a');disc(ex,yy,r*.35,'#fffbe0');
    for(let i=0;i<12;i++){const th=i/12*TAU+t*.15,rr=r+3+((i+t)&1)*2;px(ex+Math.cos(th)*rr,yy+Math.sin(th)*rr,i%2?'#ffd27a':'#ff7a1a')}}
   if(d>=0&&d<26&&!TH&&!HY){const H=d<4?30+d*12:Math.max(0,78-(d-4)*3.4),Wd=d<4?10+d*3:Math.max(4,22-(d-4)*.7);flame(ex-9,FL,Math.round(H*.55),Wd*.45,t,3);flame(ex+9,FL,Math.round(H*.6),Wd*.45,t,5);flame(ex,FL,Math.round(H),Wd,t,1)}
   if(d>=0&&d<30)for(const s of[-1,1])for(let i=4;i<Math.min(60,d*5);i++){const ph=i-d*4.2,hg=Math.max(0,(14-Math.abs(ph)*.5))*(1-d/30);if(hg>1)flame(ex+s*i,FL,Math.round(hg),1.2,t,i)}/* 炎の波 */
   if(d>=2&&d<60)for(let q=0;q<22;q++){const life=(d*1.4+q*7)%40,xx=ex+(hsh(q,1)-.5)*70+Math.sin(life*.2+q)*3,yy=FL-life*1.6;if(life<34&&hsh(q,d>>2)<1-d/70)px(xx,yy,life<10?'#ffe680':life<22?'#ff7a1a':'#7a2a14')}/* 火の粉 */
   if(d>=16&&d<70)for(let q=0;q<16;q++){const u=(d-16)/54,xx=ex+(hsh(q,2)-.5)*30+Math.sin(d*.08+q)*4,yy=FL-6-u*50-hsh(q,3)*20;if(hsh(q,d>>2)<1-u)px(xx,yy,q%3?'#2a2422':'#3e3634')}/* 煙 */
   if(t>=SND+6&&t<hit+S+50){const dd=t-SND-6,xx=ex+20+Math.sin(dd*.18)*4,yy=GY+2+dd*1.2;if(yy<FL-2){px(xx,yy,'#c8ccd8');px(xx+1,yy-1,'#c8ccd8');px(xx-1,yy+1,'#9aa0b0')}}/* 裏：羽根が一枚 */
   if(t>=close&&t<close+30)for(let i=0;i<3;i++){const dd=t-close-i*4;if(dd<0)continue;const xx=ex+(i-1)*7+Math.sin(dd*.2+i)*2,yy=GY+1+dd*1.1;if(yy<FL-4)px(xx,yy,'#000000')}/* 裏：黒い粒がすべりこむ */}}
 /* ほのお：門が開ききると、部屋が上から暖かく沈む（敵と主人公より奥に描く） */
 function spellBack(){const M=mClock();if(!M||M.lv!==3)return;const{t,hit}=M,SND=magCast()+12;if(t<SND||t>=hit+30||(M.F&&M.F.ko&&t>=hit+4))return;
  const a=Math.min(1,(t-SND)/10)*(t<hit+16?1:1-(t-hit-16)/14);l.fillStyle='#3a1e10';for(let y=0;y<FLOOR;y+=2){l.globalAlpha=Math.max(0,a*.5*(1-y/FLOOR));l.fillRect(0,y,LW,2)}l.globalAlpha=1}
 function draw(x,y,k){const D=dmHr(),P0=pose(k),sil=!!D&&!D.res&&D.a<32&&(G.state==='enemy'||G.state==='cmd')&&!G.act,ev=R.ev,de=ev?G.anim-ev.t0:-1;
  const fl=ev&&!ev.pre&&de>=0&&de<2?(ev.k==='parry'||ev.k==='parryH'?'w':ev.k==='hit'||ev.k==='down'?'r':0):D&&!D.res&&D.a>=0&&D.a<2?'r':0;
  if(ev&&ev.k==='dodge'&&!ev.pre&&de>=0&&de<14){if(ev.ax==null)ev.ax=x+evShift(ev);l.drawImage(ghost(de<6?'#9dffc4':'#5a9a7a'),Math.round(ev.ax-OX),Math.round(y-OY))}
  const img=render(P0,fl,sil);l.drawImage(img,Math.round(x-OX),Math.round(y-OY));R.bl=R.J&&R.J.tip?[scr(R.J.hdF,x,y),scr(R.J.tip,x,y)]:null;{const J=R.J;if(J){const ks=J.k*1.55,f=!!P0.shieldFront;R.pt={sh:scr(add(J.hdB,[f?-.5*ks:2.6*ks,f?1.5*ks:-.5*ks]),x,y),ch:scr(lerp2(J.neck,J.hip,.4),x,y),wa:scr(J.hip,x,y),ks}}else R.pt=null}/* 盾のまん中・胸・腰の画面の位置。毒キノコの胞子が根を張る所（T148） *//* いまの剣（つばと剣先の画面の位置）。牙の盗賊の撃破で、戻る光の粒の行き先（T146） */
  if(D&&D.res==='parry'&&R.key==='dmMagic')dmShine(x,y,D.a);
  evFx(x,y);magFx(x,y);
  const A=G.act&&G.act.n===1?G.act:null;if(!A||!R.J)return;const tp=scr(R.J.tip,x,y),t=A.t,I=A.I,SW=P.heroSwingF;
  /* 剣先の光（押す合図）：振りかぶって止まった瞬間に、うすい青の小さな十字 */
  const d=t-A.C;if(d>=0&&d<6&&!A.chase){const r=3-(d>>1);for(let i=-r;i<=r;i++){px(tp.x+i,tp.y,HSL[0]);px(tp.x,tp.y+i,HSL[0])}}
  if(A.chase&&A.chase!=='miss'&&t<I&&(G.anim>>1)%2)pxStar(tp.x,tp.y,A.chase==='crit'?4:3,A.chase==='crit'?HSL[0]:HSL[1]);
  if(t>=I-SW&&t<I+3)trail(A,x,y,Math.max(I-SW,t-3),Math.min(t,I+1));
  if(A.chase==='ok'&&t>=I+5&&t<I+12)trail(A,x,y,Math.max(I+5,t-3),Math.min(t,I+9))}
 /* うそつきの影が主人公をまねる（shade.js の shadeMimic＝主人公の形、大きさ k、長い剣21）ときに、主人公の形だけを描いて返す。sword=false で剣なし */
 const W_MIM={len:21,w:1.1,col:'#d8dce8',hi:'#ffffff',lo:'#7a8098',guard:'#2a1a22',guardHi:'#6a4a50',grip:'#2a1a22',gw:2};
 function fig(w,h,ox,oy,Q,T,k,sword){const k0=S.k,w0=S.w;S.k=k;S.w=W_MIM;const B=new Buf(w,h),q=Object.assign({},PDEF,Q);let J;
  try{J=joints(ox,oy,q);drawCape(B,J,T);drawArm(B,J.shB,J.elB,J.hdB,false);drawLeg(B,J.hpB,J.kneeB,J.footB,false);drawTorso(B,J);drawLeg(B,J.hpF,J.kneeF,J.footF,true);drawHead(B,J,q,T);drawShield(B,J,q.shieldFront);
   if(sword&&q.sw!=null)J.tip=drawBlade(B,J.hdF,q.sw);drawArm(B,J.shF,J.elF,J.hdF,true)}finally{S.k=k0;S.w=w0}return{B,J}}
 /* すがたの画面の見本（T287）：差分 hv を着た、待機の立ち姿を小さなキャンバスに描く（ゲームの絵と同じ knight。左右は戦いと同じ向き） */
 function look(hv){const h0=HVF;HVF=Object.assign({scar:0,gate:0,plume:0,ink:0,gold:0},hv);try{const B=new Buf(W,H);knight(B,W-OX,OY,Object.assign({},BASE),0);B.outline();
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d'),im=cx.createImageData(W,H);
  for(let i=0;i<B.c.length;i++){const c0=B.c[i];if(!c0)continue;const x=i%W,y=(i/W)|0,n=parseInt(c0.slice(1),16),j=(y*W+(W-1-x))*4;im.data[j]=n>>16&255;im.data[j+1]=n>>8&255;im.data[j+2]=n&255;im.data[j+3]=255}
  cx.putImageData(im,0,0);return cv}finally{HVF=h0}}
 return{look,vars:o=>{HVF=o||null}/* 差分を試しに見る（T279） */,on:()=>true/* T198：主人公も ?new なしで新しい絵（もとからいた敵・新しい10体と同じ）。古い絵の道（knight のスプライト・drawSpell）は通らない */,spellFx,spellBack,draw,fig,pose,blade:()=>R.bl||null,parts:()=>R.pt||null,magicBlade:(x,y)=>bladeAt(Object.assign({},BASE,HK.magic),x,y)}})();/* pose はテスト（tests/newdraw.mjs）が姿勢を見るため */
