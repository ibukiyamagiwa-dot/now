/* ===== 骨組み：居合の剣士・居合のおかしら（design/v2/iai.js。T096・T097）。
   共有の部分（Buf・knight・st・mixP など）と入口（render・on・tip など）は js/24r-rig.js。ここの名前は、ほかの骨組みのファイルと一つの入れ物（RIG の中）を分けあう（RIG.def で登録し、読みこみ終わりに一つにまとめる。T129）。
   ほかの骨組みのファイルの名前も使えるが、使うときはそのファイルの名前を grep で引く。 ===== */
RIG.def('iai',function(){
 /* 居合の撃破の芯：最後の一撃の14F後に閃光、かけらは浸食の黒い粒（ko2.js の sm、F＝[14,16]） */
 const KOSM={frag:['#07050a','#16121c','#3a2e4a','#0e0a12'],smoke:['#120e16','#241c2c']},SM_FLASH=14,SM_FLASH_Y=16;

 /* ---- 居合の剣士・居合のおかしら（design/v2/iai.js の SPEC.samurai・SPEC.samuraiM・SMV・smDraw。T010） ----
    2体とも居合の剣士の大きさ（k=.86）で描く。おかしらの1.25倍は、ゲームがキャンバスごと拡大する（EN の sc）ので、資料集の k=1.075 と同じ大きさになる。
    刀はいつも鞘の中（sw＝null）。抜くのは斬る一瞬だけ。合図は笠の下の目に出る（目は光らない暗い色）。刀を持つ右腕が黒い（浸食） */
 const W_KATA={len:20,w:1,col:'#c8ccd8',hi:'#ffffff',lo:'#6a7088',guard:'#2a2420',guardHi:'#6a5a40',grip:'#1a1420',gw:1.5};
 /* 覚悟の段：浸食が広がる段階。lv＝浸食の深さ（モブ0から、おかしらは+1） */
 const SMV={n:{lv:0,robe:['#3a4468','#5a6890','#1e2440']},r:{lv:1,robe:['#5a2a38','#80404e','#2e121c']},k:{lv:2,robe:['#26222e','#3e3848','#100e16']},v:{lv:3,robe:['#3a2458','#563880','#1c0e2e']}};
 const INK2=['#141018','#2a2234','#08060c'],SMEYE='#6a2a2a',SMEYE2='#7a2a4a',STRAW=['#7a6a48','#a08a5e','#3e3422'];
 /* 着物の前垂れ（体の中に着る。rig.js の drawTorso の前垂れ） */
 function drawRobe(B,S,J){const k=S.k,L=-J.lean,h=J.hip,R=v=>add(h,rot([v[0],v[1]*(v[1]<0?(S.tk||PRO.tk):1)],L)),t=S.robe;
  B.poly([R([-4*k,-1*k]),R([4*k,-1*k]),R([3.5*k,t.len*k]),R([0,(t.len+1.5)*k]),R([-3.5*k,t.len*k])],t.col,t.hi,t.lo)}
 /* 鞘：腰から後ろ上へ。sa＝鞘の角度、notch＝刻みの数（おかしら）、notchHi＝なぞっている刻み */
 function smSheath(B,J,T,Q,S){const k=J.k,a=add(J.hip,[-1*k,1*k]),sa=Q.sa==null?-.37:Q.sa,b=add(a,dir(sa,19*k));
  B.thick(a,b,1.2*k,'#1e1418','#3a2a30','#0c0608');B.disc(...b,1*k,'#6a5a40','#8a7a58',OUT);
  for(let i=0;i<(S.notch||0);i++){const q=add(a,dir(sa,(6+i*1.2)*k));B.set(q[0],q[1]-1,Q.notchAll>.5?'#ffffff':(Q.notchAll>0||(Q.notchHi!=null&&Math.abs(Q.notchHi-i)<.5))?'#d8c8a0':'#8a7a5e',2)}}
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
 /* ---- まほうのやられ（iai.js の sm_mhurt・smM_mhurt。T185）：返しの構えのときにまほうを受けると（構えが崩れた）、上から押されて沈み、腰がくずれ、柄から手が離れて鞘が腰からずれ、鯉口が閉じる。
    光が笠の上から肩から腰へ抜け、通り道で浸食の黒い粒が浮く。おかしらは鞘の刻みがいっせいに白く浮かぶ。刀は抜けない（ブレイクにはしない。ゲームのルールはいまのまま）。
    資料集のカードの光の当たり（22F）を、ゲームで傷が入った時にそろえた。頭上のすき間・光の一筋・足元の魔法陣は、主人公のまほうの絵が描く（ほかの敵と同じ）。光の色は主人公のまほうの段の色 */
 const SM_MS=4,SM_MH_LEN=98/* 資料集の120Fから当たりまでの22Fを引いた長さ */,SMMCOL=[null,['#7fe3ff','#e8fbff'],['#ffe14a','#fff8d0'],['#ff9a3a','#fff3b0']]/* 段の色（1 ひかり・2 かみなり・3 ほのお） */;
 const smHsh=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
 function smMh(d,M,t){const R0=Object.assign({},SMK,{cr:5.3,lean:.28,ff:-12,fb:9,koi:1}),PRS=Object.assign({},R0,{cr:6,hd:.3,lean:.34}),
   LOOSE=Object.assign({},R0,{cr:2.6,lean:.08,hd:.18,grip:0,ua:1.62,fa:1.9,koi:0,sa:-.78,ua2:1.75,fa2:2.0,ff:-9,fb:7,x:2}),S=SM_MS;
  const Q=smKeyAt([{t:0,p:R0},{t:S,p:PRS,e:'out'},{t:S+8,p:PRS},{t:S+18,p:LOOSE,e:'in'},{t:S+40,p:LOOSE},{t:S+70,p:SMI,e:'io'},{t:SM_MH_LEN,p:SMI}],d,true);
  if(d<S)Q.x=(Q.x||0)+((t&1)?1:-1)*(1-d/S);/* 止めの震え */
  if(d>=S+14&&d<S+40)Q.cr=(Q.cr||0)+Math.sin((d-S-14)/26*Math.PI)*.5*((d>>2)&1?1:-1);/* くずれた腰が小さくふらつく */
  if(M)Q.notchAll=d<S?0:d<S+6?1:Math.max(0,1-(d-S-6)/10);
  if(d>=S+70)Q.cr=(Q.cr||0)+Math.sin(t*TAU/96)*.35;return Q}
 /* 光の絵：笠の上の輪郭だけが縁どられ、光が肩から腰へ抜ける。通り道の体が光り、見えていた黒はいっそう黒く、体の中にしみた黒い粒が浮かんで、少し浮いて消える */
 function smMagFx(B,J,e,R,t){if(!R.mh||R.key!=='mhurt'||!J.neck||!J.hip)return;const d=t-R.mh.at,c=SMMCOL[R.mh.lv]||SMMCOL[3],k=J.k,M=e.key==='samuraiM',S=SM_MS;
  if(d>=0&&d<S+2){for(let x=0;x<B.w;x++)for(let y=0;y<B.h;y++){const g=B.tag(x,y);if(g===1||g===2||g===3){B.set(x,y,d<2?'#ffffff':(x&1?c[1]:c[0]),g);break}}}
  if(d<0||d>=S+12)return;
  const a=J.neck,b=J.hip,u=d<S+2?1:1-(d-S-2)/10,lv=((M?SAMU_M:SAMU).lvBase||0)+((SMV[e.tint]||SMV.n).lv||0),Rr=(M?3.8:3.4)*k,y0=Math.floor(a[1]-1),y1=Math.ceil(b[1]+1);
  for(let y=y0;y<=y1;y++){const q=Math.max(0,Math.min(1,(y-a[1])/(b[1]-a[1]))),mx=lerp(a[0],b[0],q)+1*k;if(d<S&&y>y0+(y1-y0)*(d+1)/S)break;/* 上から下へ抜けていく */
   for(let x=Math.floor(mx-Rr);x<=mx+Rr;x++){const cc=B.get(x,y),g=B.tag(x,y);if(!cc||(g!==1&&g!==2))continue;
    if(INK2.includes(cc)){if(smHsh(x,y)<.6)B.set(x,y,INK2[2],g);continue}
    if(smHsh(x*5,y*3)<(.13+.05*lv)){B.set(x,y,INK2[2],g);continue}
    const e2=Math.abs(x-mx)/(Rr+.01);if(e2<.55?smHsh(x,y)<u*1.15:smHsh(x,y+t)<u*(1-e2)*1.6)B.set(x,y,d<2?'#ffffff':(e2<.3?c[1]:c[0]),g)}}
  if(d>=2)for(let i=0;i<6+lv*2;i++){const h=smHsh(i,11),q=smHsh(i,13),p=[lerp(a[0],b[0],q)+(h-.5)*2*Rr,lerp(a[1],b[1],q)],up=(d-2)*(.3+h*.3);if(d<S+10&&(i+d)%4)B.set(p[0]+(h-.5)*d*.4,p[1]-up,INK2[(i+d)&1],5)}}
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
  /* 崩れて消えた体のまわりに輪郭線（tag 3）だけが残らないよう、となりに体のなくなった縁どりも消す（2026-12-14 Ibuki の知らせ：死んだあと輪郭が残る） */
  if(v>0){const T=B.t,nb=j=>j>=0&&j<T.length&&T[j]&&T[j]!==3,kill=[];for(let i=0;i<T.length;i++){if(T[i]!==3)continue;const x=i%W2;if(!((x>0&&nb(i-1))||(x<W2-1&&nb(i+1))||nb(i-W2)||nb(i+W2)))kill.push(i)}for(const i of kill){B.c[i]=0;T[i]=0}}
  if(v>0)for(let i=0;i<14;i++){const h=hs(i,9),x=c[0]-14+h*30,y=H-2-((d-84)*.35+hs(9,i)*10)%18;if(hs(i,d>>3)<1-v*.6)B.set(x,y,INK2[1],5)}}
 /* 居合の姿勢を1フレームに1回進める。技のあとの残心・血振り・納刀は、敵の番が終わっても続けて見せる（返しの構えに入るときは、納刀までで切る） */
 function smState(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;
  let key,T;
  const has=G.strikes&&G.strikes.some(isMain);if(has&&R.skFor!==G.strikes){R.skFor=G.strikes;R.sm=smKeys()}
  /* 技の時刻：敵の番のあいだは G.et、番が終わったあとは G.et＋（番が終わってからのフレーム。G.eEnd は 21-enemy-turn.js が覚える） */
  const T0=!has?null:G.state==='enemy'?G.et:(G.state==='cmd'||G.state==='hero')&&G.eEnd!=null?G.et+(t-G.eEnd):null;R.curT=T0;
  if(e.hurt>0&&!R.lhM&&G.act&&G.act.n===2&&R.stPrev&&!e.broken)R.mh={at:t,lv:G.act.lv};R.lhM=e.hurt;R.stPrev=e.stance;if(R.mh&&(t-R.mh.at>=SM_MH_LEN||G.ko))R.mh=null;/* 返しの構えでまほうを受けた（T185） */
  if(G.ko){key='ko';T=G.ko.down0!=null?smDown(e,koDownD()):(R.prev||SM_IDLE(t))}
  else if(G.state==='enter'&&G.enter&&G.enter.rig){key='enter';T=smEnter(G.enter.t)}
  else if(e.broken){key='brk';T=SMBRK(t)}
  else if(T0!=null&&G.state==='enemy'){key='atk';T=smKeyAt(R.sm.ks,T0)}
  else if(R.mh){key='mhurt';T=smMh(t-R.mh.at,e.key==='samuraiM',t)}/* まほうのやられ（sm_mhurt・smM_mhurt。T185） */
  else if(R.recAt!=null&&t-R.recAt<30){key='rec';T=SMREC}
  else if(T0!=null&&T0<=(e.stance&&R.sm.chin!=null?R.sm.chin:R.sm.end)){key='atk';T=smKeyAt(R.sm.ks,T0)}
  else if(e.stance){key='stance';T=Object.assign({},SMBASE,SMR,{x:0})}
  else if(G.bored&&G.state==='cmd'&&e===G.en){key='bored';T=smBored(e,t-G.bored.at)}
  else{key='idle';T=SM_IDLE(t)}
  if(key==='atk')R.mh=null;/* 敵の番が来たら、まほうのやられはそこで終わる */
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
  if(e.hurt>0&&!R.lastHurt&&!(R.mh&&R.mh.at===t)){const two=R.hurt.length&&t-R.hurt[R.hurt.length-1].at<30;R.hurt.push({at:t,two})}R.lastHurt=e.hurt;
  R.hurt=R.hurt.filter(h=>t-h.at<60);
  if(R.hurt.length&&key!=='ko'){let A=0,Bk=0;for(const h of R.hurt){if(h.two)Bk=Math.max(Bk,kb(t-h.at,9));else A=Math.max(A,kb(t-h.at,6))}const m=Math.max(A,Bk);posture=Object.assign({},posture);
   if(key==='brk'){posture.lean-=.2*A+.25*Bk;posture.x=(posture.x||0)+2*A+3*Bk}
   else{posture.lean=(posture.lean||0)-.25*A-.3*Bk;posture.x=(posture.x||0)+2*A+3*Bk;posture.hd=(posture.hd||0)-.2*m;posture.hat=Math.max(posture.hat||0,.5*m)}}
  R.chinD=key==='atk'&&R.sm&&R.sm.chin!=null?T0-R.sm.chin:key==='rec'?t-R.recAt-2:null;
  R.prev=posture;R.posture=posture;return posture}
 /* 納刀の「チン」：柄の口から左右へ広がる小さな弧（iai.js の chinRing。光らない灰） */
 function chinFx(B,J,d){if(d<0||d>12||!J.hip)return;const c=add(J.hip,[-1*J.k,1*J.k]);for(let q=0;q<2;q++){const r=2+d*1.1+q*3;for(let a=-.8;a<=.8;a+=.16){B.set(c[0]-Math.cos(a)*r,c[1]+Math.sin(a)*r,q?'#6a6278':'#d8dce8',4);B.set(c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r,q?'#6a6278':'#d8dce8',4)}}}
 /* ---- 登録（T132） ---- */
 defKind({is:e=>e.kind==='samurai',own:true,act:true,dx:true,noTint:true,
  posture:smState,draw:(B,e,R,posture,t)=>smDraw(B,OX,H,e.key==='samuraiM'?SAMU_M:SAMU,posture,t,e.tint),
  pre:(B,J,e,R,posture,t)=>kinRx(B,J,R,t),
  post:(B,J,e,R,t)=>{if(R.chinD!=null)chinFx(B,J,R.chinD);smMagFx(B,J,e,R,t);
   if(R.downD!=null)smDownPost(B,J,R.downD);
   if(J.sc)for(const h of R.hurt){const c=[J.sc[0]-4,J.sc[1]+3];smOoze(B,h.two?[c[0]+1,c[1]-3]:c,t-h.at,h.two?7:6,h.two?[INK2[0],INK2[1],'#3a2a4a']:[INK2[0],INK2[1]])}},
  tip:(e,R,x,y,s)=>scr(s&&s.mv==='ni2'&&R.J.tip?R.J.tip:eyeAt(R.J),x,y),
  down:e=>({len:downLen(e),flash:SM_FLASH,y:SM_FLASH_Y,mat:KOSM}),
  bored:e=>({len:e.key==='samuraiM'?190:170,taps:[]}),
  enter:()=>SM_ENTER_LEN});
});
