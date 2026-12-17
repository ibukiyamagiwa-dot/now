/* ===== 専用ステージ：関所・関所（黒い門番）・大門の間・大門の間（開きかけ）（T090）、誓いの間・誓いの間（本気／赤い騎士のあと）・穴の底・穴の底（第二形態）（T113）、門前・門前（三つ首）（T117）=====
   絵は設定資料集（design/v2/stage2.js）の描き方を、そのまま移した（下の「資料集から」の間は、資料集の関数の写し。直すときは資料集を先に直して写し直す）。
   ちがうのは2つだけ：①通路の光の色・強さ、たいまつの火は、迷宮の階と同じく DEF の【通路の光の色】【通路の光の強さ】【たいまつの火】から読む
   ②動く部分（大門の間〈開きかけ〉の目のまばたき）は、止めた絵の上に毎フレーム描く（背景は一度だけ作ってしまっておく）。
   どの敵でどのステージかは STAGE2.pick（門番＝関所、黒い門番＝関所〈黒い門番〉、門のぬし＝大門の間、第二形態＝開きかけ、赤い騎士＝誓いの間〈本気／倒したあと〉、赤い門のぬし＝穴の底〈第二形態〉、くらやみの竜＝門前、三つ首の竜＝門前〈三つ首〉）。決まりは design/stages.md */
const STAGE2=(()=>{
 const SW=LW,SH=LH,SFL=FLOOR,EXS=EX,HXS=HX,STG={},lerp=(a,b,t)=>a+(b-a)*t;
 /* NOEYE：止めた絵を作る間は、目を描かない（目は live で毎フレーム描く）。資料集の写しで違うのは、overlayK の目の行の「&&!NOEYE」だけ */
 let NOEYE=0;
 const RGB={},rgb=h=>{if(RGB[h])return RGB[h];const n=parseInt(h.slice(1),16);return RGB[h]=[n>>16&255,n>>8&255,n&255]};
 const mix=(a,b,t)=>{const A=rgb(a),B=rgb(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
 const dith=(a,b,t,x,y)=>{const m=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];return t*16>m[y&3][x&3]?b:a};
 class Buf{constructor(w,h){this.w=w;this.h=h;this.c=new Array(w*h).fill(0);this.t=new Uint8Array(w*h)}
  set(x,y,c,tag=1){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=this.w||y>=this.h||!c)return;const i=y*this.w+x;this.c[i]=c;this.t[i]=tag}
  get(x,y){if(x<0||y<0||x>=this.w||y>=this.h)return 0;return this.c[y*this.w+x]}
  tag(x,y){if(x<0||y<0||x>=this.w||y>=this.h)return 0;return this.t[y*this.w+x]}}
 /* ---- 資料集から（design/v2/stage2.js）---- */
const hsh2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
function vn(x,y,sc,seed){seed=seed||0;const X=x/sc,Y=y/sc,x0=Math.floor(X),y0=Math.floor(Y),fx=X-x0,fy=Y-y0,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),h=(a,b)=>hsh2(a+seed*17,b-seed*13);return lerp(lerp(h(x0,y0),h(x0+1,y0),u),lerp(h(x0,y0+1),h(x0+1,y0+1),u),v)}
function lstar(h){if(!h)return 0;const f=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)},[r,g,b]=rgb(h),Y=.2126*f(r)+.7152*f(g)+.0722*f(b);return Y>.008856?116*Math.cbrt(Y)-16:903.3*Y}
const LT=[
 {n:'みならい',st:'上の階',wall:['#171012','#2c2224','#3a2e2c'],far:'#120c0e',floor:['#120c0c','#22191a','#3c2e2a'],glow:['#6e523e','#3a2c24'],gk:.85,torch:{on:1,c:['#a85a2a','#c8703a'],pool:'#ff9a48',pk:.2}},
 {n:'ふつう',st:'迷宮の階',wall:['#120910','#26141e','#321c28'],far:'#0e070c',floor:['#10070c','#1e0f17','#3a2230'],glow:['#6c4650','#34202a'],gk:.85,torch:{on:1,c:['#a85a2a','#c8703a'],pool:'#ff9040',pk:.2}},
 {n:'つよき',st:'赤い階',wall:['#140708','#2a1214','#38191a'],far:'#100506','floor':['#110606','#1f0c0c','#46201c'],glow:['#7a3e2e','#3a1a14'],gk:.9,torch:{on:1,c:['#8a3020','#b8482a'],pool:'#ff5030',pk:.22},rust:1},
 {n:'しにものぐるい',st:'黒い階',wall:['#0e0e12','#222226','#2c2c30'],far:'#0a0a0c',floor:['#0a0a0c','#18181b','#3a3a40'],glow:['#5a5862','#2e2d33'],gk:.85,torch:{on:0},ink:1},
 {n:'ならく',st:'紫の階',wall:['#0c0812','#1e1828','#2a2236'],far:'#08050c','floor':['#08050c','#140e1c','#2e2240'],glow:['#5a4678','#281c3a'],gk:.95,torch:{on:0,gone:1},ink:2,eyes:1,crack:1}];
/* 描きこみの重み：画面の真ん中（主人公と敵のあいだ、x 80〜215）は静かに、端ほど描く（2023-11-17「監修あれこれ」三島道場：左右の遠景に情報量を割く） */
const edgeW=x=>{const d=Math.min(Math.abs(x-20),Math.abs(x-226));return Math.max(0,Math.min(1,1.15-d/52))};
/* 奥の通路：敵のうしろの大きなアーチ。中は遠くの光。端がかたい線にならないよう、ふちは石の色に溶かす */
const ARCH={x0:126,x1:236,top:20,spring:46};
function archIn(x,y){const{x0,x1,top,spring}=ARCH,cx=(x0+x1)/2,hw=(x1-x0)/2;if(x<x0||x>x1||y>=SFL)return-1;const dx=(x-cx)/hw;if(y<spring){const yt=spring-(spring-top)*Math.sqrt(Math.max(0,1-dx*dx));if(y<yt)return-1;return Math.min(1-Math.abs(dx),(y-yt)/12)}return 1-Math.abs(dx)}
function glowAt(L,x,y){/* 通路の光：床ぎわの中央がいちばん明るく、上へ・左右へ弱まる */const cx=(ARCH.x0+ARCH.x1)/2,u=1-Math.min(1,Math.abs(x-cx)/((ARCH.x1-ARCH.x0)/2)),v=Math.max(0,1-(SFL-y)/(SFL-ARCH.top));return Math.max(0,Math.min(1,(u*.75+.25)*(v*.8+.2)))*L.gk}
function stoneWall(B,L,t,K){const[jt,fc,hi]=L.wall;
 for(let y=0;y<SFL;y++)for(let x=0;x<SW;x++){
  const row=Math.floor((y-4)/8),ry=((y-4)%8+8)%8,off=(row&1)?8:0,bx=((x+off)%16+16)%16,id=row*31+Math.floor((x+off)/16);
  const jn=ry===0||bx===0,ew=edgeW(x),vary=hsh2(id,7);
  let c=jn?jt:ry===1&&!jn?mix(fc,hi,.4+ew*.6):fc;
  if(!jn&&vary<.25)c=mix(c,jt,.18+ .12*ew);/* 石ごとの色のずれ（端ほどはっきり） */
  if(!jn&&ew<.3)c=mix(c,fc,.5);/* 真ん中は目地の差を弱める */
  /* 天井ぎわと床ぎわは暗く（光が届かない） */const top=Math.max(0,1-y/34),low=Math.max(0,(y-(SFL-10))/10);c=dith(c,L.far,Math.min(.85,top*.9+low*.45),x,y);
  B.set(x,y,c,6)}}
