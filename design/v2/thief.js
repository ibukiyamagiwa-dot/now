/* ===== 牙の盗賊（モブ。生きているもの） =====
   門の奥の宝を狙う人間。下から何かが上がってきて上の階へ逃げてきたイノシシを狩り、その牙で手甲の爪を作った（「牙」の由来）。
   見た目の決まり（2026-12-10 Ibuki、案A）：
   - 人型（小さい）の骨格。主人公と同じくらいの背を、いつも低くかがめている。頭巾と口布で顔は見えず、頭巾の奥に光らない目が二つ。
   - 手前の手に、獣（イノシシ）の牙三本を並べた手甲の爪。爪がこの組の攻撃するもの。
   - 腰の帯に短剣の鞘が三つ（帯に残っている数＝これから投げられる数）。背に大きな袋。見切りを盗むと、袋がふくらむ。
   - いちばん大事な原則（構えで数が分かる）：短剣は持った本数を、本数ごとにちがう構えで見せる。
     三本＝奥の手で三本を扇に開き、頭の上へ掲げる。二本＝両手に一本ずつ持ち、顔の前で交差させる。一本＝奥の手で逆手に持ち、ひざの前へ低く構える。
     爪（白・一撃）＝床すれすれまでかがみ、爪を体のうしろへ低く引いて止まる。
   - 合図は攻撃するものに出す：短剣は次に投げる短剣の切っ先、爪はまん中の牙の先。
   - 体の色は光らない。牙はくすんだ象牙色（合図の白より暗く）。盗んだ見切りの光だけ、主人公の色（うすい青）でかすかに見える。 */
const THV={
 n:{lbl:'覚悟1 ふつう',name:'牙の盗賊',cl:['#2a2016','#4e3e2a','#6e5838','#8c7450'],hood:['#262a1e','#424832','#5e6446'],vein:0,eyes:2,seep:0},
 r:{lbl:'覚悟2 赤い',name:'赤い牙の盗賊',cl:['#2e1612','#5a2e24','#7a4432','#985a44'],hood:['#2e1812','#4e2a20','#6a3c2e'],vein:1,eyes:2,seep:0},
 k:{lbl:'覚悟3 黒い',name:'黒い牙の盗賊',cl:['#161416','#2e2a2c','#443e40','#5a5254'],hood:['#121012','#242022','#363234'],vein:2,eyes:2,seep:1},
 v:{lbl:'覚悟4 紫の',name:'紫の牙の盗賊',cl:['#1a1224','#342842','#4a3a5c','#625074'],hood:['#160e1e','#2a1e36','#3e2e4c'],vein:2,eyes:3,seep:2}};
const THSKIN=['#4a3426','#6e4e3a'],THEYE='#a8925a',THEYE3='#7a3a50',THSCARF=['#2a241c','#4a4034','#665a48'],THBELT=['#1e1610','#34281c','#4a3a28'],
 THTUSK=['#6e6450','#a49a7e','#c2b898'],THSTEEL=['#4e505c','#8a8e9c','#aeb2c0'],THGRIP='#3a2420',THSACK=['#4a3c2a','#726044','#92805e'],THROPE='#8a7a58',THSILVER=['#5e6270','#9aa0b0','#c4c8d4'],THVEIN='#1a1220';
Object.assign(PDEF,{belt:3,dB:0,dF:0,dRB:0,dRF:0,bag:0,clawUp:0});
/* 短剣一本：柄を手に、刃を ang の向きへ。刃は黒で縁どる（刃の位置がいちばん大事な情報）。切っ先を返す */
function thDagger(B,hd,ang,k,tag){const u=dir(ang,1),n=[-u[1],u[0]],P=(a,b)=>[hd[0]+u[0]*a+n[0]*b,hd[1]+u[1]*a+n[1]*b],L=9.4*k;
 B.line(...P(-2*k,0),...P(0,0),THGRIP,tag||1);B.set(...P(-2.6*k,0),THSTEEL[1],tag||1);
 B.poly([P(.6*k,-1.6),P(L*.75,-1.4),P(L+1.2,0),P(L*.75,1.4),P(.6*k,1.6)],OUT,null,null,tag||1);
 B.line(...P(1*k,0),...P(L,0),THSTEEL[2],tag||1);B.line(...P(1*k,.6),...P(L*.8,.6),THSTEEL[1],tag||1);
 B.line(...P(.4*k,-1.4*k),...P(.4*k,1.4*k),THSTEEL[0],tag||1);return P(L,0)}
