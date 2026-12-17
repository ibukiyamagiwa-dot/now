for(const k in LANC){const base=LANC[k.slice(0,3)+'idle']||LANC.lA_idle;for(const n in base)if(!(n in LANC[k]))LANC[k][n]=base[n]}
const ANC={"beast":[[6,-23],[8,-23],[10,-23]],"imp":[-11,-21],"golemS":[-9,-22],"golemR":[[-4,-20],[1,-20],[6,-20]],"armorSh":[-22,-28],"dollL":[[-5,-16],[-2,-16],[1,-16],[4,-16]],"dollK":[14,-16],"ghostS":[11,-36],"ghostH":[-8,-18],"samuraiH":[-10,-18],"samuraiBH":[-14,-24],"shadeT":[-17,-31],"bombF":[0,-21],"hydraN":[[-4,-34],[6,-42],[16,-40]],"hydraHead":[[15,12],[15,12]],"boarT":[-18,-12],"batT":[0,-6],"shroomT":[-11,-18],"slimeT":[-6,-8],"beastT":[-13,-12],"armorT":[-22,-18],"dollT":[-13,-4],"impT":[-11,-21],"knT":[[-7,-34],[-5,-34],[-3,-34],[-1,-34]],"knH":[[-10,-22],[3,-22]],"kgT":[[-8,-34],[-6,-34],[-4,-34],[-2,-34],[-7,-34],[-3,-34]],"kgH":[[-11,-22],[2,-22]],"kgC":[[7,-7],[11,-7],[15,-8]],"kgV":[-5,-44]};
const NCH='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!#$%&*+-/:;<=>?@^_~',NCACHE={};
function nCol(c,v,t){if(v==='w')return'#fff4ee';/* 輪郭と瞳（ごく暗い色）は段の色に寄せない：背景の逆光の前で、黒い輪郭として立たせる（design/stages.md 背景の約束2） */if(t&&Math.max(...[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)))<0x24){}else if(t==='r')c=mixHex(c,'#d83a2a',.32);else if(t==='k')c=mixHex(c,'#2a1838',.5);else if(t==='v')c=mixHex(c,'#4a1a7a',.45);if(v==='b')c=mixHex(c,'#6a6070',.62);return c}
function nspr(name,v,t){const k=name+'|'+v+'|'+(t||'');if(NCACHE[k])return NCACHE[k];const d=NSPR[name];if(d.z){d.r=d.r.map(r=>r.indexOf('`')<0?r:r.replace(/`(.)/g,(m,c)=>'.'.repeat(NCH.indexOf(c)+4)));d.z=0}const h=d.r.length,w=d.r[0].length,o=document.createElement('canvas');o.width=w;o.height=h;const x=o.getContext('2d');const cols=d.p.map(c=>nCol(c,v,t));
 d.r.forEach((r,y)=>{for(let i=0;i<w;i++){const ch=r[i];if(ch==='.')continue;x.fillStyle=cols[NCH.indexOf(ch)];x.fillRect(i,y,1,1)}});return NCACHE[k]=o}
function an_(k,x,y,i){return an(k,x,y,i)}
function an(k,x,y,i){const a=i==null?ANC[k]:ANC[k][i];return{x:x+a[0],y:y+a[1]}}
function eName(e){if(e.kind==='lord'||e.key==='gateK')return lordFrame(e);if(e.key==='gslime')return'gslime';if(e.key==='samuraiB')return'samuraiB';if(e.kind==='hydra')return'hydraBody';return e.kind==='boar'?(boarRun()?((G.anim>>1)%2?'boar0':'boar1'):'boar0'):e.kind==='echo'?((G.anim>>3)%2?'echo1':'echo2'):e.kind==='bat'?((G.anim>>3)%2?'bat1':'bat2'):e.kind==='dragon'?dragonFrame():e.kind}
function tailStrike(){if(G.state!=='enemy'||!G.en||G.en.kind!=='dragon')return null;return G.strikes.find(s=>!s.cx&&s.mv==='tail'&&G.et>=s.cue-1&&G.et<=s.impact+14)||null}
function dragonFrame(){const f2=(G.anim>>3)%2;if(G.state==='roar'&&G.t>=6&&G.t<66)return'dragonR'+f2;if(G.state==='blown'&&G.t>=12&&G.t<70)return'dragonR'+f2;if(tailStrike())return'dragonT'+f2;if(G.state==='enemy'){const s=G.strikes.find(s=>!s.done&&G.et>=s.cue-2)||G.strikes.find(s=>s.done&&!s.cx&&G.et<s.impact+8&&G.et>=s.impact);if(s){if(s.red)return'dragonR'+f2;if(s.mv==='stab'||s.mv==='breath')return'dragonM'+f2}}return'dragon'+((G.anim>>(G.en&&G.en.rage?2:3))%8)}
/* 怒りの尾から噛みつき：尾の合図から、噛みつきの構えに入るまで（14〜56F）は赤いひびを暗く沈め、胴の筋の目で数えさせる */
function dragonTailBite(){const S=G.state==='enemy'&&G.en&&G.en.kind==='dragon'?G.strikes:null;return S&&S.length===2&&S[0].mv==='tail'&&S[1].mv==='stab'?S:null}
function dragonCrackSunk(){const S=dragonTailBite();return !!S&&!S[0].cx&&G.et>=S[0].cue&&G.et<S[1].start}
function glowLv(e){return e.kind==='dragon'&&e.rage&&e.lit&&!dragonCrackSunk()?(G.anim>>3)%4:-1}
function eSpr(e,v){if(RIG.on(e))return RIG.img(e,v);const nm=eName(e);if(NSPR[nm])return nspr(nm,v,e.tint);return spr(nm,nm+v+e.col+glowLv(e),enemyPal(e,v))
}
const CACHE={};
function spr(name,key,pal){
 const k=name+key;if(CACHE[k])return CACHE[k];
 const rows=SPR[name],w=Math.max(...rows.map(r=>r.length)),h=rows.length,o=document.createElement('canvas');o.width=w;o.height=h;const x=o.getContext('2d');
 rows.forEach((r,y)=>{for(let i=0;i<r.length;i++){const col=pal[r[i]];if(r[i]!=='.'&&col){x.fillStyle=col;x.fillRect(i,y,1,1)}}});
 return CACHE[k]=o;
}
function rot90(src){const r=document.createElement('canvas');r.width=src.height;r.height=src.width;const x=r.getContext('2d');x.translate(r.width,0);x.rotate(Math.PI/2);x.drawImage(src,0,0);return r}
function px(x,y,col){l.fillStyle=col;l.fillRect(Math.round(x),Math.round(y),1,1)}
function pxLine(x0,y0,x1,y1,col){x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let er=dx+dy;l.fillStyle=col;for(let n=0;n<200;n++){l.fillRect(x0,y0,1,1);if(x0===x1&&y0===y1)break;const e2=2*er;if(e2>=dy){er+=dy;x0+=sx}if(e2<=dx){er+=dx;y0+=sy}}}
function outLine(x0,y0,x1,y1,col){for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])pxLine(x0+a,y0+b,x1+a,y1+b,OUT);pxLine(x0,y0,x1,y1,col)}
function pxArc(cx,cy,r,a0,a1,col){if(!isFinite(r)||r>400)return;const st=1/Math.max(4,r);for(let a=a0;a<=a1;a+=st)px(cx+Math.cos(a)*r,cy+Math.sin(a)*r,col)}
function pxDisc(cx,cy,r,col){l.fillStyle=col;for(let y=-r;y<=r;y++){const w=Math.round(Math.sqrt(r*r-y*y));l.fillRect(Math.round(cx-w),Math.round(cy+y),w*2+1,1)}}
function pxStar(x,y,r,col){x=Math.round(x);y=Math.round(y);r=Math.round(r);const d=Math.round(r*.45);
 for(const[a,b,cc,dd]of[[x-r,y,x+r,y],[x,y-r,x,y+r],[x-d,y-d,x+d,y+d],[x-d,y+d,x+d,y-d]])outLine(a,b,cc,dd,col)}
/* 合図の光（資料集 cards.js の cueStar・ring）：十字は半径最大10ドット、斜めの光、白い芯、まわりのにじみ。紫の輪は二重線。表示は【合図の表示フレーム】 */
const CUEC={w:['#ffffff','#bfe8ff'],r:['#ff4040','#ffb0a0'],g:['#ffd040','#fff0a0'],p:['#b060ff','#e0c0ff']},CUER=[4,7,9,10,10,9,9,8,7,6,5,5,4,3,3,2,2,1];
/* 間の空いた続きの合図に重ねる、広がる輪（T242）。合図の光なので、床と間合いのテストでは数えない（T321） */
function cueRing(x,y,d,red){const C=red?CUEC.r:CUEC.w;pxArc(x,y,5+d*1.4,0,Math.PI*2,C[d<7?0:1]);if(d<8)pxArc(x,y,4+d*1.4,0,Math.PI*2,C[1])}
function cueStar(x,y,k,col){x=Math.round(x);y=Math.round(y);const R=CUER[k]||1,[c1,c2]=CUEC[col],hz=mixHex(c1,'#000000',.35);
 for(let yy=-R;yy<=R;yy++)for(let xx=-R;xx<=R;xx++){const r=Math.hypot(xx,yy);if(r<R*.7&&r>1.5&&((xx+yy)&1)===0)px(x+xx,y+yy,hz)}
 for(let i=-R;i<=R;i++){const a=Math.abs(i)<R*.45?c2:c1;px(x+i,y,a);px(x,y+i,a);if(Math.abs(i)<R*.3){px(x+i,y-1,c2);px(x+i,y+1,c2);px(x-1,y+i,c2);px(x+1,y+i,c2)}}
 const dd=Math.round(R*.5);for(let i=-dd;i<=dd;i++){px(x+i,y+i,c1);px(x+i,y-i,c1)}
 for(const[a,b]of[[0,0],[1,0],[0,1],[-1,0],[0,-1]])px(x+a,y+b,'#ffffff')}
/* 数える合図（T379）：遅れて来る技の最初の合図。白い星（当たりのいつもの間の前）と形で分ける：ひし形の枠が二重に開いて、まん中に点が残る（星の放射も、紫の丸い輪もない）。色は白・赤の意味のまま */
function drawCountCue(x,y,d,red){x=Math.round(x);y=Math.round(y);const k=Math.min(17,Math.floor(d*18/Math.max(1,P.cueShowF))),[c1,c2]=red?CUEC.r:CUEC.w,dia=(r,c)=>{r=Math.round(r);for(let i=0;i<=r;i++){px(x+i,y-(r-i),c);px(x-i,y-(r-i),c);px(x+i,y+(r-i),c);px(x-i,y+(r-i),c)}};
 /* 白い星と同じくらい目立つよう、太い枠（2画素）で、星の光の半径（4〜10）と同じ大きさまで開く */
 if(k<15){const r=4+Math.min(k,12)*.55,c=k<7?c1:c2;dia(r,c);dia(r-1,c);if(k<5)dia(r+1,c2)}
 if(k<16){dia(1,k<9?c1:c2);px(x,y,'#ffffff')}}
/* 案C（T379）：白い星の下に、数える拍の数だけの点。拍が過ぎるたびに右から消える（当たりまで残る） */
function drawBeatDots(x,y,s){const B=s.bf||P.golemBeatF,N=s.bn||3,k=G.et-s.cue-(s.bo||0),left=Math.max(0,N-Math.max(0,Math.floor(k/B))),[c1]=s.red?CUEC.r:CUEC.w,x0=Math.round(x-(N-1)*2),y0=Math.round(y+9);
 for(let i=0;i<N;i++){const on=i<left;px(x0+i*4,y0,on?c1:'#3a3440');if(on){px(x0+i*4+1,y0,c1);px(x0+i*4,y0+1,c1);px(x0+i*4+1,y0+1,c1)}}}
function drawCue(x,y,d,col){const k=Math.min(17,Math.floor(d*18/Math.max(1,P.cueShowF)));
 if(col==='p'){const c=CUEC.p[0];for(const r of k<8?[3,4,5]:[3,4])pxArc(x,y,r+k*.9,0,Math.PI*2,c);return}
 cueStar(x,y,k,col);if(col==='g'&&k<12)pxArc(x,y,3+k,0,Math.PI*2,CUEC.g[0])}
function shadowPx(x,w){l.fillStyle='rgba(0,0,0,.45)';l.fillRect(Math.round(x-w),FLOOR,w*2+1,2);l.fillRect(Math.round(x-w+2),FLOOR+2,w*2-3,1)}

/* ===== 背景：覚悟ごとの5段（決まりは design/stages.md、絵の見本は design/v2/stage2.js）=====
   覚悟で変えるのは光の色・強さと「のまれ方」だけで、場所の作り（石 8段・16幅、床の線、手前のたいまつ x=22、
   奥への通路のアーチ x 126〜236・上 y 20、消失点 x 120・y≈97）はどの段も同じ。
   動かない部分は段ごと・数値ごとに一度だけ描いて取っておき、毎フレームは炎の形と目のまばたきだけ描く。
   背景は光る・輪になる・急に明るくなる動きをしない（予兆とまちがえるから）。数値は DEF の stg…（【通路の光の色】など） */
const STAGE=(()=>{
 const W=LW,H=LH,F=FLOOR,HXS=HX;
 const rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
 const hex=c=>'#'+c.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
 const mix=(a,b,t)=>[0,1,2].map(i=>Math.round(a[i]+(b[i]-a[i])*t));
 const BAY=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
 const dith=(a,b,t,x,y)=>t*16>BAY[y&3][x&3]?b:a;
 const hsh=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
 const lrp=(a,b,t)=>a+(b-a)*t;
 function vn(x,y,sc,seed){const X=x/sc,Y=y/sc,x0=Math.floor(X),y0=Math.floor(Y),fx=X-x0,fy=Y-y0,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),h=(a,b)=>hsh(a+seed*17,b-seed*13);return lrp(lrp(h(x0,y0),h(x0+1,y0),u),lrp(h(x0,y0+1),h(x0+1,y0+1),u),v)}
 function lstar(c){const f=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)},Y=.2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2]);return Y>.008856?116*Math.cbrt(Y)-16:903.3*Y}
 /* 段ごとの石と床の色。wall＝[目地, 面, 上の明るい縁]、far＝天井ぎわ、floor＝[手前, 奥, 線]。光（通路の光の色・強さ、たいまつの火）は DEF から */
 const LT=[
  {wall:['#171012','#2c2224','#3a2e2c'],far:'#120c0e',floor:['#120c0c','#22191a','#3c2e2a'],fire:'01',pool:'#ff9a48',pk:.2,win:1},
  {wall:['#120910','#26141e','#321c28'],far:'#0e070c',floor:['#10070c','#1e0f17','#3a2230'],fire:'01',pool:'#ff9040',pk:.2},
  {wall:['#140708','#2a1214','#38191a'],far:'#100506',floor:['#110606','#1f0c0c','#46201c'],fire:'2',pool:'#ff5030',pk:.22,rust:1},
  {wall:['#0e0e12','#222226','#2c2c30'],far:'#0a0a0c',floor:['#0a0a0c','#18181b','#3a3a40'],soot:1,ink:1,shut:1},
  {wall:['#0c0812','#1e1828','#2a2236'],far:'#08050c',floor:['#08050c','#140e1c','#2e2240'],gone:1,ink:2,eyes:1,crack:1}];
 const lightOf=K=>{const L=LT[K],o={wall:L.wall.map(rgb),far:rgb(L.far),floor:L.floor.map(rgb),glow:rgb(P['stgGlow'+K]),gk:P['stgGk'+K]};
  if(L.fire)o.fire=[rgb(P['stgFire'+L.fire+'a']),rgb(P['stgFire'+L.fire+'b'])];return o};
 const edgeW=x=>{const d=Math.min(Math.abs(x-20),Math.abs(x-226));return Math.max(0,Math.min(1,1.15-d/52))};/* 描きこみは端ほど、真ん中は静かに */
 const ARCH={x0:126,x1:236,top:20,spring:46},ACX=(ARCH.x0+ARCH.x1)/2;
 function archIn(x,y){const{x0,x1,top,spring}=ARCH,hw=(x1-x0)/2;if(x<x0||x>x1||y>=F)return-1;const dx=(x-ACX)/hw;if(y<spring){const yt=spring-(spring-top)*Math.sqrt(Math.max(0,1-dx*dx));if(y<yt)return-1;return Math.min(1-Math.abs(dx),(y-yt)/12)}return 1-Math.abs(dx)}
 const glowAt=(L,x,y)=>{const u=1-Math.min(1,Math.abs(x-ACX)/((ARCH.x1-ARCH.x0)/2)),v=Math.max(0,1-(F-y)/(F-ARCH.top));return Math.max(0,Math.min(1,(u*.75+.25)*(v*.8+.2)))*L.gk};
 const VP={x:W/2,y:F-10/1.1},THK=.86,FAR=.5;/* 消失点は床の線が集まる所 */
 function build(K){
  const L=lightOf(K),D=LT[K],C=new Array(W*H);
  const set=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&x<W&&y>=0&&y<H)C[y*W+x]=c},get=(x,y)=>C[Math.round(y)*W+Math.round(x)];
  /* 石の壁：8段・16幅 */
  {const[jt,fc,hi]=L.wall;for(let y=0;y<F;y++)for(let x=0;x<W;x++){
   const row=Math.floor((y-4)/8),ry=((y-4)%8+8)%8,off=(row&1)?8:0,bx=((x+off)%16+16)%16,id=row*31+Math.floor((x+off)/16),jn=ry===0||bx===0,ew=edgeW(x);
   let c=jn?jt:ry===1?mix(fc,hi,.4+ew*.6):fc;if(!jn&&hsh(id,7)<.25)c=mix(c,jt,.18+.12*ew);if(!jn&&ew<.3)c=mix(c,fc,.5);
   const top=Math.max(0,1-y/34),low=Math.max(0,(y-(F-10))/10);set(x,y,dith(c,L.far,Math.min(.85,top*.9+low*.45),x,y))}}
  /* 奥への通路：①壁の厚み（右の側面とアーチの裏）②向こうの部屋（石が半分＝遠い）。平らな段で塗り、ディザでぼかさない */
  {const inA=(x,y,k)=>archIn(VP.x+(x-VP.x)/k,VP.y+(y-VP.y)/k)>=0,yF=Math.round(VP.y+(F-VP.y)*FAR),fw=[.5,.66,.8].map(v=>Math.min(1,v*L.gk*1.15));
   for(let y=0;y<F;y++)for(let x=ARCH.x0;x<=ARCH.x1;x++){const a=archIn(x,y);
    if(a<0){if((archIn(x,y+2)>=0||archIn(x+2,y)>=0||archIn(x-2,y)>=0)&&(x+y)%2===0)set(x,y,mix(L.wall[1],L.wall[2],.6));continue}
    if(!inA(x,y,THK)){const sx=(x-VP.x)/(ARCH.x1-VP.x),side=sx<1&&sx>THK-.01&&VP.y+(y-VP.y)/sx>ARCH.spring;let c;
     if(side){const dk=(1-sx)/(1-THK);c=mix(L.wall[1],L.glow,(.18+.32*dk)*L.gk);const y0=VP.y+(y-VP.y)/sx;if(((y0-4)%8+8)%8<1.2/sx)c=mix(c,L.wall[0],.4);if(Math.abs(sx-THK)<.012)c=mix(c,L.glow,.25)}
     else c=inA(x,y+1,THK)?mix(L.wall[1],L.glow,.3*L.gk):mix(L.wall[0],L.wall[1],.45);
     set(x,y,c);continue}
    let c;
    if(y>=yF){const k=(y-yF)/(F-yF);c=mix(mix(L.floor[1],L.glow,.55*L.gk),L.floor[1],k*.5);const fx=(x-VP.x)/((y-VP.y)/(F-VP.y));if(((fx%16)+16)%16<1.2||y===yF)c=mix(c,L.wall[0],y===yF?.45:.22)}
    else{const row=Math.floor((yF-1-y)/4),ry=((yF-1-y)%4+4)%4,off=(row&1)?4:0,bx=((x+off)%8+8)%8,band=row<3?2:row<7?1:0;c=mix(L.wall[1],L.glow,fw[band]);if(ry===3||bx===0)c=mix(c,L.wall[0],.16+.06*(2-band))}
    set(x,y,c)}
   /* 右のたいまつは向こうの部屋の壁に小さく、にごった火で（光のたまりは描かない） */
   if(L.fire){const tx=224,ty=yF-26;for(let i=0;i<4;i++)set(tx,ty+i,mix(L.wall[0],L.glow,.3));set(tx,ty-1,mix(L.fire[0],L.glow,.4));set(tx,ty-2,mix(L.fire[1],L.glow,.4))}}
  /* 床：石だたみの線は真ん中から広がる。通路の光が床ぎわに落ちる */
  {const[d,m,ln]=L.floor;for(let y=F;y<H;y++)for(let x=0;x<W;x++){let c=dith(m,d,(y-F)/(H-F),x,y);const g=glowAt(L,x,F)*Math.max(0,1-(y-F)/14);if(g>0)c=dith(c,mix(c,L.glow,.5),Math.min(1,g*1.4),x,y);set(x,y,c)}
   for(let y=F+3,k=4;y<H;y+=k,k+=2)for(let x=0;x<W;x++)set(x,y,mix(get(x,y),ln,.35));
   for(let i=-6;i<=6;i++)for(let y=F+1;y<H;y++){const x=Math.round(W/2+i*(10+(y-F)*1.1));if(x>=0&&x<W)set(x,y,mix(get(x,y),ln,.3))}
   for(let x=0;x<W;x++)set(x,F,mix(ln,L.glow,Math.min(1,glowAt(L,x,F)*1.2)))}
  /* ---- 段の印（端と上だけ） ---- */
  if(D.win){/* 上の階：高い格子窓と外の光のすじ（左下へ落ち、主人公にかからない）。苔と根 */const wx=34,wy=8,sky=rgb('#c8d4dc');
   for(let y=wy;y<wy+11;y++)for(let x=wx;x<wx+13;x++)set(x,y,rgb((x-wx)%4===0||y===wy||x===wx+12?'#2a2428':'#5e6670'));
   for(let y=wy+11;y<H;y++){const x0=wx-(y-wy-11)*.42;for(let x=Math.floor(x0);x<x0+13;x++){if(x<0||x>=W)continue;const e=Math.min(x-x0,x0+13-x)/3,k=Math.min(1,e)*(.42-(y-wy)/(H-wy)*.22);set(x,y,dith(get(x,y),mix(get(x,y),sky,.16),k,x,y))}}
   for(let x=0;x<W;x++){const w=edgeW(x);if(w<.2)continue;for(let y=F-8;y<F;y++)if(hsh(x,y)<w*.25*(y-(F-8))/8)set(x,y,rgb(hsh(y,x)<.5?'#2a3420':'#3a4628'));
    if(hsh(x,1)<w*.18){const len=4+Math.floor(hsh(x,2)*14);for(let y=0;y<len;y++)set(x+Math.round(Math.sin(y*.5+x)*.6),y,rgb(y===len-1?'#4a3a2a':'#2e221a'))}}}
  if(D.rust){/* 赤い階：通路の縁から外へ枝分かれする赤い筋（敵の筋と同じ）。真ん中の高さには入れない。床の赤黒いしみ */const v1=rgb('#4e1214'),v2=rgb('#2a0a0c'),v3=rgb('#6e2420'),st=rgb('#2a0a0a');
   const vein=(x,y,an,len,dep,sd)=>{for(let i=0;i<len;i++){an+=(hsh(i,sd)-.5)*.5;x+=Math.cos(an);y+=Math.sin(an);if(x<0||x>=W||y<1||y>=F-1)return;const w=edgeW(x)+(y<30?.5:0);if(w<.3)return;
    set(x,y,v1);if(dep===0&&w>.4)set(x,y+1,v2);if(dep===0&&i%6===2)set(x,y,v3);if(dep<2&&i>3&&hsh(i,sd+5)<.09)vein(x,y,an+(hsh(i,sd+6)<.5?-.7:.7),len*.45,dep+1,sd*3+i)}};
   [[ARCH.x0+2,40,3.5,52],[ARCH.x0+10,26,3.9,46],[ARCH.x0+28,21,4.3,30],[ARCH.x1-4,34,-.5,24],[ARCH.x1-12,24,-1.1,22],[ARCH.x0+48,20,4.6,20],[4,96,-.6,30],[236,92,3.6,18]].forEach(([x,y,an,len],i)=>vein(x,y,an,len,0,i*7+1));
   for(let i=0;i<14;i++){const x=Math.floor(hsh(i,3)*W),y=F+2+Math.floor(hsh(i,4)*26);if(edgeW(x)<.25&&i%3)continue;for(let j=0;j<3+i%4;j++)set(x+j,y+(j&1),st)}}
  if(D.ink){/* 黒いしみ：天井と目地から垂れる（止まっている）。ならくでは壁のほとんどがくらやみ */const i1=rgb('#06050a'),i2=rgb('#16121c'),N=D.ink===2?46:20;
   for(let i=0;i<N;i++){const x=Math.floor(hsh(i,11)*W),w=edgeW(x);if(D.ink===1&&hsh(i,12)>w+.3)continue;const len=Math.floor((8+hsh(i,13)*40)*(D.ink===2?1.6:1)*(.4+w*.8)),ph=(i*7)%6;
    for(let y=0;y<Math.min(F,len+ph);y++){const ww=y<4?2:hsh(i,y)<.5?1:0;for(let d=-ww;d<=ww;d++)set(x+d,y,y>len-2?i2:i1)}}
   if(D.ink===2){const k1=rgb('#1c1428'),k2=rgb('#0b0812');for(let y=0;y<F;y++)for(let x=0;x<W;x++){const keep=Math.hypot(x-22,y-50)<16+vn(x,y,6,9)*16||Math.hypot(x-218,y-50)<12+vn(x,y,6,8)*14||archIn(x,y)>=0;if(keep)continue;
    const cov=.55+edgeW(x)*.25+(1-y/F)*.35-vn(x,y,16,3)*.55-vn(x,y,5,4)*.18;if(cov>0)set(x,y,cov<.05&&vn(x,y-1,16,3)*.55<vn(x,y,16,3)*.55+.02?k1:k2)}}
   /* 床のくらやみ：通路から手前へ流れる */const f1=rgb('#1e1628'),f2=rgb('#07050b');for(let x=ARCH.x0-30;x<W;x++){const h=Math.max(0,Math.round((D.ink===2?5:3)*(1-Math.abs(x-ACX)/80)+Math.sin(x*.37)));for(let y=F+1;y<F+1+h;y++)set(x,y,y===F+1?f1:f2)}}
  if(D.shut){/* 黒い階：閉じた目がひとつずつ（敵の額と同じ）。端のしみの中だけ */const e1=rgb('#2e2c34'),e2=rgb('#06050a');for(const[x,y]of [[14,30],[226,62],[36,70]]){for(let i=-3;i<=3;i++)set(x+i,y+(Math.abs(i)===3?0:1),e1);for(let i=-2;i<=2;i++)set(x+i,y,e2)}}
  if(D.crack){/* ならく：床のひびの下から、紫がうすく上がる */const c1=rgb('#3e2656'),c2=rgb('#2a1a3c'),c3=rgb('#4a2c66'),cs=[[40,108],[96,110],[150,112],[200,109]];
   for(const[x0,y0]of cs){let x=x0,y=y0;for(let i=0;i<26;i++){x+=hsh(i,x0)<.5?1:-1;if(i%2)x+=1;y+=hsh(i,y0)<.35?1:0;if(y>=H)break;set(x,y,c1);if(i%5===2)set(x,y-1,c2)}}
   for(let x=0;x<W;x++)for(let y=F-16;y<F;y++){const near=Math.min(...cs.map(c=>Math.abs(c[0]+6-x)));if(near<14&&hsh(x,y)<(1-near/14)*(y-(F-16))/16*.35)set(x,y,mix(get(x,y),c3,.25))}}
  /* 手前のたいまつ（x 22・y 41）。火の色は合図の一番暗い色より暗く、光のたまりは大きさも明るさも変えない */
  {const x=22,y=41;
   if(D.gone){for(let i=0;i<9;i++)set(x,y+i,rgb(i%3?'#0e0a16':'#1a1226'))}
   else{for(let i=0;i<8;i++){set(x,y+i,rgb('#120910'));set(x+1,y+i,rgb(i<2?'#5a3a2a':'#3a2620'))}set(x-1,y+1,rgb('#3a2620'));set(x+2,y+1,rgb('#3a2620'));
    if(D.soot){const s=rgb('#050506');for(let j=1;j<16;j++)for(let i=-2;i<=2;i++)if(hsh(x+i,y-j)<.55-j*.03-Math.abs(i)*.1)set(x+i,y-j,mix(get(x+i,y-j),s,.55))}
    else{const R=40,pool=rgb(D.pool);for(let yy=Math.max(0,y-R);yy<Math.min(F,y+R);yy++)for(let xx=Math.max(0,x-R);xx<=x+R;xx++){const r=Math.hypot(xx-x,(yy-y+2)/.9);if(r>=R)continue;const k=Math.pow(1-r/R,1.6)*D.pk*4,c=get(xx,yy);set(xx,yy,dith(c,mix(c,pool,.2),Math.min(1,k),xx,yy))}}}}
  /* 【背景の明るさの上限】：合図が出る所（x 70〜215、y 12〜105）は、上限より明るい画素を暗く落とす */
  let zmax=0;{const cap=P.stgLmax;for(let y=12;y<F;y++)for(let x=70;x<216;x++){const i=y*W+x;let c=C[i],Ls=lstar(c);if(Ls>cap){let k=1;while(Ls>cap&&k>0){k-=.02;c=C[i].map(v=>v*k);Ls=lstar(c)}C[i]=c.map(Math.round);Ls=lstar(C[i])}zmax=Math.max(zmax,Ls)}}
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d'),im=g.createImageData(W,H);
  for(let i=0;i<W*H;i++){const c=C[i]||[0,0,0];im.data[i*4]=c[0];im.data[i*4+1]=c[1];im.data[i*4+2]=c[2];im.data[i*4+3]=255}
  g.putImageData(im,0,0);return{cv,C,zmax,fire:L.fire&&L.fire.map(hex)}}
 /* 動く部分：炎は形だけゆらぐ（明るさは変えない）。ならくの目は、ばらばらにまばたき、光らず、主人公を見ない */
 const EYES=[[16,30],[24,78],[234,40],[206,9],[70,12],[134,8]];
 function live(K,S,t){const D=LT[K];
  if(S.fire){const x=22,y=41,f=(t>>3)%3,fh=[5,6,4][f];for(let i=0;i<fh;i++){px(x,y-1-i,i>fh-3?S.fire[0]:S.fire[1]);px(x+1,y-1-i,S.fire[0])}px(x+(f-1),y-1-fh,S.fire[0])}
  if(D.eyes)EYES.forEach(([x,y],g)=>[[-7,2],[7,2],[0,-4]].forEach(([dx,dy],j)=>{const ex=x+dx,ey=y+dy,shut=(t+g*71+j*37)%260<10,row=(y0,a,b,col)=>{l.fillStyle=col;l.fillRect(ex+a,ey+y0,b-a+1,1)};
   if(shut){row(0,-4,4,'#2a2034');return}
   row(0,-4,4,'#2a2034');row(0,-3,3,'#4a3e56');row(-1,-3,3,'#2a2034');row(-1,-2,2,'#3e3448');row(1,-3,3,'#221a2c');row(-2,-2,2,'#2a2034');row(2,-2,2,'#16101e');
   const pd=ex<HXS?-2:2;px(ex+pd,ey,'#07040b');px(ex+pd,ey-1,'#07040b');px(ex+pd-1,ey,'#1a1224');px(ex+pd+1,ey-1,'#1a1224')}))}
 const cache={};
 function get(K){const key=[P['stgGlow'+K],P['stgGk'+K],P.stgLmax,P.stgFire01a,P.stgFire01b,P.stgFire2a,P.stgFire2b].join('|');if(!cache[K]||cache[K].key!==key){cache[K]=build(K);cache[K].key=key}return cache[K]}
 /* どの段か：本番は覚悟、チュートリアルは上の階、ほか（練習・道場・タイトル）は基準の迷宮の階 */
 const nowK=()=>typeof G==='object'&&G?(G.mode==='run'&&G.K!=null?Math.max(0,Math.min(4,G.K)):G.mode==='tut'?0:1):1;
 return{draw(K){if(K==null)K=nowK();const S=get(K);l.drawImage(S.cv,0,0);live(K,S,typeof G==='object'&&G?G.anim:0)},get,nowK,lstar,rgb}})();
/* 背景：門番・黒い門番・門のぬしは専用のステージ（js/25s-stage.js、T090）、ほかは迷宮の階 */
function drawBG(){const id=typeof STAGE2==='object'&&STAGE2.pick();if(id)STAGE2.draw(id);else STAGE.draw()}

/* 赤い光（重い一撃）を弾いたときの専用の動き：受けた重さで押し下げられ、足を滑らせて踏ん張り、剣をはね上げて返す
   0〜9F：押される（剣は下がり、盾は前）　10〜15F：はね上げ　16〜27F：元の位置へ　※止め（ヒットストップ）中は0Fのまま止まる */
const HV_T=28;
function hvU(){const p=G.hpose;return p&&p.k==='parryH'?HV_T-p.t:-1}
function hvX(){const u=hvU();if(u<0)return 0;if(u<10)return-Math.round(3+6*Math.min(1,u/8));if(u<20)return-9;return-Math.round(9*(1-(u-20)/8))}
/* 重い一撃を盾で受け止める立ち絵：身を低くして前のめり、足を前後に開き、両腕で大盾を構える。剣は振らず、後ろに下げたまま */
SPR.heroBrace=[
 "..........pp.....",
 ".........pppo....",
 "........ooooooo..",
 ".......osssssto..",
 ".......ossssstto.",
 ".......osstvvvvo.",
 "..c....ostssttto.",
 ".ccc...outttttuo.",
 "cccCo..oouuuuuo..",
 ".cCCooggoooooo...",
 "..cCotsssssstto..",
 "..cCotssgggsuto..",
 "...Cotsssgssuto..",
 "....ouuuuuuuuo...",
 "....otgggguuoo...",
 "...oottttuuuoo...",
 "..oubbo...oubbo..",
 ".oubbo.....oubbo.",
 "oubbo.......obbbo",
 "oooo........ooooo"];
SPR.shieldBig=[
 ".ooooooo.",
 "oqqqgqqqo",
 "oqqqgqqqo",
 "oqqqgqqqo",
 "ogggggggo",
 "oqqqgqqqo",
 "oqqqgqqqo",
 "oqqqgqqqo",
 ".oqqgqqo.",
 ".oqqgqqo.",
 "..oqgqo..",
 "...ogo...",
 "....o...."];
const SHIELD_W={o:OUT,q:'#ffffff',g:'#fff3b0'};
function heroBrace(x,y,u){const im=spr('heroBrace','n',HERO_PAL),ox=Math.round(x-8),oy=y-im.height;
 /* 剣：後ろへ下げたまま（振らない） */
 const hx=ox+5,hy=oy+12;outLine(hx,hy,hx-11,hy+7,'#e9f2ff');pxLine(hx-1,hy-2,hx+1,hy+2,'#e8c46a');
 l.drawImage(im,ox,oy);
 /* 大盾：受けた瞬間は白く光り、押されている間は細かく震える */
 const sh=u<10?((G.anim>>1)%2?1:0):0,sv=u<3?spr('shieldBig','w',SHIELD_W):spr('shieldBig','n',SHIELD_PAL);
 const sx=ox+12+sh,sy=oy+4;l.drawImage(sv,sx,sy);
 if(u<6){const k=u/6;pxArc(sx+9,sy+6,3+u*2,-1.2,1.2,`rgba(255,123,134,${1-k})`);pxArc(sx+9,sy+6,2+u,-1.0,1.0,`rgba(255,255,255,${1-k})`)}
 if(u>=10&&u<20&&(G.anim>>2)%2)px(sx+2,sy+1,'#ffffff')}
/* 主人公：本体はスプライト、剣と盾は姿勢ごとに付け替える */
function drawHero(){
 if(G.blow){const b=G.blow;if(b.x<-30)return;const img=(b.r>>2)%2?(CACHE.heroDown||(CACHE.heroDown=rot90(spr('hero','h',HERO_HIT)))):spr('hero','h',HERO_HIT);l.drawImage(img,Math.round(b.x-img.width/2),Math.round(FLOOR-24+b.y));return}
 if(G.uk){drawUKHero();return}
 const ps=G.hpose,k=ps?ps.k:'idle';let x=HX;const y=FLOOR,bob=(G.anim>>4)%2;
 x+=Math.round(lungeK(G.act)*lungeD());
 if(G.stop>0&&G.stopMax&&G.vib!=='m')x+=Math.round((G.vib==='h'?3:1)*G.stop/G.stopMax)*(G.anim%2?-1:1);/* まほうの止めでは、主人公は震えない（T083） */
 if((G.state==='dying'||G.state==='lose')&&HERO.on()){shadowPx(x,10);HERO.draw(x,y,'down',false);return}
 if(G.state==='dying'||G.state==='lose'){shadowPx(x,12);l.drawImage(CACHE.heroDown||(CACHE.heroDown=rot90(spr('hero','h',HERO_HIT))),x-12,y-15);return}
 if(k==='dodge'){/* ?new の残像は主人公の骨組みが描く（js/24h-hero.js の ghost） */if(!HERO.on()){l.globalAlpha=.35;knight(x,y,'idle',0,false);l.globalAlpha=1}x-=11}
 if(k==='hit')x-=3;if(k==='parry')x+=2;
 if(k==='parryH'&&HERO.on()){const u=hvU();x+=hvX();if(u>=0&&u<20){const fx=x+4;for(let i=0;i<4;i++){const L=Math.min(9,2+u)-i*2;if(L>0)pxLine(fx+i,y-1+(i%2),fx+i+L,y-1+(i%2),i%2?'#6a5a4a':'#8a7a66')}}shadowPx(x,10);HERO.draw(x,y,'parryH',false);return}
 if(k==='parryH'){const u=hvU();x+=hvX();if(u<20){const fx=x+4;for(let i=0;i<4;i++){const L=Math.min(9,2+u)-i*2;if(L>0)pxLine(fx+i,y-1+(i%2),fx+i+L,y-1+(i%2),i%2?'#6a5a4a':'#8a7a66')}shadowPx(x,10);heroBrace(x,y,u);return}}
 shadowPx(x,8);knight(x,y,k==='parryH'?'idle':k,bob,k==='hit');
}
function knight(x,y,k,bob,hit){
 /* ?new：資料集の骨組みで描く主人公（js/24h-hero.js） */
 if(HERO.on()){HERO.draw(x,y,k,hit);return}
 const ox=Math.round(x-7),oy=y-24+bob;
 l.drawImage(spr('hero',hit?'h':'n',hit?HERO_HIT:HERO_PAL),ox,oy);
 const hu=-1,g=k==='guard';l.drawImage(spr('shield','n',SHIELD_PAL),ox+(g?11:7),oy+(g?7:10));
 let ang=-1.15;
 if(k==='ready')ang=-.45;if(k==='parry')ang=.05;if(k==='early')ang=-1.5;
 if(hu>=0){const L2=(a,b,q)=>a+(b-a)*Math.max(0,Math.min(1,q));ang=hu<10?.5+((G.anim>>1)%2?.05:0):hu<16?L2(.5,-2.05,(hu-10)/6):L2(-2.05,-1.15,(hu-16)/12)}
 const A=G.act&&G.act.n===1?G.act:null,I=A?A.I:0,SWF=P.heroSwingF;
 const CA=A?contactPt().ac:0,L=(a0,a1,k)=>a0+(a1-a0)*Math.max(0,Math.min(1,k));
 if(A){const t=A.t;
  if(t>=8&&t<A.C)ang=-1.55+((G.anim>>2)%2?.06:0);
  else if(t>=A.C&&t<I-SWF)ang=chased(A)?-2.15:L(-1.55,-2.1,(t-A.C)/(I-SWF-A.C));
  else if(t>=I-SWF&&t<=I)ang=L(chased(A)?-2.15:-2.1,CA,(t-(I-SWF))/SWF);
  else if(A.chase==='ok'){if(t<=I+5)ang=L(CA,-1.3,(t-I)/5);else if(t<=I+8)ang=L(-1.3,CA+.15,(t-(I+5))/3);else ang=.95}
  else if(A.chase==='miss'&&t>=I+2)ang=1.25;
  else ang=L(CA,.6,(t-I)/(A.chase==='crit'?10:4))}
 if(G.act&&G.act.n===2)ang=-2.3;
 if(G.state==='ko'&&G.ko.parry&&G.t<=koZoomEnd())ang=.05;
 if(G.state==='win'||G.state==='clear'||(G.state==='ko'&&!G.act&&G.ko.shattered&&G.t>koZoomEnd()))ang=-1.57;
 if(A&&chased(A)&&A.t===I&&G.stop>0&&G.stopMax)ang+=(G.stopMax-G.stop)*P.bite;
 const hx=ox+13,hy=oy+14,ex=hx+Math.cos(ang)*15,ey=hy+Math.sin(ang)*15,nx=-Math.sin(ang),ny=Math.cos(ang);
 if(A){const t=A.t;
  if(t>=I-3&&t<I+4){const k=(t-(I-3))/7,a1=Math.min(ang,CA);pxArc(hx,hy,14,-2.1,a1,`rgba(223,242,255,${.9-k*.6})`);pxArc(hx,hy,16,-1.8,a1,`rgba(138,184,224,${.6-k*.5})`)}
  if(A.chase==='ok'&&t>=I+6&&t<I+13){const k=(t-(I+6))/7,cc='191,224,255';pxArc(hx,hy,15,-1.0,.95,`rgba(${cc},${1-k*.7})`);pxArc(hx,hy,17,-.8,.95,`rgba(${cc},${.8-k*.7})`);pxArc(hx,hy,13,-.9,.9,`rgba(${cc},${.6-k*.5})`)}}
 const ack=A&&chased(A)&&A.t<I;
 outLine(hx,hy,ex,ey,ack?HSWD[0]:'#e9f2ff');
 if(ack&&(G.anim>>1)%2)pxStar(ex,ey,A.chase==='crit'?4:3,A.chase==='crit'?HSWD[0]:HSWD[1]);
 if(G.act&&G.act.n===1&&!G.act.chase){const d=G.act.t-G.act.C;if(d>=0&&d<6)pxStar(ex,ey,2+Math.round(4*(1-d/6)),HSWD[0])}pxLine(hx+nx*2,hy+ny*2,hx-nx*2,hy-ny*2,'#e8c46a');
 if(k==='parry'){pxArc(hx,hy,19,-1.5,.7,'#bff4ff');pxArc(hx,hy,20,-1.3,.5,'#ffffff')}
 if(hu>=0&&hu<4){pxArc(hx,hy,19,-1.2,.9,'#ffffff');pxArc(hx,hy,21,-1,.8,'#ff7b86')}
 if(hu>=10&&hu<18){const q=(hu-10)/8,a1=Math.max(-2.05,.5-2.55*Math.min(1,(hu-10)/6));pxArc(hx,hy,16,a1,.5,`rgba(255,210,122,${1-q*.8})`);pxArc(hx,hy,18,a1,.4,`rgba(255,123,134,${.8-q*.7})`)}
}

/* 敵 */
/* 連撃の静と動：次の撃が近いときは、当たったポーズで3F止まり、素早く構えへ戻って止まり、最後の3Fで振る */
function afterL(s,d){const g=s.nxG;if(!g||g>=24){const rt=g?g-P.cueF:9;/* 次の予兆までに戻りきる（予兆の間は止まる） */return rt>=9||rt<1?1-d/9:Math.max(0,1-d/rt)}if(d<3)return 1;const R=Math.max(2,Math.min(6,g-8));return Math.max(0,1-(d-3)/R)}
/* やられ：【ヒットフラッシュ】だけ白く光る。止めるのは主人公だけで、敵は約4Fで押され（【やられの押され幅】）、【震えの大きさ】から横にだけ小さくなる */
function hitWhite(e){return(e.hurtAt!=null&&G.anim-e.hurtAt>=0&&G.anim-e.hurtAt<P.hitFlashF)||(!!G.uk&&e.hurt>5)}
function enemyVib(e){const sg=G.anim%2?1:-1;
 if(e.shkAt!=null){const a=G.anim-e.shkAt;if(a>=0&&a<P.hurtShakeF)return Math.round(P.hurtShake*(1-a/P.hurtShakeF))*sg}
 if(!(G.stop>0&&G.stopMax))return 0;
 /* パリィされ：横だけ、だんだん小さく（【パリィされの震え幅】小・大） */
 if(G.vib==='p')return Math.round((e.pryAmp||P.pryShakeS)*G.stop/G.stopMax)*sg;
 /* まほう：受けた側だけ、段の幅で（【まほうの止めの震え】。T083） */
 if(G.vib==='m')return Math.round((G.mvA||0)*G.stop/G.stopMax)*sg;
 return Math.round((G.vib==='e'?3:1)*G.stop/G.stopMax)*sg}
function hurtDx(e){if(e.shkAt==null||!e.shkPush||RIG.own(e))return 0;const a=G.anim-e.shkAt;if(a<0||a>40)return 0;return Math.round(P.hurtPush*(a<4?Math.sin(a/4*Math.PI/2):Math.exp(-(a-4)/6)))}
/* ブレイクの印：主人公の色（うすい青）の小さな星を3つ、頭の上で回す（光らせない。金は打ち合いの合図の色なので使わない） */
function brkStars(cx,cy){const HSL=['#dff2ff','#8ab8e0','#5a7ca8'];
 for(let i=0;i<3;i++){const a=G.anim*.09+i*Math.PI*2/3,sx=Math.round(cx+Math.cos(a)*11),sy=Math.round(cy+Math.sin(a)*2),back=Math.sin(a)<0;
  px(sx,sy,back?HSL[1]:HSL[0]);const cc=back?HSL[2]:HSL[1];px(sx+1,sy,cc);px(sx-1,sy,cc);px(sx,sy+1,cc);px(sx,sy-1,cc)}}
function enemyPose(){
 let gold=false,lean=0,lunge=0,twitch=0,cue=-1,red=false,hold=0,fake=false,pulse=false,proj=false,rise=0,mv=null;
 if(G.state==='blown'){const t=G.t;if(t<34){lean=Math.min(1,t/16);if(t>=22){cue=t-22;red=true}}else lunge=Math.max(0,1-(t-34)/24);return{lean,lunge,twitch,cue,red,hold}}
 if(G.state==='enemy'){
  const LF=G.en.lungeF||4;for(const s of G.strikes){if(s.proj||s.cx)continue;if(s.ft){const d=G.et-s.impact;if(d>=0&&d<s.ft){/* 骨組みが寄せを自前で持つ敵（slide。牙の盗賊・鉄の守り手）は、戻りの間もその寄せのまま（T153：盗賊の爪のあと、ゲームの寄せが重なって主人公の後ろまで行っていた） */const SL=RIG.slide(G.en,s,d);lunge=Math.max(lunge,SL!=null?SL:d<20?1:1-(d-20)/(s.ft-20));continue}}if(s.mv==='charge'||s.mv==='pool'||s.mv==='riai'||s.mv==='cage'||s.dmag)continue;const LS=s.nth>0&&!s.rally&&!s.lead?3:LF/* 技の一撃目（lead）は、前に撃が足されても単独のときと同じ深さ（T300） */,sc=s.mv==='hslam'?.5:s.mv==='slam'?.45:s.mv==='stab'?.2:s.mv==='feel'||s.mv==='dive'||s.mv==='tail'||s.mv==='breath'||s.mv==='step'||s.mv==='bite'||s.mv==='arm'||s.mv==='bk'||s.mv==='lpool'||s.mv==='fing'||s.mv==='reach'||s.mv==='vlash'||s.mv==='cape'||s.mv==='chain'?0:1;const d=G.et-s.impact,SLD=RIG.slide(G.en,s,d);if(SLD!=null)lunge=Math.max(lunge,SLD*sc);else if(d>-LS&&d<9)lunge=Math.max(lunge,(d<0?(LS+d)/LS:afterL(s,d))*sc)}
  const s=G.strikes.find(s=>!s.done);
  if(s&&(G.et>=s.start||s.iv)){
   /* 静と動：構えは予兆までに終え、予兆が出ている間は止まる */
   lean=s.iv||s.cue<=s.start?1:Math.min(1,(G.et-s.start)/Math.max(1,Math.min(10,s.cue-s.start)));
   if(G.et<s.cue){if(s.feint&&(s.cue-G.et)%38<5&&s.cue-G.et>12)twitch=1}
   else{cue=s.dark||s.lob||s.nolight?-1:G.et-s.cue;red=s.red;gold=!!s.rallyOpen;proj=s.proj;if(s.beats&&!s.lob){const k=G.et-s.cue;pulse=!s.silent&&s.beats.some(b=>k>=b&&k<b+4);hold=Math.min(1,k/20)}if(s.fake){const c=s.fk!=null?G.et-s.fk:cue;/* ふりの時刻（fk）までは構えたまま止まる */if(c>=0){lean=0;lunge=s.mv==='weye'?0:c<4?c/4*.3:Math.max(0,.3*(1-(c-4)/10))}/* 第二形態の水面の二重フェイントは、ふるのは映り姿だけ（本体は出ない） */fake=true}else if(s.beat&&!s.dark){const B=s.bf||P.golemBeatF,N=s.bn||4;hold=s.mv==='smash'?Math.min(1,(Math.min(N,Math.floor(cue/B))+Math.min(1,(cue%B)/4)*(cue<B*N?1:0))/N):Math.min(1,cue/(B*2));pulse=cue>=B&&cue%B<B/2&&cue<=B*N+B/2}
   if(s.mv==='hslam')rise=Math.min(1,cue/(s.cl-4));if(s.mv==='slam'){const B=s.bf||10,kk=cue-(s.bo||0),h=Math.min(3,Math.max(0,Math.floor(kk/B))),lv=[.12,.45,.75,1],pv=h?lv[h-1]:0;rise=pv+(lv[h]-pv)*Math.min(1,Math.max(0,kk-h*B)/4)}mv=s.mv}
  }
 }
 if(G.state==='enemy'){for(const s of G.strikes){if((s.mv==='slam'||s.mv==='hslam')&&!s.done&&G.et>=s.impact-3)rise=Math.max(0,(s.impact-G.et)/3)}}
 return{lean,lunge,twitch,cue,red,hold,fake,pulse,proj,rise,mv,gold};
}
function drawEnemy(){
 const e=G.en,p=enemyPose();
 if(G.ko&&G.ko.shattered)return;
 if((G.state==='win'||G.state==='clear')&&!(G.ko&&(G.ko.down0!=null||(G.ko.boss&&RIG.keep(e))))&&!(G.fled&&RIG.flee(e))/* 逃げる動きを持つ敵（金色のスライム）は点滅させず、跳ねて去るのを見せる */&&(G.t>30||(G.t>>1)%2))return;/* T318：骨組みの門のぬし（体が溶けて鍵が残る）も、クリアの文字の下で点滅させず、撃破の最後の姿のまま *//* 自前の撃破を持つ敵は点滅させず、撃破の最後の姿のまま（T126）。体を残す竜も、亡骸のまま（T043） */
 const white=G.ko&&((G.stop>0&&(!ownKo(e)||G.ko.stop0-G.stop<P.koOwnWhiteF))||(G.ko.boss&&!ownKo(e)&&((!G.ko.lord&&!RIG.keep(e))||G.t<16)&&(G.anim>>1)%2));/* 自前の撃破を持つ敵（ownKo）は、ヒットストップのはじめの【自前の撃破で体が白くなる長さ】だけ白くして、あとは点滅させない *//* 体を残すボス（竜。T043）は、門のぬしと同じく点滅をはじめだけにして、倒れる姿を見せる */
 const v=white||hitWhite(e)?'w':e.broken?'b':'n',pal=enemyPal(e,v),img=eSpr(e,v),w=img.width,h=img.height;
 const idle=(G.state!=='enemy'&&!RIG.still(e)?(G.anim>>4)%2:0)+(e.fly?e.fly+Math.round(Math.sin(G.anim*.12)*2):0);
 const vb=enemyVib(e)+hurtDx(e);
 const AN=G.ko?null:anticip(e);const x=RIG.dx(e)+(G.state==='enter'&&G.enter?G.enter.dx:0)+(AN?AN.dx:0)+(G.ko?G.ko.ex:e.kind==='boar'?boarX():Math.round(ENX(e)+p.lean*5-p.lunge*lungeDist(e)-p.twitch*6+(RIG.own(e)?0:Math.round(G.knock))))+vb,y=FLOOR-RIG.dy(e);
 const SC=RIG.nat(e)?1:(e.sc||1),PX=e.kind==='ghost'&&!G.ko?(ghostAlpha().x??x):x;if((e.kind!=='ghost'||(ghostAlpha().a||0)>.2)&&RIG.shw(e)>=0/* −1＝骨組みが自分で床を描く（スライム。T160） */)shadowPx(PX,e.shw||RIG.shw(e)||((w*SC)>>1));if(SC>1){l.save();l.translate(PX,y);l.scale(SC,SC);l.translate(-PX,-y)}
 if(G.ko&&G.ko.sliced&&!RIG.down(e)){
  const x0=x-(w>>1),y0=y-h,g=sliceGeo(w,h,x0,y0),o=sliceOff();
  l.save();l.beginPath();l.moveTo(g.ax,g.ay);l.lineTo(g.bx,g.by);l.lineTo(g.bx,y0-60);l.lineTo(g.ax,y0-60);l.closePath();l.clip();l.drawImage(img,x0+o.ux,y0+o.uy);l.restore();
  l.save();l.beginPath();l.moveTo(g.ax,g.ay);l.lineTo(g.bx,g.by);l.lineTo(g.bx,y+20);l.lineTo(g.ax,y+20);l.closePath();l.clip();l.drawImage(img,x0+o.lx,y0+o.ly);l.restore();
  if(G.ko.sliceT<10)outLine(g.ax+o.lx,Math.round(g.ay),g.bx+o.ux,Math.round(g.by)+o.uy,'#ffffff');
  if(SC>1)l.restore();return;
 }
 const AI=e.uhp&&e.kind!=='hydra'&&!RIG.on(e)?aliveIdx():null,bigF=AI&&e.ubig[AI[0]],xs=AI?x-(AI.length-1)*9:x;
 if(AI){for(let k=AI.length-1;k>=1;k--){const u=AI[k],bob=Math.round(Math.abs(Math.sin(G.anim*.15+k*1.7))*3);if(e.ubig[u])l.drawImage(img,xs-(w>>1)+k*14+2,y-h*2-bob,w*2,h*2);else l.drawImage(img,xs-(w>>1)+k*14,y-h-bob)}}
 const bs=e.kind==='boar'&&boarStrike(),bd=bs&&bs.res==='parry'&&!RIG.on(e)?G.et-bs.impact:-1;if(bd>=0&&bd<P.wallBoar0){l.save();const qr=Math.floor(bd/3);l.translate(x,y-(qr%2?w:h)/2-Math.round(Math.sin(bd/12*Math.PI)*16));l.rotate(Math.PI/2*qr);l.drawImage(img,-(w>>1),-(h>>1));l.restore()}
 const GA=e.kind==='ghost'?ghostAlpha():null;let gx=xs;if(GA){l.globalAlpha=GA.a;gx=GA.x??xs}
 if(!G.ko)G.ex=GA&&GA.x!=null?GA.x:xs;
 if(bd>=0&&bd<12){}else if(AN){const W2=(bigF?w*2:w)*AN.sx,H2=(bigF?h*2:h)*AN.sy;l.drawImage(img,Math.round(gx-W2/2),Math.round(y-H2-idle),Math.round(W2),Math.round(H2))}
 else if(bigF)l.drawImage(img,xs-w,y-h*2-idle,w*2,h*2);else if(e.kind==='slime'&&e.key!=='gslime'&&!RIG.on(e)){const L=nspr('slimeL',v,e.tint);l.drawImage(L,gx-(L.width>>1),y-L.height-idle)}else{const yy=y-h-idle-(p.hold&&!(e.kind==='golem'&&RIG.on(e))?((G.anim>>2)%2):0)-Math.round((p.rise||0)*9);if(e.rim&&!G.ko&&v!=='w'){const so=silh(img);for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1]])l.drawImage(so,gx-(w>>1)+dx,yy+dy)}l.drawImage(img,gx-(w>>1),yy)}
 if(GA&&GA.d==null&&!G.ko&&!RIG.on(e)){const t=an('ghostS',gx,y);outLine(t.x,t.y,t.x,y-4,'#6a5a3a');outLine(t.x,t.y,t.x-10,t.y-3,'#9aaac0');outLine(t.x-10,t.y-3,t.x-14,t.y,'#9aaac0')}
 if(GA&&GA.d!=null&&!RIG.on(e)){const gx=GA.x,sw=GA.d>-4,hx0=gx-8,hy0=y-18,hx1=sw?gx-18:gx+3,hy1=sw?y-8:y-32,bx=sw?gx-24:gx-9,by=sw?y-16:y-36;outLine(hx0,hy0,hx1,hy1,'#5a4a3a');outLine(hx1,hy1,bx,by,'#d9e2f2');if(!sw&&GA.wind<8)pxStar(bx,by,3+((GA.wind>>1)%2),'#c8f0ff')}
 if(GA)l.globalAlpha=1;
 if(e.kind==='hydra'){if(!RIG.on(e))drawHydra(x,y-Math.round((p.rise||0)*9),v,pal);drawHPool(v,e.tint)}
 if(e.kind==='doll'&&!RIG.on(e)){const ds=G.state==='enemy'&&G.strikes.find(s=>s.mv==='tick'&&!s.done&&G.et>=s.cue),lit=ds?dollLit(ds,G.et-ds.cue):0;for(let j=0;j<4;j++){const L=an('dollL',x,y,j),lx=L.x,ly=L.y,on=j<lit,fl=lit===4&&(G.anim>>1)%2;l.fillStyle=OUT;l.fillRect(lx-1,ly-1,4,4);l.fillStyle=on?(lit===4?(fl?'#ffffff':'#ff5a5a'):'#ffd75e'):'#3a2a20';l.fillRect(lx,ly,2,2)}}
 if(e.kind==='doll'&&!RIG.on(e)){const sp=[.08,.16,.28,.45,.7][Math.min(4,e.wind||0)]*(G.state==='enemy'?1.6:1),an=G.anim*sp,K=an_('dollK',x,y),kx=K.x,ky=K.y;for(let j=0;j<2;j++){const a=an+j*Math.PI/2,dx=Math.round(Math.cos(a)*3),dy=Math.round(Math.sin(a)*3);outLine(kx-dx,ky-dy,kx+dx,ky+dy,'#e8c46a')}px(kx,ky,'#7a5a2a')}
 if(e.shield&&e.guardUp&&!RIG.on(e)){const S2=an('armorSh',x,y);l.drawImage(nspr('armorShield',v,e.tint),S2.x,S2.y)}
 if(G.ko&&G.ko.parry&&G.stop>0){const k=Math.min(1,(G.ko.stop0-G.stop)/6),g=sliceGeo(w,h,x-(w>>1),y-h);outLine(g.ax,Math.round(g.ay),Math.round(g.ax+(g.bx-g.ax)*k),Math.round(g.ay+(g.by-g.ay)*k),'#e9fbff')}
 let tip;
 if(e.kind==='golem'&&!RIG.on(e)){
  const sw=G.state==='enemy'?p.lunge:0,tr=p.hold&&!sw?((G.anim>>1)%2?1:-1):0,SH=an('golemS',x,y),ry=y-20-p.lean*6-p.hold*16,fx=Math.round(x-20-p.lean*3-sw*6+tr),fy=Math.round(ry+(y-8-ry)*sw),sx=SH.x,sy=SH.y;
  {const gs=G.state==='enemy'&&G.strikes.find(s=>s.mv==='smash'&&!s.done&&G.et>=s.cue),B=gs?(gs.bf||P.golemBeatF):12,lit=gs?Math.min(3,Math.floor((G.et-gs.cue)/B)):0,fl=lit===3&&(G.anim>>1)%2;for(let j=0;j<3;j++){const R=an('golemR',x,y,j),on=j<lit;l.fillStyle=OUT;l.fillRect(R.x-2,R.y-2,5,5);l.fillStyle=on?(lit===3?(fl?'#ffffff':'#ff5a5a'):'#ffd75e'):'#3a2a20';l.fillRect(R.x-1,R.y-1,3,3)}}
  for(let t=0;t<=1;t+=.1){const ax=sx+(fx-sx)*t,ay=sy+(fy-sy)*t;l.fillStyle=OUT;l.fillRect(Math.round(ax)-3,Math.round(ay)-3,7,7)}
  for(let t=0;t<=1;t+=.1){const ax=sx+(fx-sx)*t,ay=sy+(fy-sy)*t;l.fillStyle=nCol('#64626e',v,e.tint);l.fillRect(Math.round(ax)-2,Math.round(ay)-2,5,5)}
  {const F=nspr('fist',v,e.tint);l.drawImage(F,fx-(F.width>>1),fy-(F.height>>1));tip={x:fx-5,y:fy-6}}
 }else if(e.kind==='beast'&&!RIG.on(e)){tip=p.proj?{x:an('beast',x,y,0).x,y:an('beast',x,y,0).y-8-idle}:{x:an('beastT',x,y).x,y:an('beastT',x,y).y-idle};const fly=G.state==='enemy'?G.strikes.filter(s=>s.proj&&!s.done&&G.et>=s.impact-12).length:0;for(let i=0;i<Math.max(0,(e.daggers||0)-fly);i++){const D=an('beast',x,y,i),bx=D.x,by=D.y-idle;outLine(bx+1,by,bx+3,by-7,OUT);outLine(bx,by,bx+2,by-7,'#d9e2f2');px(bx,by+1,'#7a4a2a')}}
 else if(e.kind==='shade'){tip=RIG.tip(e,x,y-idle);RIG.tail(e,x,y)}
 else if(e.kind==='armor'&&!RIG.on(e)){tip=an('armorT',x,y)}
 else if(e.kind==='bat'&&!RIG.on(e)){const T=an('batT',x,y);tip={x:T.x,y:T.y-idle}}
 else if(e.kind==='shroom'&&!RIG.on(e)){const T=an('shroomT',x,y);tip={x:T.x,y:T.y-idle}}
 else if(e.kind==='slime'&&!RIG.on(e)){tip=bigF?{x:xs-14,y:y-14-idle}:{x:xs-7,y:y-8-idle}}
 else if(e.kind==='bomb'&&!RIG.on(e)){tip={x:x-6,y:y-10};if(e.fuse!=null&&e.fuse>0){const BF=an('bombF',x,y),bx=BF.x,by=BF.y,n=e.fuse*5;let ex=bx,ey=by;for(let i=0;i<n;i++){ex=bx+Math.round(i*.6);ey=by-1-i+(i%4===3?1:0);px(ex,ey,'#c8a060');px(ex+1,ey,'#5a4030')}if((G.anim>>2)%2)pxStar(ex,ey-1,e.fuse<=1?3:2,e.fuse<=1?'#ff4a5a':'#ffd27a')}}
 else if(e.kind==='samurai'){tip=RIG.tip(e,x,y-idle);RIG.trail(e,x,y-idle)}
 else if(e.kind==='dragon'&&!RIG.on(e)){const ts=tailStrike();if(ts){const tp=tailPose(ts,x,y);drawTail(tp,pal)}dragonBeatLamps(x,y);tip=p.mv==='tail'&&ts?(()=>{const tp=tailPose(ts,x,y);return{x:Math.round(tp.E[0]),y:Math.round(tp.E[1])}})():p.mv==='tail'?{x:x+37,y:y-38}:p.mv==='slam'?{x:x-14,y:y-40-Math.round((p.rise||0)*9)}:p.mv==='breath'?{x:x-34,y:y-57}:p.mv==='feel'?{x:x-40,y:y-9}:p.mv==='dive'?{x:HX+16,y:FLOOR-3}:{x:x-36,y:y-17}}
 else if(e.kind==='imp'&&!RIG.on(e)){const Hd=an('imp',x,y);tip={x:Hd.x,y:Hd.y};const bg=G.state==='enemy'&&G.strikes.find(s=>s.mv==='big'&&!s.done&&G.et>=s.start);
  if(bg){/* 大きな岩：頭の上へ10Fで持ち上げ、投げるまで持つ */const u=Math.min(1,(G.et-bg.start)/10);tip={x:Hd.x,y:Math.round(Hd.y-u*14)};if(G.et<bg.impact-BIG_FLY)sealRockPx(tip.x,tip.y,7)}
  else{const thr=G.state==='enemy'&&G.strikes.some(s=>s.lob&&!s.done&&G.et>=s.cue&&G.et<s.cue+4);const ls=G.state==='enemy'&&G.strikes.find(s=>s.lob&&!s.done&&G.et>=s.start&&G.et<s.cue);if(!thr){const k=ls?Math.min(1,(G.et-ls.start)/Math.max(1,ls.cue-ls.start)):0,rx=Hd.x,ry=Math.round(Hd.y-10*k);disc(rx,ry,3,OUT);disc(rx,ry,2.2,'#8a7d74');px(rx-1,ry-1,'#c8bcb0')}}}
 else if(e.kind==='knight'&&e.key==='gateK'&&!RIG.on(e)){tip=drawGateK(e,x,y-idle,v)}
 else if(e.kind==='knight'&&!RIG.on(e)){const ns=G.state==='enemy'&&G.strikes.find(s=>!s.done),k=ns&&G.et>=ns.start?(G.et<ns.cue?Math.max(0,1-(ns.cue-G.et)/10):1):0,LN=[6, 9, 7, 3],ct=nCol('#4a2260',v,e.tint),cT=nCol('#9a62b4',v,e.tint);
  if(!G.ko)for(let j=0;j<4;j++){const R=an('knT',x,y,j),L=LN[j];for(let i=0;i<L;i++){const f=i/L,sw=Math.sin(G.anim*.06+j*1.9+i*.45)*f*1.6,cu=-k*f*f*(5+j),yy=R.y+Math.round(i*(1-.3*k));px(Math.round(R.x+sw+cu),yy,i===L-1?cT:ct)}}
  tip=an('knH',x,y,ns?G.strikes.filter(s=>s.done).length%2:0)}
 else if(RIG.on(e)){tip=RIG.fx(e,x,y-idle,v);RIG.trail(e,x,y-idle);if(e.kind==='imp')G.impHand=RIG.hand(e,x,y-idle)}
 else if(e.kind==='lord'){tip=drawLordFx(e,x,y-idle,v)}
 else if(e.kind==='boar'){tip=an('boarT',x,y)}
 else if(e.kind==='doll'){tip=an('dollT',x,y)}
 else if(e.kind==='ghost'&&!RIG.on(e)){tip={x:x-9,y:y-14}}
 else if(e.kind==='echo'){tip={x:x-2,y:y-6-idle}}
 else if(e.kind==='hydra'){const hs=G.state==='enemy'&&G.strikes.find(s=>!s.done),ps=poolStrike();if(ps){tip={x:Math.round(poolX(ps,G.et)),y:FLOOR-4}}else if(hs&&hs.heads){const hp=hydraHeadPos(hs.heads[hs.heads.length>1?1:0],x,y);tip={x:Math.round(hp[0])-6,y:Math.round(hp[1])+2}}else tip={x:x-14,y:y-26-Math.round((p.rise||0)*9)}}
 else{tip={x:x-19,y:y-18-idle}}
 if(e.kind==='dragon')drawFire(x,y,RIG.on(e)?RIG.mouth(e,x,y-idle):null);
 if(e.broken&&RIG.on(e))RIG.brkStars(e,x,y-idle);
 else if(e.broken)brkStars(x,y-h-5);
 if(tip){const pb=portBand(),SR=PORTV?pb.r-12:LW-10,SL=PORTV?pb.l+12:10;tip={x:Math.max(SL,Math.min(SR,tip.x)),y:Math.max(14,tip.y)}}
 /* 大きな岩の投げはじめの位置（画面の座標）を、持っている間に覚える */if(e.kind==='imp'&&tip&&G.state==='enemy')for(const s of G.strikes)if(s.mv==='big'&&!s.done&&G.et<s.impact-BIG_FLY)s.bigFrom={x:Math.round(PX+(tip.x-PX)*SC),y:Math.round(y+(tip.y-y)*SC)};
 /* 合図は光った場所に残す（剣先についていかない）。二撃目以降は覚悟しだいで出さない（cueHid）。からくりの組（silent）は光らず、キリッの音とランプで読ませる */
 if(G.state==='enemy'&&tip&&!G.noLit/* 光なしのけいこ（T377） */)for(const s of G.strikes){if(s.dark||s.lob||s.nolight||s.silent||cueHid(s))continue;const d=G.et-s.cue,LK=lateCue(s)?P.cueLateK:0;/* 案B：当たりのいつもの間の前の白い星（そのときの拳や首の先に出す） */if(LK===2&&!s.cx&&!s.done){const d2=G.et-(s.impact-P.cueF);if(d2>=0&&d2<P.cueShowF){if(!s.cueP2)s.cueP2=cueTip(e,s,x,y,p,tip);drawCue(s.cueP2.x,s.cueP2.y,d2,s.red?'r':'w')}}/* 案C：拍の点は当たりまで */if(LK===3&&!s.cx&&!s.done&&d>=0&&G.et<s.impact){if(!s.cueP)s.cueP=cueTip(e,s,x,y,p,tip);drawBeatDots(s.cueP.x,s.cueP.y,s)}if(d<0||d>=P.cueShowF)continue;if(!s.cueP){if(s.cx||(s.done&&!s.fake))continue;s.cueP=cueTip(e,s,x,y,p,tip)}if(LK===1||LK===2)drawCountCue(s.cueP.x,s.cueP.y,d,s.red);else drawCue(s.cueP.x,s.cueP.y,d,s.fake?'p':s.red?'r':s.rally?'g':'w');/* 間の空いた続き（T242）：前の撃のパリィの光とまぎれないよう、広がる輪を重ねて「もう一撃来る」と見せる */if(P.ykPauseCueRing&&d<14&&ykPause(s))cueRing(s.cueP.x,s.cueP.y,d,s.red)}/* 打ち合いの合は、誘いも中の合も金（金＝打ち合い。資料集の l_r_* の cues。T032） */
 if(G.state==='blown'&&tip&&!G.noLit&&p.cue>=0&&p.cue<P.cueShowF){if(!G.blowP)G.blowP={x:tip.x,y:tip.y};drawCue(G.blowP.x,G.blowP.y,p.cue,'r')}else if(G.state!=='blown')G.blowP=null;
 /* 骨組みの岩の巨人（T136）は、ゴンを足もとの揺れで見せる（拳に星を出さない。golem.js の gl_pound） */
 if(p.pulse&&!G.noLit&&!(p.cue>=0&&p.cue<12)&&!(e.kind==='golem'&&RIG.on(e))){pxStar(tip.x,tip.y,4,p.red?'#ff4a5a':'#ffffff')}
 if(SC>1)l.restore();
}
/* 合図の位置：ふつうは今の剣先。三つ首は、その撃の首から */
function cueTip(e,s,x,y,p,tip){if(s.dmag)return RIG.dmCue(s);if(e.kind==='hydra'&&s.heads&&!s.lob&&s.mv!=='pool'){const hp=hydraHeadPos(s.heads[s.heads.length>1?1:0],x,y),pb=portBand(),SR=PORTV?pb.r-12:LW-10,SL=PORTV?pb.l+12:10;return{x:Math.max(SL,Math.min(SR,Math.round(hp[0])-6)),y:Math.max(14,Math.round(hp[1])+2)}}return{x:tip.x,y:tip.y}}
function pxEllipse(cx,cy,rx,ry,col){const st=1/Math.max(6,rx);for(let a=0;a<Math.PI*2;a+=st)px(cx+Math.cos(a)*rx,cy+Math.sin(a)*ry,col)}
function bolt(x0,y0,x1,y1,seed,col){let r=seed;const rnd=()=>{r=(r*16807)%2147483647;return r/2147483647};let ax=x0,ay=y0;for(let i=1;i<=8;i++){const k=i/8,nx=x0+(x1-x0)*k+(i<8?(rnd()-.5)*16:0),ny=y0+(y1-y0)*k;outLine(ax,ay,nx,ny,col);ax=nx;ay=ny}}
function drawSpell(a){
 const lv=oldLv(a.lv),T=magT(a.lv),t=a.t,col=['','#ff9a3a','#ffe14a','#7fe3ff'][lv];/* 前の絵は前の段の番号で描く（T083） */
 if(t<T+4){const k=Math.min(1,t/6),rot=G.anim*.1;pxEllipse(HX,FLOOR+1,Math.round((10+lv*3)*k),2+lv,col);for(let i=0;i<4+lv*2;i++){const an=rot+i*Math.PI*2/(4+lv*2);px(HX+Math.cos(an)*(10+lv*3)*k,FLOOR+1+Math.sin(an)*(2+lv),'#ffffff')}}
 if(lv===1&&t<T){const k=t/T,ox=HX+12+(EX-HX-24)*k,oy=FLOOR-26-Math.sin(k*Math.PI)*12;pxDisc(ox,oy,4,'#a8320c');pxDisc(ox,oy,3,'#ff9a3a');pxDisc(ox,oy,1,'#fff3b0')}
 if(lv===2){if(t<T&&(G.anim>>1)%2)pxStar(HX+6,FLOOR-38,3,'#ffe14a');
  if(t>=T&&t<T+12){for(let i=0;i<3;i++){if(t-T>=i*3){const sd=a.seed+i*97+((G.anim>>1)%3)*13;bolt(EX-6+(i-1)*10,-2,EX-6+(i-1)*3,FLOOR-8,sd,i===1?'#ffffff':'#ffe14a')}}}}
 if(lv===3){const k=Math.min(1,t/(T*.7));
  if(t<T+10){pxEllipse(EX-4,FLOOR+1,Math.round(26*k),Math.round(6*k),'#7fe3ff');pxEllipse(EX-4,FLOOR+1,Math.round(18*k),Math.round(4*k),'#e8c46a');
   for(let i=0;i<8;i++){const an=-G.anim*.06+i*Math.PI/4;px(EX-4+Math.cos(an)*22*k,FLOOR+1+Math.sin(an)*5*k,'#ffffff')}}
  if(t>=T-3&&t<T+20){const w=t<T?2:Math.min(28,6+(t-T)*4),fade=t>T+12?1-(t-T-12)/8:1,cx=EX-4;
   l.fillStyle=`rgba(127,227,255,${.55*fade})`;l.fillRect(Math.round(cx-w/2-3),0,w+6,FLOOR+2);
   l.fillStyle=`rgba(255,255,255,${.9*fade})`;l.fillRect(Math.round(cx-w/2),0,w,FLOOR+2)}}
}

function disc(cx,cy,r,col){cx=Math.round(cx);cy=Math.round(cy);l.fillStyle=col;const R=Math.max(0,r);for(let dy=-Math.floor(R);dy<=Math.floor(R);dy++){const dx=Math.floor(Math.sqrt(R*R-dy*dy));l.fillRect(cx-dx,cy+dy,dx*2+1,1)}}
function lerp2(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
/* 尾：構え（3拍のカラカラ）→ 背中越しに振り下ろす（一定速度）→ 戻す */
function dragonBeatStrike(){return G.state==='enemy'&&G.en&&G.en.kind==='dragon'?G.strikes.find(s=>s.beat&&!s.done&&!s.cx&&G.et>=s.cue):null}
function dragonBeatLamps(x,y){const s=dragonBeatStrike();if(!s)return;const B=s.bf||9,lit=Math.min(3,Math.max(0,Math.floor((G.et-s.cue-(s.bo||0))/B))),fl=lit===3&&(G.anim>>1)%2;
 for(let j=0;j<3;j++){const lx=x-4+j*9,ly=y-74,on=j<lit;l.fillStyle=OUT;l.fillRect(lx-2,ly-2,6,6);l.fillStyle=on?(lit===3?(fl?'#ffffff':(s.red?'#ff3a3a':'#ff5a5a')):(s.red?'#ff8a5a':'#ffd75e')):'#3a2a20';l.fillRect(lx-1,ly-1,4,4)}}
function drawSlamShadow(){const s=G.state==='enemy'&&G.en&&G.en.kind==='dragon'&&G.strikes.find(x=>x.mv==='slam'&&!x.done&&G.et>=x.cue);if(!s)return;const B=s.bf||10,kk=G.et-s.cue-(s.bo||0),h=Math.min(3,Math.max(0,Math.floor(kk/B))),w=10+h*8,cx=HX+6,cy=FLOOR+1;l.globalAlpha=.35+h*.17;l.fillStyle='#000000';for(let dx=-w;dx<=w;dx++){const hh=Math.round(2.2*Math.sqrt(Math.max(0,1-(dx*dx)/(w*w))));l.fillRect(cx+dx,cy-hh,1,hh*2+1)}l.globalAlpha=1}
function tailPose(s,x,y){const B=[x+20,y-29],rest={C:[x+32,y-36],E:[x+38,y-46]},up={C:[x+44,y-80],E:[x+8,y-74]},hit={C:[x-26,y-96],E:[HX+16,y-3]};
 const k=G.et-s.cue,d=G.et-s.impact,SW=9;let C,E;
 if(d>0){const r=Math.min(1,d/14),q=r*r;C=lerp2(hit.C,rest.C,q);E=lerp2(hit.E,rest.E,q)}
 else if(d>=-SW){const t=(d+SW)/SW;C=lerp2(up.C,hit.C,t);E=lerp2(up.E,hit.E,t)}
 else{const Bt0=s.bf||9,h=Math.min(2,Math.max(0,Math.floor(k/Bt0))),u=Math.min(1,(h+Math.min(1,Math.max(0,k-h*Bt0)/4))/3),q=1-(1-u)*(1-u);C=lerp2(rest.C,up.C,q);E=lerp2(rest.E,up.E,q);const Bt=s.bf||9;if(k>=Bt&&k%Bt<3){E=[E[0]+((k%2)?2:-2),E[1]-2]}}
 return{B,C,E,sw:d>=-SW&&d<=0?(d+SW)/SW:-1}}
function bez(p,t){const u=1-t;return[u*u*p.B[0]+2*u*t*p.C[0]+t*t*p.E[0],u*u*p.B[1]+2*u*t*p.C[1]+t*t*p.E[1]]}
function drawTail(p,pal){const N=90,pts=[];for(let i=0;i<=N;i++)pts.push(bez(p,i/N));const rad=i=>1.3+2.7*Math.pow(1-i/N,.7);
 for(let i=0;i<=N;i++)disc(pts[i][0],pts[i][1],rad(i)+1,OUT);
 for(let i=0;i<=N;i++)disc(pts[i][0],pts[i][1],rad(i),pal[2]);
 for(let i=0;i<=N;i++)if(rad(i)>=1.5)disc(pts[i][0],pts[i][1]-rad(i)*.5,rad(i)*.45,pal[3]);
 const a=pts[N-3],b=pts[N],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;outLine(Math.round(b[0]),Math.round(b[1]),Math.round(b[0]+dx/L*5),Math.round(b[1]+dy/L*5),pal.w);
 if(p.sw>0){for(let j=1;j<=4;j++){const q=p.sw-j*.12;if(q<0)break;const P2=tailPoseAt(p.B[0]-20,p.B[1]+29,q);px(P2[0],P2[1],j<2?'#ffffff':'#fff3b0');px(P2[0]+1,P2[1],'#e0707c')}}}
/* 三つ首の触手：深淵だまりから伸び上がり、拍ごとにうねって、竜の尾と同じく振り下ろす */
function htentStrike(){if(G.state!=='enemy'||!G.en||G.en.kind!=='hydra')return null;return G.strikes.find(s=>!s.cx&&s.mv==='htent'&&G.et>=s.cue-2&&G.et<=s.impact+16)||null}
function htentPose(s,x,y){const B=[x-22,y-1],k=G.et-s.cue,d=G.et-s.impact,SW=9,w=G.anim*.25,Bt=s.bf||12;
 const low={C1:[x-26,y-4],C2:[x-34,y-6],E:[x-38,y-4]},up={C1:[x-14,y-34],C2:[x-60,y-46],E:[x-34,y-80]},hit={C1:[x-30,y-58],C2:[HX+46,y-58],E:[HX+16,y-3]};
 let ctl,sw=-1;
 if(d>0){const r=Math.min(1,d/16),q=r*r;ctl={C1:lerp2(hit.C1,low.C1,q),C2:lerp2(hit.C2,low.C2,q),E:lerp2(hit.E,low.E,q)}}
 else if(d>=-SW){const t=(d+SW)/SW,q=t*t;sw=t;ctl={C1:lerp2(up.C1,hit.C1,q),C2:lerp2(up.C2,hit.C2,q),E:lerp2(up.E,hit.E,q)}}
 else{const u=Math.min(1,Math.max(0,k+2)/12),q=1-(1-u)*(1-u),jb=k>=Bt&&k%Bt<4?(4-k%Bt)*1.6:0;
  ctl={C1:lerp2(low.C1,up.C1,q),C2:lerp2(low.C2,up.C2,q),E:lerp2(low.E,up.E,q)};
  ctl.C1=[ctl.C1[0]+Math.sin(w)*3*q,ctl.C1[1]];ctl.C2=[ctl.C2[0]+Math.sin(w+1.7)*5*q-jb,ctl.C2[1]-jb];ctl.E=[ctl.E[0]+Math.sin(w+3)*4*q+jb*1.5,ctl.E[1]+Math.cos(w+2)*2*q-jb]}
 return{B,C1:ctl.C1,C2:ctl.C2,E:ctl.E,sw}}
function bez3(p,t){const u=1-t;return[u*u*u*p.B[0]+3*u*u*t*p.C1[0]+3*u*t*t*p.C2[0]+t*t*t*p.E[0],u*u*u*p.B[1]+3*u*u*t*p.C1[1]+3*u*t*t*p.C2[1]+t*t*t*p.E[1]]}
function drawHTent(x,y,v,tint,back){const s=htentStrike();if(!s)return;const p=htentPose(s,x,y);const N=80,pts=[];for(let i=0;i<=N;i++)pts.push(bez3(p,i/N));
 const rad=i=>1.2+4.3*Math.pow(1-i/N,.8),c1=nCol('#2a1838',v,tint),c2=nCol('#4e2a64',v,tint),c3=nCol('#8a5aa0',v,tint);
 if(back){for(let i=0;i<=N;i++)disc(pts[i][0],pts[i][1],rad(i)+1,OUT);for(let i=0;i<=N;i++)disc(pts[i][0],pts[i][1],rad(i),c1);for(let i=0;i<=N;i++)if(rad(i)>=1.6)disc(pts[i][0]-rad(i)*.3,pts[i][1]-rad(i)*.4,rad(i)*.5,c2);
  for(let i=6;i<N-6;i+=7){const a=pts[i-1],b=pts[i+1],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,r=rad(i)*.7;px(pts[i][0]+dy/L*r,pts[i][1]-dx/L*r,c3)}
  const a=pts[N-4],b=pts[N],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;outLine(Math.round(b[0]),Math.round(b[1]),Math.round(b[0]+dx/L*3-dy/L*2),Math.round(b[1]+dy/L*3+dx/L*2),c3);return}
 for(let k=-3;k<=3;k++)if((G.anim>>2)%2||k%2)px(p.B[0]+k*2,p.B[1]+(Math.abs(k)>2?0:-1),c3);
 if(p.sw>0){for(let j=1;j<=4;j++){const q=p.sw-j*.12;if(q<0)break;const P2=lerp2([x-34,y-80],[HX+16,y-3],q*q);px(P2[0],P2[1],j<2?'#ffffff':'#e0c8ff');px(P2[0]+1,P2[1],c3)}}}
/* 三つ首の深淵だまり：幽霊の足音と同じ拍で3歩ぶん近づき、次の拍で触手の先がのぞき、その次の拍で足元から飛び出す */
function poolStrike(){if(G.state!=='enemy'||!G.en||G.en.kind!=='hydra')return null;return G.strikes.find(s=>!s.cx&&s.mv==='pool'&&G.et>=s.start&&G.et<=s.impact+22)||null}
function poolX(s,et){const B=s.bf||18,N=s.bn||3,k=et-s.cue,P0=EX-26,P1=HX+12,pos=j=>P0+(P1-P0)*j/N,j=Math.min(N,Math.floor(k/B));if(j<1)return pos(0);const f=Math.min(1,(k-j*B)/5),q=1-(1-f)*(1-f);return pos(j-1)+(pos(j)-pos(j-1))*q}
function drawHPool(v,tint){const s=poolStrike();if(!s)return;const B=s.bf||18,N=s.bn||3,k=G.et-s.cue,d=G.et-s.impact,x=Math.round(poolX(s,G.et)),y=FLOOR,c0=nCol('#140a1c',v,tint),c1=nCol('#2a1838',v,tint),c2=nCol('#4e2a64',v,tint),c3=nCol('#9a62b4',v,tint);
 const grow=Math.min(1,(G.et-s.start)/10),fade=d>14?Math.max(0,1-(d-14)/8):1,rw=Math.round((7+7*grow)*fade);if(rw<1)return;
 for(let dx=-rw;dx<=rw;dx++){const a=Math.abs(dx),hh=a<rw-2?3:a<rw?2:1;l.fillStyle=OUT;l.fillRect(x+dx,y-hh,1,hh+1);l.fillStyle=a<rw-3?c0:c1;l.fillRect(x+dx,y-hh+1,1,hh);px(x+dx,y-hh,((dx+(G.anim>>2))%3)?c2:c3)}
 for(let b=0;b<3;b++){const ph=(G.anim+b*11)%22,bx=x+((b*7+3)%(rw*2+1))-rw;if(ph<12)px(bx,y-4-(ph>>1),ph<8?c3:c2)}
 let h=0;const em=B*(N+1);
 if(d<0&&k>=em){const u=Math.min(1,(k-em)/6);h=4+u*12+Math.sin(G.anim*.4)*2}
 else if(d>=0){h=d<3?16+d*16:d<14?64:Math.max(0,64-(d-14)*8)}
 if(h<1)return;const w=G.anim*.3,ctl={B:[x,y-1],C1:[x+Math.sin(w)*2,y-h*.35],C2:[x-Math.sin(w+1.3)*3,y-h*.7],E:[x-2-(d>=0?Math.min(14,h*.25):0)+Math.sin(w+2)*2,y-h]};
 const NN=40,pts=[];for(let i=0;i<=NN;i++)pts.push(bez3(ctl,i/NN));const R=Math.min(1,h/24),rad=i=>(1.2+5.6*R)*Math.pow(1-i/NN,.75)+.9;
 for(let i=0;i<=NN;i++)disc(pts[i][0],pts[i][1],rad(i)+1,OUT);for(let i=0;i<=NN;i++)disc(pts[i][0],pts[i][1],rad(i),c1);for(let i=0;i<=NN;i++)if(rad(i)>=1.6)disc(pts[i][0]-rad(i)*.4,pts[i][1],rad(i)*.45,c2);
 for(let i=5;i<NN-4;i+=6)px(pts[i][0]+rad(i)*.6,pts[i][1],c3);px(pts[NN][0],pts[NN][1]-1,c3);
 for(let dx=-rw;dx<=rw;dx++){l.fillStyle=Math.abs(dx)<rw-2?c0:c1;l.fillRect(x+dx,y-1,1,2)}}
function tailPoseAt(x,y,t){const up=[x+8,y-74],hit=[HX+16,y-3];return lerp2(up,hit,t)}
/* 炎：3拍で口に火をためる → 火の玉が一定速度で飛んでくる */
function drawFire(x,y,m){/* m＝口の場所（?new の竜は骨組みの口。なければ前の絵の口） */const M=m?[m.x,m.y]:[x-36,y-57];if(G.state==='roar'&&G.t>=10&&G.t<56){for(let j=0;j<3;j++){const r=((G.t-10)*2.2+j*14)%42;/* 吠える輪：床より下には描かない（?new の竜は口が低い） */if(r>3)for(let q=Math.PI*.55;q<=Math.PI*1.45;q+=1/Math.max(4,r)){const py=M[1]+Math.sin(q)*r;if(py<FLOOR)px(M[0]+Math.cos(q)*r,py,j%2?'#ff7b86':'#ffd27a')}}}if(G.state!=='enemy')return;const s=G.strikes.find(s=>s.mv==='breath'&&!s.done);if(!s)return;const k=G.et-s.cue,d=G.et-s.impact,B=s.bf||9,T=[HX+14,y-14];if(k<0)return;
 if(d<-9){const n=Math.min(3,Math.floor(k/B)),fl=(G.anim>>1)%2,r=1+n*1.2+fl*.5;disc(M[0],M[1],r+1.5,'#7a1a10');disc(M[0],M[1],r+.6,'#ff7a3c');disc(M[0],M[1],r*.55,'#ffd27a');px(M[0],M[1],'#ffffff');if(k%B<2&&k>=B)pxArc(M[0],M[1],r+3+(k%B)*2,0,Math.PI*2,'#ff7a3c')}
 else{const t=(d+9)/9,P2=lerp2(M,T,t);for(let j=5;j>=1;j--){const q=Math.max(0,t-j*.07),Q=lerp2(M,T,q);disc(Q[0]+(Math.random()-.5)*2,Q[1]+(Math.random()-.5)*2,4.2-j*.6,j>3?'#7a1a10':'#ff7a3c')}disc(P2[0],P2[1],5.5,'#7a1a10');disc(P2[0],P2[1],4.5,'#ff7a3c');disc(P2[0],P2[1],3,'#ffd27a');disc(P2[0],P2[1],1.5,'#ffffff')}}

function boarStrike(){return G.state==='enemy'&&G.en&&G.en.kind==='boar'?G.strikes.find(s=>!s.cx&&s.mv==='charge'&&G.et>=s.start&&G.et<=s.impact+(s.res==='parry'?boarWallLen():s.ft)):null}
function boarRun(){const s=boarStrike();return!!s&&G.et>=s.cue&&G.et<s.impact}
function boarX(){const s=boarStrike();if(!s)return EX;const SX=EX+s.back;
 /* 後ずさって止まる（静）。溜め突進は、地をかくあいだだけ小さく揺れる */
 if(G.et<s.cue){const bk=boarBk(s.back),q=G.et-s.start,k=bk>0?Math.min(1,q/bk):1,pw=s.red&&q>=bk&&q<bk+P.pawBoarM;return Math.round(EX+(SX-EX)*(1-(1-k)*(1-k))+(pw&&(G.et>>2)%2?1:0))}
 if(G.et<s.impact)return Math.round(SX+(boarC(G.en)-SX)*(G.et-s.cue)/(s.impact-s.cue));
 const d=G.et-s.impact;
 /* 弾くと壁に激突（boar.md の「数値」）：はね返って【壁へ】→【宙をかく】→【起きるまで】はそのまま →【間合いへ戻る】 */
 if(s.res==='parry'){const W0=P.wallBoar0,W2=W0+P.wallBoar1+P.wallBoar2;if(G.en.broken)return d<W0?Math.round(boarC(G.en)+(EX-boarC(G.en))*Math.sin(d/W0*Math.PI/2)):EX;/* ブレイク：壁まで飛ばず、もとの間合いでひっくり返る */const WX=boarWallX();if(d<W0)return Math.round(boarC(G.en)+(WX-boarC(G.en))*Math.sin(d/W0*Math.PI/2));if(d<W2)return WX;return Math.round(WX-(WX-EX)*Math.min(1,(d-W2)/P.wallBoar3))}
 /* 当たったあと：牙ですくい上げて4F、はね上げたまま8F粘り、28Fかけて後ずさって戻る */
 if(d<4)return Math.round(boarC(G.en)+14*Math.sin(d/4*Math.PI/2));if(d<12)return boarC(G.en)+14;return Math.round(boarC(G.en)+14+(EX-boarC(G.en)-14)*Math.min(1,(d-12)/28))}
const GSTEP=20,GHX=HX+30;function ghostStart(n){return GHX+n*GSTEP}
/* 予備動作：予兆の瞬間に大きく身を縮めて引き、溜めて震え、伸びて飛びかかり、行き過ぎて戻る */
const ANT=new Set(['slime','beast','shroom','armor','bat','shade','samurai','bomb','knight']);
function anticip(e){if(G.state!=='enemy'||!ANT.has(e.kind)||e.skin||RIG.act(e))return null;const LF=e.lungeF||4;
 const s=G.strikes.find(s=>!s.cx&&!s.dark&&G.et>=s.cue&&(s.fake?G.et<=s.end:G.et<=s.impact+6));if(!s)return null;
 const k=G.et-s.cue,d=s.fake?-99:G.et-s.impact;
 if(d>0){const q=1-d/6;return{sx:1+.18*q,sy:1-.12*q,dx:0}}
 if(d>=-LF)return{sx:1.28,sy:.84,dx:0};
 const set=Math.min(1,k/4),tr=d>-12&&(G.anim>>1)%2?1:0;return{sx:1.18-.04*set,sy:.76+.06*set,dx:7+tr}}
function ghostAlpha(){const e=G.en;if(G.state==='ko'||G.state==='win'||G.state==='clear')return{a:1};
 /* ?new の絵は、すそが透けるのも、消える・現れるのも、現れる位置も骨組みが自分で持つ（ghFig の gA と、覚えの sdx）。全体は透かさない（T164・T165） */
 if(RIG.on(e))return{a:1};
 if(G.state==='enemy'){const s=G.strikes.find(s=>!s.cx&&s.mv==='step'&&G.et>=s.cue+(s.bf||12)*((s.bn||2)+1)&&G.et<=s.impact+10);if(s){const d=G.et-s.impact,w=G.et-s.cue-(s.bf||12)*((s.bn||2)+1);return{a:d<=0?Math.min(.9,.25+w*.12):1-Math.max(0,d-4)/7,x:GHX,wind:d<=0?w:-1,d}}const w=G.strikes.find(s=>s.mv==='step'&&!s.done);if(w&&G.et<w.cue+4){const k=G.et-w.start;return{a:Math.min(.55,k/10)*(G.et<w.cue?1:1-(G.et-w.cue)/4),x:ghostStart(w.bn)}}return{a:.04}}
 return{a:e.hurt?P.ghostHurtA:P.ghostIdleA+P.ghostIdleSwayA*Math.sin(G.anim*.1)}}
/* 三つ首：首の位置（待機のゆらぎ・光る予告・噛みつき） */
function hydraHeadPos(i,x,y){if(RIG.on(G.en)){/* ?new の三つ首（T044）：その番号の指先。呼ぶ側が -6・+2 してから使うので、その分を戻す */const q=RIG.head(G.en,i,x,y);if(q)return[q.x+6,q.y-2]}const base=[[x-48,y-42],[x-30,y-58],[x-6,y-64]][i],sw=Math.sin(G.anim*.07+i*2.1)*2;let hx=base[0],hy=base[1]+sw;
 if(G.state==='enemy'){const s=G.strikes.find(s=>!s.cx&&s.heads&&s.heads.includes(i)&&s.res!=='cut'&&!(s.fake&&s.done)&&G.et>=s.cue-2&&G.et<=s.impact+8);if(s){const d=G.et-s.impact,T=s.heads.length>1?[HX+24+(i-1)*4,FLOOR-14+(i-1)*3]:[HX+24,FLOOR-14];
  if(d<-6){const k=Math.min(1,(G.et-s.cue+2)/8);hx+=8*k;hy-=6*k}else if(d<=0){const k=(d+6)/6;hx=hx+8+(T[0]-hx-8)*k;hy=hy-6+(T[1]-hy+6)*k}else{const k=1-d/8;hx=hx+(T[0]-hx)*k;hy=hy+(T[1]-hy)*k}}}
 return[hx,hy]}
function drawHydra(x,y,v,pal){const e=G.en,t=e.tint,cN=nCol('#241e34',v,t),cH=nCol('#3a3050',v,t),cR=nCol('#6a5a48',v,t),HA=ANC.hydraHead[0];
 for(let i=2;i>=0;i--){const B=[x+ANC.hydraN[i][0],y+ANC.hydraN[i][1]],alive=e.uhp[i]>0;
  if(!alive){const E=[B[0]-6,B[1]-7];for(let q=0;q<=1;q+=.1)disc(B[0]+(E[0]-B[0])*q,B[1]+(E[1]-B[1])*q,4,OUT);for(let q=0;q<=1;q+=.1)disc(B[0]+(E[0]-B[0])*q,B[1]+(E[1]-B[1])*q,3,cN);disc(E[0],E[1],2.5,'#5a1a22');px(E[0],E[1],'#a85ae0');continue}
  const H=hydraHeadPos(i,x,y),C=[B[0]+(H[0]-B[0])*.15+8,B[1]+(H[1]-B[1])*.75],P2={B,C,E:[H[0]+8,H[1]+2]},N=48,pts=[];for(let k=0;k<=N;k++)pts.push(bez(P2,k/N));
  const rad=k=>4.2-1.4*k/N;
  pts.forEach((q,k)=>disc(q[0],q[1],rad(k)+1,OUT));pts.forEach((q,k)=>disc(q[0],q[1],rad(k),cN));pts.forEach((q,k)=>disc(q[0]-1,q[1]-1,rad(k)*.4,cH));
  for(let k=8;k<N-6;k+=10){const a=pts[k],b2=pts[k+1],dx=b2[0]-a[0],dy=b2[1]-a[1],L=Math.hypot(dx,dy)||1;let nx=dy/L,ny=-dx/L;if(ny>0){nx=-nx;ny=-ny}outLine(Math.round(a[0]),Math.round(a[1]),Math.round(a[0]+nx*(rad(k)+3)),Math.round(a[1]+ny*(rad(k)+3)),cR)}
  const s=G.state==='enemy'&&G.strikes.find(s=>!s.cx&&s.heads&&s.heads.includes(i)&&!s.done&&G.et>=s.cue-2),op=!!s||(G.state==='roar');
  const pg=(G.pings||[]).find(p=>p.heads&&p.heads.includes(i)&&p.at!=null&&G.et-p.at<10);
  const im=nspr((op?'hydraHo':'hydraH')+i,pg&&(G.anim>>1)%2?'w':v,t);l.drawImage(im,Math.round(H[0])-HA[0],Math.round(H[1])-HA[1]);
  if(pg){const k=G.et-pg.at;pxArc(H[0]-3,H[1]-1,6+k,0,Math.PI*2,k<5?'#ffffff':['#ff8a6a','#8affa0','#8ac8ff'][i])}}}
/* 投石：放物線の岩と、足元で大きくなる影 */
function drawLob(){if(G.state!=='enemy'||(G.en.kind!=='imp'&&G.en.kind!=='hydra'))return;const AC=G.en.kind==='hydra';for(const s of G.strikes){if(!s.lob||s.done||G.et<s.cue)continue;
 const T=s.impact-s.cue,k=(G.et-s.cue)/T,HN=!AC&&RIG.on(G.en)&&G.impHand,x0=HN?HN.x:AC?EX-6:EX-8,y0=HN?HN.y:AC?FLOOR-38:FLOOR-20,x1=HX+24,y1=FLOOR-6,x=x0+(x1-x0)*k,y=y0+(y1-y0)*k-Math.sin(k*Math.PI)*((y0+y1)/2-32);
 const B=s.beats?s.beats[0]:13,kf=G.et-s.cue,st=Math.min(3,Math.floor(kf/B)),q=Math.min(1,(st+Math.min(1,(kf-st*B)/3))/4+(kf>=4*B-1?1:0)),R=12,sw=Math.max(1,Math.round(R*q)),cy=FLOOR+2;
 for(let dx=-R;dx<=R;dx++){const yy=Math.round(Math.sqrt(1-(dx/R)**2)*2.5);if((dx+G.anim)%3===0){px(x1+dx,cy-yy,'#8a6a70');px(x1+dx,cy+yy,'#8a6a70')}}
 /* 石は光らない（T101）：影は一段ずつ濃く大きくなるだけ。落ちる直前も白くしない */l.fillStyle=`rgba(0,0,0,${.35+.5*q})`;for(let dx=-sw;dx<=sw;dx++){const yy=Math.round(Math.sqrt(1-(dx/(sw+.01))**2)*2.4*Math.max(.4,q));l.fillRect(x1+dx,cy-yy,1,yy*2+1)}
 if(y>-6){disc(x,y,3.6,OUT);disc(x,y,2.8,AC?'#6ad04a':'#8a7d74');px(x-1,y-1,AC?'#d8ff9a':'#c8bcb0')}}}
/* 大きな岩（T101）：頭の上から、当たりの【大岩が飛ぶ時間】前に短い山なりで投げつける（imp.js の bigFx）。?new の絵では、投げるまでは骨組みが頭の上に描く */
const BIG_FLY=8;
function sealRockPx(x,y,r){x=Math.round(x);y=Math.round(y);disc(x,y,r+1,OUT);disc(x,y,r,'#5e5a66');px(x-2,y-2,'#807a8a');for(let a=Math.PI;a<=Math.PI*2.01;a+=.4)px(Math.round(x+Math.cos(a)*r*.5),Math.round(y+Math.sin(a)*r*.5+r*.1),'#8a7030');px(x,y+1,'#8a7030');px(x,y+2,'#8a7030')}
function drawBigFly(){if(G.state!=='enemy'||!G.en||G.en.kind!=='imp')return;for(const s of G.strikes){if(s.mv!=='big'||s.done||!s.bigFrom)continue;const d=G.et-(s.impact-BIG_FLY);if(d<0)continue;
 const u=d/BIG_FLY,x0=s.bigFrom.x,y0=s.bigFrom.y,x1=HX+18,y1=FLOOR-16;sealRockPx(x0+(x1-x0)*u,y0+(y1-y0)*u-14*4*u*(1-u),7)}}
function drawRocksFloor(){for(let i=0;i<(G.floorD||0);i++){const x=HX+18+i*7,y=FLOOR-(i%2);disc(x,y,3.4,OUT);disc(x,y,2.6,'#8a7d74');px(x-1,y-1,'#c8bcb0')}}
function bossHitFx(s){if(!s.mv)return;const hx=HX+14,fy=FLOOR;
 /* 大きな岩：弾けば三つに割れて足元へ、当たれば砕けて石くずが散る（封印の石の色） */
 if(s.mv==='big'){shake(P.shake*(s.res==='parry'?.8:1.3));SFX.rock();for(let i=0;i<14;i++)G.pts.push({x:hx+2+Math.random()*12,y:fy-16+Math.random()*6,vx:(Math.random()-.5)*2.2,vy:-.8-Math.random()*1.4,t:0,life:26,col:i%3?'#5e5a66':'#807a8a',sz:i%2?1:2,drag:.95,g:.12,bounce:1})}
 if(s.mv==='smash'){shake(P.shake*1.3);SFX.rock();for(let i=0;i<16;i++)G.pts.push({x:hx+6+Math.random()*22,y:fy,vx:(Math.random()-.5)*2.2,vy:-.6-Math.random()*1.6,t:0,life:30,col:i%2?'#6a5560':'#8f929e',sz:2,drag:.95,g:.1})}
 if(s.mv==='slam'||s.mv==='hslam'){shake(P.shake*1.4);for(let i=0;i<18;i++)G.pts.push({x:hx+10+Math.random()*30,y:fy,vx:(Math.random()-.5)*2.4,vy:-1-Math.random()*1.6,t:0,life:26,col:i%2?'#6a5560':'#3a2a32',sz:2,drag:.95,g:.1})}
 if(s.mv==='tail'||s.mv==='htent'||s.mv==='pool'){shake(P.shake*1.1);for(let i=0;i<14;i++)G.pts.push({x:hx+2+Math.random()*16,y:fy,vx:(Math.random()-.5)*2.6,vy:-.8-Math.random()*1.8,t:0,life:22,col:i%2?'#6a5560':'#fff3b0',sz:2,drag:.95,g:.12})}
 if(s.mv==='dive'){shake(P.shake*1.1);for(let i=0;i<12;i++)G.pts.push({x:hx+2+Math.random()*6,y:fy,vx:(Math.random()-.5)*1.8,vy:-1-Math.random()*1.6,t:0,life:20,col:i%2?'#1a0a22':'#6a3a8a',sz:2,drag:.95,g:.1})}
 if(s.mv==='breath'){shake(P.shake*1.2);for(let i=0;i<24;i++)G.pts.push({x:hx+4,y:fy-16+Math.random()*10,vx:-1.6-Math.random(),vy:(Math.random()-.5)*1.2,t:0,life:22,col:i%3?'#ff7a3c':'#ffd27a',sz:2,drag:.94,g:-.02})}}
function drawBossFX(){if(G.state!=='enemy'||G.en.kind!=='dragon')return;const mx=EX-36,my=FLOOR-17;
 for(const s of G.strikes){const d=G.et-s.impact;
  /* あごの触手（仮の絵。描き直しは T042）：構えのあいだ一本ずつ前へ逆立ち、当たりで主人公へのびる */
  if(s.mv==='feel'&&!s.cx&&G.et>=s.start&&d<=4&&!RIG.on(G.en)){const jx=mx-2,jy=FLOOR-10;for(let j=0;j<3;j++){const u=Math.min(1,Math.max(0,(G.et-s.start-j*8)/8)),k=d>=-4?1-Math.abs(d)/5:0,tx=Math.round(jx-2-u*4+(HX+14-jx)*k),ty=Math.round(jy+j*2-u*(5-j)+(FLOOR-12+j*2-jy)*k);outLine(jx,jy+j*2,tx,ty,OUT);outLine(jx,jy+j*2-1,tx,ty-1,'#9a62b4')}}
  /* 影もぐり（仮の絵）：くらやみの水たまりが足元へすべり、光ってから首が突き上がる */
  if(s.mv==='dive'&&!s.cx&&G.et>=s.start&&d<=8){const u=Math.min(1,(G.et-s.start)/Math.max(1,s.cue-s.start)),px0=Math.round(mx+(HX+16-mx)*u),w=8+Math.round(u*6);l.globalAlpha=.75;l.fillStyle='#1a0a22';l.fillRect(px0-w,FLOOR-1,w*2,2);l.fillStyle='#3a1a4a';l.fillRect(px0-w+2,FLOOR-2,w*2-4,1);l.globalAlpha=1;if(d>=-3){const h=Math.round((d<0?(4+d)/4:Math.max(0,1-d/8))*22);if(h>0){outLine(HX+16,FLOOR,HX+16,FLOOR-h,OUT);outLine(HX+17,FLOOR,HX+17,FLOOR-h,'#6a3a8a')}}}
  if(s.mv==='stab'&&d>=-4&&d<=4){const k=1-Math.abs(d)/5,tx=Math.round(mx+(HX+14-mx)*k);for(let j=0;j<2;j++){outLine(mx,my+j*3,tx,FLOOR-15+j*3,OUT);outLine(mx,my+j*3-1,tx,FLOOR-16+j*3,'#e0707c')}}}}
function drawDaggers(){
 drawBossFX();drawLob();drawBigFly();const ROCK=G.en&&G.en.kind==='imp';if(ROCK)drawRocksFloor();
 for(let i=0;i<(ROCK?0:G.floorD||0);i++){const x=HX+14+i*6,y=FLOOR+3-(i%2);l.fillStyle=OUT;l.fillRect(x-1,y-2,9,4);l.fillStyle='#d9e2f2';l.fillRect(x,y-1,5,2);l.fillStyle='#ffffff';l.fillRect(x+1,y-1,2,1);l.fillStyle='#7a4a2a';l.fillRect(x+5,y-1,2,2)}
 const a=G.act;if(G.state==='hero'&&a&&a.thr){for(const ht of a.thr){const k=(a.t-(ht-8))/8;if(k<0||k>1)continue;const x0=HX+12,y0=FLOOR-14,x1=EX-8,y1=FLOOR-18,x=Math.round(x0+(x1-x0)*k),y=Math.round(y0+(y1-y0)*k-Math.sin(k*Math.PI)*6);if(ROCK){disc(x,y,3,OUT);disc(x,y,2.2,'#8a7d74');continue}outLine(x-5,y-1,x+1,y-1,OUT);outLine(x-5,y+1,x+1,y+1,OUT);outLine(x-4,y,x,y,'#d9e2f2');px(x-5,y,'#7a4a2a');px(x-6,y,'#7a4a2a')}}
 if(G.state!=='enemy')return;for(const s of G.strikes){if(!s.proj||s.done||s.lob||s.mv==='big')continue;const F=P.thDagFly,k=(G.et-(s.impact-F))/F;if(k<0||k>1)continue;
 const x0=s.p0?s.p0.x:EX-6,y0=s.p0?s.p0.y:FLOOR-18,/* 骨組みの牙の盗賊は、放った短剣の場所から（T144） */x1=HX+12,y1=FLOOR-14,x=Math.round(x0+(x1-x0)*k),y=Math.round(y0+(y1-y0)*k-Math.sin(k*Math.PI)*6);
 outLine(x-1,y-1,x+5,y-1,OUT);outLine(x-1,y+1,x+5,y+1,OUT);outLine(x,y,x+4,y,'#d9e2f2');px(x+5,y,'#7a4a2a');px(x+6,y,'#7a4a2a');if((G.anim>>1)%2)px(x+1,y-1,'#ffffff')}}
function drawFX(){
 drawDaggers();
 for(const p of G.pts){if(p.t>p.life*.7&&(p.t>>1)%2)continue;l.fillStyle=p.col;l.fillRect(Math.round(p.x),Math.round(p.y),p.sz,p.sz)}
 for(const m of G.marks){const k=m.t/m.life,sz=Math.round(m.size*(k<.3?.6+k*1.4:1.02-(k-.3)*.4)),x=Math.round(m.x),y=Math.round(m.y);
  if(m.kind==='x'){outLine(x-sz,y-sz,x+sz,y+sz,m.col);outLine(x-sz,y+sz,x+sz,y-sz,m.col);if(k<.4){pxLine(x-sz+1,y-sz,x+sz,y+sz-1,'#ffffff')}}
  else if(m.kind==='star')pxStar(x,y,sz,m.col);
  else{outLine(x-sz,y+sz,x+sz,y-sz,m.col)}}
 for(const r of G.rings){const k=r.t/r.life;if(k>.6&&(r.t>>1)%2)continue;pxArc(r.x,r.y,Math.round(r.r0+(r.r1-r.r0)*Math.sqrt(k)),0,Math.PI*2,r.col)}
 if(G.spark&&G.spark.t<16){const s=G.spark,k=s.t/16;pxStar(s.x,s.y,6+Math.round(10*k),'#e9fbff');if(k<.8)pxArc(s.x,s.y,4+Math.round(26*k),0,Math.PI*2,'#7fe3ff')}
 drawYkRow();
 if(HERO.on())HERO.spellFx();else if(G.act&&G.act.n===2)drawSpell(G.act);/* ?new のまほうは資料集の絵（T083） */
 if(G.state==='enemy'&&guideOn()){const s=G.strikes.find(s=>!s.done);if(s&&!s.fake&&G.et>=s.cue){const k=Math.max(0,(s.impact-G.et)/s.cl);pxArc(HX+6,FLOOR-14,10+Math.round(40*k),0,Math.PI*2,'#ffffff')}}
}
/* 予告の連撃の数の印（T209。2026-12-16 Ibuki「連撃予兆からの本予兆・攻撃・連撃が全部わかりにくい」）：敵の足もとの床に、撃の数だけの小さなひし形。
   予告が光るたびに同じ順・同じリズムで一つずつ灯り（赤い撃は赤）、本当の予兆の瞬間にそろって一度ひらめき、撃が当たるか弾かれるたびにその撃の印がはじけて消える。
   消えるのは当たりのあとなので、続きの撃の時刻の合図にはならない（続きの撃の合図はみならいだけ、は資料集のまま）。高さは【予告の連撃の数の印の高さ】 */
function drawYkRow(){if(G.state!=='enemy'||!G.strikes||!P.ykRowOn)return;const ys=G.strikes.filter(s=>s.yokoku&&!s.fake&&!s.cx).sort((a,b)=>a.impact-b.impact),N=ys.length;if(N<2)return;
 const pg=(G.pings||[]).slice().sort((a,b)=>a.t-b.t),off=pg.length<N&&pg.length&&pg.every(p=>p.yk==='tip')?pg.length-N:Math.max(0,pg.length-N)/* 解錠のカチはひねりの数だけ（突きは見せない）なので、印は後ろのひねりからカチにそろえ、突きの印は突きの合図で灯す（T254） */,T=G.et,c0=ys[0].cue,gap=7,x0=Math.round((G.ex??EX)-(N-1)*gap/2),y=FLOOR+P.ykRowY;
 if(!G.ykRow||G.ykRow.ss!==G.strikes)G.ykRow={ss:G.strikes,x0};const X0=G.ykRow.x0;
 /* 間の空いた続き（T235）：その撃の合図の瞬間にも、残りの印がそろって一度ひらめく */const pz=ys.filter(ykPause).map(s=>s.cue);
 ys.forEach((s,i)=>{const p=pg[i+off],lit=p?p.at!=null:T>=c0;if(!lit)return;let wh=false;
  /* 間の空いた続き（T242。2026-12-16 Ibuki「もうすこしわかりやすくしよう」）：前の撃が当たってから、その印のまわりにひし形の輪が出て、当たる瞬間に印まで縮みきる。輪の縮みで「いつ来るか」を見せる */
  if(P.ykPauseRingR>0&&!s.done&&i>0&&(ykPause(s)||s.rg)){/* rg：合図は出さず待ちの輪だけ（解錠のタタの後ろ。T254） */const a=ys[i-1].impact,b=s.impact;if(T>=a&&T<b){/* 縮みは一定の速さ（拍を読みやすく）。実線のひし形に暗いふちをつけ、ほかの印とまぎれないようにする。出た瞬間は一回り大きくひらめき、当たる直前（【間の空いた予告の連撃：待ちの輪の締め】）は輪も印も白く光る。輪は当たる前の最後のコマで印のふちに触れるまで縮みきる（T245。2026-12-16 Ibuki「実際の輪より早く敵の攻撃が主人公に当たる」：前は印から2px離れた所で止まり、縮む勢いから読むと当たりが早く感じた）（T244。前は一つおきの点で、半径が奇数のコマで消えて点滅して見えた） */
   const u=Math.max(0,(b-1-T)/Math.max(1,b-1-a)),R=4+Math.round(P.ykPauseRingR*u)+(T-a<2?2:0),hot=b-T<=P.ykPauseRingHotF;if(hot)wh=true;const rc=hot?'#ffffff':s.red?'#ff7a7a':'#ffe08a',xc=X0+i*gap;
   for(let dy=-R-1;dy<=R+1;dy++)for(let dx=-R-1;dx<=R+1;dx++){const m=Math.abs(dx)+Math.abs(dy);if(m===R+1)px(xc+dx,y+dy,'#120509');else if(m===R)px(xc+dx,y+dy,rc)}}}
  const age=p&&p.at!=null?T-p.at:99,red=s.red||(p&&p.col==='r'),col=red?'#ff5a5a':'#fff3d0',x=X0+i*gap;
  if(s.done&&T>=s.impact){const d=T-s.impact;if(d<6){const r=1+d;px(x-r,y,'#ffffff');px(x+r,y,'#ffffff');px(x,y-r,'#ffffff');px(x,y+r,'#ffffff')}return}
  const fl=(T>=c0&&T<c0+P.ykRowFlashF)||pz.some(q=>T>=q&&T<q+P.ykRowFlashF&&s.impact>q),big=age<4||fl,r=big?3:2;
  for(let dy=-r-1;dy<=r+1;dy++)for(let dx=-r-1;dx<=r+1;dx++){const m=Math.abs(dx)+Math.abs(dy);if(m===r+1)px(x+dx,y+dy,'#120509');else if(m<=r)px(x+dx,y+dy,(fl||wh)&&m<r?'#ffffff':m===r?(red?'#a8303a':'#b89a5a'):col)}})}
function drawTexts(){
 c.textAlign='center';const pb=portBand(),lo=pb.l*4,hi=pb.r*4,maxW=hi-lo-36;
 /* 勝ちの字の行（T343）は、まん中に上から積む。出る前の行も場所はとっておき、あとの行がずれないようにする。クリアの帯（drawClearTitle）にかかる行は描かない（結果の画面に出る） */
 let ry=hudBot()+Math.round(P.winTxtTop*UIS);const band=G.state==='clear'&&!PORTV?250-Math.round(118*Math.min(UIS,1.6))/2:1e9;
 for(const t of G.txt){const k=t.t/(t.l||44);const C=G.cam;let fs=Math.round((t.big?32:16)*(t.k||1)*UIS);c.font=`${fs}px ${FONT}`;
  let lines=[t.s];if(t.big&&c.measureText(t.s).width>maxW){const i=t.s.indexOf('、');if(i>0&&i<t.s.length-1)lines=[t.s.slice(0,i+1),t.s.slice(i+1)]}
  const w0=Math.max(...lines.map(L=>c.measureText(L).width));if(w0>maxW){fs=Math.max(12,Math.floor(fs*maxW/w0));c.font=`${fs}px ${FONT}`}
  const w=Math.max(...lines.map(L=>c.measureText(L).width)),lh=Math.round(fs*1.15);
  let xx,yy,al=1;
  if(t.row){const top=ry,bot=top+fs+(lines.length-1)*lh;ry=bot+Math.round(P.winTxtGap*UIS);t.box=[top,bot]/* テスト（tests/ui.mjs）が重なりを見る */;const age=t.t-(t.d||0);if(age<0||bot>band)continue;
   xx=(lo+hi)/2;yy=top+fs+Math.round(Math.max(0,1-age/P.winTxtRiseF)*8*UIS);al=Math.min(1,(age+1)/P.winTxtRiseF)}
  else{xx=(t.x-C.x0)*C.z;xx=Math.max(lo+18+w/2,Math.min(hi-18-w/2,xx));yy=Math.max((PORTV?8:Math.max(hudBot(),(G.tipBot||0)+4))+fs/* T344：ヒントの枠の下へ */,(t.y-Math.min(1,t.t/10)*6-C.y0)*C.z)}
  if(k>.75&&(t.t>>1)%2)continue;
  c.globalAlpha=al;c.lineWidth=Math.max(3,Math.round(fs/6));c.strokeStyle='#120509';
  lines.forEach((L,j)=>{c.strokeText(L,xx,yy+j*lh);c.fillStyle=t.col;c.fillText(L,xx,yy+j*lh)});c.globalAlpha=1}
 c.textAlign='left';
}
function gauge(x,y,w,v,max,col,label){
 c.fillStyle='#0d0509';c.fillRect(x,y,w,16);c.fillStyle=col;c.fillRect(x+4,y+4,Math.round((w-8)*Math.max(0,v/max)/4)*4,8);
 c.strokeStyle='#5a4050';c.lineWidth=4;c.strokeRect(x+2,y+2,w-4,12);
 c.font=`16px ${FONT}`;const lw=c.measureText(label).width;if(lw>w)c.font=`${Math.max(12/hudS(),16*w/lw)}px ${FONT}`/* T350：名前の長い敵は、窓に入るよう字を小さくする */;c.fillStyle='#efe6e8';c.fillText(label,x,y-6);c.font=`16px ${FONT}`;
}
function enemyTag(e){if(!inBattle()||!e)return null;if(e.fuse!=null&&e.hp>0)return{s:e.fuse<=0?'爆発！':`爆発まで ${e.fuse}`,c:'#ff9a3a'};if(e.flee!=null&&e.hp>0)return{s:e.flee<=0?'逃げそう！':`逃げるまで ${e.flee+1}`,c:'#ffe878'};if(e.stance)return{s:'構え中',c:'#ff9a9a'};if(e.kind==='doll'&&inBattle())return{s:'ゼンマイ '+'●'.repeat(Math.min(4,(e.wind||0)))+'○'.repeat(Math.max(0,4-(e.wind||0))),c:'#e8c46a'};return null}
function drawTags(){const e=G.en,tg=enemyTag(e);if(!tg||e.kind==='bomb'||G.state==='ko'||G.state==='win')return;const C=G.cam,z=C.z,img=eSpr(e,'n');c.textAlign='center';c.font=`${Math.round(16*Math.min(UIS,1.5))}px ${FONT}`;c.lineWidth=6;c.strokeStyle='#120509';const fz=Math.round(16*Math.min(UIS,1.5)),xx=(EX-C.x0)*z,yy=Math.max(PORTV?0:Math.max(hudBot(),(G.tipBot||0)+4)+fz+4/* T350：ヒントの枠が出ているときはその下へ（drawTexts と同じ）。 T345：背の高い敵（居合のおかしらなど）でも、上の敵の窓のHPの帯にかぶせない */,(FLOOR-img.height*(e.sc||1)-8-C.y0)*z);c.strokeText(tg.s,xx,yy);c.fillStyle=tg.c;c.fillText(tg.s,xx,yy);c.textAlign='left'}
/* T350：スマホ横持ちの上の窓（2026-12-17 Ibuki「大きくする」）。横持ちは絵が縮んで 16px の字が 11px ほどになるので、窓ごと【横持ちの上の字の倍率】で大きくし、窓の幅を【横持ちの上の窓の幅】に詰めてまん中の字の場所を空ける。
   窓の中は窓の左上を原点にした座標で描く（PC は倍率1・幅304で、いままでと同じ所に出る）。縦持ちは HTML の窓（#mhud）なので変わらない */
const hudS=()=>MOB&&!PORTV?P.hudMobS:1;
function hudGeo(){const S=hudS(),W=S===1?304:P.hudMobW;return{S,W,xL:16,xR:S===1?640:944-W*S,y:12,bot:12+96*S}}
const hudBot=()=>PORTV?8:hudGeo().bot;
/* T345：敵の窓の札（盾：構え中・構え中・爆発まで・逃げるまで・ゼンマイ）は、ブレイクの枠の右から並べる。窓の右の端（窓の中で幅-12）に入らなければ字を小さくする（見た目で 12px まで）。桜井 2024-09-24「HUD」。
   返すのは画面の座標（x0・x1）と、窓の中の座標（l0）の両方 */
function hudTags(e,showBrk){const items=[];if(e.shield&&e.guardUp)items.push({s:'盾：構え中',c:'#cfd8e6'});const tg=enemyTag(e);if(tg)items.push({s:tg.s,c:tg.c});if(!items.length)return null;
 const g=hudGeo(),l0=showBrk?92+breakNeed()*20+P.hudTagGap:12,room=g.W-12-l0,wOf=()=>{c.font=`16px ${FONT}`;return items.reduce((a,it)=>a+c.measureText(it.s).width,0)+P.hudTagGap*(items.length-1)};let w=wOf();
 /* T350：12px にしても入らず、敵の札が敵の頭の上にも出ているとき（drawTags）は、窓の中の敵の札を省く */
 if(w*12/g.S/16>room&&tg&&items.length>1&&e.kind!=='bomb'&&G.state!=='ko'&&G.state!=='win'){items.pop();w=wOf()}
 const fs=w>room?Math.max(12,Math.floor(16*g.S*room/w))/g.S:16;c.font=`${fs}px ${FONT}`;const w2=items.reduce((a,it)=>a+c.measureText(it.s).width,0)+P.hudTagGap*(items.length-1);return{items,l0,fs,x0:g.xR+l0*g.S,x1:g.xR+(l0+w2)*g.S}}
function drawHUD(){
 drawTags();
 if(PORTV){if(G.state==='enemy'&&guideOn())drawBar();if(G.state==='hero'&&heroGuide()&&G.act&&G.act.n===1&&G.act.t>=8)drawChaseBar();drawPrompt();return}
 const h=G.hero,e=G.en,g=hudGeo(),S=g.S,W=g.W;let hintR=0;
 c.save();c.translate(g.xL,g.y);c.scale(S,S);
 c.fillStyle='rgba(12,5,9,.78)';c.fillRect(0,0,W,96);
 gauge(12,32,W-24,h.hp,h.max,h.hp/h.max>.3?'#6fd18c':'#e2505c',`騎士　HP ${h.hp}/${h.max}`);
 if(lvMax()&&!(G.mode==='tut'&&TUT[G.tut.i].key!=='magic')){const lv=Math.floor(h.mk/100),bl=G.mkFlash>0&&(G.mkFlash>>1)%2;c.font=`16px ${FONT}`;c.fillStyle=bl?'#ffffff':'#7fe3ff';c.fillText(`見切り ${lv}段`,12,66);
  for(let i=0;i<lvMax();i++){const x=12+i*62;c.fillStyle='#0d0509';c.fillRect(x,72,58,16);const f=Math.max(0,Math.min(100,h.mk-i*100));c.fillStyle=f>=100?(bl?'#ffffff':'#7fe3ff'):'#2f6f86';c.fillRect(x+4,76,Math.round(50*f/100/2)*2,8);c.strokeStyle=f>=100?'#7fe3ff':'#5a4050';c.lineWidth=4;c.strokeRect(x+2,74,54,12)}}
 c.font=`16px ${FONT}`;c.fillStyle='#8dffb0';c.fillText(`薬 ×${h.pot}`,208,84);if(h.psn){c.fillStyle=P.psnCol;c.fillText(`毒 ${h.psn}`,134,lvMax()>=3?66:84)/* 見切りの3つめの枠（x136〜194、y72〜88）に重なるので、見切りの段の文字の横へ上げる（T151、→ 仮） */}
 if(G.mode==='tut'&&TUT[G.tut.i].key==='magic'&&!G.card){const k=(Math.sin(G.anim/8)+1)/2,s='◀ パリィで溜まる';c.strokeStyle=k>.5?'#fff3b0':'#e8c46a';c.lineWidth=4;c.strokeRect(4,50,196,44);c.font=`16px ${FONT}`;c.fillStyle='#fff3b0';c.fillText(s,208,66);hintR=g.xL+(208+c.measureText(s).width)*S}
 c.restore();
 c.save();c.translate(g.xR,g.y);c.scale(S,S);
 c.fillStyle='rgba(12,5,9,.78)';c.fillRect(0,0,W,96);
 gauge(12,32,W-24,e.hp,e.hpMax,'#d8606b',`${e.name}${e.boss?'（ボス）':e.mid?'（中ボス）':''}　HP ${e.hp}`);
 const showBrk=has('brk')&&G.mode!=='tut';if(showBrk){c.font=`16px ${FONT}`;c.fillStyle='#efe6e8';c.fillText('ブレイク',12,84);}
 {const L=hudTags(e,showBrk);if(L){c.font=`${L.fs}px ${FONT}`;let x=L.l0;for(const it of L.items){c.fillStyle=it.c;c.fillText(it.s,x,84);x+=c.measureText(it.s).width+P.hudTagGap}c.font=`16px ${FONT}`}}
 for(let i=0;i<(showBrk?breakNeed():0);i++){c.fillStyle='#5a4050';c.fillRect(92+i*20,72,16,16);c.fillStyle=i<e.brk?'#e8c46a':'#2e1d29';c.fillRect(96+i*20,76,8,8)}
 c.restore();
 /* まん中の字（何階・あなたの番）は、左右の窓のあいだに入る大きさにする（横持ちは字が大きいぶん、入らなければ小さく） */
 const cx0=Math.max(g.xL+W*S,hintR)+8,cx1=g.xR-8,cr=Math.min(cx1-480,480-cx0)*2,cfit=s=>{const f=16*S;c.font=`${f}px ${FONT}`;const w=c.measureText(s).width;if(w>cr)c.font=`${Math.max(12,f*cr/w)}px ${FONT}`};
 /* 入らない長さ（れんしゅうの技の名前など）は「の前と全角の空きで2行に分ける */
 let cy=g.y+20*S;{const s=G.mode==='tut'?tutLbl(S!==1):floorLbl(S!==1)+(FEAT.unlocks?`　魂 ${META.soul}`:'');c.font=`${16*S}px ${FONT}`;
  const wrap=(x,d)=>{if(d>=2||c.measureText(x).width<=cr)return[x];const ks=[...x].map((ch,k)=>k>0&&'「（　'.includes(ch)?k:-1).filter(k=>k>0);if(!ks.length)return[x];const k=ks.reduce((a,b)=>Math.abs(b-x.length/2)<Math.abs(a-x.length/2)?b:a);return[...wrap(x.slice(0,k),d+1),...wrap(x.slice(x[k]==='　'?k+1:k),d+1)]};
  let L=wrap(s,c.measureText(s).width>cr*2?0:1);
  c.textAlign='center';c.fillStyle='#bba9b0';L.forEach((x,j)=>{cfit(x);c.fillText(x,480,cy);if(j<L.length-1)cy+=20*S});c.textAlign='left'}
 if(G.state==='enemy'||G.state==='cmd'){const s=G.state==='enemy'?'▼ 敵の攻撃':'▲ あなたの番';c.textAlign='center';cfit(s);c.fillStyle=G.state==='enemy'?'#ff9a9a':'#e8c46a';c.fillText(s,480,cy+26*S);c.textAlign='left'}
 c.font=`16px ${FONT}`;
 if(G.state==='pick')drawPick();
 if(G.state==='result')drawResult();
 if(G.state==='enemy'&&guideOn())drawBar();
 if(G.state==='hero'&&heroGuide()&&G.act&&G.act.n===1&&G.act.t>=8)drawChaseBar();
 drawPrompt();
 if(!MOB&&G.state==='cmd'&&G.mode!=='tut'&&(G.anim>>5)%2===0){c.textAlign='center';c.font=`16px ${FONT}`;c.fillStyle='#e8c46a';c.fillText(`▶ A で${cmdName(G.sel)}　（↑↓ でえらぶ）`,480,516);c.textAlign='left'}
}
function panel(x,y,w,h){c.fillStyle='rgba(12,5,9,.92)';c.fillRect(x,y,w,h);c.strokeStyle='#e8c46a';c.lineWidth=4;c.strokeRect(x+2,y+2,w-4,h-4)}
function drawPrompt(){
 const tp=PORTV?'':aW(tutPrompt()),tb=PORTV?null:G.tipBox;
 const S=hudS(),y0=hudBot()+10/* 上の窓の下（PC は 118）。T350：横持ちは窓といっしょに大きくする */,fit=(s,f,r)=>{c.font=`${f}px ${FONT}`;const w=c.measureText(s).width;if(w>r)c.font=`${Math.max(12,f*r/w)}px ${FONT}`};
 if(tp){const w=Math.min(920,Math.max(360,tp.length*24+60)*S),x=480-w/2,h=52*S;c.fillStyle='rgba(12,5,9,.85)';c.fillRect(x,y0,w,h);c.strokeStyle=G.state==='tutok'?'#fff3b0':'#7fe3ff';c.lineWidth=4;c.strokeRect(x+2,y0+2,w-4,h-4);
  c.textAlign='center';fit(tp,24*S,w-40);c.fillStyle=(G.anim>>4)%2&&G.state!=='tutok'?'#ffffff':'#fff3b0';c.fillText(tp,480,y0+35*S);c.textAlign='left'}
 const ty=tp?y0+58*S:y0;G.tipBot=tb?ty+40*S:0;if(tb){const w=Math.min(900,(tb.s.length*17+60)*S),x=480-w/2,h=40*S;c.globalAlpha=Math.min(1,tb.t/12);c.fillStyle='rgba(12,5,9,.85)';c.fillRect(x,ty,w,h);c.strokeStyle='#e8c46a';c.lineWidth=3;c.strokeRect(x+1,ty+1,w-2,h-2);
  c.textAlign='center';fit(tb.s,16*S,w-24);c.fillStyle='#fff3b0';c.fillText(tb.s,480,ty+26*S);c.textAlign='left';c.globalAlpha=1}
 if(G.en&&G.en.sleep&&G.state!=='ko'&&G.state!=='tutok'){const C=G.cam,z=C.z;c.font=`${Math.round((16+((G.anim>>4)%3)*4)*UIS)}px ${FONT}`;c.fillStyle='#bba9b0';c.fillText('Zzz',(EX+6-C.x0)*z,(FLOOR-24-((G.anim>>3)%4)-C.y0)*z)}
}
function drawPick(){
 panel(180,130,600,300);c.textAlign='center';c.font=`32px ${FONT}`;c.fillStyle='#fff3b0';c.fillText('強化を1つ選ぶ',480,176);c.font=`16px ${FONT}`;c.fillStyle='#bba9b0';c.fillText('この周のあいだ有効',480,200);c.textAlign='left';
 G.opts.forEach((u,i)=>{const y=216+i*68,on=i===G.psel;c.fillStyle=on?'#4a2a3a':'#221520';c.fillRect(204,y,552,58);if(on){c.strokeStyle='#e8c46a';c.lineWidth=4;c.strokeRect(206,y+2,548,54)}
  c.font=`32px ${FONT}`;c.fillStyle=on?'#fff3b0':'#efe6e8';c.fillText((on?'▶ ':'　')+u.name,220,y+38);c.font=`16px ${FONT}`;c.fillStyle='#bba9b0';c.fillText(u.desc,500,y+36)});
}
function drawResult(){
 panel(140,60,680,430);c.textAlign='center';c.font=`32px ${FONT}`;
 c.fillStyle=G.won?'#fff3b0':'#ff9a9a';c.fillText(G.won?'くらやみの竜をたおした！':'力尽きた……',480,116);
 c.font=`16px ${FONT}`;c.fillStyle='#efe6e8';c.fillText(`第${G.bi+1}戦まで到達　この周で魂 +${G.soulRun}　（残り 魂 ${META.soul}）`,480,152);
 let y=200;
 G.learnedList.forEach((x,i)=>{if(G.t<27+i*23)return;c.font=`32px ${FONT}`;c.fillStyle='#fff3b0';c.fillText(`${qn(x.name)}を覚えた！`,480,y);c.font=`16px ${FONT}`;c.fillStyle='#bba9b0';c.fillText(x.desc,480,y+24);y+=62});
 const n=nextSys();c.font=`16px ${FONT}`;c.fillStyle='#c9a8ff';
 const ny=Math.max(y+6,280);c.fillText(n?`次の技：${qn(n.name)}まで 魂 あと${n.cost-META.soul}`:'技はすべて覚えた',480,ny);
 if(G.t>30){c.fillStyle='#e8c46a';c.fillText('▶ A で次の周へ',480,ny+40)}c.textAlign='left';
}
let BX=180,BW=600,BY=476,BH=16,BFS=16,BLF=22,BPT=32,BPB=52,BPN=28;
/* ゲージは見えている画面の幅に合わせる（横向きは画面の幅、スマホ縦は映している帯の幅）。まえは真ん中の600画素だけだった。T214
   スマホ縦（UIS 1.9）は帯と字が小さすぎた（帯の高さ約7px・字7〜10px。桜井流 総点検 6-1）ので、縦のときだけ帯を【スマホ縦：ゲージの帯の高さ】にし、
   主人公の立つ床のすぐ下（【スマホ縦：ゲージの帯の位置】）に寄せ、字を【スマホ縦：ゲージの字の大きさ】にする。横向きとパソコンは今までと同じ。T271 */
function barGeo(){const b=portBand(),m=Math.max(0,P.barMargin|0);BX=Math.round((b.l*4+m)/4)*4;BW=Math.round((b.r*4-m)/4)*4-BX;
 if(PORTV){BH=Math.round(P.barHPort/4)*4;BFS=P.barFontPort;BLF=P.barFontPort;BPT=BFS+18;BPB=BH+BLF+8;BPN=BH+8;BY=Math.min(P.barYPort,540-BPB-2)}
 else{BY=476;BH=16;BFS=16;BLF=Math.round(16*Math.min(UIS,1.4));BPT=32;BPB=52;BPN=28}}
const bspan=()=>Math.max(P.guardF,justF())+16,cspan=()=>P.heroCueF+4;
const bfx=(r,sp)=>Math.round((BX+BW*(1-r/sp))/4)*4;
const bq=v=>Math.round(v*BH/16);/* 横向きの帯（高さ16）での縦の位置を、いまの帯の高さに合わせる */
function zoneLabel(t,x0,x1){const y=PORTV?BY+BH+BLF+2:BY+40;c.textAlign='center';c.font=`${BLF}px ${FONT}`;c.lineWidth=5;c.strokeStyle='#120509';c.strokeText(t,(x0+x1)/2,y);c.fillStyle='#efe6e8';c.fillText(t,(x0+x1)/2,y);c.textAlign='left'}
function marker(x){const w=PORTV?8:6;c.fillStyle='#120509';c.fillRect(x-w,BY-14,w*2,BH+28);c.fillStyle='#ffffff';c.fillRect(x-w/2,BY-11,w,BH+22)}
function bigZone(x0,x1,col){c.fillStyle='#ffffff';c.fillRect(x0-4,BY-8,x1-x0+8,BH+16);c.fillStyle='#120509';c.fillRect(x0-1,BY-5,x1-x0+2,BH+10);c.fillStyle=col;c.fillRect(x0,BY-4,x1-x0,BH+8)}
function barHead(t){c.font=`${BFS}px ${FONT}`;c.fillStyle='#efe6e8';c.fillText(t,BX,BY-12)}
function drawChaseBar(){barGeo();
 const a=G.act,sp=cspan(),fx=r=>bfx(r,sp),tut=G.mode==='tut',ch=barMode()==='chase';
 c.fillStyle='rgba(12,5,9,.85)';c.fillRect(BX-12,BY-BPT,BW+24,BPT+(tut?BPB:BPN));
 c.fillStyle='#3a3238';c.fillRect(BX,BY,BW,BH);
 c.fillStyle='#b8923a';c.fillRect(fx(P.chaseF),BY+bq(4),fx(-P.lateF)-fx(P.chaseF),bq(8));
 if(!ch)bigZone(fx(P.critF),fx(-P.lateF),'#fff3b0');
 const r=a.I-a.t;if(r<=sp&&r>=-2)marker(fx(r));
 if(tut){barHead('剣が当たるまで');zoneLabel('追撃',fx(P.chaseF),ch?fx(-P.lateF):fx(P.critF));if(!ch)zoneLabel('重い一撃',fx(P.critF)-24,fx(-P.lateF)+24)}
 else barHead(`着弾まで ${Math.max(0,r)}F　はやい｜追撃｜重い一撃`);
}
function drawBar(){
 if(G.mode==='tut'&&(G.tut.watch||G.tut.after))return;
 const s=G.strikes.find(s=>!s.done);if(!s)return;barGeo();
 const sp=bspan(),fx=r=>bfx(r,sp),bm=barMode(),tut=G.mode==='tut';if(bm==='none')return;
 c.fillStyle='rgba(12,5,9,.85)';c.fillRect(BX-12,BY-BPT,BW+24,BPT+(tut?BPB:BPN));
 c.fillStyle='#3a3238';c.fillRect(BX,BY,BW,BH);
 c.fillStyle='#2f5f9e';c.fillRect(fx(P.guardF),BY+bq(4),fx(0)-fx(P.guardF),bq(8));
 if(bm==='full'){c.fillStyle='#3e9e6a';c.fillRect(fx(justF()),BY+bq(1),fx(0)-fx(justF()),BH-2*bq(1));for(let xx=fx(justF())+2;xx<fx(effParry());xx+=8){c.fillStyle='#9dffc4';c.fillRect(xx,BY+bq(6),4,bq(4))}}
 if(bm!=='guard')bigZone(fx(effParry()),fx(0),'#7fe3ff');
 const r=s.impact-G.et;
 if(r<=sp)marker(fx(r));
 if(G.et<G.lock){c.fillStyle='rgba(154,143,150,.5)';c.fillRect(BX,BY,BW,BH)}
 if(tut){barHead('攻撃が当たるまで');
  const gEnd=bm==='guard'?fx(0):bm==='parry'?fx(effParry()):fx(justF());zoneLabel('ガード',fx(P.guardF),gEnd);
  if(bm==='full')zoneLabel('ジャスト',fx(justF())-8,fx(effParry())+8);
  if(bm!=='guard')zoneLabel('パリィ',fx(effParry()),fx(0)+20)}
 else barHead(`着弾まで ${Math.max(0,r)}F　早押し｜ガード｜ジャスト｜パリィ`);
}
function drawIai(){const I=G.iai;if(!I)return;const t=I.t++;if(t>34){G.iai=null;return}
 const y=Math.round(I.y),grow=Math.min(1,t/3),fade=t<16?1:Math.max(0,1-(t-16)/18),x0=Math.round(LW/2-LW*.6*grow),x1=Math.round(LW/2+LW*.6*grow);
 if(fade<=0)return;l.globalAlpha=fade;l.fillStyle='#7fe3ff';l.fillRect(x0,y-2,x1-x0,5);l.fillStyle='#ffffff';l.fillRect(x0,y-1,x1-x0,t<8?3:2);
 if(t<10){l.fillStyle='#ffffff';for(let i=0;i<5;i++){const xx=Math.round(HX+14+(EX-HX-20)*i/4);l.fillRect(xx,y-6+(i%2)*2,1,12-(i%2)*4)}}
 l.globalAlpha=1}
/* 見え方（開発者ページ。2024-05-17「透過機能」：動きを見やすくするため、要素ごとに半透明・非表示にできる）。
   fn が中で不透明度を自分で切りかえても効くよう、描く前と後の画面を混ぜる */
function seeThru(on,fn){if(!on)return fn();const b=l.getImageData(0,0,LW,LH);fn();const a=l.getImageData(0,0,LW,LH),A=a.data,B=b.data;for(let i=0;i<A.length;i+=4)for(let j=0;j<3;j++)A[i+j]=Math.round(B[i+j]+(A[i+j]-B[i+j])*.35);l.putImageData(a,0,0)}
/* 床で切る（design/GAME_REQUESTS.md「床と間合い」）：敵の絵は床の線（FLOOR）より下を描かない。沈んだ部分は床で切れて見える。
   床に落ちる影・床をすべるたまり・床の打ち跡（鎖の拍）・合図の光は切らない。描いた時の向きと濃さを覚えておき、切ったあとで描く */
/* 床より下に描くもの（水面の映り姿など）。床で切るあいだは、切ったあとで描く */
function floorPx(fn){fn()}
function floorClip(fn){const keep={shadowPx,drawHPool,drawFloorMarks,cueStar,drawCue,pxStar,floorPx},q=[];
 for(const k in keep)globalThis[k]=(...a)=>{q.push([keep[k],a,l.getTransform(),l.globalAlpha])};
 l.save();l.beginPath();l.rect(0,0,LW,FLOOR);l.clip();
 try{fn()}finally{l.restore();shadowPx=keep.shadowPx;drawHPool=keep.drawHPool;drawFloorMarks=keep.drawFloorMarks;cueStar=keep.cueStar;drawCue=keep.drawCue;pxStar=keep.pxStar;floorPx=keep.floorPx}
 for(const[f,a,T,A]of q){l.save();l.setTransform(T);l.globalAlpha=A;f(...a);l.restore()}}
function draw(){
 applyPort();if(G.mode==='title'){drawTitle();syncButtons();syncUI();return}
 if(dbg.bgOff){l.fillStyle='#4a4a50';l.fillRect(0,0,LW,LH)}else drawBG();
 if(G.mode==='tut'&&TUT[G.tut.i].key==='pro'){l.fillStyle='rgba(70,0,18,.38)';l.fillRect(0,0,LW,LH)}
 if(G.act&&G.act.n===2&&!HERO.on()&&SPELL[G.act.lv]==='ひかり'&&G.act.t<magT(G.act.lv)+16){l.fillStyle='rgba(6,3,18,.55)';l.fillRect(0,0,LW,LH)}
 if(HERO.on())HERO.spellBack();/* ほのお：部屋が上から暖かく沈む（T083） */
 if(G.state==='ko'&&G.stop>0){l.fillStyle='rgba(8,2,6,.6)';l.fillRect(0,0,LW,LH)}
 const IA=(G.iai||G.xs)&&G.stop>0&&G.state!=='ko'&&!G.uk;if(IA){l.fillStyle='rgba(4,2,12,.7)';l.fillRect(0,0,LW,LH)}
 if(G.uk){const t=G.uk.t;l.fillStyle=`rgba(3,1,8,${t<UK.CUT?.86:t<UK.HIT?.72:t<UK.END-6?.5:.25})`;l.fillRect(0,0,LW,LH)}
 RIG.dmBack();/* くらやみのまほう（T111） */drawHole();RIG.l2Back();seeThru(dbg.foeSee,()=>floorClip(()=>{drawEnemy();drawLordKo()}));drawSlamShadow();seeThru(dbg.heroSee,drawHero);{const a=typeof STAGE2==='object'?STAGE2.frontA():0;/* 誓いの間の暗転：騎士と主人公も闇に溶ける（T196）。暗い穴は闇の上に残す */if(a>0){l.fillStyle=`rgba(2,1,2,${a.toFixed(3)})`;l.fillRect(0,0,LW,LH);if(G.state==='hole'){l.globalAlpha=a;drawHole();l.globalAlpha=1}}}if(!dbg.fxOff){if(G.ko)RIG.koFx(G.en);else RIG.front(G.en);/* 撃破の芯は敵の拡大（うそつきの影の1.25倍）の外で、光と粒として描く */drawFX();drawIai();drawUK();drawXSlash();drawWhis();drawRally();drawUKV();drawRlFx()}
 if(G.state==='enter'&&G.enter&&!G.enter.rig&&G.enter.t<70){l.fillStyle=`rgba(0,0,0,${Math.max(0,.92-G.enter.t/70*.92).toFixed(3)})`;l.fillRect(0,0,LW,LH)}
 const KC=G.state==='ko'&&G.t<=koZoomEnd()?G.ko.cam:IA?{z:S*1.4,fx:(HX+EX)/2,fy:FLOOR-30}:null,z=KC?KC.z:S,w=960/z,h=540/z;
 const x0=KC?Math.max(0,Math.min(LW-w,Math.round(KC.fx-w/2))):0,y0=KC?Math.max(0,Math.min(LH-h,Math.round(KC.fy-h/2))):0;
 const cz=z===S?{x0:0,y0:0,z}:{x0,y0,z};G.cam=cz;
 const q=v=>Math.round(v/z)*z,sx=q((Math.random()*2-1)*G.shk),sy=q((Math.random()*2-1)*G.shk*.6);
 c.imageSmoothingEnabled=false;c.fillStyle='#000';c.fillRect(0,0,960,540);
 c.drawImage(L,cz.x0,cz.y0,w,h,sx,sy,960,540);
 if(!dbg.fxOff)drawKime(c,{x0:cz.x0-sx/cz.z,y0:cz.y0-sy/cz.z,z:cz.z});
 if(!dbg.uiOff){drawTexts();drawHUD();drawClearTitle(c)}
 const fc=flNow();if(fc&&CFG.flash>0){c.globalAlpha=(RM?.25:.55)*CFG.flash/100;c.fillStyle=fc;c.fillRect(0,0,960,540);c.globalAlpha=1}
 if(G.state==='blown'&&G.t>78){c.globalAlpha=Math.min(1,(G.t-78)/34);c.fillStyle='#000';c.fillRect(0,0,960,540);c.globalAlpha=1}
 if(G.fadeIn>0){G.fadeIn--;c.globalAlpha=G.fadeIn/40;c.fillStyle='#000';c.fillRect(0,0,960,540);c.globalAlpha=1}
 if(G.banner&&++G.banner.t>150)G.banner=null;
 if(G.banner&&!dbg.uiOff){const a=Math.min(1,G.banner.t/15,(150-G.banner.t)/25);c.globalAlpha=Math.max(0,a);c.textAlign='center';c.font=`${Math.round(32*Math.min(UIS,1.6))}px ${FONT}`;c.lineWidth=8;c.strokeStyle='#120509';c.strokeText(G.banner.s,480,230);c.fillStyle='#fff3b0';c.fillText(G.banner.s,480,230);c.globalAlpha=1;c.textAlign='left'}
 if(dbg.stop){c.globalAlpha=1;c.textAlign='left';c.font=`16px ${FONT}`;c.lineWidth=4;c.strokeStyle='#000';const s=`止めている　. で1F進める　${G.anim}F　${G.state}`;c.strokeText(s,10,528);c.fillStyle='#ffe066';c.fillText(s,10,528)}
 syncButtons();syncUI();
}
let lastKey='';
function syncButtons(){
 const h=G.hero,st=MENU?'menu':G.state,key=st+h.mk+h.pot+(h.psn||0)+(G.en&&G.en.stance)+(G.en&&G.en.guardUp)+(G.en&&G.en.swarm?aliveN():0)+'d'+(G.floorD||0)+G.sel+(G.psel||0)+META.lv+META.soul+G.mode+(G.tut?G.tut.i:'')+(G.tsel||0);if(key===lastKey)return;lastKey=key;
 $('skipTut').style.display=G.mode==='tut'?'':'none';$('menuBtn').style.display=G.mode==='title'?'none':'';
 if(st==='pick'){[1,2,3].forEach(n=>{const b=$('c'+n),u=G.opts[n-1];b.disabled=!u;b.textContent=u?u.name:'';b.classList.toggle('on',G.psel===n-1)})}
 else{$('c1').textContent=CMDN[1];$('c3').textContent=CMDN[3];
 for(const n of [1,2,3]){const b=$('c'+n);b.disabled=st!=='cmd'||!usable(n);b.classList.toggle('on',st==='cmd'&&G.sel===n);b.setAttribute('aria-pressed',st==='cmd'&&G.sel===n)}
 $('c2').textContent=cmdName(2);[1,2,3].forEach(n=>{const t=st==='cmd'?cmdTag(n):null;if(t)$('c'+n).textContent+=' '+t.s.split(' ')[0]})}
 if(st==='menu'||st==='title'){[1,2,3].forEach(n=>{$('c'+n).disabled=true;$('c'+n).classList.remove('on')});$('def').textContent='A：決定';return}
 $('def').textContent='A：'+(st==='blown'?'…':st==='cmd'?cmdName(G.sel):st==='hero'?(G.act&&G.act.n===1?'追撃':'…'):st==='tutok'?'次へ':st==='win'?'次へ':st==='pick'?'決定':st==='lose'?(FEAT.unlocks?'結果へ':'再挑戦'):st==='clear'?(FEAT.unlocks?'結果へ':'もう一度'):st==='result'?'次の周へ':st==='enemy'?'まもる':'…');
}