/* 奥への通路：ゲームの床の線と同じ消失点（x 120、y ≈ 97。床の線はすべてここへ集まる）で奥行きを見せる。
   アーチをくり返さず、①壁の厚み（右の側面と、アーチの裏）②向こうの部屋の壁（石が半分の大きさ＝遠い）と床、の2つだけで見せる。
   向こうの壁は光を受けて明るく、石の目地は弱い（空気遠近）。色は平らな段で塗り、ディザでぼかさない */
const VP={x:SW/2,y:SFL-10/1.1},THK=.86,FAR=.5;
function archDraw(B,L,t,K){const{x0,x1}=ARCH,inA=(x,y,k)=>archIn(VP.x+(x-VP.x)/k,VP.y+(y-VP.y)/k)>=0;
 const yF=Math.round(VP.y+(SFL-VP.y)*FAR);/* 向こうの部屋の床の高さ */
 const fw=[.5,.66,.8].map(v=>Math.min(1,v*L.gk*1.15)),wallF=i=>mix(L.wall[1],L.glow[0],fw[i]);
 for(let y=0;y<SFL;y++)for(let x=x0;x<=x1;x++){const a=archIn(x,y);
  if(a<0){/* 入口の縁石：1段だけ明るい石 */const b=archIn(x,y+2),sd=archIn(x+2,y),s2=archIn(x-2,y);if(b>=0||sd>=0||s2>=0){if((x+y)%2===0)B.set(x,y,mix(L.wall[1],L.wall[2],.6),6)}continue}
  if(!inA(x,y,THK)){/* 壁の厚み：右の側面は向こうの光を受け（奥ほど明るい）、アーチの裏は暗い。側面の目地は消失点へすぼまる */
   const sx=(x-VP.x)/(ARCH.x1-VP.x),side=sx<1&&sx>THK-.01&&VP.y+(y-VP.y)/sx>ARCH.spring;let c;
   if(side){const dk=(1-sx)/(1-THK);c=mix(L.wall[1],L.glow[0],(.18+.32*dk)*L.gk);const y0=VP.y+(y-VP.y)/sx;if(((y0-4)%8+8)%8<1.2/sx)c=mix(c,L.wall[0],.4);if(Math.abs(sx-THK)<.012)c=mix(c,L.glow[0],.25)}
   else{const lip=inA(x,y+1,THK);c=lip?mix(L.wall[1],L.glow[0],.3*L.gk):mix(L.wall[0],L.wall[1],.45)}
   B.set(x,y,c,6);continue}
  /* 向こうの部屋 */let c;
  if(y>=yF){/* 床：光を受ける。線は消失点へ */const k=(y-yF)/(SFL-yF);c=mix(mix(L.floor[1],L.glow[0],.55*L.gk),L.floor[1],k*.5);
   const fx=(x-VP.x)/((y-VP.y)/(SFL-VP.y));if(((fx%16)+16)%16<1.2||y===yF)c=mix(c,L.wall[0],y===yF?.45:.22)}
  else{/* 壁：石は半分の大きさ（4段・8幅）。下ほど光が強い（3つの平らな段、境目は石の目地） */const row=Math.floor((yF-1-y)/4),ry=((yF-1-y)%4+4)%4,off=(row&1)?4:0,bx=((x+off)%8+8)%8;
   const band=row<3?2:row<7?1:0;c=wallF(band);if(!L.flatFar&&(ry===3||bx===0))c=mix(c,L.wall[0],.16+.06*(2-band))}
  B.set(x,y,c,6)}
 /* 向こうの部屋のたいまつ：小さく、にごった火（遠い）。光のたまりは描かない */if(L.torch&&L.torch.on){const tx=224,ty=yF-26;for(let i=0;i<4;i++)B.set(tx,ty+i,mix(L.wall[0],L.glow[0],.3),6);B.set(tx,ty-1,mix(L.torch.c[0],L.glow[0],.4),6);B.set(tx,ty-2,mix(L.torch.c[1],L.glow[0],.4),6)}}
function torchK(B,L,x,y,t){const T=L.torch;
 if(T.gone){/* 紫の段：たいまつ受けごと、くらやみに埋まっている */for(let i=0;i<9;i++)B.set(x,y+i,i%3?'#0e0a16':'#1a1226',6);return}
 /* 受け金 */for(let i=0;i<8;i++){B.set(x,y+i,'#120910',6);B.set(x+1,y+i,i<2?'#5a3a2a':'#3a2620',6)}B.set(x-1,y+1,'#3a2620',6);B.set(x+2,y+1,'#3a2620',6);
 if(!T.on){/* 消えたたいまつ：すすの跡が上へ */for(let j=1;j<16;j++)for(let i=-2;i<=2;i++)if(hsh2(x+i,y-j)<.55-j*.03-Math.abs(i)*.1)B.set(x+i,y-j,mix(B.get(x+i,y-j)||L.wall[1],'#050506',.55),6);return}
 const f=(t>>3)%3,fh=[5,6,4][f],R=40;/* 炎は形だけゆらぐ。明るさとたまりの大きさは変えない（光る動きにしない） *//* 光のたまり：規則的なディザで、なめらかに。輪や点の群れにしない */
 for(let yy=Math.max(0,y-R);yy<Math.min(SFL,y+R);yy++)for(let xx=x-R;xx<=x+R;xx++){if(B.tag(xx,yy)!==6)continue;const r=Math.hypot(xx-x,(yy-y+2)/.9);if(r>=R)continue;const k=Math.pow(1-r/R,1.6)*T.pk*4;B.set(xx,yy,dith(B.get(xx,yy),mix(B.get(xx,yy),T.pool,.2),Math.min(1,k),xx,yy),6)}
 for(let i=0;i<fh;i++){B.set(x,y-1-i,i>fh-3?T.c[0]:T.c[1],6);B.set(x+1,y-1-i,T.c[0],6)}B.set(x+(f-1),y-1-fh,T.c[0],6)}
