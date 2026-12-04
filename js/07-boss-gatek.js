/* ===== 黒い門番（覚悟3・6階の中ボス）：深淵に飲まれかけた門番。剣はそのまま、触手が勝手に襲う ===== */
function gateKTurn(){const e=G.en,last=e.lastMv;e.tn=(e.tn||0)+1;const R=P.cueF;
 const mv=dbg.lordMv||G.pmv||(e.demo?'two':pick(['two','vlash','cape','yank','beat'].filter(m=>m!==last)));e.lastMv=mv;
 /* 時刻は資料集（design/chars/gate.md の「数値」、design/v2/moves.js の dg_two・dg_feint・dg_sweep・dg_eyes）に合わせる（T084） */
 if(mv==='two')return[{pre:P.preGateK2,mv:'cut',m:1},{pre:8,mv:'cut2',m:1,iv:'ivGateK2'}];
 /* 手元の触手：紫の輪から【予兆から着弾までのフレーム】後に、のびかけた触手が止まって引っこむ（ふり）。ふりから【ふりのあとの間】後に本物の合図 */
 if(mv==='yank')return[{fake:true,pre:P.preGateKYank,mv:'yank',aft:'afGateK'},{mv:'cut',m:1.3}];
 /* 鎖の拍（dg_beat。T033）：黒い鎖で床を3回打ち（拍は【鎖の拍の拍の間】ごと）、3拍目と同時に予兆、4拍目に鎖が床をすべって来る。拍の時刻は合図からの差（beats） */
 if(mv==='beat'){const I=P.ivGateKBeat;return[{pre:P.preGateKBeat+2*I,mv:'chain',m:1.2,beats:[-2*I,-I,0]}]}
 if(mv==='cape')return[{pre:P.preGateKCape,mv:'cape',m:1.5,red:Math.random()<.5}];
 /* 兜の目→触手は予告の連撃（yokoku）：目が開くたびに予告（28Fおき）→ 全部が引いて止まる → 一本目にだけ予兆 → 予告と同じ順・同じ間で来る。続きの撃の合図は【速い連撃の二撃目以降の合図】に従う */
 const E0=P.preGateKEye,ord=shuffle([0,1,2]),L=ord.map((h,i)=>({ping:true,pre:i?R:E0,note:h}));ord.forEach((h,i)=>L.push(Object.assign({m:.9,mv:'vlash',ten:h,note:h,rhythm:true,yokoku:true,st:E0+R*i},i?{gap:R,cl:R}:{pre:P.preGateKEyeCue,cl:R})));tipOnce('eye',EYE_TIP);return L}
/* ---- 鎖の拍（design/v2/moves.js の dg_beat・DGB。T033）：?new のありなしで同じ。鎖は敵の一部（drawEnemy の中で描く）、打ち跡は床に残るもの（drawFloorMarks。床で切らない） ---- */
function chainS(){return G.state==='enemy'&&G.strikes&&G.strikes.find(s=>s.mv==='chain'&&!s.cx)}
/* i 拍目の打ち跡の x：主人公の位置から取る（三つ目が【鎖の拍の三つ目の打ち跡】、そこから【鎖の拍の打ち跡の間隔】ずつ黒い門番の側へ） */
function chainMarkX(i){return Math.round(heroX()+P.posGateKMarkNear+P.posGateKMark*(2-i))}
/* 打ち跡の形（資料集の DGB.crack のまま）：rows＝[深さ, 黒の左, 右]、br＝枝のひび、ch＝欠けた石（1＝明るい灰） */
const CHAIN_CRACK=[{rows:[[0,-4,3],[1,-3,1],[2,-3,-1],[2,1,2],[3,-2,-1],[4,-1,-1]],br:[[4,1],[5,2],[-5,1],[2,3]],ch:[[-6,-1,1],[5,-1,0],[6,0,1]]},
 {rows:[[0,-2,5],[1,-1,4],[2,0,2],[3,1,1],[1,-3,-3]],br:[[-4,1],[-5,2],[-6,2],[3,3],[6,1]],ch:[[-3,-1,0],[7,-1,1],[8,0,0],[-7,0,1]]},
 {rows:[[0,-5,1],[0,3,4],[1,-4,0],[1,3,3],[2,-2,0],[3,-2,-2],[4,-3,-3]],br:[[2,1],[5,1],[6,2],[-6,1],[-4,5]],ch:[[-7,-1,1],[3,-1,0],[6,0,1],[-8,0,0]]}];
