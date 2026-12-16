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
 /* T079：gchk＝輪を顔の穴の前へ寄せる（モブのひまなとき）、gdrop＝ブレイクで竿・剣を取り落としかけ、先が床につく */
 const gc=P.gchk||0,gd=P.gdrop||0,C={a:-.12,h:[-5.4,11.6]},Dd=boss?{a:-1.86,h:[-6.6,6.2]}:{a:-1.95,h:[-7.5,10]};a=lerp(a,C.a,gc);h=[lerp(h[0],C.h[0],gc),lerp(h[1],C.h[1],gc)];a=lerp(a,Dd.a,gd);h=[lerp(h[0],Dd.h[0],gd),lerp(h[1],Dd.h[1],gd)];
 /* gfl＝パリィされで、竿・剣が先を下にしてうしろへ流れる（振りかぶりの形と逆。構えに見えない） */const gf=P.gfl||0,Fl=boss?{a:2.35,h:[3.5,20.5]}:{a:2.2,h:[3.4,21.5]};a=lerp(a,Fl.a,gf);h=[lerp(h[0],Fl.h[0],gf),lerp(h[1],Fl.h[1],gf)];
 h=[h[0],h[1]+(P.gtap||0)*2.6];const gb=P.gback||0;/* 重い踏みこみ：剣はうしろへ下げて、鉄ぐつを見せる */a=lerp(a,-3.73,gb);h=[lerp(h[0],-.6,gb),lerp(h[1],15.5,gb)];return{a,h}}
/* 斬る所（鉤の先・刃の先）を、単位の座標で返す */
function ghTipU(P,boss){const{a,h}=ghArm(P,boss),u=[Math.sin(a),Math.cos(a)],n=[-Math.cos(a),Math.sin(a)];
 if(boss)return[h[0]+u[0]*17.5,h[1]+u[1]*17.5];const tp=[h[0]+u[0]*21,h[1]+u[1]*21];return[tp[0]+n[0]*3-u[0]*2.4,tp[1]+n[1]*3-u[1]*2.4]}
function ghFig(B,ox,oy,S,P0,T,boss){const P=Object.assign({},PDEF,S.pose||{},P0||{}),k=S.k,V=(boss?GMV:GHV)[P.tint]||GHV.n,t=T||0,gA=P.gA==null?1:P.gA,gAb=P.gAb==null?gA:P.gAb;
 /* T079 撃破：gsq＝中身のない布が、床へぺしゃんこにつぶれる（布だけ。大ゆうれいの鉄ぐつはつぶさない） */
 if((P.gsq||0)>0){const sq=Math.min(.95,P.gsq),Tm=new Buf(B.w,B.h),J=ghFig(Tm,ox,oy,S,Object.assign({},P0||{},{gsq:0,gAb:0}),T,boss),c0=ox+(P.gx||0)+(P.x||0);
  if(boss&&gAb>0)ghFig(B,ox,oy,S,Object.assign({},P0||{},{gsq:0,gA:0}),T,boss);
  for(let y=0;y<B.h;y++){const sy=Math.round(oy-(oy-y)/(1-sq));if(sy<0||sy>=B.h)continue;for(let x=0;x<B.w;x++){const sx=Math.round(c0+(x-c0)/(1+.4*sq));if(sx<0||sx>=B.w)continue;const c=Tm.c[sy*B.w+sx];if(c)B.set(x,y,c,Tm.t[sy*B.w+sx])}}return J}
 const cx=ox+(P.gx||0)+(P.x||0)/* P.x＝弾かれ・斬られの横の震え */,fl=boss?(5.5+Math.sin(t*.045)*.5+(P.gfy||0)):(5+Math.sin(t*.06)*1.2+(P.gfy||0)),yb=oy-fl*k,U=(x,y)=>[cx+x*k,yb-y*k],ln=P.gln||0;
 const J={k,c:U(0,18),P};if(gA<=0&&!(boss&&gAb>0)){J.tip=U(...ghTipU(P,boss));J.front=U(-9,14);J.hdF=J.tip;J.boots=[[cx+(-4.4+(P.gbx||0)-.4)*k,oy],[cx+(3.6-.4)*k,oy]];J.bootP=[cx+(-4.4+(P.gbx||0))*k,oy-((P.gbl||0)+4)*k];return J}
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
 if(!P.gnof){const gfd=P.gfd||0/* T079 うつむく：顔の穴が下へ */,fc=U((boss?-3.6:-3.9)-ln*1.2-gfd*.6,(boss?28.8:28.2)-gfd*2.4),rx=(boss?2.6:2.2)*k,ry=(boss?3.2:3)*k;for(let y=-Math.ceil(ry);y<=ry;y++)for(let x=-Math.ceil(rx);x<=rx;x++){if((x/rx)**2+(y/ry)**2>1)continue;const X=fc[0]+x,Y=fc[1]+y;if(!inB(X,Y))continue;const rim=(x/rx)**2+(y/ry)**2>.6&&x>0;Tb.set(X,Y,rim?V.cl[0]:V.hole,2)}
  if(boss){const cv=mix(V.hole,V.cl[1],.55);for(let y=-2;y<=2;y++)Tb.set(fc[0]-.3*k,fc[1]+y*k*.8,cv,2);for(let x=-1.6;x<=1;x+=.5)Tb.set(fc[0]+x*k,fc[1]-.4*k,cv,2)}
  if(V.eye){const e=[fc[0]-.6*k,fc[1]-.2*k];Tb.set(e[0],e[1],GHEYE3,2);Tb.set(e[0]-1,e[1],GHEYE3,2)}}
 /* 袖と持ち物：手は見えない。袖の口から竿（大ゆうれいは剣）だけが出ている */
 const{a,h}=ghArm(P,boss),u=[Math.sin(a),Math.cos(a)],n=[-Math.cos(a),Math.sin(a)],H=U(h[0],h[1]),sho=U(-1.2-ln,boss?24.5:23);
 Tw.thick(sho,H,1.9*k,V.cl[2],V.cl[2],V.cl[1],1);{const m=U(h[0]+.4,h[1]);Tw.set(m[0],m[1],V.hole,2);Tw.set(m[0]+1,m[1],V.hole,2)}
 const at=(d,o)=>U(h[0]+u[0]*d+n[0]*(o||0),h[1]+u[1]*d+n[1]*(o||0));
 if(!boss){let lb=20;const bu=h[1]-u[1]*lb;if(bu<-fl&&u[1]>.2)lb=(h[1]+fl)/u[1];J.butt=at(-lb);Tw.thick(at(-lb),at(21),.75*k,GHWOOD[1],GHWOOD[1],GHWOOD[0],1);
  /* 鉤：竿の先から前へ出て、下へ曲がる */const hk=[at(20.5),at(21.3,1.6),at(20.6,3.1),at(19,3.4),at(18.2,2.6)];for(let i=0;i<hk.length-1;i++)Tw.thick(hk[i],hk[i+1],.6*k,GHIRON[2],GHIRON[2],GHIRON[1],1);
  /* 灯りを下げていた輪：灯りはなく、欠けた鉄の輪だけが揺れる。いつも下へ垂れる */const top=at(20.7,1.1),sw=(P.gring||0)+Math.sin(t*.09)*.18*(P.grs==null?1:P.grs),rc=[top[0]+Math.sin(sw)*3.4*k,P.gfloor?Math.min(top[1]+Math.cos(sw)*3.4*k,oy-1-2.1*k):top[1]+Math.cos(sw)*3.4*k]/* gfloor＝輪が床に落ちている（ブレイク）。床より下へ行かない */;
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
 ghComp(B,Tf,()=>gAb);ghComp(B,Tb,af);ghComp(B,Tg,()=>gAb);/* 前の鉄ぐつは、上げると布の前に出る */if(!P.gnoW)ghComp(B,Tw,()=>gA)/* gnoW＝撃破で手を離した（竿・剣は別に描く） */;
 J.tip=U(...ghTipU(P,boss));J.front=U(boss?-9.5:-8.5,14);J.hdF=U(-4,28);J.boots=[[cx+(-4.4+(P.gbx||0)-.4)*k,oy],[cx+(3.6-.4)*k,oy]];J.bootP=[cx+(-4.4+(P.gbx||0))*k,oy-((P.gbl||0)+4)*k];return J}
SPEC.ghost={name:'足音のゆうれい',k:1,hk:1,lk:1,tk:1,pal:PAL.guard,w:{len:0},pose:{},tintable:true,draw:(B,ox,oy,S,P,T)=>ghFig(B,ox,oy,S,P,T,false)};
SPEC.ghostM={name:'鉄ぐつの大ゆうれい',k:1.25,hk:1,lk:1,tk:1,pal:PAL.guard,w:{len:0},pose:{},tintable:true,draw:(B,ox,oy,S,P,T)=>ghFig(B,ox,oy,S,P,T,true)};

/* ---------- 動き ---------- */
const ghE=v=>v<=0?0:v>=1?1:v*v*(3-2*v),ghR=(t,a,b)=>ghE((t-a)/(b-a));
/* 緩急の曲線：ghO＝すばやく出て、ゆっくり止まる。ghI＝ゆっくり出て、最後に一気に（動の一瞬） */
const ghC=v=>v<=0?0:v>=1?1:v,ghO=(t,a,b)=>1-Math.pow(1-ghC((t-a)/(b-a)),3),ghI=(t,a,b)=>Math.pow(ghC((t-a)/(b-a)),3);
/* 打つ・踏む：ゆっくり持ち上げ、上で一瞬止め、1Fで落とす（「コツ」と鳴る瞬間だけが速い） */
const ghTapV=(t,T)=>t>=T-9&&t<T-2?ghO(t,T-9,T-3):t>=T-2&&t<T?1:0;
/* 足音：床に灰色の小さな弧。モブは土ぼこりも足の形も残さない（足がない）。大ゆうれいは土ぼこりと、鉄ぐつの跡が少し残る。どちらにも、床の印（ghMark）が現れるまで残る */
function ghStep(B,x,d,boss){if(d<0||d>=(boss?40:14))return;
 if(d<12){const r=3+d*(boss?1.3:1.1),c=d<5?GHSND[0]:GHSND[1];for(let a=-1;a<=1;a+=.16){if((boss&&d%3===2)||(Math.round(a*20)+d)%4===0)continue;B.set(x-Math.sin(a)*r,FL-2-Math.cos(a)*r*.75,c,4)}
  if(boss&&d<10){const r2=r+3.5;for(let a=-.8;a<=.8;a+=.2)B.set(x-Math.sin(a)*r2,FL-2-Math.cos(a)*r2*.75,GHSND[1],4)}}
 if(boss&&d<9)for(let j=0;j<6;j++){const s=j%2?1:-1,xx=x+s*(2+j+d*.6),yy=FL-1-((j*3)%2)-(d<3?d*.5:Math.max(0,1.5-(d-3)*.25));B.set(xx,yy,d<4?GHDUST[0]:GHDUST[1],5)}
 if(boss){/* 鉄ぐつの跡：つま先を主人公へ向けた、二つの四角（少しずつ消える） */const c=d<24?'#141117':'#1c1920';for(const[dx,w]of[[-4,4],[1,3]])for(let i=0;i<w;i++){B.set(x+dx+i,FL,c,5);if(i>0&&i<w-1&&d<30)B.set(x+dx+i,FL+1,c,5)}}}
/* 足音の床の印（変更 T272、ゲームの T267）：脚はないが、足音そのものは本物なので、鳴った所の床のほこりが、足の形ではない一本のうすい筋に押される。
   幅7・高さ2。置いた直後の6Fだけ少し明るい（光らない、くすんだ灰）。現れる（＋2F）まで残り、並んだ数で何歩目かを数えられる（音を切っていても）。現れると、足音が体へもどり、筋も消える */
const GH_MARK_W=7;
function ghMark(B,x,d,on){if(d<0||!on)return;const x0=Math.round(x-GH_MARK_W/2),c=d<6?'#b4aec4':'#7c7690';for(let i=0;i<GH_MARK_W;i++){B.set(x0+i,FL-1,c,5);if(i>0&&i<GH_MARK_W-1)B.set(x0+i,FL-2,c,5)}}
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
  fx:(B,J,t)=>{D.TP.forEach((T,i)=>{const d=t-T;if(d<0||d>=10)return;const p=boss?J.boots[i%2]:J.butt;if(!p)return;const r=3+d*1.1;for(let a=-1.2;a<=1.2;a+=.15){if((Math.round(a*20)+d)%4===0||Math.abs(a)<.45)continue;B.set(p[0]-Math.sin(a)*r,p[1]-2-Math.cos(a)*r*.8,d<5?GHSND[0]:GHSND[1],4)}});D.S.forEach((s,i)=>{ghStep(B,D.X[i],t-s,boss);ghMark(B,D.X[i],t-s,t<D.A+2)});ghTrail(B,M,t,EXX,k,boss,D.H-3,D.H+1)},cap,why});return M}