function floorK(B,L,t){const[d,m,ln]=L.floor;
 for(let y=SFL;y<SH;y++)for(let x=0;x<SW;x++){const k=(y-SFL)/(SH-SFL);let c=dith(m,d,k,x,y);
  /* 奥の通路の光が床に落ちる（逆光の照り返し） */const g=glowAt(L,x,SFL)*Math.max(0,1-(y-SFL)/14);if(g>0)c=dith(c,mix(c,L.glow[0],.5),Math.min(1,g*1.4),x,y);
  B.set(x,y,c,6)}
 /* 石だたみの線：ゲームと同じ、真ん中から広がる */for(let y=SFL+3,k=4;y<SH;y+=k,k+=2)for(let x=0;x<SW;x++)B.set(x,y,mix(B.get(x,y),ln,.35),6);
 for(let i=-6;i<=6;i++)for(let y=SFL+1;y<SH;y++)B.set(Math.round(SW/2+i*(10+(y-SFL)*1.1)),y,mix(B.get(Math.round(SW/2+i*(10+(y-SFL)*1.1)),y)||m,ln,.3),6);
 /* 床のふち：足が乗る線。通路の光で縁が光る */for(let x=0;x<SW;x++){const g=glowAt(L,x,SFL);B.set(x,SFL,mix(ln,L.glow[0],Math.min(1,g*1.2)),6)}}
/* ---- 段の印 ---- */
function overlayK(B,L,t,K){
 if(K===0){/* 格子窓と、外の光のすじ。左下へ落ちて、主人公にはかからない */const wx=34,wy=8;for(let y=wy;y<wy+11;y++)for(let x=wx;x<wx+13;x++)B.set(x,y,(x-wx)%4===0||y===wy||x===wx+12?'#2a2428':'#5e6670',6);
  for(let y=wy+11;y<SH;y++){const x0=wx-(y-wy-11)*.42;for(let x=Math.floor(x0);x<x0+13;x++){if(x<0||x>=SW)continue;const e=Math.min(x-x0,x0+13-x)/3,k=Math.min(1,e)*(.42-(y-wy)/(SH-wy)*.22);B.set(x,y,dith(B.get(x,y),mix(B.get(x,y),'#c8d4dc',.16),k,x,y),6)}}
  /* 苔と根：端だけ */for(let x=0;x<SW;x++){const w=edgeW(x);if(w<.2)continue;for(let y=SFL-8;y<SFL;y++)if(hsh2(x,y)<w*.25*(y-(SFL-8))/8)B.set(x,y,hsh2(y,x)<.5?'#2a3420':'#3a4628',6);if(hsh2(x,1)<w*.18){const len=4+Math.floor(hsh2(x,2)*14);for(let y=0;y<len;y++)B.set(x+Math.round(Math.sin(y*.5+x)*.6),y,y===len-1?'#4a3a2a':'#2e221a',6)}}}
 if(L.rust){/* 赤い筋：通路の縁から外へ、枝分かれしながらのびる（敵の体に走る筋と同じ）。真ん中の高さでは細く短く */
  const vein=(x,y,an,len,dep,sd)=>{for(let i=0;i<len;i++){an+=(hsh2(i,sd)-.5)*.5;x+=Math.cos(an);y+=Math.sin(an);if(x<0||x>=SW||y<1||y>=SFL-1)return;const w=edgeW(x)+(y<30?.5:0);if(w<.3)return;/* 真ん中の高さ（主人公と敵のあいだ）には入れない */B.set(x,y,'#4e1214',6);if(dep===0&&w>.4)B.set(x,y+1,'#2a0a0c',6);if(dep===0&&i%6===2)B.set(x,y,'#6e2420',6);
   if(dep<2&&i>3&&hsh2(i,sd+5)<.09)vein(x,y,an+(hsh2(i,sd+6)<.5?-.7:.7),len*.45,dep+1,sd*3+i)}};
  [[ARCH.x0+2,40,3.5,52],[ARCH.x0+10,26,3.9,46],[ARCH.x0+28,21,4.3,30],[ARCH.x1-4,34,-.5,24],[ARCH.x1-12,24,-1.1,22],[ARCH.x0+48,20,4.6,20],[4,96,-.6,30],[236,92,3.6,18]].forEach(([x,y,an,len],i)=>vein(x,y,an,len,0,i*7+1));
  for(let i=0;i<14;i++){const x=Math.floor(hsh2(i,3)*SW),y=SFL+2+Math.floor(hsh2(i,4)*26);if(edgeW(x)<.25&&i%3)continue;for(let j=0;j<3+i%4;j++)B.set(x+j,y+(j&1),'#2a0a0a',6)}}
 if(L.ink){/* 黒いしみ：天井と目地から垂れる。段が深いほど多い */const N=L.ink===2?46:20;for(let i=0;i<N;i++){const x=Math.floor(hsh2(i,11)*SW),w=edgeW(x);if(L.ink===1&&hsh2(i,12)>w+.3)continue;const len=Math.floor((8+hsh2(i,13)*40)*(L.ink===2?1.6:1)*(.4+w*.8)),ph=(t*.05+i*7)%6;
   for(let y=0;y<Math.min(SFL,len+ph);y++){const ww=y<4?2:hsh2(i,y)<.5?1:0;for(let d=-ww;d<=ww;d++)B.set(x+d,y,y>len-2?'#16121c':'#06050a',6)}}
  if(L.ink===2){/* 紫の段：壁がほとんどくらやみ。石は、たいまつのあった所のまわりに少し残る */for(let y=0;y<SFL;y++)for(let x=0;x<SW;x++){const keep=!L.nokeep&&(Math.hypot(x-22,y-50)<16+vn(x,y,6,9)*16||Math.hypot(x-218,y-50)<12+vn(x,y,6,8)*14||(archIn(x,y)>=0));if(keep)continue;const cov=.55+edgeW(x)*.25+(1-y/SFL)*.35-vn(x,y,16,3)*.55-vn(x,y,5,4)*.18;if(cov>0)B.set(x,y,cov<.05&&vn(x,y-1,16,3)*.55<vn(x,y,16,3)*.55+.02?'#1c1428':'#0b0812',6)}}
  /* 床のくらやみ：通路から手前へ流れる */for(let x=ARCH.x0-30;x<SW;x++){const h=Math.max(0,Math.round((L.ink===2?5:3)*(1-Math.abs(x-(ARCH.x0+ARCH.x1)/2)/80)+Math.sin(x*.37+t*.04)));for(let y=SFL+1;y<SFL+1+h;y++)B.set(x,y,y===SFL+1?'#1e1628':'#07050b',6)}}
 if(K===3){/* 閉じた目がひとつずつ（黒い段の敵の額と同じ）。端のしみの中だけ */for(const[x,y]of [[14,30],[226,62],[36,70]]){for(let i=-3;i<=3;i++)B.set(x+i,y+(Math.abs(i)===3?0:1),'#2e2c34',6);for(let i=-2;i<=2;i++)B.set(x+i,y,'#06050a',6)}}
 if(L.eyes&&!NOEYE){/* 三つずつの目（「3」は門の数字）。端と上だけ。ばらばらにまばたき、こちらは見ない。光らない（白目はにごった灰紫） */
  const G=[[16,30],[24,78],[234,40],[206,9],[70,12],[134,8]];
  G.forEach(([x,y],g)=>{[[-7,2],[7,2],[0,-4]].forEach(([dx,dy],j)=>{const ex=x+dx,ey=y+dy,ph=(t+g*71+j*37)%260,shut=ph<10;
   if(shut){for(let i=-4;i<=4;i++)B.set(ex+i,ey,'#2a2034',6);return}
   for(let i=-4;i<=4;i++)B.set(ex+i,ey,Math.abs(i)===4?'#2a2034':'#4a3e56',6);for(let i=-3;i<=3;i++){B.set(ex+i,ey-1,Math.abs(i)===3?'#2a2034':'#3e3448',6);B.set(ex+i,ey+1,'#221a2c',6)}for(let i=-2;i<=2;i++){B.set(ex+i,ey-2,'#2a2034',6);B.set(ex+i,ey+2,'#16101e',6)}
   /* 瞳：主人公から遠ざかる向き（主人公を見ない） */const pdx=ex<HXS?-2:2;B.set(ex+pdx,ey,'#07040b',6);B.set(ex+pdx,ey-1,'#07040b',6);B.set(ex+pdx-1,ey,'#1a1224',6);B.set(ex+pdx+1,ey-1,'#1a1224',6)})})}
 if(L.crack){/* 床のひびの下から上がる紫の光（うすく）。ひびは床の奥の線ぞい */const cs=[[40,108],[96,110],[150,112],[200,109]];for(const[x0,y0]of cs){let x=x0,y=y0;for(let i=0;i<26;i++){x+=hsh2(i,x0)<.5?1:-1;if(i%2)x+=1;y+=hsh2(i,y0)<.35?1:0;if(y>=SH)break;B.set(x,y,'#3e2656',6);if(i%5===2)B.set(x,y-1,'#2a1a3c',6)}}
  for(let x=0;x<SW;x++)for(let y=SFL-16;y<SFL;y++){const near=Math.min(...cs.map(c=>Math.abs(c[0]+6-x)));if(near<14&&hsh2(x,y)<(1-near/14)*(y-(SFL-16))/16*.35)B.set(x,y,mix(B.get(x,y)||L.wall[1],'#4a2c66',.25),6)}}}
