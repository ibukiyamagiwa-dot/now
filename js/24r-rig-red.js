/* ===== 骨組み：赤の系統：赤い騎士（red、T003・T025）・本気（T024・T026）・赤い門のぬし（fallen、T035・T036）。
   共有の部分（Buf・knight・st・mixP など）と入口（render・on・tip など）は js/24r-rig.js。ここの名前は、ほかの骨組みのファイルと一つの入れ物（RIG の中）を分けあう（RIG.def で登録し、読みこみ終わりに一つにまとめる。T129）。
   ほかの骨組みのファイルの名前も使えるが、使うときはそのファイルの名前を grep で引く。 ===== */
RIG.def('red',function(){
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
 let FL_TDX=0;/* 触手が体より遅れる分（rdState の R.tlDx。画素）。描く直前に draw が入れる */
 const FALLEN=Object.assign({},RED,{cape:null,tentB:true,
  pal:{arm:'#6e1a2a',armHi:'#9a3040',armLo:'#30081a',trim:'#1a0f24',trimHi:'#3a2450',trimLo:'#0c0614',chest:'#7a1e2e',glove:'#1a0f24',under:'#22142e',underHi:'#3e2456',underLo:'#0c0614',foot:'#1a0f24',footHi:'#3a2450'},
  helm:{type:'bhorn',sides:[1],band:['#6a5020','#9a7a30'],glow:'#ff3050',dents:[[-3,-1],[1,2]],cracks:[[-2,-4],[-1.5,-3],[-2,-2],[-1.5,-1]],crackCol:'#9a5ad0',horn:'#2a2434',hornHi:'#6e6680',hornLo:'#120e18',rings:'#8a6a2a',noHoles:true,
   extra:(B,R,k,T)=>B.tube(R([.5*k,-6*k]),R([6*k,-6*k]),R([8*k,2*k+Math.sin(T*.1)*1.5]),1.5*k,.4*k,INK.col,INK.hi,INK.lo)},
  tabard:{len:11,w:5,col:'#3a0a16',hi:'#5a1424',lo:'#1e040a',edge:'#6a5020',mark:'#8a6a2a',stain:'#4e2c70'},
  chest:(B,R,k,T,Q)=>{const c=R([0,-9*k]),o=Q&&Q.door||0;if(o>0){/* 胸の口（f_maw）：扉が開いて、歯と赤い目 */B.disc(c[0],c[1],3.6*k,'#0a0306',null,null);for(let i=-3;i<=3;i+=2){B.set(c[0]+i*k,c[1]-3*k,'#e8e0d0',2);B.set(c[0]+i*k,c[1]+3*k,'#e8e0d0',2)}B.disc(c[0],c[1],1.6*k,'#ff3050','#ffb0a0','#a01030');
   for(const sd of[-1,1]){const h=R([sd*3.5*k,-9*k]),ex=h[0]+sd*o*3.5*k;B.poly([[h[0],h[1]-3.5*k],[ex,h[1]-4.5*k],[ex,h[1]+4.5*k],[h[0],h[1]+3.5*k]],'#6e1a2a','#9a3040','#30081a')}return}B.disc(c[0],c[1],3.2*k,'#8a6a20','#b8902a','#4a3414');B.disc(c[0],c[1],1.6*k,'#140a10',null,null);B.set(c[0],c[1],'#ff3050',2);crk(B,[[c[0]-3*k,c[1]-2*k],[c[0]-1*k,c[1]],[c[0]-2*k,c[1]+3*k]],'#140a10');veins(B,c,k,T,5,'#4e2c70','#9a5ad0')},
  aura:{r:3,c1:'#3a1430',c2:'#22102a',rim:'#c04070'},
  behind:(B,J,T,Q)=>{const k=J.k;for(let i=0;i<4;i++){const r=add(J.shB,[(1+i)*k,(1+i)*k]),w=Math.sin(T*.07+i*1.3)*3,d=FL_TDX*(.55+i*.12);tentacle(B,r,[r[0]+(6+i*2)*k+w+d*.5,r[1]+12*k],[r[0]+(4+i*3)*k+w*1.6+d,r[1]+(24-i*2)*k],1.8*k,.5*k,i===1)}
   /* 背中の触手（f_back。暗い門のぬしと同じ形）：休んでいる・引いているものはキャンバス、のびているものは画面（flFx） */
   if(Q&&Q.ten){J.bk=[];for(let i=0;i<3;i++){const ex=Math.max(-1,Math.min(1,Q.ten[i]||0)),r=l2Root(J,i);J.bk.push({r,ex});if(ex>0)continue;const tp=l2Tip(J,i,ex,T),md=[r[0]+(13+i*2)*k,r[1]-(6-i*4)*k];tentacle(B,r,md,tp,2.1*k,.6*k,false);B.set(...tp.map(Math.round),Q.eyeOn&&Q.eyeOn[i]?'#ffffff':INK.eye,2)}}},
  mid:(B,J,T)=>{const k=J.k;crk(B,[add(J.sc,[-4*k,1*k]),add(J.sc,[-2*k,4*k]),add(J.sc,[-3*k,8*k])],INK.eye);crk(B,[add(J.kneeF,[-1*k,1*k]),add(J.kneeF,[0,4*k])],INK.eye);crk(B,[add(J.shF,[-2*k,-1*k]),add(J.shF,[0,2*k]),add(J.shF,[-1*k,4*k])],INK.eye);smoke(B,J.sc[0]+2,J.sc[1]-4,T,9,'#5e3a88');mail(B,J,'#22142e','#4e2c70')},
  front:(B,J,T)=>{redDetail(B,J,'#6a5020','#9a7a30');drips(B,add(J.elF,[0,1*J.k]),J.k,T,2,INK.col)}});
 /* 立ち絵（f_idle）：赤い騎士の正眼のまま、切っ先は動かない。ときどき体ごと「ずれる」（moves.js の glitch）。息も握り直しもない */
 const FLI=Object.assign({},PDEF,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2.0,ff:-9,fb:7,cr:1.5,door:0});
 function flPP(Q,t){Q=Object.assign({},Q);const g=(t*7919)%97;if(g<6){Q.x=(Q.x||0)+(g%2?2:-2);Q.hd=(Q.hd||0)+.25}return Q}
 /* ---- 赤い門のぬし 第二形態（design/v2/specs.js の SPEC.fallen2。T036）：中身のない鎧。ひとまわり大きい（k=1.35） ----
    両方の角、割れの多い兜、後ろの腕が触手、背中の触手が門のアーチをつくる（彼自身が門になった。輪の内側は門の向こう、輪の目が赤く光る）、
    胸の板の隙間から核の赤、胸と腰から煙、紫の筋、強いオーラ。足元の水面には、のまれる前の赤い騎士が同じ構えで映る（rdFx の flReflect） */
 function f2Arch(B,J,T,tilt=0,sh=0){const k=J.k,c=add(J.sc,[4*k,-4*k]),R0=19*k,pv=add(c,[-R0,R0*.9]),TR=p=>tilt?add(pv,rot([p[0]-pv[0],p[1]-pv[1]],-tilt)):p;/* tilt（f2_close）：付け根を軸に、門ごと前へ倒れる */
  if(!tilt)for(let y=-R0;y<=R0*.9;y++)for(let x=-R0;x<=R0;x++){const d=Math.hypot(x,Math.min(0,y));if(d<R0-2&&((x+y)&1)===0)B.set(c[0]+x,c[1]+y,'#120a1c',6)}
  const pts=[TR(add(c,[-R0,R0*.9]))];for(let i=0;i<=24;i++){const a=Math.PI+i/24*Math.PI;pts.push(TR(add(c,dir(a,R0))))}pts.push(TR(add(c,[R0,R0*.9])));
  if(tilt)B.poly(pts,'#1a0f28','#3a1a5a','#0a0614',6);/* 倒れてくる門の内側：門の向こうの暗がり */
  for(let i=0;i+1<pts.length;i++)B.thick(pts[i],pts[i+1],2.2*k,INK.col,INK.hi,INK.lo);
  for(let i=1;i<pts.length-1;i+=3){const p=pts[i],o=dir(Math.atan2(p[1]-c[1],p[0]-c[0])-tilt+Math.sin(T*.06+i)*.4,7*k*(1-.75*sh));tentacle(B,p,add(p,[o[0]*.6-1,o[1]*.6]),add(p,o),1.3*k,.4*k,false)}/* sh（f2_mhurt。T187）：アーチの触手が受け止めに少し前へ出て（負）、光をよけて縮む（正） */
  for(let i=2;i<pts.length-1;i+=4)B.set(...pts[i].map(Math.round),((T/7|0)+i)%5?INK.eye2:'#140a10',2)}
 const FALLEN2=Object.assign({},RED,{k:1.35,cape:null,tabard:null,tentB:true,
  pal:{arm:'#5a1424',armHi:'#8a2838',armLo:'#2a0614',trim:'#1a0f24',trimHi:'#3a2450',trimLo:'#0c0614',chest:'#1a0f24',glove:'#22142e',under:'#1a0f24',underHi:'#4e2c70',underLo:'#0a0510',foot:'#1a0f24',footHi:'#3a2450'},
  helm:{type:'bhorn',band:['#4a3414','#6a5020'],glow:'#ff3050',dents:[],cracks:[[-2,-4],[-1.5,-3],[-2,-2],[2,-4],[2.5,-3]],crackCol:'#c080ff',horn:'#2a2434',hornHi:'#6e6680',hornLo:'#120e18',rings:'#6a4a14',noHoles:true},
  behind:(B,J,T,Q)=>f2Arch(B,J,T,(Q&&Q.archTilt)||0,(Q&&Q.archShrink)||0),
  chest:(B,R,k,T,Q)=>{const c=R([0,-9*k]),cs=1+((Q&&Q.core)||0);B.disc(c[0],c[1],2.2*k*cs,'#ff3050','#ffb0a0','#a01030');B.set(c[0],c[1],'#ffffff',2);for(const sd of[-1,1])B.poly([R([sd*1.8*k,-13*k]),R([sd*6*k,-13*k]),R([sd*5*k,-6*k]),R([sd*1.8*k,-7*k])],'#5a1424','#8a2838','#2a0614')},
  mid:(B,J,T)=>{smoke(B,J.sc[0],J.sc[1]-6,T,10,'#7a4ab0');smoke(B,J.hip[0],J.hip[1],T+9,8,'#7a4ab0');veins(B,add(J.sc,[0,5*J.k]),J.k,T,6,'#6a3a90','#c080ff')},
  front:null,archL:22,aura:{r:4,c1:'#46205e',c2:'#2a1238',rim:'#ff4a8a'}});
 /* 立ち絵（f2_idle）：ゆっくり腰が上下する（cr 2↔3、120Fで一往復）。ずれはない */
 const F2I=Object.assign({},PDEF,{ua:1.95,fa:2.7,sw:3.5,ua2:1.2,fa2:1.8,ff:-9,fb:7,cr:2,lean:.05,core:0,archTilt:0});
 const f2Idle=t=>Object.assign({},F2I,{cr:2.5-Math.cos(t*TAU/120)*.5});
 /* 派生の立ち絵（moves.js の f_kneel・f2_look）。門のぬしの l_plant と同じく、最初の番までの立ち姿（2026-12-16 Ibuki「全ておすすめで」。T206） */
 const FKNEEL=t=>{const u=.5-.5*Math.cos(t*TAU/120);return Object.assign({},FLI,{kn:1,ua:2.3,fa:1.4,sw:1.57,lean:.35+.05*u,hd:.3+.05*u})};
 const F2LOOK=t=>{const u=.5-.5*Math.cos(t*TAU/120);return Object.assign({},F2I,{ua:2.3,fa:1.4,sw:1.7,hd:.9+.05*u,lean:.45+.03*u,cr:3+.5*u})};
 /* 水面の映り姿（moves.js の reflection）：のまれる前の赤い騎士が、本体と同じ構えで映る。足元から下へ半分の高さに、ゆらいで、市松に間引いて暗く。
    dx＝水の中で前へ出る分（映り姿の居合）、S＝姿（居合の一閃は本気の姿） */
 function flReflect(e,x,y,posture,dx=0,S=RED){const B=new Buf(RDW,RDH);knight(B,ROX,RDH,S,posture,G.anim);B.outline();const t=G.anim;
  for(let yy=0;yy<RDH;yy++)for(let xx=0;xx<RDW;xx++){const c=B.c[yy*RDW+xx];if(!c)continue;const sy=y+2+Math.round((RDH-yy)*.5),sx=Math.round(x+dx-ROX+xx+Math.sin(sy*.5+t*.12));if((sx+sy)%2===0)px(sx,sy,mixC(c,'#0c0a14',.45))}}
 /* 水面の点：映り姿の姿勢 Q の骨組みの点（pick）が、画面のどこに映るか（下は画面の中まで） */
 function reflPt(x,y,Q,pick){const J=joints(ROX,RDH,RED,Q),p=pick(J);return{x:Math.round(x-ROX+p[0]),y:Math.min(y+18,y+2+Math.round((RDH-p[1])*.5))}}
 /* 映り姿の姿勢：水面の先読み（wmirror）は本体より先に動く。映り姿の居合（wreflect）は当たりで本気の居合を抜く */
 function f2Mirror(e,x,y,R){const Q=R.posture,seg=R.fl&&R.fl.seg;
  if(seg==='wmirror')return flReflect(e,x,y,rdAt(F2MV.mirror.k,R.fl.tt+P.ldFal2Mirror));
  if(seg==='wreflect'){const s=(G.strikes||[]).find(s=>s.mv==='riai'),d=s?G.et-s.impact:-1;if(d>=0&&d<18){const dx=-50*(ENX(e)-HX)/66;flReflect(e,x,y,Object.assign({},F2I,{ua:3.1,fa:3,sw:.15,sheath:0,lean:.2,cr:5}),dx,RED2);
     if(d<8)for(let i=0;i<LW;i++)if((i+G.et)%9<6)px(i,Math.min(LH-1,y+6),'#ffffff');return}}
  if(R.key==='lose'){flReflect(e,x,y,rdRlSet(false).lastH);return}if(R.key==='bored'){f2BoredRefl(e,x,y,Q);return}if(R.key==='ko'){if(gtKoT(R)<170)flReflect(e,x,y,R2LAST,0,rdEye(RED2,1));return}
  if(R.key==='mhurt'&&R.mh){flReflect(e,x,y,rdAt([[0,RKA_],[RD_MS+40,RKA_],[RD_MS+80,F2I,'io'],[RD_MH_LEN,F2I]],G.anim-R.mh.at,F2I));return}/* まほうのやられ（f2_mhurt）：映り姿は構えたまま崩れず、本体が立ち絵へ戻るのと同じ割合で戻る */
  if(R.key==='brk'||R.hurt.some(h=>G.anim-h.at<40)){flReflect(e,x,y,f2Idle(G.anim));return}/* ブレイクと斬られでは、映り姿は崩れず揺れない（f2_brk・f2_hurt）。弾かれるところまでは本体と連動（f2_pry） *//* 打ち返しを受けたあと：本体は片ひざ、映り姿だけは振り抜いた残心のまま（f2_q_last） */
  flReflect(e,x,y,Q)}
 const isFL=e=>!!e&&e.key==='fallen';
 /* 膝をつく（撃破は T040）・ブレイク（parried.js の R_BRK：切っ先が床まで落ち、肩でとても速く息をし、ときどき柄を握り直して上げようとして上がらない。崩れ方は T030） */
 const RKN=Object.assign({},RI,{kn:1,lean:.3,ua:2.2,fa:1.3,sw:1.57,ua2:2,fa2:1.4,hd:.4});
 const RBRK=t=>{const b=Math.sin(t*TAU/P.posRedBrkBr),g=t%48<8?Math.sin((t%48)/8*Math.PI):0;return Object.assign({},RI,{x:2,ua:1.85+g*.3,fa:1.8+g*.35,sw:2.45,ua2:1.75+g*.3,fa2:1.7+g*.35,lean:.08,hd:.5,cr:4.6+b*1.1})};
 /* ブレイク（parried.js の R2_BRK・kBrk('fallen'・'fallen2')）：本気は切っ先が下段に落ちて肩で速く息（35F）、赤い門のぬしは切っ先が落ちて頭が垂れ、第二形態も同じ（映り姿は崩れない。f2Mirror）。剣先は床の上（rdLift）。T030 */
 const R2BRK=t=>{const b=Math.sin(t*TAU/P.posRed2BrkBr);return Object.assign({},R2G,{x:2,ua:1.95,fa:1.9,sw:2.6,ua2:1.8,fa2:1.8,cr:2.4+b*1.1,lean:.3+b*.04,hd:.38+b*.05,ff:-8,fb:7})};
 const FBRK=(t,F)=>{const b=Math.sin(t*TAU/90);return Object.assign({},F,{x:2,ua:1.5,fa:1.7,sw:2.3+Math.sin(t*.05)*.05,ua2:1.4,fa2:1.6,lean:.22+b*.03,hd:.42+b*.05,cr:(F.cr||0)+2+b*.9})};
 const rdBrk=(e,t)=>isFL(e)?FBRK(t,e.p2?F2I:FLI):e.rage?R2BRK(t):RBRK(t);
 /* パリィされ（parried.js の knightKit。red＝{two,big:1.3}・突きは{two,lurch:1.6}、本気＝{two,retract,still,big:.3}、赤い門のぬし＝{two}）：小＝刃がはね上がる／大＝体ごとのけぞる。突きは勢いあまって前へ泳ぐ（本気は泳がず腕ごと引き戻す）。触手の腕（arm）は縮んで逃げ、腕ごと後ろへはじかれる（TENT_B）。T030 */
 function rdKit(c,kind,th,Z){const L=c.lurch==null?1:c.lurch,Gb=c.big==null?1:c.big,T={},d3=(a,b,s)=>{T.ua=Z.ua+a;T.fa=Z.fa+b;T.sw=Z.sw+s;if(c.two&&Z.ua2!=null){T.ua2=Z.ua2+a;T.fa2=Z.fa2+b}},x=Z.x||0,ln=Z.lean||0;
  if(!th){if(kind==='s'){if(c.still){d3(.45,.9,1.2);return Object.assign(T,{lean:ln-.03})}d3(.55,1.2,1.9);return Object.assign(T,{x:x+3,lean:ln-.2,hd:-.15})}
   d3(.75,1.25,1.55);return Object.assign(T,{x:x+3*Gb,ff:(Z.ff==null?-9:Z.ff)+4,fb:(Z.fb==null?7:Z.fb)-2,lean:ln-.25*Gb,hd:-.25*Gb})}
  if(c.retract){if(kind==='s'){d3(-.25,-.35,.45);return Object.assign(T,{x:x+2,lean:ln-.05})}d3(-.35,-.5,.8);return Object.assign(T,{x:x+3,ff:(Z.ff==null?-9:Z.ff)+3,lean:ln-.08})}
  if(kind==='s'){d3(0,.3,.7);return Object.assign(T,{x:x-1.5*L,lean:Math.min(.6,ln+.2*L)})}
  d3(.2,.5,1.2);return Object.assign(T,{x:x-3*L,lean:Math.min(.55,ln+.3*L),hd:.25,ff:(Z.ff==null?-7:Z.ff)-2*L,cr:2.5})}
 function rdPry(e,kind,s,Q){const Z=Object.assign({},RI,Q);if(s.mv==='arm')return{ua2:.5,fa2:.2,x:(Z.x||0)+9,lean:-.35,hd:-.3,cr:1.5};
  const df=Math.abs(Z.sw-Z.fa)%TAU,th=s.mv==='thr'||Math.min(df,TAU-df)<.35,c=isFL(e)?{two:1}:e.rage?{two:1,retract:1,still:1,big:.3}:th?{two:1,lurch:1.6}:{two:1,big:1.3};
  return{T:rdKit(c,kind,th,Z),th}}
 /* やられ（hurt.js の r_hurt・r2_hurt・f_hurt・f2_hurt）とブレイク中のやられ（parried.js の *_rec）：一太刀目と二太刀目（two）の押され方。d＝戻る速さ。j＝ずれる（赤い門のぬし）。brk は斬られた時にブレイク中だったか。T030 */
 function rdHurt(e,h){const B=h.two,b=h.brk;
  if(isFL(e)){if(b)return B?{d:8,o:{x:5,lean:-.15,hd:-.25}}:{d:6,o:{x:3,lean:-.1}};
   if(e.p2)return B?{d:9,o:{x:5,lean:-.22,cr:1.5},j:1}:{d:6,o:{x:3,lean:-.15},j:1};return B?{d:8,o:{x:5,lean:-.2},j:1}:{d:6,o:{x:3,lean:-.15},j:1}}
  if(e.rage){if(b)return B?{d:8,o:{x:4,lean:-.14,hd:-.2}}:{d:6,o:{x:2.5,lean:-.1}};return B?{d:5,o:{x:2.2,lean:-.07}}:{d:4,o:{x:1.2,lean:-.05}}}
  if(b)return B?{d:9,o:{x:7,lean:-.22,hd:-.35}}:{d:7,o:{x:4,lean:-.15,hd:-.25}};
  return B?{d:8,o:{x:9,lean:-.38,hd:-.35}}:{d:6,o:{x:5,lean:-.28,hd:-.3}}}
 /* 肩で息をする息（cards.js の breath）。光らない */
 function rdBreath(B,p,d,big){if(d<0||d>=18)return;const u=d/18,L=Math.round(2+d*.45*(big?1.4:1));for(let i=0;i<L;i++)for(let j=0;j<=(i>2?1:0);j++){const x=p[0]-1-i-d*.35,y=p[1]-d*.22-i*.18+(j?-1:0)+Math.sin(i*.8+d*.35)*.5;if(hs(i*7+j,d)>.35+u*.6&&((i+j+d)&1))B.set(x,y,u<.4?'#7c7480':'#5e5864',5)}}
 /* パリィされ・ブレイク・やられの、体の外に出るもの（息・土ぼこり・漏れるくらやみ・斬られたところからしみ出るくらやみ・ずれた輪郭）。光らないものだけ。T030 */
 function rdBrFx(B,J,e,R,t){const FLm=isFL(e),rg=!FLm&&e.rage,hd=J.head?add(J.head,[-4,2]):null,hl=R.hurt[R.hurt.length-1];
  for(const r of R.rx){if(r.kind!=='b')continue;const d=t-r.at-STOP;
   if(FLm){if(d>=0&&d<30&&J.sc)gtLeak(B,J.sc,t)}
   else if(rg){if(hd)rdBreath(B,hd,d-(r.th?4:8),true);if(!r.th&&d>=0&&d<14&&J.footF)for(let i=0;i<5;i++){const x=J.footF[0]+3+i*2+d*.3,y=B.h-1-((i*3+d)%3);if(hs(i,d)>.3)B.set(x,y,i%2?'#6a5a56':'#4a3c3a',5)}}
   else if(hd)rdBreath(B,hd,(t-r.at-STOP)%20,false)}
  if(R.key==='brk'){const d=t-R.at;if(FLm){if(d>=10&&J.sc)gtLeak(B,J.sc,t)}else if(hd&&d>=(rg?10:16))rdBreath(B,hd,(d-(rg?10:16))%(rg?P.posRed2BrkBr:P.posRedBrkBr),false)}
  if(FLm){for(const h of R.hurt){const d=t-h.at,c=J.sc?[J.sc[0]-4,J.sc[1]+3]:null;if(!c||h.brk)continue;
    if(h.two)gtOoze(B,c,d,12,['#0c0614','#22142e','#4e2c70']);
    if(d>=0&&d<10&&!e.p2)for(let y=RDH-46;y<RDH;y+=3)if((y+d)%7<2)for(let x=Math.round(c[0])-2;x<c[0]+26;x++)if(x>=6&&x<B.w-6&&B.t[y*B.w+x]===1&&(x+y)%2)B.set(x+6,y,'#6a1a2a',4)}
   if(hl&&hl.brk&&J.sc&&R.key==='brk')gtLeak(B,J.sc,t);return}
  if(hl&&hd&&!hl.brk){const d=t-hl.at;
   if(rg)rdBreath(B,hd,d-12,true);
   else{for(const s of[0,17,34])rdBreath(B,hd,d-16-s,false);const q=d-16;if(q>=0&&q<8&&J.footF)for(let i=0;i<5;i++)B.set(J.footF[0]-4+i*2,B.h-1-(i%2),'#5a4448',5)}}
  else if(hl&&hd&&rg&&t-hl.at<18)rdBreath(B,hd,t-hl.at,true)}
 /* 第二形態の水面の波紋（f2_hurt。斬られるたびに足元に広がる。映り姿は揺れない） */
 function flHurtRip(x,y,R){for(const h of R.hurt){const d=G.anim-h.at;if(d<0||d>=24)continue;const r=3+d*1.4;for(let i=0;i<20;i++){const a=i/20*TAU;if(Math.sin(a)>0)continue;px(Math.round(x-14+Math.cos(a)*r),y+3+Math.round(Math.sin(a)*-r*.25),'#6a6080')}}}
 /* ---- 赤い騎士の技（design/v2/moves.js の r_two・r_swap・r_three・r_combo4・r_delay・r_thrust・r_feint・r_kamae・r_counter・r_seefeint・r_zanshin・r_zanpunish。T025） ----
    キーは資料集の最後のキー（RESPACE・COMBO・YK・角度の回り道の直しを通したあと）を写したもの。c＝合図、h＝当たり、yk＝予告の握り直し（資料集のカードの時刻）。
    ゲームの撃の時刻（構え始め・予告・合図・当たり）はカードと同じなので、それを区切りにして資料集の時刻へ写す（開発パネルで間を変えても、区切りの間だけが伸び縮みする）。
    両手で叩き払う（r_parry）は、ゲームでは打ち合いの中にしか出ないので T028 で入れる */
 const RDMV=(I=>({
  two:{id:'r_two',c:[70,100],h:[98,128],yk:[22,52],k:[[0,I],[14,{ua:5.083,fa:3.383,sw:5.683,ua2:-0.6,fa2:3.483,cr:3,lean:-0.2,x:6}],[70,{ua:5.083,fa:3.383,sw:5.683,ua2:-0.6,fa2:3.483,cr:3,lean:-0.2,x:6},'lin'],[92,{ua:5.083,fa:3.383,sw:5.783,ua2:-0.6,fa2:3.483,cr:3.2,lean:-0.22,x:7}],[95,{ua:3.883,fa:3.783,sw:4.283,ua2:-2.2,fa2:3.683,x:-10,lean:0.15,cr:3},'in'],[98,{ua:2.2,fa:2,sw:2.5,ua2:-4.283,fa2:1.9,x:-40,lean:0.4,ff:-15,fb:10,cr:4.2},'in'],[102,{ua:1.6,fa:1.5,sw:2.15,ua2:-4.883,fa2:1.4,x:-44,lean:0.5,ff:-18,fb:12,cr:5.5},'out'],[107,{ua:1,fa:1.15,sw:1.65,ua2:-5.383,fa2:1.05,x:-42,lean:0.38,ff:-18,fb:12,cr:5.6},'io'],[123,{ua:1,fa:1.15,sw:1.65,ua2:-5.383,fa2:1.05,x:-42,lean:0.38,ff:-18,fb:12,cr:5.6},'lin'],[128,{ua:3.683,fa:3.333,sw:3.933,ua2:-2.75,fa2:3.233,x:-36,lean:0.05,ff:-15,fb:10,cr:3},'in'],[133,{ua:4.283,fa:4.083,sw:4.683,ua2:-2.15,fa2:3.983,x:-34,lean:-0.12,ff:-14,fb:10,cr:2.2},'out'],[156,{ua:4.283,fa:4.083,sw:4.683,ua2:-2.15,fa2:3.983,x:-34,lean:-0.1,ff:-14,fb:10,cr:2.6}],[176,{ua:2.05,fa:2.55,sw:3.35,ua2:-4.633,fa2:2.25,cr:2.6,lean:0.1,ff:-10,fb:8},'io']]},
  swap:{id:'r_swap',c:[82,124],h:[110,152],yk:[22,64],k:[[0,I],[14,{ua:1.9,fa:1.4,sw:2,lean:0.2,cr:4.2,x:2,ua2:1.7,fa2:1.3}],[82,{ua:1.9,fa:1.4,sw:2,lean:0.2,cr:4.2,x:2,ua2:1.7,fa2:1.3},'lin'],[107,{ua:1.9,fa:1.4,sw:2,lean:0.2,cr:4.2,x:2,ua2:1.7,fa2:1.3}],[110,{ua:3.533,fa:3.383,sw:3.983,lean:0.05,cr:2.6,ff:-12,fb:9,x:-44,ua2:3.333,fa2:3.283},'in'],[113,{ua:3.533,fa:3.383,sw:3.983,lean:0.05,cr:2.6,ff:-12,fb:9,x:-44,ua2:3.333,fa2:3.283}],[117,{ua:4.383,fa:4.683,sw:5.583,lean:-0.15,cr:2.5,x:-40,ua2:4.183,fa2:4.583},'out'],[149,{ua:4.383,fa:4.683,sw:5.583,lean:-0.15,cr:2.5,x:-40,ua2:4.183,fa2:4.583}],[152,{ua:1.9,fa:2.2,sw:2.65,lean:0.32,cr:3.6,ff:-13,fb:9,x:-46,ua2:1.7,fa2:2.1},'in'],[155,{ua:1.9,fa:2.2,sw:2.65,lean:0.32,cr:3.6,ff:-13,fb:9,x:-46,ua2:1.7,fa2:2.1}],[160,{ua:1.65,fa:1.95,sw:2.4,lean:0.36,cr:4,ff:-13,fb:9,x:-46,ua2:1.45,fa2:1.85},'out'],[182,{ua:1.65,fa:1.95,sw:2.4,lean:0.36,cr:4,ff:-13,fb:9,x:-46,ua2:1.45,fa2:1.85}],[200,I,'io']]},
  /* 三段突き（T275）：合図の白い光で、剣を肩の後ろへ引き絞って体を沈める（6Fで大きく、残りはゆっくり）→5F止め→突く→4F伸ばしたまま。三つ目は引きも突きも深い。高さは三回とも同じ。資料集の r_three は引きなしで、胸の前で止めたまま突く */
  tri:{id:'r_three',c:[112,148,184],h:[140,176,212],yk:[22,58,94],k:[[0,I],[14,{ua:1.2,fa:3,sw:3.14,lean:-0.14,cr:3.2,x:10,ua2:1,fa2:2.9,ff:-8,fb:7}],[112,{ua:1.2,fa:3,sw:3.14,lean:-0.14,cr:3.2,x:10,ua2:1,fa2:2.9,ff:-8,fb:7},'lin'],[118,{ua:0.01,fa:2.3,sw:3.14,lean:-0.252,cr:3.9,x:14.2,ua2:0.65,fa2:3.11,ff:-7.3,fb:9.8},'out'],[132,{ua:-0.5,fa:2,sw:3.14,lean:-0.3,cr:4.2,x:16,ua2:0.5,fa2:3.2,ff:-7,fb:11},'io'],[137,{ua:-0.5,fa:2,sw:3.14,lean:-0.3,cr:4.2,x:16,ua2:0.5,fa2:3.2,ff:-7,fb:11}],[140,{ua:3.1,fa:3.12,sw:3.14,lean:0.3,cr:3.6,x:-40,ua2:2.9,fa2:3.02,ff:-14,fb:10},'in'],[144,{ua:3.1,fa:3.12,sw:3.14,lean:0.3,cr:3.6,x:-40,ua2:2.9,fa2:3.02,ff:-14,fb:10}],[148,{ua:1.2,fa:3,sw:3.14,lean:-0.14,cr:3.2,x:-30,ua2:1,fa2:2.9,ff:-8,fb:7},'out'],[154,{ua:0.01,fa:2.3,sw:3.14,lean:-0.252,cr:3.9,x:-25.8,ua2:0.65,fa2:3.11,ff:-7.3,fb:9.8},'out'],[168,{ua:-0.5,fa:2,sw:3.14,lean:-0.3,cr:4.2,x:-24,ua2:0.5,fa2:3.2,ff:-7,fb:11},'io'],[173,{ua:-0.5,fa:2,sw:3.14,lean:-0.3,cr:4.2,x:-24,ua2:0.5,fa2:3.2,ff:-7,fb:11}],[176,{ua:3.1,fa:3.12,sw:3.14,lean:0.3,cr:3.6,x:-40,ua2:2.9,fa2:3.02,ff:-14,fb:10},'in'],[180,{ua:3.1,fa:3.12,sw:3.14,lean:0.3,cr:3.6,x:-40,ua2:2.9,fa2:3.02,ff:-14,fb:10}],[184,{ua:1.2,fa:3,sw:3.14,lean:-0.14,cr:3.2,x:-30,ua2:1,fa2:2.9,ff:-8,fb:7},'out'],[190,{ua:-0.27,fa:2.44,sw:3.14,lean:-0.294,cr:4.18,x:-23,ua2:0.51,fa2:3.18,ff:-7.3,fb:11.9},'out'],[204,{ua:-0.9,fa:2.2,sw:3.14,lean:-0.36,cr:4.6,x:-20,ua2:0.3,fa2:3.3,ff:-7,fb:14},'io'],[209,{ua:-0.9,fa:2.2,sw:3.14,lean:-0.36,cr:4.6,x:-20,ua2:0.3,fa2:3.3,ff:-7,fb:14}],[212,{ua:3.1,fa:3.12,sw:3.14,lean:0.42,cr:4.2,x:-48,ua2:2.9,fa2:3.02,ff:-18,fb:12},'in'],[216,{ua:3.1,fa:3.12,sw:3.14,lean:0.42,cr:4.2,x:-48,ua2:2.9,fa2:3.02,ff:-18,fb:12}],[222,{ua:3.1,fa:3.12,sw:3.14,lean:0.46,cr:4.2,x:-48,ua2:2.9,fa2:3.02,ff:-18,fb:12},'out'],[244,{ua:3.1,fa:3.12,sw:3.14,lean:0.46,cr:4.2,x:-48,ua2:2.9,fa2:3.02,ff:-18,fb:12}],[270,I,'io']]},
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
 function rdPlan(e){if((G.strikes||[]).some(s=>s.rally||s.crush))return rdRl(e);const all=G.strikes||[],ss=all.filter(isMain),f=all.find(s=>s.fake),kae=ss.find(s=>s.kae),mn=ss.filter(s=>!s.kae);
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
 function rdPlan2(e){if((G.strikes||[]).some(s=>s.rally||s.crush))return rdRl(e);const all=G.strikes||[],ss=all.filter(isMain),fk=all.filter(s=>s.fake).sort((a,b)=>a.cue-b.cue),kae=ss.find(s=>s.kae),mn=ss.filter(s=>!s.kae);
  if(kae&&(G.et<kae.impact+10||!mn.length))return rdOne(kae);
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

 /* ---- 赤い門のぬし（第一形態）の技（design/v2/moves.js の f_*。T027）----
    キーは資料集の最後のキー（RESPACE・COMBO・角度の回り道の直しを通したあと）を写したもの。c＝合図、h＝当たり、f＝紫の輪。足りない項目は資料集と同じく赤い門のぬしの立ち絵（FLI）から。
    g＝ときどき体ごと「ずれる」（glitch）、ns＝体は前へ出ない（触手と伸びる刃が届く）、mx＝踏みこみの倍率の上限。時刻はゲームの撃（cue・impact）から写す（rdMap）。打ち合いは T028 のあと */
 const FLMV={
  cutten:{id:'f_cutten',c:[14,58],h:[42,86],g:1,k:[[0,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2}],[10,{ua:2.15,fa:2.45,sw:3.25,ua2:.55,fa2:.15,cr:3,lean:.14,ff:-9,fb:7},'out'],[36,{ua:2.15,fa:2.45,sw:3.25,ua2:.55,fa2:.15,cr:3.5,lean:.14,ff:-9,fb:7}],[42,{ua:1.75,fa:2.05,sw:2.5,ua2:1.65,fa2:1.95,x:-44,lean:.25,ff:-12,fb:9},'in'],[45,{ua:1.75,fa:2.05,sw:2.5,ua2:1.65,fa2:1.95,x:-44,lean:.25,ff:-12,fb:9},'io'],[50,{ua:1.75,fa:2.05,sw:2.5,ua2:-.4,fa2:-.9,x:-44,lean:.25,ff:-12,fb:9}],[80,{ua:1.75,fa:2.05,sw:2.5,ua2:-.4,fa2:-.9,x:-44,lean:.25,ff:-12,fb:9},'lin'],[86,{ua:1.75,fa:2.05,sw:2.5,ua2:1.75,fa2:-3.833,x:-48,lean:.37,ff:-12,fb:9},'in'],[110,{ua:1.75,fa:2.05,sw:2.5,ua2:1.65,fa2:-4.333,x:-44,lean:.25,ff:-12,fb:9}],[150,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:-4.283}]]},
  back:{id:'f_back',c:[102,130,170],h:[130,158,198],ns:1,k:[[0,{ua:1.8,fa:2.9,sw:-1.75,ua2:1,fa2:1.4}],[240,{ua:1.8,fa:2.9,sw:-1.75,ua2:1,fa2:1.4}]]},
  arm:{id:'f_arm',c:[16],h:[44],ns:1,k:[[0,{ua:1.8,fa:2.9,sw:-1.75,ua2:1,fa2:1.4}],[16,{ua2:-.4,fa2:-.9}],[30,{ua2:-.4,fa2:-.9}],[40,{ua2:-.4,fa2:-.9},'io'],[44,{ua2:-3.283,fa2:-3.183,lean:.12,x:-4},'in'],[60,{ua2:-3.283,fa2:-3.183}],[100,{ua:1.8,fa:2.9,sw:4.533,ua2:-5.283,fa2:-4.883}]]},
  sa:{id:'f_sa',c:[14,58,104],h:[42,86,132],mx:6,k:[[0,{ua:1.8,fa:2.9,sw:-1.75,ua2:1,fa2:1.4}],[14,{ua:4.383,fa:4.683,sw:-.7,lean:-.15,cr:2.5,x:4,ua2:-2.1,fa2:-1.7},'out'],[39,{ua:4.383,fa:4.683,sw:-.7,lean:-.15,cr:2.5,x:4,ua2:-2.1,fa2:-1.7}],[42,{ua:1.9,fa:2.2,sw:-3.633,lean:.32,cr:3.6,ff:-13,fb:9,x:-12,ua2:-4.583,fa2:-4.183},'in'],[45,{ua:1.9,fa:2.2,sw:-3.633,lean:.32,cr:3.6,ff:-13,fb:9,x:-12,ua2:-4.583,fa2:-4.183}],[49,{ua:1.9,fa:1.4,sw:-4.283,lean:.2,cr:4.2,x:-10,ua2:-4.583,fa2:-4.983},'out'],[83,{ua:1.9,fa:1.4,sw:-4.283,lean:.2,cr:4.2,x:-10,ua2:-4.583,fa2:-4.983}],[86,{ua:3.533,fa:3.383,sw:-2.3,lean:.05,cr:2.6,ff:-12,fb:9,x:-14,ua2:-2.95,fa2:-3},'in'],[89,{ua:3.533,fa:3.383,sw:-2.3,lean:.05,cr:2.6,ff:-12,fb:9,x:-14,ua2:-2.95,fa2:-3}],[93,{ua:3.533,fa:3.383,sw:-2.3,lean:-.03,cr:2.6,ff:-12,fb:9,x:-14,ua2:-.4,fa2:-.9},'out'],[129,{ua:3.533,fa:3.383,sw:-2.3,lean:-.03,cr:2.6,ff:-12,fb:9,x:-14,ua2:-.4,fa2:-.9}],[132,{ua:3.533,fa:3.383,sw:-2.3,lean:.23,cr:2.6,ff:-12,fb:9,x:-18,ua2:-3.283,fa2:-3.183},'in'],[135,{ua:3.533,fa:3.383,sw:-2.3,lean:.23,cr:2.6,ff:-12,fb:9,x:-18,ua2:-3.283,fa2:-3.183}],[140,{ua:3.533,fa:3.383,sw:-2.3,lean:.23,cr:2.6,ff:-12,fb:9,x:-18,ua2:-3.283,fa2:-3.183},'out'],[162,{ua:3.533,fa:3.383,sw:-2.3,lean:.23,cr:2.6,ff:-12,fb:9,x:-18,ua2:-3.283,fa2:-3.183}],[194,{ua:1.8,fa:2.9,sw:-1.75,ua2:-5.283,fa2:-4.883},'io']]},
  reach:{id:'f_reach',c:[18],h:[46],ns:1,k:[[0,{ua:1.8,fa:2.9,sw:-1.75,ua2:1,fa2:1.4}],[16,{ua:1.04,fa:.74,sw:-3.143,ua2:1.24,fa2:.84,x:4,lean:-.15,cr:2}],[34,{ua:1.04,fa:.74,sw:-3.143,ua2:1.24,fa2:.84,x:4,lean:-.15,cr:2}],[42,{ua:1.04,fa:.74,sw:-3.143,ua2:1.24,fa2:.84,x:4,lean:-.15,cr:2},'io'],[46,{ua:3.1,fa:3.12,sw:-3.143,ua2:3,fa2:3.1,x:-4,lean:.25,cr:3,ff:-12},'in'],[62,{ua:3.1,fa:3.12,sw:-3.143,ua2:3,fa2:3.1,x:-4,lean:.25,cr:3,ff:-12}],[110,{ua:1.8,fa:2.9,sw:-1.75,ua2:1,fa2:1.4}]]},
  maw:{id:'f_maw',c:[20],h:[48],k:[[0,{ua:1.8,fa:2.9,sw:-1.75,ua2:1,fa2:1.4}],[16,{ua:1.8,fa:2.9,sw:-1.75,ua2:1,fa2:1.4,door:1.6,lean:-.2}],[36,{ua:1.8,fa:2.9,sw:-1.75,ua2:1,fa2:1.4,door:1.6,lean:-.2}],[44,{ua:1.8,fa:2.9,sw:-1.75,ua2:1,fa2:1.4,door:1.6,lean:-.2},'io'],[48,{ua:1.8,fa:2.9,sw:-1.75,ua2:1,fa2:1.4,door:1.8,lean:.4,x:-14},'in'],[56,{ua:1.8,fa:2.9,sw:-1.75,ua2:1,fa2:1.4,door:.6,lean:.4,x:-14}],[110,{ua:1.8,fa:2.9,sw:-1.75,ua2:1,fa2:1.4}]]},
  dark:{id:'f_dark',c:[],h:[70],k:[[0,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2}],[40,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2}],[56,{ua:1.95,fa:2.7,sw:3.75,ua2:1.3,fa2:2,cr:3}],[70,{ua:1.51,fa:1.81,sw:2.26,ua2:1.41,fa2:1.71,x:-44,lean:.25,ff:-12,fb:9},'in'],[75,{ua:1.58,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-44,lean:.31,ff:-12,fb:9},'out'],[90,{ua:1.58,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-44,lean:.31,ff:-12,fb:9}],[107,{ua:1.95,fa:2.7,sw:4.2,ua2:1.3,fa2:2,cr:.6},'io'],[120,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2}]]},
  dfeint:{id:'f_double',c:[70],h:[98],g:1,f:[16,42],k:[[0,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2}],[16,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2,cr:2.6,lean:.06}],[24,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2}],[42,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2,cr:2.6,lean:.06}],[50,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2}],[92,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2}],[98,{ua:1.51,fa:1.81,sw:2.26,ua2:1.41,fa2:1.71,x:-44,lean:.25,ff:-12,fb:9},'in'],[103,{ua:1.58,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-44,lean:.31,ff:-12,fb:9},'out'],[120,{ua:1.58,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-44,lean:.31,ff:-12,fb:9}],[129,{ua:1.95,fa:2.7,sw:4.2,ua2:1.3,fa2:2,cr:.6},'io'],[136,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2}]]},
  see:{id:'f_seefeint',c:[82,104],h:[110,132],g:1,k:[[0,{ua:2.05,fa:2.55,sw:3.35,ua2:1.65,fa2:2.25,cr:2.6,lean:.1,ff:-10,fb:8}],[12,{ua:2.05,fa:2.55,sw:3.35,ua2:1.65,fa2:2.25,cr:2.6,lean:.1,ff:-10,fb:8}],[18,{ua:-.5,fa:3.983,sw:5.283,ua2:-.6,fa2:3.483,cr:3,x:-6,lean:.12},'out'],[30,{ua:-.5,fa:3.983,sw:5.283,ua2:-.6,fa2:3.483,cr:3,x:-6,lean:.12}],[34,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483,cr:2}],[106,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483,cr:2}],[110,{ua:1.51,fa:1.81,sw:2.26,ua2:1.41,fa2:1.71,x:-44,lean:.25,ff:-12,fb:9},'in'],[113,{ua:1.51,fa:1.81,sw:2.26,ua2:1.41,fa2:1.71,x:-44,lean:.25,ff:-12,fb:9},'io'],[115,{ua:1.58,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-44,lean:.31,ff:-12,fb:9},'out'],[140,{ua:1.58,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-44,lean:.31,ff:-12,fb:9}],[162,{ua:2.05,fa:2.55,sw:4.05,ua2:1.65,fa2:2.25,cr:3.2,lean:.1,ff:-10,fb:8},'io'],[180,{ua:2.05,fa:2.55,sw:3.35,ua2:1.65,fa2:2.25,cr:2.6,lean:.1,ff:-10,fb:8}]]},
  counter:{id:'f_counter',c:[32],h:[60],g:1,k:[[0,{ua:-.4,fa:-.1,sw:.35,ua2:-.3,fa2:.1,cr:3.5,lean:-.05,ff:-10,fb:8}],[20,{ua:-.4,fa:-.1,sw:.35,ua2:-.3,fa2:.1,cr:3.5,lean:-.05,ff:-10,fb:8}],[26,{ua:2.6,fa:-2.65,sw:-2.2,ua2:1,fa2:2,cr:2}],[32,{ua:5.383,fa:-2.6,sw:-1.3,ua2:-.6,fa2:3.483,cr:2}],[58,{ua:5.383,fa:-2.6,sw:-1.3,ua2:-.6,fa2:3.483,cr:2}],[60,{ua:7.793,fa:-4.473,sw:-4.023,ua2:1.41,fa2:1.71,x:-44,lean:.25,ff:-12,fb:9},'in'],[65,{ua:7.863,fa:-4.603,sw:-4.233,ua2:1.48,fa2:1.58,x:-44,lean:.31,ff:-12,fb:9},'out'],[90,{ua:7.863,fa:-4.603,sw:-4.233,ua2:1.48,fa2:1.58,x:-44,lean:.31,ff:-12,fb:9}],[112,{ua:5.883,fa:-6.383,sw:-5.233,ua2:-.3,fa2:.1,cr:4.1,lean:-.05,ff:-10,fb:8},'io'],[130,{ua:5.883,fa:-6.383,sw:-5.933,ua2:-.3,fa2:.1,cr:3.5,lean:-.05,ff:-10,fb:8}]]},
  zanp:{id:'f_zanpunish',c:[12,66],h:[40,94],g:1,k:[[0,{ua:2.05,fa:2.55,sw:3.35,ua2:1.65,fa2:2.25,cr:2.6,lean:.1,ff:-10,fb:8}],[12,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483,cr:2}],[28,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483,cr:2}],[36,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483,cr:2},'io'],[40,{ua:1.387,fa:1.627,sw:2.05,ua2:1.687,fa2:1.927,x:-44,lean:.25,ff:-12,fb:9},'in'],[43,{ua:1.387,fa:1.627,sw:2.05,ua2:1.687,fa2:1.927,x:-44,lean:.25,ff:-12,fb:9},'io'],[45,{ua:1.52,fa:1.62,sw:2.05,ua2:1.82,fa2:1.92,x:-44,lean:.31,ff:-12,fb:9},'out'],[60,{ua:1.52,fa:1.62,sw:2.05,ua2:1.82,fa2:1.92,x:-44,lean:.31,ff:-12,fb:9}],[66,{ua:2,fa:3.433,sw:3.883,ua2:2.9,fa2:2.6,x:-44,lean:.25,ff:-12,fb:9}],[92,{ua:2,fa:3.433,sw:3.883,ua2:2.9,fa2:2.6,x:-44,lean:.25,ff:-12,fb:9}],[94,{ua:2.15,fa:2.45,sw:2.9,ua2:1.95,fa2:2.05,x:-48,lean:.25,ff:-12,fb:9},'in'],[120,{ua:2.15,fa:2.45,sw:2.9,ua2:1.95,fa2:2.05,x:-48,lean:.25,ff:-12,fb:9}],[146,{ua:2.05,fa:2.55,sw:3.35,ua2:1.65,fa2:2.25,cr:2.6,lean:.1,ff:-10,fb:8}]]},
  shift:{id:'f_shift',c:[14],h:[42],g:1,k:[[0,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2}],[14,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483,cr:2}],[30,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483,cr:2}],[38,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483,cr:2},'io'],[42,{ua:1.51,fa:1.81,sw:2.26,ua2:1.41,fa2:1.71,x:-44,lean:.25,ff:-12,fb:9},'in'],[47,{ua:1.58,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-44,lean:.31,ff:-12,fb:9},'out'],[70,{ua:1.58,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-44,lean:.31,ff:-12,fb:9}],[98,{ua:1.95,fa:2.7,sw:4.2,ua2:1.3,fa2:2,cr:.6},'io'],[120,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2}]]},
  twin:{id:'f_twin',c:[14,56],h:[42,84],k:[[0,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2}],[14,{ua:1.6,fa:1.9,sw:2.35,ua2:1.4,fa2:2.1,cr:3}],[40,{ua:1.6,fa:1.9,sw:2.35,ua2:1.4,fa2:2.1,cr:3}],[42,{ua:2,fa:3.433,sw:3.883,ua2:2.9,fa2:2.6,x:-44,lean:.25,ff:-12,fb:9},'in'],[45,{ua:2,fa:3.433,sw:3.883,ua2:2.9,fa2:2.6,x:-44,lean:.25,ff:-12,fb:9},'io'],[51,{ua:2,fa:3.433,sw:3.883,ua2:2.9,fa2:2.6,x:-45.75,lean:.25,ff:-12,fb:9}],[81,{ua:2,fa:3.433,sw:3.883,ua2:2.9,fa2:2.6,x:-45.75,lean:.25,ff:-12,fb:9},'lin'],[84,{ua:2,fa:3.433,sw:3.883,ua2:2.9,fa2:2.6,x:-50,lean:.37,ff:-12,fb:9}],[120,{ua:2,fa:3.433,sw:3.883,ua2:2.9,fa2:2.6,x:-46,lean:.25,ff:-12,fb:9}],[154,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2}]]},
  iai:{id:'f_iai',c:[14],h:[42],g:1,k:[[0,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2}],[10,{ua:1.7,fa:2.2,sw:null,sheath:1,cr:4.5,lean:.18}],[41,{ua:1.7,fa:2.2,sw:null,sheath:1,cr:4.5,lean:.18}],[42,{ua:3.1,fa:3,sw:6.433,ua2:.9,fa2:.6,sheath:0,x:-58,lean:.2,cr:5,ff:-14,fb:10},'snap'],[90,{ua:3.1,fa:5.983,sw:6.433,ua2:.9,fa2:.6,sheath:0,x:-58,lean:.2,cr:5,ff:-14,fb:10}],[91,{ua:1.95,fa:8.983,sw:3.5,ua2:1.3,fa2:2},'snap'],[130,{ua:1.95,fa:8.983,sw:3.5,ua2:1.3,fa2:2}]]},
  silent:{id:'f_silent',c:[],h:[62],k:[[0,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:.22,ff:-11,fb:9,sheath:0}],[8,{ua:1.7,fa:2.2,sw:3.05,ua2:1.4,fa2:2.6,cr:4,lean:.15,ff:-11,fb:8,sheath:0},'io'],[10,{ua:1.7,fa:2.2,sw:null,sheath:1,ua2:1.4,fa2:2.6,ff:-12,fb:8,cr:4.5,lean:.18,hd:.1},'snap'],[20,{ua:1.7,fa:2.2,sw:null,sheath:1,ua2:1.4,fa2:2.6,ff:-12,fb:8,cr:4.5,lean:.18,hd:.1}],[34,{ua:1.7,fa:2.2,sw:null,sheath:1,ua2:1.4,fa2:2.6,ff:-12,fb:8,cr:4.8,lean:.18,hd:.1}],[61,{ua:1.7,fa:2.2,sw:null,sheath:1,ua2:1.4,fa2:2.6,ff:-12,fb:8,cr:4.8,lean:.18,hd:.1}],[62,{ua:3.1,fa:3,sw:6.433,ua2:.9,fa2:.6,sheath:0,x:-66,lean:.2,cr:5,ff:-14,fb:10},'snap'],[110,{ua:3.1,fa:5.983,sw:6.433,ua2:.9,fa2:.6,sheath:0,x:-66,lean:.2,cr:5,ff:-14,fb:10}],[128,{ua:2.45,fa:8.133,sw:8.983,ua2:2.25,fa2:1.75,cr:4.5,lean:.22,ff:-11,fb:9,sheath:0},'io'],[160,{ua:2.45,fa:8.133,sw:8.983,ua2:2.25,fa2:1.75,cr:4.5,lean:.22,ff:-11,fb:9,sheath:0}]]},
  cage:{id:'f_cage',c:[84,104,124],h:[112,132,152],ns:1,k:[[0,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2}],[16,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2,lean:.2,cr:3}],[190,{ua:1.95,fa:2.7,sw:3.5,ua2:1.3,fa2:2,lean:.2,cr:3}]]}};
 for(const M of Object.values(FLMV))M.k=M.k.map(k=>[k[0],Object.assign({},FLI,k[1]),...k.slice(2)]);
 function rdPlanF(e){const all=G.strikes||[],ss=all.filter(isMain),fk=all.filter(s=>s.fake).sort((a,b)=>a.cue-b.cue),mn=ss.filter(s=>!s.kae),s0=mn[0];
  let id=null,A=[];const pg=tag=>(G.pings||[]).filter(p=>p.yk===tag).map(p=>p.t).sort((a,b)=>a-b);
  if(mn.length===1&&s0.counter){id='counter';A=[[s0.start,20],[s0.cue,32],[s0.impact,60]]}
  else if(s0&&s0.see){id='see';A=[[s0.start,20],[pg('tip')[0],42],[pg('arm')[0],64],[s0.cue,82],[s0.impact,110]];if(mn[1])A.push([mn[1].impact,132])}
  else if(s0&&s0.mv==='zan'){const zp=s0.zp||mn[1];if(!zp)return rdOne(s0);id='zanp';A=[[s0.cue,12],[s0.impact,40]];if(mn[1])A.push([mn[1].cue,66],[mn[1].impact,94])}
  else{const M=FLMV[e.lastMv];if(M&&e.lastMv!=='see'&&e.lastMv!=='counter'&&e.lastMv!=='zanp'&&mn.length===M.h.length){id=e.lastMv;A.push([s0.start,0]);
    fk.forEach((f,i)=>{if(M.f&&M.f[i]!=null)A.push([f.cue,M.f[i]])});
    mn.forEach((s,i)=>{if(M.c[i]!=null&&isFinite(s.cue)&&!s.nolight)A.push([s.cue,M.c[i]]);A.push([s.impact,M.h[i]])})}}
  if(!id){if(fk.length&&!mn.length&&e.lastMv==='dfeint'){id='dfeint';A=[[fk[0].start,0],...fk.map((f,i)=>[f.cue,FLMV.dfeint.f[i]])]}else{const cur=ss.find(s=>!s.done)||ss[ss.length-1];return cur?rdOne(cur):null}}
  const M=FLMV[id];return{M,seg:'f'+id,map:rdMap(A),hs:M.h}}
 /* ---- 赤い門のぬし 第二形態の技（design/v2/moves.js の f2_*。T038）----
    キーは資料集の最後のキー（RESPACE・COMBO・角度の回り道の直しを通したあと）を写したもの。c＝合図、h＝当たり、f＝紫の輪。足りない項目は立ち絵 F2I から。
    ns＝体は前へ出ない（触手・門・映り姿が届く）、st＝踏みこみの倍率を決める撃の番号（指は剣の撃）。打ち合いは T028 のあと */
 const F2MV={
  ring:{id:'f2_ring',c:[92,128,148],h:[120,156,176],ns:1,k:[[0,{}],[10,{ua2:-1.35,fa2:-.75,hd:-.28,lean:-.1,cr:1},'out'],[178,{ua2:-1.35,fa2:-.75,hd:-.28,lean:-.1,cr:1}],[198,{},'io'],[212,{}]]},
  four:{id:'f2_four',c:[12,54,96,146],h:[40,82,124,174],k:[[0,{}],[12,{ua:-.2,fa:.1,sw:.55,ua2:2.55,fa2:2.85,cr:5,lean:.2,ff:-13,fb:10},'out'],[37,{ua:-.2,fa:.1,sw:.55,ua2:2.55,fa2:2.85,cr:5,lean:.2,ff:-13,fb:10}],[39,{ua:1.9,fa:1.4,sw:2,lean:.2,cr:4.2,x:-44,ua2:1.7,fa2:1.3}],[40,{ua:3.533,fa:3.383,sw:3.983,cr:2.6,ff:-12,fb:9,x:-44,ua2:3.333,fa2:3.283},'in'],[43,{ua:3.533,fa:3.383,sw:3.983,cr:2.6,ff:-12,fb:9,x:-44,ua2:3.333,fa2:3.283}],[47,{ua:4.383,fa:4.683,sw:5.583,lean:-.15,cr:2.5,x:-40,ua2:4.183,fa2:4.583},'out'],[79,{ua:4.383,fa:4.683,sw:5.583,lean:-.15,cr:2.5,x:-40,ua2:4.183,fa2:4.583}],[82,{ua:1.9,fa:2.2,sw:2.65,lean:.32,cr:3.6,ff:-13,fb:9,x:-44,ua2:1.7,fa2:2.1},'in'],[85,{ua:1.9,fa:2.2,sw:2.65,lean:.32,cr:3.6,ff:-13,fb:9,x:-44,ua2:1.7,fa2:2.1}],[89,{ua:1.9,fa:2.2,sw:2.65,lean:.24,cr:3.6,ff:-13,fb:9,x:-44,ua2:-.4,fa2:-.9},'out'],[121,{ua:1.9,fa:2.2,sw:2.65,lean:.24,cr:3.6,ff:-13,fb:9,x:-44,ua2:-.4,fa2:-.9}],[124,{ua:1.9,fa:2.2,sw:2.65,lean:.5,cr:3.6,ff:-13,fb:9,x:-48,ua2:-3.283,fa2:-3.183},'in'],[127,{ua:1.9,fa:2.2,sw:2.65,lean:.5,cr:3.6,ff:-13,fb:9,x:-48,ua2:-3.283,fa2:-3.183}],[131,{ua:4.383,fa:4.683,sw:5.583,lean:-.15,cr:2.5,x:-44,ua2:-2.1,fa2:-1.7},'out'],[171,{ua:4.383,fa:4.683,sw:5.583,lean:-.15,cr:2.5,x:-44,ua2:-2.1,fa2:-1.7}],[174,{ua:1.9,fa:2.2,sw:2.65,lean:.32,cr:3.6,ff:-13,fb:9,x:-44,ua2:-4.583,fa2:-4.183},'in'],[177,{ua:1.9,fa:2.2,sw:2.65,lean:.32,cr:3.6,ff:-13,fb:9,x:-44,ua2:-4.583,fa2:-4.183}],[182,{ua:1.65,fa:1.95,sw:2.4,lean:.36,cr:4,ff:-13,fb:9,x:-44,ua2:-4.833,fa2:-4.433},'out'],[204,{ua:1.65,fa:1.95,sw:2.4,lean:.36,cr:4,ff:-13,fb:9,x:-44,ua2:-4.833,fa2:-4.433}],[242,{ua2:-5.083,fa2:-4.483},'io']]},
  core:{id:'f2_core',c:[20],h:[48],ns:1,k:[[0,{}],[16,{lean:-.2,cr:1}],[40,{lean:-.2,cr:1}],[44,{lean:-.2,cr:1},'io'],[48,{lean:.4,x:-10},'in'],[80,{lean:.4,x:-10}],[120,{}]]},
  close:{id:'f2_close',c:[20],h:[48],mx:12,k:[[0,{archTilt:0}],[16,{lean:-.2,archTilt:-.15}],[40,{lean:-.25,archTilt:-.2}],[44,{lean:-.25,archTilt:-.2},'io'],[48,{lean:.3,x:-8,archTilt:1.35},'in'],[80,{lean:.3,x:-8,archTilt:1.35}],[122,{archTilt:0}]]},
  mirror:{id:'f2_mirror',c:[14],h:[42],k:[[0,{}],[14,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483}],[38,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483}],[42,{ua:1.51,fa:1.81,sw:2.26,ua2:1.41,fa2:1.71,x:-44,lean:.25,ff:-12,fb:9},'in'],[47,{ua:1.58,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-44,lean:.31,ff:-12,fb:9},'out'],[70,{ua:1.58,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-44,lean:.31,ff:-12,fb:9}],[100,{sw:4.2,cr:.6},'io'],[124,{}]]},
  reflect:{id:'f2_reflect',c:[14],h:[42],ns:1,k:[[0,{}],[130,{}]]},
  dfeint:{id:'f2_dfeint',c:[70],h:[98],f:[16,42],k:[[0,{}],[16,{cr:2.6,lean:.06}],[24,{}],[42,{cr:2.6,lean:.06}],[50,{}],[70,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483}],[96,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483}],[98,{ua:1.51,fa:1.81,sw:2.26,ua2:1.41,fa2:1.71,x:-44,lean:.25,ff:-12,fb:9},'in'],[103,{ua:1.58,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-44,lean:.31,ff:-12,fb:9},'out'],[124,{ua:1.58,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-44,lean:.31,ff:-12,fb:9}],[136,{sw:4.2,cr:.6},'io'],[146,{}]]},
  silentiai:{id:'f2_silentiai',c:[],h:[42],k:[[0,{}],[14,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483}],[41,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483}],[42,{ua:1.75,fa:2.05,sw:2.5,ua2:1.65,fa2:1.95,x:-44,lean:.25,ff:-12,fb:9},'in'],[80,{ua:1.75,fa:2.05,sw:2.5,ua2:1.65,fa2:1.95,x:-44,lean:.25,ff:-12,fb:9}],[134,{}]]},
  /* 光らない核の拍（T247。2026-12-16 Ibuki「光らない核の拍　分かりにくすぎる　消す もしくは君の本気を持って完璧なモーションにして」）：
     前は14で八相に上げきって止まり、拍は胸の核がわずかにふくらむだけで、体は動かなかった。いまは拍ごとに剣が一段ずつ上がり（ふつうの構え → 4割 → 7割 → 八相）、
     上がる瞬間に胸を突き出して体ごと脈打つ。剣の高さで「いま何拍目か」が数えられ、八相に上がりきった次の拍で斬る。拍の時刻 20・32・44 は資料集の f2_silent のまま */
  pulse:{id:'f2_silent',c:[],h:[56],k:(()=>{const PU=(u,o)=>Object.assign({ua:F2I.ua+(-.9-F2I.ua)*u,fa:F2I.fa+(3.683-F2I.fa)*u,sw:F2I.sw+(4.983-F2I.sw)*u,ua2:F2I.ua2+(-.6-F2I.ua2)*u,fa2:F2I.fa2+(3.483-F2I.fa2)*u},o||{}),H={lean:-.14,cr:1.2},L=[0,.4,.72,1],K=[[0,{}]];
   [20,32,44].forEach((b,i)=>K.push([b,PU(L[i])],[b+2,PU(L[i+1],H),'out'],[b+7,PU(L[i+1]),'io']));K.push([53,PU(1)]);return K})().concat([[56,{ua:1.75,fa:2.05,sw:2.5,ua2:1.65,fa2:1.95,x:-44,lean:.25,ff:-12,fb:9},'in'],[90,{ua:1.75,fa:2.05,sw:2.5,ua2:1.65,fa2:1.95,x:-44,lean:.25,ff:-12,fb:9}],[140,{}]])},
  juji:{id:'f2_juji',c:[14,28,72],h:[42,56,100],k:[[0,{}],[10,{ua:-.3,fa:0,sw:.45,ua2:-.5,fa2:.3,cr:4,lean:-.1}],[38,{ua:-.3,fa:0,sw:.45,ua2:-.5,fa2:.3,cr:4.5,lean:-.1,x:4}],[42,{ua:-3.283,fa:3,sw:3,ua2:2.6,fa2:2.8,x:-36,lean:.25,ff:-13,fb:9,cr:4},'in'],[45.5,{ua:-2.2,fa:4.533,sw:4.983,x:-36,lean:-.05,cr:3}],[52,{ua:-2.2,fa:4.533,sw:4.983,x:-36,lean:-.05,cr:3},'io'],[56,{ua:-3.483,fa:2.5,sw:2,x:-40,lean:.35,ff:-13,fb:9,cr:5},'in'],[58,{ua:-3.483,fa:2.5,sw:2,x:-40,lean:.35,ff:-13,fb:9,cr:5}],[88,{ua:-3.483,fa:2.5,sw:2,x:-40,lean:.35,ff:-13,fb:9,cr:5},'lin'],[126,{ua:-3.483,fa:2.5,sw:2,x:-40,lean:.35,ff:-13,fb:9,cr:5}],[180,{ua:-4.333}]]},
  tsubame:{id:'f2_tsubame',c:[14,64],h:[42,92],k:[[0,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:.22,ff:-11,fb:9}],[14,{ua:4.383,fa:4.683,sw:5.583,lean:-.15,cr:2.5,x:4,ua2:4.183,fa2:4.583},'out'],[39,{ua:4.383,fa:4.683,sw:5.583,lean:-.15,cr:2.5,x:4,ua2:4.183,fa2:4.583}],[42,{ua:1.9,fa:2.2,sw:2.65,lean:.32,cr:3.6,ff:-13,fb:9,x:-46,ua2:1.7,fa2:2.1},'in'],[45,{ua:1.9,fa:2.2,sw:2.65,lean:.32,cr:3.6,ff:-13,fb:9,x:-46,ua2:1.7,fa2:2.1}],[49,{ua:1.9,fa:1.4,sw:2,lean:.2,cr:4.2,x:-44,ua2:1.7,fa2:1.3},'out'],[89,{ua:1.9,fa:1.4,sw:2,lean:.2,cr:4.2,x:-44,ua2:1.7,fa2:1.3}],[92,{ua:3.533,fa:3.383,sw:3.983,cr:2.6,ff:-12,fb:9,x:-46,ua2:3.333,fa2:3.283},'in'],[95,{ua:3.533,fa:3.383,sw:3.983,cr:2.6,ff:-12,fb:9,x:-46,ua2:3.333,fa2:3.283}],[100,{ua:4.083,fa:3.983,sw:4.533,lean:-.05,cr:2.2,ff:-12,fb:9,x:-46,ua2:3.883,fa2:3.883},'out'],[122,{ua:4.083,fa:3.983,sw:4.533,lean:-.05,cr:2.2,ff:-12,fb:9,x:-46,ua2:3.883,fa2:3.883}],[180,{ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:.22,ff:-11,fb:9},'io']]},
  fingers:{id:'f2_fingers',c:[112,126,140,184],h:[140,154,168,212],st:3,k:[[0,{}],[56,{}],[66,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483},'out'],[208,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483}],[212,{ua:1.51,fa:1.81,sw:2.26,ua2:1.41,fa2:1.71,x:-44,lean:.25,ff:-12,fb:9},'in'],[217,{ua:1.58,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-44,lean:.31,ff:-12,fb:9},'out'],[234,{ua:1.58,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-44,lean:.31,ff:-12,fb:9}],[253,{sw:4.2,cr:.6},'io'],[268,{}]]},
  counter:{id:'f2_counter',c:[32],h:[60],k:[[0,{ua:-.4,fa:-.1,sw:.35,ua2:-.3,fa2:.1,cr:3.5,lean:-.05,ff:-10,fb:8}],[20,{ua:-.4,fa:-.1,sw:.35,ua2:-.3,fa2:.1,cr:3.5,lean:-.05,ff:-10,fb:8}],[26,{ua:2.6,fa:-2.65,sw:-2.2,ua2:1,fa2:2}],[32,{ua:5.383,fa:-2.6,sw:-1.3,ua2:-.6,fa2:3.483}],[58,{ua:5.383,fa:-2.6,sw:-1.3,ua2:-.6,fa2:3.483}],[60,{ua:7.793,fa:-4.473,sw:-4.023,ua2:1.41,fa2:1.71,x:-44,lean:.25,ff:-12,fb:9},'in'],[65,{ua:7.863,fa:-4.603,sw:-4.233,ua2:1.48,fa2:1.58,x:-44,lean:.31,ff:-12,fb:9},'out'],[90,{ua:7.863,fa:-4.603,sw:-4.233,ua2:1.48,fa2:1.58,x:-44,lean:.31,ff:-12,fb:9}],[112,{ua:5.883,fa:-6.383,sw:-5.233,ua2:-.3,fa2:.1,cr:4.1,lean:-.05,ff:-10,fb:8},'io'],[130,{ua:5.883,fa:-6.383,sw:-5.933,ua2:-.3,fa2:.1,cr:3.5,lean:-.05,ff:-10,fb:8}]]},
  see:{id:'f2_seefeint',c:[34],h:[62],f:[20],k:[[0,{ua:2.05,fa:2.55,sw:3.35,ua2:1.65,fa2:2.25,cr:2.6,lean:.1,ff:-10,fb:8}],[12,{ua:2.05,fa:2.55,sw:3.35,ua2:1.65,fa2:2.25,cr:2.6,lean:.1,ff:-10,fb:8}],[18,{ua:-.5,fa:3.983,sw:5.283,ua2:-.6,fa2:3.483,cr:3,x:-6,lean:.12},'out'],[30,{ua:-.5,fa:3.983,sw:5.283,ua2:-.6,fa2:3.483,cr:3,x:-6,lean:.12}],[34,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483}],[60,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483}],[62,{ua:1.51,fa:1.81,sw:2.26,ua2:1.41,fa2:1.71,x:-44,lean:.25,ff:-12,fb:9},'in'],[67,{ua:1.58,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-44,lean:.31,ff:-12,fb:9},'out'],[92,{ua:1.58,fa:1.68,sw:2.05,ua2:1.48,fa2:1.58,x:-44,lean:.31,ff:-12,fb:9}],[114,{ua:2.05,fa:2.55,sw:4.05,ua2:1.65,fa2:2.25,cr:3.2,lean:.1,ff:-10,fb:8},'io'],[132,{ua:2.05,fa:2.55,sw:3.35,ua2:1.65,fa2:2.25,cr:2.6,lean:.1,ff:-10,fb:8}]]},
  zanp:{id:'f2_zanpunish',c:[12,66],h:[40,94],k:[[0,{ua:2.05,fa:2.55,sw:3.35,ua2:1.65,fa2:2.25,cr:2.6,lean:.1,ff:-10,fb:8}],[12,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483}],[28,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483}],[36,{ua:-.9,fa:3.683,sw:4.983,ua2:-.6,fa2:3.483},'io'],[40,{ua:1.674,fa:1.764,sw:2.05,ua2:1.974,fa2:2.065,x:-44,lean:.25,ff:-12,fb:9},'in'],[43,{ua:1.674,fa:1.764,sw:2.05,ua2:1.974,fa2:2.065,x:-44,lean:.25,ff:-12,fb:9},'io'],[45,{ua:1.808,fa:1.758,sw:2.05,ua2:2.107,fa2:2.058,x:-44,lean:.31,ff:-12,fb:9},'out'],[60,{ua:1.808,fa:1.758,sw:2.05,ua2:2.107,fa2:2.058,x:-44,lean:.31,ff:-12,fb:9}],[66,{ua:2,fa:3.433,sw:3.883,ua2:2.9,fa2:2.6,x:-44,lean:.25,ff:-12,fb:9}],[92,{ua:2,fa:3.433,sw:3.883,ua2:2.9,fa2:2.6,x:-44,lean:.25,ff:-12,fb:9}],[94,{ua:2.15,fa:2.45,sw:2.9,ua2:1.95,fa2:2.05,x:-48,lean:.25,ff:-12,fb:9},'in'],[120,{ua:2.15,fa:2.45,sw:2.9,ua2:1.95,fa2:2.05,x:-48,lean:.25,ff:-12,fb:9}],[146,{ua:2.05,fa:2.55,sw:3.35,ua2:1.65,fa2:2.25,cr:2.6,lean:.1,ff:-10,fb:8}]]}};
 for(const M of Object.values(F2MV))M.k=M.k.map(k=>[k[0],Object.assign({},F2I,k[1]),...k.slice(2)]);
 function rdPlanF2(e){const all=G.strikes||[],ss=all.filter(isMain),fk=all.filter(s=>s.fake).sort((a,b)=>a.cue-b.cue),mn=ss.filter(s=>!s.kae),s0=mn[0];
  let id=null,A=[];const pg=tag=>(G.pings||[]).filter(p=>p.yk===tag).map(p=>p.t).sort((a,b)=>a-b);
  if(mn.length===1&&s0.counter){id='counter';A=[[s0.start,20],[s0.cue,32],[s0.impact,60]]}
  else if(s0&&s0.see){id='see';A=[[fk.length?fk[fk.length-1].cue:s0.start-14,20],[s0.cue,34],[s0.impact,62]]}
  else if(s0&&s0.mv==='zan'){id='zanp';A=[[s0.cue,12],[s0.impact,40]];if(mn[1])A.push([mn[1].cue,66],[mn[1].impact,94])}
  else{const M=F2MV[e.lastMv];if(M&&e.lastMv!=='see'&&e.lastMv!=='counter'&&e.lastMv!=='zanp'&&mn.length===M.h.length){id=e.lastMv;A.push([s0.start,0]);
    fk.forEach((f,i)=>{if(M.f&&M.f[i]!=null)A.push([f.cue,M.f[i]])});
    if(id==='ring'||id==='fingers'){const D=id==='ring'?[18,54,74]:[22,36,50];pg('bk').forEach((t,i)=>{if(D[i]!=null)A.push([t,D[i]])});if(id==='fingers'&&pg('tip').length)A.push([pg('tip')[0],94])}
    if(id==='pulse')A.push([s0.impact-3*P.gapFal2Pulse,20]);
    if(id==='silentiai')A.push([s0.cue,14]);/* 映り姿の「チャキ」 */
    mn.forEach((s,i)=>{if(M.c[i]!=null&&isFinite(s.cue)&&!s.nolight)A.push([s.cue,M.c[i]]);A.push([s.impact,M.h[i]])})}}
  if(!id){if(fk.length&&!mn.length&&e.lastMv==='dfeint'){id='dfeint';A=[[fk[0].start,0],...fk.map((f,i)=>[f.cue,F2MV.dfeint.f[i]])]}else{const cur=ss.find(s=>!s.done)||ss[ss.length-1];return cur?rdOne(cur):null}}
  const M=F2MV[id];return{M,seg:'w'+id,map:rdMap(A),hs:M.h}}
 /* 光らない核の拍：胸の核が、4拍目の剣の前の3拍で、光らずにふくらむ（時刻はゲームの撃から） */
 function f2Core(){const s=(G.strikes||[]).find(s=>s.mv==='pulse'&&!s.done);let c=0;if(s)for(let k=1;k<=3;k++){const d=G.et-(s.impact-k*P.gapFal2Pulse);if(d>=0&&d<12)c=Math.max(c,(1-d/12)*(.8+.2*(3-k)))}return c}/* 拍が進むほど大きくふくらむ（T247） */
 /* ずれた斬撃・二つの高さ：のまれる前の赤い騎士の影の姿勢（資料集の pre）。s＝資料集の時刻 */
 function flShadow(L,s){if(L.seg==='fshift')return s>=20&&s<44?Object.assign({},rdAt(L.M.k,Math.min(s+8,42))):null;
  if(L.seg==='ftwin')return s>=14&&s<46?Object.assign({},FLI,s<38?R8:{ua:1.51,fa:1.81,sw:2.26,ua2:1.41,fa2:1.71,lean:.25,ff:-12,fb:9,x:-30}):null;return null}
 /* 技の姿勢：資料集の時刻 tt の姿勢に力み（息・握り直し・泳ぎ）をかける */
 /* 踏みこみ：資料集の x（前が負）は、資料集のカードの間合い（66画素）で決めた長さ。ゲームの間合いは広いので、ゲームの寄せ（slide）は重ねず、
    技ごとに一つの倍率で前への x をのばし、最初の当たりの姿勢で体のいちばん前が主人公の【門のぬしが踏みこんで止まる位置】に来るようにする（moves.js の fixPose と同じ「体は重ねない、剣は届く」） */
 const rdSp=e=>{const rc=rzC(e);if(isFL(e))return e.p2&&!(rc!=null&&rc<P.posFlSwapAt)?FALLEN2:FALLEN;if(e.rage){const rr=rc==null?null:rc-P.posRedKneel;/* r_rage の時刻は【本気の前のひざつき】のあとから */if(rr!=null&&rr<P.posFlSwapAt)return rr<30?RED:RED_NC;const u=st(e).eyeU;return u>0?rdEye(RED2,u):RED2}return RED};/* 体の大きさは姿ごと（第二形態は k=1.35） */
 const rdFront0=(Q,sw,S=RED,arch)=>{const J=joints(ROX,LDH,S,Object.assign({},Q,{x:0}));return Math.min(J.hip[0],J.sc[0],J.head[0],J.footF[0],J.kneeF[0],J.shF[0],J.elF[0],...(sw?[J.hdF[0],Q.sw!=null?J.hdF[0]+dir(Q.sw,1)[0]*W_RED.len*S.k:J.hdF[0]]:[]),...(arch&&S.archL?[J.sc[0]-(S.archL*S.k+(S.aura?S.aura.r:0))]:[]))-ROX};/* sw：剣先と手も入れる。arch：第二形態の門の輪（胸から前へ archL×k とオーラの幅）も入れる（振っていないときだけ。T134） */
 function rdStep(e,L){const Q=rdAt(L.M.k,L.hs[L.M.st||0]),xh=(Q.x||0)*rdSp(e).k;if(xh>=0)return 1;const need=(HX+P.posRedNear)-(ENX(e)+rdFront0(Q,0,rdSp(e)));return Math.max(.5,Math.min(L.M.mx||3,need/xh))}
 /* ---- くらやみのまほう（T112。moves.js の f_dmagic・f2_dmagic と _hit）。時刻は dmT() と撃から。剣を体の前の水に突き立てて両手で押さえる。
    第二形態は二撃で、二撃目の最後の3Fで本体がもう一度深く押しこむ。弾けば刃を払い上げてのけぞり、当たれば構えへ戻る ---- */
 const FDMP0={ua:3.2,fa:1.27,sw:1.87,ua2:3.25,fa2:1.27,cr:2,lean:.2};
 function rdDm(e,L,t){const z=L[L.length-1],s=L[0],T=t-s.start,h=s.impact-s.start,last=z.impact-s.start,two=L.length>1,D=dmT(),I=Object.assign({},e.p2?F2I:FLI),A=o=>Object.assign({},I,o),
  P0=A(FDMP0),P1=Object.assign({},P0,{lean:.3,cr:3}),P2=Object.assign({},P0,{lean:.4,cr:3.8}),U=Object.assign({},P0,{ua:2.6,fa:.6,ua2:2.65,fa2:.6,cr:1,lean:.05}),REC=Object.assign({},P0,{ua:1.4,fa:.3,sw:1.2,ua2:1.45,fa2:.3,lean:-.28,cr:.4,x:6}),PL=two?P2:P1,
  K=[[0,I],[5,U,'out'],[D.plant,P0,'in'],[h-4,P0],[h-1,P1,'in']];
  if(two)K.push([last-4,P1],[last-1,P2,'in']);
  if(z.done&&z.res==='parry')K.push([last,PL],[last+4,REC,'out'],[last+30,REC],[last+48,I,'io']);else K.push([last+28,PL],[last+40,U,'io'],[last+56,I,'io']);
  const Q=rdAt(K,T,I);return{T:e.p2?Q:flPP(Q,G.anim),seg:'dm',end:T>K[K.length-1][0]}}
 /* 赤い門のぬし：銀の抵抗（くらやみが九分で止まって震え、のまれていない銀が吸いこんだ光を吐き戻し、半分まで下がる。それでも満ちる）。第二形態は抵抗しない */
 const rdDmFall=()=>{const D=dmT(),A=[[D.ab[0],0],[P.preDmRsStop,P.lvDmRsFull],[P.preDmRsPush,P.lvDmRsFull],[P.preDmRsLow,P.lvDmRsLow],[D.ab[1],1]];
  return t=>{if(t<=A[0][0])return 0;for(let i=1;i<A.length;i++)if(t<=A[i][0])return lerp(A[i-1][1],A[i][1],(t-A[i-1][0])/Math.max(1,A[i][0]-A[i-1][0]));return 1}};
 function rdDmPost(B,J,e){if(e.p2){ldDmFill(B,J);return}ldDmFill(B,J,rdDmFall());const s=dmOf();if(!s||!J.tip||!J.hdF)return;const t=G.et-s.start,at=a=>[lerp(J.tip[0],J.hdF[0],a),lerp(J.tip[1],J.hdF[1],a)];
  if(t>=P.preDmRsStop&&t<P.preDmRsPush){const p=at(.15);for(let dx=-3;dx<=3;dx++)if((dx+t)&1)B.set(p[0]+dx,p[1]+((t&1)?-1:1),'#a8acb8',5)}
  const d=t-P.preDmRsPush;if(d<0||d>=8)return;for(let i=0;i<18;i++){const c=at(.55-hs(i,3)*.4),th=hs(i,4)*6.28,r=2+d*2.4;B.set(c[0]+Math.cos(th)*r,c[1]+Math.sin(th)*r*.8,i%2?'#a8acb8':'#7c8090',5)}/* 銀の粒（光らない） */
  const c=at(.4);for(let a=0;a<20;a++){const th=a/20*6.28,r=3+d*1.5;if(a%2&&d<6)B.set(c[0]+Math.cos(th)*r,c[1]+Math.sin(th)*r*.7,'#6a6470',4)}}/* 小さな「キン」の音の輪 */
 /* ---- 打ち合い（T028。moves.js の r_q_* と r2_q_*）：撃の印 s.rk（js/09-rally.js の頭の説明）で構えと当たりを選ぶ。時刻はゲームの撃から決める（門のぬし T127 と同じ作り）。
    資料集の x は踏みこんだ位置（QX＝−14）からの値なので QX を引いて持つ（踏みこみは rallyW がする）。誘いのひと振りの構えと当たり・本気の一礼だけは踏みこむ前なので、そのまま。
    赤い門のぬしは T029（いまは撃ごとに型をあてる）。参照：打ち返しを受けたあとの体は rdLose（FINALE の R・R2。次の番が来るまでそのまま） */
 const RL_QX=-14,RL_RCUT={ua:3.0,fa:2.7,sw:2.5,ua2:2.9,fa2:2.6,x:-44,lean:.25,ff:-12,fb:9},RL_RTH={ua:3.1,fa:3.12,sw:3.14,ua2:2.8,fa2:2.9,x:-40,lean:.2,ff:-13,fb:9};
 const RL_Q={ri:{ua:2.3,fa:2.2,sw:2.9,ua2:1.8,fa2:2.1,x:RL_QX,cr:2.5,lean:.08},tame:{ua:-2.7,fa:-2.5,sw:.1,ua2:-2.5,fa2:-2.3,cr:3.5,lean:-.15,x:RL_QX+4},tameH:{ua:3.0,fa:2.6,sw:2.1,ua2:2.8,fa2:2.5,x:RL_QX-8,lean:.35,ff:-12,fb:9,cr:4},
  tsu:{ua:1.2,fa:3.0,sw:3.14,ua2:1.0,fa2:2.6,x:RL_QX+4,cr:3},tsuH:Object.assign({},RL_RTH,{x:RL_QX-10}),qf:Object.assign({},R8,{x:RL_QX+2}),qfm:{ua:1.0,fa:.6,sw:1.9,ua2:.9,fa2:.6,x:RL_QX-2,lean:.15,cr:3},qcut:Object.assign({},RL_RCUT,{x:RL_QX-8}),
  hv:{ua:.4,fa:.1,sw:3.14,ua2:.5,fa2:.2,x:RL_QX+8,lean:-.25,cr:5.5},hvH:Object.assign({},RL_RTH,{x:RL_QX-12,lean:.35}),lk:{ua:2.5,fa:1.7,sw:2.65,ua2:2.3,fa2:1.6,x:RL_QX-4,lean:.42,cr:4,ff:-11,fb:9},lk2:{ua:2.3,fa:1.25,sw:2.4,ua2:2.1,fa2:1.2,x:RL_QX-6,lean:.48,cr:4.5,ff:-12,fb:9},
  sh:{ua:2.8,fa:2.8,sw:2.4,ua2:2.4,fa2:2.4,x:RL_QX+6,lean:-.2,cr:2},last:{ua:.9,fa:-.7,sw:-.6,ua2:.8,fa2:-.6,x:RL_QX+6,cr:5.5,lean:-.3},lastH:{ua:-2.5,fa:-2.2,sw:-1.1,ua2:-2.3,fa2:-2.0,x:RL_QX-10,lean:.25,cr:2},pom:{ua:2.7,fa:1.6,sw:-1.3,ua2:2.4,fa2:1.4,x:RL_QX-4,lean:.3,cr:3},kn:{kn:1,lean:.35,ua:2.2,fa:1.3,sw:1.57,ua2:2.0,fa2:1.2,x:RL_QX+6},
  /* 斬り上げ（T237）：下段＝剣先を前の床へ下げた構え → 前を通って上へ斬り上げた形。角度は前（π）を回るよう 2π をこえた値で持つ */
  lo:{ua:2.0,fa:1.6,sw:1.75,ua2:1.8,fa2:1.5,x:RL_QX+2,cr:3,lean:.05},upH:{ua:3.9,fa:4.15,sw:4.3,ua2:3.7,fa2:4.0,x:RL_QX-10,lean:.2,ff:-12,fb:9}};
 const rlMix=(a,b,u)=>{const o=Object.assign({},b);for(const k in b)if(typeof b[k]==='number'&&typeof a[k]==='number')o[k]=lerp(a[k],b[k],u);return o};
 const rlDeep=p=>Object.assign({},p,{sheath:0,cr:(p.cr||2.5)+1.3,ff:(p.ff!=null?p.ff:-6)-3,fb:(p.fb!=null?p.fb:5)+3}),rlZP=p=>Object.assign({},p,{sheath:0});
 let RL_SET=null;
 /* 構えの表：赤い騎士（rg=false）と本気（rg=true）。M＝踏みこんだ位置からの値にして、立ち絵で足りない項目をうめる。M0＝踏みこむ前（そのまま） */
 function rdRlSet(rg,fl){const ix=fl?1+fl:rg?1:0;if(RL_SET&&RL_SET[ix])return RL_SET[ix];RL_SET=RL_SET||[];const I=fl===1?FLI:fl===2?F2I:rg?R2G:RI,Q=RL_Q,M=p=>Object.assign({},I,p,{x:(p.x||0)-RL_QX}),M0=p=>Object.assign({},I,p),Z={};
  if(!rg){Z.ri=M(Q.ri);Z.open=M0(Object.assign({},R8,{x:0}));Z.openH=M0(Object.assign({},RL_RCUT,{x:-12}));Z.tame=M(Q.tame);Z.tameH=M(Q.tameH);Z.tsu=M(Q.tsu);Z.tsuH=M(Q.tsuH);Z.qf=M(Q.qf);Z.qfm=M(Q.qfm);Z.qfm2=Z.qfm;Z.qcut=M(Q.qcut);Z.hv=M(Q.hv);Z.hvH=M(Q.hvH);Z.lk=M(Q.lk);Z.lk2=M(Q.lk2);Z.sh=M(Q.sh);
   Z.last=M(Q.last);Z.lastH=M(Q.lastH);Z.lastR=M(Object.assign({},Q.lastH,{x:RL_QX-6}));Z.kn=M(Q.kn);Z.lo=M(Q.lo);Z.upH=M(Q.upH);Z.cA=Z.qf;Z.cB=M(Q.pom);Z.cW=Z.qf;Z.cH=Z.qcut;Z.sal=null}
  else{const ZRI=rlZP({ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,x:RL_QX-2,cr:4.5,lean:.22,ff:-11,fb:9}),ZTH=rlZP({ua:3.05,fa:3.0,sw:3.14,ua2:2.85,fa2:2.9,x:RL_QX-14,lean:.38,ff:-15,fb:11,cr:4});
   Z.ri=M(ZRI);Z.sal=M0(rlZP({ua:2.0,fa:.3,sw:-1.57,ua2:1.6,fa2:2.0,cr:1,x:0,lean:0,hd:.1}));Z.open=M0(rlDeep(Object.assign({},R8,{x:0})));Z.openH=M0(rlDeep(Object.assign({},RL_RCUT,{x:-12})));
   Z.tame=M(rlZP({ua:-2.95,fa:-2.95,sw:-1.57,ua2:-2.8,fa2:-2.8,cr:4,lean:.1,x:RL_QX+2,ff:-10,fb:9}));Z.tameH=M(rlDeep(Q.tameH));Z.tsu=M(ZRI);Z.tsuH=M(ZTH);Z.qf=M(rlDeep(Q.qf));Z.qfm=M(rlDeep(Q.qfm));Z.qfm2=M(rlDeep(Object.assign({},Q.qfm,{sw:2.4,fa:1.4,fa2:1.3})));Z.qcut=M(rlDeep(Q.qcut));
   Z.hv=M(rlDeep(Q.hv));Z.hvH=M(rlZP({ua:3.05,fa:3.0,sw:3.14,ua2:.35,fa2:.6,lean:.45,ff:-16,fb:12,cr:4.5,x:RL_QX-16}));Z.lk=M(rlDeep(Object.assign({},Q.lk,{lean:.48})));Z.lk2=M(rlDeep(Object.assign({},Q.lk2,{lean:.55,cr:5})));Z.sh=M(rlDeep(Q.sh));
   Z.lo=M(rlDeep(Q.lo));Z.upH=M(rlDeep(Q.upH));Z.last=Z.tame;Z.lastH=Z.hvH;Z.lastR=M(rlZP(Object.assign({},Q.kn,{ua:-2.8,fa:-2.4,sw:1.68-6.2832,ua2:-2.95,fa2:-2.5,lean:.25})));Z.kn=Z.sal;
   Z.cA=Z.qf;Z.cB=M(rlDeep(Object.assign({},Q.lk,{sw:2.3,fa:1.3,fa2:1.2,lean:.25})));Z.cW=M(rlZP({ua:1.5,fa:2.2,sw:2.55,ua2:1.35,fa2:2.1,x:RL_QX+10,cr:4.5,lean:-.05,ff:-11,fb:9}));Z.cH=M(rlDeep(Object.assign({},Q.lastH,{x:RL_QX-12})))}
  /* 突きのフェイント（r_q_tfeint・r2_q_tfeint）：構えを12画素引いて、本物の突きの3割まで突きかけて止まる */
  Z.tfW=Object.assign({},Z.tsu,{x:(Z.tsu.x||0)+12});Z.tfH=rlMix(Z.tfW,Z.tsuH,.3);
  RL_SET[ix]=Z;return Z}
 /* 撃の印ごとの構え（W）・当たり（S）・構えに入る時刻（wt。合図から）・当たりの前に構えを止める時刻（sw）・構えから当たりへの動き（z） */
 function rdRlWS(s,Z,rg){const r=s.crush?'crush':s.rk||(s.mv==='thr'?'tsume':'open');
  if(r==='open')return{W:Z.open,S:Z.openH,sw:2,wt:0};/* ふつうの合（T237）：斬り下ろし（cut）は八相から前を回って斬り下ろす。斬り上げ（cut2）は下段から前を回って斬り上げる。合ごとに上・下と入れかわるので、構え直しは小さい */if(r==='n')return s.mv==='cut2'?{W:Z.lo,S:Z.upH,sw:2,wt:0}:{W:Z.open,S:nearTo(Z.open,Z.openH),sw:2,wt:0};if(r==='tame')return{W:Z.tame,S:Z.tameH,sw:2,wt:-12};if(r==='tsume')return{W:Z.tsu,S:Z.tsuH,sw:2,wt:-2,z:rg?'snap':'in'};
  if(r==='feint')return s.mv==='cut2'?{W:Z.lo,S:Z.upH,sw:2,wt:-4}:{W:Z.open,S:nearTo(Z.open,Z.openH),sw:2,wt:-4};/* 斬りのフェイントの合も、ふつうの合と同じ斬り下ろし・斬り上げの構えから（T237） */if(r==='tfeint')return{W:Z.tfW,S:Z.tsuH,sw:2,wt:-4};if(r==='heavy')return{W:Z.hv,S:Z.hvH,sw:2,wt:-2};if(r==='last')return{W:Z.last,S:Z.lastH,sw:2,wt:-2};
  return{W:Z.open,S:Z.openH,sw:2,wt:0}}
 /* 赤い門のぬし（T029）：第一形態＝1、第二形態＝2、ほか＝0。立ち絵と構えの表は姿ごと（型は赤い騎士と同じ。moves.js の f_q_*・f2_q_*） */
 const rdFlN=e=>isFL(e)?(e.p2?2:1):0,rdRlI=e=>isFL(e)?(e.p2?F2I:FLI):e.rage?R2G:RI;
 /* 打ち合いの姿勢の区切り（絶対のゲーム時刻）。rdAtkAt が rdAt で引く */
 function rdRl(e){const fl=rdFlN(e),rg=!fl&&!!e.rage,Z=rdRlSet(rg,fl),I=rdRlI(e),ss=G.strikes.filter(isMain),fk=G.strikes.filter(s=>s.fake);
  let ks=[],prev=null,pk=null;const at=(t,p,z)=>ks.push([t,p,z]);
  ss.forEach((s,i)=>{const h=s.impact,hp=prev?prev.impact:null;
   /* くずし斬り（r_q_crush・r2_q_crush）：はね上げ、構え、赤く光って重い一撃。前の合の戻りは捨てる */
   if(s.crush){ks=ks.filter(k=>k[0]<h-46);at(h-46,Z.cA);at(h-42,Z.cB,'in');at(h-34,Z.cB);at(h-26,Z.cW,'out');at(h-2,Z.cW);at(h,Z.cH,'in');at(h+24,Z.cH);at(h+64,I,'io');prev=s;pk=Z.cH;return}
   const q0=rdRlWS(s,Z,rg),rk=s.rk||'',qK=/^(n|tame|feint)$/.test(rk)?P.rlRedCutK:/^(tsume|tfeint)$/.test(rk)?P.rlRedStanceK:null,q=i&&qK!=null?Object.assign({},q0,{W:rlMix(Z.ri,q0.W,qK)}):q0;/* 合の間の構え直しは、前の当たりの形から【赤の系統の打ち合いの構え直しの深さ】だけ（T243）。斬り下ろしの終わりから斬り上げへ、斬り上げの終わりから斬り下ろしへ、続けて振る */if(i&&pk&&/^(n|feint)$/.test(rk)&&P.rlRedFlowK<1)q.W=rlMix(nearTo(q.W,pk),q.W,P.rlRedFlowK);/* ふつう・溜めの合は【赤の系統の打ち合いの斬り下ろし・斬り上げ】で資料集の構えを見せる（T237。2026-12-16 Ibuki「下段突きみたいなのばっかりになって動きがつまらなくなっている」） *//* 合ごとの構えは誘いの構え（ri）へ寄せる（【赤の系統の打ち合いの構えの大きさ】。2026-12-14 Ibuki「動きすぎでごちゃごちゃ」）。重い合・最後・くずし・鍔迫り合いは資料集のまま */
   if(i===0)at(s.start,rg?Z.open:I);/* 本気の一礼は、出現（r_rage）には入れない（T040）。ここからは誘いの構えに入っている */
   else{at(hp+3,pk);
    /* 鍔迫り合い（r_q_lock・r2_q_lock）：かみ合ったまま押し合い、構えの前に突き放す */
    if(s.lock){at(hp+8,Z.lk,'out');at(s.start-6,Z.lk2,'io');at(s.start,Z.sh,'out')}
    /* フェイント（r_q_feint・r_q_tfeint）：紫の輪で構え、振りかけて／突きかけて止め、引き戻す。本物はその構えから */
    const f=fk.find(x=>x.cue>hp&&x.cue<h);
    /* フェイントは、本物と同じ構えのまま、剣先だけが小さくぴくりと出て（【打ち合いのフェイントの振りかけの大きさ】）、すぐ同じ構えに戻る。紫の輪は構えた剣先に残る。
       前は大きく振りかけて20F止まり、輪が宙に残った（2026-12-16 Ibuki「斬り合いの時のフェイント やっぱり動きが多くてごちゃごちゃしてる」。T210） */
    if(f){const c=f.cue,fm=p=>rlMix(Z.ri,p,P.rlRedStanceK),th=f.mv==='thr',FW=th?fm(Z.tfW):q.W,FH=rlMix(FW,th?Z.tfH:q.S,P.rlFeintTw);/* 斬りのフェイントは本物の構え（斬り下ろし・斬り上げ）のまま、その振りの向きへぴくりと出る（T237） */
     at(Math.max(hp+5,c-6),FW,'out');at(c+2,FW);at(c+2+P.rlFeintTwF,FH,'out');at(c+2+P.rlFeintTwF*3,FW,'io')}}
   at(Math.min(h-q.sw-1,Math.max(i?hp+5:s.start+2,s.cue+q.wt)),q.W,'out');at(h-q.sw,q.W);at(h,q.S,q.z||'in');prev=s;pk=q.S;
   if(i===ss.length-1){
    /* 最後のひと振り（FINALE）：弾かれたら当たりの姿勢で止まり、打ち返しで斬れてからは rdLose。当たったら戻る */
    if(s.rk==='last'&&s.res==='parry'){at(h+120,q.S)}
    else{at(h+8,q.S);at(h+30,s.rally?Z.ri:q.S,'io');at(h+56,I,'io')}}});
  ks.sort((a,b)=>a[0]-b[0]);ks=ks.filter((k,i)=>!i||k[0]>ks[i-1][0]);
  /* 区切りどうしの角度は、ひとつ前の区切りから近い回り道に言いかえる（T241）。rdAt は角度をそのまま混ぜるので、表の値が半周より離れていると、
     当たりのあと次の構えへ移るあいだに腕や剣がぐるりと一回転して見えた（2026-12-16 Ibuki「攻撃した後に実際の攻撃の構えに移行する前にモーションがぐちゃぐちゃっとなってる」） */
  for(let i=1;i<ks.length;i++)ks[i]=[ks[i][0],nearTo(ks[i-1][1],ks[i][1]),ks[i][2]];
  return{M:{k:ks.length?ks:[[0,I]],ns:1},seg:'rl',map:g=>g,hs:ss.map(s=>s.impact),base:I}}
 /* 本気になった瞬間の一礼（r2_q_open の0〜72F）：咆哮の光（22F）で礼に入り、深い構えで礼を解く。1回だけ。長さは【本気の一礼の長さ】 */
 /* 打ち返しを受けたあと（FINALE の R・R2）：よろめいて、赤い騎士は剣を立てて片ひざ（QKN）、本気は剣を床に突いてすがり、一礼（ZKN→ZSAL）。次の番が来るまでそのまま */
 function rdLose(e,R){const k=typeof rlLoseT==='function'?rlLoseT():-1;if(k<0||R.loseDone===G.rlLose)return null;if(R.loseFor!==G.rlLose){R.loseFor=G.rlLose;R.loseSS=G.strikes}
  if(G.state==='enemy'&&G.strikes!==R.loseSS){R.loseDone=G.rlLose;return null}
  const Z=rdRlSet(!!e.rage&&!isFL(e),rdFlN(e));return rdAt([[0,Z.lastH],[6,Z.lastR,'out'],[38,Z.lastR],[54,Z.kn,'io']],k,rdRlI(e))}
 function rdAtkAt(e,gt,t){if(isFL(e)){const dm=(G.strikes||[]).filter(x=>x.dmag&&!x.cx);if(dm.length)return rdDm(e,dm,gt)}const ry=isFL(e)&&(G.strikes||[]).some(s=>s.rally||s.crush),fl=isFL(e)&&!e.p2&&!ry,L=ry?rdRl(e):fl?rdPlanF(e):isFL(e)?rdPlanF2(e):e.rage?rdPlan2(e):rdPlan(e);if(!L)return null;const tt=L.map(gt),T=ry?(e.p2?rdAt(L.M.k,tt,L.base):flPP(rdAt(L.M.k,tt,L.base),t)):isFL(e)&&e.p2?rdAt(L.M.k,tt):fl?(L.M.g?flPP(rdAt(L.M.k,tt),t):rdAt(L.M.k,tt)):e.rage?rd2PP(rdAt(L.M.k,tt,L.base),t,tt,L.hs):rdPP(rdAt(L.M.k,tt),t,tt,L.sq,L.hs);let sh=fl?flShadow(L,tt):null;if(T.x<0&&L.seg!=='2iai2'){const st0=L.M.ns?1:rdStep(e,L);T.x*=st0;if(sh&&sh.x<0)sh.x*=st0;const hl=L.hs.length?L.hs[L.hs.length-1]:Infinity,bk=ease.io(cl01((tt-hl)/P.posRedBackF)),lim=((HX+P.posRedNear-ENX(e)-rdFront0(T,0,rdSp(e)))*(1-bk)+(HX+P.posRedBack-ENX(e)-rdFront0(T,1,rdSp(e)))*bk)/rdSp(e).k;/* 最後の当たりのあとは、剣先も入れて【赤い騎士が当たりのあとに下がる位置】まで下がる */if(T.x<lim)T.x=Math.min(0,lim)}/* どの姿勢でも体は止まる位置より前に出さない */if(L.seg==='2iai2')T.x=(T.x||0)*(ENX(e)-HX)/66;/* 弐の居合のすれちがい：主人公に重ならない決まりの例外。資料集のカードの間合い（66画素）との比で伸ばす */if(fl&&L.seg==='fback'){const q=l2Ten();if(q){T.ten=q.ten;T.eyeOn=q.eye}}
  if(L.seg==='wpulse')T.core=f2Core();
  return{T,seg:L.seg,sh,tt,end:tt>L.M.k[L.M.k.length-1][0]}}
 /* 剣先は床に刺さない（bannin.md。cards.js の liftTip）：刺さるぶんだけ、手首を折らずに腕ごと持ち上げる */
 function rdLift(Q,S=RED){if(Q.sw==null)return Q;Q=Object.assign({},Q);for(let n=0;n<70;n++){const J=joints(ROX,LDH,S,Q),ty=J.hdF[1]+Math.sin(Q.sw)*W_RED.len*S.k;if(ty<=LDH-1)break;const s=Math.cos(Q.sw)<0?.04:-.04;Q.ua+=s;Q.fa+=s;Q.sw+=s}return Q}
 /* パリィされ（門番と同じ二段。崩れ方は T030）：小＝剣がはね上がる／大＝体ごとのけぞる */
 function rdPry(kind){const S=rdAt(RDMV.combo4.k,200);if(kind==='s')return{ua:S.ua+.55,fa:S.fa+1.2,sw:S.sw+1.9,x:S.x+3,lean:S.lean-.2,hd:-.15};return{ua:5.0,fa:5.5,sw:5.9,x:S.x+11,lean:-.4,hd:-.35,cr:1.5}}
 /* ---- まほうのやられ（redk.js の r_mhurt・r2_mhurt。T186）：返しの構えのときにまほうを受けると（構えが崩れた）、構えだけがほどける（ブレイクにしない。ゲームのルールはいまのまま）。
    赤い騎士：引いた剣が下がり、いからせた肩のまま大きく一度息を吸って吐き、握り直して力んだ構えに戻る。本気：鞘の口の刃が光を照り返し、深く沈んで腰がくずれ、納めきれない刃が抜けて低い正眼へ戻る。顔は動かさない。
    資料集のカードの光の当たり（22F）を、ゲームで傷が入った時にそろえた。頭上のすき間・光の一筋・魔法陣は主人公のまほうの絵が描く（ほかの敵と同じ）。光は主人公のまほうの段の色 */
 const RD_MS=4,RD_MH_LEN=98,RDMCOL=[null,['#7fe3ff','#e8fbff'],['#ffe14a','#fff8d0'],['#ff9a3a','#fff3b0']]/* 段の色（1 ひかり・2 かみなり・3 ほのお） */;
 const RKA_={ua:-.4,fa:-.1,sw:.35,ua2:-.3,fa2:.1,cr:3.5,lean:-.05,ff:-10,fb:8},R2K_={ua:1.75,fa:2.3,sw:null,sheath:1,ua2:1.3,fa2:2.4,cr:5.5,lean:.25,ff:-13,fb:9,hd:.12};
 const rdPRS=p=>Object.assign({},p,{cr:(p.cr||0)+.8,hd:(p.hd||0)+.12,lean:(p.lean||0)+.04});
 const RMH=(()=>{const S=RD_MS,DROP={ua:1.3,fa:1.0,sw:.95,ua2:1.35,fa2:1.25,cr:2.2,lean:.04,hd:0,ff:-10,fb:8,x:1},INH=Object.assign({},DROP,{cr:1.4,lean:-.06,hd:-.18}),EXH=Object.assign({},DROP,{cr:2.8,lean:.1,hd:.04}),
   GRIP={ua:2.05,fa:2.55,sw:3.35,ua2:1.65,fa2:2.25,cr:3.2,lean:.16,ff:-10,fb:8},RIq={ua:2.05,fa:2.55,sw:3.35,ua2:1.65,fa2:2.25,cr:2.6,lean:.1,ff:-10,fb:8,hd:0,x:0};
  return[[0,RKA_],[S,rdPRS(RKA_),'out'],[S+6,rdPRS(RKA_)],[S+16,DROP,'in'],[S+22,DROP],[S+32,INH,'io'],[S+38,INH],[S+46,EXH,'out'],[S+60,EXH],[S+74,GRIP,'out'],[S+86,RIq,'io'],[RD_MH_LEN,RIq]]})();
 const R2MH=(()=>{const S=RD_MS,SINK=Object.assign({},R2K_,{cr:6.1,lean:.3}),BRK=Object.assign({},R2K_,{cr:4.1,lean:.1,ff:-12,fb:8,x:1}),DRAWN={ua:1.95,fa:1.75,sw:2.3,ua2:1.8,fa2:1.55,cr:3.8,lean:.1,ff:-12,fb:8,sheath:0,x:1},
   R2q={ua:2.45,fa:1.85,sw:2.7,ua2:2.25,fa2:1.75,cr:4.5,lean:.22,ff:-11,fb:9,sheath:0,x:0};
  return[[0,R2K_],[S,SINK,'out'],[S+6,SINK],[S+14,BRK,'in'],[S+36,BRK],[S+37,DRAWN,'lin'],[S+46,DRAWN],[S+82,R2q,'io'],[RD_MH_LEN,R2q]]})();
 /* 赤い門のぬし・第二形態（f_mhurt・f2_mhurt。T187）：引いた剣が下がって首が落ち、構えがほどけて立ち絵へ */
 const FMH=n=>{const S=RD_MS,DROP={ua:1.45,fa:1.15,sw:1.15,ua2:1.2,fa2:1.6,cr:2.6,lean:.12,hd:.22,ff:-10,fb:8,x:2},I=n===2?F2I:FLI;return[[0,RKA_],[S,rdPRS(RKA_),'out'],[S+6,rdPRS(RKA_)],[S+16,DROP,'in'],[S+40,DROP],[S+80,I,'io'],[RD_MH_LEN,I]]},FMH1=FMH(1),FMH2=FMH(2);
 /* まほうを構えてから光が落ちるまで：受け止めに触手が出る（光の10F前から。ゲームの当たりの時刻から数える）。返すのは出はじめからのフレーム数 */
 const rdMagPre=e=>{const a=G.act;if(!a||a.n!==2||!e.stance||e.broken)return null;const p=a.t-magT(a.lv)+10;return p>=0?p:null};
 function rdMh(M,t){const d=t-M.at,S=RD_MS;let Q=M.fl?rdAt(M.fl===2?FMH2:FMH1,d,M.fl===2?F2I:FLI):M.rg?rdAt(R2MH,d,R2G):rdAt(RMH,d);if(M.fl===1&&d>=S+40)Q=flPP(Q,t);/* 赤い門のぬしは、ほどけたあとはときどき体ごとずれる */if(d<S)Q.x=(Q.x||0)+((t&1)?1:-1)*(M.rg?.6:.8)*(1-d/S);/* 止めの震え */
  if(M.rg)Q.hd=R2K_.hd+R2K_.lean-(Q.lean||0);/* 本気は顔の向き（体の傾き＋首）を動かさない */return Q}
 const rdHsh=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
 /* 光の絵：上の輪郭だけが縁どられ、光が肩から腰へ抜ける。赤い騎士は大きく吐く息（一度だけ）、本気は鞘の口の刃の照り返し（斜めの短いきらめき） */
 function rdMagFx(B,J,e,R,t){if(!R.mh||R.key!=='mhurt'||!J.neck||!J.hip)return;const M=R.mh,d=t-M.at,c=RDMCOL[M.lv]||RDMCOL[3],k=J.k,S=RD_MS;
  if(d>=0&&d<S+2){for(let x=0;x<B.w;x++)for(let y=0;y<B.h;y++){const g=B.tag(x,y);if(g===1||g===2||g===3){B.set(x,y,d<2?'#ffffff':(x&1?c[1]:c[0]),g);break}}}
  if(M.fl)return;/* 赤い門のぬし・第二形態は、光が肩から腰へは抜けない（胸の奥だけ。flMagFx） */
  if(d>=0&&d<S+12){const a=J.neck,b=J.hip,u=d<S+2?1:1-(d-S-2)/10,Rr=(M.rg?3:3.4)*k,y0=Math.floor(a[1]-1),y1=Math.ceil(b[1]+1);
   for(let y=y0;y<=y1;y++){const q=Math.max(0,Math.min(1,(y-a[1])/(b[1]-a[1]))),mx=lerp(a[0],b[0],q)+1*k;if(d<S&&y>y0+(y1-y0)*(d+1)/S)break;
    for(let x=Math.floor(mx-Rr);x<=mx+Rr;x++){const g=B.tag(x,y);if(!B.get(x,y)||(g!==1&&g!==2))continue;const e2=Math.abs(x-mx)/(Rr+.01);if(e2<.55?rdHsh(x,y)<u*1.15:rdHsh(x,y+t)<u*(1-e2)*1.6)B.set(x,y,d<2?'#ffffff':(e2<.3?c[1]:c[0]),g)}}}
  if(!M.rg){if(J.head)rdBreath(B,add(J.head,[-4,2]),d-(S+40),true)}
  else if(d>=0&&d<6){const a=add(J.hip,[-1*k,1*k]);for(let i=0;i<4;i++)B.set(a[0]-2*k-i*1.1*k,a[1]+1*k+i*.4*k,d<2?'#ffffff':(i%2?c[1]:c[0]),2);
   if(d<4){const p=[Math.round(a[0]-3.5*k),Math.round(a[1]+1.6*k)];for(const q of[[-1,-1],[1,1],[-2,-2],[2,2]].slice(0,d<2?4:2))B.set(p[0]+q[0],p[1]+q[1],c[0],5)}}}
 /* 赤い門のぬし（f_mhurt）：触手の腕（左手）が受け止めに前へ伸びかけ、光が落ちると縁が照らされ、光をよけて縮んで引っこむ（先は光らせない：触手の先は合図の場所）。
    どちらも：胸の封印のひび（第二形態は開いた胸の扉）の奥だけが照らされ、奥の赤い目が一瞬白く光を受ける（その光が腕ごしにもれる） */
 function flMagFx(B,J,e,R,t){if(!isFL(e)||!J.hip)return;const M=R.key==='mhurt'?R.mh:null,p=R.key==='kamae'?rdMagPre(e):null;if(!M&&p==null)return;const k=J.k,S=RD_MS,d=M?t-M.at:-99,c=M?(RDMCOL[M.lv]||RDMCOL[3]):RDMCOL[1];
  if(!e.p2&&J.hdB){const L=p!=null?Math.min(1,p/6):d<2?1:Math.max(0,1-(d-2)/8);
   if(L>.05){const s=M&&d<10?1-.25*Math.min(1,d/3):1,h=J.hdB,tp=add(h,[-20*L,-7*L]),md=add(h,[-9*L,-12*L]),r0=1.5*k*s,lit=!!M&&d<6;B.tube(h,md,tp,r0+1,1.3,lit?'#2a6a80':'#6a1a3a',lit?c[0]:'#c04070',lit?'#1a3a50':'#3a1430',1);tentacle(B,h,md,tp,r0,.45,false)}}
  if(!M||d<0||d>=S+14)return;const ch=add(J.hip,rot([0,-9*k*.95],-(J.lean||0))),Rr=(e.p2?4:2.2)*k,u=d<S+4?1:1-(d-S-4)/10,cr=Math.ceil(Rr)+1;
  for(let y=-cr;y<=cr;y++)for(let x=-cr;x<=cr;x++){const qx=Math.round(ch[0]+x),qy=Math.round(ch[1]+y),cc=B.get(qx,qy);if(x*x+y*y>Rr*Rr||!cc||rdHsh(qx,qy)>u)continue;const g=B.tag(qx,qy);
   if(cc==='#140a10'||cc==='#0a0306'||cc==='#a01030')B.set(qx,qy,(x+y)&1?c[0]:c[1],g);else if(cc==='#ff3050'||cc==='#ffb0a0')B.set(qx,qy,d<2?'#ffffff':c[1],g)}
  if(!e.p2){const cl=[[ch[0]-3*k,ch[1]-2*k],[ch[0]-1*k,ch[1]],[ch[0]-2*k,ch[1]+3*k]];for(let q=0;q+1<cl.length;q++)B.line(...cl[q].map(Math.round),...cl[q+1].map(Math.round),rdHsh(q,t)<u?c[1]:'#140a10',1);/* 封印のひびの線も光る */
   if(d<S+4){const ey=[Math.round(ch[0]),Math.round(ch[1])];B.set(ey[0],ey[1],d<2?'#ffffff':c[1],5);B.set(ey[0]-1,ey[1],d<2?c[1]:c[0],5)}}/* 奥の目が一瞬白く光る */
  if(d<S+8)for(let i=0;i<(e.p2?6:9);i++){const a=rdHsh(i,3)*TAU,r=2+d*.7+rdHsh(i,5)*3;if((i+d)%3)B.set(Math.round(ch[0]+Math.cos(a)*r*1.2),Math.round(ch[1]+Math.sin(a)*r),c[0],5)}}
 /* 第二形態（f2_mhurt）：頭上の穴の口（ステージの穴の下のふち、y≒10）は、光が通るあいだだけ手前のふちの弧が照らされる（輪にはしない）。水面に光の筋が映る（画面に描く） */
 function f2MhScr(e,x,y,R,J){const M=R.mh,d=G.anim-M.at,S=RD_MS,c=RDMCOL[M.lv]||RDMCOL[3];
  if(d>=0&&d<S+8)for(let a=0;a<=24;a++){const th=.35+a/24*(Math.PI-.7),qx=Math.round(EX+Math.cos(th)*26),qy=Math.round(10+Math.sin(th)*2);if((a+G.anim)%2)px(qx,qy,d<S?c[0]:'#2a6a80')}
  if(J.head&&d>=0&&d<S+14){const hx=scr(J.head,x,y,RDW,RDH).x,u=d<S+2?1:1-(d-S-2)/12;floorPx(()=>{for(let yy=FLOOR+2;yy<LH;yy++){const xx=Math.round(hx+Math.sin(yy*.6+G.anim*.3)*1.2);if(rdHsh(xx,yy+G.anim)<u*(1-(yy-FLOOR)/(LH-FLOOR)*.5)){px(xx,yy,(yy+G.anim)&1?c[0]:c[1]);if(d<S&&(yy&1))px(xx+1,yy,c[0])}}})}}
 /* 1フレームに1回だけ姿勢を進める（pose と同じ形）。返しの構え（r_kamae）は、構えているあいだ（こちらの番と、斬りかかってくるあいだ） */
 function rdState(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;if(G.state==='roar'&&G.rlLose)R.loseDone=G.rlLose;/* 形態が変わる咆哮で打ち返しの負け方は終わり、次の形態（本気・第二形態）は立って始まる（T274） */let key,T;R.eyeU=0;R.rev=null;const rc=rzC(e),sc0=(G.state==='enter'&&G.enter&&G.enter.rig)||rc!=null?rdScene(e,R,t,rc):null;
  const has=G.strikes&&G.strikes.some(s=>isMain(s)||s.fake),gt=!has?null:G.state==='enemy'?G.et:(G.state==='cmd'||G.state==='hero')&&G.eEnd!=null?G.et+(t-G.eEnd):null,A=gt!=null&&!e.broken&&!G.ko&&!(e.stance&&G.state!=='enemy')?rdAtkAt(e,gt,t):null;R.sh=null;R.fl=null;
  {if(e.hurt>0&&!R.lhM&&G.act&&G.act.n===2&&R.stPrev&&!e.broken)R.mh={at:t,lv:G.act.lv,rg:!isFL(e)&&!!e.rage,fl:rdFlN(e)};R.lhM=e.hurt;R.stPrev=e.stance;if(R.mh&&(t-R.mh.at>=RD_MH_LEN||G.ko))R.mh=null}/* 返しの構えでまほうを受けた（T186） */
  if(G.ko&&(isFL(e)?e.p2:e.rage)){key='ko';const k=gtKoT(R),fr=R.koFrom||(R.koFrom=Object.assign({},R.prev||(isFL(e)?F2I:R2G)));/* 撃破（r2_last・f2_end。T040） */
   if(isFL(e))T=rdAt([[0,fr],[30,F2END,'out'],[320,F2END]],k,F2END);else{T=rdAt([[0,fr],[40,R2LAST,'out'],[220,R2LAST]],k,R2LAST);R.eyeU=k<60?0:Math.min(1,(k-60)/100)}}
  else if(G.ko){key='ko';const k=gtKoT(R)-6;/* 勝ちの画面へ移っても数えなおさない（T212） */T=k<10?(R.prev||rdIdle(t)):mixP(R.koFrom||(R.koFrom=Object.assign({},R.prev||RI)),RKN,ease.out(cl01((k-10)/24)))}
  else if(sc0){key=sc0[0];T=sc0[1]}
  else if(e.broken){key='brk';T=rdBrk(e,t)}
  else if(T=rdLose(e,R)){key='lose'}/* 打ち返しを受けて片ひざ（T028） */
  else if(A&&(G.state==='enemy'||!A.end)){key='atk:'+A.seg;T=A.T;R.sh=A.sh;R.fl=isFL(e)&&A.seg!=='rl'?{seg:A.seg,tt:A.tt}:null}
  else if(R.mh){key='mhurt';T=rdMh(R.mh,t)}/* まほうのやられ（r_mhurt・r2_mhurt。T186。f_mhurt・f2_mhurt。T187） */
  else if(G.bored&&G.state==='cmd'&&e===G.en&&!e.stance){key='bored';T=rdBored(e,R,G.anim-G.bored.at)}/* ひまなとき（T040） */
  else if(e.stance&&e.rage){key='kamae2';T=rd2PP(rdAt(RD2MV.kamae.k,0,R2G),t,t)}
  else if(e.stance){key='kamae';T=rdPP(rdAt(RDMV.kamae.k,0),t,t)}
  else if(isFL(e)&&e.p2&&G.state!=='enemy'&&(R.p2Tn==null?(R.p2Tn=e.tn||0,true):(e.tn||0)===R.p2Tn)){key='lookF2';T=F2LOOK(t)}/* 第二形態の最初の番まで：水面を見下ろす（f2_look。T206） */
  else if(isFL(e)&&e.p2){key='idleF2';T=f2Idle(t)}
  else if(isFL(e)&&!e.tn&&G.state!=='enemy'){key='kneelF';T=flPP(FKNEEL(t),t)}/* 赤い門のぬしの最初の番まで：剣を支えに片ひざ（f_kneel。T206） */
  else if(isFL(e)){key='idleF';T=flPP(FLI,t)}
  else if(e.rage){key='idle2';T=rd2Idle(t)}
  else{key='idle';T=rdIdle(t)}
  if(key.startsWith('atk'))R.mh=null;/* 敵の番が来たら、まほうのやられはそこで終わる */
  if(isFL(e)&&e.p2){const pr=key==='kamae'?rdMagPre(e):null,dm=key==='mhurt'?t-R.mh.at:null;/* アーチの触手（f2_mhurt）：受け止めに少し前へ出る → 光をよけていっせいに縮む → ゆっくり戻る */
   R.arSh=dm!=null?(dm<4?-.4+1.4*dm/4:dm<RD_MS+16?1:Math.max(0,1-(dm-RD_MS-16)/24)):pr!=null?-.4*Math.min(1,pr/6):(R.arSh||0)*.85}
  if(key!=='ko')R.koFrom=null;
  if(key!==R.key){const old=R.key;R.key=key;R.from=R.prev;R.at=t;
   if(key==='brk'){R.dur=16;R.ez='s'}else if(old==='brk'){R.dur=5;R.ez='back'}else if(key==='idle'||key==='idle2'||key==='idleF'||key==='idleF2'){R.dur=key==='idle2'&&old==='idle'?40:20;R.ez='io'}else if(key==='kneelF'||key==='lookF2'){R.dur=P.flStandInF;R.ez='io'}/* 最初の番までの立ち姿へは、ゆっくりひざをつく・首を垂れる（T206） */else if(key==='kamae'){R.dur=10;R.ez='io'}else if(old&&old.startsWith('atk')&&key.startsWith('atk')){R.dur=8;R.ez='io'}else{R.dur=6;R.ez='io'}}
  let posture=T;if(R.from&&t-R.at<R.dur&&key!=='ko'){const u=ease[R.ez](cl01((t-R.at)/R.dur));posture=mixP(R.from,T,u)}
  if(G.state==='enemy'&&G.strikes){const ss=G.strikes.filter(isMain),last=ss[ss.length-1];for(const s of ss){if(s.done&&s.res==='parry'&&!s.dmag&&!R.seen.has(s)){R.seen.add(s);const kind=s===last?'b':'s';const q=rdPry(e,kind,s,posture);R.rx.push({at:t-Math.max(0,G.et-s.impact),kind,th:q.th,T:q.T})}}}
  R.rx=R.rx.filter(r=>t-r.at<STOP+60);for(const r of R.rx){const w=pryW(r,t-r.at);if(w>0)posture=mixP(posture,r.T,w)}
  if(e.hurt>0&&!R.lastHurt&&!(R.mh&&R.mh.at===t)){const pv=R.hurt[R.hurt.length-1],two=!!pv&&t-pv.at<30;R.hurt.push({at:t,two,brk:two?pv.brk:!!e.broken})}R.lastHurt=e.hurt;R.hurt=R.hurt.filter(h=>t-h.at<60);
  for(const h of R.hurt){const q=rdHurt(e,h),a=kb(t-h.at,q.d),o=q.o;posture=Object.assign({},posture);for(const k in o)posture[k]=(posture[k]||0)+o[k]*a;if(q.j&&t-h.at<10)posture.x+=((t-h.at)%2?5:-4)*(1-(t-h.at)/10)}
  /* 怒りで前へ（r_hurt）：踏みこんで肩をいからせ、肩で速く息をする。本気は腰を一度だけ沈める（r2_hurt）。最後の斬られから数える */
  {const hl=R.hurt[R.hurt.length-1];if(hl&&!hl.brk&&!isFL(e)&&key!=='brk'){const b=t-hl.at;posture=Object.assign({},posture);if(e.rage){if(b>10&&b<34)posture.cr=(posture.cr||0)+2*Math.sin((b-10)/24*Math.PI)}else if(b>14&&b<60){const u=Math.min(1,(b-14)/5)*Math.max(0,1-(b-40)/20);posture.lean=(posture.lean||0)+.22*u;posture.cr=(posture.cr||0)+2*u+Math.sin(b*.6)*.8*u;posture.x=(posture.x||0)-2*u}}}
  if(key==='brk'&&isFL(e)){const q=t-R.at-16;if(q>=0&&q%P.posFlBrkT<6)posture=Object.assign({},posture,{x:(posture.x||0)+((t&2)?P.posFlBrkX:-P.posFlBrkX)})}/* 二つの世界線がずれる（f_brk） */
  if(key!=='ko'&&key!=='atk:dm')posture=rdLift(posture,rdSp(e));/* くらやみのまほうは剣を水に突き立てる */
  const quiet=G.state!=='enemy'||(G.strikes&&G.strikes.every(s=>s.done?G.et-(s.impact===Infinity?s.end:s.impact)>=P.posRedBackF:G.et<s.start));
  if(quiet&&key!=='ko'&&key!=='brk'&&key!=='atk:2iai2'){const lim=(HX+P.posRedBack-ENX(e)-rdFront0(posture,1,rdSp(e),1))/rdSp(e).k;if((posture.x||0)<lim)posture=Object.assign({},posture,{x:Math.min(0,lim)})}/* 振っていないとき（技を選ぶ間、敵の番で構えより前か当たりの【赤い騎士が下がるまで】あと）は、剣先も主人公の剣と重ねない *//* 弐の居合は、一撃目と二撃目のあいだ主人公の背後で納刀して待つので、ここで手前へ引きもどさない（T234。前は一撃目の12F後から二撃目の構えまで、一瞬もとの側へ戻って見えた） */
  if(isFL(e)){/* 触手は遅れてついてくる（T029）：体の前後の動きをバネで追う。体が止まっても触手は行きすぎてから戻る（止めた瞬間に前へ出る） */
   if(R.tlX==null||key==='ko'){R.tlX=posture.x||0;R.tlV=0}const tgt=posture.x||0;R.tlV=(R.tlV+(tgt-R.tlX)*P.posFlTentK)*P.posFlTentD;R.tlX+=R.tlV;R.tlDx=Math.max(-30,Math.min(30,(R.tlX-tgt)*P.posFlTentMul))}
  R.prev=posture;R.posture=posture;return posture}
 /* 画面に描くもの：予告の握り直し（柄頭の鍵の輪が小さく光り、籠手がギュッと鳴る音の輪。moves.js の YK の ring と ykSnd）。合図の場所（剣先）を返す */
 const rdRing=J=>{const L=Math.hypot(J.tip[0]-J.hdF[0],J.tip[1]-J.hdF[1])||1,u=5.6*J.k/L;return[J.hdF[0]+(J.hdF[0]-J.tip[0])*u,J.hdF[1]+(J.hdF[1]-J.tip[1])*u]};

 /* 赤い門のぬし（第一形態）の画面に描くもの（体より前・主人公へ届くもの。T027）：腕と背中の触手・伸びる刃のくらやみ・マントの触手の檻・見抜いたあとの触手・居合の尾・無音の居合の音の輪・予告の星・当たりの噴き出し。合図の場所を返す（なければ null） */
 const flHip=(J,L)=>add(J.hdB,[-20*L,18*L]);/* 見抜いたあとの触手の予告で先がのぞく所：左腕から体の前へ回りこむ（資料集の fsfTip） */
 function flArm(e,J,ss,cur,v,S,tp){const T=G.et,k=J.k;
  for(const s of ss){if(s.mv!=='arm'||!J.hdB)continue;const d=T-s.impact;if(d<-4||d>=20){if(s===cur)tp=S(J.hdB);continue}const u=d<0?(d+4)/4:d<8?1:1-(d-8)/12,h=S(J.hdB),C=[h[0]-16*u,h[1]-6],E=[lerp(h[0],HX+10,u),lerp(h[1],FLOOR-12,u)];
   lordTent([h,C,C,E],1.8*k,.5*k,v,e,24);if(s===cur)tp=E}
  return tp}
 /* 第二形態の画面に描くもの（T038）：門の輪の触手（輪の目から）・アーチの奥の指・輪の触手（十文字）・胸の核・アーチが倒れる床の光・予告の星・当たりの噴き出し。
    合図の場所を返す（水面の合図は映り姿の目・水の中の剣先） */
 const f2Eye=(J,i)=>add(add(J.sc,[4*J.k,-4*J.k]),dir(Math.PI+(2+i*4)/24*Math.PI,19*J.k));/* 輪の目 */
 const f2gRoot=(J,i)=>add(add(J.sc,[4*J.k,-4*J.k]),dir(Math.PI*(1.15+i*.35),12*J.k));/* アーチの奥の指の付け根 */
 const f2gTgt=i=>[[HX+6,FLOOR-30],[HX+12,FLOOR-17],[HX+6,FLOOR-5]][i];
 function f2Fingers(e,J,ss,cur,v,S){const T=G.et,fs=ss.filter(s=>s.mv==='bk'),pg=(G.pings||[]).filter(p=>p.yk==='bk'),b0=pg.length?pg[0].t:fs[0].start,back=pg.length?Math.max(...pg.map(p=>p.t))+10:b0,last=fs[fs.length-1].impact;
  const t=T-b0+12,em=Math.min(1,(t-12)/10+.2,Math.max(0,1-(T-last-30)/10));if(t<0||em<=0)return null;const B=new Buf(LW,LH),st=[];let tp=null;
  for(const i of[2,0,1]){const s=fs.find(q=>(q.ten||0)===i);if(!s)continue;const p=pg.find(q=>(q.yi||0)===i),h=s.impact,r=S(f2gRoot(J,i));
   const f=DRG.finger(B,r,f2gTgt(i),i,{k:1,T,u:fgU(T,h,back,i)*em,lit:!!p&&T>=p.t&&T<p.t+8,eye:T>=h-18,mouth:T>=h-1&&T<h+14?1-Math.max(0,T-h)/14:0,crack:T>=h-3&&T<h+2});
   if(p&&p.at!=null&&T-p.at>=0&&T-p.at<8)st.push([f.tip,T-p.at]);if(s===cur)tp=f.tip}
  B.outline();const nB=FLOOR*B.w;for(let i=0;i<nB;i++)if(B.c[i])px(i%B.w,i/B.w|0,nCol(B.c[i],v,e.tint));
  for(const[q,d]of st)pxStar(Math.round(q[0]),Math.round(q[1]),[2,3,3,2,2,1,1,1][d],'#ffffff');
  return tp?{x:Math.round(tp[0]),y:Math.round(tp[1])}:null}
 function f2Fx(e,x,y,v){const R=st(e),J=R.J,S=p=>{const q=scr(p,x,y,RDW,RDH);return[q.x,q.y]},T=G.et,k=J.k,ss=G.strikes.filter(isMain),cur=ss.find(s=>!s.done),seg=R.fl&&R.fl.seg;let tp=null;
  const star=(p,d,c)=>{if(d>=0&&d<8)pxStar(Math.round(p[0]),Math.round(Math.max(P.posRedStarTop,p[1])),[2,3,3,2,2,1,1,1][d],c)};
  const rise=(s,a,hold,fall)=>{const d=T-s.impact;return d<-a||d>=hold+fall?0:d<0?(d+a)/a:d<hold?1:1-(d-hold)/fall};/* 当たりの a F前から伸び、hold F粘って fall F で戻る */
  const toHero=(p,u,tx,ty,bend,w0,w1)=>{const a=S(p),E=[lerp(a[0],tx,u),lerp(a[1],ty,u)],m=[lerp(a[0],(a[0]+tx)/2,u),Math.min(a[1],ty)-bend*u];lordTent([a,m,m,E],w0*k,w1*k,v,e,26);return E};
  if(seg!=='wjuji')tp=flArm(e,J,ss,cur,v,S,tp);/* 十文字の三撃目は、手でなく輪の触手（下） */
  if(seg==='wring'){const pg=(G.pings||[]).filter(p=>p.yk==='bk'),lastP=pg.length?Math.max(...pg.map(p=>p.t)):0;
   /* 予告で目が光り、先がのぞく → 全部が引っこんで止まる（構え）→ 当たりの6F前から伸びる（動）→ 4F粘って10Fで戻る */
   for(const s of ss){if(s.mv!=='bk')continue;const i=s.ten||0,p=f2Eye(J,i),pi=pg.find(q=>(q.yi||0)===i),u=rise(s,6,4,10);
    if(pi&&u<=0&&T>=pi.t&&T<s.impact){const L=Math.min(1,(T-pi.t)/4)*(1-cl01((T-lastP-8)/6));if(L>.05){const a=S(p),m=S(add(p,[-2*L*k,-k])),z=S(add(p,[-4*L*k,k]));lordTent([a,m,m,z],1.4*k,.5*k,v,e,14)}}
    let E=null;if(u>0)E=toHero(p,u,HX+8,FLOOR-12,14,2,.5);const q=S(p);px(q[0],q[1],nCol(INK.eye,v,e.tint));if(s===cur)tp=E&&u>=1?E:q}}
  if(seg==='wfingers'&&ss.some(s=>s.mv==='bk')){const q=f2Fingers(e,J,ss,cur&&cur.mv==='bk'?cur:null,v,S);if(q&&cur&&cur.mv==='bk')tp=[q.x,q.y]}
  if(seg==='wjuji'){const s=ss.find(q=>q.mv==='arm');if(s&&T>=s.cue-4){const c=add(J.sc,[4*k,-22*k]),u=rise(s,6,6,12);let E=null;
    if(u>0)E=toHero(c,u,HX+4,FLOOR-14,34,2.8,.8);else if(T<s.impact){const a=S(c),z=S(add(c,[-6*k,-k]));lordTent([a,a,z,z],2*k,.8*k,v,e,12)}/* 付け根で止まる */
    if(s===cur)tp=E&&u>=1?E:S(c)}}
  if(seg==='wcore'){const s=ss.find(q=>q.mv==='maw');if(s){const d=T-s.impact,u=d<-4?0:d<0?(d+4)/4:Math.max(0,1-(d)/12);if(u>0)for(let i=0;i<4;i++){const p=add(J.sc,[6*k,(-10-i*4)*k]);toHero(p,u,HX+8,FLOOR-10-i*3,10,2,.5)}
    const c=S(add(J.sc,[0,9*k]));if(T>=s.cue&&d<0&&(T/3|0)%2)for(let a=0;a<6.28;a+=.4)px(Math.round(c[0]+Math.cos(a)*5),Math.round(c[1]+Math.sin(a)*5),'#ff5a5a');if(s===cur)tp=c}}
  if(seg==='wclose'){const s=ss.find(q=>q.mv==='arch');if(s){const d=T-s.impact;if(d>=0&&d<8)for(let i=HX-6;i<HX+30;i++)px(i,FLOOR-1,'#ffb0a0');if(s===cur)tp=S(add(J.sc,[0,-24*k]))}}
  /* 水面の合図：映り姿の目（居合・二重フェイント）と、水の中の剣先（先読み）。光らない核の拍と水の中の無音の居合は合図なし */
  const f=G.strikes.find(s=>s.fake&&!s.done),w=f&&f.mv==='weye'?f:cur&&(cur.mv==='riai'||cur.mv==='wcut')?cur:null;
  if(w){const Q=w.mv==='wcut'?rdAt(F2MV.mirror.k,R.fl?R.fl.tt+P.ldFal2Mirror:0):R.posture,q=reflPt(x,y,Q,w.mv==='wcut'?Jr=>add(Jr.hdF,dir(Q.sw,W_RED.len*RED.k)):Jr=>add(Jr.head,[-3*Jr.k,0]));tp=[q.x,q.y]}
  /* 予告の星 */
  for(const pg of G.pings||[]){if(!pg.yk||pg.at==null)continue;const d=T-pg.at,c=pg.col==='r'?'#ff5a5a':'#ffffff';if(pg.yk==='tip'&&J.tip)star(S(J.tip),d,c);else if(pg.yk==='bk'&&seg==='wring')star(S(f2Eye(J,pg.yi||0)),d,c)}
  for(const s of ss){const d=T-s.impact;if(s.dmag||d<0||d>18)continue;RIG.darkBurst([HX+5,FLOOR-12],d,(s.nth||0)*7+(s.impact%97))}
  return tp?{x:Math.round(tp[0]),y:Math.round(tp[1])}:null}
 function flFx(e,x,y,v){const R=st(e),J=R.J,S=p=>{const q=scr(p,x,y,RDW,RDH);return[q.x,q.y]},T=G.et,k=J.k,ss=G.strikes.filter(isMain),cur=ss.find(s=>!s.done),seg=R.fl&&R.fl.seg;let tp=null;
  const star=(p,d,c)=>{if(d>=0&&d<8)pxStar(Math.round(p[0]),Math.round(Math.max(P.posRedStarTop,p[1])),[2,3,3,2,2,1,1,1][d],c)},age=pg=>T-pg.at;
  /* 腕の触手：当たりの4F前から主人公へのび、8F粘って12Fで戻る（暗い門のぬしと同じ） */
  tp=flArm(e,J,ss,cur,v,S,tp);
  /* 背中の触手：のびているもの。予告の星は先に */
  if(J.bk&&seg==='fback')J.bk.forEach((b,i)=>{const s=ss.find(q=>q.mv==='bk'&&(q.ten||0)===i);if(b.ex<=0){if(s&&s===cur)tp=S(l2Tip(J,i,b.ex,G.anim));return}
   const r=S(b.r),q=S(l2Rest(J,i,G.anim)),tg=[HX+8,FLOOR-14],ex=b.ex,E=[lerp(q[0],tg[0],ex),lerp(q[1],tg[1],ex)],M=[lerp(r[0]+(14+i*2)*k,(r[0]+tg[0])/2,ex),r[1]-(20+i*4)*k*ex-(6-i*4)*k*(1-ex)];
   lordTent([r,M,M,E],2.1*k,.6*k,v,e,26);px(Math.round(E[0]),Math.round(E[1]),nCol(s&&T<s.impact+10?'#ffffff':INK.eye,v,e.tint));if(s&&s===cur)tp=E});
  /* マントの触手の檻（水面から三本。前の絵のままの形） */
  if(ss.some(s=>s.mv==='cage')){G.lordTip=null;drawFalCage(v,e,cur);if(G.lordTip)tp=[G.lordTip.x,G.lordTip.y]}
  /* 見抜いたあと（剣→触手）：予告で左腕の触手の先が腰の前にのぞき、引っこんで止まり、当たりの4F前から伸びて8Fで戻る */
  if(seg==='fsee'&&J.hdB){const pa=(G.pings||[]).find(p=>p.yk==='arm'),arm=ss.find(s=>s.mv==='arm');if(pa&&arm){const t0=pa.t-4,d=T-arm.impact,bk=T<pa.t+10?0:Math.min(1,(T-pa.t-10)/6);
    if(T>=t0&&d<-4){const L=Math.min(1,(T-t0)/4)*(1-.15*bk);if(L>.05){const a=S(J.hdB),m=S(add(J.hdB,[-4*L,16*L])),z=S(flHip(J,L));lordTent([a,m,m,z],1.6*k,.5*k,v,e,20);px(z[0],z[1],nCol(INK.eye,v,e.tint));if(arm===cur)tp=z}}
    if(d>=-4&&d<12){const u=d<0?(d+4)/4:d<4?1:1-(d-4)/8,s0=flHip(J,.85),a=S(J.hdB),m=S(add(J.hdB,[-4,16])),z0=S(s0),z=[lerp(z0[0],HX+10,u),lerp(z0[1],FLOOR-12,u)];lordTent([a,m,m,z],1.6*k,.5*k,v,e,20);if(arm===cur)tp=z}}}
  /* 伸びる刃：刃の先からくらやみがのびる（合図で半分、当たりで全部）。ふりの紫の輪はなし（赤のみ） */
  for(const s of ss){if(s.mv!=='reach'||!J.tip||T<s.cue||T>=s.impact+20)continue;const u=T<s.impact?Math.min(1,(T-s.cue)/12)*.5:T<s.impact+8?1:1-(T-s.impact-8)/12,p=S(J.tip),n=Math.max(1,p[0]-HX-8);
   for(let i=0;i<n*u;i++){const xx=p[0]-i,yy=p[1]+Math.sin(i*.6+T*.4)*(i/n)*2;px(Math.round(xx),Math.round(yy),nCol(INK.col,v,e.tint));px(Math.round(xx),Math.round(yy)-1,nCol(i%3?INK.hi:INK.eye,v,e.tint))}if(s===cur)tp=[p[0]-20,p[1]]}
  /* くらやみの居合・無音の居合：抜かれた刃の後ろに、くらやみが尾を引く（資料集の 12F）。無音の居合は、抜く前の「チャキ」で腰から音の輪 */
  for(const s of ss){if(s.mv!=='iai')continue;const d=T-s.impact;if(d>=0&&d<12){const yy=FLOOR-14,x1=Math.min(LW,S(J.hip)[0]);for(let xx=Math.max(0,HX-6);xx<x1;xx++)if((xx+T)%9<7-d*.5){px(xx,yy,'#ffffff');px(xx,yy+1,nCol(INK.hi,v,e.tint));px(xx,yy-1,nCol(INK.col,v,e.tint))}}
   if(s.nolight){const q=T-s.start-8;if(q>=0&&q<16){const c=S(add(J.hip,[-4*k,2*k]));for(let o=0;o<2;o++){const r=3+q*1.1+o*4;for(let a=-.9;a<=.9;a+=.12){const col=o?'#6a6278':'#a8a0b0';px(Math.round(c[0]-Math.cos(a)*r),Math.round(c[1]-Math.sin(a)*r*.5),col);px(Math.round(c[0]+Math.cos(a)*r),Math.round(c[1]-Math.sin(a)*r*.5),col)}}}}}
  /* 胸の口：合図は胸 */
  if(cur&&cur.mv==='maw')tp=S(add(J.sc,[0,9*k]));
  /* 予告の星 */
  for(const pg of G.pings||[]){if(!pg.yk||pg.at==null)continue;const d=age(pg),c=pg.col==='r'?'#ff5a5a':'#ffffff';
   if(pg.yk==='tip'&&J.tip)star(S(J.tip),d,c);else if(pg.yk==='arm'&&J.hdB)star(S(flHip(J,1)),d,c);else if(pg.yk==='bk')star(S(l2Tip(J,pg.yi||0,0,G.anim)),d,c);else if(pg.yk==='cage'){const q=cageTip(pg.yi||0,0);star([q[0],FLOOR+(q[1]-FLOOR)*cageRise()],d,c)}}
  /* 当たりで主人公のところにくらやみが裂けて噴き出し、赤い目が一瞬開く（禍々しい者。bannin.md の T108）。くらやみのまほうは別 */
  for(const s of ss){const d=T-s.impact;if(s.dmag||d<0||d>18)continue;RIG.darkBurst([HX+5,FLOOR-12],d,(s.nth||0)*7+(s.impact%97))}
  return tp?{x:Math.round(tp[0]),y:Math.round(tp[1])}:null}
 function rdFx(e,x,y,v){const R=st(e);if(!R.J)render(e,'n');const J=R.J;if(isFL(e)&&e.p2&&R.key==='mhurt'&&R.mh)f2MhScr(e,x,y,R,J);if(J.tip){R.scTip=scr(J.tip,x,y,RDW,RDH);R.scHd=J.hdF?scr(J.hdF,x,y,RDW,RDH):R.scTip}if(isFL(e)&&e.p2&&R.posture&&R.key!=='swallow'&&R.key!=='enter')floorPx(()=>f2Mirror(e,x,y,R));if(isFL(e)&&G.state==='enemy'&&G.strikes)floorPx(()=>flRipple(e,x,y));if(isFL(e)&&e.p2&&R.hurt.length)floorPx(()=>flHurtRip(x,y,R));/* 本気（T026）：予告は切っ先（弐の居合は目）が光る。居合の技と返し斬りの合図は目（刃が鞘の中。red.md の「合図の場所」） */
  const eye=J.head?scr(add(J.head,[-3*J.k,0]),x,y,RDW,RDH):null;
  if(isFL(e)&&e.p2&&G.state==='enemy'&&G.strikes&&R.fl){const tp=f2Fx(e,x,y,v);if(tp)return tp}
  if(isFL(e)&&!e.p2&&G.state==='enemy'&&G.strikes&&R.fl){const tp=flFx(e,x,y,v),c=G.strikes.find(s=>isMain(s)&&!s.done);if(c&&c.mv==='iai'&&eye)return eye;/* くらやみの居合の合図は目 */if(tp)return tp}
  if(e.rage&&G.state==='enemy'&&G.pings)for(const pg of G.pings){if((pg.yk!=='tip'&&pg.yk!=='eye')||pg.at==null)continue;const d=G.et-pg.at;if(d<0||d>=8)continue;const q=pg.yk==='eye'?eye:J.tip?scr(J.tip,x,y,RDW,RDH):null;if(q)pxStar(q.x,q.y,[2,3,3,2,2,1,1,1][d],pg.col==='r'?'#ff5a5a':'#ffffff')}
  const cur=e.rage&&!isFL(e)&&(G.strikes||[]).find(s=>isMain(s)&&!s.done);if(cur&&eye&&(cur.mv==='iai'||cur.counter))return eye;
  if(!J.tip)return eye||tip(e,x,y);
  if(G.state==='enemy'&&G.pings){const q=scr(rdRing(J),x,y,RDW,RDH);for(const pg of G.pings){if(pg.yk!=='ring'||pg.at==null)continue;const d=G.et-pg.at;if(d<0||d>=10)continue;
   if(d<8)pxStar(q.x,q.y,[2,3,3,2,2,1,1,1][d],pg.col==='r'?'#ff5a5a':'#ffffff');for(let o=0;o<2;o++){const r=2+d+o*3;for(let a=-.8;a<=.8;a+=.2){const c=o?'#6a6278':'#a8a0b0';px(Math.round(q.x-Math.cos(a)*r),Math.round(q.y+Math.sin(a)*r),c);px(Math.round(q.x+Math.cos(a)*r),Math.round(q.y+Math.sin(a)*r),c)}}}}
  return scr(J.tip,x,y,RDW,RDH)}

 /* 合のたびに足元の水面に波紋（f_q_*・f2_q_*。moves.js の rip）：当たりから【波紋の長さ】Fのあいだ、二つ目の輪を遅れて広げる */
 function flRipple(e,x,y){const L=P.fxFlRip1;for(const s of G.strikes){if(!(s.rally||s.crush)||!isMain(s)||s.impact===Infinity)continue;const d=G.et-s.impact;if(d<0||d>=L)continue;
  for(let o=0;o<2;o++){const r=2+(d-o*3)*1.4;if(d-o*3<0)continue;for(let a=0;a<6.28;a+=.25)px(Math.round(x-14+Math.cos(a)*r),y+1+Math.round(Math.sin(a)*r*.25),d<L/2?'#8a7aa8':'#4a3a60')}}}
 /* 影（ずれた斬撃・二つの高さ）：体の後ろに、市松に間引いて暗く */
 function flPre(B,J,e,R,posture,t){if(!isFL(e)||!R.sh)return;const G2=new Buf(B.w,B.h);knight(G2,ROX-(R.fl&&R.fl.seg==='fshift'?4:6),RDH,RED,R.sh,t);
  for(let i=0;i<G2.c.length;i++){const x=i%B.w,y=i/B.w|0;if(G2.c[i]&&!B.c[i]&&(x+y+t)%3===0)B.set(x,y,mixC(G2.c[i],'#1a1428',.35),8)}}
 /* ささやき：体が闇に沈む（銀の剣の色だけ残す）。胸の口の閉じる歯 */
 function flPost(B,J,e){if(G.state!=='enemy'||!G.strikes||!G.strikes.length)return;const T=G.et;
  for(const s of G.strikes.filter(isMain)){const d=T-s.impact;if(s.mv==='maw'&&d>=-4&&d<8){const c=add(J.sc,[-4,10]),u=(d+4)/12;for(let i=0;i<7;i++){B.set(c[0]-10-i*2,c[1]-6+u*5,'#e8e0d0',4);B.set(c[0]-10-i*2,c[1]+6-u*5,'#e8e0d0',4)}}
   if(s.nolight&&s.mv==='cut'){const t=T-(s.impact-70),u=t<20?t/20:t<92?1:Math.max(0,1-(t-92)/20);if(u<=0)continue;
    for(let i=0;i<B.c.length;i++){const tg=B.t[i],c=B.c[i];if(!tg||tg===4||c===W_RED.col||c===W_RED.hi||c===W_RED.lo)continue;const x=i%B.w,y=i/B.w|0;if(((x+y)%2===0&&u>.3)||u>.8){B.c[i]='#06040a'}}
    if(J.tip&&u>.3)B.set(J.tip[0],J.tip[1],'#ffffff',4)}}}
 /* ---- 出現・ひまなとき・撃破（T040。hurt.js の r_enter・f_rise、moves.js の r_rage・r2_last・f_swallow・f2_end・r_bored・r2_bored・f_bored・f2_bored） ----
    ゲームの流れ（出現 enter・咆哮 roar・撃破 ko・ひまなとき bored）は変えず、その時刻から姿を決める。
    本気（赤い騎士の p2）と第二形態（赤い門のぬしの p2）は、体力が尽きた咆哮（roar）の間に入れかわる（rzC＝咆哮の始めからのフレーム。ひざをついて止まる間も数える） */
 const rzK=(I,L)=>L.map(k=>[k[0],Object.assign({},I,k[1]),k[2]]);
 const rzC=e=>G.state==='roar'&&e&&e.p2&&(e.key==='red'||isFL(e))?G.t+(e.rhDone?ROAR_HOLD-Math.max(0,G.rh):0):null;
 const RED_NC=Object.assign({},RED,{cape:null});/* マントを斬り落としたあと（目はまだ赤い） */
 /* 目の光を消す（r2_last・r2_bored の eyeOff）：u が1で完全に消える */
 const rdEye=(S,u)=>Object.assign({},S,{helm:Object.assign({},S.helm,{glow:mixC(S.helm.glow,'#120910',Math.min(1,u)),extra:u>.5?null:S.helm.extra})});
 const RL_LOW={ua:1.75,fa:1.65,sw:2.35,ua2:1.6,fa2:1.5,lean:-.04,cr:0};
 /* 赤い騎士の登場（r_enter）：門の揺らぎの中から、剣を下ろしたまま歩み出て、揺らぎが閉じると同時に構える。rev＝揺らぎの中から現れた割合 */
 const RENT=rzK(RI,[[0,Object.assign({x:8,rev:0},RL_LOW)],[30,Object.assign({x:8,rev:0},RL_LOW)],[58,Object.assign({x:8,rev:1},RL_LOW),'lin'],[62,Object.assign({x:8,rev:1,ff:-9,fb:5},RL_LOW)],[72,Object.assign({x:3,rev:1,ff:-4,fb:8},RL_LOW)],[80,Object.assign({x:0,rev:1},RL_LOW)],[98,Object.assign({x:0,rev:1},RL_LOW)],[102,{x:0,rev:1},'in'],[170,{rev:1}]]);
 const RDG_L=170,FL_RISE_L=160;
 /* 赤い門のぬしの登場（f_rise）：黒い水面から、同じ構えのままゆっくり立ち上がる（体は床の線で切れる） */
 const FRISE=rzK(FLI,[[0,{lift:-46,lean:.4,hd:.6}],[100,{lift:0,lean:.3,hd:.5},'io'],[120,{},'out'],[160,{}]]);
 /* 本気を出す（r_rage）：剣を振ってマントを斬り落とし、肩で大きく息を吐き、腰を落として低い正眼に構え直す */
 const RRG=[[0,RI],[20,{ua:-1,fa:-.4,sw:.3}],[30,{ua:2.4,fa:1.2,sw:.2},'in'],[60,{ua:2.4,fa:1.2,sw:.2}],[78,{ua:1.6,fa:1.7,sw:2.15,ua2:1.4,fa2:1.8,cr:1,lean:-.08,hd:-.1},'io'],[96,{ua:1.6,fa:1.7,sw:2.15,ua2:1.4,fa2:1.8,cr:3,lean:.1,hd:.15},'io'],[118,{ua:1.6,fa:1.7,sw:2.15,ua2:1.4,fa2:1.8,cr:3,lean:.1,hd:.15}],[146,R2G,'io'],[190,R2G]];
 const RRAGE=rzK(RI,RRG.map(k=>[k[0],k[1],k[2]]));
 /* のまれる（f_swallow）：ひざをつき、水面のくらやみが這い上がる。入れかわったあとは第二形態の構えで立つ */
 const KNL={kn:1,lean:.35,ua:1.5,fa:1.7,sw:1.45,ua2:1.6,fa2:2.0,hd:.3},FSWK=Object.assign({},FLI,KNL,{sw:1.57,ua:2.3,fa:1.4});
 const FSWL=[[0,FLI],[30,FSWK],[118,FSWK],[120,FSWK],[160,F2I,'out'],[180,F2I]];
 /* 最期（r2_last）：鞘から抜いた剣を顔の前に縦に立てて、構えたまま、目の光だけが消えていく。倒れない */
 const R2LAST=Object.assign({},R2G,{ua:2.35,fa:-1.25,sw:-1.57,ua2:2.15,fa2:-1.45,cr:1,lean:.02,hd:.08});
 const F2END=Object.assign({},F2I,{kn:1,lean:.3,ua:2.2,fa:1.3,sw:1.57,ua2:2,fa2:1.4,hd:.6});
 const cstar=(B,x,y,s,c)=>{x=Math.round(x);y=Math.round(y);for(let i=-s;i<=s;i++){B.set(x+i,y,c,4);B.set(x,y+i,c,4)}};
 /* 登場・咆哮・撃破・ひまなときの姿。key と姿を返す（なければ null） */
 function rdScene(e,R,t,rc){
  if(G.state==='enter'&&G.enter&&G.enter.rig){const c=G.enter.t;if(isFL(e))return['enter',rdAt(FRISE,c,FLI)];const T=rdAt(RENT,c,RI);R.rev=T.rev;return['enter',T]}
  if(rc!=null&&isFL(e))return['swallow',rdAt(rzK(FLI,FSWL),rc,F2I)];
  /* 本気の前に、剣を支えにひざをついて肩で息をし、立ち上がってからマントを斬る（【本気の前のひざつき】。仮） */
  if(rc!=null&&rc<P.posRedKneel){const KL=P.posRedKneel,fr=R.rgFrom||(R.rgFrom=Object.assign({},R.prev||RI)),T=rdAt([[0,fr],[12,RKN,'out'],[KL-20,RKN],[KL,RI,'io']],rc,RI),b=rc>=12&&rc<KL-20?Math.sin((rc-12)*TAU/36):0;return['rage',Object.assign({},T,{cr:(T.cr||0)+Math.max(0,b)*1.2,hd:(T.hd||0)+b*.06})]}
  R.rgFrom=null;
  if(rc!=null&&rc<P.posRedKneel+P.posRedRage)return['rage',rdAt(RRAGE,rc-P.posRedKneel,R2G)];
  return null}
 /* ひまなとき */
 function rdBored(e,R,d){
  if(isFL(e)){if(e.p2)return f2Idle(G.anim);return flPP(rdAt(rzK(FLI,[[0,{}],[60,{}],[66,{hd:-.3,lean:-.1},'snap'],[140,{hd:-.3,lean:-.1}],[160,{},'io'],[220,{}]]),d,FLI),G.anim)}
  const t=G.anim;
  if(e.rage){R.eyeU=d<30?0:d<50?(d-30)/20:d<170?1:d<176?1-(d-170)/6:0;const Q=Object.assign({},R2G);Q.cr+=d>=50&&d<170?Math.sin((d-50)*.04)*.35:0;return rd2PP(Q,t,t)}
  const O=(f,c,l)=>({ff:f,cr:c,lift:l});
  return rdPP(rdAt(rzK(RI,[[0,{}],[16,O(-13,2,2),'out'],[20,O(-11,3.2,0),'in'],[30,O(-13,2,2),'out'],[34,O(-11,3.2,0),'in'],[56,{}],[64,{sw:3.5,fa:2.6},'out'],[70,{},'in'],[76,{}],[84,{sw:3.5,fa:2.6},'out'],[90,{},'in'],[124,{},'io'],[180,{}]]),d,RI),t,t)}
 const RED_BORED={red:{len:180,taps:[20,34]},red2:{len:240,taps:[]},fallen:{len:220,taps:[]},fallen2:{len:220,taps:[]}};
 const rdBoredOf=e=>RED_BORED[isFL(e)?(e.p2?'fallen2':'fallen'):e.rage?'red2':'red'];
 /* 揺らぎの中から現れる（r_enter の spec）：現れた割合 rev のぶんだけ画素を出し、残りは銀青にかすませる */
 function revDraw(B,e,R,posture,t){const T2=new Buf(B.w,B.h),J=knight(T2,ROX,RDH,rdSp(e),posture,t),r=R.rev;
  for(let i=0;i<T2.c.length;i++){if(!T2.c[i])continue;const x=i%B.w,y=i/B.w|0;if(r>=1||hs(x,y)<r*1.15){B.c[i]=r>=1?T2.c[i]:mixC(T2.c[i],'#9ab0d0',(1-r)*.55);B.t[i]=T2.t[i]}}return J}
 /* 輪郭の前：登場の揺らぎ・マントが床に落ちる・ひまなときの影。揺らぎは騎士の後ろに描く（資料集は揺らぎを先に描いて騎士を重ねる。上から塗ると、揺らぎからはみ出た剣と頭だけが見えた。2026-12-14 Ibuki の知らせ） */
 function rzPre(B,J,e,R,posture,t){
  if(G.state==='enter'&&G.enter&&G.enter.rig&&!isFL(e)){const c=G.enter.t,cx=ROX+10;let w=0;if(c>=4&&c<18)w=.5;else if(c>=18&&c<62)w=lerp(1,15,Math.min(1,(c-18)/14));else if(c>=62&&c<80)w=15*(1-(c-62)/18);
   if(w>0)for(let y=RDH-52;y<RDH;y++){const ww=w+Math.sin(y*.45+c*.3)*1.5,ed0=Math.abs(Math.sin(y*.21+c*.17));for(let x=Math.floor(cx-ww);x<=cx+ww;x++){if(x<0||x>=B.w||B.c[y*B.w+x])continue;const ed=ww-Math.abs(x-cx);B.set(x,y,ed<1?(ed0>.5?'#9ab0d0':'#6a7ca0'):((x+y+c)%5?'#2a1a20':'#341f26'),6)}}}
  const rc=rzC(e);
  const rr0=rc==null?null:rc-P.posRedKneel;if(rr0!=null&&!isFL(e)&&rr0>=30){const u=Math.min(1,(rr0-30)/26),x=ROX+10,y=lerp(RDH-24,RDH-2,u*u);B.poly([[x,y],[x+12,y-6+u*6],[x+16,y+2],[x+3,y+3]],'#5a0e1c','#8a2030','#2a0610')}
  if(R.key==='bored'&&G.bored&&isFL(e)&&!e.p2){const d=G.anim-G.bored.at;if(d>=20&&d<150){const a=d<40?(d-20)/20:d<110?1:1-(d-110)/40,S2=new Buf(B.w,B.h);knight(S2,ROX+16,RDH,RED,Object.assign({},PDEF,{ua:2.0,fa:.3,sw:-1.57,ua2:1.6,fa2:2.0,cr:1,hd:.1,lean:d>110?(d-110)*.01:0}),G.anim);
    for(let i=0;i<S2.c.length;i++){const x=i%B.w,y=i/B.w|0;if(S2.c[i]&&(x+y+G.anim)%3<a*2)B.set(x,y,mixC(S2.c[i],'#1a1428',.4),8)}
    if(d>=96){const k=Math.min(1,(d-96)/14);for(let q=0;q<3;q++)B.tube([ROX+2,RDH-34+q*6],[ROX+10,RDH-44+q*8],[lerp(ROX+10,ROX+18,k),RDH-30+q*9],1.4,.4,'#4e2c70','#9a5ad0','#22142e',1)}}}}
 /* 輪郭のあと：斬る線・吐く息・床を踏む土ぼこり・のまれる・塵になる */
 const SKEEP=new Set([W_RED.col,W_RED.hi,W_RED.lo,OUT]);
 function rzPost(B,J,e,R,t){
  const rc=rzC(e);
  if(rc!=null&&!isFL(e)){const rr=rc-P.posRedKneel;if(rr>=28&&rr<36&&J.sc)for(let i=0;i<14;i++)B.set(J.sc[0]+2+i,J.sc[1]-4+i,'#ffffff',4);if(J.head&&rr>=80)rdBreath(B,add(J.head,[-4,2]),rr-80,true)}
  if(rc!=null&&isFL(e)&&rc<P.posFlSwapAt+8){const u=Math.max(0,(rc-40)/80);
   if(u>0&&rc<P.posFlSwapAt)for(let i=0;i<B.c.length;i++){const x=i%B.w,y=i/B.w|0;if(B.t[i]===1&&y>RDH-u*60&&((x*5+y*3)%7)/7<u*1.3&&!SKEEP.has(B.c[i]))B.c[i]=(x+y)%3?INK.col:INK.hi}
   if(rc>=P.posFlSwapAt-2&&rc<P.posFlSwapAt+6)for(let i=0;i<B.c.length;i++)if(B.c[i]&&B.t[i]!==6)B.c[i]=(rc%2)?'#ffffff':'#140a10'}
  if(R.key==='bored'&&G.bored&&!isFL(e)&&!e.rage&&J.footF){const d=G.anim-G.bored.at;for(const s of[20,34]){const q=d-s;if(q>=0&&q<6){B.set(J.footF[0]-3-q,RDH-1,'#8a6a6a',4);B.set(J.footF[0]+3+q,RDH-1,'#8a6a6a',4)}}}
  if(R.key==='ko'){const k=gtKoT(R);
   if(!isFL(e)&&e.rage&&J.tip&&k>=40&&k<56)cstar(B,J.tip[0],J.tip[1],[2,3,4,4,3,3,2,2,1,1,1,1,1,1,1,1][k-40],'#ffffff');
   if(isFL(e)&&e.p2)f2EndPost(B,e,k)}}
 /* 第二形態のとどめ（f2_end）：ひざをついた本体が上から塵になって崩れ、立ち上がる最期の構えと入れかわり、足元から塵になる。白い羽根が一枚、水面に残る */
 function f2EndPost(B,e,k){const N=(x,y)=>((x*73+y*151)%97)/97,sw=k<60?0:Math.min(1,(k-60)/110);
  if(sw>0){const lim=-10+sw*(RDH+30);for(let i=0;i<B.c.length;i++){const x=i%B.w,y=i/B.w|0,tg=B.t[i];if(tg!==1&&tg!==2&&tg!==3&&tg!==5)continue;if(y<lim+N(x,y)*10-5){B.c[i]=(y>lim-4&&N(x,y)>.6)?'#6a6070':0;B.t[i]=B.c[i]?4:0}}}
  if(sw>0){const S2=new Buf(B.w,B.h);knight(S2,ROX-4,RDH,rdEye(RED2,1),R2LAST,k);S2.outline();const top=RDH+2-sw*(RDH+2),dust=k>=200?Math.min(1,(k-200)/80):0,bot=RDH+2-dust*(RDH+4);
   for(let i=0;i<S2.c.length;i++){if(!S2.c[i])continue;const x=i%B.w,y=i/B.w|0,n=N(x,y);if(y<top+n*12-6){if(y>top-8&&n>.85)B.set(x,y,S2.c[i],4);continue}
    if(dust>0&&y>bot-n*12+6){if(y<bot+8&&n>.8)B.set(x,y-((k-200)%3),'#8a8090',4);continue}B.set(x,y,S2.c[i],S2.t[i]===3?3:1)}}
  if(k>=70)for(let p=0;p<26;p++){const x=ROX-14+((p*37)%28),y=RDH-6-((k*.5+p*9)%74);B.set(x+Math.sin(k*.05+p)*3,y,p%3?'#5a5060':'#a8a0b0',4)}
  if(k>=240){const u=Math.min(1,(k-240)/60),hx=ROX-2+Math.sin(k*.09)*6*(1-u),hy=lerp(RDH-62,RDH-2,u*u*(3-2*u)),ang=u<1?Math.sin(k*.09)*.6:0;
   for(let a=0;a<28;a++){const th=a/28*6.28;if(a%2)B.set(hx+Math.cos(th)*8,hy+Math.sin(th)*5,'#7a7088',4)}
   for(let i=0;i<7;i++){const x=hx+Math.cos(ang)*(i-3)*1.3,y=hy+Math.sin(ang)*(i-3)*1.3-(i>1&&i<6?1:0);B.disc(x,y,i===3?1.5:1.1,'#f4f0e8','#ffffff','#b8b0a0',4)}}}
 /* 第二形態のひまなとき（f2_bored）の水面：映り姿だけが、左手を水面へ伸ばし、指先が触れて波紋が広がる */
 function f2BoredRefl(e,x,y,Q){const d=G.anim-G.bored.at,u=d<40?0:d<110?(d-40)/70:d<140?1:Math.max(0,1-(d-140)/40);
  flReflect(e,x,y,Object.assign({},Q,{ua2:lerp(1.2,-1.6,u),fa2:lerp(1.8,-1.7,u),hd:-.2*u}));
  if(d>=110&&d<150){const q=d-110;for(let a=0;a<6.28;a+=.25){const r=2+q*.9;px(Math.round(x-8+Math.cos(a)*r),y+1+Math.round(Math.sin(a)*r*.25),q<20?'#8a7aa8':'#4a3a60')}}}
 /* ---- 登録（T132）。赤い騎士と赤い門のぬし（T035） ---- */
 defKind({is:isRD,act:true,own:true,keep:true,calm:true,koLen:e=>(isFL(e)?e.p2:e.rage)?(isFL(e)?290:P.stgRedEndKoF+P.stgRedEndFront2F+10):60,/* 本気は誓いの間が暗くなりきるまで（T196） *//* 撃破の動き（r2_last は目の光が消える160Fのあと少し構えたまま、f2_end は足元から塵になり終える280Fまで）を見せてから勝ちにする（2026-12-14 Ibuki の知らせ） */enter:e=>isFL(e)?FL_RISE_L:RDG_L,bored:e=>rdBoredOf(e),roarEnd:e=>e.p2?(isFL(e)?P.posFlSwallow:P.posRedKneel+P.posRedRage)-ROAR_HOLD:0,
  posture:rdState,size:[RDW,RDH],draw:(B,e,R,posture,t)=>{FL_TDX=isFL(e)&&!e.p2?R.tlDx||0:0;if(R.rev!=null&&R.rev<1)return revDraw(B,e,R,posture,t);return knight(B,ROX,RDH,rdSp(e),isFL(e)&&e.p2&&R.arSh?Object.assign({},posture,{archShrink:R.arSh}):posture,t)},
  pre:(B,J,e,R,posture,t)=>{flPre(B,J,e,R,posture,t);rzPre(B,J,e,R,posture,t)},
  post:(B,J,e,R,t)=>{rdBrFx(B,J,e,R,t);rdMagFx(B,J,e,R,t);flMagFx(B,J,e,R,t);rzPost(B,J,e,R,t);if(isFL(e)){if(!e.p2)flPost(B,J,e);rdDmPost(B,J,e);if(!(R.key==='ko'&&e.p2&&gtKoT(R)>=110))aura(B,(e.p2?FALLEN2:FALLEN).aura,t);gkGather(B,J,(G.strikes||[]).filter(isMain))}},/* 赤い門のぬしのくらやみのオーラと、合図の前の吸い寄せ（禍々しい者。T035・T036） */
  /* 合図は剣先（抜き身で斬る技。red.md の「合図の場所」） */
  tip:(e,R,x,y)=>scr(R.J.tip||R.J.hdF,x,y,RDW,RDH),fx:rdFx,star:(J,x,y)=>scr(J.head,x,y,RDW,RDH),
  slide:()=>0,/* 踏みこみは資料集のキーの x だけ（rdStep）。ゲームの寄せは重ねない（T025） */
  shw:()=>22,cut:()=>({l:ROX-28,w:56})});
});
