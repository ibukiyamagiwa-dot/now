/* ===== 骨組み：くらやみの竜（design/v2/dragon.js を DRG にまるごと移した。T041）。
   共有の部分（Buf・knight・st・mixP など）と入口（render・on・tip など）は js/24r-rig.js。ここの名前は、ほかの骨組みのファイルと一つの入れ物（RIG の中）を分けあう（RIG.def で登録し、読みこみ終わりに一つにまとめる。T129）。
   ほかの骨組みのファイルの名前も使えるが、使うときはそのファイルの名前を grep で引く。 ===== */
RIG.def('dragon',function(){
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
   BM=[null,{nx:-4,ny:-3,jaw:.6,x:-6},{nx:-4,ny:-4,jaw:.9,x:-6}],BR=[0,16,18],/* 怒りの尾から噛みつきの、尾を打つあいだの低い首（資料集の d_tailbite の H） */TBH={nx:-2,ny:5,hy:4,jaw:.6},
   BA=[{nx:12,ny:5,hy:3,jaw:.1,x:-10},{nx:12,ny:6,hy:3,jaw:.1,x:-12},{nx:13,ny:6,hy:3,jaw:.1,x:-12}];
  /* 立ち絵（d_idle）、怒り（d_rage）、弾かれたあとの赤い噛みつき（blown） */
  const IDLE=[K(0,DI),K(80,{cr:1,wing:.12,hy:-2,ny:1}),K(160,DI)],
   RAGE=[K(0,DI),K(22,{cr:4,ny:4,hy:4,wing:-.4}),K(44,{lift:9,hy:-10,ny:-8,jaw:1,wing:1.1,quiver:.7},'out'),K(110,{lift:9,hy:-10,ny:-8,jaw:1,wing:1.1,quiver:.5}),K(140,{wing:.3}),K(170,DI)],
   BLOWN=[K(0,DI),K(16,{nx:-7,ny:-7,hy:-5,jaw:.6}),K(34,{nx:12,ny:5,hy:3,jaw:.1,x:-10},'in'),K(40,{nx:12,ny:5,hy:3,jaw:.1,x:-10}),K(60,DI)];
  /* 出現・ひまなとき・撃破（T043。moves.js の d_enter・d_bored・d_down。キーと時刻は資料集のまま） */
  const ENTER=[K(0,Object.assign({},DI,{melt:1,wing:-1.4,cr:6})),K(20,Object.assign({},DI,{melt:1,wing:-1.4,cr:6})),K(108,Object.assign({},DI,{melt:0,wing:-1.4,cr:4}),'io'),K(140,Object.assign({},DI,{wing:-1.4,cr:2})),K(156,Object.assign({},DI,{wing:.4,hy:-4,jaw:.6}),'out'),K(190,DI)],
   BORED=[K(0,DI),K(60,Object.assign({},DI,{slip:1,ny:2,hy:2,cr:1.5,jaw:.3}),'io'),K(96,Object.assign({},DI,{slip:1,ny:2,hy:2,cr:1.5,jaw:.3})),K(104,Object.assign({},DI,{slip:0,ny:-2,hy:-2}),'out'),K(130,Object.assign({},DI,{feel:.55,nx:-2,ny:-3,jaw:.25}),'io'),K(170,Object.assign({},DI,{feel:.4,nx:-1,ny:-2,jaw:.15})),K(220,DI,'io')],
   /* たおれる：のけぞって声のない叫び→前足が折れ→一度だけ起き上がろうとして崩れ落ちる→尾の先が一度だけ動く。はじめのキーは倒れる前の姿勢から */
   DOWN=fr=>[K(0,fr),K(6,{x:2,lift:7,hy:-9,ny:-7,jaw:1,wing:1,quiver:1},'out'),K(34,{x:1,lift:5,hy:-7,ny:-5,jaw:.8,wing:.8,quiver:.4}),K(58,{x:0,dead:.4,jaw:.5,wing:.2,fl:.3},'in'),K(70,{x:0,dead:.3,ny:-4,jaw:.4,quiver:.3}),K(92,{dead:1,wing:-1,jaw:.2},'in'),K(150,{dead:1}),K(156,{dead:1,twitch:1},'out'),K(166,{dead:1,twitch:0}),K(210,{dead:1})];
  const EN_L=190,BORED_L=220;
  /* 床のくらやみのたまり（moves.js の dpool）と、足が床をたたいた土ぼこり（ddust）。cy はキャンバスの床 */
  const dpool=(B,cx,w,t,cy)=>{for(let x=-w;x<=w;x++){const h=Math.max(0,(1-(x*x)/(w*w))*2.4+Math.sin(x*.7+t*.2)*.6);for(let y=0;y<h;y++)B.set(cx+x,cy-y,y<h-1?INK.col:INK.hi,1)}};
  const ddust=(B,p,d,w,cy)=>{if(d<0||d>9)return;for(let i=0;i<6;i++){const s=i<3?-1:1,x=p[0]+s*(2+d*(.6+i%3*.3))*(w||1),y=cy-1-(i%3)*d*.25;B.set(x,y,d<5?'#8a8094':'#4e4858',4)}};
  /* 一つの番の撃から、資料集のキーを組み立てる。キーの時刻は撃の時刻（構え・合図・拍・当たり）から出す */
  function keysOf(ss){const ks=[K(ss[0].start,DI)];let nb=0,last=null;
   for(const s of ss){const c=s.cue,I=s.impact,b=beats(s),pI=last?last.impact:null;
    if(s.mv==='slam'){/* d_slam：頭を上げて止まり、拍ごとに前足で踏み鳴らし、立ち上がって落ちる */ks.push(K(c,{ny:-4,hy:-4,wing:.3}));b.forEach((t,i)=>{const f=i%2?'fr':'fl',w=.3+.05*i;ks.push(K(i?t-5:t-4,{[f]:1,cr:-1,ny:i===2?-6:-5,wing:w}),K(t,{[f]:0,cr:2,ny:-1,wing:w},'in'))});ks.push(K(I-4,{lift:16,cr:-2,ny:-8,hy:-6,wing:1,jaw:.5},'out'),K(I,{lift:0,cr:6,x:-20,ny:4,hy:3,wing:.3},'in'))}
    else if(s.mv==='stab'){const n=Math.min(2,nb++),w=BW[n],tb=!!pI&&last.mv==='tail';/* 怒りの尾から噛みつき（d_tailbite）は、薙いだ勢いのまま首を縮めて止まる。二度目以降は、前の当たりの10F後にいったん首を引き、構えを開ききる（資料集の d_stab のキー） */
     if(tb)ks.push(K(c-2,{sweep:0,x:-4,nx:-6,ny:-6,hy:-4,jaw:.6},'out'),K(I-4,{x:-4,nx:-7,ny:-7,hy:-5,jaw:.7}));
     else if(pI!=null)ks.push(K(pI+10,BM[n],'out'),K(pI+BR[n],w[0],'out'),K(I-4,w[1]));
     else ks.push(K(c,w[0],'io'),K(I-4,w[1]));
     {const a=tb?Object.assign({},BA[n],{x:-12}):BA[n];ks.push(K(I,a,'in'),K(I+(tb?6:4),a))}}
    else if(s.mv==='tail'){/* d_tail：尾を高く上げて止まり、拍ごとに床を打ち、低く薙ぎ払う。あとに噛みつきが続くとき（d_tailbite）は、首を床すれすれまで低く下げ、口を開けたまま */const tb=!!ss[ss.indexOf(s)+1]&&ss[ss.indexOf(s)+1].mv==='stab',H=tb?TBH:{},A=o=>Object.assign({},H,o);
     ks.push(tb?K(c-2,A({tailUp:1,cr:1}),'out'):K(c,{tailUp:1,cr:1}));b.forEach((t,i)=>{ks.push(i===0?K(t-4,A({tailUp:1})):K(t-5,A({tailUp:1+.1*(i-1),slap:0})),K(t,A({tailUp:.3,slap:1,cr:2}),'in'))});
     ks.push(K(I-4,A(tb?{tailUp:1.2,slap:0,x:6,cr:1}:{tailUp:1.2,slap:0,x:6,cr:1,ny:-3})),K(I,A(tb?{tailUp:0,sweep:1,x:-8,cr:3}:{tailUp:0,sweep:1,x:-8,cr:3,ny:2}),'in'),K(I+4,A({sweep:1,x:-8,cr:3})))}
    else if(s.mv==='breath'){/* d_breath：拍ごとに首をしゃくって飲みこみ、のど袋がふくらむ */const s1=[.12,.42,.72],s2=[.4,.7,1];ks.push(K(c,{ny:-4,hy:-6,sac:.1}));b.forEach((t,i)=>ks.push(K(t-3,{ny:-7,hy:-8,sac:s1[i]}),K(t,{ny:-2,hy:-3,sac:s2[i]},'in')));ks.push(K(I-4,{ny:-9,hy:-10,sac:1,lift:6,wing:.8}),K(I,{ny:2,hy:2,jaw:1,sac:.1,x:-4,wing:.6},'in'),K(I+4,{ny:2,hy:2,jaw:1,x:-4,wing:.6}))}
    else if(s.mv==='feel'){/* d_feel：頭を下げ、あごの下の触手をゆっくり逆立てて止まり、のびて刺す */ks.push(K(s.start+10,{ny:-1,hy:-1,feel:-.05}),K(c-2,{ny:-3,hy:-3,jaw:.15,feel:-.5}),K(I-2,{ny:-3,hy:-3,jaw:.15,feel:-.55}),K(I,{ny:1,feel:1,x:-6},'in'),K(I+4,{ny:1,feel:1,x:-6}))}
    else if(s.mv==='dive'){/* d_dive：頭からくずれて床のくらやみになる（水たまりと突き上げる首は、ゲームの drawBossFX のまま） */ks.push(K(s.start+8,{cr:4,ny:4}),K(s.start+30,{melt:1,cr:6},'in'),K(I+4,{melt:1}))}
    else ks.push(K(c,{ny:-4,hy:-4}),K(I,{nx:10,ny:4,x:-8},'in'),K(I+4,{nx:10,ny:4,x:-8}));
    last=s}
   /* 最後の撃のあと：技ごとの戻り（資料集のキーの終わり） */const I=last.impact,m=last.mv;
   if(m==='slam')ks.push(K(I+40,{cr:6,x:-20,ny:4,hy:3}),K(I+88,DI));else if(m==='tail')ks.push(K(I+22,{sweep:1,x:-8,cr:3}),K(I+54,{sweep:0,x:0,cr:0}),K(I+100,DI));
   else if(m==='breath')ks.push(K(I+30,{ny:2,hy:2,jaw:1,x:-4}),K(I+100,DI));else if(m==='feel')ks.push(K(I+14,{ny:1,feel:0,x:-6}),K(I+42,{ny:1,x:-6}),K(I+92,DI));
   else if(m==='dive')ks.push(K(I+56,{melt:1}),K(I+86,{melt:0},'out'),K(I+102,DI));else if(m==='stab'&&ss.length>1&&ss[ss.length-2].mv==='tail')ks.push(K(I+40,DI),K(I+60,DI));else ks.push(K(I+24,DI));
   return ks.sort((a,b)=>a.t-b.t)}
  /* いまの姿勢。拍の数え（扇の目・胴の筋の目・ひびの赤）も撃の時刻から決める（moves.js の pp） */
  function pose(e,R){const ss=G.state==='enemy'&&G.strikes&&G.strikes.length?G.strikes:null;let ps;R.drKoK=-1;R.drEnT=-1;
   /* 撃破（d_down）：撃破からのフレーム（勝ちの画面へ移っても数え続ける）。三つの目がばらばらに閉じる。亡骸は残す（keep） */
   if(G.ko){const k=gtKoT(R);if(R.drKoFor!==G.ko){R.drKoFor=G.ko;R.drKoFrom=Object.assign({},R.drP||DI)}ps=poseAt(DOWN(R.drKoFrom),k);ps.eyes=k<112?3:k<126?2:k<142?1:0;R.drKoK=k}
   /* 出現（d_enter）：くらやみから形になる。三つの目がばらばらの順に一つずつ開き、最後に背の扇がひらく */
   else if(G.state==='enter'&&G.enter&&G.enter.rig){const c=G.enter.t;ps=poseAt(ENTER,c);ps.eyes=c<110?0:c<120?1:c<132?2:3;R.drEnT=c}
   /* ひまなとき（d_bored）：横の帯ごとに形がずれ、合わせ直して、あごの触手で空気をなめる。目がばらばらにまばたく。光らない */
   else if(G.bored&&G.state==='cmd'&&e===G.en){const d=G.anim-G.bored.at;ps=poseAt(BORED,d);if(d>150&&d<155)ps.eyes=1;else if(d>110&&d<115)ps.eyes=2}
   else if(G.state==='roar'){ps=poseAt(RAGE,G.t);ps.rage=G.t>=60?1:0}
   else if(G.state==='blown')ps=poseAt(BLOWN,G.t);
   else if(ss){if(R.drSS!==ss){R.drSS=ss;R.drKs=keysOf(ss)}ps=poseAt(R.drKs,G.et)}
   else ps=poseAt(IDLE,G.anim%160);
   if(ps.rage==null)ps.rage=e.rage?1:0;ps.tint=e.tint||'n';
   if(ss){const t=G.et;ss.forEach((s,i)=>{if(!s.beat)return;const n=beats(s).filter(b=>t>=b).length,on=t>=s.cue,nx=ss[i+1];
     if(s.mv==='slam')ps.wcount=on&&t<s.impact+18?n:-1;else if(s.mv==='tail')ps.tcount=on&&t<s.impact+(nx?6:18)?n:-1;else if(s.mv==='breath')ps.ccount=on&&t<s.impact+6?n:-1});
    /* 怒りの尾から噛みつき：尾の合図から噛みつきの構えまで、赤いひびを暗く沈める（T115 の dragonCrackSunk） */if(dragonCrackSunk())ps.ccount=0}
   return react(e,R,ps,false)}
  /* キャンバスに描く。hx＝主人公の位置（キャンバスの座標）。足元のまん中は、キャンバスのまん中から【竜の立つ位置】だけうしろ */
  function draw(B,e,R,hx){HXX=hx;const ps=pose(e,R);R.drP=ps;const ox=(W>>1)+P.posDr,c=R.drEnT,k=R.drKoK;
   /* 出現：足元のくらやみが泡立って広がり、形になるにつれて縮む。撃破：亡骸の下から、くらやみがしみ出す（moves.js の d_enter・d_down の pre） */
   if(c>=0&&c<116)dpool(B,ox+8,Math.round(Math.min(36,6+c*.9)-Math.max(0,c-70)*.6),c,H);if(k>=160)dpool(B,ox+8,Math.round(Math.min(38,(k-160)*.8)),k,H);
   const J=drawDragon(B,ox,H,{k:1,pose:{}},ps,G.anim);B.outline();if(k>=0){ddust(B,[ox-6,H],k-92,3,H);ddust(B,[ox+20,H],k-94,2,H)}
   /* たおれるときは、ふちの光と気配が点々と少しずつ減って消える（d_down の auraK） */auraSmoke(B,AURA,G.anim,k>=0?(k<60?1:Math.max(0,1-(k-60)/120)):1);return J}
  const AURA={smoke:1,r:2,c1:'#1e1228',c2:'#160c1e',rim:'#6a3a90'};
  /* 合図の場所（moves.js の cues の at）：のしかかりは頭、尾は尾の先、あごの触手はまん中の触手の先、ほか（噛みつき・赤い炎）は口 */
  function tipOf(J){const s=G.state==='enemy'&&G.strikes&&G.strikes.find(s=>!s.done);if(!s)return J.mouth;return s.mv==='slam'?J.head:s.mv==='tail'?J.tail:s.mv==='feel'&&J.feelers?J.feelers[1]:J.mouth}
  /* ---- 門の向こうの指（design/v2/dragon.js の gateFinger。三つ首の竜と同じ手の指。暗い門のぬしの l2_gate、T034）：灰紫の皮、三つの節と節ごとの横じわ、肉色の腹、白い平たい爪。
     上の指は爪がはがれ、下の指には古い金の指輪。指先の目（lit＝予告の白い光、eye＝赤い目）。mouth＝当たりで指先の腹が縦に裂けた口。crack＝節が鳴る白い破片。
     資料集のままだと、ゲームの間合い（資料集の約1.7倍）でのびきった節の円がとぎれるので、節を描く円の数だけ長さに合わせて増やす ---- */
  const HFG=[{L:[14,12,10],th:.82,nail:.85,tw:.06,tws:.9},{L:[17,16,13],th:1.06,nail:1,tw:.03,tws:.035},{L:[11,9,5],th:1.32,nail:1.3,tw:.02,tws:.02}];/* tw・tws は三つ首の指のゆれ（T044） */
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

  /* ---- 三つ首の竜（T044）：design/v2/dragon.js の drawHydra をそのまま移した（HXX_・FL_ は DRG の HXX・FL、glow は glowW）。竜の亡骸を dead で描き、胸の裂け目と三本の指を重ねる。?new のときだけ ---- */
  function drawHydra(B,ox,oy,S,P0,T){const hq=Object.assign({},DPDEF,{f0:0,f1:0,f2:0,j0:0,j1:0,j2:0,lit:[0,0,0],curl:0,fist:0,snap0:0,snap1:0,snap2:0,rift:1,emerge:1,grip:0,heads:1,press:0,cut:[0,0,0],stump:0,swap:0,spread:0,grab:0,tx0:0,ty0:0,tx1:0,ty1:0,tx2:0,ty2:0},S.pose||{});for(const[a,v]of Object.entries(P0||{}))if(v!==undefined&&!(typeof v==='number'&&!isFinite(v)))hq[a]=v;
   const k=S.k||1,tint=hq.tint||S.tint;
   const J=drawDragon(B,ox,oy,{k,pose:{},tint},{dead:1,x:hq.x,tint,quiver:hq.quiver,puppet:hq.puppet,ceye:hq.ceye,cjaw:hq.cjaw,droop:hq.droopC||0},T),D=J.D,SKc=D.sk.map(c=>mix(c,'#07040b',.3));
   const c=add(J.chest,[1*k,-4*k]),ro=Math.max(0,hq.rift),rw=5.4*k*ro,rh=10*k*ro,tl=-.35;J.rift=c;
   /* 胸の皮の下を、指の形が内側から押す */if(hq.press>0){for(let i=0;i<3;i++){const ph=(T*.05+i*1.3)%1,p=add(c,rot([(-3+i*3)*k,(-4+ph*8)*k],tl)),m=new Set();dCurve(m,s=>add(p,rot([s*7*k,-s*2*k],tl-1)),2.8*k*hq.press,1.8*k*hq.press,8);dShade(B,m,[SKc[1],SKc[2],SKc[3],mix(SKc[4],'#c0a8c8',.4),mix(SKc[4],'#e0d0e0',.5)],null)}}
   const R=v=>add(c,rot(v,tl)),inR=(x,y)=>{const q=rot([x-c[0],y-c[1]],-tl);return(q[0]*q[0])/(rw*rw)+(q[1]*q[1])/(rh*rh)<=1};
   if(ro>.02){
    /* 裂けた肉のふち（腫れて赤い） */{const m=new Set();for(let a=0;a<6.28;a+=.12){const p=R([Math.cos(a)*(rw+1.4),Math.sin(a)*(rh+1.4)]);dDisc(m,p[0],p[1],1.8*k,.1,a)}dShade(B,m,['#1c0810','#4a1424','#7a2a3c','#a24a5a','#c87a86'],null)}
    /* 裂け目の奥：門の向こう。遠くに、ゆっくり動く小さな光（目かもしれない） */for(let y=Math.floor(c[1]-rh-1);y<=c[1]+rh+1;y++)for(let x=Math.floor(c[0]-rw-1);x<=c[0]+rw+1;x++)if(inR(x+.5,y+.5)){const d=hsh(x,y);B.set(x,y,d>.985?'#c8b0ff':d>.96?'#3e2668':((x+y+(T>>3))%9?'#07030c':'#120a1e'),1)}
    for(let i=0;i<3;i++){const ph=T*.01+i*2.1,p=R([Math.cos(ph)*rw*.4,Math.sin(ph*1.3)*rh*.5]);if(ro>.5&&((T>>2)+i*7)%40>3){B.set(p[0],p[1],'#ff3050',2);B.set(p[0]+1,p[1],'#ff3050',2)}}
    /* 折れて外へ開いたあばら */for(let i=0;i<5;i++){const a=-2.2+i*.55,s0=R([Math.cos(a)*rw,Math.sin(a)*rh]),s1=R([Math.cos(a)*(rw+5*ro),Math.sin(a)*(rh+3*ro)-2]);dTent(B,[s0,LP(s0,s1,.6),s1],1,.35,HNAIL)}
    for(let i=0;i<3;i++){const a=1.4+i*.5,s0=R([Math.cos(a)*rw,Math.sin(a)*rh]),s1=R([Math.cos(a)*(rw+4*ro),Math.sin(a)*(rh+2*ro)]);dTent(B,[s0,s1],.9,.3,HNAIL)}}
   /* ===== 三本の指 ===== */
   const fin=[],cut=hq.cut||[0,0,0],order=[2,0,1];const pts=[];const palmC=add(c,[-5*k*hq.emerge,-17*k*hq.emerge]);if(hq.fist>.05&&hq.emerge>.03){const m=new Set(),pc=LP(c,palmC,hq.fist);dCurve(m,t=>LP(c,pc,t),5*k,6.2*k,10,.03,4);dDisc(m,pc[0]+3,pc[1]+1,5.5*k*hq.fist,.05,2);dShade(B,m,HSK,mix(HSK[4],'#d8cce0',.3),null,true)}
   for(let i=0;i<3;i++){const root=R([-rw*.5,(-6+i*6)*k]),L=HFG[i].L.map(v=>v*k*hq.emerge*(1-hq.curl*.65)*(1-.35*(hq['pull'+i]||0)))/* pull：その首だけ付け根へ引いて縮め、とぐろを巻く（噛む前の構え。T251） */,A0=[-2.05,-1.5,-2.75],a0=lerp(lerp(A0[i],A0[2-i],hq.swap)+[-.55,0,.5][i]*hq.spread+Math.sin(T*HFG[i].tws+i*2)*HFG[i].tw*(1-hq.grip)*(1-(hq.away||0)),[-.95,-.45,.05][i],hq.away||0),/* away：こちらから目を離し、三本そろって裂け目の奥（向こう側）をふり向く */bend=(i===2?.2:-.5)-hq.curl*1.25-hq.grip*.75-(hq['snap'+i]||0)*.7-(hq['pull'+i]||0)*.9;
    let ch=[root],a=a0+(hq['rear'+i]||0);/* rear：首ごとに付け根から上へ反る（まほうのやられ。指の曲がる向きは変えない） */for(let j=0;j<3;j++){const p=ch[j];ch.push([p[0]+Math.cos(a)*L[j],p[1]+Math.sin(a)*L[j]]);a+=bend}
    if(hq.fist>0){/* 握りこぶし：手首ごと裂け目から持ち上がり、三本とも三つの節を全部、同じ向きに折る。横から見た拳：指が縦に重なり、節が前に並び、白い爪が手のひら側に隠れる */const fr=add(palmC,[-1*k,(-7+i*6.2)*k]),fl=[8,8.5,7][i]*k,fc=[fr];let b=-3.1+Math.sin(T*.7)*.03*hq.fist;for(let j=0;j<3;j++){const p=fc[j],l=fl*[1,.62,.55][j];fc.push([p[0]+Math.cos(b)*l,p[1]+Math.sin(b)*l]);b-=1.85}ch=ch.map((q,j)=>LP(q,fc[j],hq.fist))}
    const f=hq['f'+i]||0;if(f>0){const gT=[[HXX+4,FL-30],[HXX+16,FL-15],[HXX+6,FL-2]][i],tg0=hq['tx'+i]?[hq['tx'+i],hq['ty'+i]]:[HXX+12+i*1.5,FL-14-i*3],tg=LP(tg0,gT,hq.grab),bump=lerp(4,[18,3,-6][i],hq.grab),Ls=L[0]+L[1]+L[2],dl=Math.hypot(tg[0]-root[0],tg[1]-root[1]);for(let j=1;j<=3;j++){const q=LP(root,tg,Math.min(1,(L.slice(0,j).reduce((x,y)=>x+y,0)/Ls)*(dl>0?1:0)));const mid=j<3?[q[0]+(hq.grab&&i!==1?(i===0?-4:4)*hq.grab*Math.sin(j/3*3.14):0),q[1]-Math.sin(j/3*3.14)*bump*k]:q;ch[j]=LP(ch[j],mid,f)}}
    pts.push(ch)}
   for(const i of order){const ch=pts[i],cu=cut[i];if(hq.emerge<.03)continue;
    if(hq.grip>.5&&hq.emerge<.5){/* 裂け目のふちに、内側から指がかかる。見えるのは指先と白い爪だけ */const ga=[-2.5,-2.95,-3.4][i],e=hq.emerge/.34,rp=R([Math.cos(ga)*(rw-1),Math.sin(ga)*(rh-1)]),o=dir(ga+tl,3.2*k*e),p1=add(rp,o),p2=add(p1,[-1*k*e,3.4*k*e]);dTent(B,[rp,p1,p2],2.2*k,1.6*k,HSK,mix(HSK[4],'#d8cce0',.3),true);if(e>.4){const a2=Math.atan2(p2[1]-p1[1],p2[0]-p1[0]),N=v=>add(p2,rot([v[0]*k,v[1]*k],a2));B.poly([N([-2,-1.8]),N([1.6,-1.6]),N([2.2,0]),N([1.6,1.6]),N([-2,1.4])].map((q,j)=>q),HNAIL[1],HNAIL[3],HNAIL[0]);B.set(...N([2.4,0]),HNAIL[2],1)}fin[i]=p2;continue}
    const fz=(1-.18*hq.fist)*HFG[i].th,segR=[[3.6*fz,3*fz],[3*fz,2.6*fz],[2.6*fz,1.8*fz*(i===2?1.25:1)]],m=new Set(),last=cu?1:3;if(hq.fist>.3&&!cu)dDisc(m,ch[1][0]-.5,ch[1][1]+.5,3.4*k,.05,i);for(let j=0;j<last;j++){const e=cu&&j===last-1?LP(ch[j],ch[j+1],.55):ch[j+1];dCurve(m,t=>LP(ch[j],e,t),segR[j][0]*k,segR[j][1]*k,10,.02,i*3+j);dDisc(m,ch[j][0],ch[j][1],(segR[j][0]+.5)*k,.05,i+j)}
    dShade(B,m,HSK,mix(HSK[4],'#d8cce0',.3),'#0a0610',true);/* 亡骸に重なるふちは暗い線で分ける */(J.masks||(J.masks=[]))[i]=m;/* 首ごとの画素（まほうのやられで、その首だけを照らす） */
    /* 指の腹（内側）はうすい肉色 */{const has=(x,y)=>m.has(MK(x,y));for(const key of m){const[x,y]=UK(key);if(B.tag(x,y)!==1)continue;let d=0;while(d<3&&has(x+1,y+d+1))d++;if(d<2&&has(x,y-2)&&B.get(x,y)!==HSK[0])B.set(x,y,d===0?HPAD[0]:HPAD[1],1)}}
    /* 関節のしわ：節ごとに三本の横じわ */for(let j=1;j<last;j++){const p=ch[j],q=ch[j+1]||p,a=Math.atan2(q[1]-p[1],q[0]-p[0])+1.57;for(let w=-1;w<=1;w++){const o=[Math.cos(a-1.57)*w*1.2,Math.sin(a-1.57)*w*1.2];for(let s2=-2.6;s2<=1.4;s2+=.5){const x=p[0]+o[0]+Math.cos(a)*s2*k,y=p[1]+o[1]+Math.sin(a)*s2*k;if(B.tag(Math.round(x),Math.round(y))===1)B.set(x,y,HSK[1],1)}}}
    if((hq['snap'+i]||0)>.5&&ch[2]){const p=ch[2];B.set(p[0]-1,p[1]-3,'#ece6da',4);B.set(p[0]+1,p[1]-4,'#ece6da',4);B.set(p[0]-3,p[1]-2,'#c8c0b4',4)}
    /* 見分けの印：下の指には太い古い金の指輪（ぬしと同じ金）。二つ目の節のあいだにはまっている */if(i===2&&!cu&&hq.emerge>.4){const p0=ch[1],p1=ch[2],a=Math.atan2(p1[1]-p0[1],p1[0]-p0[0]),c2=LP(p0,p1,.45),G=['#4a3010','#9a7424','#e0b848','#fff4c0'],r=3.4*k;for(let w=-1.6;w<=1.6;w+=.4)for(let s2=-r;s2<=r;s2+=.4){const x=c2[0]+Math.cos(a)*w+Math.cos(a+1.57)*s2,y=c2[1]+Math.sin(a)*w+Math.sin(a+1.57)*s2;B.set(x,y,Math.abs(w)>1.2?G[0]:s2<-r*.4?G[2]:s2>r*.5?G[0]:G[1],1)}const g=[c2[0]+Math.cos(a+1.57)*-1.8,c2[1]+Math.sin(a+1.57)*-1.8];B.set(g[0],g[1],G[3],2);B.set(g[0]+Math.cos(a),g[1]+Math.sin(a),G[3],2)}
    if(cu){/* 切り口：赤い肉の輪、まん中に白い骨。ここが新しい口になる。ふくらんで、くらやみを吐く */const e=LP(ch[0],ch[1],.55),a=Math.atan2(ch[1][1]-ch[0][1],ch[1][0]-ch[0][0]),sw=1+hq.stump*.9,mm=new Set();dDisc(mm,e[0],e[1],3.6*k*sw,.12,T*.3);dShade(B,mm,['#1c0810','#4a1424','#7a2a3c','#a24a5a','#c87a86'],null);dDisc(new Set(),0,0,0);B.disc(e[0],e[1],1.8*k*sw,'#0a0410','#2a1238','#000000',1);B.set(e[0],e[1]-1,HNAIL[2],1);for(let q=0;q<6;q++){const b=a+q*1.05;B.set(e[0]+Math.cos(b)*2.6*sw,e[1]+Math.sin(b)*2.6*sw,HNAIL[2],1)}fin[i]=e;continue}
    /* 頭＝指先：上に平たい白い爪（角に見える）。腹が縦に裂けて口になり、目が開く */const tp=ch[3],bp=ch[2],a=Math.atan2(tp[1]-bp[1],tp[0]-bp[0]),Rh=v=>add(tp,rot([v[0]*k,v[1]*k],a)),jw=(hq['j'+i]||0),hd=hq.heads;
    const ns=HFG[i].nail,Rn=v=>Rh([v[0]*ns,v[1]*ns]),nail=[Rn([-5.5,-2.4]),Rn([-1,-3.6]),Rn([2.6,-3]),Rn([3.4,-1.6]),Rn([-5,-1.2])];if(i===0){/* 見分けの印：上の指は爪がはがれている。白い「角」がなく、赤黒い爪の床がむき出し */B.poly(nail,'#5a1a2c','#9a4a5c','#2a0812');B.line(...Rh([-5,-1.6]),...Rh([2.6,-2.2]),'#2a0812',1);B.set(...Rh([-4.6,-2.6]),HNAIL[1],1);B.set(...Rh([2.4,-3.2]),HNAIL[1],1);B.set(...Rh([-1,-2.6]),'#c87a86',1)}else{B.poly(nail,HNAIL[1],HNAIL[3],HNAIL[0]);B.line(...Rh([-5,-1.4]),...Rh([2.8,-1.8]),HNAIL[0],1);B.set(...Rh([0,-3]),HNAIL[3],1)}
    if(hd>.05){const op=hd*(.2+jw*.9);if(op>.1){const mo=[Rh([3,.2]),Rh([-5,0]),Rh([-5,.4+op*3]),Rh([3,.8+op*4.5])];B.poly(mo,'#2a0612','#3e0c1c','#14040a');for(let q=0;q<4;q++){B.set(...Rh([2-q*2,.6]),HNAIL[2],1);B.set(...Rh([1.6-q*2,.4+op*3.6]),HNAIL[2],1)}}
     const ec=hq.lit[i]?'#ffffff':'#ff3050';if(hq.lit[i]&&hd>.5){const g=Rh([-1,-.5]);glowW(B,Math.round(g[0]),Math.round(g[1]),4,'#ffffff')}if(hd>.5){B.set(...Rh([-1.8,-.6]),ec,2);B.set(...Rh([-3.4,-.2]),ec,2);B.set(...Rh([-.6,-1]),HSK[0],1)}}
    fin[i]=Rh([3.6,.6])}
   if(hq.fist>.6&&hq.emerge>.3){for(let i=0;i<3;i++){const fr=add(palmC,[-1*k,(-7+i*6.2)*k]),y=Math.round(fr[1]+3.1*k);if(i<2)for(let x=Math.round(fr[0]-10*k);x<=fr[0]+2;x++)if(B.tag(x,y)===1)B.set(x,y,HSK[0],1);const kn=[Math.round(fr[0]-9*k),Math.round(fr[1])];if(B.tag(kn[0],kn[1])===1){B.set(kn[0],kn[1]-1,HSK[4],1);B.set(kn[0]+1,kn[1]-1,HSK[3],1)}}}
   /* 裂け目のふちの触手：指の付け根の前を、ぬれて動く */if(ro>.2){for(let q=0;q<9;q++){const a=q/9*6.28+.3,p=R([Math.cos(a)*(rw+1),Math.sin(a)*(rh+1)]),o=a+Math.sin(T*.07+q*1.7)*.6,L=(3+(q%3))*k*ro;tentacle(B,p,add(p,dir(o,L*.5)),add(p,dir(o+.5*Math.sin(T*.05+q),L)),.9*k,.3,q%4===0)}}
   /* くらやみのしたたり */if(ro>.3)for(let i=0;i<3;i++){const p=R([(-2+i*2)*k,rh]),ph=(T*.3+i*17)%20;B.set(p[0],p[1]+ph*.6,INK.hi,4)}
   J.fingers=fin;J.heads=fin;J.chains=pts;return J}
  /* ---- パリィされ・ブレイク・やられ（T046。parried.js の d_pry・d_brk・d_rec・h_pry・h_brk・h_rec、hurt.js の d_hurt・h_hurt。キーと数値は資料集のまま） ----
     竜は形を保てず溶けかける（弾かれる部位は頭。小は頭だけ、大は体ごと）。三つ首は弾かれた指だけが縮み、ブレイクでは上位の存在が一瞬こちらから目を離す。
     ゲームの押し下がり（G.knock）は重ねない（defKind の own） */
  const DKIT=(k,Q)=>k==='s'?{nx:(Q.nx||0)-14,ny:(Q.ny||0)-10,hy:(Q.hy||0)-6,jaw:.95,x:(Q.x||0)+3}:{x:(Q.x||0)+12,nx:-10,ny:-10,hy:-9,jaw:1,lift:5,wing:.8,quiver:1};
  const DBRK=t=>{const b=Math.sin(t*Math.PI*2/100);return{cr:5+b*.6,ny:5+b*.5,hy:4,nx:2,jaw:.45+Math.max(0,Math.sin(t*.13))*.1,wing:-.5,melt:.36+b*.06,quiver:t%50<10?.5:0}};
  const HKIT=(k,f)=>k==='s'?{['f'+f]:.12,['j'+f]:1}:{f0:0,f1:0,f2:0,j0:1,j1:1,j2:1,spread:.8,quiver:1};
  const HBRK=()=>({rift:1,away:1,f0:0,f1:0,f2:0,j0:.1,j1:.1,j2:.1,spread:0,curl:0,quiver:0,droopC:1.2});
  const mixN=(A,Bp,u)=>{const o=Object.assign({},A);for(const k in Bp){if(typeof Bp[k]!=='number')continue;const a=typeof A[k]==='number'?A[k]:(DPDEF[k]||0);o[k]=a+(Bp[k]-a)*u}return o};
  const kbN=(a,d)=>a<0?0:a<4?Math.sin(a/4*Math.PI/2):Math.exp(-(a-4)/d);
  function react(e,R,ps,hy){const t=G.anim;
   if(G.ko||G.state==='enter'||G.state==='roar'){R.rx=[];R.hurt=[];R.dBrk=null;R.dRec=null;return ps}
   /* パリィされた撃を拾う（その番の最後の撃なら大）。三つ首は、その撃の首の指 */
   if(G.state==='enemy'&&G.strikes){const ss=G.strikes.filter(s=>!s.fake&&!s.cx&&!s.ping),last=ss[ss.length-1];for(const s of ss)if(s.done&&s.res==='parry'&&!R.seen.has(s)){R.seen.add(s);R.rx.push({at:t-Math.max(0,G.et-s.impact),kind:s===last?'b':'s',f:s.heads?HM[s.heads[0]]:1})}}
   R.rx=R.rx.filter(r=>t-r.at<72);
   /* ブレイク：16Fで崩れた姿へ。立て直しは、竜は6F（少し行き過ぎて収まる）、三つ首は3F（一瞬でこちらへ向き直る） */
   const brk=!!e.broken,BP=hy?HBRK():DBRK(t);
   if(brk){if(R.dBrk==null)R.dBrk=t;R.dRec=null;ps=mixN(ps,BP,ease.s(Math.min(1,(t-R.dBrk)/16)))}
   else if(R.dBrk!=null){R.dBrk=null;R.dRec=t}
   if(!brk&&R.dRec!=null){const L=hy?3:6,u=(t-R.dRec)/L;if(u<1)ps=mixN(BP,ps,ease.back(Math.max(0,u)));else R.dRec=null}
   for(const r of R.rx){const d=t-r.at,w=d<0?0:d<12?Math.min(1,(d+1)/4):r.kind==='s'?1-ease.s(Math.min(1,(d-12)/6)):d-12<10?1:1-ease.s(Math.min(1,(d-22)/18));if(w<=0)continue;
    ps=mixN(ps,hy?HKIT(r.kind,r.f):DKIT(r.kind,ps),w);if(hy&&r.kind==='s'&&d>=0&&d<6)ps['snap'+r.f]=1}
   /* 斬られた瞬間を拾う（30F以内の二太刀目は大きく） */
   if(e.hurt>0&&!R.lastHurt&&!(hy&&R.mh&&R.mh.at===t)){const two=R.hurt.length&&t-R.hurt[R.hurt.length-1].at<30;R.hurt.push({at:t,two})}R.lastHurt=e.hurt;/* まほうのやられ（T189）のときは、斬られたかくっを重ねない */
   R.hurt=R.hurt.filter(h=>t-h.at<60);
   if(R.hurt.length){ps=Object.assign({},ps);let A=0,Bk=0,b=-1;for(const h of R.hurt){const d=t-h.at;if(h.two){Bk=Math.max(Bk,kbN(d,hy?9:10));b=d}else A=Math.max(A,kbN(d,hy?6:7))}
    if(hy){/* h_hurt・h_rec：斬られた指だけが関節を鳴らしてかくっと折れる。二太刀目では三本とも口を開けて縮む。亡骸は動かない。ブレイク中は鳴るだけ */const al=[1,0,2].filter(i=>!(ps.cut&&ps.cut[i])),f=al[0]??1,g=al[1]??f;
     if(brk){if(A>.3||Bk>.3)ps['snap'+f]=1}else{if(A>.3)ps['snap'+f]=1;if(Bk>.4)ps['snap'+g]=1;ps.curl=(ps.curl||0)+.3*A+.4*Bk;for(const i of[0,1,2])ps['j'+i]=(ps['j'+i]||0)+Bk+(i===f?A:0)}}
    else if(brk){/* d_rec：崩れたまま斬られると、声のない叫び */ps.x=(ps.x||0)+3*A+5*Bk;ps.jaw=Math.max(ps.jaw||0,A,Bk);ps.quiver=Math.max(ps.quiver||0,A,Bk)}
    else{/* d_hurt：口を開けて声のない叫び、体がふるえる。二太刀目では斬られたところから体がくずれかけ、床に溶けそうになってから形に戻る */ps.x=(ps.x||0)+3*A+5*Bk;ps.jaw=(ps.jaw||0)+.6*A+Bk;ps.quiver=(ps.quiver||0)+.6*A+.8*Bk;ps.cr=(ps.cr||0)+1.5*Bk;if(b>4&&b<40)ps.melt=(ps.melt||0)+.28*Math.sin((b-4)/36*Math.PI)}}
   return ps}
  /* 三つ首の立ち絵（moves.js の h_idle：裂け目がゆっくり息をする）と、SPEC.hydra の亡骸の頭の垂れ（mobs.js の droopC）と煙のオーラ */
  const HIDLE=[K(0,{rift:1}),K(60,{rift:1.05}),K(120,{rift:1})],HAURA={smoke:1,r:3,c1:'#22142e',c2:'#180e22',rim:'#c070ff'};
  /* ゲームの首の番号（e.uhp の番号）→ 資料集の指（0＝上・はがれた爪、1＝まん中、2＝下・金の指輪）。ゲームは uhp[0]→uhp[1]→uhp[2] の順に首が落ちるので、資料集の「一本目は上、二本目は下、残るのはまん中」と同じ順になるように並べる */
  const HM=[0,1,2];/* ゲームの首の番号＝指の番号（上＝はがれた爪0・まん中1・下＝金の指輪2）。首の落ちる順はゲームの HY_CUT（上→下→まん中が残る。T045） */
  /* 三つ首の技（T045）：一つの番の撃から、資料集のキー（moves.js の h_order・h_fake・h_one・h_grab・h_crawl・h_spit・h_pool）を組む。時刻は撃の時刻（予告・合図・拍・当たり）から出す */
  const HS=o=>Object.assign({rift:1,f0:0,f1:0,f2:0},o);
  /* h_fake の白い首（T251）：合図（鳴って白く光る）から当たりまでの28Fを「構え」にする。鳴った首だけが付け根から後ろへ反って口を開け（12F）、
     口を開けきって震えながら溜め、当たりの7F前にもう一段ぐっと引いて（ため）、4Fで噛む。始まり＝鳴った首が反る、当たり＝引ききった首がはじける。
     紫の首（来ない）は前と同じ：その場で口を開けて鎌首をもたげるだけで、後ろへ反らない。首ごとの動きを足し合わせるので、2Fごとにキーを置く */
  function hFakeKeys(ss){const eo=u=>1-(1-u)*(1-u),ei=u=>u*u,eio=u=>u<.5?2*u*u:1-2*(1-u)*(1-u),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),seg=(t,a,b)=>cl((t-a)/(b-a),0,1);
   const W1=ss.filter(s=>!s.fake&&s.mv==='bite'&&s.heads&&s.heads.length===1),F1=ss.filter(s=>s.fake&&s.heads),RB=P.hyFakePull,RT=P.hyFakePullT;
   const at=t=>{const p=HS({});for(const s of W1){const i=HM[s.heads[0]],c=s.cue,I=s.impact,hold=I-7;let r=0,j=0,f=0;
     if(t>=c&&t<I-4){if(t<c+12){const e=eo(seg(t,c,c+12));r=RB*e;j=.5*e}else if(t<hold){const u=seg(t,c+12,hold);r=RB+.05*u+.03*Math.sin(t*1.9);j=.5+.35*u}else{const e=ei(seg(t,hold,I-4));r=RB+.05+(RT-RB-.05)*e;j=.85+.15*e}}
     else if(t>=I-4&&t<I+12){if(t<I){const e=ei(seg(t,I-4,I));f=e;r=RT*(1-e);j=1-.2*e}else if(t<I+4){f=1;j=.8}else{const e=eio(seg(t,I+4,I+12));f=1-e;j=.8*(1-e)}}
     p['pull'+i]=(p['pull'+i]||0)+r;p['j'+i]=Math.max(p['j'+i]||0,j);p['f'+i]=Math.max(p['f'+i]||0,f)}
    for(const s of F1){const i=HM[s.heads[0]],R=s.cue+28;const e=t<R-4?0:t<R?eo(seg(t,R-4,R)):t<R+12?1:t<R+16?1-eio(seg(t,R+12,R+16)):0;p['j'+i]=Math.max(p['j'+i]||0,e);p.curl=(p.curl||0)+.15*e}
    return p};
   const t0=ss[0].start,t1=Math.max(...ss.map(s=>(s.fake?s.cue+28+16:s.impact+12)))+2,ks=[K(t0,HS({}))];for(let t=Math.min(...ss.map(s=>s.cue))-2;t<=t1;t+=2)ks.push(K(t,at(t)));return ks}
  function hKeys(ss,pg){if(ss.some(s=>s.fake&&s.heads))return hFakeKeys(ss);const ks=[K(ss[0].start,HS({}))],S=HS({curl:.18}),bite=(i,b)=>Object.assign({},b,{['f'+i]:1,['j'+i]:.8}),ox=(W>>1)+P.posDr;
   /* h_order（鳴いた数＝攻撃の数）：鳴り終わると三本とも少し丸まって止まり、鳴った順に噛む。噛んだ首は4F伸びたまま止まる */
   const yk=ss.filter(s=>s.yokoku&&!s.fake&&s.heads);if(yk.length){const lp=Math.max(...pg.map(p=>p.t));ks.push(K(lp+2,HS({})),K(lp+10,S,'out'));
    yk.forEach((s,k)=>{const i=HM[s.heads[0]],I=s.impact,nx=yk[k+1];ks.push(K(I-4,S,k?'io':undefined),K(I,bite(i,S),'in'),K(I+4,bite(i,S)));if(!nx)ks.push(K(I+22,HS({}),'io'));else if(I+12<nx.impact-4)ks.push(K(I+12,S,'io'))})}
   for(const s of ss){const c=s.cue,I=s.impact;if(s.yokoku&&!s.fake)continue;
    if(s.fake&&s.heads){/* h_fake の紫の首：噛む間になっても前に出ず、その場で口を開けて鎌首をもたげるだけ */const i=HM[s.heads[0]],R=c+28,F=HS({['j'+i]:1,curl:.15});ks.push(K(R-4,HS({})),K(R,F,'out'),K(R+12,F),K(R+16,HS({}),'io'))}
    else if(s.mv==='bite'&&s.heads&&s.heads.length>1){/* h_one（三本同時）：縦一列にそろい、まっすぐ平行に突っこむ */const T={tx0:HXX+14,ty0:FL-24,tx1:HXX+16,ty1:FL-14,tx2:HXX+14,ty2:FL-4};
     ks.push(K(c,HS({spread:-.3,j0:.5,j1:.5,j2:.5})),K(I-4,HS({spread:-.35,j0:.7,j1:.7,j2:.7,x:4})),K(I,Object.assign({rift:1,spread:-.6,f0:1,f1:1,f2:1,j0:.9,j1:.9,j2:.9},T),'in'),K(I+24,Object.assign({rift:1,spread:-.6,f0:1,f1:1,f2:1},T)),K(I+68,HS({})))}
    else if(s.mv==='bite'&&s.heads){/* h_fake の白い首：鳴った首が噛む */const i=HM[s.heads[0]],B=bite(i,HS({}));ks.push(K(I-4,HS({})),K(I,B,'in'),K(I+4,B),K(I+12,HS({}),'io'))}
    else if(s.mv==='grab'){/* h_grab（握りしめ）：裂け目が大きく開き、三本が手のひらのように大きく開いてから、三方から包んで握る */const G1={rift:1.2,spread:.4,grab:1,f0:1,f1:1,f2:1,curl:.25};
     ks.push(K(c,HS({rift:1.3,spread:1,j0:.3,j1:.3,j2:.3})),K(I-4,HS({rift:1.35,spread:1.15,j0:.5,j1:.5,j2:.5})),K(I,{rift:1.2,spread:.4,grab:1,f0:1,f1:1,f2:1,j0:.2,j1:.2,j2:.2},'in'),K(I+10,G1),K(I+34,G1),K(I+78,HS({})))}
    else if(s.mv==='crawl'){/* h_crawl（指歩き）：外の二本が拍ごとに床をつき、亡骸ごと這い寄る。三つついた次の拍で、まん中が上から突き刺す */const[b1,b2,b3]=beats(s);
     ks.push(K(c,HS({j1:.4})),K(b1-4,HS({f0:.9,tx0:ox-34,ty0:FL-1,x:0})),K(b1,HS({f0:1,tx0:ox-34,ty0:FL,x:-5}),'in'),K(b2-4,HS({f2:.9,tx2:ox-30,ty2:FL-1,x:-5})),K(b2,HS({f2:1,tx2:ox-36,ty2:FL,x:-10}),'in'),
      K(b3-4,HS({f0:.9,tx0:ox-44,ty0:FL-1,x:-10})),K(b3,HS({f0:1,tx0:ox-46,ty0:FL,x:-15}),'in'),K(I-4,HS({x:-15,j1:.8})),K(I,HS({x:-15,f1:1,j1:.2,tx1:HXX+8,ty1:FL-12}),'in'),K(I+20,HS({x:-15,f1:1,tx1:HXX+8,ty1:FL-12})),K(I+80,HS({})))}
    else if(s.spit){/* h_spit（切り口の吐き出し）：残った切り口がふくらんで、くらやみのかたまりを放り上げる */ks.push(K(c,HS({stump:.7})),K(c+6,HS({stump:1.3}),'in'),K(c+9,HS({stump:-.2})),K(c+16,HS({stump:0})))}
    /* h_pool（足元の溜まり）は光らず、指は立ち絵のまま（溜まりはゲームの drawHPool） */}
   return ks.sort((a,b)=>a.t-b.t)}
  /* 三つ首の出現・ひまなとき・撃破（T047。moves.js の h_enter・h_toy・h_down。キーと時刻は資料集のまま。資料集の EXX（亡骸の足元）はキャンバスの ox） */
  const HENTER=[K(0,{rift:0,emerge:0,heads:0,grip:1,press:0}),K(48,{rift:0,emerge:0,heads:0,grip:1,press:0}),K(84,{rift:0,emerge:0,heads:0,grip:1,press:1}),K(96,{rift:1,emerge:0,heads:0,grip:1,press:0},'out'),K(104,{rift:1,emerge:0,heads:0,grip:1}),K(124,{rift:1,emerge:.34,heads:0,grip:1},'out'),
   K(148,{rift:1,emerge:.34,heads:0,grip:1,puppet:0}),K(154,{rift:1,emerge:.34,heads:0,grip:1,puppet:1},'out'),K(170,{rift:1,emerge:.34,heads:0,grip:1,puppet:1}),K(174,{rift:1,emerge:.34,heads:0,grip:1,puppet:0},'in'),
   K(186,{rift:1,emerge:.55,heads:0,grip:.65},'out'),K(196,{rift:1,emerge:.55,heads:0,grip:.65}),K(206,{rift:1,emerge:.78,heads:0,grip:.3},'out'),K(216,{rift:1,emerge:.78,heads:0,grip:.3}),K(226,{rift:1,emerge:1,heads:0,grip:0},'out'),
   K(234,{rift:1,heads:0,j0:0,j1:0,j2:0}),K(246,{rift:1,heads:1,j0:1,j1:1,j2:1},'out'),K(262,{rift:1,heads:1,j0:1,j1:1,j2:1}),K(280,{rift:1,heads:1})],HEN_L=280;
  /* 登場を全部見せるのは初回だけ。2回目からは【三つ首の登場を2回目から飛ばす長さ】だけ先から始める（GAME_REQUESTS のレビュー「三つ首の登場は2回目から短くする」） */
  const hyEnSeen=()=>!!(typeof TIPS!=='undefined'&&TIPS.hyEnter),hyEnSkip=e=>e._hyEnSkip!=null?e._hyEnSkip:(e._hyEnSkip=hyEnSeen()?Math.max(0,Math.min(HEN_L-40,P.hyEnterSkipF)):0);
  const HTOY=ox=>{const I=HS({}),A=o=>HS(o);return[K(0,I),K(40,I),K(60,A({f1:1,tx1:ox-36,ty1:H-14,j1:0})),K(64,A({f1:1,tx1:ox-35,ty1:H-10})),K(68,A({f1:1,tx1:ox-36,ty1:H-14})),K(72,A({f1:1,tx1:ox-35,ty1:H-10})),
   K(90,A({f1:1,tx1:ox-30,ty1:H-14,puppet:0})),K(116,A({f1:1,tx1:ox-24,ty1:H-32,puppet:1})),K(130,A({f1:1,tx1:ox-24,ty1:H-32,puppet:1,f0:1,tx0:ox-40,ty0:H-22})),K(200,A({f1:1,tx1:ox-24,ty1:H-32,puppet:1,f0:1,tx0:ox-40,ty0:H-22})),
   K(212,A({f1:.6,tx1:ox-24,ty1:H-32,puppet:0,f0:0}),'in'),K(236,I),K(250,A({f2:.8,tx2:ox-4,ty2:H-14})),K(254,A({f2:.9,tx2:ox-4,ty2:H-11})),K(258,A({f2:.8,tx2:ox-4,ty2:H-14})),K(262,A({f2:.9,tx2:ox-4,ty2:H-11})),K(280,I),K(320,I)]},HTOY_L=320;
  const HDOWN=fr=>{const I=HS({});return[K(0,fr),K(6,HS({spread:.8,j0:1,j1:1,j2:1,quiver:1}),'out'),K(30,HS({spread:.5,j0:.8,j1:.8,j2:.8,quiver:.6})),K(56,HS({spread:-.2,curl:.35,j0:.3,j1:.3,j2:.3,quiver:0}),'in'),K(70,HS({curl:.35,j0:.2,j1:.2,j2:.2})),
   K(104,HS({fist:1,curl:0,quiver:.15}),'io'),K(118,HS({fist:1,quiver:.4})),K(128,HS({fist:1,quiver:0})),K(160,{rift:1,fist:1,emerge:0},'in'),K(180,{rift:0,fist:1,emerge:0},'in'),K(240,{rift:0,fist:1,emerge:0})]},HDN_L=240;
 /* ---- まほうのやられ（T189。design/v2/hydrak.js の h_mhurt・h_mhurt2・h_mhurt1。資料集の光の当たり 22F を、ゲームで傷が入った時 d=0 にそろえる） ----
    光はまん中の首の頭に当たり、首をつたって付け根の裂け目まで下りて分かれ、残っている首だけをのぼる。届いた首から付け根ごと反って口を開く。切り株・亡骸には回らない。
    一本のときは裂け目の奥へしみこんで消える。首の数で札を選ぶのは、切り株の数（ps.cut）でそのまま分かれる。頭上の門・一筋は主人公のまほうの絵が描く（まん中の頭の上に開く） */
  const HMS=4,HDN=6/* まん中の首を付け根まで下りる */,HUPF=[6,8]/* 付け根から上の首・下の首の頭まで */,HARR=[HDN+HUPF[0],HMS,HDN+3+HUPF[1]]/* 首ごとにのけぞり始める時刻（上・まん中・下） */,HMH_LEN=98,HREAR=.3;
  const HMCOL={'ひかり':['#7fe3ff','#e8fbff'],'かみなり':['#ffe14a','#fff8d0'],'ほのお':['#ff9a3a','#fff3b0']};
  const hEnv=d=>d<0?0:d<3?Math.sin(d/3*Math.PI/2):d<10?1:d<26?1-ease.io((d-10)/16):0;/* のけぞり：3Fで反り、7F止まって、16Fかけて戻る */
  const hPath=ch=>{const q=[];for(let j=0;j<3;j++){const a=ch[j],b=ch[j+1],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])));for(let s=0;s<n;s++)q.push(LP(a,b,s/n))}q.push(ch[3]);return q};
  /* 首の上側を照らす：道すじの各点から上へ見て、その首自身のいちばん上の画素だけ（亡骸・切り株・裂け目は照らさない） */
  const hRim=(B,m,pts,a,b,col,dith)=>{if(!m)return;const own=(x,y)=>m.has(MK(x,y))&&B.tag(x,y)===1;for(let s=Math.max(0,Math.floor(a));s<Math.min(pts.length,b);s++){if(dith&&(s&1))continue;const x=Math.round(pts[s][0]),y0=Math.round(pts[s][1]);for(let y=y0-7;y<=y0+1;y++){if(own(x,y)){B.set(x,y,col[0],4);if(!dith&&own(x,y+1)&&(s%3===0))B.set(x,y+1,col[1],4);break}}}};
  const hDot=(B,p,col)=>{for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(!a||!b){const x=Math.round(p[0]+a),y=Math.round(p[1]+b-1);if(B.tag(x,y)!==2)B.set(x,y,a||b?col[0]:col[1],4)}};
  /* まん中の首の頭の上の、首の画素にぴったり当たるところ（光の一筋が落ちる所） */
  const hHit=J=>{const m=J.masks&&J.masks[1],f=J.fingers&&J.fingers[1];if(!m||!f)return null;const cx=Math.round(f[0]);let hit=null;for(const x of[cx,cx+1,cx-1]){for(let y=0;y<H;y++)if(m.has(MK(x,y))){if(!hit||y<hit[1])hit=[x,y];break}}return hit};
  function hMagFx(B,J,R,ps){const M=R.mh,t=G.anim;if(!M||!J.chains)return;const d=t-M.at,ch=J.chains,cut=ps.cut||[0,0,0],col=HMCOL[SPELL[M.lv]]||HMCOL['ひかり'],hit=R.hyHit;
   if(hit&&d>=0&&d<HMS){const[hx,hy]=hit;for(let q=0;q<6;q++){const a=-Math.PI*(q+.5)/6,r=2+d*1.5+hsh(q,d)*1.5;B.set(hx+Math.cos(a)*r,hy-1+Math.sin(a)*r*.6,d<2?col[1]:col[0],4)}}/* 当たったところから光のしぶきが上へ散る */
   if(d<0)return;const fade=d<26?0:d<34?1:2;if(fade>1)return;const dith=fade===1;
   /* まん中の首：頭から付け根へ下りる */const pm=hPath(ch[1]),N=pm.length,lo=Math.round(N*(1-Math.min(1,d/HDN)));
   if(d<2&&hit){for(const s of[-1,0,1,2])if(B.tag(hit[0]+s,hit[1])!==2)B.set(hit[0]+s,hit[1],'#ffffff',4)}/* 当たりの2Fだけ、当たったところが白く */
   hRim(B,J.masks&&J.masks[1],pm,lo,N,col,dith);if(d>=2&&d<HDN)hDot(B,pm[Math.max(0,lo-1)],col);
   /* 付け根で分かれる：裂け目のふちが一瞬光る */const rr=J.rift;if(rr&&d>=HDN&&d<HDN+6){const r=3+(d-HDN)*1.4;for(let a=0;a<20;a++){const th=a/20*TAU;if(a%2)B.set(rr[0]+Math.cos(th)*r*.6,rr[1]+Math.sin(th)*r,(d-HDN)<3?col[1]:col[0],4)}}
   /* 残っている首を、付け根から頭へのぼる（上の首が先、下の首があと） */for(const[i,s0,len]of[[0,HDN,HUPF[0]],[2,HDN+3,HUPF[1]]]){if(cut[i]||!ch[i])continue;const dd=d-s0;if(dd<0)continue;const pi=hPath(ch[i]),M2=pi.length,hi=Math.round(M2*Math.min(1,dd/len));hRim(B,J.masks&&J.masks[i],pi,0,hi,col,dith);if(dd<len&&hi<M2*.7)hDot(B,pi[hi],col)}
   /* 一本だけのとき：光は付け根で行き場がなく、裂け目の奥へしみこむ */if(rr&&cut[0]&&cut[2]&&d>=HDN&&d<HDN+14){for(let q=0;q<5;q++){const h=hsh(q,5),dd=d-HDN,x=rr[0]+(h-.5)*6,y=rr[1]+(hsh(q,9)-.5)*12;if((q+dd)%3)B.set(x,y,dd<6?col[1]:col[0],4)}}}
  function hPose(e,R){const ss=G.state==='enemy'&&G.strikes&&G.strikes.length?G.strikes:null,cut=[0,0,0],lit=[0,0,0];let ps;
   R.hyKoK=-1;R.hyEnT=-1;R.hyToy=-1;const ox=(W>>1)+P.posDr,t0=G.anim;
   /* まほうが当たった（T189）：敵の番・撃破・ブレイクで終わる */if(e.hurt>0&&!R.lhM&&G.act&&G.act.n===2)R.mh={at:t0,lv:G.act.lv};R.lhM=e.hurt;if(R.mh&&(G.ko||e.broken||ss||t0-R.mh.at>=HMH_LEN))R.mh=null;
   /* 撃破（h_down）：撃破からのフレーム（勝ちの画面へ移っても数え続ける）。三本が開いてけいれん→垂れる→握りこぶし→震えて裂け目へ。白目は130Fで閉じる */
   if(G.ko){const k=gtKoT(R);if(R.hyKoFor!==G.ko){R.hyKoFor=G.ko;R.hyKoFrom=Object.assign(HS({}),R.hyP?{spread:R.hyP.spread||0,curl:R.hyP.curl||0,j0:R.hyP.j0||0,j1:R.hyP.j1||0,j2:R.hyP.j2||0}:{})}ps=poseAt(HDOWN(R.hyKoFrom),k);ps.ceye=k<130?3:0;if(k>=6&&k<30)ps.spread=(ps.spread||0)+Math.sin(k*1.3)*.25;R.hyKoK=k}
   /* 出現（h_enter）：亡骸がひきつり、胸が裂けて、指がのびて頭になる。2回目からは途中から */
   else if(G.state==='enter'&&G.enter&&G.enter.rig){const c=G.enter.t+hyEnSkip(e);ps=poseAt(HENTER,c);const tw=[[34,39],[44,47],[55,61],[66,68],[76,80]];ps.quiver=tw.some(([a,b])=>c>=a&&c<b)?(c%2?1.8:-1.8):0;ps.ceye=c>=72&&c<236?3:0;if(c>=124&&c<148)ps.grip=1+Math.sin(c*.9)*.08;R.hyEnT=c;
    if(c>=HEN_L-1&&!hyEnSeen()&&typeof TIPS!=='undefined'){TIPS.hyEnter=1;try{localStorage.setItem('parryRPG.tips',JSON.stringify(TIPS))}catch(_){}}}
   /* ひまなとき（h_toy）：指が亡骸をもてあそぶ。光らない */
   else if(G.bored&&G.state==='cmd'&&e===G.en){const d=G.anim-G.bored.at;ps=poseAt(HTOY(ox),d);ps.cjaw=d>=136&&d<200?(Math.sin((d-136)*.45)>0?.9:0):0;ps.ceye=d>=120&&d<212?3:0;R.hyToy=d}
   else if(ss){if(R.hySS!==ss){R.hySS=ss;R.hyKs=hKeys(ss,G.pings||[])}ps=poseAt(R.hyKs,G.et)}else ps=poseAt(HIDLE,G.anim%120);ps.droopC=.6;ps.tint=e.tint||'n';
   /* 関節の音（予告）：鳴るたびにその首が一瞬かくっと折れる（6F）。吐き出し・指歩きの拍は、亡骸の白目が一つずつ開いて数える（moves.js の pp） */
   if(ss){const t=G.et;for(const q of G.pings||[])if(q.heads&&t>=q.t&&t<q.t+6)for(const g of q.heads){const i=HM[g];ps['snap'+i]=1;if(t<q.t+3)ps['j'+i]=(ps['j'+i]||0)+.35}
    for(const s of ss){if(s.cx)continue;if(s.spit&&s.beats&&t>=s.cue&&t<s.impact+14)ps.ceye=Math.max(ps.ceye||0,s.beats.filter(b=>t>=s.cue+b).length);
     if(s.mv==='crawl'&&t>=s.cue&&t<s.impact+20)ps.ceye=beats(s).filter(b=>t>=b).length}}
   for(let g=0;g<3;g++)if(e.uhp&&e.uhp[g]<=0)cut[HM[g]]=1;
   /* 撃破では、最後に斬った首は切り株にせず、こぶしの指として残す（h_down：切った首だけが切り株のまま混ざる） */if(G.ko&&R.hyCut0)cut.splice(0,3,...R.hyCut0);else if(!G.ko)R.hyCut0=cut.slice();if(cut.every(v=>v))cut[1]=0;
   /* 合図（撃の cue から当たりまで）と関節の音（ping のあと10F）は、同じ番号の指先の目を光らせる */
   if(G.state==='enemy'){for(const s of G.strikes||[])if(s.heads&&!s.done&&!s.cx&&G.et>=s.cue)for(const g of s.heads)lit[HM[g]]=1;
    for(const q of G.pings||[])if(q.heads&&q.at!=null&&G.et-q.at<10)for(const g of q.heads)lit[HM[g]]=1}
   for(let i=0;i<3;i++)if(cut[i])lit[i]=0;ps.cut=cut;ps.lit=lit;if(R.hyEnT>=0||R.hyToy>=0||R.hyKoK>=0)ps.lit=[0,0,0];
   /* まほうのやられ（h_mhurt・h_mhurt2・h_mhurt1）：止めの震え4Fのあと、光が届いた首から付け根ごと上へ反って口を開く（三本とも同じ角度。指の曲がる向きは変えない） */
   if(R.mh){const d=t0-R.mh.at;ps=Object.assign({},ps);for(let i=0;i<3;i++){if(cut[i])continue;const v=hEnv(d-HARR[i]);if(v>0){ps['rear'+i]=(ps['rear'+i]||0)+HREAR*v;ps['j'+i]=Math.max(ps['j'+i]||0,.9*v)}}if(d>=0&&d<HMS)ps.x=(ps.x||0)+((t0&1)?.8:-.8)*(1-d/HMS)}
   return react(e,R,ps,true)}
  /* 来る首を目立たせる（T217）：敵の番に合図の出た首があるあいだ、合図の出ていない首を暗く沈める。三本が重なっていても、光った首がどれか、当たるまで続く（2026-12-16 Ibuki「全体的に全てのモーションが分かりにくい」） */
  function hyFocus(B,J,ps){if(G.state!=='enemy'||!J.masks)return;const L=ps.lit||[0,0,0];if(!L.some(v=>v)||L.every((v,i)=>v||(ps.cut&&ps.cut[i])))return;const k=P.hyDimK;if(!(k>0))return;const lit=new Set();for(let i=0;i<3;i++)if(L[i]&&J.masks[i])for(const q of J.masks[i])lit.add(q);
   for(let i=0;i<3;i++){if(L[i]||!J.masks[i])continue;for(const q of J.masks[i]){if(lit.has(q))continue;const[x,y]=UK(q),c=B.get(x,y);if(c&&typeof c==='string'&&B.tag(x,y)===1)B.set(x,y,mix(c,'#07040b',k),1)}}}
  function drawH(B,e,R,hx){HXX=hx;const ps=hPose(e,R);R.hyP=ps;const ox=(W>>1)+P.posDr,c=R.hyEnT,k=R.hyKoK,d=R.hyToy;const J=drawHydra(B,ox,H,{k:1,pose:{}},ps,G.anim);hyFocus(B,J,ps);B.outline();
   /* まほうの一筋が落ちる所：反る前のまん中の頭（反っても門と光は動かない） */if(!R.mh||G.anim-R.mh.at<HMS)R.hyHit=hHit(J);hMagFx(B,J,R,ps);
   /* 出現：胸が裂けるとき、あばらと肉の破片が飛ぶ。指が関節を鳴らすたびに、指先に白い火花（h_enter の fx） */
   if(c>=88&&c<120&&J.rift){const r=J.rift,u=c-88;for(let i=0;i<10;i++){const a=-2.8+i*.38,v=1.2+(i%3)*.5,x=r[0]+Math.cos(a)*v*u,y=r[1]+Math.sin(a)*v*u+.05*u*u;if(y<H)B.set(x,y,i%2?'#ece6da':'#c8c0b4',4)}for(let i=0;i<8;i++){const a=-2.4+i*.5,x=r[0]+Math.cos(a)*u*.8,y=r[1]+Math.sin(a)*u*.6+.08*u*u;if(y<H)B.set(x,y,i%2?INK.hi:'#7a2a3c',4)}}
   if(c>=0)for(const b of[186,206,226])if(c>=b&&c<b+3)for(const f of J.fingers||[])if(f)B.set(f[0],f[1]-3,'#ffffff',4);
   /* ひまなとき：落とした頭が床をたたく土ぼこり */if(d>=212&&d<222)ddust(B,[ox-30,H],d-212,2,H);
   /* 撃破：裂け目が閉じたあと、亡骸が塵になる（h_down の post） */if(k>=180){const u=Math.min(1,(k-180)/50);for(let i=0;i<B.c.length;i++){const x=i%B.w,y=i/B.w|0;if(B.t[i]!==1&&B.t[i]!==3&&B.t[i]!==2)continue;if(((x*7+y*13)%11)/11<u){B.c[i]=((x+y)%6===0&&u<.9)?'#6a6070':0;B.t[i]=B.c[i]?4:0}}}
   /* たおれるときは、ふちの光と気配が点々と少しずつ減って消える（h_down の auraK） */auraSmoke(B,HAURA,G.anim,k>=0?(k<80?1:Math.max(0,1-(k-80)/140)):1);return J}
  return{W,H,draw,drawH,HM,tipOf,finger,enterLen:EN_L,boredLen:BORED_L,hEnterLen:e=>HEN_L-hyEnSkip(e),hToyLen:HTOY_L,hDownLen:HDN_L,fx:{dDisc,dCurve,cub,LP,UK,dShade,hsh}}})();
 const isDR=e=>!!e&&e.kind==='dragon';
 /* 竜の足元の画面の x（drawEnemy と同じ：構えの前のめり lean×5 を足す。竜は寄せ lunge を使わない） */
 const drX=e=>Math.round(ENX(e)+enemyPose().lean*5);
 /* ---- 登録（T132）。キャンバスは主人公の足元まで届く大きさ（T041）。覚悟の段は竜の色そのもの（DR）で出すので、ゲームの段の色は重ねない ---- */
 /* ---- 三つ首の竜（T044）：竜と同じキャンバスに、竜の亡骸と三本の指を描く。?new のときだけ。技の動き・出現・撃破は T045・T047 ---- */
 const isHY=e=>!!e&&e.kind==='hydra';
 defKind({is:isHY,own:true,noTint:true,noOutline:true,still:true,keep:true,koLen:()=>DRG.hDownLen,/* 亡骸が塵になりきる230Fまで見せてから勝ちにする（T047） */enter:e=>DRG.hEnterLen(e),bored:()=>({len:DRG.hToyLen,taps:[]}),
  posture:e=>(e._rig&&e._rig.hyP)||null,
  size:[DRG.W,DRG.H],draw:(B,e,R)=>DRG.drawH(B,e,R,HX-2-(drX(e)-(DRG.W>>1))),
  /* 首の先：指先（資料集の J.fingers）。切った首は切り株の先 */
  head:(J,g)=>J&&J.fingers?J.fingers[DRG.HM[g]]:null,
  /* 合図の場所：足元の溜まりは床、首の撃はその番号の指先、ほかは胸の裂け目 */
  tip:(e,R,x,y)=>{const ps=poolStrike();if(ps)return{x:Math.round(poolX(ps,G.et)),y:FLOOR-4};const s=G.state==='enemy'&&G.strikes&&G.strikes.find(s=>!s.done);const g=s&&s.heads?s.heads[s.heads.length>1?1:0]:null,J=R.J,p=g!=null&&J&&J.fingers&&J.fingers[DRG.HM[g]];return scr(p||(J&&J.rift)||[DRG.W>>1,DRG.H-30],x,y,DRG.W,DRG.H)},
  slide:()=>0,shw:()=>26,cut:()=>({l:(DRG.W>>1)+P.posDr-56,w:104}),
  fx:(e,x,y)=>{const R=st(e);e._hyHitS=R.hyHit?scr(R.hyHit,x,y,DRG.W,DRG.H):null;return tip(e,x,y)},/* まほうの門と一筋を、まん中の頭の上に合わせる（T189） */
 star:(J,x,y)=>{const e=G.en,f=J&&J.fingers&&e&&e.uhp&&e.uhp[1]>0?J.fingers[1]:null;return scr(f?[f[0],f[1]-10]:J&&J.rift?[J.rift[0],J.rift[1]-16]:[DRG.W>>1,DRG.H-40],x,y,DRG.W,DRG.H)}/* ブレイクの星はまん中の指先の上（h_brk の star）。まん中が切り株なら胸の裂け目の上（亡骸の頭は床にあるので、そこに回すと床に沈む） */});
 defKind({is:isDR,own:true,noTint:true,noOutline:true,still:true,keep:true,koLen:()=>150,/* 三つの目が消える142Fまで見せてから勝ちにする */enter:()=>DRG.enterLen,bored:()=>({len:DRG.boredLen,taps:[]}),/* 撃破は爆散させず亡骸を残す（三つ首の登場 T047 で使う。T043） */
  posture:pose,/* 絵は DRG.draw が決めるが、覚え（R.key など）は pose が進める */
  size:[DRG.W,DRG.H],draw:(B,e,R)=>DRG.draw(B,e,R,HX-2-(drX(e)-(DRG.W>>1))),
  /* 影もぐりは、こちらの足元の床（ゲームの場所のまま） */
  tip:(e,R,x,y)=>{const s=G.state==='enemy'&&G.strikes&&G.strikes.find(s=>!s.done);return s&&s.mv==='dive'?{x:HX+16,y:FLOOR-3}:scr(DRG.tipOf(R.J),x,y,DRG.W,DRG.H)},
  slide:()=>0,/* 前へ出るのは資料集のキー（x）だけ（T041） */
  shw:()=>26,cut:()=>({l:(DRG.W>>1)+P.posDr-56,w:104}),
  star:(J,x,y)=>scr(J&&J.head?[J.head[0],J.head[1]-4]:[DRG.W>>1,DRG.H-40],x,y,DRG.W,DRG.H)/* ブレイクの星は頭の上（T046）。前は大きいキャンバスの大きさを渡しておらず、星が画面の外に出ていた */});
});