/* ===== 関所：門番の持ち場。迷宮の「奥への通路」を、格子戸で閉じた所（通路と同じ形・同じ光） =====
   覚悟0は門番。覚悟3・4は黒い門番：格子戸は内側から押し曲げられ、旗はくらやみに食われている */
function grate(B,L,t,K,broken){/* 落とし格子：壁の厚みの中ほど（0.93）に収める。黒い鉄のかたまりとして、向こうの光の前に立てる。
   棒は3画素、横木は4本だけ（4画素、鋲つき）で、横木は棒の前を切れずに通る（点線に見せない）。光は棒のふちに1画素だけ。下の端はとがる。
   黒い門番の版の壊れ方は、左右対称にも規則的にもしない（2024-06-11「カベ破壊ひとつに」：ギザや残り方が規則的だと壊れた感じが出ない）。
   棒ごとに、曲がる向き・曲がりはじめる高さ・折れる所をばらばらにし、押し上げた力は真ん中より左に寄せる */
 const GS=.93,inG=(x,y)=>archIn(VP.x+(x-VP.x)/GS,VP.y+(y-VP.y)/GS)>=0,iron='#14111a',edge=mix(iron,L.glow[0],.28),lo='#07050a',cx=(ARCH.x0+ARCH.x1)/2;
 const rails=[ARCH.top+18,ARCH.top+40,ARCH.top+62,SFL-14],n=Math.floor((ARCH.x1-ARCH.x0)/11)+1;
 /* 壊れ方の表（手で決めた、ばらばらの値）：[曲がりはじめる高さ, 横へのずれ, 折れて消える高さ（0＝折れない）] */
 const BRK={5:[78,-5,0],6:[70,-9,88],7:[64,0,74],8:[72,7,0],9:[84,4,96],10:[90,2,0],4:[92,-3,0]},hole=(x,y)=>broken&&y>SFL-40+Math.abs(x-(cx-8))*.45+Math.sin(x*.9)*3+(x>cx?6:0);
 const put=(x,y,c)=>{if(inG(x,y))B.set(x,y,c,6)};
 for(let i=0;i<n;i++){const bx0=ARCH.x0+4+i*11,br=broken&&BRK[i];
  for(let y=0;y<SFL;y++){let ox=0,endY=SFL-1;
   if(br){const[y0,dx,snap]=br;if(y>y0){const k=(y-y0)/(SFL-y0);ox=Math.round(dx*k*k*(1+(i%2)*.4))}if(snap)endY=snap;if(y>endY)break}
   const tip=!br&&y>SFL-4;const cs=tip?[null,y===SFL-1?edge:iron,null]:[edge,iron,lo];if(y>endY-2&&br&&br[2]){cs[0]=null;cs[2]=y===endY?null:lo}
   cs.forEach((c,j)=>{if(c&&!inG(bx0+j,y))return;if(c)put(bx0+j+ox,y,c)})}}
 for(const ry of rails)for(let x=ARCH.x0;x<=ARCH.x1;x++){if(broken&&hole(x,ry+2))continue;let dy=0;if(broken&&hole(x,ry+12))dy=Math.round(Math.max(0,4-Math.abs(x-cx+14)*.25));
  for(let d=0;d<4;d++){if(!inG(x,ry+d))continue;let c=d===0?edge:d===3?lo:iron;if(d===1&&((x-ARCH.x0-5)%11===0))c=mix(edge,L.wall[2],.5);put(x,ry+d+dy,c)}}
 /* 格子の上の梁：太い鉄の帯と鋲 */for(let x=ARCH.x0;x<=ARCH.x1;x++)for(let y=0;y<SFL;y++){if(!inG(x,y)||inG(x,y-3))continue;B.set(x,y,edge,6);B.set(x,y+1,iron,6);B.set(x,y+2,(x%7===0)?mix(edge,L.wall[2],.5):iron,6);B.set(x,y+3,lo,6);break}
 if(broken){/* 折れた棒の先が、床に1本落ちている */for(let j=0;j<12;j++){B.set(cx+18+j,SFL-2+(j>8?1:0),iron,6);B.set(cx+18+j,SFL-3+(j>8?1:0),edge,6)}}}
function banner(B,x,y,K,t){/* 旗：紺に金の「閉じた門」（門番の前垂れと同じ紋）。黒い段からは、下からくらやみに食われて短くなる */const eat=K>=3?(K===4?20:12):0,h=30;
 for(let yy=0;yy<h;yy++)for(let xx=0;xx<16;xx++){const tear=eat&&yy>h-eat+Math.floor(vn(xx+x,yy,3,x)*8)-4;if(tear)continue;let c=yy<2?'#6e5a36':'#24305a';if(xx===0||xx===15)c='#1a2446';
  if(K>=3&&!tear&&yy>h-eat-6&&hsh2(xx+x,yy)<.5)c='#0e0a14';B.set(x+xx,y+yy,c,6)}
 if(K<3||eat<20){const ex=x+5,ey=y+8;for(let yy=0;yy<9;yy++)for(let xx=0;xx<6;xx++){const ar=yy<2&&(xx===0||xx===5);if(!ar)B.set(ex+xx,ey+yy,xx===2||xx===3?(yy>2?'#140a10':'#6e5a36'):'#6e5a36',6)}}
 if(K>=3)for(let i=0;i<4;i++){const dx=x+3+i*3,len=4+((t>>3)+i*5)%9;for(let j=0;j<len;j++)B.set(dx,y+h-eat+2+j,'#07050b',6)}}
