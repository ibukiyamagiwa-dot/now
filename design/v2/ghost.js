/* ===== 足音のゆうれい（モブ）・鉄ぐつの大ゆうれい（中ボス）  拾われたもの =====
   設定（どの描きこみにも、この筋の意味がある）：
   - 一本の筋：二体とも、門の家の者だった。くらやみは光を奪う（柱の法則「倒れたものは、くらやみに拾われる」）。
     光を奪われて残ったのは、ひとつの癖だけ：見回りの足音。鉄の守り手に「盾を掲げること」だけが残ったのと同じ形。
     光を持たないので、体のどこにも照り返しがない（ほかの敵はどれも、どこかが鈍く照る）。床に影も落とさない（影は光がつくる）。目も光らない。攻撃も光らない。
   - 足音のゆうれい＝夜回り。灯り竿を持って、門のまわりを見回っていた者。竿の先の灯りはなく、灯りを下げていた鉄の輪だけが、欠けたまま鉤に残る。斬るのは、その鉤。
     すその近くに、色のあせた紺の帯と、鈍い金の糸がとぎれとぎれに残る（紺＝ぬしの家来の色。言葉では言わない）。脚はない。
     立っているあいだも、ときどき、灯りのない竿を前へかかげて闇をのぞき、何も照らないので下ろす（夜回りの癖）。
   - 鉄ぐつの大ゆうれい＝昔の門番。ずきんの頭の形が平らで、門番の筒形の兜を布ごしに思わせる。顔の穴の奥に、兜の十字ののぞき穴が暗く見える。
     胸に紺の前垂れの切れはし（鈍い金のふち、まん中に閉じた門の紋がうすく残る）。足もとの鉄ぐつだけが本物の鉄で、すそと鉄ぐつのあいだには何もない。
     だから大ゆうれいの足音だけが重く、床に鉄ぐつの跡が残る（モブの足音は、床に何も残さない）。
   - よく見た人だけが気づく手がかり：照り返しがないこと、影がないこと、紺と金、平らな頭と十字、すそと鉄ぐつのすき間、足跡があるか・ないか。
   見た目の決まり：
   - いちばん大事な原則（構えで来るものが分かる）：
     足音のあと斬る（光らない・一撃）＝消える前に、歩く数だけ床を打つ（夜回りの拍子木の癖。大ゆうれいは、その場で鉄ぐつを踏む）。その場で消えて、見えないまま足音だけが18Fおきに近づく（足音の数は2つか4つ。資料集の札は4つ）。
       足音が止まった次の拍で、主人公の前に構えたまま現れ、その次の拍で斬る。止まった足音のあと36Fで当たる（合図の時刻は、最後の足音に置く）。
     重い踏みこみ（大ゆうれいだけ・光らない・重い一撃）＝見えたまま前へ寄り、鉄ぐつを高く上げて止める（鉄がきしむ）。28Fかけて、ゆっくり沈むだけ（静）。最後に踏み下ろす（動）。低い「ゴン」。
   - 体の色は光らない。足音の弧は灰色で、合図の色を使わない。 */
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
 if(a>=.97){B.set(x,y,c,T.t[i]);continue}const u=B.c[y*B.w+x];if(u)B.set(x,y,mix(u,c,a),T.t[i]===3?3:2);else if(ghBay(x,y)<a)B.set(x,y,c,2)}}
