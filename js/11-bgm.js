/* ===== 暗い穴・黒い門番の絵・門のぬしのコマ・並びの道具 =====
   （ここにあった前の BGM は T301 で js/11m-music.js と js/11s-songs.js に作り直した） */
function holeItems(){return[{l:'のぞいてみる',h:'',a:()=>{G.order.push('fallen');G.csel=0;G.hero.hp=G.hero.max;G.hero.pot=Math.max(G.hero.pot,3);SFX.full();startBattle(G.bi+1,false);text(HX,FLOOR-44,'HP・薬 全快','#9dffc4',true)}},{l:'立ち去る',h:'',a:()=>{G.state='clear';G.t=P.clearPageF+31;G.csel=0;bookClear();G.clr.left=true}}/* T319：倒した喜びは穴の前に見せたので、ここは結果の画面だけ（クリアは二重に数えない。T318） */]}
function holeStep(){if(G.t%4===0){const a=Math.random()*Math.PI*2;G.pts.push({x:EX+Math.cos(a)*10,y:FLOOR-1,vx:-Math.cos(a)*.25,vy:-.2-Math.random()*.5,t:0,life:30,col:Math.random()<.3?'#c89aff':'#4a2260',sz:1,drag:.98,g:-.01})}const T=P.holeGrowF;if(G.t<T&&G.t%30===0){SFX.gateHum();shake(1+3*G.t/T)}if(G.t===T){SFX.whisper();SFX.thud(1);shake(4)}}
function drawHole(){const st=G.state==='hole'?1-(1-Math.min(1,G.t/P.holeGrowF))**2:G.state==='enter'&&G.en&&G.en.key==='fallen'&&G.enter?Math.max(0,1-G.enter.t/120):0;if(st<=0)return;
 const cx=EX,cy=FLOOR,rw=Math.round(16*st),rh=Math.max(1,Math.round(4*st));
 for(let yy=-rh;yy<=rh;yy++){const ww=Math.round(rw*Math.sqrt(Math.max(0,1-(yy*yy)/(rh*rh+.01))));if(ww<=0)continue;l.fillStyle='#4a2260';l.fillRect(cx-ww-1,cy+yy,ww*2+3,1);l.fillStyle='#050208';l.fillRect(cx-ww,cy+yy,ww*2+1,1)}
 for(let i=0;i<6;i++){const a=G.anim*.05+i*1.05,r=rw*.7;px(cx+Math.cos(a)*r,cy+Math.sin(a)*rh*.6,i%2?'#9060ac':'#c89aff')}}
/* 黒い門番：多枚絵になったので、触手の付け根は絵ごとの基準点から取る */
function drawGateK(e,x,y,v){const fr=lordFrame(e),A=LANC[fr]||LANC.lK_idle,ns=G.state==='enemy'&&G.strikes&&G.strikes.find(s=>!s.done),k=ns&&G.et>=ns.start?Math.max(0,1-Math.abs(G.et-ns.cue)/10):0,ct=nCol('#4a2260',v,e.tint),cT=nCol('#c070e0',v,e.tint);G.lordTip=null;
 const FR=[-5,-3,-1,1,3,5].map((dx,j)=>[x+A.vz[0]+dx,y+A.vz[1]+(j%2)]),LN=[7,11,9,6,10,8];
 if(!G.ko){for(let j=0;j<6;j++){const R=FR[j],L=LN[j];for(let i=0;i<L;i++){const f=i/L,sw=Math.sin(G.anim*.08+j*1.7+i*.5)*f*2.2,cu=-k*f*f*(6+j);px(Math.round(R[0]+sw+cu),R[1]+Math.round(i*(1-.3*k)),i===L-1?cT:ct)}}
  for(let j=0;j<3;j++){const R=[x+A.cp[0]+j*3,y+A.cp[1]+1];for(let i=0;i<6;i++){const f=i/6,a=Math.sin(G.anim*.07+j*2.1)*.8+.6+f*.9;px(Math.round(R[0]+Math.cos(a)*i*1.1),Math.round(R[1]-Math.sin(a)*i*1.1+i*.3),i===5?cT:ct)}}}
 if(G.state==='enemy'&&G.strikes){const cur=ns;
  for(const s of G.strikes){if(s.cx)continue;const d=G.et-s.impact;
   if(s.fake){if(s.mv==='yank'&&G.et>=s.start&&G.et<=s.end){const H=[x+A.fh[0],y+A.fh[1]];for(let i=0;i<10;i++){const a=i*.7+G.anim*.3;px(H[0]+Math.cos(a)*3.5,H[1]+Math.sin(a)*2.2,i%2?ct:cT)}}continue}
   if(G.et<s.start||d>12)continue;
   if(s.mv==='vlash'){const j=(s.ten||0)%4+1,R=[FR[j][0],FR[j][1]+3];tentStab(s,R,[R[0]-10-(s.ten||0)*10,R[1]-24+(s.ten||0)*8],[R[0]-2,R[1]+8],[HX+16,FLOOR-20],v,e,cur,2.2)}
   else if(s.mv==='cape')tentSweep(s,[x+A.cp[0]+3,y+A.cp[1]],v,e,cur);
   else if(s.mv==='chain')drawChainBeat(s,[x+A.bh[0],y+A.bh[1]],v,e,cur)}drawFloorMarks()}
 if(ns&&(ns.mv==='vlash'||ns.mv==='cape'||ns.mv==='chain')&&G.lordTip)return G.lordTip;
 if(ns&&ns.mv==='cut2')return{x:x+A.bh[0]+2,y:y+A.bh[1]-2};
 return{x:x+A.fs[0],y:y+A.fs[1]}}