/* 打ち跡：打った所に床をえぐった黒い割れ目が残る（光らない。ふちは割れた石の鈍い灰で、暗いステージでも床から浮かせる）。当たりの12F後まで */
function drawFloorMarks(){const s=chainS();if(!s||G.et>=s.impact+12)return;const D='#06030a',GR='#6a6470',g='#4a4652';
 s.beats.forEach((b,i)=>{if(G.et<s.cue+b)return;const mx=chainMarkX(i),SH=CHAIN_CRACK[i];
  for(const[dy,x0,x1]of SH.rows){for(let dx=x0;dx<=x1;dx++)px(mx+dx,FLOOR+dy,D);px(mx+x0-1,FLOOR+dy,dy<2?GR:g);px(mx+x1+1,FLOOR+dy,(dy+i)%2?GR:g)}
  for(const[dx,dy]of SH.br)px(mx+dx,FLOOR+dy,D);for(const[dx,dy,c]of SH.ch)px(mx+dx,FLOOR+dy,c?GR:g)})}
/* 鎖：h＝鎖を持つ手（画面）。打つ8F前（一つ目は6F前）に持ち上がり、打つとその拍の打ち跡の上に落ちる。打った瞬間に暗い紫の土煙。
   4拍目（当たり）は、三つ目の打ち跡から床をすべって主人公へ来る。合図の場所（三つ目の打ち跡の上）を G.lordTip に置く */
function drawChainBeat(s,h,v,e,cur){const mix1=(a,b,u)=>a+(b-a)*u;const T=G.et,bt=s.beats.map(b=>s.cue+b),hit=s.impact,c1=nCol('#22142e',v,e.tint),c2=nCol('#4e2c70',v,e.tint);if(T<s.start)return;
 if(T<hit-6){let k=0;for(let i=0;i<3;i++)if(T>=bt[i]-8)k=i;const up=bt.some(b=>T>=b-8&&T<b),tx=chainMarkX(k);
  for(let i=0;i<20;i++){const u=i/20,x=mix1(h[0],tx,u),y=up?mix1(h[1],FLOOR-10,u)-Math.sin(u*3.14)*4:mix1(h[1],FLOOR-1,Math.min(1,u*1.3));px(x,Math.min(FLOOR-1,y),i%2?c1:c2)}
  for(let i=0;i<3;i++){const b=bt[i];if(T>=b&&T<b+6){const u=T-b,mx=chainMarkX(i);for(let j=0;j<5;j++)px(mx-4+j*2,FLOOR-1-((u+j)%3)-(u>>1),nCol(j%2?'#3a2450':'#2a1a38',v,e.tint))}}}
 else if(T<hit+16){const u=Math.min(1,(T-hit+6)/6),k=T<hit+4?1:Math.max(0,1-(T-hit-4)/12),x0=chainMarkX(2),ex=mix1(x0,heroX()+8,u*k);
  for(let i=0;i<26;i++){const q=i/26,x=q<.5?mix1(h[0],x0,q*2):mix1(x0,ex,(q-.5)*2),y=q<.5?mix1(h[1],FLOOR-1,q*2):mix1(FLOOR-1,FLOOR-10,(q-.5)*2*u*k)-Math.sin((q-.5)*6.28)*3*u;px(x,Math.min(FLOOR-1,y),i%2?c1:c2)}}
 if(s===cur)G.lordTip={x:chainMarkX(2),y:FLOOR-3}}