/* 形：単位の座標（右が背中側、上がプラス、すその基準が0）。だぼだぼの布が、前へ少しかがむ */
const GH_SHAPE=[[.6,34],[-2.6,33.6],[-4.8,32],[-6.2,28.4],[-5.3,25],[-6.1,21],[-7.1,12],[-8.6,3.2],[-8.1,-1.4],[-6.6,.9],[-4.6,-2.6],[-2.6,.7],[-.2,-1.3],[2.3,1.1],[4.6,-2.1],[6.3,.6],[7.6,-.7],[8.3,3.4],[7.1,12.4],[5.6,22],[4.9,28],[3.3,32.6]];
const GM_SHAPE=[[-4.3,35.2],[4.1,35.2],[5.3,33.6],[5.6,28.4],[7.2,24.2],[8.6,15],[9.4,8.6],[8.9,6.2],[7.3,7.6],[5.4,5.6],[3.2,7.4],[1.1,5.5],[-1.2,7.7],[-3.6,5.7],[-6.1,7.6],[-8.6,5.9],[-9.7,8.4],[-9.1,15],[-8.1,20.4],[-6.4,23.8],[-5.9,28.6],[-5.6,33.6]];
function ghPts(SH,cx,yb,k,t,ln,lowY){return SH.map(([x,y],i)=>{const low=y<lowY,sx=low?Math.sin(t*.05+i*1.7)*.6:0,sy=low?Math.sin(t*.07+i*1.3)*.5:0,lx=ln*Math.max(0,y-lowY)/30*3;return[cx+(x+sx-lx)*k,yb-(y+sy)*k]})}
/* 持ち物の角度：a は上向きを0、背中側へプラス。gr＝構え（振り上げ）、gs＝振り下ろし、gl＝夜回りの癖（竿をかかげる） */
function ghArm(P,boss){const gr=P.gr||0,gs=P.gs||0,gl=P.gl||0;
 const R=boss?{a:-2.62,h:[-6.6,15.2]}:{a:-.22,h:[-6.4,16.6]},U=boss?{a:.55,h:[-2.6,27]}:{a:.95,h:[-2.8,26.4]},E=boss?{a:-2.15,h:[-9.4,14.2]}:{a:-1.95,h:[-8.8,15.4]},L={a:-.62,h:[-8.4,21.6]};
 let a=lerp(R.a,L.a,gl),h=[lerp(R.h[0],L.h[0],gl),lerp(R.h[1],L.h[1],gl)];a=lerp(a,U.a,gr);h=[lerp(h[0],U.h[0],gr),lerp(h[1],U.h[1],gr)];
 a=lerp(a,E.a,gs);h=[lerp(h[0],E.h[0],gs),lerp(h[1],E.h[1],gs)];
 h=[h[0],h[1]+(P.gtap||0)*2.6];const gb=P.gback||0;/* 重い踏みこみ：剣はうしろへ下げて、鉄ぐつを見せる */a=lerp(a,-3.73,gb);h=[lerp(h[0],-.6,gb),lerp(h[1],15.5,gb)];return{a,h}}
/* 斬る所（鉤の先・刃の先）を、単位の座標で返す */
function ghTipU(P,boss){const{a,h}=ghArm(P,boss),u=[Math.sin(a),Math.cos(a)],n=[-Math.cos(a),Math.sin(a)];
 if(boss)return[h[0]+u[0]*17.5,h[1]+u[1]*17.5];const tp=[h[0]+u[0]*21,h[1]+u[1]*21];return[tp[0]+n[0]*3-u[0]*2.4,tp[1]+n[1]*3-u[1]*2.4]}