function lordFrame(e){const F=e.skin==='R'?'lR_':e.skin==='F'?'lF_':e.skin==='G'?'lG_':e.skin==='K'?'lK_':e.form==='B'?'lB_':'lA_',SUB=e.skin==='G'||e.skin==='K',
 ok=f=>NSPR[F+f]?F+f:F+'idle',I=(e.skin==='R'&&e.p2)?((G.anim>>5)%2?'hi2':'hi'):((G.anim>>5)%2?'idle2':'idle');
 if(G.state==='enter')return ok(G.enter?G.enter.f:'idle');
 if(G.state==='roar')return e.skin==='R'?(G.t<22?'lR_clash':'lR_hi'):e.skin==='F'?(G.t<26?'lF_kneel':'lF_mawR'):(G.t<26?'lA_kneel':'lB_mawR');
 if(G.ko)return ok(G.ko.lordF||(e.cine?'clash':'kneel'));
 if(e.broken)return ok('kneel');
 if(G.state==='enemy'&&G.strikes){
  const r=G.strikes.filter(s=>s.done&&!s.cx&&!s.fake&&s.impact<=G.et&&G.et<s.impact+12).pop();
  if(r&&r.res==='parry'&&G.et<r.impact+5)return ok('clash');
  const s=G.strikes.find(s=>!s.done);
  if(s&&s.rally&&G.rally&&G.rally.on&&G.et<s.start)return ok('clash');
  if(s&&G.et>=s.start){const m=LMV[s.mv]||LMV.cut,d=G.et-s.impact;
   if(s.fake){const k=G.et-(s.fk!=null?s.fk:s.cue);return ok(s.mv==='cut'||s.mv==='yank'||SUB?(k>=6?'cutS':k>=3?'cutM':'cutR'):(k>=2&&k<10?'thrS':'thrR'))}
   return ok(d>=-3?m[1]:m[0])}
  if(r)return ok(r.res==='parry'?'clash':(LMV[r.mv]||LMV.cut)[2]);
  if((G.pings||[]).some(pg=>!pg.done)||(s&&(s.mv==='bk'||s.mv==='vlash')))return ok(SUB?'idle':'mawR');
 }
 if(e.stance)return ok('guard');
 return ok(I)}

function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
function makeOrder(K){K=K??(G&&G.K!=null?G.K:1);const P1=a=>pick(a),P2=(a,b)=>{const x=pick(a);return[x,pick(b.filter(k=>k!==x))]};
 /* 新しい動きは中ボス・ボスで初めて出会う：突進=大イノシシ、連撃=門番、フェイント=うそつきの影、居合=浪人頭、投げ物と拍=小鬼のおかしら、チクタク=人形改、足音=大亡霊 */
 if(K<=0){const[f1,f2]=P2(['shroom','armor'],['shroom','armor','bomb']);return[f1,f2,'boarM','gslime',P1(['boar','bomb','armor'].filter(k=>k!==f2)),'samuraiB']}
 if(K===1){const[f1,f2]=P2(['slime','bat','boar'],['slime','bat','shroom','armor','bomb']);return[f1,f2,'shadeM',P1(['shade','armor','boar']),'gslime','samuraiM',P1(['samurai','bomb']),'dragon']}
 if(K===2){const[f1,f2]=P2(['boar','bat','slime'],['armor','bomb','shade','samurai']);return[f1,f2,'impM',P1(['imp','golem','beast']),'gslime','dollM',P1(['doll','golem','beast']),'dragon']}
 if(K===3){const[f1,f2]=P2(['imp','boar','beast'],['doll','bomb','shade','golem']);return[f1,f2,'ghostM',P1(['ghost','samurai']),'gslime','samuraiB',P1(['ghost','shade','doll']),'dragon']}
 const[f1,f2]=P2(['imp','beast','doll','ghost'],['bomb','shade','golem','samurai','doll']);return[f1,f2,P1(['impM','dollM','ghostM']),P1(['ghost','samurai','golem']),'gslime','samuraiB',P1(['ghost','shade','doll','beast']),'dragon','lord']}

function aliveIdx(){const e=G.en;if(!e||!e.uhp)return[0];const a=[];e.uhp.forEach((v,i)=>{if(v>0)a.push(i)});return a.length?a:[e.uhp.length-1]}
function aliveN(){const e=G.en;if(e&&e.uhp)return Math.max(1,e.uhp.filter(v=>v>0).length);return e&&e.swarm?Math.max(1,Math.ceil(e.hp/(e.hpMax/e.swarm)-1e-6)):1}
function mixHex(a,b,t){const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),f=(sh)=>Math.round(((A>>sh)&255)*(1-t)+((B>>sh)&255)*t);return'#'+[16,8,0].map(sh=>f(sh).toString(16).padStart(2,'0')).join('')}