STG.gate2=(B,t,K)=>{const L=Object.assign({},LT[K],{flatFar:1,gk:Math.min(1,LT[K].gk*(K>=3?1.18:1))},K===4?{gk:1,glow:['#6e5896','#2e2242']}:{});/* 格子で光がさえぎられる分、通路の光を少し強く */stoneWall(B,L,t,K);archDraw(B,L,t,K);grate(B,L,t,K,K>=3);floorK(B,L,t);
 if(K>=3){const LL=Object.assign({},L,{rust:0,eyes:0,crack:0});overlayK(B,LL,t,K)}else if(K===0){/* 関所は浅い階でも苔は少ない（人の手が入っている） */}
 banner(B,30,12,K,t);banner(B,50,12,K,t);torchK(B,L,22,41,t);
 if(K===4){const LL=Object.assign({},L,{ink:0,rust:0});overlayK(B,Object.assign(LL,{eyes:1,crack:1}),t,K)}};
/* ===== 大門（門前で遠くに見る形と、大門の間で近くに見る形） =====
   門前：遠くの大門。形は迷宮の「奥への通路」と同じアーチ（どの階でも敵のうしろにあった通路は、ここへ続いていた）。遠いので空気にかすむ。
   大門の間：同じ門を真下から。大きすぎて下しか見えない */
function sealPlate(B,x,y,w,K,open){for(let yy=0;yy<5;yy++)for(let xx=-w;xx<=w;xx++){if(open&&(xx+yy*3)%4===0)continue;B.set(x+xx,y+yy,open?(yy===0?'#3a2e40':'#241c2a'):(yy===0?'#665636':K>=3?'#3e3628':'#54462c'),6)}B.set(x,y+2,'#1a1208',6)}
function leakDown(B,cx,y0,base,leak){for(let y=y0;y<base+12;y++){const w=y<base?Math.floor(leak*.6*((y-y0)/(base-y0))):leak*2+Math.floor((y-base)*leak*.8);for(let d=-w;d<=w;d++){const x=cx+d+(y>=base?Math.round(Math.sin(y*.7)*.5):0);if(y>=base&&hsh2(x,y)<Math.abs(d)/(w+1))continue;B.set(x,y,y<base?'#07040b':(Math.abs(d)===w?'#1c1426':'#07040b'),6)}}}
/* 門の扉：鉄で留めた厚い板。板は縦、鉄の帯は横に3本、帯には鋲。両わきに大きな蝶番。真ん中の合わせ目に封印の札3枚。
   pw＝板の幅（遠い門前は5、近い大門の間は11）。遠いほど空気にかすみ（色が光に寄り）、差が弱い */
function doorFace(B,L,K,inside,x0,x1,y0,y1,pw,haze,open,lit,halo0){lit=lit||.18;const cx=halo0?EXS+4:Math.round((x0+x1)/2),bh=Math.max(3,Math.round(pw*.8)),bands=[.22,.52,.82].map(v=>Math.round(y0+(y1-y0)*v));
 const wood=mix('#1e1820',L.wall[1],.3),woodD=mix(wood,'#05030a',.5),iron='#121018',ironH=mix(iron,L.glow[0],.35),hz=c=>mix(c,L.glow[0],haze),hz2=c=>mix(c,L.glow[1],haze*.6);
 for(let y=y0;y<y1;y++)for(let x=x0;x<=x1;x++){if(!inside(x,y))continue;const px=((x-cx)%pw+pw)%pw,pl=Math.floor((x-cx)/pw);
  let c=(pl&1)?wood:mix(wood,woodD,.3);if(px===0)c=woodD;else if(px===1)c=mix(c,L.wall[2],.22);
  /* 板を留める釘：板の真ん中に、縦に並ぶ */if(pw>=8&&px===(pw>>1)&&((y-y0)%12===6))c=mix(ironH,L.wall[2],.3);if(pw>=8&&px===(pw>>1)&&((y-y0)%12===7))c='#06040a';
  /* 光は下からだけ（すき間と床の照り返し）。上は重く暗い。4段に分け、段の境目だけ2行の網目でつなぐ */const v=(y-y0)/(y1-y0),hd=Math.abs(x-cx),halo=halo0?(()=>{/* 合わせ目の光：幅は場所ごとにばらばら（扉のゆがみ）。光は扉の板に3画素だけにじむ。下は、床とのすき間から照り返す帯（上のふちは不ぞろい） */const sw=[1,1,2,1,3,1,1,2,4,2,1,1][Math.floor((y+30)/12)%12],seam=Math.max(0,1.6-Math.max(0,hd-sw)/2.2)*1.9;const gap=v>1-.12-vn(x,0,9,4)*.06?3*(v-(.84-vn(x,0,9,4)*.06))/.16:0;return Math.max(seam,gap)})():0,l=Math.max(0,Math.min(3,Math.max(halo,halo0?((v-.7)/.3)*2.2:Math.min(1,(v-.12)/.8)*3))),st=Math.floor(l),fr=l-st;
  const lv=k=>lit*[0,.45,.72,1][Math.min(3,k)]*L.gk;c=dith(mix(c,L.glow[0],lv(st)),mix(c,L.glow[0],lv(st+1)),fr>.82?.5:0,x,y);
  for(const by of bands){if(y>=by&&y<by+bh){const d=y-by;c=d===0?ironH:d===bh-1?'#06040a':iron;c=mix(c,L.glow[0],lv(st)*.8);if(((x-cx)%pw+pw)%pw===(pw>>1)&&(d===2||d===bh-3)){c=pw>=8?mix(ironH,L.wall[2],.4):ironH}}}
  if(Math.abs(x-cx)<=(open?2+(y%9>6?1:0):0))c=open?dith('#2a1a3e','#4e3468',(y%11)/11,x,y):halo0?mix(L.glow[0],'#000',.1):'#07050b';
  B.set(x,y,hz(c),6)}
 /* 蝶番：両わきから伸びる鉄のつめ */for(const by of bands)for(const sd of [-1,1]){const ex=sd<0?x0:x1;for(let i=0;i<pw*2.4;i++){const x=ex-sd*i,w=i<pw*2?bh+2:bh;for(let j=-1;j<w-1;j++){const y=by+j;if(!inside(x,y))continue;B.set(x,y,hz(j===-1?ironH:j===w-2?'#08060c':iron),6)}}}
 /* 封印の札3枚：鈍い金。開くと破れて黒ずむ */for(let i=0;i<3;i++){const y=Math.round(y0+(y1-y0)*(.3+i*.17)),w=Math.max(2,Math.round(pw*.45));for(let yy=0;yy<w+2;yy++)for(let xx=-w;xx<=w;xx++){if(!inside(cx+xx,y+yy))continue;if(open&&(xx+yy*3+i)%4===0)continue;B.set(cx+xx,y+yy,hz(open?(yy===0?'#3a2e40':'#241c2a'):(yy===0?'#665636':K>=3?'#3e3628':'#54462c')),6)}B.set(cx,y+1+(w>>1),'#1a1208',6)}}