function ghFig(B,ox,oy,S,P0,T,boss){const P=Object.assign({},PDEF,S.pose||{},P0||{}),k=S.k,V=(boss?GMV:GHV)[P.tint]||GHV.n,t=T||0,gA=P.gA==null?1:P.gA;
 const cx=ox+(P.gx||0),fl=boss?(5.5+Math.sin(t*.045)*.5+(P.gfy||0)):(5+Math.sin(t*.06)*1.2+(P.gfy||0)),yb=oy-fl*k,U=(x,y)=>[cx+x*k,yb-y*k],ln=P.gln||0;
 const J={k,c:U(0,18),P};if(gA<=0){J.tip=U(...ghTipU(P,boss));J.front=U(-9,14);J.hdF=J.tip;return J}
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
  /* 閉じた門の紋：アーチと、まん中の合わせ目。うすい（色をまぜて消えかけ） */const cc=U(-2.2-ln*.5,15.4),gc=mix(V.thr,V.navy[1],.55);for(let a=0;a<=Math.PI;a+=.35){const x=cc[0]+Math.cos(a)*2.2*k,y=cc[1]-Math.sin(a)*2*k;if(Math.round(a*10)%7)Tb.set(x,y,gc,1)}for(let j=0;j<4;j++)Tb.set(cc[0],cc[1]-2*k+j*1.2*k*.8,gc,1);Tb.set(cc[0]-2.2*k,cc[1]+1,gc,1);Tb.set(cc[0]+2.2*k,cc[1]+1,gc,1)}
 /* 顔の穴：奥は空っぽ。光る目はない。大ゆうれいは奥に兜の十字ののぞき穴が暗く見える。紫の段だけ、目が一つ */
 {const fc=U((boss?-3.6:-3.9)-ln*1.2,boss?28.8:28.2),rx=(boss?2.6:2.2)*k,ry=(boss?3.2:3)*k;for(let y=-Math.ceil(ry);y<=ry;y++)for(let x=-Math.ceil(rx);x<=rx;x++){if((x/rx)**2+(y/ry)**2>1)continue;const X=fc[0]+x,Y=fc[1]+y;if(!inB(X,Y))continue;const rim=(x/rx)**2+(y/ry)**2>.6&&x>0;Tb.set(X,Y,rim?V.cl[0]:V.hole,2)}
  if(boss){const cv=mix(V.hole,V.cl[1],.55);for(let y=-2;y<=2;y++)Tb.set(fc[0]-.3*k,fc[1]+y*k*.8,cv,2);for(let x=-1.6;x<=1;x+=.5)Tb.set(fc[0]+x*k,fc[1]-.4*k,cv,2)}
  if(V.eye){const e=[fc[0]-.6*k,fc[1]-.2*k];Tb.set(e[0],e[1],GHEYE3,2);Tb.set(e[0]-1,e[1],GHEYE3,2)}}
 /* 袖と持ち物：手は見えない。袖の口から竿（大ゆうれいは剣）だけが出ている */
 const{a,h}=ghArm(P,boss),u=[Math.sin(a),Math.cos(a)],n=[-Math.cos(a),Math.sin(a)],H=U(h[0],h[1]),sho=U(-1.2-ln,boss?24.5:23);
 Tw.thick(sho,H,1.9*k,V.cl[2],V.cl[2],V.cl[1],1);{const m=U(h[0]+.4,h[1]);Tw.set(m[0],m[1],V.hole,2);Tw.set(m[0]+1,m[1],V.hole,2)}
 const at=(d,o)=>U(h[0]+u[0]*d+n[0]*(o||0),h[1]+u[1]*d+n[1]*(o||0));
 if(!boss){let lb=20;const bu=h[1]-u[1]*lb;if(bu<-fl&&u[1]>.2)lb=(h[1]+fl)/u[1];J.butt=at(-lb);Tw.thick(at(-lb),at(21),.75*k,GHWOOD[1],GHWOOD[1],GHWOOD[0],1);
  /* 鉤：竿の先から前へ出て、下へ曲がる */const hk=[at(20.5),at(21.3,1.6),at(20.6,3.1),at(19,3.4),at(18.2,2.6)];for(let i=0;i<hk.length-1;i++)Tw.thick(hk[i],hk[i+1],.6*k,GHIRON[2],GHIRON[2],GHIRON[1],1);
  /* 灯りを下げていた輪：灯りはなく、欠けた鉄の輪だけが揺れる。いつも下へ垂れる */const top=at(20.7,1.1),sw=(P.gring||0)+Math.sin(t*.09)*.18,rc=[top[0]+Math.sin(sw)*3.4*k,top[1]+Math.cos(sw)*3.4*k];
  Tw.line(top[0],top[1],lerp(top[0],rc[0],.55),lerp(top[1],rc[1],.55)-1,GHIRON[1],1);for(let b=0;b<Math.PI*2;b+=.18){if(b>.5&&b<1.4)continue;/* 欠け */Tw.set(rc[0]+Math.cos(b+sw)*2.1*k,rc[1]+Math.sin(b+sw)*2.1*k,b>2.6&&b<4.6?GHIRON[1]:GHIRON[2],1)}}
 else{/* 剣：鈍い。刃に照り返しがない */Tw.thick(at(-1.8),at(.6),.8*k,GHIRON[1],GHIRON[1],GHIRON[0],1);Tw.thick(at(.9,-2.6),at(.9,2.6),.7*k,GHIRON[2],GHIRON[2],GHIRON[1],1);
  const b0=at(1.4),b1=at(17.5);Tw.thick(b0,at(15.5),.85*k,GHBLADE[1],GHBLADE[1],GHBLADE[0],1);Tw.line(at(15.5)[0],at(15.5)[1],b1[0],b1[1],GHBLADE[1],1);
  for(let d=4;d<15;d+=3.7)if(d>6&&d<9){const p=at(d,.4);Tw.set(p[0],p[1],GHBLADE[0],1)}/* 刃こぼれ（一つだけ） */}
 /* 大ゆうれいの鉄ぐつ：本物の鉄。すそとのあいだには、何もない */
 const Tf=new Buf(B.w,B.h),Tg=new Buf(B.w,B.h);if(boss){for(const[bx0,lift,dx,TT]of[[-4.4,P.gbl||0,P.gbx||0,Tg],[3.6,P.gbb||0,0,Tf]]){const Tf=TT;const bx=bx0+dx,by=lift,pts=[[bx-3.3,by],[bx-3.5,by+1.3],[bx-2.3,by+2.3],[bx-.8,by+2.5],[bx-.6,by+4],[bx+2.5,by+4],[bx+2.7,by]].map(([x,y])=>[cx+x*k,oy-y*k]);
  Tf.poly(pts,GHIRON[1],GHIRON[1],GHIRON[0],1);const rv=[cx+(bx+1)*k,oy-(by+2.7)*k];Tf.set(rv[0],rv[1],GHIRON[0],1);for(let x=bx-.5;x<=bx+2.4;x+=.5)Tf.set(cx+x*k,oy-(by+3.6)*k,GHIRON[0],1)}}
 /* 黒い段から：すそは黒い糸になり、床（大ゆうれいは鉄ぐつ）へつながる。くらやみだけでつないでいる */
 if(V.thread){const hem=sh.filter(([x,y])=>(yb-y)/k<(boss?7.8:1.2));for(const[j,p]of hem.entries()){if(j%2&&!boss)continue;const x0=p[0],y0=p[1],y1=oy-(boss?2:0);for(let y=y0+1;y<=y1;y++){const x=x0+Math.sin(t*.05+y*.4+j)*.6;Tb.set(x,y,(y+j)%2?'#22142e':'#0c0614',5)}}}
 Tb.outline();Tw.outline();Tf.outline();Tg.outline();
 const lowA=boss?[6,15,.42]:[-2.5,10,.22],af=(x,y)=>{const uy=(yb-y)/k;return gA*Math.min(1,lerp(lowA[2],1,Math.max(0,(uy-lowA[0])/(lowA[1]-lowA[0]))))};
 ghComp(B,Tf,()=>gA);ghComp(B,Tb,af);ghComp(B,Tg,()=>gA);/* 前の鉄ぐつは、上げると布の前に出る */ghComp(B,Tw,()=>gA);
 J.tip=U(...ghTipU(P,boss));J.front=U(boss?-9.5:-8.5,14);J.hdF=U(-4,28);J.boots=[[cx+(-4.4+(P.gbx||0)-.4)*k,oy],[cx+(3.6-.4)*k,oy]];J.bootP=[cx+(-4.4+(P.gbx||0))*k,oy-((P.gbl||0)+4)*k];return J}