/* 手に持った短剣（n本）を扇に開く。最初に投げる一本が [0]（いちばん外側） */
function thFan(B,hd,base,n,k,sp){const out=[];for(let i=0;i<n;i++){const a=base+(i-(n-1)/2)*(sp||.55);out.push({a,i})}
 out.sort((p,q)=>q.a-p.a);/* 外側（角度の大きい方）から投げる */return out.map(o=>thDagger(B,hd,o.a,k))}
function thLimb(B,a,b,r,V,front){const C=V.cl;B.thick(a,b,r,front?C[1]:C[0],front?C[2]:C[1],C[0])}
function thiefFig(B,ox,oy,S,P0,T){const P=Object.assign({},PDEF,S.pose||{},P0||{}),J=joints(ox,oy,S,P);J.P=P;const k=S.k,V=THV[P.tint]||THV.n,C=V.cl,L=-J.lean,h=J.hip,tk=S.tk||PRO.tk;
 const R=v=>add(h,rot([v[0],v[1]*(v[1]<0?tk:1)],L));
 /* 背の袋：盗んだものを詰める。見切りを盗むと、ふくらむ（P.bag 0〜1） */
 const bg=P.bag||0,bc=R([8*k,-10.5*k-bg*1.6*k]),br=(6+bg*2.6)*k;J.bag=bc;
 B.disc(bc[0],bc[1],br,THSACK[0],THSACK[1],OUT);B.disc(bc[0]-.6,bc[1]-.6,br*.72,THSACK[1],THSACK[2],THSACK[0]);
 for(let i=0;i<3;i++)B.set(bc[0]+br*.2+i,bc[1]+br*.35-i,THSACK[0],1);/* つぎあての縫い目 */
 const mo=[bc[0]-br*.35,bc[1]-br*.85];B.disc(mo[0],mo[1],1.3*k,THSACK[2],THSACK[2],THSACK[0]);
 /* 袋の口金：古い銀の鍔（先に降りて倒れた誰かの剣のもの）。光は銀にしかたまらないので、こぼれた見切りの光は、この鍔に吸い寄せられる */
 B.line(mo[0]-2,mo[1]-1,mo[0]+2,mo[1]-2,THSILVER[1],1);B.set(mo[0]-2,mo[1]-1,THSILVER[0],1);B.set(mo[0]+2,mo[1]-2,THSILVER[0],1);B.set(mo[0],mo[1]-2,THSILVER[2],1);B.set(mo[0],mo[1],THROPE,1);J.bagMouth=[mo[0],mo[1]-2];
 if(bg>.05&&((T>>3)%3!==0)){/* 袋の口から、盗んだ見切りの光がかすかにもれる（主人公の色） */B.set(mo[0]-1,mo[1]-1-((T>>2)%2),HSL[1],1);if(bg>.6)B.set(mo[0]+1,mo[1]-2,HSL[2],1)}
 if(V.seep){/* 黒い段から、袋の底からくらやみがしみ出す（盗んだ光が、袋の中で黒く変わっている） */const n=V.seep*2+1;for(let i=0;i<n;i++){const x=bc[0]-br*.5+i*(br/n)*1.4,d=((T>>2)+i*3)%7;B.set(x,bc[1]+br-.5+(d>4?1:0),INK.col,1);if(V.seep>1&&d>2&&d<6)B.set(x,bc[1]+br+d-2,INK.lo,1)}}
 /* 奥の腕と脚 */
 thLimb(B,J.shB,J.elB,1.5*k,V,false);thLimb(B,J.elB,J.hdB,1.4*k,V,false);B.disc(J.hdB[0],J.hdB[1],1.5*k,THSKIN[0],THSKIN[1],OUT);
 thLimb(B,J.hpB,J.kneeB,1.9*k,V,false);thLimb(B,J.kneeB,J.footB,1.6*k,V,false);
 B.poly([[J.footB[0]-4.2*k,oy],[J.footB[0]+1.8*k,oy],[J.footB[0]+1.4*k,oy-2.6*k],[J.footB[0]-1.6*k,oy-2.8*k]],THBELT[0],THBELT[1],OUT);
 /* 胴：短い革の胴着。袋の負い紐が肩から腰へ斜めに走る */
 B.poly([R([-4*k,1.5*k]),R([4*k,1.5*k]),R([4.8*k,-6*k]),R([3.6*k,-13.6*k]),R([-3.4*k,-13.6*k]),R([-4.8*k,-6*k])],C[1],C[2],C[0]);
 B.poly([R([-3.6*k,-6*k]),R([-1*k,-6*k]),R([-1.2*k,-12.6*k]),R([-3*k,-12.6*k])],C[2],C[3],C[1]);
 {const a=R([-3.2*k,-12.8*k]),b=R([3.8*k,-2.6*k]);B.line(a[0],a[1],b[0],b[1],THBELT[1],1);B.line(a[0]+1,a[1],b[0]+1,b[1],THBELT[0],1)}
 /* 帯と、短剣の鞘三つ（帯に残っている数＝これから投げられる数）。抜いた鞘は空のまま */
 B.poly([R([-4.4*k,-.4*k]),R([4.4*k,-.4*k]),R([4.4*k,-2.8*k]),R([-4.4*k,-2.8*k])],THBELT[1],THBELT[2],THBELT[0]);
 for(let i=0;i<3;i++){const x=-3.2+i*1.9,a=R([x*k,-1.6*k]),b=R([(x+.9)*k,3.2*k]);B.line(a[0],a[1],b[0],b[1],THBELT[0],1);B.set(b[0],b[1],THBELT[2],1);
  if(i<(P.belt||0)){const g=R([(x-1)*k,-5*k]);B.line(a[0],a[1],g[0],g[1],THGRIP,1);B.set(g[0],g[1],THSTEEL[1],1);B.set(a[0],a[1],THSTEEL[0],1)}}
 /* 手前の脚：布を巻いた足 */
 thLimb(B,J.hpF,J.kneeF,2*k,V,true);thLimb(B,J.kneeF,J.footF,1.7*k,V,true);for(let i=1;i<4;i++){const p=[lerp(J.kneeF[0],J.footF[0],i/4.5),lerp(J.kneeF[1],J.footF[1],i/4.5)];B.set(p[0]-1,p[1],C[0],1);B.set(p[0],p[1],C[0],1)}
 B.poly([[J.footF[0]-4.6*k,oy],[J.footF[0]+1.8*k,oy],[J.footF[0]+1.4*k,oy-2.8*k],[J.footF[0]-1.8*k,oy-3*k]],THBELT[1],THBELT[2],OUT);
 /* 頭：頭巾。とがった先が後ろへ垂れる。顔の穴の奥は暗く、光らない目が二つ。口布で顔の下を隠す */
 const hk=k*(S.hk||PRO.hk),a=-J.lean-(P.hd||0),H=v=>add(J.head,rot([v[0]*hk,v[1]*hk],a)),HC=V.hood;
 B.poly([H([-3.8,3.6]),H([-4.4,-.8]),H([-3,-4.4]),H([0,-5.2]),H([3.2,-4.2]),H([5.6,-2.4+Math.sin(T*.06)*.4]),H([6.6,.6]),H([4.2,1]),H([4,4])],HC[1],HC[2],HC[0]);
 B.poly([H([-4.2,-1.8]),H([-1.4,-2.2]),H([-.9,1.6]),H([-4.2,2.2])],'#0c080a',null,null,1);
 for(let x=-3.8;x<=-1.4;x+=.5)B.set(...H([x,-.3]),THSKIN[0],1);
 const E=V.eyes>=3?[-3.4,-2]:[-3.4,-2];for(const x of E)B.set(...H([x,-.4]),THEYE,2);if(V.eyes>=3)B.set(...H([-2.7,-1.6]),THEYE3,2);
 B.poly([H([-4.6,.6]),H([-.8,.4]),H([-.4,3.4]),H([-1.6,4.6]),H([-4.6,3.8])],THSCARF[1],THSCARF[2],THSCARF[0]);
 B.set(...H([-.2,4.4]),THSCARF[0],1);B.set(...H([.4,5.2]),THSCARF[1],1);/* 口布の結びの端 */
 /* 手前の腕：手甲と、イノシシの牙三本の爪 */
 thLimb(B,J.shF,J.elF,1.6*k,V,true);thLimb(B,J.elF,J.hdF,1.5*k,V,true);
 {const u=[J.hdF[0]-J.elF[0],J.hdF[1]-J.elF[1]],l=Math.hypot(u[0],u[1])||1,d=[u[0]/l,u[1]/l],n=[-d[1],d[0]];
  B.thick([J.elF[0]+u[0]*.35,J.elF[1]+u[1]*.35],J.hdF,1.7*k,THBELT[1],THBELT[2],THBELT[0]);/* 手甲（革） */
  const cu=(P.clawUp||0)*.6,tips=[];for(const s of[-1,0,1]){const r0=[J.hdF[0]+d[0]*1.2*k+n[0]*s*2.4*k,J.hdF[1]+d[1]*1.2*k+n[1]*s*2.4*k],L2=(s===0?7.2:6)*k,
   m=[r0[0]+d[0]*L2*.55-n[0]*1.2*k*(1+cu),r0[1]+d[1]*L2*.55-n[1]*1.2*k*(1+cu)],e=[r0[0]+d[0]*L2-n[0]*2.6*k*(1+cu),r0[1]+d[1]*L2-n[1]*2.6*k*(1+cu)];
   B.tube(r0,m,e,.7*k,.3*k,THTUSK[1],THTUSK[2],THTUSK[0],1);B.set(e[0],e[1],THTUSK[0],1);tips.push(e)}
  J.claw=tips[1];J.claws=tips;
  for(const s of[-1,1])B.set(J.hdF[0]+n[0]*s*1.2*k,J.hdF[1]+n[1]*s*1.2*k,THROPE,1)/* 牙を縛った紐 */}
 /* 浸食：赤い段で爪の腕に黒い筋、黒い段からは首まで */
 if(V.vein){const segs=V.vein>=2?[[J.hdF,J.elF],[J.elF,J.shF],[J.shF,R([-1*k,-14*k])]]:[[J.hdF,J.elF]];for(const[p,q]of segs)for(let i=0;i<=4;i++)B.set(lerp(p[0],q[0],i/4)+(i%2),lerp(p[1],q[1],i/4),THVEIN,2)}
 /* 手に持った短剣 */
 J.dB=P.dB>0?thFan(B,J.hdB,Math.atan2(J.hdB[1]-J.elB[1],J.hdB[0]-J.elB[0])+(P.dRB||0),P.dB,k):[];
 J.dF=P.dF>0?thFan(B,J.hdF,Math.atan2(J.hdF[1]-J.elF[1],J.hdF[0]-J.elF[0])+(P.dRF||0),P.dF,k):[];
 if(P.dB>0)B.disc(J.hdB[0],J.hdB[1],1.4*k,THSKIN[0],THSKIN[1],OUT);
 J.tip=J.claw;return J}