function farGate(B,L,t,K){/* 門前：遠くの大門。通路と同じアーチの、厚い壁の奥に収まる。遠いので板は細く、色は光にかすむ */const cx=(ARCH.x0+ARCH.x1)/2,base=SFL-12;
 const inside=(x,y)=>archIn(VP.x+(x-VP.x)/THK,VP.y+(y-VP.y)/THK)>=0&&y<SFL;
 doorFace(B,L,K,inside,ARCH.x0,ARCH.x1,ARCH.top,SFL,5,.42,0);
 /* 鎖：右は封印から門の外へ。左はちぎれて垂れる（竜の首のかせの片割れ）。鈍い金 */for(let j=0;j<30;j++){const x=cx+3+j,y=Math.round(48+j*.3+Math.sin(j*.15)*2);if(j%2===0&&inside(x,y))B.set(x,y,j%4?'#54462c':'#6a5a3a',6)}
 for(let j=0;j<16;j++){const x=cx-3-Math.round(j*.4),y=48+j;if(j%2===0)B.set(x,y,j%4?'#54462c':'#6a5a3a',6)}
 /* 門の前の段：3段（手前ほど広い） */const haze=mix(L.wall[1],L.glow[0],.5);for(let st=0;st<3;st++){const y0=base+st*4;for(let y=y0;y<y0+4;y++)for(let x=ARCH.x0+10-st*10;x<SW;x++)B.set(x,y,y===y0?mix(haze,L.floor[2],.5):mix(L.floor[1],haze,.3-st*.08),6)}
 /* すき間から漏れるくらやみ：段が深いほど太い */leakDown(B,Math.round(cx),ARCH.top+20,base,[1,1,2,3,4][K])}
function nearGate(B,L,t,K,open){/* 大門の間：同じ門を真下から。板は太く、鉄の帯と鋲がはっきり見える（近い）。上は画面の外 */const gx0=110;
 doorFace(B,L,K,(x,y)=>x>=gx0&&y<SFL,gx0,SW+18,-30,SFL,11,0,open,open?.95:.92,1);/* 光は、扉の合わせ目からにじむ向こうの光と、床ぎわだけ。ぬしは合わせ目の前に立つので逆光になる。扉のほかは重く暗い */
 /* 門の左の柱：大きな石の柱。右の面は向こうの光を受けない（門の手前） */for(let y=0;y<SFL;y++)for(let x=gx0-14;x<gx0;x++)B.set(x,y,x===gx0-14||y%16===0?L.wall[0]:x>=gx0-3?mix(L.wall[0],L.wall[1],.5):x===gx0-13?L.wall[2]:L.wall[1],6);
 /* 敷居 */for(let x=gx0-14;x<SW;x++){B.set(x,SFL-2,L.wall[2],6);B.set(x,SFL-1,L.wall[0],6)}}
STG.monzen=(B,t,K,s)=>{const L=LT[K];stoneWall(B,L,t,K);
 /* 段の印は、門より手前の壁にだけ（門が閉じているうちは、門に目やしみはかからない） */overlayK(B,Object.assign({},L,{crack:0,eyes:0,nokeep:1}),t,K);
 archDraw(B,Object.assign({},L,{torch:{on:0}}),t,K);farGate(B,L,t,K);floorK(B,L,t);if(L.ink)overlayInk(B,t,L.ink===2?4:2);torchK(B,L,22,41,t)};
/* ===== ならくの奥（覚悟4だけ）：大門の間・誓いの間・穴の底 =====
   初版の中身（鎖・封印・一本の光・剣の墓標・水）はそのまま残し、背景の約束に合わせて描き直した：
   敵のうしろは逆光、合図の色（赤い目・明るい紫・明るい金）は背景から外す */
function pillars(B,xs,c,hi,top){for(const x of xs)for(let y=top||0;y<SFL;y++)for(let i=0;i<12;i++){const xx=x+i;if(xx<0||xx>=SW)continue;B.set(xx,y,i===1?hi:i===11?mix(c,'#000',.4):c,6)}}
STG.lord=(B,t,K,s)=>{const open=s&&s.open,L=Object.assign({},LT[4],{gk:1,glow:open?['#765c96','#30243e']:['#6e6082','#2e2640']});
 stoneWall(B,L,t,4);pillars(B,[8,64],'#18121e','#261e2e');
 if(open){/* 開きかけ：壁は一気にくらやみに覆われ、三つずつの目が開く（紫の階と同じ。光らない） */overlayK(B,Object.assign({},L,{rust:0,ink:2,crack:0,eyes:0,nokeep:1}),t,4)}
 nearGate(B,L,t,4,open);if(open)overlayK(B,Object.assign({},L,{rust:0,ink:0,crack:1,eyes:1}),t,4);
 floorK(B,L,t);overlayInk(B,t,open?6:3);torchK(B,Object.assign({},LT[4],{torch:{on:0}}),22,41,t)};
function overlayInk(B,t,h0){const cx=(ARCH.x0+ARCH.x1)/2;for(let x=ARCH.x0-40;x<SW;x++){const h=Math.max(0,Math.round(h0*(1-Math.abs(x-cx)/95)+Math.sin(x*.37+t*.04)));for(let y=SFL+1;y<SFL+1+h;y++)B.set(x,y,y===SFL+1?'#1e1628':'#07050b',6)}}
/* 誓いの間：くらやみのない、別の世界線の部屋。覚悟の光の外にある、ただ一つの場所（例外） */
const LR={wall:['#160e10','#261a1c','#342628'],far:'#100a0b',floor:['#140d0d','#241a1a','#463634'],glow:['#5a4436','#2c2018'],gk:0,torch:{on:0}};
STG.red=(B,t,K,s,lwo)=>{const rage=s&&s.rage;stoneWall(B,LR,t,1);pillars(B,[6,58,110],'#22181a','#33262a');pillars(B,[226],'#22181a','#33262a');
 /* 天窓の光：騎士のうしろに一本。明るさは逆光の上限まで（合図より暗い） */const lx=EXS,lw=lwo!=null?lwo:rage?14:40;
 for(let y=0;y<SFL;y++){const hw=lw/2+y*.14;for(let x=Math.round(lx-hw);x<=Math.round(lx+hw);x++){const e=Math.min(1,(hw-Math.abs(x-lx))/4),k=e*(rage?.85:.7)*(.55+.45*y/SFL);B.set(x,y,dith(B.get(x,y),mix(B.get(x,y),'#a88a70',.3),k,x,y),6)}}
 /* 赤い旗：騎士の真うしろには置かない（赤どうしで溶けるので）。右の柱に一枚。旗の紋も「閉じた門」 */
 if(!rage){for(let y=10;y<60;y++)for(let x=204;x<224;x++){const ed=x===204||x===223;B.set(x,y,y<12?'#7a1a22':ed?'#3a0a12':'#5a0e1a',6)}for(let i=0;i<20;i+=4)B.set(204+i,60,'#5a0e1a',6);
  for(let yy=0;yy<12;yy++)for(let xx=0;xx<8;xx++){if(yy<2&&(xx===0||xx===7))continue;B.set(210+xx,28+yy,xx===3||xx===4?(yy>3?'#2a0610':'#6e5838'):'#6e5838',6)}}
 else{for(let y=SFL-4;y<SFL;y++)for(let x=200;x<230;x++)B.set(x,y,y===SFL-4?'#5a0e1a':'#3a0a12',6)}
 floorK(B,LR,t);
 /* 墓標の剣：くらやみに堕ちた者や、門を開けようとした者のもの（彼が止めてきた数）。刃は鈍い灰（合図の白とまちがえない） */for(let i=0;i<9;i++){const x=14+i*24+(i%3)*5,y=SFL+2+(i%2)*6,a=(i%3-1)*.15;if(Math.abs(x-EXS)<16)continue;for(let j=0;j<12;j++)B.set(Math.round(x+Math.sin(a)*j),y-j,j<9?(j===8?'#62626e':'#4e4e5a'):'#3e3029',6);for(let j=-2;j<=2;j++)B.set(x+j+Math.round(Math.sin(a)*9),y-9,'#4a3a32',6)}};