SPEC.ghost={name:'足音のゆうれい',k:1,hk:1,lk:1,tk:1,pal:PAL.guard,w:{len:0},pose:{},tintable:true,draw:(B,ox,oy,S,P,T)=>ghFig(B,ox,oy,S,P,T,false)};
SPEC.ghostM={name:'鉄ぐつの大ゆうれい',k:1.25,hk:1,lk:1,tk:1,pal:PAL.guard,w:{len:0},pose:{},tintable:true,draw:(B,ox,oy,S,P,T)=>ghFig(B,ox,oy,S,P,T,true)};

/* ---------- 動き ---------- */
const ghE=v=>v<=0?0:v>=1?1:v*v*(3-2*v),ghR=(t,a,b)=>ghE((t-a)/(b-a));
/* 緩急の曲線：ghO＝すばやく出て、ゆっくり止まる。ghI＝ゆっくり出て、最後に一気に（動の一瞬） */
const ghC=v=>v<=0?0:v>=1?1:v,ghO=(t,a,b)=>1-Math.pow(1-ghC((t-a)/(b-a)),3),ghI=(t,a,b)=>Math.pow(ghC((t-a)/(b-a)),3);
/* 打つ・踏む：ゆっくり持ち上げ、上で一瞬止め、1Fで落とす（「コツ」と鳴る瞬間だけが速い） */
const ghTapV=(t,T)=>t>=T-9&&t<T-2?ghO(t,T-9,T-3):t>=T-2&&t<T?1:0;
/* 足音：床に灰色の小さな弧。モブは何も残さない（足がない）。大ゆうれいは土ぼこりと、鉄ぐつの跡が少し残る */
function ghStep(B,x,d,boss){if(d<0||d>=(boss?40:14))return;
 if(d<12){const r=3+d*(boss?1.3:1.1),c=d<5?GHSND[0]:GHSND[1];for(let a=-1;a<=1;a+=.16){if((boss&&d%3===2)||(Math.round(a*20)+d)%4===0)continue;B.set(x-Math.sin(a)*r,FL-2-Math.cos(a)*r*.75,c,4)}
  if(boss&&d<10){const r2=r+3.5;for(let a=-.8;a<=.8;a+=.2)B.set(x-Math.sin(a)*r2,FL-2-Math.cos(a)*r2*.75,GHSND[1],4)}}
 if(boss&&d<9)for(let j=0;j<6;j++){const s=j%2?1:-1,xx=x+s*(2+j+d*.6),yy=FL-1-((j*3)%2)-(d<3?d*.5:Math.max(0,1.5-(d-3)*.25));B.set(xx,yy,d<4?GHDUST[0]:GHDUST[1],5)}
 if(boss){/* 鉄ぐつの跡：つま先を主人公へ向けた、二つの四角（少しずつ消える） */const c=d<24?'#141117':'#1c1920';for(const[dx,w]of[[-4,4],[1,3]])for(let i=0;i<w;i++){B.set(x+dx+i,FL,c,5);if(i>0&&i<w-1&&d<30)B.set(x+dx+i,FL+1,c,5)}}}