function tentStab(s,R,poise,side,H2,v,e,cur,r0){const d=G.et-s.impact,SW=5,C1=[R[0]-2,R[1]+6];let E,C2;
 if(d>0){const q=Math.min(1,d/10);E=lerp2(H2,side,q);C2=lerp2([H2[0]+26,H2[1]-30],[R[0]-4,R[1]+4],q)}
 else if(d>=-SW){const t=(d+SW)/SW,q=t*t;E=lerp2(poise,H2,q);C2=lerp2([poise[0]+6,poise[1]-10],[H2[0]+26,H2[1]-30],q)}
 else{const u=Math.min(1,Math.max(0,(G.et-s.start)/10)),ea=1-(1-u)*(1-u);E=lerp2(side,poise,ea);C2=lerp2([R[0]-4,R[1]+4],[poise[0]+6,poise[1]-10],ea)}
 lordTent([R,C1,C2,E],r0,.9,v,e,22);{const a=eyeAge(s);if(a>=0)abyssEye(E[0],E[1]-1,a)}
 if(d>=-SW&&d<=0)for(let j=1;j<=3;j++){const q=Math.max(0,((d+SW)/SW)-j*.16),P2=lerp2(poise,H2,q*q);px(P2[0],P2[1],j<2?'#ffffff':'#e0c8ff')}
 if(s===cur)G.lordTip={x:Math.round(E[0]),y:Math.round(E[1])}}
function tentSweep(s,R,v,e,cur){const d=G.et-s.impact,SW=6,H2=[HX+14,FLOOR-3],rest=[R[0]+4,R[1]+3],up=[R[0]+6,R[1]-22],C1=[R[0]+8,R[1]+2];let E,C2;
 if(d>0){const q=Math.min(1,d/12);E=lerp2(H2,rest,q*q);C2=lerp2([(R[0]+H2[0])/2,FLOOR-1],[R[0]+12,R[1]-4],q)}
 else if(d>=-SW){const t=(d+SW)/SW,q=t*t;E=lerp2(up,H2,q);C2=lerp2([R[0]+12,R[1]-24],[(R[0]+H2[0])/2,FLOOR-1],q)}
 else{const u=Math.min(1,Math.max(0,(G.et-s.start)/14)),ea=1-(1-u)*(1-u);E=lerp2(rest,up,ea);C2=lerp2([R[0]+12,R[1]-4],[R[0]+12,R[1]-24],ea)}
 lordTent([R,C1,C2,E],3,1.2,v,e,30);
 if(d>=-SW&&d<=0)for(let j=1;j<=4;j++){const q=Math.max(0,((d+SW)/SW)-j*.14),P2=lerp2(up,H2,q*q);px(P2[0],P2[1],j<2?'#ffffff':'#e0c8ff')}
 if(s===cur)G.lordTip={x:Math.round(E[0]),y:Math.round(E[1])}}
/* 門のぬし：1本目を削りきると膝をつき、深淵を解き放って第2形態（体力は満タンに戻る） */
function lordPhase2(quiet){const e=G.en;e.p2=true;e.finale=false;e.finFail=0;e.hp=1;e.p2From=G.state;G.strikes.forEach(x=>x.done=true);G.act=null;e.broken=0;e.brk=0;e.brkPend=0;e.stance=false;e.rage=true;e.roared=true;
 G.state='roar';G.t=0;G.rh=0;G.stop=12;if(!quiet){flash(['#ffffff','#000000','#ffffff','#000000']);SFX.ko();shake(P.shake*1.4)}else{SFX.thud(1);shake(P.shake*.6)}text((HX+EX)/2+10,FLOOR-60,`${e.name}が膝をついた……`,'#e8c46a',true,ROAR_HOLD+20);msg(`${e.name}が膝をついた……`)}