/* 穴の底：沈んだ誓いの間。柱は同じ並び（同じ部屋）。光は頭上の穴からだけ、騎士のうしろに落ちる */
STG.hole=(B,t,K,s)=>{const deep=s&&s.deep,L=Object.assign({},LT[4],{gk:0});stoneWall(B,L,t,4);overlayK(B,Object.assign({},L,{eyes:0,crack:0,rust:0,nokeep:1}),t,4);pillars(B,[6,58,110,226],'#130e1a','#1e1828');
 /* 頭上の穴と、落ちる光（にごった灰紫） */for(let y=0;y<10;y++)for(let x=150-y*2;x<202+y*2;x++)if((x+y)%2===0||y<3)B.set(x,y,y<3?'#2a2440':'#140e20',6);
 for(let y=6;y<SFL;y++){const hw=20+y*.12;for(let x=Math.round(EXS-hw);x<=Math.round(EXS+hw);x++){const e=Math.min(1,(hw-Math.abs(x-EXS))/8),k=e*(.55+.35*y/SFL);B.set(x,y,dith(B.get(x,y),'#4e4668',Math.min(1,k*1.25),x,y),6)}}
 holeWater(B,t,deep)};
/* 穴の底の水（資料集の STG.hole の後半を分けた。毎フレーム描き直す） */
function holeWater(B,t,deep){
 /* 黒い水：ゆっくり揺れる。逆さの剣の映り、沈んだ旗 */for(let y=SFL;y<SH;y++)for(let x=0;x<SW;x++){const w=Math.sin(x*.21+y*.9+t*.06)>.85;B.set(x,y,y===SFL?(Math.sin(x*.3+t*.1)>.5?'#3a2a50':'#1a1428'):w?'#1a1428':'#08060e',6)}
 for(let i=0;i<9;i++){const x=14+i*24+(i%3)*5;for(let j=2;j<12;j++)if((j+x)%2)B.set(x,SFL+j,'#2e283a',6)}
 for(let i=0;i<20;i++)for(let j=0;j<6;j++)if((i+j)%2)B.set(204+i,SFL+14+j+Math.round(Math.sin(i*.4+t*.04)),'#3a0a14',6);
 if(deep){for(let a=0;a<=40;a++){const th=Math.PI*a/40,x=Math.round(EXS-Math.cos(th)*30),y=Math.round(SFL+4+Math.sin(th)*22);B.set(x,y,'#3a1a5a',6);B.set(x,y+1,'#22142e',6)}}}
 /* ---- 資料集からここまで ---- */
 /* 光は DEF から（迷宮の階と同じ数値）。資料集の LT の glow[0]・gk・たいまつの火を差しかえる */
 const LT0=LT.map(o=>Object.assign({},o,{glow:o.glow.slice(),torch:Object.assign({},o.torch)}));
 function useP(){LT0.forEach((o,K)=>{const L=LT[K];L.glow[0]=P['stgGlow'+K];L.gk=P['stgGk'+K];if(o.torch.on){const f=K<2?'01':'2';L.torch.c=[P['stgFire'+f+'a'],P['stgFire'+f+'b']]}})}
 /* ステージの表：st は資料集の STG の名前、K は覚悟の段、open は開きかけ。eyes は目を毎フレーム描くか、water は穴の底の水を毎フレーム描くか、rage は本気の誓いの間、end は赤い騎士を倒したあと、deep は第二形態の穴の底 */
 /* 誓いの間（赤い騎士のあと）の時刻：本気の赤い騎士を倒して【誓いの間の暗転】数えはじめ（目の光が消えたあと）から数え、撃破・練習の勝ち・「暗い穴がある」（G.state='hole'）と続けて数える。
    前は「暗い穴がある」に入ってからしか数えなかったので、練習で倒しても暗くならなかった（2026-12-14 Ibuki の知らせ、T196）。ほかの画面（立ち去ったあと）は、暗くなりきった所 */
 const cl01=v=>Math.max(0,Math.min(1,v));
 const koEndF=e=>ownKo(e)?Math.max(190,RIG.koLen(e)):190;/* lordKoStep が勝ちにするフレーム */
 const redEndT=()=>{const e=typeof G==='object'&&G&&G.en;if(!e||e.key!=='red'||!e.rage)return null;
  if(G.state==='ko'&&G.ko)return G.t-P.stgRedEndKoF;if(G.state==='hole'||(G.state==='win'&&G.mode!=='run'))return G.t+koEndF(e)-P.stgRedEndKoF;
  if(G.state==='clear'&&G.mode==='run')return Infinity;return null};
 const endT=()=>{const t=redEndT();return t==null?Infinity:t};
 const endLw=t=>t<P.stgRedEndNarrow1F?Math.round(lerp(P.stgRedLw2,P.stgRedEndLw,cl01(t/Math.max(1,P.stgRedEndNarrow1F)))):Math.round(P.stgRedEndLw*(1-cl01((t-P.stgRedEndNarrow1F)/Math.max(1,P.stgRedEndNarrow2F-P.stgRedEndNarrow1F))));
 /* 騎士と主人公も闇に溶ける（資料集 chars/red.md：構えたままの赤い騎士が闇に溶け、最後は何も見えない。主人公の輪郭も出さない） */
 const frontA=()=>{const t=redEndT();return t==null?0:cl01((t-P.stgRedEndFront1F)/Math.max(1,P.stgRedEndFront2F-P.stgRedEndFront1F))};
 const endDark=t=>cl01(1.05*cl01((t-P.stgRedEndDark1F)/Math.max(1,P.stgRedEndDark2F-P.stgRedEndDark1F)));
 const lwOf=id=>{const D=DEFS[id];return D.st!=='red'?0:D.end?endLw(endT()):D.rage?P.stgRedLw2:P.stgRedLw1};
 const DEFS={gate:{st:'gate2',K:()=>0},gate_k:{st:'gate2',K:()=>G.mode==='run'?Math.max(3,Math.min(4,G.K)):PV>=3?4:3},lord:{st:'lord',K:()=>4},lord2:{st:'lord',K:()=>4,open:1,eyes:1},
  red:{st:'red',K:()=>4},red2:{st:'red',K:()=>4,rage:1},red_end:{st:'red',K:()=>4,rage:1,end:1},hole:{st:'hole',K:()=>4,water:1},hole2:{st:'hole',K:()=>4,deep:1,water:1},
  /* 門前（竜、覚悟1〜4）・門前（三つ首、覚悟2・3）：背景は同じ。光は迷宮の階と同じくその段のもの（練習は覚悟1と同じ。T117） */mon:{st:'monzen',K:()=>monK()},monh:{st:'monzen',K:()=>monK()}};
 const monK=()=>G.mode==='run'&&G.K!=null?Math.max(1,Math.min(4,G.K)):1;
 function pick(){const e=typeof G==='object'&&G&&G.en;if(!e||G.mode==='title')return null;/* 倒したあと（勝ち・クリア）も、その敵のステージのまま */
  if(e.key==='samuraiB')return'gate';if(e.key==='gateK')return'gate_k';if(e.key==='lord')return e.form==='B'?'lord2':'lord';
  /* 赤い騎士：本気で旗が落ち、倒すと光が細くなる。赤い門のぬしは穴の底。切りかわりはどちらも咆哮の26F（姿が変わり、画面が光る瞬間。10-fate.js・20-hero.js） */
  if(e.key==='red')return(redEndT()??-1)>=0?'red_end':e.rage&&e.roared!==false&&!(G.state==='roar'&&G.t<26)?'red2':'red';
  if(e.key==='fallen')return e.p2&&!(G.state==='roar'&&G.t<26)?'hole2':'hole';
  /* 門前：竜と三つ首（三つ首は竜の亡骸から出てくるので、同じ広間のまま） */if(e.key==='dragon'||e.key==='hydra')return e.key==='dragon'?'mon':'monh';/* 竜・三つ首は T118 から ?new のありなしで新しい絵（旧い絵は門前の石の色に沈むので使わない） */return null}
 const cache={};
 /* raw（T375 クリアチェッカーの盤の絵）：合図のための【背景の明るさの上限】をかけず、穴の底の水も止めた絵に描きこむ */
 function build(id,K,lw,raw){useP();const D=DEFS[id],B=new Buf(SW,SH);
  NOEYE=1;try{if(D.st==='lord')STG.lord(B,0,4,{open:D.open});else if(D.st==='red')STG.red(B,0,K,{rage:D.rage},lw);else STG[D.st](B,0,K,{deep:D.deep})}finally{NOEYE=0}if(raw&&D.water)holeWater(B,0,D.deep);
  const C=new Array(SW*SH);for(let i=0;i<SW*SH;i++)C[i]=B.c[i]?rgb(B.c[i]).slice():[0,0,0];
  /* 【背景の明るさの上限】：合図が出る所は、迷宮の階と同じく上限より明るい画素を暗く落とす */
  let zmax=0;if(!raw){const cap=P.stgLmax;for(let y=12;y<SFL;y++)for(let x=70;x<216;x++){const i=y*SW+x;let Ls=STAGE.lstar(C[i]);if(Ls>cap){let k=1,c=C[i];while(Ls>cap&&k>0){k-=.02;c=C[i].map(v=>v*k);Ls=STAGE.lstar(c)}C[i]=c.map(Math.round);Ls=STAGE.lstar(C[i])}zmax=Math.max(zmax,Ls)}}
  const cv=document.createElement('canvas');cv.width=SW;cv.height=SH;const g=cv.getContext('2d'),im=g.createImageData(SW,SH);
  for(let i=0;i<SW*SH;i++){const c=C[i];im.data[i*4]=c[0];im.data[i*4+1]=c[1];im.data[i*4+2]=c[2];im.data[i*4+3]=255}
  g.putImageData(im,0,0);return{cv,C,zmax}}
 function get(id,K){if(K==null)K=DEFS[id].K();const lw=lwOf(id),at=id+K+':'+lw,key=[id,K,lw,P['stgGlow'+K],P['stgGk'+K],P.stgLmax,P.stgFire01a,P.stgFire01b,P.stgFire2a,P.stgFire2b].join('|');
  if(!cache[at]||cache[at].key!==key){cache[at]=build(id,K,lw);cache[at].key=key}return cache[at]}
 /* 三つずつの目（開きかけの大門の間と、ならくの関所）：資料集の overlayK の目をそのまま、毎フレーム描く（ばらばらにまばたき、光らず、主人公を見ない） */