SPEC.thief={name:'牙の盗賊',k:.74,hk:1.55,lk:.72,tk:.8,pal:PAL.guard,w:{len:0},pose:{ua:1.95,fa:2.75,sw:null,ua2:1.5,fa2:2.4,cr:3,lean:.24,hd:-.12,ff:-7,fb:6},
 draw:(B,ox,oy,S,P,T)=>thiefFig(B,ox,oy,S,P,T),knightLike:true,tintable:true};
SPEC['thief@w']=flashSpec('thief');

/* ===== 技（T068） ===== */
const THI={},THBELTP={ua2:1.85,fa2:2.7,lean:.3,cr:3.5},/* 立ち／帯の短剣へ手をのばす */
 TH3={ua:2.8,fa:3.0,ua2:-1.75,fa2:-1.45,lean:-.04,cr:2,hd:-.25,ff:-8,fb:6},TH3T={ua:2.8,fa:3.0,ua2:-2.7,fa2:3.0,lean:.3,cr:3,hd:-.1,ff:-9,fb:6},/* 三本：扇を頭の上へ／投げる */
 TH2={ua:-2.2,fa:-1.0,ua2:-2.0,fa2:-2.4,lean:.08,cr:3,hd:-.2,dRF:.25,dRB:-.25},TH2TB={ua:-2.2,fa:-1.0,ua2:2.9,fa2:3.1,lean:.28,cr:3.5,dRF:.25},TH2TF={ua:3.0,fa:3.1,ua2:2.3,fa2:2.4,lean:.3,cr:3.5},/* 二本：顔の前で交差／奥の手から投げる／手前の手で投げる */
 TH1={ua:2.95,fa:3.05,ua2:2.45,fa2:2.25,lean:.36,cr:5,hd:-.3,ff:-9,fb:7,dRB:-3.4},TH1T={ua:2.7,fa:2.9,ua2:3.0,fa2:3.12,lean:.4,cr:4,ff:-10,fb:6},/* 一本：逆手でひざの前へ低く／下から投げる */
 THC={ua:.9,fa:.4,ua2:2.3,fa2:1.85,lean:.55,cr:7,hd:-.45,ff:-10,fb:8},THCS={ua:3.5,fa:-2.5,ua2:1.9,fa2:2.0,lean:.2,cr:3,hd:-.2,x:-10,ff:-12,fb:5,clawUp:1};/* 爪：床すれすれでうしろへ引く／斬り上げる */