/* 振り下ろしの軌跡：灰色の太い三日月（合図の色ではない） */
function ghTrail(B,M,t,ox,k,boss,from,to){if(t<from||t>to)return;let prev=null;const tipAt=tt=>{const P=Object.assign({},PDEF);M.pp(P,tt);const tu=ghTipU(P,boss),fl=(boss?5.5:5)+(P.gfy||0),cx=ox+(P.gx||0);return[cx+tu[0]*k,FL-fl*k-tu[1]*k]};
 for(let s=t-5;s<=t+.001;s+=.2){const tp=tipAt(s);if(prev){const age=(t-s)/5;B.line(prev[0],prev[1],tp[0],tp[1],age<.5?'#8a8496':'#6a6478',4);B.line(prev[0]+1,prev[1]+1,tp[0]+1,tp[1]+1,'#4a4656',4)}prev=tp}}
/* 立ち */
const ghIdlePP=(P,t)=>{const T0=t%140;P.gl=T0>=60&&T0<118?ghO(T0,60,66)*(1-ghR(T0,98,118)):0;/* 暗がりへ、すっと竿を突き出し（6F）、じっとのぞき、あきらめてゆっくり下ろす（20F） */P.gln=P.gl*.5;P.gring=P.gl*-.3};
const gmIdlePP=(P,t)=>{const T0=t%130;/* 見回りの癖：その場で、鉄ぐつを片方ずつ小さく踏む（音はしない） */P.gbl=ghTapV(T0,84)*1.4;P.gbb=ghTapV(T0,110)*1.4};
/* 足音のあと斬る：足音の数 N（札は4）。B＝18F（いまのゲームの拍） */
const GH_B=18,GH_N=4,GH_TAP=10,GH_T0=10,GH_S0=GH_T0+GH_N*GH_TAP+16;
function ghStepTimes(boss){const S=[],X=[],TP=[],ap=boss?64:58;for(let i=0;i<GH_N;i++){TP.push(GH_T0+i*GH_TAP);S.push(GH_S0+i*GH_B);X.push(ap+(GH_N-1-i)*20)}const C=S[GH_N-1],A=C+GH_B,H=C+2*GH_B;return{S,X,TP,C,A,H,ap}}
/* 消える前に、歩く数だけ床を打つ（夜回りの拍子木の癖。大ゆうれいは、その場で鉄ぐつを踏む）。数を構えで見せる */
function ghTapPP(P,t,D,boss){for(let i=0;i<D.TP.length;i++){const T=D.TP[i];const v=ghTapV(t,T);if(v>0){if(boss){if(i%2)P.gbb=v*2.6;else P.gbl=v*2.6}else P.gtap=v*1.15}}}
function ghStepPP(boss){const D=ghStepTimes(boss),home=0,len=D.H+56,f0=D.TP[D.TP.length-1]+10,f1=f0+4;/* 最後に打ったあと、10F じっと止まり、4F で消える */return(P,t)=>{(boss?gmIdlePP:ghIdlePP)(P,t);P.gA=1;P.gx=home;
 if(t<f0){P.gl=0;P.gln=0;P.gbl=0;P.gbb=0;ghTapPP(P,t,D,boss)}
 if(t>=f0&&t<D.A){P.gA=1-ghR(t,f0,f1);P.gl=0;P.gbl=0;P.gbb=0}
 if(t>=D.A&&t<D.H+30){P.gx=D.ap-EXX;P.gl=0;P.gbl=0;P.gbb=0;P.gA=ghR(t,D.A,D.A+4);
  /* 現れたときには、もう構えている（2Fで濃くなる）。振り上げたまま、さらに少しだけ引きしぼって止まる（静） */
  const w=ghO(t,D.A,D.H-6);P.gA=ghO(t,D.A,D.A+2);P.gr=1+.16*w;P.gfy=1.1*w;P.gln=.22*w;
  /* 3Fで振り下ろす（動）。当たりのあと8Fは振り切った形で止まり（残心）、それからゆっくり戻る */
  if(t>=D.H-3){const v=t<D.H?ghI(t,D.H-3,D.H):1;P.gr=1.16-.16*v;P.gs=t<D.H?v:t<D.H+2?1.1:1;P.gfy=1.1-1.6*v;P.gln=.22-.72*v}
  if(t>=D.H+10){const v=ghR(t,D.H+10,D.H+28);P.gs=1-v;P.gr=1-v;P.gfy=-.5*(1-v);P.gln=-.5*(1-v)}}
 if(t>=D.H+30&&t<len){if(t<D.H+40){P.gx=D.ap-EXX;P.gA=1-ghR(t,D.H+30,D.H+40)}else{P.gx=home;P.gA=ghR(t,D.H+42,D.H+54)}}}}