/* 重い踏みこみ（大ゆうれいだけ）：C＝鉄ぐつが上がりきって止まる、H＝C＋28 */
const GM_C=26,GM_H=GM_C+40,GM_LEN=GM_H+58,GM_NB=2,GM_BF=(GM_H-GM_C)/GM_NB,GM_JOLT=2.2;/* 拍：上がりきってから20Fおきに2回きしみ、止まった次の拍で踏み下ろす（変更 T232。ゲームの T218・T238 に合わせた。T238 で拍を14F→20F、溜め28F→40F） */
const gmStompPP=(P,t)=>{gmIdlePP(P,t);const fw=-34;P.gx=0;
 if(t>=6&&t<GM_H+22){P.gx=fw*ghO(t,6,14);P.gbb=0;/* 前へは、すべるように一気に寄る（8F） */
  /* 鉄ぐつを高く上げる（見える）。体はうしろへ反って、重さを鉄ぐつへ乗せる。上げきる所で少し上へ行きすぎ、戻って止まる */
  const up=ghR(t,10,GM_C-2),ov=t>=GM_C-2&&t<GM_C+4?Math.sin(ghC((t-GM_C+2)/6)*Math.PI)*1.2:0;P.gback=up;P.gbl=up*12+ov;P.gbx=-up*4.6;P.gln=.4*up;P.gfy=up*3.2+ov*.3;
  if(t>=GM_C+4&&t<GM_H-2){const v=(t-GM_C-4)/(GM_H-6-GM_C);P.gbl=12-.8*v;P.gfy=3.2-.3*v}/* 予兆の間は、ほとんど動かない。ごくわずかに沈むだけ（静） */
  {const d=t-GM_C,k=Math.floor(d/GM_BF),u=d-k*GM_BF;if(d>=GM_BF&&k<GM_NB&&u<8){const j=Math.sin(u/8*Math.PI);P.gbl-=GM_JOLT*j;P.gfy-=.3*GM_JOLT*j}}/* 二つめのきしみで、上げた鉄ぐつが重さでがくっと沈んで戻る（変更 T232、ゲームの T238。光らないまま体で拍を見せる。一つめは上げきりの行きすぎが拍） */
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
  '竿の石突きで、床をコツ・コツと歩く数だけ打ってから（札は4つ）、その場ですうっと消える。見えないまま、足音だけが18Fおきに近づいてくる（灰色の小さな弧と、鳴った所の床に残る、うすい一本の筋。土ぼこりも足の形も残らない。筋は現れるまで残る）。足音が止まった次の拍で、主人公の前に、竿を振り上げた構えのまま現れ、振り上げたまま、ゆっくり浮くだけ。その次の拍で、鉤を振り下ろす。最後の足音から36Fで当たる。',
  '光らない（音で読む）。足音の数は2つか4つ（いまのゲームと同じ。資料集の札は4つ）。消える前に打つ数が、歩く数（夜回りが拍子木で見回りを知らせた癖）。だから最後の足音が分かり、そこから36Fで当たる（合図から当たりまで28F以上）。止まった次の拍で現れ、その次の拍で斬る（18Fと18F）。現れたときには、もう構えている（静）ので、振り下ろし（動）だけを待てばよい。脚はないが、足音そのものは本物なので、鳴った所の床のほこりだけが一本のうすい筋に押される（足の形も土ぼこりもない。鉄ぐつの跡が残る大ゆうれいとの見分け）。筋は現れるまで残るので、音を切っていても並んだ数で何歩目かを数えられる（変更 T272、ゲームの T267）。軌跡も灰色で、合図の色を使わない。');
 mv({f:'ghostM',ox:0,id:'gm_idle',n:'立ち絵',bg:'def',len:130,keys:[K(0,{}),K(130,{})],pp:gmIdlePP,
  cap:'大きなずきんの布。頭の形は平らで、布の下に筒形の兜があるように見える。顔の穴の奥に、十字ののぞき穴が暗く見える。胸には紺の前垂れの切れはし（鈍い金のふち、まん中に閉じた門の紋がうすく残る）。すその下には、本物の鉄ぐつが二つだけ床に立っていて、すそと鉄ぐつのあいだには何もない。鈍い剣を、切っ先を下げて持つ。ときどき、その場で鉄ぐつを片方ずつ小さく踏む。',
  why:'昔の門番。光を奪われて、残ったのは見回りの足音と、鉄ぐつ・紺の布切れ・剣。鉄ぐつだけは本物の鉄なので、大ゆうれいの足音だけが重く、床に跡が残る。平らな頭と十字は、門番の筒形の兜（「拾われたもの」の門番が、ここにいる）。照り返しも影もないのはモブと同じ。'});
 ghStepMove('ghostM','gm_step',true,
  'その場で鉄ぐつを、歩く数だけ踏んでから消え、見えないまま足音が18Fおきに近づく。鉄の硬い足音で、一歩ごとに床に土ぼこりと鉄ぐつの跡が残る（跡は少しずつ消える）。モブと同じ床の印（うすい一本の筋）も、現れるまで残る。足音が止まった次の拍で、主人公の前に、剣を振り上げた構えのまま現れ、その次の拍で振り下ろす。最後の足音から36Fで当たる。',
  'モブと同じ読み方（光らない・踏んだ数が歩く数・足音が止まった次の拍で現れ、その次で斬る）。当たりはふつう（白）で、重いのは見えたまま鉄ぐつを高く上げる「重い踏みこみ」だけ。足跡が残るのは、鉄ぐつが本物の鉄だから。跡を見れば、どこまで近づいたかも分かる。床の印はモブと同じで、音を切っていても歩数を数えられる（変更 T272、ゲームの T267）。');
 const M=mv({f:'ghostM',ox:0,id:'gm_stomp',n:'重い踏みこみ（光らない・重い一撃）',bg:'def',len:GM_LEN,keys:[K(0,{}),K(GM_LEN,{})],pp:gmStompPP,
  cues:[{t:GM_C,col:'r',silent:true}],hits:[GM_H],hitCol:'r',
  fx:(B,J,t)=>{const d0=t-GM_C,d=d0%GM_BF,n=Math.floor(d0/GM_BF);if(d0>=0&&n<GM_NB&&d<10){/* 鉄がきしむ：拍ごとに、鉄ぐつのまわりに細かい灰色の弧（ギッ・ギッ。二つめは一回り大きい＝音が一段上がる） */const p=J.bootP,w=1+n*.35;for(let a=-.6;a<=.6;a+=.3){B.set(p[0]-4-d*.5*w,p[1]+1+a*4*w,GHSND[d<5?0:1],4);B.set(p[0]+8+d*.5*w,p[1]+1+a*4*w,GHSND[1],4)}}
   gmShock(B,J.bootP[0]+1,t-GM_H)},
  cap:'見えたまま前へ寄りながら、片方の鉄ぐつを高く上げ、体をうしろへ反らせて止まる。鉄ぐつは上げたまま、ゆっくり沈むだけ。そのあいだ、鉄が20Fおきに2回きしむ（ギギッ・ギギッ。灰色の弧。二つめで上げた鉄ぐつががくっと沈む。ゲームでは床を打つ音と分けた上がる音と、小さなゆれ）。きしみが止まった次の拍（40F）で、主人公の手前へ一気に踏み下ろす。床がゆれ、低い「ゴン」。土ぼこりが主人公の方へ走る。',
  why:'中ボスだけの技（2026-12-04 Ibuki：鉄ぐつを高く上げる構え〈見える〉→ 光らない重い一撃、低い「ゴン」）。光らないが、鉄ぐつが上がって止まった構えで「重い一撃が来る」と分かる（構えで重さが分かる）。光らない＝ゆうれい、重い＝赤の当たり、を一つに重ねて教える。鉄ぐつが本物の鉄だから、この踏みこみだけが重い。'});
}
ghCards();
/* ---------- T079：出現・ひまなとき・パリィされ・ブレイク・やられ・撃破 ----------
   どれも光らない。止める所は長く、動く所は短く速く（技と同じ緩急）。主人公の持ち物の形の手がかりは入れない。
   攻撃の予兆（床を打つ・消える・振り上げる・鉄ぐつを上げる）は、出現とひまなときに使わない。 */