const thIdlePP=(P,t)=>{P.cr=(P.cr||0)+Math.abs(Math.sin(t*Math.PI/40))*.5};
const THJ={};function thJ(M,t){const key=M.id+'@'+t;if(THJ[key])return THJ[key];const S=SPEC.thief,ox=EXX+(M.ox||0),base=Object.assign({},PDEF,S.pose),P=poseAt0(M,t,base);if(M.pp)M.pp(P,t);fixPose(S,M,P,ox);return THJ[key]=thiefFig(new Buf(CW,CH),ox,FL,S,P,t)}
const THTGT=[HXX+7,FL-15];
/* 飛ぶ短剣（放ってから当たるまで6F）と、弾かれて主人公の足もとに落ちる短剣（投げ返せる） */
function thFly(B,M,t,throws){throws.forEach(([rel,hit,hand],i)=>{const d=t-rel;
 if(d>=0&&t<hit){const J0=thJ(M,rel-1),s=(hand==='F'?J0.dF:J0.dB)[0]||J0.hdB,u=(t-rel)/(hit-rel),p=[lerp(s[0],THTGT[0],u),lerp(s[1],THTGT[1],u)-Math.sin(u*Math.PI)*3];thDagger(B,[p[0]+5,p[1]],Math.PI,SPEC.thief.k,1);
  for(let q=1;q<4;q++)B.set(p[0]+8+q*2,p[1],q<2?'#8a8e9c':'#4e505c',5)}
 if(t>=hit){const e=Math.min(1,(t-hit)/10),x=HXX+10+i*4,p=[lerp(THTGT[0],x,e),lerp(THTGT[1],FL-1,e*e)-Math.sin(e*Math.PI)*6],ang=e<1?Math.PI+(t-hit)*.9:-.15;thDagger(B,p,ang,SPEC.thief.k*.9,1)}})}
