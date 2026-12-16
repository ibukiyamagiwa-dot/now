/* ===== 骨組み：足音のゆうれい・鉄ぐつの大ゆうれい（design/v2/ghost.js。T164）。
   共有の部分（Buf・PDEF・lerp・mixC など）と入口（render・on・tip など）は js/24r-rig.js。ここの名前は、ほかの骨組みのファイルと一つの入れ物（RIG の中）を分けあう（RIG.def）。
   ほかの骨組みのファイルの名前も使えるが、使うときはそのファイルの名前を grep で引く。 ===== */
RIG.def('ghost',function(){
 /* ---- 足音のゆうれい・鉄ぐつの大ゆうれい（T079）：design/v2/ghost.js の GHV・GMV・色・ghComp・GH_SHAPE・GM_SHAPE・ghPts・ghArm・ghTipU・ghFig・ghTapV・ghIdlePP・gmIdlePP をそのまま移したもの（下の「資料集から」の間。直すときは資料集を先に直して、ここへ写す）。
   拾われたもの。光を持たないので、照り返し・影・光る目がない。いまの水色の目（EYE.ghost）と色（#5a6a8a）、大ゆうれいの鎌は使わない。モブは灯りのない灯り竿、大ゆうれいは鈍い剣と本物の鉄ぐつ。
   資料集どおり k（モブ 1、大ゆうれい 1.25）で、ゲームの拡大はかけない（nat）。覚悟の段は GHV・GMV の布の色そのもので出すので、ゲームの段の色（nCol の tint）は重ねない。
   ちがうのは、姿勢の入れ物の名前 P を Q にしたこと（J.P も J.Q）、mix を mixC にしたことだけ（台帳の P とぶつからないように）。 */
 /* ---- 資料集から（design/v2/ghost.js） ---- */
 const GHV={
  n:{lbl:'覚悟1 ふつう',name:'足音のゆうれい',cl:['#1a1c28','#2b3042','#3c4357','#4e566c'],hole:'#07060b',navy:['#18203a','#22305a'],thr:'#5e5034',thread:0,eye:0},
  r:{lbl:'覚悟2 赤い',name:'赤い足音のゆうれい',cl:['#1e0c12','#33161e','#48222a','#5c2e36'],hole:'#07040a',navy:['#18203a','#22305a'],thr:'#5e5034',thread:0,eye:0},
  k:{lbl:'覚悟3 黒い',name:'黒い足音のゆうれい',cl:['#0c0a10','#16141c','#221f2a','#302c3a'],hole:'#030206',navy:['#18203a','#22305a'],thr:'#5e5034',thread:1,eye:0},
  v:{lbl:'覚悟4 紫の',name:'紫の足音のゆうれい',cl:['#120c1c','#1f172c','#2d2340','#3d3154'],hole:'#050310',navy:['#18203a','#22305a'],thr:'#5e5034',thread:1,eye:1}};
 const GMV={
  n:Object.assign({},GHV.n,{name:'鉄ぐつの大ゆうれい'}),r:Object.assign({},GHV.r,{name:'赤い鉄ぐつの大ゆうれい'}),
  k:Object.assign({},GHV.k,{name:'黒い鉄ぐつの大ゆうれい'}),v:Object.assign({},GHV.v,{name:'紫の鉄ぐつの大ゆうれい'})};
 const GHWOOD=['#2a2219','#3a3024']/* 竿：くすんだ木。照らない */,GHIRON=['#28272e','#3a3942','#4a4952']/* 鉤・輪・鉄ぐつ：鈍い鉄。照り返しを持たない */,GHBLADE=['#2c2c34','#3e3e48'],GHEYE3='#7a3a50',GHSND=['#6e6a7c','#4c4858'],GHDUST=['#3a3640','#2c2832'];
 const GHB4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
 const ghBay=(x,y)=>(GHB4[(y&3)*4+(x&3)]+.5)/16;
 /* 体の下の方はすけている。下にすでに絵があればまぜ、なければ網目で抜く（すけたところは縁どらない） */
 function ghComp(B,T,af){for(let y=0;y<T.h;y++)for(let x=0;x<T.w;x++){const i=y*T.w+x,c=T.c[i];if(!c)continue;const a=af(x,y);if(a<=.03)continue;
  if(a>=.97){B.set(x,y,c,T.t[i]);continue}const u=B.c[y*B.w+x];if(u)B.set(x,y,mixC(u,c,a),T.t[i]===3?3:2);else if(ghBay(x,y)<a)B.set(x,y,c,2)}}
 /* 形：単位の座標（右が背中側、上がプラス、すその基準が0）。だぼだぼの布が、前へ少しかがむ */
 const GH_SHAPE=[[.6,34],[-2.6,33.6],[-4.8,32],[-6.2,28.4],[-5.3,25],[-6.1,21],[-7.1,12],[-8.6,3.2],[-8.1,-1.4],[-6.6,.9],[-4.6,-2.6],[-2.6,.7],[-.2,-1.3],[2.3,1.1],[4.6,-2.1],[6.3,.6],[7.6,-.7],[8.3,3.4],[7.1,12.4],[5.6,22],[4.9,28],[3.3,32.6]];
 const GM_SHAPE=[[-4.3,35.2],[4.1,35.2],[5.3,33.6],[5.6,28.4],[7.2,24.2],[8.6,15],[9.4,8.6],[8.9,6.2],[7.3,7.6],[5.4,5.6],[3.2,7.4],[1.1,5.5],[-1.2,7.7],[-3.6,5.7],[-6.1,7.6],[-8.6,5.9],[-9.7,8.4],[-9.1,15],[-8.1,20.4],[-6.4,23.8],[-5.9,28.6],[-5.6,33.6]];
 function ghPts(SH,cx,yb,k,t,ln,lowY){return SH.map(([x,y],i)=>{const low=y<lowY,sx=low?Math.sin(t*.05+i*1.7)*.6:0,sy=low?Math.sin(t*.07+i*1.3)*.5:0,lx=ln*Math.max(0,y-lowY)/30*3;return[cx+(x+sx-lx)*k,yb-(y+sy)*k]})}
 /* 持ち物の角度：a は上向きを0、背中側へプラス。gr＝構え（振り上げ）、gs＝振り下ろし、gl＝夜回りの癖（竿をかかげる） */
 function ghArm(Q,boss){const gr=Q.gr||0,gs=Q.gs||0,gl=Q.gl||0;
  const R=boss?{a:-2.62,h:[-6.6,15.2]}:{a:-.22,h:[-6.4,16.6]},U=boss?{a:.55,h:[-2.6,27]}:{a:.95,h:[-2.8,26.4]},E=boss?{a:-2.15,h:[-9.4,14.2]}:{a:-1.95,h:[-8.8,15.4]},L={a:-.62,h:[-8.4,21.6]};
  let a=lerp(R.a,L.a,gl),h=[lerp(R.h[0],L.h[0],gl),lerp(R.h[1],L.h[1],gl)];a=lerp(a,U.a,gr);h=[lerp(h[0],U.h[0],gr),lerp(h[1],U.h[1],gr)];
  a=lerp(a,E.a,gs);h=[lerp(h[0],E.h[0],gs),lerp(h[1],E.h[1],gs)];
  /* T079：gchk＝輪を顔の穴の前へ寄せる（モブのひまなとき）、gdrop＝ブレイクで竿・剣を取り落としかけ、先が床につく */
  const gc=Q.gchk||0,gd=Q.gdrop||0,C={a:-.12,h:[-5.4,11.6]},Dd=boss?{a:-1.86,h:[-6.6,6.2]}:{a:-1.95,h:[-7.5,10]};a=lerp(a,C.a,gc);h=[lerp(h[0],C.h[0],gc),lerp(h[1],C.h[1],gc)];a=lerp(a,Dd.a,gd);h=[lerp(h[0],Dd.h[0],gd),lerp(h[1],Dd.h[1],gd)];
  /* gfl＝パリィされで、竿・剣が先を下にしてうしろへ流れる（振りかぶりの形と逆。構えに見えない） */const gf=Q.gfl||0,Fl=boss?{a:2.35,h:[3.5,20.5]}:{a:2.2,h:[3.4,21.5]};a=lerp(a,Fl.a,gf);h=[lerp(h[0],Fl.h[0],gf),lerp(h[1],Fl.h[1],gf)];
  h=[h[0],h[1]+(Q.gtap||0)*2.6];const gb=Q.gback||0;/* 重い踏みこみ：剣はうしろへ下げて、鉄ぐつを見せる */a=lerp(a,-3.73,gb);h=[lerp(h[0],-.6,gb),lerp(h[1],15.5,gb)];return{a,h}}
 /* 斬る所（鉤の先・刃の先）を、単位の座標で返す */
 function ghTipU(Q,boss){const{a,h}=ghArm(Q,boss),u=[Math.sin(a),Math.cos(a)],n=[-Math.cos(a),Math.sin(a)];
  if(boss)return[h[0]+u[0]*17.5,h[1]+u[1]*17.5];const tp=[h[0]+u[0]*21,h[1]+u[1]*21];return[tp[0]+n[0]*3-u[0]*2.4,tp[1]+n[1]*3-u[1]*2.4]}
 function ghFig(B,ox,oy,S,P0,T,boss){const Q=Object.assign({},PDEF,S.pose||{},P0||{}),k=S.k,V=(boss?GMV:GHV)[Q.tint]||GHV.n,t=T||0,gA=Q.gA==null?1:Q.gA,gAb=Q.gAb==null?gA:Q.gAb;
  /* T079 撃破：gsq＝中身のない布が、床へぺしゃんこにつぶれる（布だけ。大ゆうれいの鉄ぐつはつぶさない） */
  if((Q.gsq||0)>0){const sq=Math.min(.95,Q.gsq),Tm=new Buf(B.w,B.h),J=ghFig(Tm,ox,oy,S,Object.assign({},P0||{},{gsq:0,gAb:0}),T,boss),c0=ox+(Q.gx||0)+(Q.x||0);
   if(boss&&gAb>0)ghFig(B,ox,oy,S,Object.assign({},P0||{},{gsq:0,gA:0}),T,boss);
   for(let y=0;y<B.h;y++){const sy=Math.round(oy-(oy-y)/(1-sq));if(sy<0||sy>=B.h)continue;for(let x=0;x<B.w;x++){const sx=Math.round(c0+(x-c0)/(1+.4*sq));if(sx<0||sx>=B.w)continue;const c=Tm.c[sy*B.w+sx];if(c)B.set(x,y,c,Tm.t[sy*B.w+sx])}}return J}
  const cx=ox+(Q.gx||0)+(Q.x||0)/* Q.x＝弾かれ・斬られの横の震え */,fl=boss?(5.5+Math.sin(t*.045)*.5+(Q.gfy||0)):(5+Math.sin(t*.06)*1.2+(Q.gfy||0)),yb=oy-fl*k,U=(x,y)=>[cx+x*k,yb-y*k],ln=Q.gln||0;
  const J={k,c:U(0,18),Q};if(gA<=0&&!(boss&&gAb>0)){J.tip=U(...ghTipU(Q,boss));J.front=U(-9,14);J.hdF=J.tip;J.boots=[[cx+(-4.4+(Q.gbx||0)-.4)*k,oy],[cx+(3.6-.4)*k,oy]];J.bootP=[cx+(-4.4+(Q.gbx||0))*k,oy-((Q.gbl||0)+4)*k];return J}
  const Tb=new Buf(B.w,B.h),Tw=new Buf(B.w,B.h),sh=ghPts(boss?GM_SHAPE:GH_SHAPE,cx,yb,k,t,ln,boss?11:10);
  /* 布：照り返しを持たない（明るいふちを描かない）。下ほど暗い */
  Tb.poly(sh,V.cl[2],V.cl[2],V.cl[1],1);const inB=(x,y)=>Tb.tag(Math.round(x),Math.round(y))===1;
  for(let y=0;y<Tb.h;y++)for(let x=0;x<Tb.w;x++){if(Tb.t[y*Tb.w+x]!==1)continue;const uy=(yb-y)/k;if(uy<9&&((x+y)&1||uy<5))Tb.set(x,y,V.cl[1],1);if(uy>(boss?14:12)&&uy<(boss?27:25)&&((x*3+y*5+(x>>1))%9===0))Tb.set(x,y,V.cl[1],1)}/* ひだ：たてのよどみ（そろえない） */
  for(const[fx,f0,f1]of boss?[[-3.2,10,22],[.4,12,19],[2.4,9,25],[6.1,9,17]]:[[-3.5,1,18],[2.2,0,21]]){for(let y=f0;y<f1;y+=.5){const p=U(fx+Math.sin(y*.4+fx)*.5+(y>20?-ln*.6:0),y);if(inB(p[0],p[1]))Tb.set(p[0],p[1],V.cl[0],1)}}
  /* 紺：モブはすその近くの帯（あせて、とぎれとぎれ）、大ゆうれいは胸の前垂れの切れはし */
  if(!boss){for(let x=-9;x<=9;x+=.5){const yy=3.1+Math.sin(x*.7)*.4,p=U(x,yy),q=U(x,yy+1.2);if(Math.abs(Math.sin(x*2.3+1.1))>.82)continue;for(const[pp,c]of[[p,V.navy[0]],[q,V.navy[1]]])if(inB(pp[0],pp[1]))Tb.set(pp[0],pp[1],c,1);
    if(Math.abs(Math.sin(x*5.1+2))>.93){const g=U(x,yy+.6);if(inB(g[0],g[1]))Tb.set(g[0],g[1],V.thr,1)}}}
  else{const ap=[[-5.2,21.2],[.8,21.4],[1.4,11.2],[.2,8.6],[-1.4,10.2],[-2.6,8.1],[-4.4,9.8],[-5.6,9.4]].map(([x,y])=>U(x-ln*.5,y));const Ta=new Buf(B.w,B.h);Ta.poly(ap,V.navy[1],V.navy[1],V.navy[0],1);
   for(let y=0;y<Ta.h;y++)for(let x=0;x<Ta.w;x++){if(!Ta.c[y*Ta.w+x]||!inB(x,y))continue;const L=Ta.tag(x-1,y)!==1,R=Ta.tag(x+1,y)!==1,ux=(x-cx)/k;Tb.set(x,y,(L||R)&&((x+y)%3)?V.thr:Ta.c[y*Ta.w+x],1)}
   /* 閉じた門の紋：アーチと、まん中の合わせ目。うすい（色をまぜて消えかけ） */const cc=U(-2.2-ln*.5,15.4),gc=mixC(V.thr,V.navy[1],.55);for(let a=0;a<=Math.PI;a+=.35){const x=cc[0]+Math.cos(a)*2.2*k,y=cc[1]-Math.sin(a)*2*k;if(Math.round(a*10)%7)Tb.set(x,y,gc,1)}for(let j=0;j<4;j++)Tb.set(cc[0],cc[1]-2*k+j*1.2*k*.8,gc,1);Tb.set(cc[0]-2.2*k,cc[1]+1,gc,1);Tb.set(cc[0]+2.2*k,cc[1]+1,gc,1)}
  /* 顔の穴：奥は空っぽ。光る目はない。大ゆうれいは奥に兜の十字ののぞき穴が暗く見える。紫の段だけ、目が一つ */
  if(!Q.gnof){const gfd=Q.gfd||0/* T079 うつむく：顔の穴が下へ */,fc=U((boss?-3.6:-3.9)-ln*1.2-gfd*.6,(boss?28.8:28.2)-gfd*2.4),rx=(boss?2.6:2.2)*k,ry=(boss?3.2:3)*k;for(let y=-Math.ceil(ry);y<=ry;y++)for(let x=-Math.ceil(rx);x<=rx;x++){if((x/rx)**2+(y/ry)**2>1)continue;const X=fc[0]+x,Y=fc[1]+y;if(!inB(X,Y))continue;const rim=(x/rx)**2+(y/ry)**2>.6&&x>0;Tb.set(X,Y,rim?V.cl[0]:V.hole,2)}
   if(boss){const cv=mixC(V.hole,V.cl[1],.55);for(let y=-2;y<=2;y++)Tb.set(fc[0]-.3*k,fc[1]+y*k*.8,cv,2);for(let x=-1.6;x<=1;x+=.5)Tb.set(fc[0]+x*k,fc[1]-.4*k,cv,2)}
   if(V.eye){const e=[fc[0]-.6*k,fc[1]-.2*k];Tb.set(e[0],e[1],GHEYE3,2);Tb.set(e[0]-1,e[1],GHEYE3,2)}}
  /* 袖と持ち物：手は見えない。袖の口から竿（大ゆうれいは剣）だけが出ている */
  const{a,h}=ghArm(Q,boss),u=[Math.sin(a),Math.cos(a)],n=[-Math.cos(a),Math.sin(a)],H=U(h[0],h[1]),sho=U(-1.2-ln,boss?24.5:23);
  Tw.thick(sho,H,1.9*k,V.cl[2],V.cl[2],V.cl[1],1);{const m=U(h[0]+.4,h[1]);Tw.set(m[0],m[1],V.hole,2);Tw.set(m[0]+1,m[1],V.hole,2)}
  const at=(d,o)=>U(h[0]+u[0]*d+n[0]*(o||0),h[1]+u[1]*d+n[1]*(o||0));
  if(!boss){let lb=20;const bu=h[1]-u[1]*lb;if(bu<-fl&&u[1]>.2)lb=(h[1]+fl)/u[1];J.butt=at(-lb);Tw.thick(at(-lb),at(21),.75*k,GHWOOD[1],GHWOOD[1],GHWOOD[0],1);
   /* 鉤：竿の先から前へ出て、下へ曲がる */const hk=[at(20.5),at(21.3,1.6),at(20.6,3.1),at(19,3.4),at(18.2,2.6)];for(let i=0;i<hk.length-1;i++)Tw.thick(hk[i],hk[i+1],.6*k,GHIRON[2],GHIRON[2],GHIRON[1],1);
   /* 灯りを下げていた輪：灯りはなく、欠けた鉄の輪だけが揺れる。いつも下へ垂れる */const top=at(20.7,1.1),sw=(Q.gring||0)+Math.sin(t*.09)*.18*(Q.grs==null?1:Q.grs),rc=[top[0]+Math.sin(sw)*3.4*k,Q.gfloor?Math.min(top[1]+Math.cos(sw)*3.4*k,oy-1-2.1*k):top[1]+Math.cos(sw)*3.4*k]/* gfloor＝輪が床に落ちている（ブレイク）。床より下へ行かない */;
   Tw.line(top[0],top[1],lerp(top[0],rc[0],.55),lerp(top[1],rc[1],.55)-1,GHIRON[1],1);for(let b=0;b<Math.PI*2;b+=.18){if(b>.5&&b<1.4)continue;/* 欠け */Tw.set(rc[0]+Math.cos(b+sw)*2.1*k,rc[1]+Math.sin(b+sw)*2.1*k,b>2.6&&b<4.6?GHIRON[1]:GHIRON[2],1)}}
  else{/* 剣：鈍い。刃に照り返しがない */Tw.thick(at(-1.8),at(.6),.8*k,GHIRON[1],GHIRON[1],GHIRON[0],1);Tw.thick(at(.9,-2.6),at(.9,2.6),.7*k,GHIRON[2],GHIRON[2],GHIRON[1],1);
   const b0=at(1.4),b1=at(17.5);Tw.thick(b0,at(15.5),.85*k,GHBLADE[1],GHBLADE[1],GHBLADE[0],1);Tw.line(at(15.5)[0],at(15.5)[1],b1[0],b1[1],GHBLADE[1],1);
   for(let d=4;d<15;d+=3.7)if(d>6&&d<9){const p=at(d,.4);Tw.set(p[0],p[1],GHBLADE[0],1)}/* 刃こぼれ（一つだけ） */}
  /* 大ゆうれいの鉄ぐつ：本物の鉄。すそとのあいだには、何もない */
  const Tf=new Buf(B.w,B.h),Tg=new Buf(B.w,B.h);if(boss){for(const[bx0,lift,dx,TT]of[[-4.4,Q.gbl||0,Q.gbx||0,Tg],[3.6,Q.gbb||0,0,Tf]]){const Tf=TT;const bx=bx0+dx,by=lift,pts=[[bx-3.3,by],[bx-3.5,by+1.3],[bx-2.3,by+2.3],[bx-.8,by+2.5],[bx-.6,by+4],[bx+2.5,by+4],[bx+2.7,by]].map(([x,y])=>[cx+x*k,oy-y*k]);
   Tf.poly(pts,GHIRON[1],GHIRON[1],GHIRON[0],1);const rv=[cx+(bx+1)*k,oy-(by+2.7)*k];Tf.set(rv[0],rv[1],GHIRON[0],1);for(let x=bx-.5;x<=bx+2.4;x+=.5)Tf.set(cx+x*k,oy-(by+3.6)*k,GHIRON[0],1)}}
  /* 黒い段から：すそは黒い糸になり、床（大ゆうれいは鉄ぐつ）へつながる。くらやみだけでつないでいる */
  if(V.thread){const hem=sh.filter(([x,y])=>(yb-y)/k<(boss?7.8:1.2));for(const[j,p]of hem.entries()){if(j%2&&!boss)continue;const x0=p[0],y0=p[1],y1=oy-(boss?2:0);for(let y=y0+1;y<=y1;y++){const x=x0+Math.sin(t*.05+y*.4+j)*.6;Tb.set(x,y,(y+j)%2?'#22142e':'#0c0614',5)}}}
  Tb.outline();Tw.outline();Tf.outline();Tg.outline();
  const lowA=boss?[6,15,.42]:[-2.5,10,.22],af=(x,y)=>{const uy=(yb-y)/k;return gA*Math.min(1,lerp(lowA[2],1,Math.max(0,(uy-lowA[0])/(lowA[1]-lowA[0]))))};
  ghComp(B,Tf,()=>gAb);ghComp(B,Tb,af);ghComp(B,Tg,()=>gAb);/* 前の鉄ぐつは、上げると布の前に出る */if(!Q.gnoW)ghComp(B,Tw,()=>gA)/* gnoW＝撃破で手を離した（竿・剣は別に描く） */;
  J.tip=U(...ghTipU(Q,boss));J.front=U(boss?-9.5:-8.5,14);J.hdF=U(-4,28);J.boots=[[cx+(-4.4+(Q.gbx||0)-.4)*k,oy],[cx+(3.6-.4)*k,oy]];J.bootP=[cx+(-4.4+(Q.gbx||0))*k,oy-((Q.gbl||0)+4)*k];return J}
 const ghE=v=>v<=0?0:v>=1?1:v*v*(3-2*v),ghR=(t,a,b)=>ghE((t-a)/(b-a));
 /* 緩急の曲線：ghO＝すばやく出て、ゆっくり止まる。ghI＝ゆっくり出て、最後に一気に（動の一瞬） */
 const ghC=v=>v<=0?0:v>=1?1:v,ghO=(t,a,b)=>1-Math.pow(1-ghC((t-a)/(b-a)),3),ghI=(t,a,b)=>Math.pow(ghC((t-a)/(b-a)),3);
 /* 打つ・踏む：ゆっくり持ち上げ、上で一瞬止め、1Fで落とす（「コツ」と鳴る瞬間だけが速い） */
 const ghTapV=(t,T)=>t>=T-9&&t<T-2?ghO(t,T-9,T-3):t>=T-2&&t<T?1:0;
 const ghIdlePP=(Q,t)=>{const T0=t%140;Q.gl=T0>=60&&T0<118?ghO(T0,60,66)*(1-ghR(T0,98,118)):0;/* 暗がりへ、すっと竿を突き出し（6F）、じっとのぞき、あきらめてゆっくり下ろす（20F） */Q.gln=Q.gl*.5;Q.gring=Q.gl*-.3};
 const gmIdlePP=(Q,t)=>{const T0=t%130;/* 見回りの癖：その場で、鉄ぐつを片方ずつ小さく踏む（音はしない） */Q.gbl=ghTapV(T0,84)*1.4;Q.gbb=ghTapV(T0,110)*1.4};
 /* ---- 資料集から（ここまで） ---- */
 /* 絵の大きさ：竿を突き出す・振り上げる所まで入る幅と高さ。床は絵の下のはし（GHFL）。浮いているので床には何も描かない */
 const GHW=96,GHHH=72,GHFL=GHHH,GHOX=(GHW>>1)+6,GHS={k:1,pose:{}},GMS={k:1.25,pose:{}};
 const isGH=e=>!!e&&e.kind==='ghost'&&e.key!=='ghostM',isGM=e=>!!e&&e.kind==='ghost'&&e.key==='ghostM';
 /* 立ち絵（gh_idle・gm_idle）：モブは140Fごとに竿を暗がりへ突き出してのぞく、大ゆうれいは130Fごとに鉄ぐつを片方ずつ小さく踏む。浮いて揺れる上下は ghFig が自分で持つ（still） */
 /* 足音のあと斬る（gh_step・gm_step。T165）。時刻はゲームの撃から決める：床を打つ（ghTaps。合図より前）→ 最後に打って10F止まり4Fで消える →
    見えないまま足音（合図＋拍×1..N）→ 次の拍で、主人公の前に振り上げた構えで現れる（A）→ 次の拍で振り下ろす（当たり H）。残心8F、ゆっくり戻り、その場で消えて、もとの所に現れる */
 function ghPlan(s,boss){const B=s.bf||18,N=s.bn||2,S=[],X=[],ax=HX+(boss?P.posGhostM:P.posGhost);for(let i=0;i<N;i++){S.push(s.cue+B*(i+1));X.push(ax+(N-1-i)*GSTEP)}
  const TP=ghTaps(s),f0=TP[N-1]+10;return{s,S,X,TP,A:s.cue+B*(N+1),H:s.impact,f0,f1:f0+4,ax,len:s.impact+56}}
 /* 資料集の ghStepPP を、ゲームの時刻に置きかえたもの（横の位置は gx でなく画面の sdx で動かす）。主人公の前にいる間は true */
 function ghAtkPP(Q,D,T,boss){Q.gA=1;
  if(T<D.f0){Q.gl=0;Q.gln=0;Q.gbl=0;Q.gbb=0;for(let i=0;i<D.TP.length;i++){const v=ghTapV(T,D.TP[i]);if(v>0){if(boss){if(i%2)Q.gbb=v*2.6;else Q.gbl=v*2.6}else Q.gtap=v*1.15}}}
  if(T>=D.f0&&T<D.A){Q.gA=1-ghR(T,D.f0,D.f1);Q.gl=0;Q.gbl=0;Q.gbb=0}
  if(T>=D.A&&T<D.H+30){Q.gl=0;Q.gbl=0;Q.gbb=0;
   /* 現れたときには、もう構えている（2Fで濃くなる）。振り上げたまま、さらに少しだけ引きしぼって止まる（静） */
   const w=ghO(T,D.A,D.H-6);Q.gA=ghO(T,D.A,D.A+2);Q.gr=1+.16*w;Q.gfy=1.1*w;Q.gln=.22*w;
   /* 3Fで振り下ろす（動）。当たりのあと8Fは振り切った形で止まり（残心）、それからゆっくり戻る */
   if(T>=D.H-3){const v=T<D.H?ghI(T,D.H-3,D.H):1;Q.gr=1.16-.16*v;Q.gs=T<D.H?v:T<D.H+2?1.1:1;Q.gfy=1.1-1.6*v;Q.gln=.22-.72*v}
   if(T>=D.H+10){const v=ghR(T,D.H+10,D.H+28);Q.gs=1-v;Q.gr=1-v;Q.gfy=-.5*(1-v);Q.gln=-.5*(1-v)}}
  if(T>=D.H+30&&T<D.len){if(T<D.H+40)Q.gA=1-ghR(T,D.H+30,D.H+40);else Q.gA=ghR(T,D.H+42,D.H+54)}
  return T>=D.A&&T<D.H+40}
 /* 重い踏みこみ（gm_stomp。大ゆうれいだけ。T125）：資料集の gmStompPP を、ゲームの撃の時刻に置きかえたもの。C＝鉄ぐつが上がりきって止まる（合図）、H＝当たり（番の始まりから数える）。
    前へすべって寄る分（gx、資料集は −34）は、主人公の前【重い踏みこみで踏み下ろす位置】までの画面の距離に読みかえる（sdx） */
 function gmStompPP(Q,t,C,H,T0){gmIdlePP(Q,T0);const fw=-34;Q.gx=0;
  if(t>=6&&t<H+22){Q.gx=fw*ghO(t,6,14);Q.gbb=0;/* 前へは、すべるように一気に寄る（8F） */
   /* 鉄ぐつを高く上げる（見える）。体はうしろへ反って、重さを鉄ぐつへ乗せる。上げきる所で少し上へ行きすぎ、戻って止まる */
   const up=ghR(t,10,C-2),ov=t>=C-2&&t<C+4?Math.sin(ghC((t-C+2)/6)*Math.PI)*1.2:0;Q.gback=up;Q.gbl=up*12+ov;Q.gbx=-up*4.6;Q.gln=.4*up;Q.gfy=up*3.2+ov*.3;
   if(t>=C+4&&t<H-2){const v=(t-C-4)/(H-6-C);Q.gbl=12-.8*v;Q.gfy=3.2-.3*v}/* 予兆の間は、ほとんど動かない。ごくわずかに沈むだけ（静） */
   {const BF=gmStBeatF(),d=t-C,k=Math.floor(d/BF),u=d-k*BF;if(d>=BF&&k<gmStBeats()&&u<8){const j=Math.sin(u/8*Math.PI);Q.gbl-=P.ghStompJolt*j;Q.gfy-=.3*P.ghStompJolt*j}}/* 二つめからのきしみの拍ごとに、上げた鉄ぐつが重さでがくっと沈んで戻る（T238。体で拍を見せる。一つめは上げきりの行きすぎが拍になる） */
   if(t>=H-5&&t<H-2){const v=ghO(t,H-5,H-2);Q.gbl+=1.4*v;Q.gfy+=.5*v}/* 落とす直前に、もうひと引き */
   if(t>=H-2&&t<H){const v=ghI(t,H-2,H);Q.gbl=12.6*(1-v);Q.gbx=-4.6-2*v;Q.gln=.4-1.1*v;Q.gfy=3.4-4.8*v}/* 2Fで踏み下ろす（動） */
   if(t>=H){Q.gbl=0;Q.gbx=-6.6;Q.gback=1;const v=t<H+8?0:ghR(t,H+8,H+22);Q.gln=-.7*(1-v);Q.gfy=-1.4*(1-v)}}/* 踏んだ形で8F止まり（重さが床へ抜ける）、ゆっくり起きる */
  if(t>=H+22&&t<(H+58)){const v=ghR(t,H+22,H+50);Q.gx=fw*(1-v);Q.gbx=-6.6*(1-v);Q.gback=1-v;Q.gbl=Math.sin(v*Math.PI*3)*.9*(1-v)}}
 /* 床のゆれ：「ゴン」。低い大きな弧と、床を主人公の方へ走る土ぼこり（画面に描く。資料集の gmShock） */
 function gmShockPx(x,d){if(d<0||d>=16)return;const r=4+d*1.6;for(let a=-1.1;a<=1.1;a+=.16){if((Math.round(a*10)+d)%3===0)continue;px(x-Math.sin(a)*r,FLOOR-2-Math.cos(a)*r*.6,d<6?GHSND[0]:GHSND[1],4)}
  for(let j=0;j<7;j++){const s=j<4?-1:1,xx=x+s*(3+j*2+d*(s<0?1.6:.8)),yy=FLOOR-1-((j*5)%3)*(d<5?1:.5);if(d<12)px(xx,yy,j%2?GHDUST[0]:GHDUST[1],5)}
  if(d<10)floorPx(()=>{for(let i=0;i<5;i++)px(x-4-i-d,FLOOR,'#1e1a22')})}
 function gmStPlan(s){return{s,st:true,C:s.cue-s.start,H:s.impact-s.start,len:s.impact+58,ax:HX+P.posGhostMStomp}}
 /* いまの姿勢。R は骨組みの覚え（st）。番の技は、番のはじめに撃から段取り（pl）を作り、番が終わっても戻りきるまで続ける（つぎの行動が始まったら立ちへ） */
 function ghPose(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;const boss=isGM(e),Q={};(boss?gmIdlePP:ghIdlePP)(Q,t);
  /* 撃破（T167）：倒されたその場で、資料集の撃破の長さに写した時間で崩れる。始めの4Fは、倒された瞬間の形からまぜる */
  if(G.ko){R.pl=null;R.sdx=0;R.enterT=R.boredT=null;R.key='ko';if(!R.koFrom)R.koFrom=ghFull(R.posture||Q);let o=R.koFrom;R.downT=null;
   if(G.ko.down0!=null){const S=boss?110:96,td=R.downT=Math.min(S,Math.round(Math.max(0,koDownD()||0)*S/downLen(e)));o=ghDownPose(td,boss);if(td<4){const F=Object.assign({},R.koFrom);ghBl(F,o,ease.out(cl01(td/4)));o=F}}
   R.posture=o;return o}
  R.koFrom=null;R.downT=null;
  /* 出現（T167） */
  if(G.state==='enter'&&G.enter&&G.enter.rig){const te=R.enterT=G.enter.t,E=ghEnterPose(te,boss);ghBl(E,ghFull(Q),cl01((te-(GH_ENTER_LEN-16))/16));R.pl=null;R.sdx=0;R.key='enter';R.posture=E;return E}
  R.enterT=null;
  if(G.state==='enemy'&&G.en===e&&G.strikes&&R.ghL!==G.strikes){R.ghL=G.strikes;const s=G.strikes.find(q=>q.mv==='step'&&!q.fake),sm=boss&&G.strikes.find(q=>q.mv==='stomp'&&!q.fake);R.pl=s?ghPlan(s,boss):sm?gmStPlan(sm):null}
  const inTurn=G.state==='enemy'&&G.en===e&&R.ghL===G.strikes;if(inTurn)R.base=t-G.et;
  let D=R.pl,key='idle',at=false;const T=D?t-R.base:0;
  if(D&&(D.s.cx||(!inTurn&&G.state!=='cmd')||T>=D.len)){/* 戻りきる前に次の行動が始まったら、持ち場で8Fかけて濃くなる（T166） */if(T<D.len&&T>=D.s.start)R.inAt=t;R.pl=D=null}
  if(D&&D.st){if(T>=D.s.start){key='stomp';gmStompPP(Q,T-D.s.start,D.C,D.H,t)}R.sdx=Math.round((Q.gx||0)/-34*(D.ax-ENX(e)));Q.gx=0}
  else{if(D&&T>=D.s.start){key='atk';at=ghAtkPP(Q,D,T,boss)}
  /* 主人公の前へは、画面の上で動かす（覚えの sdx） */R.sdx=at?Math.round(D.ax-ENX(e)):0}/* ひまなとき（T167） */R.boredT=null;if(key==='idle'&&!e.broken&&G.bored&&G.state==='cmd'&&e===G.en&&t-G.bored.at<GH_BORED_LEN){const tb=R.boredT=t-G.bored.at;ghBl(Q,ghBoredPose(tb,boss),Math.min(cl01(tb/10),cl01((GH_BORED_LEN-tb)/12)));key='bored'}
  if(key==='idle'&&R.inAt!=null&&t-R.inAt<8)Q.gA=(Q.gA==null?1:Q.gA)*cl01((t-R.inAt)/8);ghReact(e,R,Q,key,boss,inTurn,t);R.key=key;R.T=T;R.posture=Q;return Q}
 /* ---- パリィされ・ブレイク・やられ（T166）：design/v2/ghost.js の gh_pry・gm_pry・gm_pry2・gh_brk・gh_rec・gm_brk・gm_rec・gh_hurt・gm_hurt ----
    パリィされ（どの技も一撃なので大だけ）：弾かれた瞬間の姿勢から、モブは鉤がうしろへ流れてのけぞって浮き、大ゆうれいは剣先が下のままうしろへ流れる。
    重い踏みこみは、鉄ぐつを床から上げずにうしろへ滑り、布だけ大きく反る（上げると踏みこみの構えに見える）。そのあとは技の段取りのまま、消えて持ち場に戻る（踏みこみは、すべって戻る）。
    ブレイク：止まりの4F後から16Fで、モブはすそが床まで沈み鉤が前の床につく、大ゆうれいは布が鉄ぐつの上まで沈んですき間が閉じ、剣が床に寝る。
    立て直し：ブレイクが解けたとき（主人公の斬りかかりが終わった時）、6Fで一気に浮き上がる（少し行き過ぎて戻る）。
    濃さ（gA）は技の段取りが持つので、どの形にも入れない。資料集のブレイクの gx −6 は、カードの立ち位置なのでゲームでは使わない */
 const GH_REST={gx:0,gl:0,gln:0,gr:0,gs:0,gtap:0,gfy:0,gring:0,gchk:0,gdrop:0,gfl:0,gbl:0,gbb:0,gbx:0,gback:0,grs:1,gfloor:0},GH_SNAP=6;
 const ghKitM=Q=>({gs:0,gr:0,gfl:1.1,gl:0,gtap:0,gln:-1.15,gfy:(Q.gfy||0)+5.5,gx:(Q.gx||0)+13,gring:1.3}),
  ghKitB=Q=>({gs:0,gr:0,gfl:1.1,gl:0,gln:-1.1,gfy:(Q.gfy||0)+3.5,gx:(Q.gx||0)+10}),
  ghKitS=Q=>({gbl:0,gbx:2.5,gbb:0,gback:0,gfl:1,gln:-1.4,gfy:(Q.gfy||0)+3,gx:(Q.gx||0)+10});
 const GH_BRK_M=t=>Object.assign({},GH_REST,{gfy:-4.4+Math.sin(t*.06)*.3,gln:.32+Math.sin(t*.045)*.03,gdrop:1,grs:0,gfloor:1,gring:.9}),
  GH_BRK_B=t=>Object.assign({},GH_REST,{gfy:-4.6+Math.sin(t*.05)*.25,gln:.8+Math.sin(t*.04)*.03,gdrop:1,gfd:1.3});
 const ghDv=k=>k==='grs'?1:0,ghBl=(Q,T,w)=>{if(w<=0)return;for(const k in T){if(typeof T[k]!=='number')continue;const a=Q[k]==null?ghDv(k):Q[k];Q[k]=a+(T[k]-a)*w}};
 function ghReact(e,R,Q,key,boss,inTurn,t){R.rx=R.rx||[];R.hurt=R.hurt||[];R.seen=R.seen||new WeakSet();
  const brk=!!e.broken;if(R.brk&&!brk&&!G.ko)R.recAt=t;if(!R.brk&&brk)R.brkAt=t;R.brk=brk;const BRK=boss?GH_BRK_B:GH_BRK_M;
  /* 立て直し（gh_rec・gm_rec）：崩れた形から、いつもの形へ一気に */
  const rd=!brk&&R.recAt!=null?t-R.recAt:-1;if(rd>=0&&rd<GH_SNAP){const A=R.recFrom||BRK(t),u=ease.back(cl01(rd/GH_SNAP));for(const k in A){if(typeof A[k]!=='number')continue;const b=Q[k]==null?ghDv(k):Q[k];Q[k]=A[k]+(b-A[k])*u}}
  /* パリィされ（大だけ） */
  if(inTurn)for(const q of G.strikes){if(q.done&&q.res==='parry'&&!q.cx&&!q.fake&&!R.seen.has(q)){R.seen.add(q);const st=q.mv==='stomp';R.rx.push({at:t-Math.max(0,G.et-q.impact),kind:'b',st,T:(st?ghKitS:boss?ghKitB:ghKitM)(Q)})}}
  R.rx=R.rx.filter(r=>t-r.at<STOP+70);
  for(const r of R.rx){const d=t-r.at;ghBl(Q,r.T,brk&&d>=STOP?1:pryW(r,d));if(d>=0&&d<STOP)Q.gx=(Q.gx||0)+((t&1)?1:-1)*2*(1-d/STOP)}
  /* ブレイク（gh_brk・gm_brk） */
  if(brk){const r=R.rx.length?R.rx[R.rx.length-1]:null,T0=r?r.at+STOP+4:(R.brkAt||t),u=ease.io(cl01((t-T0)/16));if(u>0)ghBl(Q,BRK(t),u)}
  /* やられ（gh_hurt・gm_hurt）。ブレイク中は gh_rec・gm_rec の押され方。まほうで受けたら gh_mhurt・gm_mhurt（T175。ブレイク中は、ふつうのやられ） */
  if(e.hurt>0&&!R.lastHurt&&G.state!=='enemy'){const pv=R.hurt[R.hurt.length-1],two=!!pv&&!pv.mag&&t-pv.at<30,mag=!!(G.act&&G.act.n===2);R.hurt.push({at:t,two,mag,lv:mag?G.act.lv:0,brk})}R.lastHurt=e.hurt;
  R.hurt=R.hurt.filter(h=>t-h.at<(h.mag?GH_MH_LEN:40));R.mag=null;
  {let A=0,Bk=0;for(const h of R.hurt){const d=t-h.at;if(h.mag&&!h.brk&&!brk){if(d>=0&&d<GH_MH_LEN){ghMagPP(Q,d,boss,t);R.mag={d,lv:h.lv,at:t}}continue}if(d>=0&&d<6)Q.gx=(Q.gx||0)+((t&1)?1:-1)*1.6*(1-d/6);if(h.two)Bk=Math.max(Bk,kb(d,h.brk?8:9));else A=Math.max(A,kb(d,6))}
   const m=Math.max(A,Bk);if(m>0){Q.gx=Q.gx||0;Q.gln=Q.gln||0;Q.gfy=Q.gfy||0;
    if(brk){Q.gx+=(boss?1:1.5)*A+(boss?2:2.5)*Bk;Q.gln-=(boss?.12:.15)*m}
    else if(boss){Q.gbl=0;Q.gbb=0;Q.gln=Q.gln*(1-m)-.22*A-.35*Bk;Q.gx+=2*A+4*Bk;Q.gfy+=.6*A+1.2*Bk}
    else{Q.gl=0;Q.gln=Q.gln*(1-m)-.3*A-.45*Bk;Q.gx+=3*A+6*Bk;Q.gfy+=1*A+2*Bk;Q.gring=(Q.gring||0)*(1-m)+.6*A+1*Bk;Q.gr=.25*Bk}}}
  if(brk)R.recFrom=Object.assign({},Q)}
 /* 弾かれた鉄が「カン」：灰色の小さな弧（光らない）。斬られた布のすき間（中は空っぽ）。大ゆうれいは鉄ぐつが床をこすって土ぼこり */
 function ghSlit(B,J,d,up,boss){if(d<0||d>=24||!J.front)return;const V=(boss?GMV:GHV)[J.Q.tint]||GHV.n,c=add(J.front,[(boss?7:6)*J.k,(up?-5:-1)*J.k]),L=(boss?10:8)*J.k*(d<8?1:1-(d-8)/16),dx=up?.6:-.6;
  for(let i=-L/2;i<=L/2;i+=.5){const x=c[0]+i*dx,y=c[1]+i*.8,w=Math.abs(i)<L/2-1.5?2:1;for(let q=0;q<w;q++){const tg=B.tag(Math.round(x+q),Math.round(y));if(tg===1||tg===2)B.set(x+q,y,V.hole,4)}const g=B.tag(Math.round(x+w),Math.round(y));if(g===1||g===2)B.set(x+w,y,V.cl[0],4)}}
 function ghRxFx(B,J,R,boss,t){for(const r of R.rx||[]){const d=t-r.at-STOP;
   if(r.st){if(d>=0&&d<10&&J.bootP)for(let a=-1.2;a<=1.2;a+=.24)B.set(J.bootP[0]+2+Math.cos(a)*(4+d),J.bootP[1]-Math.sin(a)*(3+d)*.7,d<5?GHSND[0]:GHSND[1],4)}
   else{const p=J.tip;if(d>=0&&d<8&&p)for(let a=-1;a<=1;a+=.25)B.set(p[0]+Math.cos(a)*(3+d),p[1]-Math.sin(a)*(3+d)*.8,d<4?GHSND[0]:GHSND[1],4)}}
  for(const h of R.hurt||[]){const d=t-h.at;if(h.mag&&!h.brk)continue;ghSlit(B,J,d,h.two,boss);if(boss&&!h.brk&&d>=0&&d<10&&J.boots)for(const p of J.boots)for(let j=0;j<4;j++)B.set(p[0]+6+j*2+d*.5,GHFL-1-((j+d)%2),d<5?GHDUST[0]:GHDUST[1],5)}}
 /* 床を打つ輪（モブは石突き、大ゆうれいは鉄ぐつ。資料集の fx） */
 /* ---- まほうのやられ（T175）：design/v2/ghost.js の gh_mhurt・gm_mhurt ----
    光を持たない者は、光を受けると布が上から透けて、中に何もないことが見える。当たった瞬間に布ぜんぶが白く光り、上から下へ7Fで透け、透けたまま止まって、下から8Fで閉じる。
    モブは、光に押されて沈んでのけぞり、灯りのない輪が一瞬だけ光を受けて灯ったように見えて、すぐ消える。閉じたあと、ゆっくり浮き上がる。
    大ゆうれいは、透けた布のなかで紺の前垂れと鉄ぐつだけが影になり、このときだけ鉄ぐつの下に短い影が床に落ちる。閉じたところで、鉄ぐつごと床をこすって下がる。
    資料集のカードの当たり（22F）を、ゲームで傷が入った時にそろえた。頭上のすき間・光の一筋・足元の魔法陣は、ゲームでは主人公のまほうの絵が来るので描かない（夜のコウモリ・鉄の守り手と同じ）。
    光の色は主人公のまほうの色（合図の4色は使わない。夜のコウモリと同じ色の組。→ 仮）。床に落ちる光は、床の線の下なので画面に描く（ghMagPool） */
 const GH_MS=4,GH_SW=7,GH_HO=GH_MS+12,GH_CLS=8,GH_MCE=GH_HO+GH_CLS/* 布が閉じきる */,GH_MH_LEN=98/* 資料集の120Fから、当たりまでの22Fを引いた長さ */,GH_SIL='#09070d';
 const GHMCOL=[['#7fe3ff','#e8fbff'],['#7fe3ff','#e8fbff'],['#ffe14a','#fff8d0'],['#ff9a3a','#fff3b0']]/* 段の色（T083 で 1 ひかり・2 かみなり・3 ほのお） */;
 function ghMagPP(Q,d,boss,t){if(d<GH_MS)Q.x=(Q.x||0)+((t&1)?1:-1)*(boss?.8:1.2)*(1-d/GH_MS);/* 止めの震え */
  /* 上から押されて沈み、のけぞる（光に弱い）。透けているあいだは、そのまま止まる */
  const s=ghO(d,0,GH_MS),r=d<GH_MCE?0:ghR(d,GH_MCE,GH_MCE+(boss?30:26)),w=s*(1-r);Q.gl=(Q.gl||0)*(1-w);
  if(!boss){Q.gfy=(Q.gfy||0)-3.2*w+(d>=GH_MCE&&d<GH_MCE+26?Math.sin((d-GH_MCE)/26*Math.PI)*.8:0);Q.gln=(Q.gln||0)*(1-w)-.45*w;Q.gring=(Q.gring||0)*(1-w)+(1.1*s-Math.sin(Math.max(0,d-GH_MS)*.25)*.5*s)*(1-r);Q.grs=(Q.grs==null?1:Q.grs)*(1-.8*w)}
  else{Q.gfy=(Q.gfy||0)-1.6*w;Q.gln=(Q.gln||0)*(1-w)-.32*w;/* 閉じたところで、鉄ぐつごと床をこすって下がり、ゆっくり持ち場へ戻る */const b=d<GH_MCE?0:d<GH_MCE+6?ghO(d,GH_MCE,GH_MCE+6):1-ghR(d,GH_MCE+20,GH_MCE+56);Q.gx=(Q.gx||0)+5*b}}
 function ghMagFx(B,J,R,boss,t,S){const d=R.mag.d,COL=GHMCOL[R.mag.lv]||GHMCOL[3],Q=J.Q,k=J.k,V=(boss?GMV:GHV)[Q.tint]||GHV.n,W=B.w;R.magPool=null;
  if(boss&&J.boots){const e=d-GH_MCE;if(e>=0&&e<10)for(const p of J.boots)for(let j=0;j<4;j++)B.set(p[0]+6+j*2+e*.5,GHFL-1-((j+e)%2),e<5?GHDUST[0]:GHDUST[1],5)}/* 鉄ぐつごと床をこすって下がる：土ぼこり */
  if(d<0||d>=GH_MCE)return;
  /* 布だけの型（竿・剣・鉄ぐつを除く）。B の画素がこの型と同じ所だけが布 */
  const Tm=new Buf(W,B.h);ghFig(Tm,GHOX,GHFL,S,Object.assign({},Q,{gnoW:1,gAb:0}),t,boss);
  /* 袖も布：竿・剣ごと描いた型から、布の色の所だけを足す */const Tw2=new Buf(W,B.h);ghFig(Tw2,GHOX,GHFL,S,Object.assign({},Q,{gAb:0}),t,boss);const CLC=new Set([...V.cl,V.hole]);
  for(let i=0;i<Tw2.c.length;i++)if(!Tm.c[i]&&Tw2.c[i]&&CLC.has(Tw2.c[i])){Tm.c[i]=Tw2.c[i];Tm.t[i]=Tw2.t[i]}
  let y0=1e9,y1=-1;for(let i=0;i<Tm.c.length;i++){if(!Tm.c[i]||Tm.t[i]===5)continue;const y=(i/W)|0;if(y<y0)y0=y;if(y>y1)y1=y}
  const ys=d<2?y1+1:lerp(y0,y1+1,Math.min(1,(d-1)/GH_SW))/* 上から透けていく境目 */,cl=d<GH_HO?1:1-(d-GH_HO)/GH_CLS/* 閉じる：下から点々と戻る */,full=d>=1+GH_SW;
  const NV=boss?new Set([V.navy[0],V.navy[1],V.thr,mixC(V.thr,V.navy[1],.55)]):null,silP=[];
  for(let i=0;i<Tm.c.length;i++){const c=Tm.c[i];if(!c||B.c[i]!==c||Tm.t[i]===5)continue;const x=i%W,y=(i/W)|0;if(c===GHEYE3)continue;/* 紫の段の目は、くらやみのもの。透けない */
   if(d<2){B.c[i]=Tm.t[i]===3?COL[1]:'#ffffff';continue}/* 当たった瞬間：布ぜんぶが白く */
   if(y>=ys||(cl<1&&ghH(x,y)>cl*(.4+.6*(y-y0)/(y1-y0+1))))continue;
   if(NV&&NV.has(c)){B.c[i]=GH_SIL;silP.push(i);continue}/* 紺の前垂れ：光の中で、影になって残る */
   if(Tm.t[i]===3){B.c[i]=y>=ys-2?'#ffffff':COL[1];continue}/* ふち：光が布の形だけを縁どる */
   if(((x*3+y*5)%7)===0||y>=ys-1){B.c[i]=COL[0];continue}B.c[i]=0;B.t[i]=0}/* 中：何もない（向こうが見える） */
  for(const i of silP)if(B.c[i]===GH_SIL&&[i-1,i+1,i-W,i+W].some(j=>B.c[j]!==GH_SIL&&B.c[j]!==COL[0]))B.c[i]=COL[0];/* 前垂れのふち：うしろから光を受けて細く光る */
  /* 大ゆうれいの鉄ぐつ：光の中で影になる（上のふちだけ光る）。光は布を通りぬけて床に落ち、鉄ぐつの所だけ影が抜ける。モブの下には影ができない（何もない） */
  const shd=[];if(boss&&full){const Tb2=new Buf(W,B.h);ghFig(Tb2,GHOX,GHFL,S,Object.assign({},Q,{gA:0,gAb:1}),t,boss);
   for(let i=0;i<Tb2.c.length;i++){const c=Tb2.c[i];if(!c||B.c[i]!==c)continue;const x=i%W,y=(i/W)|0;if(cl<1&&ghH(x+7,y)>cl)continue;B.c[i]=Tb2.t[i]===3&&!Tb2.c[i-W]?COL[0]:Tb2.t[i]===3?'#0a080e':GH_SIL;if(y>=GHFL-1)shd.push(x)}}
  if(full&&cl>.3)R.magPool={at:R.mag.at,pc:J.c[0]+(boss?.5:1)*k,pw:(boss?19:11)*k*Math.min(1,(d-1-GH_SW+2)/3),shd,cl,COL};
  if(!boss){/* 灯りのない輪：一瞬だけ光を受けて、灯ったように見えて、すぐ消える */
   const g=d<3?0:d<5?(d-3)/2:d<10?1:Math.max(0,1-(d-10)/5);if(g<=0)return;
   const{a,h}=ghArm(Q,false),u=[Math.sin(a),Math.cos(a)],n=[-Math.cos(a),Math.sin(a)],c0=GHOX+(Q.gx||0)+(Q.x||0),fl=5+Math.sin(t*.06)*1.2+(Q.gfy||0),yb=GHFL-fl*k,U=(x,y)=>[c0+x*k,yb-y*k];
   const tp=U(h[0]+u[0]*20.7+n[0]*1.1,h[1]+u[1]*20.7+n[1]*1.1),sw=(Q.gring||0)+Math.sin(t*.09)*.18*(Q.grs==null?1:Q.grs),rc=[tp[0]+Math.sin(sw)*3.4*k,tp[1]+Math.cos(sw)*3.4*k];
   for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const r=Math.hypot(x,y),X=Math.round(rc[0]+x),Y=Math.round(rc[1]+y),i=Y*W+X;if(X<0||X>=W||i<0||i>=B.c.length)continue;
    if(r<=2.8*k&&(B.c[i]===GHIRON[1]||B.c[i]===GHIRON[2]))B.c[i]=g>.6?'#ffffff':COL[1];else if(r<1.4&&g>.5)B.set(X,Y,(X+Y)&1?COL[1]:COL[0],4);else if(r>3.2&&r<4.2&&g>.3&&ghH(X,Y+t)<.35*g)B.set(X,Y,COL[0],4)}}}
 /* 床に落ちる光（床の線の下の2段）：画面に描く。大ゆうれいは鉄ぐつの所だけ影 */
 function ghMagPool(e,x,y){const R=st(e),M=R.magPool;if(!M||!R.mag||M.at!==R.mag.at)return;floorPx(()=>{for(let yy=1;yy<=2;yy++)for(let bx=Math.round(M.pc-M.pw);bx<=M.pc+M.pw;bx++){const q=1-Math.abs(bx-M.pc)/M.pw,p=scr([bx,GHFL],x,y,GHW,GHHH);
  if(M.shd.includes(bx)){px(p.x,p.y-1+yy,'#0a080e');continue}if(((bx+yy)&1)&&ghH(bx,yy)<(yy===1?1.3:.7)*Math.sqrt(q)*M.cl)px(p.x,p.y-1+yy,yy===1&&q>.6?M.COL[1]:M.COL[0])}})}
 /* ---- 出現・ひまなとき・撃破（T167）：design/v2/ghost.js の gh_enter・gm_enter・gh_bored・gm_bored・gh_down・gm_down ----
    出現：モブは暗がりの右からすべってきて（濃くなりながら）、竿をかかげてのぞき、主人公に気づいて輪が止まり、竿を下ろす（150F）。
      大ゆうれいは、空の鉄ぐつが先に立っていて、上の暗がりから布が下りてくる（150F）。終わりの16Fで、いつもの立ち（息）へつなぐ。
    ひまなとき：モブは灯りのない輪を顔の前へ寄せて二度ゆすり、あきらめて下ろす。大ゆうれいは足もとをのぞきこむ（どちらも160F）。始めの10Fと終わりの12Fで、いつもの立ちとまぜる。
    撃破：モブは布がつぶれ、竿が前へ倒れ、欠けた輪が落ちて「コツ」と転がる（96F）。大ゆうれいは剣が倒れて「ガラン」、布が鉄ぐつへ吸いこまれる（110F）。
      資料集は輪・鉄ぐつを残して終わるが、床に残さない決まり（T167）なので、最後の16Fでほどけて消える（→ 仮）。撃破の時間は、資料集の長さを、ゲームの撃破の長さに合わせて写す（ほかの敵と同じ）。
      閃光は資料集のかけらの時刻（10F）、芯のかけらは ko2.js の KOMAT.gh・KOMAT.gm。技の途中で倒されたときは、その場で崩れる（ゲームの撃破の位置が、そのときの体の位置なので） ---- */
 const GH_ENTER_LEN=150,GH_BORED_LEN=160,GH_FLASH=10,GH_FLASH_Y=16,GH_GONE=16;
 const KOGH={frag:['#3c4357','#2b3042','#4e566c','#1a1c28'],smoke:['#1a1c28','#2b3042']},KOGM={frag:['#3c4357','#22305a','#4e566c','#1a1c28'],smoke:['#1a1c28','#2b3042']};
 const ghH=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
 const ghFull=Q=>Object.assign({gA:1},Q,{gAb:Q.gAb==null?(Q.gA==null?1:Q.gA):Q.gAb})/* まぜるときの濃さの初め（立ちは gA を持たない＝1） */;
 function ghEnterPose(te,boss){const Q=Object.assign({},GH_REST);
  if(!boss){const GL=30,PK=44,FD=74,LW=[104,128];Q.gA=ghO(te,0,18);Q.gx=30*(1-ghO(te,0,GL));
   const pk=te<PK?0:te<LW[0]?ghO(te,PK,PK+6):1-ghR(te,LW[0],LW[1]);Q.gl=pk;Q.gln=pk*.5;Q.gring=pk*-.3;
   if(te>=FD&&te<LW[0]+6){const j=te<FD+3?ghO(te,FD,FD+3):1-ghR(te,FD+3,FD+16);Q.gfy+=1.6*j;Q.gring+=-.7*j*Math.max(0,1-(te-FD)/10);Q.grs=0;Q.gln+=.12*ghO(te,FD,FD+4)}}
  else{const B0=24,DN=58;Q.gAb=1;Q.gA=ghR(te,B0,B0+16);Q.gfy=te<B0?18:18*(1-ghO(te,B0,DN));if(te>=DN&&te<DN+10)Q.gfy-=Math.sin((te-DN)/10*Math.PI)*.9}
  return Q}
 function ghBoredPose(tb,boss){const Q=Object.assign({},GH_REST);
  if(!boss){const UP=[20,30],SH1=[40,56],SH2=[74,84],DW=[106,130];const c=tb<UP[0]?0:tb<DW[0]?ghO(tb,UP[0],UP[1]):1-ghR(tb,DW[0],DW[1]);Q.gchk=c;Q.gln=.4*c;Q.gfy=1.8*c;Q.grs=1-c*.85;
   if(tb>=SH1[0]&&tb<SH1[1])Q.gring=Math.sin((tb-SH1[0])*.9)*.5*(1-(tb-SH1[0])/(SH1[1]-SH1[0]));if(tb>=SH2[0]&&tb<SH2[1])Q.gring=Math.sin((tb-SH2[0])*.9)*.3*(1-(tb-SH2[0])/(SH2[1]-SH2[0]));
   if(tb>=DW[0]&&tb<DW[1]+16)Q.gfy+=-.7*Math.sin(ghC((tb-DW[0])/(DW[1]+16-DW[0]))*Math.PI)}
  else{const UP=[22,36],DW=[92,120];const c=tb<UP[0]?0:tb<DW[0]?ghO(tb,UP[0],UP[1]):1-ghR(tb,DW[0],DW[1]);Q.gfy=4.2*c;Q.gln=1.05*c;Q.gfd=c;if(tb>=58&&tb<74)Q.gln+=.15*Math.sin((tb-58)/16*Math.PI)}
  return Q}
 /* 撃破：モブ */
 const GHD={JL:4,CL:[8,16],PF:[10,24],RL:[24,40],FD:[34,72]},GMD={JL:4,SW:[10,22],CL:[12,24],FD:[40,88]};
 let ghArm0=null;const ghA0=boss=>{ghArm0=ghArm0||{};if(!ghArm0[boss]){const Q=Object.assign({},PDEF,GH_REST,boss?{}:{gr:.4});ghArm0[boss]=ghArm(Q,boss)}return ghArm0[boss]};
 const ghRingPt=t=>{const p=ghA0(false),ang=lerp(p.a,-1.52,ghI(t,GHD.PF[0],GHD.PF[1])),fl=ang<0?-1:1,bx=GHOX+6+(p.h[0]-Math.sin(p.a)*20),bt=[bx,GHFL-1],u=[Math.sin(ang),Math.cos(ang)],n=[-Math.cos(ang)*fl,Math.sin(ang)*fl];
  return{bt,ang,fl,top:[bt[0]+(u[0]*40.7+n[0]*1.1),bt[1]-(u[1]*40.7+n[1]*1.1)]}};
 function ghDownPose(td,boss){const Q=Object.assign({},GH_REST,{gA:1});
  if(!boss){const{JL,CL,FD}=GHD;Q.grs=0;const j=td<JL?ghO(td,0,JL):1;Q.gx=6*j;Q.gln=-.4*j;Q.gfy=1.5*j;Q.gr=.4*j;
   if(td>=CL[0]){Q.gnoW=1;Q.gnof=1;const q=ghI(td,CL[0],CL[1]);Q.gsq=.82*q-(td>=CL[1]&&td<CL[1]+6?Math.sin((td-CL[1])/6*Math.PI)*.06:0);Q.gfy=1.5*(1-q);Q.gln=-.4*(1-q)}
   if(td>=FD[0])Q.gA=1-ghR(td,FD[0],FD[1])}
  else{const{JL,SW,CL,FD}=GMD;Q.gAb=1;const j=td<JL?ghO(td,0,JL):1;Q.gln=-.35*j;Q.gfy=1.2*j;
   if(td>=SW[0])Q.gnoW=1;if(td>=CL[0]){const q=ghI(td,CL[0],CL[1]);Q.gsq=.55*q;Q.gfy=1.2*(1-q)-4.4*q;Q.gln=-.35*(1-q)+.2*q}
   if(td>=FD[0])Q.gA=1-ghR(td,FD[0],FD[1])}
  return Q}
 /* 手を離した竿（石突きを床につけたまま前へ倒れる）・欠けた輪・くらやみへほどける糸・足音の弧（資料集の ghPoleAt・ghRingAt・ghUnravel・ghStep を、この入れ物の床 GHFL で） */
 function ghPoleAt(B,bt,a,k,alpha,fl){const T=new Buf(B.w,B.h),u=[Math.sin(a),Math.cos(a)],n0=[-Math.cos(a),Math.sin(a)],sg=fl||1,n=[n0[0]*sg,n0[1]*sg],Pt=(d,o)=>[bt[0]+(u[0]*d+n[0]*(o||0))*k,bt[1]-(u[1]*d+n[1]*(o||0))*k];
  T.thick(Pt(0),Pt(41),.75*k,GHWOOD[1],GHWOOD[1],GHWOOD[0],1);const hk=[Pt(40.5),Pt(41.3,1.6),Pt(40.6,3.1),Pt(39,3.4),Pt(38.2,2.6)];for(let i=0;i<hk.length-1;i++)T.thick(hk[i],hk[i+1],.6*k,GHIRON[2],GHIRON[2],GHIRON[1],1);
  T.outline();ghComp(B,T,()=>alpha)}
 function ghRingAt(B,c,k,rot,flat){const T=new Buf(B.w,B.h),fy=flat==null?1:1-flat*.75;for(let b=0;b<Math.PI*2;b+=.18){if(b>.5&&b<1.4)continue;T.set(c[0]+Math.cos(b+rot)*2.1*k,c[1]+Math.sin(b+rot)*2.1*k*fy,b>2.6&&b<4.6?GHIRON[1]:GHIRON[2],1)}T.outline();ghComp(B,T,()=>1)}
 function ghUnravel(B,cx,w,d,n,top,into){if(d<0||d>=46)return;for(let i=0;i<n;i++){const h1=ghH(i,21),h2=ghH(i,22),life=22+h2*20,e=d-h1*12;if(e<0||e>life)continue;const x0=cx+(h1-.5)*w,y0=GHFL-1-top*ghH(i,23),u=e/life,x=into?lerp(x0,into[i%into.length][0],u):x0+Math.sin(e*.2+i)*.8,y=into?lerp(y0,into[i%into.length][1],u):y0+u*(GHFL-y0+2);
  for(let j=0;j<3;j++){const yy=y-j;if(yy<GHFL)B.set(x,yy,j?'#22142e':'#0c0614',4)}}}
 function ghStepB(B,x,d){if(d<0||d>=12)return;const r=3+d*1.1,c=d<5?GHSND[0]:GHSND[1];for(let a=-1;a<=1;a+=.16){if((Math.round(a*20)+d)%4===0)continue;B.set(x-Math.sin(a)*r,GHFL-2-Math.cos(a)*r*.75,c,4)}}
 function ghDownFx(B,J,td,boss){
  if(!boss){const{CL,PF,RL,FD}=GHD;if(td>=CL[0]){const R0=ghRingPt(td),wa=td<FD[0]?1:1-ghR(td,FD[0]+4,FD[1]+4),bt=[R0.bt[0],GHFL-1-Math.max(0,1-ghI(td,CL[0],PF[0]+4))*7];if(wa>0)ghPoleAt(B,bt,R0.ang,1,wa,R0.fl);
    let rc,rot=0,flat=0;const RF=RL[0]-7,Rf=ghRingPt(RF),y0=Math.min(Rf.top[1]+3.4,GHFL-3);/* 倒れはじめで輪が鉤から外れ、その場でまっすぐ落ちる */
    if(td<RF)rc=[R0.top[0],Math.min(R0.top[1]+3.4,GHFL-3)];else if(td<RL[0]){const u=(td-RF)/(RL[0]-RF);rc=[Rf.top[0],lerp(y0,GHFL-3,u*u)]}
    else{const e=td-RL[0],roll=ghO(td,RL[0],RL[1]);rc=[Rf.top[0]+5*roll,GHFL-3+(e<6?-Math.abs(Math.sin(e/6*Math.PI))*1.5:0)];rot=roll*2.4;flat=.6*ghR(td,RL[1]-4,RL[1]+4);rc[1]+=flat*1.6}
    ghRingAt(B,rc,1,rot,flat);ghStepB(B,rc[0],td-RL[0]);if(td>=RL[1]+2)ghStepB(B,rc[0],(td-RL[1]-2)*1.6);ghUnravel(B,J.c[0]+2,26,td-FD[0],22,4,null)}}
  else{const{SW,CL,FD}=GMD;if(td>=SW[0]){const k=1.25,s0=ghA0(true),q=ghI(td,SW[0],SW[1]),a=lerp(s0.a,-1.62,q),tip=[GHOX+(s0.h[0]+Math.sin(s0.a)*17.5)*k-2*q,GHFL-1],u=[Math.sin(a),Math.cos(a)],wa=td<FD[0]?1:1-ghR(td,FD[0],FD[1]-10);
    /* 剣：切っ先を床につけたまま、柄の側から倒れる */const T=new Buf(B.w,B.h),hp=[tip[0]-u[0]*17.5*k,tip[1]+u[1]*17.5*k],at=d=>[hp[0]+u[0]*d*k,hp[1]-u[1]*d*k],nn=[-Math.cos(a),Math.sin(a)],ad=(d,o)=>[hp[0]+(u[0]*d+nn[0]*o)*k,hp[1]-(u[1]*d+nn[1]*o)*k];
    if(wa>0){T.thick(at(-1.8),at(.6),.8*k,GHIRON[1],GHIRON[1],GHIRON[0],1);T.thick(ad(.9,-2.6),ad(.9,2.6),.7*k,GHIRON[2],GHIRON[2],GHIRON[1],1);T.thick(at(1.4),at(15.5),.85*k,GHBLADE[1],GHBLADE[1],GHBLADE[0],1);T.line(at(15.5)[0],at(15.5)[1],at(17.5)[0],at(17.5)[1],GHBLADE[1],1);T.outline();ghComp(B,T,()=>wa)}
    const d=td-SW[1];if(d>=0&&d<12){const r=4+d*1.4;for(let a2=-1.1;a2<=1.1;a2+=.18){if((Math.round(a2*10)+d)%3===0)continue;B.set(hp[0]+4-Math.sin(a2)*r,GHFL-2-Math.cos(a2)*r*.6,d<5?GHSND[0]:GHSND[1],4)}}}
   if(td>=FD[0]&&J.boots){const into=J.boots.map(p=>[p[0]+1,p[1]-5*J.k]);ghUnravel(B,J.c[0]+1,30,td-FD[0],26,9,into)}
   const d2=td-CL[1];if(d2>=0&&d2<10&&J.boots)for(const p of J.boots)for(let i=0;i<5;i++)B.set(p[0]-4+i*3+(i<2?-d2*.5:d2*.5),GHFL-1-(i%2),d2<5?GHDUST[0]:GHDUST[1],5)}
  /* 最後の16F：残った輪・鉄ぐつも、点々とほどけて消える（床に残さない。→ 仮） */
  const S=boss?110:96,g=(td-(S-GH_GONE))/GH_GONE;if(g>0)for(let i=0;i<B.c.length;i++)if(B.c[i]&&ghH(i%B.w,(i/B.w)|0)<g*1.05){B.c[i]=0;B.t[i]=0}}
 function ghTapFx(B,J,R,boss){const D=R.pl;if(!D||R.key!=='atk')return;D.TP.forEach((T0,i)=>{const d=R.T-T0;if(d<0||d>=10)return;const p=boss?J.boots&&J.boots[i%2]:J.butt;if(!p)return;const r=3+d*1.1;
  for(let a=-1.2;a<=1.2;a+=.15){if((Math.round(a*20)+d)%4===0||Math.abs(a)<.45)continue;B.set(p[0]-Math.sin(a)*r,p[1]-2-Math.cos(a)*r*.8,d<5?GHSND[0]:GHSND[1],4)}})}
 /* 振り下ろしの軌跡：灰色の太い三日月（合図の色ではない。資料集の ghTrail） */
 function ghSwing(B,R,boss,S,t){const D=R.pl;if(!D||R.key!=='atk')return;const T=R.T;if(T<D.H-3||T>D.H+1)return;let prev=null;
  for(let s=T-5;s<=T+.001;s+=.2){const Q={};(boss?gmIdlePP:ghIdlePP)(Q,t);ghAtkPP(Q,D,s,boss);const tu=ghTipU(Q,boss),fl=(boss?5.5:5)+(Q.gfy||0),tp=[GHOX+tu[0]*S.k,GHFL-fl*S.k-tu[1]*S.k];
   if(prev){const age=(T-s)/5;B.line(prev[0],prev[1],tp[0],tp[1],age<.5?'#8a8496':'#6a6478',4);B.line(prev[0]+1,prev[1]+1,tp[0]+1,tp[1]+1,'#4a4656',4)}prev=tp}}
 /* 足音：床に灰色の小さな弧（画面に描く）。モブは何も残さない（足がない）。大ゆうれいは土ぼこりと、鉄ぐつの跡が少し残る（資料集の ghStep） */
 function ghStepPx(x,d,boss){if(d<0||d>=(boss?40:14))return;
  if(d<12){const r=3+d*(boss?1.3:1.1),c=d<5?GHSND[0]:GHSND[1];for(let a=-1;a<=1;a+=.16){if((boss&&d%3===2)||(Math.round(a*20)+d)%4===0)continue;px(x-Math.sin(a)*r,FLOOR-2-Math.cos(a)*r*.75,c,4)}
   if(boss&&d<10){const r2=r+3.5;for(let a=-.8;a<=.8;a+=.2)px(x-Math.sin(a)*r2,FLOOR-2-Math.cos(a)*r2*.75,GHSND[1],4)}}
  if(boss&&d<9)for(let j=0;j<6;j++){const s=j%2?1:-1,xx=x+s*(2+j+d*.6),yy=FLOOR-1-((j*3)%2)-(d<3?d*.5:Math.max(0,1.5-(d-3)*.25));px(xx,yy,d<4?GHDUST[0]:GHDUST[1],5)}
  if(boss){/* 鉄ぐつの跡：つま先を主人公へ向けた、二つの四角（少しずつ消える） */const c=d<24?'#141117':'#1c1920';/* 床の線から下は、床で切ったあとで描く（floorPx） */floorPx(()=>{for(const[dx,w]of[[-4,4],[1,3]])for(let i=0;i<w;i++){px(x+dx+i,FLOOR,c);if(i>0&&i<w-1&&d<30)px(x+dx+i,FLOOR+1,c)}})}}
 function ghStepScr(e){const R=st(e),D=R.pl;if(!D||R.key!=='atk')return;const boss=isGM(e);D.S.forEach((s0,i)=>{ghStepPx(D.X[i],R.T-s0,boss);ghMark(D.X[i],R.T-s0,R.T<D.A+2)})}
 /* 足音の床の印（T267。桜井流 総点検 4-1・7-1）：iPhone は消音スイッチで音が全部消え、見えない間の手がかりが小さな灰色の弧だけだった。
    足音の拍ごとに、床に短い横線を一つ置き、現れるまで残す。印は拍ごとに主人公へ近づき、並んだ数で「いま何歩目か」を音なしでも数えられる。
    光らせない（合図の色ではなく、くすんだ灰。置いた直後の6Fだけ少し明るい）。幅は【足音の床の印の幅】。資料集（ghStep）にはない印なので、資料集の変更チケットが要る */
 function ghMark(x,d,on){if(d<0||!on)return;const w=Math.max(3,P.ghMarkW|0),x0=Math.round(x-w/2),c=d<6?'#b4aec4':'#7c7690';for(let i=0;i<w;i++){px(x0+i,FLOOR-1,c);if(i>0&&i<w-1)px(x0+i,FLOOR-2,c)}}
 /* 鉄がきしむ：上がりきった鉄ぐつのまわりに、細かい灰色の弧（資料集の gm_stomp の fx） */
 function gmCreak(B,J,R){const D=R.pl;if(!D||R.key!=='stomp'||!J.bootP)return;const d0=R.T-D.s.start-D.C,BF=gmStBeatF();if(d0<0||d0>=gmStBeats()*BF)return;const d=d0%BF;/* 拍ごとにきしむ（T218。まえは上がりきった所の一度だけ） */if(d>=10)return;const p=J.bootP;for(let a=-.6;a<=.6;a+=.3){B.set(p[0]-4-d*.5,p[1]+1+a*4,GHSND[d<5?0:1],4);B.set(p[0]+8+d*.5,p[1]+1+a*4,GHSND[1],4)}}
 function gmShockScr(e,x,y){const R=st(e),D=R.pl;if(!D||R.key!=='stomp'||!R.J||!R.J.bootP)return;const d=R.T-D.s.impact;if(d<0||d>=16||D.s.res==='parry')return;const p=scr(R.J.bootP,x,y,GHW,GHHH);gmShockPx(p.x+1,d)}
 /* ---- 登録（T132の形）。T167 で ?new なしでも新しい絵にした（neu を外した）。技は T165（act。重い踏みこみは T125）、パリィされ・ブレイク・やられは T166（own）、出現・ひまなとき・撃破は T167（enter・bored・down） ----
    still：浮いた上下の揺れは ghFig が持つので、ゲームの揺れ（idle）をかけない。shw：−1＝床に影を落とさない（影は光がつくる） */
 for(const[is,S,boss]of[[isGH,GHS,false],[isGM,GMS,true]])
  defKind({is,noTrail:true/* 振り下ろしの軌跡は自分で描く（ghTrail） */,nat:true,noTint:true,still:true,act:true,own:true,dx:true,/* 主人公の前へは骨組みが画面で動くので、ゲームの寄せは重ねない */slide:()=>0,
   size:[GHW,GHHH],posture:ghPose,
   draw:(B,e,R,posture,t)=>{const J=ghFig(B,GHOX,GHFL,S,Object.assign({tint:e.tint||'n'},posture),t,boss);if(R.downT!=null){ghDownFx(B,J,R.downT,boss);return J}if(R.enterT!=null)return J;ghTapFx(B,J,R,boss);ghSwing(B,R,boss,S,t);gmCreak(B,J,R);ghRxFx(B,J,R,boss,t);if(R.mag)ghMagFx(B,J,R,boss,t,S);else R.magPool=null;return J},
   fx:(e,x,y)=>{ghStepScr(e);gmShockScr(e,x,y);ghMagPool(e,x,y);return tip(e,x,y)},
   /* 合図の場所：斬る所（モブは鉤の先、大ゆうれいは刃の先。資料集の tip） */
   tip:(e,R,x,y)=>scr(R.J.tip,x,y,GHW,GHHH),star:(J,x,y)=>scr(add(J.hdF,[2,-8]),x,y,GHW,GHHH),
   shw:()=>-1,
   down:e=>({len:downLen(e),flash:GH_FLASH,y:GH_FLASH_Y,mat:boss?KOGM:KOGH}),bored:()=>({len:GH_BORED_LEN,taps:[]}),enter:()=>GH_ENTER_LEN});
});
