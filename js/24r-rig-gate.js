/* ===== 骨組み：門の系統：門番（samuraiB）・黒い門番（gateK、T084）・門のぬし（lord、T085）・暗い門のぬし（T086）。見た目の決まり（DGATE・LORD・LORD2）と、姿勢・技・パリィされ・ブレイク・やられ・出現・撃破・ひまなとき・くらやみのまほう（T087〜T089・T005・T111・T127・T034）。
   共有の部分（Buf・knight・st・mixP など）と入口（render・on・tip など）は js/24r-rig.js。ここの名前は、ほかの骨組みのファイルと一つの入れ物（RIG の中）を分けあう（RIG.def で登録し、読みこみ終わりに一つにまとめる。T129）。
   ほかの骨組みのファイルの名前も使えるが、使うときはそのファイルの名前を grep で引く。 ===== */
RIG.def('gate',function(){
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
 /* ---- 門のぬし（design/v2/specs.js の SPEC.lord。T085）：黒い門番と同じ骨組みに、ぬしの部品を足す。体は門番の1.3倍。
    角の兜（門のアーチ）、鍵の大剣、背中から門へつながる三本の鎖、胸の金の封印（ひびの奥に赤い目、くらやみの筋としずく）、色あせた紺の前垂れとくらやみの染み、
    肩当ての鋲、鎖かたびら、紫の煙、長く裂けたマントの裏の赤い目、マントの裾から這い出る触手、足元のくらやみの溜まり、体のまわりのくらやみのオーラ ---- */
 const W_KEY={key:true,len:28,w:1.8,col:'#8a8090',hi:'#c8c0d0',lo:'#3a3446',guard:'#b8902a',guardHi:'#f0c850',pom:'#b8902a',grip:'#241c2a',gw:3.5};
 /* 鎖：門のぬしと背後の大門をつなぐ。ぬしが倒れない限り門は開かない（specs.js の chain） */
 /* 鎖は印7で描く：体ではないので、くらやみのオーラの元にも、縁どりの元にもしない（長い鎖にオーラがつくと太い帯になる） */
 function chain(B,a,b,col,hi){const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2.2);for(let i=0;i<=n;i++){const t=i/n,x=lerp(a[0],b[0],t),y=lerp(a[1],b[1],t)+Math.sin(t*Math.PI)*4;B.set(x,y,i%2?col:hi,7);if(i%2)B.set(x,y-1,col,7)}}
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

 /* 攻撃：構えて止まり、当たりの4F前から振る（番人系統の決まり）。当たったポーズで3F止まってから、次の構えか待機へ */
 const SWING=4,HOLD=3,RET=22,WIND=14;
 function afterHit(s,d,t){const SW=s.mv==='cut2'?S2:S1;return d<HOLD?SW:mixP(SW,IDLE(t),ease.io(cl01((d-HOLD)/RET)))}
 function attackPose(t){const ss=G.strikes.filter(isMain);let i=-1;for(let j=0;j<ss.length;j++)if(G.et>=ss[j].start)i=j;
  if(i<0)return IDLE(t);
  const s=ss[i],d=G.et-s.impact;if(d>=0)return afterHit(s,d,t);
  const prev=ss[i-1],from=prev?afterHit(prev,s.start-prev.impact,t):IDLE(t),WU=s.mv==='cut2'?W2:W1,SW=s.mv==='cut2'?S2:S1;
  if(G.et<s.impact-SWING){const span=Math.max(1,Math.min(WIND,s.cue>s.start?s.cue-s.start:s.impact-SWING-s.start-2));/* 間が短い連撃は合図が前の撃の最中に来るので、振る前に止まる2Fを残して構えへ移る */return mixP(from,WU,ease.out(cl01((G.et-s.start)/span)))}
  const u=ease.in(cl01((G.et-(s.impact-SWING))/SWING));if(s.mv==='cut2')return u<.5?mixP(WU,M2,u*2):mixP(M2,SW,(u-.5)*2);
  return mixP(WU,SW,u)}
 function pryTarget(kind,which){const posture=which===2?S2:S1;
  if(kind==='s'){const T={ua:posture.ua+.55,fa:posture.fa+1.2,sw:posture.sw+1.9};return Object.assign(T,{x:(posture.x||0)+3,lean:(posture.lean||0)-.2,hd:-.15})}
  const T={ua2:4.9,fa2:5.4,sw2:5.8,ua:5.0,fa:5.5,sw:5.9};if(which!==2)Object.assign(T,{ua:4.9,fa:5.4,sw:5.8,ua2:.6,fa2:.3,sw2:.1});
  return Object.assign(T,{x:(posture.x||0)+11,lean:-.4,hd:-.35,cr:1.5})}
 /* 1フレームに1回だけ姿勢を進める（同じフレームで何度呼ばれても同じ結果） */
 function pose(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;if(G.state==='roar'&&G.rlLose)R.loseDone=G.rlLose;/* 形態が変わる咆哮で打ち返しの負け方は終わり、次の形態は立って始まる（T274） */
  let key,T;
  const LD=isLD(e),L2=isL2(e);if(LD)ldAimAll();
  if(LD){if(e.hurt>0&&!R.lhM&&G.act&&G.act.n===2&&R.key==='kamae'&&!e.broken)R.mh={at:t,lv:G.act.lv};R.lhM=e.hurt;if(R.mh&&(t-R.mh.at>=LD_MH_LEN||G.ko))R.mh=null}/* 返しの構えでまほうを受けた（T177） */
  if(G.ko&&isGK(e)){key='ko';const k=gtKoT(R);T=mixP(R.koFrom||(R.koFrom=Object.assign({},R.prev||BASE)),DGDN,ease.out(cl01(k/30)))}/* 黒い門番（dg_down2。T088） */
  else if(G.ko&&L2){key='ko';T=ldK(L2DK,gtKoT(R))}/* 暗い門のぬし（l2_down。T088） */
  else if(G.ko){key='ko';const k=gtKoT(R)-6;/* 勝ちの画面へ移っても数えなおさない（G.t は場面ごとに0へ戻り、立ち姿へ戻ってから二度ひざをついていた。2026-12-16 Ibuki「撃破後にピクっと動く」。T212） */T=k<10?(R.prev||(LD?LDI(t):IDLE(t))):mixP(R.koFrom||(R.koFrom=Object.assign({},R.prev||(LD?LI:BASE))),LD?LKN:KNEEL,ease.out(cl01((k-10)/24)))}
  else if(e.broken){key='brk';T=L2?L2BRK(t):LD?LBRK(t):BRK(t)}
  else if(LD&&(T=ldLose(e,R,L2))){key='lose'}/* 打ち返しを受けて片ひざ（T127） */
  else if(G.state==='enemy'&&G.strikes&&(G.strikes.some(isMain)||(LD&&G.strikes.some(s=>s.fake)))){key='atk';T=isGK(e)?gkAtk(t):LD?ldAtk(t,L2):attackPose(t)}
  else if(LD&&R.mh){key='mhurt';T=ldMh(t-R.mh.at,L2,t)}/* まほうのやられ（l_mhurt・l2_mhurt。T177） */
  else if(L2&&G.state==='roar'){key='open';T=ldK(L2OP,30+Math.max(0,G.t-26)*70/54)}/* 形態の切りかわり：咆哮の26F（くらやみを解き放つ）から80Fまでに、l2_open の30〜100F */
  else if(LD&&!L2&&G.state==='roar'){key='kneelA';if(R.key!=='kneelA')R.rA=t;R.knK=t-R.rA;T=ldK(LKNK,R.knK)}/* 門のぬしが膝をつく（l_kneel。T088） */
  else if(G.state==='bintro'&&e.key==='samuraiB'){key='enter';T=ldK(GENKS,G.t)}/* 門番の登場（g_enter。T088） */
  else if(isGK(e)&&G.state==='enter'&&G.enter){key='enter';T=gkTurnPose(G.enter.t)}/* 黒い門番になる場面（dg_turn。T005） */
  else if(LD&&G.state==='enter'&&G.enter){key='enter';T=ldEnter(G.enter.t,L2?L2DI(t):LDI(t))}/* 門のぬしの登場（l_enter。T088） */
  else if(LD&&e.stance&&!e.broken){key='kamae';T=ldKam(t,L2)}/* 返しの構え（l_kamae・l2_kamae。T176） */
  else if(G.bored&&G.state==='cmd'&&e===G.en){key='bored';T=LD?ldBored(t-G.bored.at,L2):boredPose(t-G.bored.at)}
  else if(LD&&!L2&&!e.tn&&G.state!=='enemy'){key='plant';T=LPL(t)}
  else if(L2&&!e.bFirst&&G.state!=='enemy'){key='threat';T=L2TH(t)}/* 第二形態の最初の番まで：扉を開いて立つ *//* 戦う前の番人の姿：最初の番まで、鍵を床に突いて立つ */
  else{key='idle';T=isGK(e)?DGI(t):L2?L2DI(t):LD?LDI(t):IDLE(t)}
  if(key==='atk')R.mh=null;/* 敵の番が来たら、まほうのやられはそこで終わる */
  if(key!=='ko')R.koFrom=null;
  if(key!==R.key){const old=R.key;R.key=key;R.from=R.prev;R.at=t;
   if(key==='brk'){R.dur=16;R.ez='s'}else if(old==='brk'){R.dur=5;R.ez='back'}else if(key==='idle'||old==='lose'){R.dur=20;R.ez='io'}else if(key==='kamae'||old==='kamae'){R.dur=10;R.ez='io'}else{R.dur=6;R.ez='io'}}
  let posture=T;if(R.from&&t-R.at<R.dur&&key!=='ko'){const u=ease[R.ez](cl01((t-R.at)/R.dur));posture=mixP(R.from,T,u)}
  /* パリィされた撃を拾う（最後の撃なら大） */
  if(G.state==='enemy'&&G.strikes){const ss=G.strikes.filter(isMain),last=ss[ss.length-1];for(const s of ss){if(s.done&&s.res==='parry'&&!R.seen.has(s)&&!(LD&&(s.rally||s.crush||s.dmag))){/* 門のぬしの打ち合いは、はね返らずにぶつかり合う（T127） */R.seen.add(s);const which=s.mv==='cut2'?2:1,kind=s===last?'b':'s';R.rx.push({at:t-Math.max(0,G.et-s.impact),kind,which,T:LD?ldPry(kind,s,L2):pryTarget(kind,which)})}}}
  R.rx=R.rx.filter(r=>t-r.at<STOP+60);
  for(const r of R.rx){const w=pryW(r,t-r.at);if(w>0)posture=mixP(posture,r.T,w)}
  /* 斬られた瞬間を拾う（30F以内の二太刀目は大きく） */
  if(e.hurt>0&&!R.lastHurt&&!(R.mh&&R.mh.at===t)){const two=R.hurt.length&&t-R.hurt[R.hurt.length-1].at<30;R.hurt.push({at:t,two})}R.lastHurt=e.hurt;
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
 /* ---- 返しの構え・返し斬り（lordk.js の l_kamae・l2_kamae・l_counter・l2_counter。T176） ----
    構え：鍵を頭の前まで持ち上げて逆さに吊るし、120Fでゆっくり沈む。返し斬り：受けてカチとひねり、さらに腰を落として止まり（鍵の先が赤く光る）、下から一直線に斬り上げる。
    資料集の時刻（受け20・合図32・当たり60）を、ゲームの撃の構え始め・合図・当たりに置く（赤い騎士の返し斬りと同じ。合図から当たりの28Fはゲームのまま）。暗い門のぬしは後ろの腕（触手）を写す */
 const LKA={ua:-2.8,fa:-2.4,sw:1.62,ua2:-2.6,fa2:-2.2,cr:3.5,lean:.05,ff:-8,fb:8},LKA2=Object.assign({},LKA,{cr:4.6,lean:.1}),LKA3=Object.assign({},LKA,{cr:3.4}),LKTW=Object.assign({},LKA,{sw:1.98,x:3,lean:-.04,cr:3.4}),
  LKUP={ua:-2.7,fa:-2.55,sw:-2.25,ua2:-2.5,fa2:-2.4,x:-32,lean:.3,cr:2,ff:-13,fb:9};
 /* ---- まほうのやられ（lordk.js の l_mhurt・l2_mhurt。T177）：返しの構えのときにまほうを受けると（構えが崩れた）、上の輪郭だけが光り、胸の封印のひび（暗い門のぬしは胸の扉）の奥だけが照らされる。
    手が落ちて鍵の先が床につき（コツ）、柄に手をのせて立つ。崩れはしない（ブレイクにしない。ゲームのルールはいまのまま）。
    資料集のカードの光の当たり（22F）を、ゲームで傷が入った時にそろえた。頭上のすき間・光の一筋・足元の魔法陣は、主人公のまほうの絵が描く（ほかの敵と同じ）。光の色は主人公のまほうの段の色 */
 const LD_MS=4,LD_MH_LEN=98/* 資料集の120Fから当たりまでの22Fを引いた長さ */,LDMCOL=[null,['#7fe3ff','#e8fbff'],['#ffe14a','#fff8d0'],['#ff9a3a','#fff3b0']]/* 段の色（1 ひかり・2 かみなり・3 ほのお） */;
 const LKSAG={ua:-2.8,fa:-2.4,sw:1.62,ua2:-2.6,fa2:-2.2,cr:3.6,lean:.05,ff:-8,fb:8,hd:.12},LKDROP={ua:2.5,fa:-2.6,sw:1.6,ua2:2.3,fa2:-2.5,cr:4.6,lean:.16,ff:-8,fb:8,hd:.25,x:2},LKPLANT={ua:2.2,fa:1.3,sw:1.57,ua2:2.0,fa2:1.4,cr:1.8,lean:.06,ff:-7,fb:7};
 const ldHsh=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
 const ldKP=(L2,p)=>L2?Object.assign({},L2I,p,{ua2:p.ua2!=null?p.ua2*.6+.6:1.0,fa2:1.4}):P_(p);
 const ldKam=(t,L2)=>ldK([{t:0,p:ldKP(L2,LKA)},{t:60,p:ldKP(L2,LKA3)},{t:120,p:ldKP(L2,LKA)}],((t%120)+120)%120);
 /* ゲームの時刻 T を資料集の返し斬りの時刻へ（構え始め→20、合図→32、当たり→60。前後は同じ速さ） */
 const ctD=(s,T)=>{const A=[[s.start,20],[s.cue,32],[s.impact,60]];if(T<=A[0][0])return Math.max(0,20-(A[0][0]-T));for(let i=1;i<3;i++)if(T<=A[i][0]){const[a,da]=A[i-1],[b,db]=A[i];return da+(db-da)*(T-a)/Math.max(1,b-a)}return 60+(T-s.impact)};
 const ldCtr=(s,T,L2)=>{const k=p=>ldKP(L2,p);return ldK([{t:0,p:k(LKA)},{t:20,p:k(LKA)},{t:23,p:k(LKTW),e:'out'},{t:27,p:k(LKTW)},{t:32,p:k(LKA2),e:'io'},{t:58,p:k(LKA2)},{t:60,p:k(LKUP),e:'in'},{t:90,p:k(LKUP)},{t:130,p:k(LKA)}],ctD(s,T))};
 const ldMh=(d,L2,t)=>{const k=p=>ldKP(L2,p),M=LD_MS,Q=ldK([{t:0,p:k(LKA)},{t:M,p:k(LKSAG),e:'out'},{t:M+6,p:k(LKSAG)},{t:M+14,p:k(LKDROP),e:'in'},{t:M+30,p:k(LKDROP)},{t:M+54,p:k(LKPLANT),e:'io'},{t:LD_MH_LEN,p:k(LKPLANT)}],d);if(d<M)Q.x=(Q.x||0)+((t&1)?.8:-.8)*(1-d/M);return Q};
 /* 光の絵：上の輪郭だけが縁どられ、胸の奥だけが照らされて赤い目が白く光を受け、鍵の先が床に落ちる（灰色の小さな弧） */
 function ldMagFx(B,J,e,R,t){if(!R.mh||R.key!=='mhurt')return;const d=t-R.mh.at,two=isL2(e),c=LDMCOL[R.mh.lv]||LDMCOL[3],k=J.k,M=LD_MS;
  if(d>=0&&d<M+2){const col=x=>d<2?'#ffffff':(x&1?c[1]:c[0]);for(let x=0;x<B.w;x++)for(let y=0;y<B.h;y++){const g=B.tag(x,y);if(g===1||g===2||g===3){B.set(x,y,col(x),g);break}}}
  if(d>=0&&d<M+14&&J.sc){const sc=add(J.sc,[0,5*k]),u=d<M+4?1:1-(d-M-4)/10,Rr=two?4*k:1.8*k;
   for(let y=Math.floor(-Rr-1);y<=Rr+1;y++)for(let x=Math.floor(-Rr-1);x<=Rr+1;x++){const px=Math.round(sc[0]+x),py=Math.round(sc[1]+y);if(x*x+y*y>Rr*Rr)continue;const cc=B.get(px,py);if(!cc||ldHsh(px,py)>u)continue;const g=B.tag(px,py);
    if(cc==='#140a10'||cc==='#0a0306'||cc==='#a01030')B.set(px,py,(x+y)&1?c[0]:c[1],g);else if(cc==='#ff3050'||cc==='#ffb0a0')B.set(px,py,d<2?'#ffffff':c[1],g)}
   if(!two){const cr=[[sc[0]-3*k,sc[1]-2*k],[sc[0]-1*k,sc[1]],[sc[0]-2*k,sc[1]+3*k]];for(let q=0;q+1<cr.length;q++)if(ldHsh(q,t)<u)B.line(...cr[q],...cr[q+1],c[1],1)}
   if(d<M+8)for(let i=0;i<6;i++){const a=ldHsh(i,3)*TAU,r=2+d*.7+ldHsh(i,5)*3;if((i+d)%3)B.set(sc[0]+Math.cos(a)*r*1.2,sc[1]+Math.sin(a)*r,c[0],5)}}
  if(d>=M+13&&d<M+19&&J.tip){const q=d-M-13;for(let a=0;a<12;a++){const th=a/12*Math.PI,r=2+q*1.3;if(a%2)B.set(J.tip[0]+Math.cos(th)*r,LDH-1-Math.sin(th)*r*.4,q<3?'#a8a0b0':'#6a6278',4)}}}
 const ldCtS=()=>G.state==='enemy'&&G.strikes?G.strikes.find(s=>isMain(s)&&s.counter):null;
 /* 暗い門のぬし：触手の腕が鍵の柄に巻きつく（返しの構えのあいだと、返し斬りの斬り上げ（60〜120）の外） */
 function ldGrip(B,J,e,R){if(!J.hdB||!J.hdF)return;let on=R.key==='kamae'||(R.key==='mhurt'&&R.mh&&G.anim-R.mh.at<LD_MS+6);if(!on&&R.key==='atk'){const s=ldCtS();if(s){const D=ctD(s,G.et);on=D<60||D>=120}}if(!on)return;const g=J.hdF;tentacle(B,J.hdB,add(J.hdB,[-2,-3]),[g[0]+1,g[1]+2],1.3*J.k,.5,false)}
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
  /* ひねり（T253）：刺したまま、当たりの少し前に柄を起こして体を引き（ため）、4Fでガチッと押し下げる。刃の形のひねりは横からは見えないので、柄と肘の上げ下げで回して見せる */
  const rot=(Q,r,o)=>Object.assign({},Q,{ua:Q.ua+r,fa:Q.fa+r,sw:Q.sw+r},o||{}),W=P.lordUnlWind,LUW=rot(LUR,W,{x:LUR.x+5,lean:LUR.lean-.2}),LUWZ=rot(LUR,W*1.3,{x:LUR.x+6,lean:LUR.lean-.25}),LUTd=rot(LUT,-W*.3),LUTZd=rot(LUTZ,-W*.45,{lean:LUTZ.lean+.08});
  if(b!=null)ks.push([b-14,LUR],[b-7,LUW,'out'],[b-4,rot(LUW,.04)],[b,LUTd,'in'],[b+3,LUTd]);
  const z=c??b??a;if(c!=null)ks.push([c-7,LUWZ,'out'],[c-4,rot(LUWZ,.04)],[c,LUTZd,'in']);else if(b!=null)ks.push([b+7,LUR]);ks.push([z+8,c!=null?LUTZd:b!=null?LUTd:LUA],[z+14,LUA0,'io'],[z+36,LUA0],[z+60,I]);/* 最後の当たりのあとは、鍵を資料集の高さ（水平）へ上げてから戻る */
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
  if(ss.length===1&&ss[0].counter)return ldCtr(ss[0],T,L2);/* 返し斬り（T176） */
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
    /* 構えたまま剣先（鍵）だけが小さくぴくりと出て、すぐ同じ構えに戻る（赤の系統と同じ。【打ち合いのフェイントの振りかけの大きさ】。T210） */
    if(f){const c=f.cue,th=f.mv==='thr',FW=RP(th?LTW:LUPR),FH=mixP(FW,RP(th?LTF:LFH),P.rlFeintTw);at(Math.max(hp+5,c-6),FW,'out');at(c+2,FW);at(c+2+P.rlFeintTwF,FH,'out');at(c+2+P.rlFeintTwF*3,FW,'io')}}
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
 /* 二撃の技（第二形態。T112）：dmList＝折れていない撃、dmOf＝一撃目（最後の撃の60Fあとまで） */
 const dmList=()=>G.strikes?G.strikes.filter(x=>x.dmag&&!x.cx):[];
 const dmOf=()=>{if(G.state!=='enemy')return null;const L=dmList();return L.length&&G.et-L[L.length-1].impact<60?L[0]:null};
 /* 刃が切っ先からつばへ黒く満ちる。弾かれると、はがれ落ちる */
 function ldDmFill(B,J,uOf){const s=dmOf();if(!s||!J.tip||!J.hdF)return;const D=dmT(),z=dmList().pop(),t=G.et-s.start,a=G.et-z.impact;let u=uOf?uOf(t):t<D.ab[0]?0:Math.min(1,(t-D.ab[0])/Math.max(1,P.preDmSuck));
  if(z.done&&z.res==='parry'&&a>0){const sh=Math.min(1,a/6);u*=1-sh;if(a<18)for(let i=0;i<16;i++){const q=hs(i,2),p=[lerp(J.tip[0],J.hdF[0],q),lerp(J.tip[1],J.hdF[1],q)];B.set(p[0]+(hs(i,4)-.3)*a*1.4,p[1]-a*.6+a*a*.1*hs(i,6),i%3?'#000000':'#5a5460',5)}}
  if(u<=0)return;const L=Math.hypot(J.tip[0]-J.hdF[0],J.tip[1]-J.hdF[1]);
  for(let q=0;q<=L*u;q++){const f=q/L,x=Math.round(lerp(J.tip[0],J.hdF[0],f)),y=Math.round(lerp(J.tip[1],J.hdF[1],f));for(let dx=-3;dx<=3;dx++){if(!B.tag(x+dx,y))continue;const ed=!B.tag(x+dx-1,y)||!B.tag(x+dx+1,y);B.set(x+dx,y,ed?(((q+(G.anim>>1))%4)?'#5a5460':'#8a8494'):'#000000',5)}}}
 /* 画面に描く分（敵と主人公の前に描く。部屋だけが暗くなる）：暗さ・吸われる光・床のひび・足元の閉じた門・くらやみの柱・戻る光 */
 const dmGX=()=>HX;
 const dmCue=s=>({x:dmGX(),y:s&&s.dmTop?P.posDmCeil:FLOOR+1});
 function dmBack(){if(!G.en||typeof dmLv!=='function')return;const lv=dmLv(),hole=G.en.key==='fallen',low=hole&&!G.en.p2;/* hole：穴の底（赤い門のぬし・第二形態）、low：赤い門のぬし */
  /* 穴の底：頭上の穴から差すただ一つの光が、吸われるぶんだけ細る（弾けば戻る） */
  if(hole&&lv>0){const k=Math.min(1,lv/Math.max(.01,P.dimDm));l.fillStyle=`rgba(4,2,8,${(.6*k).toFixed(3)})`;for(let y=6;y<FLOOR;y+=2){const hw=22+y*.12,w=Math.round(hw*.85*k);l.fillRect(Math.round(EX-hw),y,w,2);l.fillRect(Math.round(EX+hw)-w,y,w,2)}}
  if(lv>0)for(let i=0;i<10;i++){const a=lv*(i?.07:.62);if(a<=0)continue;const m=i*4;l.fillStyle=`rgba(4,2,8,${a.toFixed(3)})`;if(!i){l.fillRect(0,0,LW,LH);continue}l.fillRect(0,0,LW,Math.max(0,40-m));l.fillRect(0,0,Math.max(0,40-m),LH);l.fillRect(LW-Math.max(0,40-m),0,Math.max(0,40-m),LH)}/* 端から暗くなる */
  /* 敵の番は当たりの16Fで終わるので、コマンドに戻ったあとも柱が沈みきるまで描く（T128。番の長さは変えない） */
  const Hr=dmHr(),late=G.state==='cmd'&&Hr&&Hr.a<34,L=dmOf()||late?dmList():[],s=L[0];if(!s)return;
  const z=L[L.length-1],two=L.length>1,D=dmT(),t=G.et-s.start,aOf=x=>late?Hr.a+z.impact-x.impact:G.et-x.impact,az=aOf(z),gx=dmGX(),R=st(G.en),tp=R.scTip||{x:EX-30,y:FLOOR},hd=R.scHd||tp,parOf=x=>x.done&&x.res==='parry',FY=FLOOR+1,CY=P.posDmCeil,dot=(x,y,c)=>px(x,y,c);
  const mote=(n,seed,t0,span,dur,from,to,cols,lift,tt)=>{for(let i=0;i<n;i++){const s0=t0+hs(i,seed)*span,u=(tt-s0)/dur;if(u<0||u>=1)continue;const A=from(i),B2=to(i),e=u*u*(3-2*u),m=[(A[0]+B2[0])/2,Math.min(A[1],B2[1])-(lift||10)*(.4+hs(i,seed+3))],Q=w=>[(1-w)*(1-w)*A[0]+2*(1-w)*w*m[0]+w*w*B2[0],(1-w)*(1-w)*A[1]+2*(1-w)*w*m[1]+w*w*B2[1]],p=Q(e),q=Q(Math.max(0,e-.07));dot(q[0],q[1],cols[2]);dot(p[0],p[1],cols[i%2])}};
  /* 吸う：天井の燭のあたり（穴の底では頭上の穴から差す光）の光が粒になって、刃へ */
  if(t>=D.ab[0]&&t<D.ab[1]+4)mote(48,3,D.ab[0],Math.max(1,dmSpan(D)),11,hole?i=>[EX-14+hs(i,11)*28+(hs(i,13)-.5)*hs(i,12)*40,hs(i,12)*(FLOOR-12)]:i=>[4+hs(i,11)*(LW-8),2+hs(i,12)*26],i=>{const q=.1+hs(i,5)*.8;return[lerp(tp.x,hd.x,q),lerp(tp.y,hd.y,q)]},['#a8a4b4','#8a8494','#3a3440'],8,t);
  /* 床のすき間（黒いひび）が、刃の先から主人公の足元へ走る */
  if(t>=D.crawl[0]&&az<12){const p=Math.min(1,(t-D.crawl[0])/Math.max(1,D.crawl[1]-D.crawl[0])),xe=lerp(tp.x,gx,p);for(let x=Math.round(xe);x<=tp.x;x++){const y=FY+(((x*7)>>1)%3===0?1:0);dot(x,y,'#000000');dot(x,y+1,'#000000');if(((x+t)%7)===0)dot(x,y-1,'#6a6470')}if(p<1)for(let i=0;i<4;i++)dot(xe+(hs(i,t)-.5)*5,FLOOR-hs(t,i)*4,'#8a8494')}
  /* 穴の底の水の波紋 */
  if(hole&&t>=40&&t<(two?180:150))for(let q=0;q<2;q++){const r=(t*.4+q*9)%20;for(let k=0;k<48;k++){const th=k/48*6.2832;if(k%3)dot(gx+Math.cos(th)*r,FY+2+Math.sin(th)*r*.22,'#2a2632')}}
  /* 閉じた門。外の輪：門のぬし＝灰に封印と同じ3つの印／赤い門のぬし＝ひびと、誓いの赤がくすんだ輪（合図の2F前に灰へ）。
     予兆で合わせ目がわずかに開き、最後の3Fで開ききる。第二形態は頭上の穴の口にも開く（二撃目まで暗い） */
  const gk=t<D.gate[0]?0:Math.min(1,(t-D.gate[0])/Math.max(1,D.gate[1]-D.gate[0]));
  const gate=(x,cy,cue,dim)=>{const a=aOf(x),par=parOf(x),op=t<cue?0:a<-3?.14:a<0?.14+.86*(a+3)/3:par?(G.stop>0&&a===0?1:Math.max(0,1-a/4)):(a<20?1:Math.max(0,1-(a-20)/8));
   if(!(gk>0&&(par?a<8:a<34)))return;const rx=18*gk,ry=4*gk,ix=13*gk,iy=3*gk,g=op*ix,ring=dim?'#2a2632':low&&t<cue-2?'#5a2028':'#4a4450';for(let k=0;k<120;k++){const th=k/120*6.2832;dot(gx+Math.cos(th)*rx,cy+Math.sin(th)*ry,ring)}
   for(let y=-Math.ceil(iy);y<=Math.ceil(iy);y++){const w=ix*Math.sqrt(Math.max(0,1-(y*y)/(iy*iy||1)));for(let x0=-Math.round(w);x0<=Math.round(w);x0++){const ax=Math.abs(x0);if(ax<g){dot(gx+x0,cy+y,'#000000');continue}dot(gx+x0,cy+y,ax>=Math.round(w)||Math.abs(ax-g)<1?'#6a6470':((x0+y)&1?'#1a1622':'#14101a'))}}
   if(!hole)for(const th of[3.67,5.76,1.57]){const mx=gx+Math.cos(th)*rx,my=cy+Math.sin(th)*ry;dot(mx,my,'#a8a4b4');dot(mx,my-1,'#6a6470');dot(mx,my+1,'#6a6470')}
   if(low&&op<.5)for(let i=0;i<8;i++)dot(gx-ix*.7+i*1.5*gk,cy-1+((i*7)%3)-1,'#5a2028')};
  gate(s,FY,D.cue,false);if(two)gate(z,CY,z.cue-s.start,aOf(s)<0);
  /* くらやみの柱：もう一段黒い芯と灰のふち、昇る（降る）粒。弾けば止めのあいだ主人公の刃の一筋が縦に割り、明けたら左右に割れて灰に。当たれば門へ沈む。
     第二形態：一撃目は頭上の門の手前で止まり、弾けば6Fで消える。二撃目は穴から細く速い柱（幅14）が落ちて、床を打つ */
  const col=(x,down,o)=>{const a=aOf(x);if(a<-3)return;const par=parOf(x),fz=par&&G.stop>0,grow=a<0?Math.min(1,(a+3)/(down?2:3)):1,dl=o.dl,end=par?a<dl+2:a<32;if(!end)return;
   const W=o.W,sp=par&&!fz?a*1.4:0,diss=par&&!fz?Math.min(1,a/dl):0,sink=!par&&a>=20?Math.min(1,(a-20)/10):0,top=down?0:Math.round(FY-(FY-o.lim)*grow),bot=down?Math.round(FY*grow):FY,wd=a<0?W*.4:Math.min(W,W*.6+Math.max(0,a)*2),tt=fz?0:G.anim;
   for(let y=top;y<=bot;y++){if(sink>0&&(down?y>bot-(bot-top)*sink:y<top+(bot-top)*sink))continue;const end8=down?bot-y:y-top,fr=end8<8?end8/8:1,jag=Math.round(Math.sin(y*.55+tt*.45)*1.6),w=wd/2*(.5+.5*fr);
    for(let x0=Math.round(gx-w-2+jag);x0<=gx+w+2-jag;x0++){if(diss>0&&hs(x0,y+(G.anim>>1))<diss)continue;const side=x0<gx?-1:1,core=Math.abs(x0-gx)<=w-1.5;dot(x0+side*sp,y,core?'#000000':((x0+y+(tt>>1))&1?'#6a6470':'#1a1622'))}}
   if(diss<.8&&sink<1)for(let q=0;q<10;q++){const ph=(q*13+G.anim*(down?3:2))%(FY+1),y=down?ph:FY-ph,x0=gx+(hs(q,5)-.5)*wd*.8;if(y>=top&&y<=bot)dot(x0+(x0<gx?-sp:sp),y,q%3?'#5a5460':'#8a8494')}
   if(down&&a>=0&&a<8)for(let q=0;q<10;q++){const th=-Math.PI*(q/9),r=3+a*1.6;dot(gx+Math.cos(th)*r*1.4,FY-Math.abs(Math.sin(th))*r*.8+a*a*.05,q%2?'#000000':'#6a6470')}
   if(par&&(fz||a<6)){const f=fz?1:1-a/6;for(let y=top;y<=bot;y++){if(hs(y,G.anim)>f+.1)continue;dot(gx,y,y%3?DMLB[0]:DMLB[1]);if(fz){dot(gx-1,y,DMLB[2]);dot(gx+1,y,DMLB[2])}}}
   if(diss>0)for(let i=0;i<18;i++){const ph=(i*9+a*1.2)%(FLOOR-6),y=down?6+ph:FLOOR-ph,x0=gx+((i%2)?1:-1)*(sp+5+hs(i,7)*8);if(hs(i,G.anim>>2)<1-diss*.7)dot(x0,y,i%3?'#4a4450':'#6a6470')}};
  col(s,false,{W:24,dl:two?6:16,lim:two?CY+8:0});if(two)col(z,true,{W:14,dl:16,lim:0});
  /* 光が戻る（撃をすべて弾いた）：奪われた光の粒が、刃から主人公の剣へ。当たれば主人公の光が柱へ吸い上げられる */
  if(L.every(parOf)&&az>0&&az<26)mote(48,8,0,12,12,i=>{const q=hs(i,5)*.9;return[lerp(tp.x,hd.x,q),lerp(tp.y,hd.y,q)]},i=>{if(!HERO.on())return[HX+4+hs(i,9)*10,FLOOR-30+hs(i,9)*14];const[h,t2]=HERO.magicBlade(HX+hvX(),FLOOR),q=hs(i,9);return[lerp(h.x,t2.x,q),lerp(h.y,t2.y,q)]},[DMLB[0],DMLB[1],DMLB[2]],14,az);
  L.forEach((x,n)=>{const a=aOf(x);if(x.done&&!parOf(x)&&a>=2&&a<28)mote(16,12+n,2,8,12,i=>[HX-8+hs(i,1)*16,FLOOR-28+hs(i,2)*24],()=>[gx,n?FY:2],[DMLB[1],DMLB[2],'#2a2632'],2,a)})}
 const dmSpan=D=>D.ab[1]-D.ab[0]-9;
 function ldLose(e,R,L2){const k=typeof rlLoseT==='function'?rlLoseT():-1;if(k<0||R.loseDone===G.rlLose)return null;if(R.loseFor!==G.rlLose){R.loseFor=G.rlLose;R.loseSS=G.strikes}
  if(G.state==='enemy'&&G.strikes!==R.loseSS){R.loseDone=G.rlLose;return null}
  const RP=o=>L2?Object.assign({},L2I,RLX(o)):P_(o);return ldK([{t:0,p:RP(LLAST)},{t:6,p:RP(LSTAG),e:'out'},{t:38,p:RP(LSTAG)},{t:54,p:RP(LSTAGK),e:'io'}],k)}
 /* 鍵の先は床に刺さない（bannin.md）：刺さるぶんだけ、手首を折らずに腕ごと持ち上げる（cards.js の liftTip）。鍵を床に突く・膝をつく・ブレイクは床で止まるまで */
 function ldLift(Q){if(Q.sw==null)return Q;Q=Object.assign({},Q);for(let n=0;n<70;n++){const J=joints(LOX,LDH,LORD,Q),ty=J.hdF[1]+Math.sin(Q.sw)*W_KEY.len*LORD.k;if(ty<=LDH)break;const s=Math.cos(Q.sw)<0?.04:-.04;Q.ua+=s;Q.fa+=s;Q.sw+=s}return Q}
 /* 当たりの姿勢で、体のいちばん前（足元のまん中からの画素、前が負） */
 /* 当たりの姿勢（寄せの長さを決める）。触手の撃（腕・背中）は体が前へ出ないので null */
 function ldS(s){if((s.rally||s.crush)&&s.mv!=='arm'){const q=rlWS(s);return P_(q.S)}if(s.mv==='arm'||s.mv==='bk'||s.mv==='lpool'||s.mv==='fing')return null;if(s.counter)return P_(LKUP);if(s.mv==='unl')return P_(s.nth?LUT:LUA);if(s.mv==='thr')return P_(LTH);if(s.mv==='reach')return P_(LTH,-4);if(s.mv==='maw')return Object.assign({},L2I,{door:1.8,lean:.4,x:-14});if(s.nolight)return P_(L2DN);const up=s.mv==='cut2';return P_(LS_[up?'up':'down'],s.nth&&up?-14:-12)}
 const LFR={};function ldFront(s){ldAimAll();const kd=s.mv+(s.nth?1:0)+(s.nolight?'n':'')+(s.rally||s.crush?':'+(s.crush?'crush':s.rk):'')+(s.counter?'c':'');if(!(kd in LFR)){const Q=ldS(s),J=Q&&joints(LOX,LDH,LORD,Q);LFR[kd]=J?Math.min(J.hip[0],J.sc[0],J.head[0],J.footF[0],J.kneeF[0],J.shF[0],J.elF[0])-LOX:null}return LFR[kd]}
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
   for(const s of G.strikes){if(s.mv!=='unl'||!s.nth)continue;const d=G.et-s.impact;if(d>=0&&d<6&&R.scHd)pxStar(R.scHd.x-3,R.scHd.y,[3,2,3,2,1,1][d],s.red?'#ff5a5a':'#ffffff')}}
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
 /* ---- 登録（T132） ---- */
 /* 黒い門番の合図の場所（moves.js の cues の at）：手元の触手は手、マントの払いは裾、兜の目は引いて止まった触手の先、二連撃は刃 */
 function gkTip(J,s,R){const f=G.state==='enemy'&&G.strikes&&gkFake();if(f&&G.et<=f.fk+4&&(!s||G.et<s.start))return J.hdF;if(!s)return J.tip;
  if(s.mv==='cape')return add(J.hip,[8,10]);if(s.mv==='vlash'){const i=gkMain().filter(x=>x.mv==='vlash').indexOf(s),g=R.gkT&&R.gkT[i];return g?g.tipB:J.tip}return tipCut2(J,s)}
 /* 門番 */
 defKind({is:e=>e.key==='samuraiB',own:true,act:true,keep:true,dx:true,
  posture:pose,draw:(B,e,R,posture,t)=>knight(B,OX,H,GATE,posture,t),
  pre:(B,J,e,R,posture,t)=>kinRx(B,J,R,t),
  post:(B,J,e,R,t)=>{if(R.key==='bored'&&G.bored&&J.tip)tapFx(B,Math.round(J.tip[0]),t-G.bored.at);gtFx2(B,J,e,R,t)},
  tip:(e,R,x,y,s)=>scr(tipCut2(R.J,s),x,y),
  bored:()=>({len:BORED_LEN,taps:BORED_TAPS})});
 /* 黒い門番（T084） */
 defKind({is:isGK,trCol:'p'/* 資料集の黒い門番の二連撃は紫の軌跡（dg_two） */,own:true,act:true,
  posture:pose,draw:(B,e,R,posture,t)=>knight(B,OX,H,gkTurning(e,R)?GATE:DGATE,posture,t),
  pre:(B,J,e,R,posture,t)=>{if(!gkTurning(e,R)){gkTents(B,J,R);gkHand(B,J)}
   if(R.key==='enter'&&G.enter)gkTurnPost(B,J,posture,t);/* T005 */
   kinRx(B,J,R,t);gtDown(B,J,e,R)/* 門の系統の撃破で体が溶ける（T088） */},
  post:(B,J,e,R,t)=>{gtFx(B,J,e,R,t);/* 門の系統のパリィされ・ブレイク・やられ（T087） */if(!gkTurning(e,R)){aura(B,DGATE.aura,t);gkGather(B,J)}},
  tip:(e,R,x,y,s)=>scr(gkTip(R.J,s,R),x,y),fx:gkFx,
  down:()=>({len:DG_DOWN_LEN,flash:DG_FLASH,y:DG_FLASH_Y,mat:KODG}),
  enter:()=>DG_TURN_LEN});
 /* 門のぬし（T085）と暗い門のぬし（T086） */
 defKind({is:isLD,own:true,act:true,keep:true,
  posture:pose,size:[LDW,LDH],draw:(B,e,R,posture,t)=>knight(B,LOX,LDH,isL2(e)?LORD2:LORD,posture,t),
  pre:(B,J,e,R)=>gtDown(B,J,e,R),
  post:(B,J,e,R,t)=>{gtFx(B,J,e,R,t);gtFx2(B,J,e,R,t);ldDmFill(B,J);
   ldMagFx(B,J,e,R,t);if(isL2(e)){aura(B,LORD2.aura,t);l2Post(B,J);ldGrip(B,J,e,R)}
   else{aura(B,LORD.aura,t);/* 封印が脈打つ（l_seal）：一度斬られてからは、胸の封印のひびの奥の赤い目が40Fごとに脈打つ */if(e.hp<e.hpMax&&(R.key==='idle'||R.key==='brk')&&(t%40)<20){const c=add(J.sc,[0,5*J.k]);for(let yy=-3;yy<=3;yy++)for(let xx=-3;xx<=3;xx++)if(xx*xx+yy*yy<=9&&((xx+yy)&1))B.set(c[0]+xx,c[1]+yy,'#ff3050',5)}}},
  /* 合図は鍵の先（二連撃・突き・ふりの紫の輪とも） */
  tip:(e,R,x,y,s)=>scr((s&&s.mv==='unl'&&s.nth?R.J.hdF:R.J.tip)||R.J.hdF,x,y,LDW,LDH)/* 解錠のひねりの合図は柄を握る手（刺さった鍵の先は主人公の向こうで見えない。T253） */,fx:ldFx,star:(J,x,y)=>scr(J.head,x,y,LDW,LDH),
  bored:()=>({len:220,taps:[]}),
  slide:(e,s,d)=>{const fr=ldFront(s);if(fr==null)return 0;/* 触手の撃（腕・背中）は、体は前へ出ない（触手が届く） */const LS=s.nth>0&&!s.rally&&!s.lead?3:(e.lungeF||4),u=s.mv==='unl'&&s.nxG&&d>=0&&d<=s.nxG?1:d>-LS&&d<9?(d<0?(LS+d)/LS:afterL(s,d)):0,L=lungeDist(e);/* 解錠：鍵を刺したまま、次のひねりまで前に出ている */return L>0?u*Math.max(0,ENX(e)-(HX+P.posLordNear)+fr)/L:0},
  shw:()=>22,cut:()=>({l:LOX-28,w:56})});
});