function thCards(){const f='thief',ox=4,bg='def';
 mv({f,ox,id:'th_idle',n:'立ち絵',bg,len:80,keys:[K(0,THI),K(80,THI)],pp:thIdlePP,
  cap:'頭巾と口布で顔を隠した、小柄な人間。いつも低くかがみ、手前の手に獣の牙三本の爪、腰の帯に短剣が三本、背に大きな袋。頭巾の奥の目は光らない。',
  why:'門の奥の宝を狙って降りてきた人間。上の階へ逃げてきたイノシシを狩って、その牙で爪を作った。腰の短剣の数が、これから投げてくる数。袋は、盗んだものを入れるため。'});
 /* 三本：帯から三本を抜き、奥の手で扇に開いて頭の上へ。一本ずつ、40Fおきに投げる。一投ごとに、扇の外側の切っ先が光る */
 {const C1=24,H=[52,92,132],REL=H.map(h=>h-6);
  const keys=[K(0,THI),K(8,THBELTP,'io'),K(18,TH3,'out')];H.forEach((h,i)=>{keys.push(K(h-8,TH3),K(h-6,TH3T,'in'),K(h+2,TH3T));if(i<2)keys.push(K(h+10,TH3,'io'))});keys.push(K(H[2]+24,THI,'io'),K(170,THI));
  mv({f,ox,id:'th_three',n:'短剣を投げる：三本（扇を頭の上へ）',bg,len:170,keys,
   pp:(P,t)=>{P.belt=t<10?3:0;P.dB=t<10?0:3-REL.filter(r=>t>=r).length},
   cues:H.map(h=>({t:h-28,col:'w',at:J=>J.dB[0]||J.hdB})),hits:H,
   fx:(B,J,t)=>thFly(B,MV.find(m=>m.id==='th_three'),t,REL.map((r,i)=>[r,H[i],'B'])),
   cap:'帯から三本まとめて抜き、奥の手の指のあいだに扇に開いて、頭の上へ掲げる（この構えが「三本」）。扇の外側の一本の切っ先が光り、28Fで投げる。投げたら扇を掲げ直し、次の切っ先が光る。40Fおきに三本。',
   why:'持っている本数が、来る数。三本は扇に開いて高く掲げるので、遠くからでも三本と数えられる。弾いた短剣は主人公の足もとに落ちる（拾って投げ返せる）。'})}
 /* 二本：両手に一本ずつ持ち、顔の前で交差させる。奥の手から、つづいて手前の手で */
 {const C1=24,H=[52,92],REL=H.map(h=>h-6);
  mv({f,ox,id:'th_two',n:'短剣を投げる：二本（顔の前で交差）',bg,len:140,
   keys:[K(0,THI),K(8,THBELTP,'io'),K(18,TH2,'out'),K(H[0]-8,TH2),K(H[0]-6,TH2TB,'in'),K(H[0]+2,TH2TB),K(H[0]+10,TH2,'io'),K(H[1]-8,TH2),K(H[1]-6,TH2TF,'in'),K(H[1]+2,TH2TF),K(H[1]+26,THI,'io'),K(140,THI)],
   pp:(P,t)=>{P.belt=t<10?2:0;P.dB=t<10||t>=REL[0]?0:1;P.dF=t<10||t>=REL[1]?0:1},
   cues:[{t:H[0]-28,col:'w',at:J=>J.dB[0]||J.hdB},{t:H[1]-28,col:'w',at:J=>J.dF[0]||J.hdF}],hits:H,
   fx:(B,J,t)=>thFly(B,MV.find(m=>m.id==='th_two'),t,[[REL[0],H[0],'B'],[REL[1],H[1],'F']]),
   cap:'帯に残った二本を両手に一本ずつ抜き、顔の前で交差させる（この構えが「二本」）。奥の手の切っ先が光って投げ、交差を組み直して、手前の手の切っ先が光って投げる。間は40F。',
   why:'両手に一本ずつ＝二本。扇（三本）とも、逆手（一本）とも、手の高さと形がちがう。手前の手は牙の爪のまま短剣をはさむ。'})}
 /* 一本：最後の一本を逆手に持ち、腰のうしろへ低く引いて止まる。横から投げる */
 {const H=[52],REL=[46];
  mv({f,ox,id:'th_one',n:'短剣を投げる：一本（逆手でひざの前へ）',bg,len:100,
   keys:[K(0,THI),K(8,THBELTP,'io'),K(18,TH1,'out'),K(H[0]-8,TH1),K(H[0]-6,TH1T,'in'),K(H[0]+2,TH1T),K(H[0]+26,THI,'io'),K(100,THI)],
   pp:(P,t)=>{P.belt=t<10?1:0;P.dB=t<10||t>=REL[0]?0:1},
   cues:[{t:H[0]-28,col:'w',at:J=>J.dB[0]||J.hdB}],hits:H,
   fx:(B,J,t)=>thFly(B,MV.find(m=>m.id==='th_one'),t,[[REL[0],H[0],'B']]),
   cap:'最後の一本を逆手に抜き、深くかがんで、ひざの前へ低く構えて止まる（この構えが「一本」）。上を向いた切っ先が光り、28Fで下からすくうように投げる。',
   why:'一本しかないので、低く構えて、すくい上げる勢いで投げる。三本（頭の上）・二本（顔の前）の、手を高く上げる構えとはまるでちがう。帯の鞘が空なら、もう投げてこない（爪だけになる）。'})}
 /* 爪：床すれすれまでかがみ、爪を体のうしろへ低く引いて止まる。まん中の牙の先が光り、28Fで斬り上げる。待つ長さはいつも同じ */
 {const C=22,H=C+28;
  mv({f,ox,id:'th_claw',n:'爪（白・一撃）',bg,len:110,
   keys:[K(0,THI),K(14,THC,'out'),K(H-4,THC),K(H,THCS,'in'),K(H+14,THCS),K(H+40,THI,'io'),K(110,THI)],
   cues:[{t:C,col:'w',at:J=>J.claw}],hits:[H],
   fx:(B,J,t)=>{/* 爪の跡：三本の平行な弧 */const d=t-H+3;if(d>=0&&d<6&&J.claws){for(let s=0;s<3;s++){for(let i=0;i<9;i++){const u=i/8,x=lerp(J.claws[s][0]+10,J.claws[s][0]-2,u)+s,y=lerp(FL-4,J.claws[s][1],u)+Math.sin(u*Math.PI)*3;B.set(x,y,i>5?FXC.w[0]:FXC.w[1],4)}}}
    const g=t-14;if(g>=0&&g<8)for(let q=0;q<5;q++)B.set(J.footF[0]-6+q*3,FL-((g+q)%3),'#5a5260',5)},
   cap:'床すれすれまでかがみ、爪の手を体のうしろへ低く引いて止まる（この構えが「爪」）。まん中の牙の先が光り、28Fで踏みこんで斬り上げる。一撃。',
   why:'短剣はどれも手を上げる構え、爪だけは低く沈む。弾き損ねると見切りを盗まれる（次のカード）。待つ長さは、いつも同じ（揺らすのは居合の読み方なので、盗賊には持たせない）。'})}
 /* 見切りを盗む：牙の爪で主人公の剣そのものをはさみ、ゆさぶる。剣にためた見切りの光がこぼれ、袋の口金（古い銀の鍔）へ吸い寄せられる。袋がふくらむ。
    ガードでも盗まれる（剣で受けても、剣ごとゆさぶられる）。初めて起きたときだけ「見切りを盗まれた！」と出す */
 {const C=22,H=C+28,G1=H+12,S0=H+4,S1=S0+24;
  const THCL={ua:3.55,fa:3.35,ua2:1.9,fa2:2.0,lean:.38,cr:4,hd:-.2,x:-26,ff:-5,fb:8,clawUp:.6};/* 爪で剣をはさむ */
  mv({f,ox,id:'th_steal',n:'見切りを盗む（爪を弾き損ねたとき）',bg,len:136,
   keys:[K(0,THC),K(H-4,THC),K(H,THCL,'in'),K(G1,THCL),K(G1+8,Object.assign({},THI,{ua2:-1.0,fa2:-2.2,lean:.05,hd:-.3}),'io'),K(S1+4,Object.assign({},THI,{ua2:-1.0,fa2:-2.2,lean:.05,hd:-.3})),K(S1+20,THI,'io'),K(136,THI)],
   heroP:t=>t>=H&&t<G1?{x:(t>>1)%2?1.2:-1.2,lean:.1}:null,
   pp:(P,t)=>{if(t>=H&&t<G1)P.x=(P.x||0)+((t>>1)%2?1.4:-1.4);P.bag=t<S1?0:t<S1+4?1.15:t<S1+8?.95:1},
   fx:(B,J,t)=>{/* 光の粒：ゆさぶられた主人公の剣から（刃にそってこぼれ）、袋の口金へ。主人公の色（うすい青） */
    if(t>=S0&&t<S1+2&&J.bagMouth){for(let i=0;i<8;i++){const t0=S0+i*2,u=(t-t0)/14;if(u<=0||u>=1)continue;const o=[HXX+12+i*1.6,FL-20-i*.8+(i%2)],e=u*u,p=[lerp(o[0],J.bagMouth[0],e),lerp(o[1],J.bagMouth[1],e)-Math.sin(u*Math.PI)*10];B.set(p[0],p[1],i%2?HSL[0]:HSL[1],4);if(u<.5)B.set(p[0]+1,p[1],HSL[2],4)}}
    /* 吸いこみきったとき、口金の鍔がかすかに光る（光は銀にたまる） */if(t>=S1&&t<S1+6&&J.bagMouth&&(t&1))B.set(J.bagMouth[0],J.bagMouth[1],HSL[0],4)},
   cap:'爪を弾き損ねると（ガードしても）、盗賊は三本の牙で主人公の剣そのものをはさんで、ゆさぶる。剣にためた見切りの光が粒になってこぼれ、背の袋の口金（古い銀の鍔）へ吸い寄せられ、袋がぷくりとふくらむ。ゲームでは、初めて起きたときだけ「見切りを盗まれた！」と短く出す。',
   why:'見切りの光は、刃と刃が合った一瞬にこぼれ、銀の剣にたまる。見切れば光は主人公の側へ、見切りそこねれば、牙にゆさぶられた剣から盗賊の側へこぼれる。光は銀にしかたまらないので、盗賊は袋の口に、先に降りて倒れた誰かの剣の銀の鍔を縫いつけている。'})}
}
thCards();
/* 資料集に入れる */
MOVES_OF.thief=['th_idle','th_three','th_two','th_one','th_claw','th_steal'];
FORMS.push({key:'thief',ttl:'牙の盗賊',en:'THE FANGED THIEF · モブ',stage:[],sox:62,vt:'THV',old:'beast',vnote:'覚悟の段は、生きたまま浸食されていく段階。赤い段で爪の腕に黒い筋、黒い段で筋が首までのぼり、背の袋の底からくらやみがしみ出す（盗んだ光が、袋の中で黒く変わっている）。紫の段では頭巾の奥に三つ目の目。',
 variants:[['n','茶の頭巾'],['r','赤い布。爪の腕に黒い筋'],['k','黒い布。筋が首まで、袋からくらやみ'],['v','紫の布。目が三つ']],
 lore:'門の奥の宝を狙って降りてきた人間。上の階へ逃げてきたイノシシを狩り、その牙で剣をはさむ爪を作った。光は銀にしかたまらないと知っていて、袋の口に、倒れた誰かの剣の銀の鍔を縫いつけている。見切りの光さえも宝として盗む。',
 parts:[['牙の爪','イノシシの牙三本を手甲に縛りつけた。主人公の剣をはさんでゆさぶるための形。爪の合図は、まん中の牙の先'],['腰の短剣三本','帯に残っている数＝これから投げられる数。持った本数ごとに構えがちがう（扇を頭の上・顔の前で交差・逆手でひざの前）'],['背の袋と銀の口金','口金は、先に降りて倒れた誰かの剣の銀の鍔。光は銀にしかたまらないので、こぼれた見切りの光が吸い寄せられる。盗むとふくらみ、倒すと裂けて光が戻る'],['頭巾と口布','顔は見せない。奥の目は光らない']],
 pal:[['#56442e','布','光らない'],['#a49a7e','牙','くすんだ象牙色（合図の白より暗く）'],['#8a8e9c','短剣','刃は黒で縁どる'],['#8ab8e0','盗んだ見切りの光','主人公の色。袋の口からかすかにもれる']]});