function ghStepMove(f,id,boss,cap,why){const D=ghStepTimes(boss),pp=ghStepPP(boss),k=SPEC[f].k;
 const M=mv({f,ox:0,id,n:'足音のあと斬る（光らない・一撃）',bg:'def',len:D.H+56,keys:[K(0,{}),K(D.H+56,{})],pp,
  cues:[{t:D.C,col:'w',silent:true}],hits:[D.H],hitCol:'w',
  fx:(B,J,t)=>{D.TP.forEach((T,i)=>{const d=t-T;if(d<0||d>=10)return;const p=boss?J.boots[i%2]:J.butt;if(!p)return;const r=3+d*1.1;for(let a=-1.2;a<=1.2;a+=.15){if((Math.round(a*20)+d)%4===0||Math.abs(a)<.45)continue;B.set(p[0]-Math.sin(a)*r,p[1]-2-Math.cos(a)*r*.8,d<5?GHSND[0]:GHSND[1],4)}});D.S.forEach((s,i)=>ghStep(B,D.X[i],t-s,boss));ghTrail(B,M,t,EXX,k,boss,D.H-3,D.H+1)},cap,why});return M}
/* 重い踏みこみ（大ゆうれいだけ）：C＝鉄ぐつが上がりきって止まる、H＝C＋28 */
const GM_C=26,GM_H=GM_C+28,GM_LEN=GM_H+58;
const gmStompPP=(P,t)=>{gmIdlePP(P,t);const fw=-34;P.gx=0;
 if(t>=6&&t<GM_H+22){P.gx=fw*ghO(t,6,14);P.gbb=0;/* 前へは、すべるように一気に寄る（8F） */
  /* 鉄ぐつを高く上げる（見える）。体はうしろへ反って、重さを鉄ぐつへ乗せる。上げきる所で少し上へ行きすぎ、戻って止まる */
  const up=ghR(t,10,GM_C-2),ov=t>=GM_C-2&&t<GM_C+4?Math.sin(ghC((t-GM_C+2)/6)*Math.PI)*1.2:0;P.gback=up;P.gbl=up*12+ov;P.gbx=-up*4.6;P.gln=.4*up;P.gfy=up*3.2+ov*.3;
  if(t>=GM_C+4&&t<GM_H-2){const v=(t-GM_C-4)/(GM_H-6-GM_C);P.gbl=12-.8*v;P.gfy=3.2-.3*v}/* 予兆の間は、ほとんど動かない。ごくわずかに沈むだけ（静） */
  if(t>=GM_H-5&&t<GM_H-2){const v=ghO(t,GM_H-5,GM_H-2);P.gbl+=1.4*v;P.gfy+=.5*v}/* 落とす直前に、もうひと引き */
  if(t>=GM_H-2&&t<GM_H){const v=ghI(t,GM_H-2,GM_H);P.gbl=12.6*(1-v);P.gbx=-4.6-2*v;P.gln=.4-1.1*v;P.gfy=3.4-4.8*v}/* 2Fで踏み下ろす（動） */
  if(t>=GM_H){P.gbl=0;P.gbx=-6.6;P.gback=1;const v=t<GM_H+8?0:ghR(t,GM_H+8,GM_H+22);P.gln=-.7*(1-v);P.gfy=-1.4*(1-v)}}/* 踏んだ形で8F止まり（重さが床へ抜ける）、ゆっくり起きる */
 if(t>=GM_H+22&&t<GM_LEN){const v=ghR(t,GM_H+22,GM_H+50);P.gx=fw*(1-v);P.gbx=-6.6*(1-v);P.gback=1-v;P.gbl=Math.sin(v*Math.PI*3)*.9*(1-v)}};
/* 床のゆれ：「ゴン」。低い大きな弧と、床を主人公の方へ走る土ぼこり */
function gmShock(B,x,d){if(d<0||d>=16)return;const r=4+d*1.6;for(let a=-1.1;a<=1.1;a+=.16){if((Math.round(a*10)+d)%3===0)continue;B.set(x-Math.sin(a)*r,FL-2-Math.cos(a)*r*.6,d<6?GHSND[0]:GHSND[1],4)}
 for(let j=0;j<7;j++){const s=j<4?-1:1,xx=x+s*(3+j*2+d*(s<0?1.6:.8)),yy=FL-1-((j*5)%3)*(d<5?1:.5);if(d<12)B.set(xx,yy,j%2?GHDUST[0]:GHDUST[1],5)}
 if(d<10)for(let i=0;i<5;i++)B.set(x-4-i-d,FL,'#1e1a22',5)}