const GH_REST={gx:0,gA:1,gl:0,gln:0,gr:0,gs:0,gtap:0,gfy:0,gring:0,gchk:0,gdrop:0,gfl:0,gbl:0,gbb:0,gbx:0,gback:0,grs:1,gfloor:0};
/* 斬られた布のすき間：中は空っぽ。顔の穴と同じ暗さの筋が開いて、14Fで閉じる（布の上だけに描く） */
function ghSlit(B,J,d,up,boss){if(d<0||d>=24)return;const V=(boss?GMV:GHV)[J.P.tint]||GHV.n,c=add(J.front,[(boss?7:6)*J.k,(up?-5:-1)*J.k]),L=(boss?10:8)*J.k*(d<8?1:1-(d-8)/16),dx=up?.6:-.6;
 for(let i=-L/2;i<=L/2;i+=.5){const x=c[0]+i*dx,y=c[1]+i*.8,w=Math.abs(i)<L/2-1.5?2:1;for(let q=0;q<w;q++){const tg=B.tag(Math.round(x+q),Math.round(y));if(tg===1||tg===2)B.set(x+q,y,V.hole,4)}const e=B.tag(Math.round(x+w),Math.round(y));if(e===1||e===2)B.set(x+w,y,V.cl[0],4)}}
/* 撃破で手を離した竿：石突きを床につけたまま、前へ倒れる。鉤と欠けた輪を描く（輪は別に描けるようにする） */
function ghPoleAt(B,bt,a,k,alpha,fl){const T=new Buf(B.w,B.h),u=[Math.sin(a),Math.cos(a)],n0=[-Math.cos(a),Math.sin(a)],sg=fl||1,n=[n0[0]*sg,n0[1]*sg]/* fl＝-1：前へ倒れたとき、鉤が床へめりこまないよう上へ曲げる */,P=(d,o)=>[bt[0]+(u[0]*d+n[0]*(o||0))*k,bt[1]-(u[1]*d+n[1]*(o||0))*k];
 T.thick(P(0),P(41),.75*k,GHWOOD[1],GHWOOD[1],GHWOOD[0],1);const hk=[P(40.5),P(41.3,1.6),P(40.6,3.1),P(39,3.4),P(38.2,2.6)];for(let i=0;i<hk.length-1;i++)T.thick(hk[i],hk[i+1],.6*k,GHIRON[2],GHIRON[2],GHIRON[1],1);
 T.outline();ghComp(B,T,()=>alpha);return P(40.7,1.1)}
function ghRingAt(B,c,k,rot,flat){const T=new Buf(B.w,B.h),fy=flat==null?1:1-flat*.75;for(let b=0;b<Math.PI*2;b+=.18){if(b>.5&&b<1.4)continue;T.set(c[0]+Math.cos(b+rot)*2.1*k,c[1]+Math.sin(b+rot)*2.1*k*fy,b>2.6&&b<4.6?GHIRON[1]:GHIRON[2],1)}T.outline();ghComp(B,T,()=>1)}
/* くらやみへほどける：黒い糸が床へ引きこまれる（紫は使わない） */
function ghUnravel(B,cx,w,d,n,top,into){if(d<0||d>=46)return;for(let i=0;i<n;i++){const h1=hsh(i,21),h2=hsh(i,22),life=22+h2*20,e=d-h1*12;if(e<0||e>life)continue;const x0=cx+(h1-.5)*w,y0=FL-1-top*hsh(i,23),u=e/life,x=into?lerp(x0,into[i%into.length][0],u):x0+Math.sin(e*.2+i)*.8,y=into?lerp(y0,into[i%into.length][1],u):y0+u*(FL-y0+2);
 for(let j=0;j<3;j++){const yy=y-j;if(yy<FL)B.set(x,yy,j?'#22142e':'#0c0614',4)}}}