/* 穴の底の黒い水：ゆっくり揺れるので、4フレームごとに水の部分だけ描き直す（背景の止めた絵の上に重ねる） */
 const waterCv={};
 function water(id,t){const D=DEFS[id],ph=t&~3,key=id+':'+ph;let w=waterCv[id];
  if(!w){const cv=document.createElement('canvas');cv.width=SW;cv.height=SH-SFL;const g=cv.getContext('2d');w=waterCv[id]={cv,g,im:g.createImageData(SW,SH-SFL),key:''}}
  if(w.key!==key){w.key=key;const B=new Buf(SW,SH);holeWater(B,ph,D.deep);
   for(let i=0;i<SW*(SH-SFL);i++){const c=B.c[SW*SFL+i],v=c?rgb(c):[0,0,0];w.im.data[i*4]=v[0];w.im.data[i*4+1]=v[1];w.im.data[i*4+2]=v[2];w.im.data[i*4+3]=255}
   w.g.putImageData(w.im,0,0)}
  l.drawImage(w.cv,0,SFL)}
 const eyesOn=(id,K)=>DEFS[id].eyes||(id==='gate_k'&&K===4);
 function live(id,K,t){if(!eyesOn(id,K))return;const B=new Buf(SW,SH);overlayK(B,{eyes:1},t,4);
  for(let i=0;i<SW*SH;i++)if(B.c[i]){l.fillStyle=B.c[i];l.fillRect(i%SW,i/SW|0,1,1)}}
 /* 盤の絵（T375）：止めた絵を、上限なしで一度だけ作る。K は覚悟の段 */
 const picC={};function pic(id,K){const at=id+':'+K;return picC[at]||(picC[at]=build(id,K,lwOf(id),1))}
 return{pick,get,pic,draw(id){const D=DEFS[id],K=D.K(),t=typeof G==='object'&&G?G.anim:0;l.drawImage(get(id,K).cv,0,0);if(D.water)water(id,t);live(id,K,t);
  if(D.end){const a=endDark(endT());if(a>0){l.fillStyle=`rgba(2,1,2,${a.toFixed(3)})`;l.fillRect(0,0,LW,LH)}}},frontA}})();