function ghCards(){
 mv({f:'ghost',ox:0,id:'gh_idle',n:'立ち絵',bg:'def',len:140,keys:[K(0,{}),K(140,{})],pp:ghIdlePP,
  cap:'色のあせた灰青のずきんの布が、床から少し浮いて揺れる。脚はなく、すそは下へいくほど透けて、ちぎれる。顔の穴の奥は空っぽで、目も光らない。袖の口から長い竿が出ていて、竿の先の鉤に、欠けた鉄の輪が一つ揺れる。すその近くに、あせた紺の帯と、とぎれとぎれの鈍い金の糸。ときどき、竿を前へかかげて暗がりをのぞき、また下ろす。',
  why:'夜回り（門のまわりを、灯りを持って見回っていた者）が、光を奪われて残ったもの。竿は灯り竿で、灯りはもうなく、灯りを下げていた輪だけが残る。光を持たないので、体のどこにも照り返しがなく、床に影も落とさない。竿をかかげる癖は、照らすものがないのに続いている見回り。紺と金は門の家の色（言葉では言わない）。いまのゲームの鎌は、この竿の鉤に、光る水色の目は、空っぽの顔の穴にした。'});
 ghStepMove('ghost','gh_step',false,
  '竿の石突きで、床をコツ・コツと歩く数だけ打ってから（札は4つ）、その場ですうっと消える。見えないまま、足音だけが18Fおきに近づいてくる（灰色の小さな弧だけ。土ぼこりも跡も残らない）。足音が止まった次の拍で、主人公の前に、竿を振り上げた構えのまま現れ、振り上げたまま、ゆっくり浮くだけ。その次の拍で、鉤を振り下ろす。最後の足音から36Fで当たる。',
  '光らない（音で読む）。足音の数は2つか4つ（いまのゲームと同じ。資料集の札は4つ）。消える前に打つ数が、歩く数（夜回りが拍子木で見回りを知らせた癖）。だから最後の足音が分かり、そこから36Fで当たる（合図から当たりまで28F以上）。止まった次の拍で現れ、その次の拍で斬る（18Fと18F）。現れたときには、もう構えている（静）ので、振り下ろし（動）だけを待てばよい。脚がないので、足音は床に何も残さない（大ゆうれいとの見分け）。軌跡も灰色で、合図の色を使わない。');
 mv({f:'ghostM',ox:0,id:'gm_idle',n:'立ち絵',bg:'def',len:130,keys:[K(0,{}),K(130,{})],pp:gmIdlePP,
  cap:'大きなずきんの布。頭の形は平らで、布の下に筒形の兜があるように見える。顔の穴の奥に、十字ののぞき穴が暗く見える。胸には紺の前垂れの切れはし（鈍い金のふち、まん中に閉じた門の紋がうすく残る）。すその下には、本物の鉄ぐつが二つだけ床に立っていて、すそと鉄ぐつのあいだには何もない。鈍い剣を、切っ先を下げて持つ。ときどき、その場で鉄ぐつを片方ずつ小さく踏む。',
  why:'昔の門番。光を奪われて、残ったのは見回りの足音と、鉄ぐつ・紺の布切れ・剣。鉄ぐつだけは本物の鉄なので、大ゆうれいの足音だけが重く、床に跡が残る。平らな頭と十字は、門番の筒形の兜（「拾われたもの」の門番が、ここにいる）。照り返しも影もないのはモブと同じ。'});
 ghStepMove('ghostM','gm_step',true,
  'その場で鉄ぐつを、歩く数だけ踏んでから消え、見えないまま足音が18Fおきに近づく。鉄の硬い足音で、一歩ごとに床に土ぼこりと鉄ぐつの跡が残る（跡は少しずつ消える）。足音が止まった次の拍で、主人公の前に、剣を振り上げた構えのまま現れ、その次の拍で振り下ろす。最後の足音から36Fで当たる。',
  'モブと同じ読み方（光らない・踏んだ数が歩く数・足音が止まった次の拍で現れ、その次で斬る）。当たりはふつう（白）で、重いのは見えたまま鉄ぐつを高く上げる「重い踏みこみ」だけ。足跡が残るのは、鉄ぐつが本物の鉄だから。跡を見れば、どこまで近づいたかも分かる。');
 const M=mv({f:'ghostM',ox:0,id:'gm_stomp',n:'重い踏みこみ（光らない・重い一撃）',bg:'def',len:GM_LEN,keys:[K(0,{}),K(GM_LEN,{})],pp:gmStompPP,
  cues:[{t:GM_C,col:'r',silent:true}],hits:[GM_H],hitCol:'r',
  fx:(B,J,t)=>{const d=t-GM_C;if(d>=0&&d<10){/* 鉄がきしむ：鉄ぐつのまわりに、細かい灰色の弧 */const p=J.bootP;for(let a=-.6;a<=.6;a+=.3){B.set(p[0]-4-d*.5,p[1]+1+a*4,GHSND[d<5?0:1],4);B.set(p[0]+8+d*.5,p[1]+1+a*4,GHSND[1],4)}}
   gmShock(B,J.bootP[0]+1,t-GM_H)},
  cap:'見えたまま前へ寄りながら、片方の鉄ぐつを高く上げ、体をうしろへ反らせて止まる（鉄がきしむ）。鉄ぐつは上げたまま、ゆっくり沈むだけ。28Fのあと、主人公の手前へ一気に踏み下ろす。床がゆれ、低い「ゴン」。土ぼこりが主人公の方へ走る。',
  why:'中ボスだけの技（2026-12-04 Ibuki：鉄ぐつを高く上げる構え〈見える〉→ 光らない重い一撃、低い「ゴン」）。光らないが、鉄ぐつが上がって止まった構えで「重い一撃が来る」と分かる（構えで重さが分かる）。光らない＝ゆうれい、重い＝赤の当たり、を一つに重ねて教える。鉄ぐつが本物の鉄だから、この踏みこみだけが重い。'});
}
ghCards();
MOVES_OF.ghost=['gh_idle','gh_step'];MOVES_OF.ghostM=['gm_idle','gm_step','gm_stomp'];
FORMS.push({key:'ghost',ttl:'足音のゆうれい',en:'THE NIGHT WATCH THAT LOST ITS LIGHT · モブ',stage:[],sox:56,vt:'GHV',old:'ghost',vnote:'覚悟の段は、くらやみに拾われたものが、さらにのまれていく段階。布の色だけが段ごとに沈み、紺の帯と金の糸は、どの段でもうすく残る（いまのゲームでは、覚悟3・4の迷宮の階だけに出る）。黒い段で、すそは黒い糸になって床へつながる。紫の段で、空っぽの顔の穴に、目が一つ開く（ほかの敵の三つ目と同じ色）。',
 variants:[['n','あせた灰青の布'],['r','赤い布'],['k','黒い布。すそが黒い糸に'],['v','紫の布。顔の穴に目が一つ']],
 lore:'門の家の夜回りが、光を奪われて残ったもの。残った癖は、見回りの足音と、灯りのない竿をかかげることだけ。光を持たないので、照り返しも影もなく、攻撃も光らない。',
 parts:[['ずきんの布','照り返しを持たない。下ほど透けて、ちぎれる。脚はない'],['空っぽの顔の穴','光る目はない'],['灯り竿の鉤','斬るのはここ。灯りはなく、灯りを下げた欠けた輪だけが揺れる'],['あせた紺の帯と金の糸','門の家の色。とぎれとぎれ'],['影のない床','光がないので影ができない']],
 pal:[['#3c4357','布（あせた灰青）','照り返しを描かない'],['#22305a','紺の帯','ぬしの家来の色。あせている'],['#5e5034','金の糸','鈍い。合図の金よりずっと暗い'],['#6e6a7c','足音の弧','灰色。合図の色を使わない']]});