function ghCards2(){const bg='def';
 /* ===== 出現 ===== */
 /* モブ：見回りの道すじどおり、暗がりの右からすべってきて持ち場で止まる。灯りのない竿をかかげて暗がりをのぞくと、
    こんどは何かがいる（主人公）。揺れていた輪が、ぴたりと止まる。じっと見たまま、ゆっくり竿を下ろして構えにつく */
 {const GL=30,PK=44,FD=74,LW=[104,128];
  mv({f:'ghost',ox:0,id:'gh_enter',n:'出現：見回りの途中で、こちらに気づく',bg,len:150,keys:[K(0,{}),K(150,{})],
   pp:(P,t)=>{Object.assign(P,GH_REST);P.gA=ghO(t,0,18);P.gx=30*(1-ghO(t,0,GL));
    const pk=t<PK?0:t<LW[0]?ghO(t,PK,PK+6):1-ghR(t,LW[0],LW[1]);P.gl=pk;P.gln=pk*.5;P.gring=pk*-.3;
    if(t>=FD&&t<LW[0]+6){const j=t<FD+3?ghO(t,FD,FD+3):1-ghR(t,FD+3,FD+16);P.gfy+=1.6*j;P.gring+=-.7*j*Math.max(0,1-(t-FD)/10);P.grs=0;P.gln+=.12*ghO(t,FD,FD+4)}},
   cap:'暗がりの右から、見回りの道すじどおりにすべってきて、持ち場で止まる（濃くなりながら）。いつもの癖で、灯りのない竿を前へかかげて暗がりをのぞく。こんどは、そこに何かがいる。ぴくりと浮き上がり、揺れていた輪が、ぴたりと止まる。じっと見たまま、ゆっくり竿を下ろして、いつもの持ち方に戻る。光らない。',
   why:'立ち絵の癖（のぞいても何も照らない）と同じ動きで、一度だけ「いる」になる。照らすものを持たない夜回りが、くらやみの中で、光を持つ主人公だけを見つける。輪が止まるのは、見回りの足が止まったしるし。消える・床を打つ・振り上げる（技の予兆）は使わない。'})}
 /* 大ゆうれい：持ち場には、空の鉄ぐつが二つだけ立っている。上の暗がりから布が下りてきて、鉄ぐつの上に止まる（すき間は残る） */
 {const B0=24,DN=58;
  mv({f:'ghostM',ox:0,id:'gm_enter',n:'出現：空の鉄ぐつの上に、布が下りてくる',bg,len:150,keys:[K(0,{}),K(150,{})],
   pp:(P,t)=>{Object.assign(P,GH_REST);P.gAb=1;P.gA=ghR(t,B0,B0+16);P.gfy=t<B0?18:18*(1-ghO(t,B0,DN));if(t>=DN&&t<DN+10)P.gfy-=Math.sin((t-DN)/10*Math.PI)*.9},
   cap:'持ち場には、はじめ空の鉄ぐつが二つだけ立っている。上の暗がりから、大きなずきんの布がゆっくり下りてきて（濃くなりながら）、鉄ぐつの少し上で止まり、少し沈んで落ちつく。すそと鉄ぐつのあいだには何もないまま。光らない。',
   why:'鉄ぐつだけが本物の鉄で、持ち場に残っていたのは鉄ぐつのほう。くらやみに拾われた門番は、鉄ぐつのある所へ戻ってくる（撃破の最後の絵は、この最初の絵と同じ）。鉄ぐつは動かない（鉄ぐつを上げるのは重い踏みこみの予兆なので、出現には使わない）。'})}
 /* ===== ひまなとき ===== */
 /* モブ：灯りのない輪を顔の穴の前へ寄せ、軽くゆすって、灯りがつくのを待つ。つかない。もう一度。あきらめて下ろす */
 {const UP=[20,30],SH1=[40,56],SH2=[74,84],DW=[106,130];
  mv({f:'ghost',ox:0,id:'gh_bored',n:'ひまなとき：灯りのない輪をのぞきこむ',bg,len:160,keys:[K(0,{}),K(160,{})],
   pp:(P,t)=>{Object.assign(P,GH_REST);const c=t<UP[0]?0:t<DW[0]?ghO(t,UP[0],UP[1]):1-ghR(t,DW[0],DW[1]);P.gchk=c;P.gln=.4*c;P.gfy=1.8*c;P.grs=1-c*.85;
    if(t>=SH1[0]&&t<SH1[1])P.gring=Math.sin((t-SH1[0])*.9)*.5*(1-(t-SH1[0])/(SH1[1]-SH1[0]));if(t>=SH2[0]&&t<SH2[1])P.gring=Math.sin((t-SH2[0])*.9)*.3*(1-(t-SH2[0])/(SH2[1]-SH2[0]));
    if(t>=DW[0]&&t<DW[1]+16)P.gfy+=-.7*Math.sin(ghC((t-DW[0])/(DW[1]+16-DW[0]))*Math.PI)},
   cap:'竿を短く持ち直して立て、鉤に下がった欠けた輪を、顔の穴のすぐ前へ寄せる。輪を軽くゆすって、灯りがつくのを待つ。つかない。もう一度、小さくゆする。やはりつかない。少し沈んで、ゆっくり竿を下ろす。光らない。',
   why:'灯りを下げていた輪に、灯りはもうない。それでも夜回りは、ときどき灯りを確かめる（立ち絵の「かかげてのぞく」と同じく、照らすものがないのに続いている癖）。竿は前へ振り上げず、床も打たないので、技の予兆と取り違えない。'})}
 /* 大ゆうれい：すそを浮かせて、足もとをのぞきこむ。すそと鉄ぐつのあいだには何もない */
 {const UP=[22,36],DW=[92,120];
  mv({f:'ghostM',ox:0,id:'gm_bored',n:'ひまなとき：足もとをのぞきこむ（何もない）',bg,len:160,keys:[K(0,{}),K(160,{})],
   pp:(P,t)=>{Object.assign(P,GH_REST);const c=t<UP[0]?0:t<DW[0]?ghO(t,UP[0],UP[1]):1-ghR(t,DW[0],DW[1]);P.gfy=4.2*c;P.gln=1.05*c;P.gfd=c;if(t>=58&&t<74)P.gln+=.15*Math.sin((t-58)/16*Math.PI)},
   cap:'布がすっと浮き上がり、体を前へ折って、足もとをのぞきこむ。すそと鉄ぐつのあいだが広がって、何もないのがよく見える。しばらくのぞいて、少し首をかしげ、ゆっくり元の高さへ戻る。鉄ぐつも剣も動かない。光らない。',
   why:'自分にもう足がないことを、門番はまだ分かっていない（よく見た人だけが気づく「すき間」を、本人がのぞく）。鉄ぐつは床から上げず、剣も上げないので、重い踏みこみ・足音のあと斬るの予兆と取り違えない。'})}
 /* ===== パリィされ（大だけ。どの技も一撃） ===== */
 const kitM=(kind,th,P)=>({gs:0,gr:0,gfl:1.1,gl:0,gtap:0,gln:-1.15,gfy:(P.gfy||0)+5.5,gx:(P.gx||0)+13,gring:1.3,gA:1});
 const kitB=(kind,th,P)=>({gs:0,gr:0,gfl:1.1,gl:0,gln:-1.1,gfy:(P.gfy||0)+3.5,gx:(P.gx||0)+10,gA:1});
 const kitS=(kind,th,P)=>({gbl:0,gbx:2.5,gbb:0,gback:0,gfl:1,gln:-1.4,gfy:(P.gfy||0)+3,gx:(P.gx||0)+10});/* 鉄ぐつは上げない（上げると踏みこみの構えに見える）。床をうしろへ滑り、布だけ大きく反る */
 const solid=P=>{P.gA=1}/* 重い踏みこみは消えない技なので、まぜた形でも濃さはそのまま */;
 const clank=(B,J,t,Hc,stop)=>{/* 弾かれた鉄が「カン」：灰色の小さな弧（光らない） */const d=t-Hc[0]-stop;const p=J.tip;if(d>=0&&d<8&&p)for(let a=-1;a<=1;a+=.25)B.set(p[0]+Math.cos(a)*(3+d),p[1]-Math.sin(a)*(3+d)*.8,d<4?GHSND[0]:GHSND[1],4)};
 parriedCard({id:'gh_pry',src:'gh_step',n:'パリィされ（大）：鉤がうしろへ流れ、のけぞる',kit:kitM,rx:[{kind:'b'}],fx:clank,
  cap:'振り下ろした鉤を弾かれると、竿が手の中で回って、鉤が先を下にしてうしろへ流れ、布が大きくうしろへのけぞって浮き上がる。欠けた輪が大きく振れて、鉄の小さな音（灰色の弧）。そのあと、いつものように消えて、持ち場に戻る。光らない。',
  why:'攻撃したのは竿の先の鉤なので、崩れるのも鉤から。一撃の技なので、パリィされは大だけ。軽い布の体なので、のけぞりは大きく、浮き上がる。竿を頭上で水平にかかげる構え（足音のあと斬るの予兆）とは、鉤の向きが上下逆なので、もう一度振りかぶったようには見えない。'});
 parriedCard({id:'gm_pry',src:'gm_step',n:'パリィされ（大）：剣がうしろへ流れ、のけぞる',kit:kitB,rx:[{kind:'b'}],fx:clank,
  cap:'振り下ろした剣を弾かれると、剣先が下を向いたままうしろへ流れ、布が大きくうしろへのけぞる。鉄ぐつは床にのこったまま。そのあと消えて、持ち場に戻る。光らない。',
  why:'攻撃したのは剣なので、崩れるのも剣から。鉄ぐつは重く床に残る（体だけがのけぞるので、すき間が斜めにのびる）。剣を頭上にかかげる構えとは、剣先の向きが逆。'});
 parriedCard({id:'gm_pry2',src:'gm_stomp',n:'パリィされ（大）：鉄ぐつをはね返され、うしろへよろける',kit:kitS,rx:[{kind:'b'}],pp:solid,
  fx:(B,J,t,Hc,stop)=>{const d=t-Hc[0]-stop;if(d>=0&&d<10)for(let a=-1.2;a<=1.2;a+=.24)B.set(J.bootP[0]+2+Math.cos(a)*(4+d),J.bootP[1]-Math.sin(a)*(3+d)*.7,d<5?GHSND[0]:GHSND[1],4)},
  cap:'踏み下ろした鉄ぐつを弾かれると、鉄ぐつが床の上をうしろへ滑り、布だけがうしろへ大きく反ってよろける。鉄の低い音（灰色の弧）。そのあと、ゆっくり持ち場へ戻る。光らない。',
  why:'重い踏みこみで攻撃したのは鉄ぐつなので、崩れるのも鉄ぐつから。重い一撃を返されたので、よろけも大きい。鉄ぐつは床から上げない（上げると重い踏みこみの構えと同じ絵になる）。'});
 /* ===== ブレイク ===== */
 /* モブ：浮いていられなくなり、すそが床まで沈む。竿を取り落としかけて、鉤の先が前の床につき、輪は床に転がる */
 const BRKM=t=>Object.assign({},GH_REST,{gx:-6,gfy:-4.4+Math.sin(t*.06)*.3,gln:.32+Math.sin(t*.045)*.03,gdrop:1,grs:0,gfloor:1,gring:.9});
 parriedCard({id:'gh_brk',src:'gh_step',n:'ブレイク：床まで沈み、鉤が床につく',kit:kitM,rx:[{kind:'b'}],fx:clank,brk:{at:4,P:BRKM,star:J=>add(J.hdF,[0,-10])},
  cap:'鉤を弾かれてのけぞったあと、浮いていられなくなり、すそが床まで沈む。前へうなだれ、竿を取り落としかけて、鉤の先が前の床につく。欠けた輪は床に転がったまま。頭の上をうすい青の星が回る。光らない。',
  why:'いつも床から浮いているものが、床まで沈む＝いま斬れる。構え（竿を振り上げて止める）とは、高さも竿の向きも逆なので、取り違えない。撃破とちがい、ずきんの形は残り、竿も手から離れない（まだ立ち直る）。'});
 recoverCard({id:'gh_rec',f:'ghost',ox:0,bg,n:'ブレイク：斬られて、すっと浮き上がる',P:BRKM,idle:()=>Object.assign({},GH_REST,{gx:-6}),snap:6,star:J=>add(J.hdF,[0,-10]),
  react:(P,a,b)=>{const A=kb(a,6),Bk=kb(b,8);P.gx+=1.5*A+2.5*Bk;P.gln-=.15*Math.max(A,Bk)},
  cap:'床まで沈んだまま斬られる。二太刀目のあと、すっと浮き上がり、竿を引き寄せて、いつもの持ち方に戻る（少し行き過ぎて戻る）。輪がまた揺れはじめる。',
  why:'立て直しは一瞬。浮き上がる＝また見回りが始まる。'});
 /* 大ゆうれい：布が鉄ぐつの上まで沈みこみ、すき間が閉じる。前へうなだれ、剣先が床につく */
 const BRKB=t=>Object.assign({},GH_REST,{gx:-6,gfy:-4.6+Math.sin(t*.05)*.25,gln:.8+Math.sin(t*.04)*.03,gdrop:1,gfd:1.3});
 parriedCard({id:'gm_brk',src:'gm_stomp',n:'ブレイク：布が鉄ぐつの上へ沈む',kit:kitS,rx:[{kind:'b'}],pp:solid,brk:{at:4,P:BRKB,star:J=>add(J.hdF,[0,-12])},
  cap:'鉄ぐつをはね返されてよろけたあと、布が鉄ぐつの上まで沈みこみ、すそと鉄ぐつのあいだのすき間が閉じる。前へ深くうなだれて顔の穴が下を向き、剣は手から抜けかけて前の床に寝る。頭の上をうすい青の星が回る。光らない。',
  why:'いつもあいているすき間が閉じる＝鉄ぐつに体をあずけた＝いま斬れる。重い踏みこみの構え（鉄ぐつを高く上げて体を起こす）とは、高さも形も逆。'});
 recoverCard({id:'gm_rec',f:'ghostM',ox:0,bg,n:'ブレイク：斬られて、布が浮き上がる',P:BRKB,idle:()=>Object.assign({},GH_REST,{gx:-6}),snap:6,star:J=>add(J.hdF,[0,-12]),
  react:(P,a,b)=>{const A=kb(a,6),Bk=kb(b,8);P.gx+=1*A+2*Bk;P.gln-=.12*Math.max(A,Bk)},
  cap:'沈んだまま斬られる。二太刀目のあと、布がすっと浮き上がって、鉄ぐつとのあいだにまたすき間が開き、剣を引き上げて構えに戻る（少し行き過ぎて戻る）。',
  why:'すき間が開き直る＝もう斬りどきではない。'});
 /* ===== やられ ===== */
 hurtMove('ghost','gh_hurt',{react:(P,a,b)=>{const A=kb(a,6),Bk=kb(b,9),m=Math.max(A,Bk);P.gl=0;P.gln=(P.gln||0)*(1-m)-.3*A-.45*Bk;P.gx=(P.gx||0)+3*A+6*Bk;P.gfy=(P.gfy||0)+1*A+2*Bk;P.gring=(P.gring||0)*(1-m)+.6*A+1*Bk;P.gr=.25*Bk},
  fx:(B,J,t,a,b)=>{ghSlit(B,J,a,false,false);ghSlit(B,J,b,true,false)},
  cap:'斬られると、布がうしろへ押されてのけぞり、浮き上がる。輪が大きく揺れる。斬られた所の布が裂けて、中の空っぽの暗さがのぞき、すぐ閉じる。血も、くらやみのしみ出しもない。光らない。',
  why:'中には何もない（布だけが見回りを続けている）。斬った手応えは、布が裂けて空っぽがのぞくことで見せる。'});
 hurtMove('ghostM','gm_hurt',{react:(P,a,b)=>{const A=kb(a,6),Bk=kb(b,9),m=Math.max(A,Bk);P.gbl=0;P.gbb=0;P.gln=(P.gln||0)*(1-m)-.22*A-.35*Bk;P.gx=(P.gx||0)+2*A+4*Bk;P.gfy=(P.gfy||0)+.6*A+1.2*Bk},
  fx:(B,J,t,a,b)=>{ghSlit(B,J,a,false,true);ghSlit(B,J,b,true,true);for(const d of[a,b])if(d>=0&&d<10)for(const p of J.boots)for(let j=0;j<4;j++)B.set(p[0]+6+j*2+d*.5,FL-1-((j+d)%2),d<5?GHDUST[0]:GHDUST[1],5)},
  cap:'斬られると、布がうしろへ押されてのけぞる。鉄ぐつごと床をこすって下がり、土ぼこりが立つ。斬られた所の布が裂けて、中の空っぽの暗さがのぞき、すぐ閉じる。光らない。',
  why:'中身のない布と、本物の鉄ぐつ。鉄ぐつは重いので、モブほどは下がらない。'});
 /* ===== まほうのやられ（T172。2026-12-13 Ibuki「ゆうれいは溜めて強力なものではなくひかりが効く」） =====
    まほうは上から来る（頭上に開いた門のすき間から、ひかりの一筋）。光を持たない者は、光を受けると布が上から透けて、中に何もないことが見える。
    モブは、灯りのない輪が一瞬だけ光を受けて、灯ったように見えて、すぐ消える。大ゆうれいは、布が透けるなか、紺の前垂れと鉄ぐつだけが影になる（昔の門番の名残）。
    布はすぐ閉じる。光の色は主人公のまほうの色で、合図の4色は使わない */
 for(const boss of[false,true]){const f=boss?'ghostM':'ghost',id=boss?'gm_mhurt':'gh_mhurt',HC=8,OPN=16,HM=22,MS=4,SW=7/* 布が上から透けきるまで */,HO=MS+12/* 透けたまま */,CLS=8/* 閉じる */,COL=['#7fe3ff','#e8fbff'],SIL='#09070d';
  const HKEYS={keys:[K(0,{}),K(HC,HP_.magic,'out'),K(HM-2,HP_.magic),K(HM+2,{ua:-1.5,fa:-1.7,sw:-1.05,lean:.05,x:-2},'in'),K(HM+MS+10,{ua:-1.5,fa:-1.7,sw:-1.05,lean:.05,x:-2}),K(HM+MS+36,{},'io'),K(120,{})]};
  const CE=HM+HO+CLS/* 布が閉じきる */;
  mv({f,ox:0,id,n:boss?'やられ：まほう（布が透け、前垂れと鉄ぐつだけが影になる）':'やられ：まほう（布が透け、灯りのない輪が一瞬灯る）',bg,len:120,noHero:false,heroP:t=>poseAt0(HKEYS,t,hbase()),keys:[K(0,{}),K(120,{})],
   pp:(P,t)=>{Object.assign(P,GH_REST);const d=t-HM;if(d<0)return;
    if(d<MS)P.x=(P.x||0)+((t&1)?1:-1)*(boss?.8:1.2)*(1-d/MS);/* 止めの震え */
    /* 上から押されて沈み、のけぞる（光に弱い）。透けているあいだは、そのまま止まる */
    const s=ghO(t,HM,HM+MS),r=t<CE?0:ghR(t,CE,CE+(boss?30:26));
    if(!boss){P.gfy=-3.2*s*(1-r)+(t>=CE&&t<CE+26?Math.sin((t-CE)/26*Math.PI)*.8:0);P.gln=-.45*s*(1-r);P.gring=(1.1*s-Math.sin(Math.max(0,d-MS)*.25)*.5*s)*(1-r);P.grs=1-.8*s*(1-r)}
    else{P.gfy=-1.6*s*(1-r);P.gln=-.32*s*(1-r);/* 閉じたところで、鉄ぐつごと床をこすって下がり、ゆっくり持ち場へ戻る */const b=t<CE?0:t<CE+6?ghO(t,CE,CE+6):1-ghR(t,CE+20,CE+56);P.gx=5*b}},
   fx:(B,J,t)=>{const d=t-HM,P=J.P,k=J.k,V=(boss?GMV:GHV)[P.tint]||GHV.n,cx=Math.round(J.hdF[0]+(boss?2.4:2)*k);
    if(t>=HC&&t<HM+2){const q=Math.min(1,(t-HC)/6),rx=10*q;for(let a=0;a<48;a++){const th=a/48*TAU;B.set(HXX+Math.cos(th)*rx,FL+1+Math.sin(th)*3,COL[0],4)}const tp=heroTip(t,HKEYS);if(t>=HC+4)for(let i=-2;i<=2;i++){B.set(tp[0]+i,tp[1],i?COL[1]:'#ffffff',5);B.set(tp[0],tp[1]+i,i?COL[1]:'#ffffff',5)}}/* 足元の魔法陣、剣先の星（ほかの敵のまほうと同じ） */
    const op=t<OPN?0:t<HM+MS+6?Math.min(.25,(t-OPN)/3):Math.max(0,.25*(1-(t-HM-MS-6)/6));skyGate(B,cx,6,op,SPDN[1],'#c8f4ff');/* 頭上の門のすき間 */
    const top=J.hdF[1]-(boss?7.4:6.2)*k;
    if(t>=HM-2&&t<HM+MS+8){const q=t<HM?1:Math.max(0,1-Math.max(0,d-MS)/8),y1=t<HM?2+(top-2)*(t-HM+2)/2:top;lightRay(B,cx,y1,q,COL)}/* 一筋：ずきんの頭まで */
    if(boss){const e=t-CE;if(e>=0&&e<10)for(const p of J.boots)for(let j=0;j<4;j++)B.set(p[0]+6+j*2+e*.5,FL-1-((j+e)%2),e<5?GHDUST[0]:GHDUST[1],5)}/* 鉄ぐつごと床をこすって下がる：土ぼこり */
    if(d<0||t>=CE)return;
    /* 布だけの型（竿・剣・鉄ぐつを除く）。B の画素がこの型と同じ所だけが布 */
    const Tm=new Buf(B.w,B.h);ghFig(Tm,EXX,FL,SPEC[f],Object.assign({},P,{gnoW:1,gAb:0}),t,boss);
    /* 袖も布：竿・剣ごと描いた型から、布の色の所だけを足す */const Tw2=new Buf(B.w,B.h);ghFig(Tw2,EXX,FL,SPEC[f],Object.assign({},P,{gAb:0}),t,boss);const CLC=new Set([...V.cl,V.hole]);
    for(let i=0;i<Tw2.c.length;i++)if(!Tm.c[i]&&Tw2.c[i]&&CLC.has(Tw2.c[i])){Tm.c[i]=Tw2.c[i];Tm.t[i]=Tw2.t[i]}
    let y0=1e9,y1=-1;for(let i=0;i<Tm.c.length;i++){if(!Tm.c[i]||Tm.t[i]===5)continue;const y=(i/CW)|0;if(y<y0)y0=y;if(y>y1)y1=y}
    const ys=d<2?y1+1:lerp(y0,y1+1,Math.min(1,(d-1)/SW))/* 上から透けていく境目 */,cl=t<HM+HO?1:1-(t-HM-HO)/CLS/* 閉じる：下から点々と戻る */,full=d>=1+SW;
    const NV=boss?new Set([V.navy[0],V.navy[1],V.thr,mix(V.thr,V.navy[1],.55)]):null,silP=[];
    for(let i=0;i<Tm.c.length;i++){const c=Tm.c[i];if(!c||B.c[i]!==c||Tm.t[i]===5)continue;const x=i%CW,y=(i/CW)|0;if(c===GHEYE3)continue;/* 紫の段の目は、くらやみのもの。透けない */
     if(d<2){B.c[i]=Tm.t[i]===3?COL[1]:'#ffffff';continue}/* 当たった瞬間：布ぜんぶが白く */
     if(y>=ys||(cl<1&&hsh(x,y)>cl*(.4+.6*(y-y0)/(y1-y0+1))))continue;
     if(NV&&NV.has(c)){B.c[i]=SIL;silP.push(i);continue}/* 紺の前垂れ：光の中で、影になって残る */
     if(Tm.t[i]===3){B.c[i]=y>=ys-2?'#ffffff':COL[1];continue}/* ふち：光が布の形だけを縁どる */
     if(((x*3+y*5)%7)===0||y>=ys-1){B.c[i]=COL[0];continue}B.c[i]=0;B.t[i]=0}/* 中：何もない（向こうが見える） */
    for(const i of silP)if(B.c[i]===SIL&&[i-1,i+1,i-CW,i+CW].some(j=>B.c[j]!==SIL&&B.c[j]!==COL[0]))B.c[i]=COL[0];/* 前垂れのふち：うしろから光を受けて細く光る */
    /* 光は布を通りぬけて、床に落ちる。モブの下には影ができない（何もない）。大ゆうれいは、鉄ぐつの所だけ影が抜ける */
    const shd=[];if(boss&&full){/* 鉄ぐつ：光の中で影になる（上のふちだけ光る） */
     const Tb2=new Buf(B.w,B.h);ghFig(Tb2,EXX,FL,SPEC[f],Object.assign({},P,{gA:0,gAb:1}),t,boss);
     for(let i=0;i<Tb2.c.length;i++){const c=Tb2.c[i];if(!c||B.c[i]!==c)continue;const x=i%CW,y=(i/CW)|0;if(cl<1&&hsh(x+7,y)>cl)continue;B.c[i]=Tb2.t[i]===3&&!Tb2.c[i-CW]?COL[0]:Tb2.t[i]===3?'#0a080e':SIL;if(y>=FL-1)shd.push(x)}}
    if(full&&cl>.3){const pc=J.c[0]+(boss?.5:1)*k,pw=(boss?19:11)*k*Math.min(1,(d-1-SW+2)/3);for(let y=FL+1;y<=FL+2;y++)for(let x=Math.round(pc-pw);x<=pc+pw;x++){const e=1-Math.abs(x-pc)/pw;
     if(shd.includes(x)){B.set(x,y,'#0a080e',5);continue}if(((x+y)&1)&&hsh(x,y)<(y===FL+1?1.3:.7)*Math.sqrt(e)*cl)B.set(x,y,y===FL+1&&e>.6?COL[1]:COL[0],4)}}
    if(!boss){/* 灯りのない輪：一瞬だけ光を受けて、灯ったように見えて、すぐ消える */
     const g=d<3?0:d<5?(d-3)/2:d<10?1:Math.max(0,1-(d-10)/5);if(g<=0)return;
     const{a,h}=ghArm(P,false),u=[Math.sin(a),Math.cos(a)],n=[-Math.cos(a),Math.sin(a)],c0=EXX+(P.gx||0)+(P.x||0),fl=5+Math.sin(t*.06)*1.2+(P.gfy||0),yb=FL-fl*k,U=(x,y)=>[c0+x*k,yb-y*k];
     const tp=U(h[0]+u[0]*20.7+n[0]*1.1,h[1]+u[1]*20.7+n[1]*1.1),sw=(P.gring||0)+Math.sin(t*.09)*.18*(P.grs==null?1:P.grs),rc=[tp[0]+Math.sin(sw)*3.4*k,tp[1]+Math.cos(sw)*3.4*k];
     for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const r=Math.hypot(x,y),X=Math.round(rc[0]+x),Y=Math.round(rc[1]+y),i=Y*CW+X;if(i<0||i>=B.c.length)continue;
      if(r<=2.8*k&&(B.c[i]===GHIRON[1]||B.c[i]===GHIRON[2]))B.c[i]=g>.6?'#ffffff':COL[1];else if(r<1.4&&g>.5)B.set(X,Y,(X+Y)&1?COL[1]:COL[0],4);else if(r>3.2&&r<4.2&&g>.3&&hsh(X,Y+t)<.35*g)B.set(X,Y,COL[0],4)}}},
   cap:boss?'まほうは上から来る。頭上に細いすき間が開き、ひかりの一筋がずきんの頭へ落ちる。当たった瞬間に布ぜんぶが白く光り、布は上から下へ透けていって、中に何もないことが見える（平らな頭の中に兜はなく、顔の穴の十字も消える）。透けた布のなかで、紺の前垂れの切れはしと、すその下の鉄ぐつだけが黒い影になって残り、このときだけ、鉄ぐつの下に短い影が床に落ちる。布はすぐ下から閉じ、閉じたところで鉄ぐつごと床をこすって下がる。':'まほうは上から来る。頭上に細いすき間が開き、ひかりの一筋がずきんの頭へ落ちる。当たった瞬間に布ぜんぶが白く光り、布は上から下へ透けていって、中に何もないことが見える（顔の穴も消える）。光に押されて、布は沈んでのけぞる。そのあいだ、鉤に下がった欠けた輪が光を受けて、灯りがともったように一瞬だけ光り、すぐ消える。布はすぐ下から閉じ、ゆっくり浮き上がる。',
   why:boss?'光を持たない者は、光がよく効く（ゆうれいは、ひかりだけが2倍効く。ゲームのルールと同じ筋）。布ごしに兜があるように見えたのは布の形だけで、中には何もない。前垂れと鉄ぐつは門番だったころの本物なので、光を通さず影になる。いつも影を落とさないのは光を持たないからで、本物の鉄ぐつだけが、光を受けたこの一瞬だけ影を落とす（よく見た人だけが気づく）。':'光を持たない者は、光がよく効く（ゆうれいは、ひかりだけが2倍効く。ゲームのルールと同じ筋）。中は空っぽなので、光は布を透かすだけで、当たる所がない。輪は夜回りの灯りを下げていた鉄の輪で、光を受けた一瞬だけ、昔の灯りがともったように見える（よく見た人だけが気づく）。'})}
 /* ===== 撃破 ===== */
 /* モブ（96F）：のけぞったあと、中身のない布が床へぺしゃんこにつぶれる。手を離れた竿は前へ倒れ、欠けた輪が床に落ちて「コツ」と鳴り、
    少し転がって倒れる。布と竿は黒い糸にほどけて床へ引きこまれ、鉄の輪だけが床に残る */
 {const JL=4,CL=[8,16],PF=[10,24],RL=[24,40],FD=[34,72];
  const pole0=(()=>{const P=Object.assign({},PDEF,GH_REST,{gr:.4});const{a,h}=ghArm(P,false);return{a,h}})();
  const ringAt=t=>{/* 倒れた竿の鉤の下の床。そこから少し転がる */const ang=lerp(pole0.a,-1.52,ghI(t,PF[0],PF[1])),fl=ang<0?-1:1,bx=EXX+6+(pole0.h[0]-Math.sin(pole0.a)*20),bt=[bx,FL-1],u=[Math.sin(ang),Math.cos(ang)],n=[-Math.cos(ang)*fl,Math.sin(ang)*fl],top=[bt[0]+(u[0]*40.7+n[0]*1.1),bt[1]-(u[1]*40.7+n[1]*1.1)];return{bt,ang,top,fl}};
  mv({f:'ghost',ox:0,id:'gh_down',n:'撃破：布がつぶれ、鉄の輪だけが残る',bg,len:96,keys:[K(0,{}),K(96,{})],
   pp:(P,t)=>{Object.assign(P,GH_REST);P.grs=0;const j=t<JL?ghO(t,0,JL):1;P.gx=6*j;P.gln=-.4*j;P.gfy=1.5*j;P.gr=.4*j;
    if(t>=CL[0]){P.gnoW=1;P.gnof=1;const q=ghI(t,CL[0],CL[1]);P.gsq=.82*q-(t>=CL[1]&&t<CL[1]+6?Math.sin((t-CL[1])/6*Math.PI)*.06:0);P.gfy=1.5*(1-q);P.gln=-.4*(1-q)}
    if(t>=FD[0])P.gA=1-ghR(t,FD[0],FD[1])},
   fx:(B,J,t)=>{if(t<CL[0])return;const R=ringAt(t),wa=t<FD[0]?1:1-ghR(t,FD[0]+4,FD[1]+4);const bt=[R.bt[0],FL-1-Math.max(0,1-ghI(t,CL[0],PF[0]+4))*7];
    if(wa>0)ghPoleAt(B,bt,R.ang,1,wa,R.fl);
    let rc,rot=0,flat=0;const RF=RL[0]-7/* 倒れはじめで輪が鉤から外れ、その場でまっすぐ落ちる */;if(t<RF){rc=[R.top[0],Math.min(R.top[1]+3.4,FL-3)]}else if(t<RL[0]){const R0=ringAt(RF),y0=Math.min(R0.top[1]+3.4,FL-3),e=(t-RF)/(RL[0]-RF);rc=[R0.top[0],lerp(y0,FL-3,e*e)]}else{const R0=ringAt(RF);const e=t-RL[0],roll=ghO(t,RL[0],RL[1]);rc=[R0.top[0]+5*roll,FL-3+(e<6?-Math.abs(Math.sin(e/6*Math.PI))*1.5:0)];rot=roll*2.4;flat=.6*ghR(t,RL[1]-4,RL[1]+4);rc[1]+=flat*1.6/* 倒れた輪は、ななめに寝た楕円で残る（見えなくならない） */}
    ghRingAt(B,rc,1,rot,flat);ghStep(B,rc[0],t-RL[0],false);if(t>=RL[1]+2)ghStep(B,rc[0],(t-RL[1]-2)*1.6,false);
    ghUnravel(B,J.c[0]+2,26,t-FD[0],22,4,null)},
   cap:'最後の一撃でのけぞったあと、中身のない布が、床へぺしゃんこにつぶれる。手を離れた竿は、床に落ちて、前へ倒れる。欠けた鉄の輪は鉤から外れて、その場の床に落ちて「コツ」と鳴り（灰色の弧）、少し転がって倒れる。つぶれた布と竿は、黒い糸にほどけて床へ引きこまれ、鉄の輪だけが床に残る。',
   why:'中身は、もう何もなかった。ブレイク（ずきんの形を保ったまま床まで沈み、竿を握っている）とちがい、布の形がなくなり、竿も手を離れる。残るのは、灯りを下げていた鉄の輪だけ（くらやみに拾われなかった、本物の鉄。大ゆうれいの鉄ぐつと同じ）。最後の「コツ」は、見回りの足音の最後の一つ。'})}
 /* 大ゆうれい（110F）：のけぞったあと、剣が手を離れて床に倒れ「ガラン」。布は鉄ぐつの上へ崩れ落ち、黒い糸になって鉄ぐつの中へ吸いこまれる。
    空の鉄ぐつが二つ、持ち場に立ったまま残る（出現の最初の絵と同じ） */
 {const JL=4,SW=[10,22],CL=[12,24],FD=[40,88];
  const sw0=(()=>{const P=Object.assign({},PDEF,GH_REST);const{a,h}=ghArm(P,true);return{a,h}})();
  mv({f:'ghostM',ox:0,id:'gm_down',n:'撃破：布が鉄ぐつへ吸いこまれ、空の鉄ぐつが残る',bg,len:110,keys:[K(0,{}),K(110,{})],
   pp:(P,t)=>{Object.assign(P,GH_REST);P.gAb=1;const j=t<JL?ghO(t,0,JL):1;P.gln=-.35*j;P.gfy=1.2*j;
    if(t>=SW[0])P.gnoW=1;if(t>=CL[0]){const q=ghI(t,CL[0],CL[1]);P.gsq=.55*q;P.gfy=1.2*(1-q)-4.4*q;P.gln=-.35*(1-q)+.2*q}
    if(t>=FD[0])P.gA=1-ghR(t,FD[0],FD[1])},
   fx:(B,J,t)=>{if(t>=SW[0]){const k=1.25,q=ghI(t,SW[0],SW[1]),a=lerp(sw0.a,-1.62,q),tip=[EXX+(sw0.h[0]+Math.sin(sw0.a)*17.5)*k-2*q,FL-1],u=[Math.sin(a),Math.cos(a)],wa=t<FD[0]?1:1-ghR(t,FD[0],FD[1]-10);
     /* 剣：切っ先を床につけたまま、柄の側から倒れる */const T=new Buf(B.w,B.h),hp=[tip[0]-u[0]*17.5*k,tip[1]+u[1]*17.5*k],at=d=>[hp[0]+u[0]*d*k,hp[1]-u[1]*d*k],nn=[-Math.cos(a),Math.sin(a)],ad=(d,o)=>[hp[0]+(u[0]*d+nn[0]*o)*k,hp[1]-(u[1]*d+nn[1]*o)*k];
     if(wa>0){T.thick(at(-1.8),at(.6),.8*k,GHIRON[1],GHIRON[1],GHIRON[0],1);T.thick(ad(.9,-2.6),ad(.9,2.6),.7*k,GHIRON[2],GHIRON[2],GHIRON[1],1);T.thick(at(1.4),at(15.5),.85*k,GHBLADE[1],GHBLADE[1],GHBLADE[0],1);T.line(at(15.5)[0],at(15.5)[1],at(17.5)[0],at(17.5)[1],GHBLADE[1],1);T.outline();ghComp(B,T,()=>wa)}
     const d=t-SW[1];if(d>=0&&d<12){const r=4+d*1.4;for(let a2=-1.1;a2<=1.1;a2+=.18){if((Math.round(a2*10)+d)%3===0)continue;B.set(hp[0]+4-Math.sin(a2)*r,FL-2-Math.cos(a2)*r*.6,d<5?GHSND[0]:GHSND[1],4)}}}
    if(t>=FD[0]){const into=J.boots.map(p=>[p[0]+1,p[1]-5*J.k]);ghUnravel(B,J.c[0]+1,30,t-FD[0],26,9,into)}
    const d2=t-CL[1];if(d2>=0&&d2<10)for(const p of J.boots)for(let i=0;i<5;i++)B.set(p[0]-4+i*3+(i<2?-d2*.5:d2*.5),FL-1-(i%2),d2<5?GHDUST[0]:GHDUST[1],5)},
   cap:'最後の一撃でのけぞると、剣が手を離れ、切っ先を床につけたまま柄の側から倒れて「ガラン」（灰色の弧）。布は鉄ぐつの上へ崩れ落ちて、すき間が閉じ、黒い糸にほどけて、鉄ぐつの口へ吸いこまれていく。剣も一緒に消える。最後に、空の鉄ぐつが二つ、持ち場に立ったまま残る。',
   why:'鉄ぐつだけが本物の鉄なので、残るのも鉄ぐつだけ（出現の最初の絵と同じ。くらやみは、またここへ何かを拾ってくるかもしれない）。ブレイク（布が鉄ぐつの上に沈むが、ずきんの形と剣は残り、星が回る）とちがい、布の形がなくなり、剣も消える。'})}
}
ghCards2();
SPEC['ghost@w']=flashSpec('ghost');SPEC['ghostM@w']=flashSpec('ghostM');/* やられの白い閃き（hurt.js の一覧より後に足した敵なので、ここで作る） */
MOVES_OF.ghost=['gh_idle','gh_bored','gh_step'];MOVES_OF.ghostM=['gm_idle','gm_bored','gm_step','gm_stomp'];
Object.assign(MCAT_ENTER,{ghost:['gh_enter'],ghostM:['gm_enter']});Object.assign(MCAT_DOWN,{ghost:['gh_down'],ghostM:['gm_down']});Object.assign(MCAT_HURT,{ghost:['gh_hurt','gh_mhurt'],ghostM:['gm_hurt','gm_mhurt']});
Object.assign(MCAT_PARRY,{ghost:['gh_pry'],ghostM:['gm_pry','gm_pry2']});Object.assign(MCAT_BREAK,{ghost:['gh_brk','gh_rec'],ghostM:['gm_brk','gm_rec']});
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