FORMS.push({key:'ghostM',ttl:'鉄ぐつの大ゆうれい',en:'THE GATEKEEPER\'S IRON BOOTS · 中ボス',stage:[],sox:58,vt:'GMV',old:'ghost',vnote:'布の色だけが段ごとに沈み、紺の前垂れと鉄ぐつは、どの段でも変えない。黒い段で、すそは黒い糸になって鉄ぐつへつながる（もう、くらやみだけで鉄ぐつとつないでいる）。紫の段で、顔の穴の十字の奥に、目が一つ開く。いまのゲームでは、覚悟3・4の迷宮の階の中ボス。',
 variants:[['n','あせた灰青の布'],['r','赤い布'],['k','黒い布。すそが黒い糸で鉄ぐつへ'],['v','紫の布。十字の奥に目が一つ']],
 lore:'昔の門番が、光を奪われて残ったもの。鉄ぐつだけは本物の鉄なので、足音が重く、床に跡が残る。重い踏みこみは、この鉄ぐつの重さ。',
 parts:[['平らな頭','布ごしの筒形の兜'],['十字ののぞき穴','顔の穴の奥に暗く見える'],['紺の前垂れの切れはし','鈍い金のふち、閉じた門の紋がうすく残る'],['鉄ぐつ','本物の鉄。すそとのあいだには何もない'],['鈍い剣','照り返しがない。刃こぼれが一つ']],
 pal:[['#3c4357','布（あせた灰青）','照り返しを描かない'],['#22305a','紺の前垂れ','門番の紺'],['#3a3942','鉄ぐつ','鈍い鉄。照らない'],['#141117','鉄ぐつの跡','床に残る']]});
