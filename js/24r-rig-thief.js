/* ===== 骨組み：牙の盗賊（design/v2/thief.js。T143）。
   共有の部分（Buf・PDEF・joints・add・rot・lerp・dir など）と入口（render・on・tip など）は js/24r-rig.js。ここの名前は、ほかの骨組みのファイルと一つの入れ物（RIG の中）を分けあう（RIG.def で登録し、読みこみ終わりに一つにまとめる）。
   ほかの骨組みのファイルの名前も使えるが、使うときはそのファイルの名前を grep で引く。 ===== */
RIG.def('thief',function(){

 /* ---- 牙の盗賊（T068・T069）：design/v2/thief.js の THV・色・thDagger・thFan・thLimb・thiefFig をそのまま移したもの（下の「資料集から」の間。直すときは資料集を先に直して写し直す）。
   ゲームの kind は 'beast'（もとの獣の姿の名残り）。絵は資料集どおり頭巾と口布の小柄な人間で、いまの獣の姿と赤い目（EYE.beast）は使わない（目は光らない）。
   資料集どおり k=.74 で、ゲームの拡大はかけない（nat）。主人公（k=.72）と同じくらいの背を、いつも低くかがめる。
   覚悟の段は THV の布と頭巾の色そのもので出すので、ゲームの段の色（nCol の tint）は重ねない。
   腰の帯の鞘三つ＝残りの短剣の数（e.daggers）。いままでの頭の上に浮かぶ短剣はやめる（25-draw.js の beast の分岐は骨組みのとき通らない。T146 から ?new なしでも骨組み）。
   ちがうのは、姿勢の入れ物の名前 P を Q にしたこと（短剣の点の関数 P も Pt に）、資料集が PDEF に足していた姿勢の初めの値を THPDEF に分けたこと、
   主人公の光の色 HSL を THHSL としてここに置いたことだけ（台帳の P とぶつけない。CLAUDE.md の決まり⑤） ---- */
 const THW=72,THHH=64,TH_OX=4,THHSL=['#dff2ff','#8ab8e0','#5a7ca8'];
 const THS={k:.74,hk:1.55,lk:.72,tk:.8,pose:{ua:1.95,fa:2.75,sw:null,ua2:1.5,fa2:2.4,cr:3,lean:.24,hd:-.12,ff:-7,fb:6}};
 const THPDEF={belt:3,dB:0,dF:0,dRB:0,dRF:0,bag:0,clawUp:0,bagDrop:0,bagTorn:0,guardGone:0,rope:0};
 /* ---- 資料集から（design/v2/thief.js） ---- */
 const THV={
  n:{lbl:'覚悟1 ふつう',name:'牙の盗賊',cl:['#2a2016','#4e3e2a','#6e5838','#8c7450'],hood:['#262a1e','#424832','#5e6446'],vein:0,eyes:2,seep:0},
  r:{lbl:'覚悟2 赤い',name:'赤い牙の盗賊',cl:['#2e1612','#5a2e24','#7a4432','#985a44'],hood:['#2e1812','#4e2a20','#6a3c2e'],vein:1,eyes:2,seep:0},
  k:{lbl:'覚悟3 黒い',name:'黒い牙の盗賊',cl:['#161416','#2e2a2c','#443e40','#5a5254'],hood:['#121012','#242022','#363234'],vein:2,eyes:2,seep:1},
  v:{lbl:'覚悟4 紫の',name:'紫の牙の盗賊',cl:['#1a1224','#342842','#4a3a5c','#625074'],hood:['#160e1e','#2a1e36','#3e2e4c'],vein:2,eyes:3,seep:2}};
 const THSKIN=['#4a3426','#6e4e3a'],THEYE='#a8925a',THEYE3='#7a3a50',THSCARF=['#2a241c','#4a4034','#665a48'],THBELT=['#1e1610','#34281c','#4a3a28'],
  THTUSK=['#6e6450','#a49a7e','#c2b898'],THSTEEL=['#4e505c','#8a8e9c','#aeb2c0'],THGRIP='#3a2420',THSACK=['#4a3c2a','#726044','#92805e'],THROPE='#8a7a58',THSILVER=['#5e6270','#9aa0b0','#c4c8d4'],THVEIN='#1a1220';
 /* 短剣一本：柄を手に、刃を ang の向きへ。刃は黒で縁どる（刃の位置がいちばん大事な情報）。切っ先を返す */
 function thDagger(B,hd,ang,k,tag){const u=dir(ang,1),n=[-u[1],u[0]],Pt=(a,b)=>[hd[0]+u[0]*a+n[0]*b,hd[1]+u[1]*a+n[1]*b],L=9.4*k;
  B.line(...Pt(-2*k,0),...Pt(0,0),THGRIP,tag||1);B.set(...Pt(-2.6*k,0),THSTEEL[1],tag||1);
  B.poly([Pt(.6*k,-1.6),Pt(L*.75,-1.4),Pt(L+1.2,0),Pt(L*.75,1.4),Pt(.6*k,1.6)],OUT,null,null,tag||1);
  B.line(...Pt(1*k,0),...Pt(L,0),THSTEEL[2],tag||1);B.line(...Pt(1*k,.6),...Pt(L*.8,.6),THSTEEL[1],tag||1);
  B.line(...Pt(.4*k,-1.4*k),...Pt(.4*k,1.4*k),THSTEEL[0],tag||1);return Pt(L,0)}
 /* 手に持った短剣（n本）を扇に開く。最初に投げる一本が [0]（いちばん外側） */
 function thFan(B,hd,base,n,k,sp){const out=[];for(let i=0;i<n;i++){const a=base+(i-(n-1)/2)*(sp||.55);out.push({a,i})}
  out.sort((p,q)=>q.a-p.a);/* 外側（角度の大きい方）から投げる */return out.map(o=>thDagger(B,hd,o.a,k))}
 function thLimb(B,a,b,r,V,front){const C=V.cl;B.thick(a,b,r,front?C[1]:C[0],front?C[2]:C[1],C[0])}
 function thiefFig(B,ox,oy,S,P0,T){const Q=Object.assign({},PDEF,THPDEF,S.pose||{},P0||{}),J=joints(ox,oy,S,Q);J.P=Q;const k=S.k,V=THV[Q.tint]||THV.n,C=V.cl,L=-J.lean,h=J.hip,tk=S.tk||PRO.tk;
  const R=v=>add(h,rot([v[0],v[1]*(v[1]<0?tk:1)],L));
  /* 背の袋：盗んだものを詰める。見切りを盗むと、ふくらむ（Q.bag 0〜1） */
  const bg=Q.bag||0,br=(6+bg*2.6)*k*(Q.bagTorn?.78:1),bd=Math.min(1,Q.bagDrop||0),bc0=R([8*k,-10.5*k-bg*1.6*k]),bc=bd>0?[lerp(bc0[0],h[0]+13*k,bd),lerp(bc0[1],oy-br+1,bd*bd)]:bc0;J.bag=bc;
  B.disc(bc[0],bc[1],br,THSACK[0],THSACK[1],OUT);B.disc(bc[0]-.6,bc[1]-.6,br*.72,THSACK[1],THSACK[2],THSACK[0]);
  for(let i=0;i<3;i++)B.set(bc[0]+br*.2+i,bc[1]+br*.35-i,THSACK[0],1);/* つぎあての縫い目 */
  const mo=[bc[0]-br*.35,bc[1]-br*.85];B.disc(mo[0],mo[1],1.3*k,THSACK[2],THSACK[2],THSACK[0]);
  /* 袋の口金：古い銀の鍔（先に降りて倒れた誰かの剣のもの）。光は銀にしかたまらないので、こぼれた見切りの光は、この鍔に吸い寄せられる */
  if(!Q.guardGone){B.line(mo[0]-2,mo[1]-1,mo[0]+2,mo[1]-2,THSILVER[1],1);B.set(mo[0]-2,mo[1]-1,THSILVER[0],1);B.set(mo[0]+2,mo[1]-2,THSILVER[0],1);B.set(mo[0],mo[1]-2,THSILVER[2],1);}B.set(mo[0],mo[1],THROPE,1);J.bagMouth=[mo[0],mo[1]-2];
  if(Q.bagTorn){/* 裂けた袋：横に黒い裂け目 */for(let i=-3;i<=3;i++)B.set(bc[0]+i*br/4,bc[1]-br*.1+((i&1)?1:0),OUT,1)}
  if(bg>.05&&((T>>3)%3!==0)){/* 袋の口から、盗んだ見切りの光がかすかにもれる（主人公の色） */B.set(mo[0]-1,mo[1]-1-((T>>2)%2),THHSL[1],1);if(bg>.6)B.set(mo[0]+1,mo[1]-2,THHSL[2],1)}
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
   if(i<(Q.belt||0)){const g=R([(x-1)*k,-5*k]);B.line(a[0],a[1],g[0],g[1],THGRIP,1);B.set(g[0],g[1],THSTEEL[1],1);B.set(a[0],a[1],THSTEEL[0],1)}}
  /* 手前の脚：布を巻いた足 */
  thLimb(B,J.hpF,J.kneeF,2*k,V,true);thLimb(B,J.kneeF,J.footF,1.7*k,V,true);for(let i=1;i<4;i++){const p=[lerp(J.kneeF[0],J.footF[0],i/4.5),lerp(J.kneeF[1],J.footF[1],i/4.5)];B.set(p[0]-1,p[1],C[0],1);B.set(p[0],p[1],C[0],1)}
  B.poly([[J.footF[0]-4.6*k,oy],[J.footF[0]+1.8*k,oy],[J.footF[0]+1.4*k,oy-2.8*k],[J.footF[0]-1.8*k,oy-3*k]],THBELT[1],THBELT[2],OUT);
  /* 頭：頭巾。とがった先が後ろへ垂れる。顔の穴の奥は暗く、光らない目が二つ。口布で顔の下を隠す */
  const hk=k*(S.hk||PRO.hk),a=-J.lean-(Q.hd||0),H=v=>add(J.head,rot([v[0]*hk,v[1]*hk],a)),HC=V.hood;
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
   const cu=(Q.clawUp||0)*.6,tips=[];for(const s of[-1,0,1]){const r0=[J.hdF[0]+d[0]*1.2*k+n[0]*s*2.4*k,J.hdF[1]+d[1]*1.2*k+n[1]*s*2.4*k],L2=(s===0?7.2:6)*k,
    m=[r0[0]+d[0]*L2*.55-n[0]*1.2*k*(1+cu),r0[1]+d[1]*L2*.55-n[1]*1.2*k*(1+cu)],e=[r0[0]+d[0]*L2-n[0]*2.6*k*(1+cu),r0[1]+d[1]*L2-n[1]*2.6*k*(1+cu)];
    B.tube(r0,m,e,.7*k,.3*k,THTUSK[1],THTUSK[2],THTUSK[0],1);B.set(e[0],e[1],THTUSK[0],1);tips.push(e)}
   J.claw=tips[1];J.claws=tips;
   for(const s of[-1,1])B.set(J.hdF[0]+n[0]*s*1.2*k,J.hdF[1]+n[1]*s*1.2*k,THROPE,1)/* 牙を縛った紐 */}
  /* 浸食：赤い段で爪の腕に黒い筋、黒い段からは首まで */
  if(V.vein){const segs=V.vein>=2?[[J.hdF,J.elF],[J.elF,J.shF],[J.shF,R([-1*k,-14*k])]]:[[J.hdF,J.elF]];for(const[p,q]of segs)for(let i=0;i<=4;i++)B.set(lerp(p[0],q[0],i/4)+(i%2),lerp(p[1],q[1],i/4),THVEIN,2)}
  /* 手に持った短剣 */
  J.dB=Q.dB>0?thFan(B,J.hdB,Math.atan2(J.hdB[1]-J.elB[1],J.hdB[0]-J.elB[0])+(Q.dRB||0),Q.dB,k):[];
  J.dF=Q.dF>0?thFan(B,J.hdF,Math.atan2(J.hdF[1]-J.elF[1],J.hdF[0]-J.elF[0])+(Q.dRF||0),Q.dF,k):[];
  if(Q.dB>0)B.disc(J.hdB[0],J.hdB[1],1.4*k,THSKIN[0],THSKIN[1],OUT);
  J.tip=J.claw;return J} /* ---- 資料集から（ここまで） ---- */
 /* 立ち絵（th_idle）：80F で、かがんだ腰が小さく沈む（資料集の thIdlePP） */
 const thIdle=t=>({cr:THS.pose.cr+Math.abs(Math.sin(t*Math.PI/40))*.5});
 /* 帯の鞘に残っている短剣の数＝ゲームの残りの短剣（e.daggers。弾かれると一つ減る） */
 const thBelt=e=>Math.max(0,Math.min(3,e&&e.daggers!=null?e.daggers:3));
 const isTH=e=>!!e&&e.kind==='beast';
 /* ---- 技（T144）：design/v2/thief.js の th_three・th_two・th_one・th_claw・th_steal のキーを、ゲームの撃の時刻に置き直したもの ----
    台帳のままなら、ゲームの時刻は資料集と同じ（短剣：構え0・合図24・当たり52／92／132、爪：構え0・合図22・当たり50）。
    姿勢の値は資料集のまま（下の TH… は v2/thief.js の同じ名前の値）。補間も資料集と同じ（角度をそのまま lerp）。
    爪の踏みこみ（THCS・THCL の x）には、資料集のカードとゲームの間合いの差（TH_REACH）を足す。ゲームの寄せ（lunge）は重ねない（slide が 0 を返す）。
    カードは主人公を略して描くので、カードの間合いのままだと爪が主人公に届かない。爪の一撃だけ TH_IN（ゲームの px）深く踏みこみ、爪の先が主人公の胸の前（HX+15あたり）に来るようにする。
    はさむ（THCL）は資料集の x のままで剣に届く（深くすると体が主人公に重なる）。はさんだあとは間合いを保ったまま粒を吸い、吸いきってから戻る */
 const THI={},THBELTP={ua2:1.85,fa2:2.7,lean:.3,cr:3.5},
  TH3={ua:2.8,fa:3.0,ua2:-1.75,fa2:-1.45,lean:-.04,cr:2,hd:-.25,ff:-8,fb:6},TH3T={ua:2.8,fa:3.0,ua2:-2.7,fa2:3.0,lean:.3,cr:3,hd:-.1,ff:-9,fb:6},
  TH2={ua:-2.2,fa:-1.0,ua2:-2.0,fa2:-2.4,lean:.08,cr:3,hd:-.2,dRF:.25,dRB:-.25},TH2TB={ua:-2.2,fa:-1.0,ua2:2.9,fa2:3.1,lean:.28,cr:3.5,dRF:.25},TH2TF={ua:3.0,fa:3.1,ua2:2.3,fa2:2.4,lean:.3,cr:3.5},
  TH1={ua:2.95,fa:3.05,ua2:2.45,fa2:2.25,lean:.36,cr:5,hd:-.3,ff:-9,fb:7,dRB:-3.4},TH1T={ua:2.7,fa:2.9,ua2:3.0,fa2:3.12,lean:.4,cr:4,ff:-10,fb:6},
  THC={ua:.9,fa:.4,ua2:2.3,fa2:1.85,lean:.55,cr:7,hd:-.45,ff:-10,fb:8},THCS={ua:3.5,fa:-2.5,ua2:1.9,fa2:2.0,lean:.2,cr:3,hd:-.2,x:-10,ff:-12,fb:5,clawUp:1},
  THCL={ua:3.55,fa:3.35,ua2:1.9,fa2:2.0,lean:.38,cr:4,hd:-.2,x:-26,ff:-5,fb:8,clawUp:.6},THST=Object.assign({},THI,{ua2:-1.0,fa2:-2.2,lean:.05,hd:-.3});
 /* 資料集のカードの間合い（敵の足元 EXX+4＝96 と主人公 HXX＝26 の間の 70）と、ゲームの間合い（EX−HX）の差を、姿勢の x（k 倍される前）で */
 const TH_IN=27,TH_DASH=6/* 爪の踏みこみの長さ（F）。資料集は4Fだが、ゲームの間合いは80px近く走るので、4Fだと消えたように見える */,TH_REACH=(EX-HX-(92+TH_OX-26))/THS.k,thR=(p,a)=>Object.assign({},p,{x:(p.x||0)-TH_REACH-(a||0)/THS.k});
 const THBASE=Object.assign({},PDEF,THPDEF,THS.pose,{x:0,lift:0});delete THBASE.belt;delete THBASE.bag;/* 帯の数はゲームの残りの短剣、袋は盗んだかどうか（技のときだけ姿勢で上書き） */
 function thKeyAt(ks,T){let a=ks[0],b=null;for(const k of ks){if(k.t<=T)a=k;if(k.t>=T){b=k;break}}const A=Object.assign({},THBASE,a.p);if(!b||b===a)return A;
  const Bp=Object.assign({},THBASE,b.p),u=EZ[b.e||'io'](cl01((T-a.t)/(b.t-a.t))),o={};for(const k in Bp)o[k]=typeof A[k]==='number'&&typeof Bp[k]==='number'?A[k]+(Bp[k]-A[k])*u:(u<.5?A[k]:Bp[k]);return o}
 /* この番の技：短剣（投げる撃が n 本）か爪か。時刻はゲームの撃から */
 function thPlan(L){const S=L.filter(s=>!s.cx&&!s.fake);if(!S.length)return null;const D=S.filter(s=>s.proj),F=P.thDagFly,ks=[];let last=-1e9;const put=(t,p,ez)=>{t=Math.max(t,last);ks.push({t,p,e:ez});last=t};
  if(D.length){const n=D.length,st=D[0].start,c0=D[0].cue,q=Math.min(1,Math.max(0,c0-st)/24),H=D.map(s=>s.impact),REL=H.map(h=>h-F);
   const hold=n>=3?TH3:n===2?TH2:TH1,thr=n>=3?H.map(()=>TH3T):n===2?[TH2TB,TH2TF]:[TH1T],hands=n===2?['B','F']:H.map(()=>'B');
   put(st,THI);put(st+8*q,THBELTP,'io');put(st+18*q,hold,'out');
   H.forEach((h,i)=>{put(h-F-2,hold);put(h-F,thr[i],'in');put(h+2,thr[i]);if(i<n-1)put(h+10,hold,'io')});
   const end=H[n-1]+(n>=3?24:26);put(end,THI,'io');
   return{dag:true,n,st,draw:st+10*q,REL,hands,ks,back:end,D}}
  const s=S[0],st=s.start,c=s.cue,h=s.impact,q=Math.min(1,Math.max(0,c-st)/22);
  put(st,THI);put(st+14*q,THC,'out');put(h-TH_DASH,THC);
  const cut=ks.length,ks2=ks.slice();
  put(h,thR(THCS,TH_IN),'in');put(h+14,thR(THCS,TH_IN));put(h+40,THI,'io');
  /* 見切りを盗む（th_steal）：当たりから、牙で剣をはさんで（12F）ゆさぶり、粒を袋へ吸いこむ（当たりの4F後から24F） */
  const G1=h+12,S1=h+4+24,kS=ks2;let l2=ks2[ks2.length-1].t;const put2=(t,p,ez)=>{t=Math.max(t,l2);kS.push({t,p,e:ez});l2=t};
  put2(h,thR(THCL),'in');put2(G1,thR(THCL));put2(G1+8,thR(THST),'io');put2(S1+4,thR(THST));put2(S1+20,THI,'io');
  return{dag:false,s,h,G1,S1,ks,kS,back:h+40,backS:S1+20}}
 /* 盗むかどうか：ゲームが決めた（s.steal）か、ガードして見切りが残っていて、まだ当たっていない（当たりで盗まれる） */
 const thSteal=(pl,T)=>!pl.dag&&(pl.s.steal||(T<pl.h&&pl.s.res==='guard'&&G.hero&&G.hero.mk>0));
 /* ---- パリィされ・ブレイク・やられ（thief.js の th_pry・th_pryc・th_brk・th_rec・th_hurt。T145） ----
    パリィされ：短剣は小さく首をすくめる（小）。その番の最後の一本を弾かれると、奥の手で顔をかばって大きくのけぞる（大。手が空になった驚き）。
      爪は牙の爪が頭の上まではね上がって大きくのけぞり、半歩さがる（大）。牙の先が欠けて、かけらがこぼれる。
    ブレイク：止まりの6F後から16Fで、ひざをつき、爪の手を床について頭を垂れ、袋が肩からずり落ちる。踏みこんでいた分は、ひざをつきながら元の場所へ戻る。
    立て直し：袋をつかんで一気に跳ね起きる（4F、少し行き過ぎて収まる）。袋は8Fで背に戻り、足もとに土ぼこり。
    やられ：軽い体が大きく押されてのけぞり、二太刀目で少し浮く。布の切れ端が散る。ゲームの押し下がり（knock・hurtDx）は重ねない（own） */
 const TH_PRYB={ua:2.4,fa:-2.2,ua2:-1.3,fa2:-2.6,lean:-.3,cr:2,hd:-.45,ff:-6,fb:9},TH_PRYC={ua:-2.0,fa:-1.6,ua2:2.0,fa2:1.8,lean:-.35,cr:2,hd:-.5,ff:-5,fb:9,clawUp:1};
 const THKNEEL={kn:.85,lean:.55,hd:.5,ua:2.2,fa:3.0,ua2:1.4,fa2:1.5,cr:2,ff:-8,fb:6},thBrk=t=>Object.assign({},THBASE,THKNEEL,{hd:.5+Math.sin(t*.06)*.03,bagDrop:.35});
 const thHash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
 function thPose(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;R.rx=R.rx||[];R.hurt=R.hurt||[];R.seen=R.seen||new WeakSet();R.enterT=R.boredT=R.downT=null;R.sdy=0;
  /* 撃破・出現は資料集のキーのまま（弾かれ・斬られを重ねない）。撃破は、倒れる前の姿勢から4Fでつなぐ */
  if(G.ko){let o;if(G.ko.down0!=null){R.downT=thDownT(e,koDownD());if(R.koFrom==null)R.koFrom=R.prev||thW(THBASE,thIdle(t));o=thDown(R.downT,e);if(R.downT<4)o=Object.assign(mixP(R.koFrom,o,ease.out(cl01(R.downT/4))),{bag:o.bag,bagDrop:o.bagDrop,bagTorn:o.bagTorn,guardGone:o.guardGone})}else o=R.prev||thW(THBASE,thIdle(t));R.key='ko';R.prev=o;return thOut(R,o)}
  R.koFrom=null;
  if(G.state==='enter'&&G.enter&&G.enter.rig){R.enterT=G.enter.t;const o=thEnter(R.enterT);R.sdy=Math.round((o.lift||0)/56*TE_DROP);o.lift=0;if(o.bag==null)o.bag=e.stolen?1:0;R.key='enter';R.prev=o;R.from=null;return thOut(R,o)}
  let o,key;
  if(G.state==='enemy'&&G.en===e&&G.strikes&&R.thL!==G.strikes){R.thL=G.strikes;R.pl=thPlan(G.strikes);R.thN0=thBelt(e)}
  const inTurn=G.state==='enemy'&&G.en===e&&R.thL===G.strikes;
  /* 技の時計：番の間はゲームの時刻（ヒットストップで止まる）。番が終わったら、そこから G.anim で続ける */
  if(inTurn)R.base=t-G.et;const pl=R.pl,T=pl?t-R.base:0;R.thT=T;
  const stl=pl&&thSteal(pl,T),back=pl?(stl?pl.backS:pl.back):0;
  if(e.broken){key='brk'}
  else if(R.recAt!=null&&t-R.recAt<20){key='rec';o=Object.assign({},THBASE,thIdle(t))}
  else if(pl&&T>=pl.ks[0].t&&T<back){key='atk';o=thKeyAt(stl?pl.kS:pl.ks,T);
   if(pl.dag){o.belt=T<pl.draw?R.thN0:0;const held=i=>T>=pl.draw&&T<pl.REL[i]&&!(pl.D[i]&&pl.D[i].cx);
    if(pl.n===2){o.dB=held(0)?1:0;o.dF=held(1)?1:0}else o.dB=pl.REL.filter((r,i)=>held(i)).length}
   else if(stl){const d=T-pl.h;if(d>=0&&d<pl.G1-pl.h)o.x=(o.x||0)+((d>>1)%2?1.4:-1.4);
    /* 袋：吸いこみきると、ぷくりとふくらんで（少し行き過ぎて）収まる。それまでは前の番までの袋 */const was=((T<pl.h?e.stolen:e.stolen-1)||0)>0?1:0;o.bag=T<pl.S1?was:T<pl.S1+4?1.15:T<pl.S1+8?.95:1}}
  else if(G.bored&&G.state==='cmd'&&e===G.en){key='bored';R.boredT=t-G.bored.at;o=thBored(R.boredT,e)}
  else{key='idle';o=Object.assign({},THBASE,thIdle(t))}
  if(key!=='atk'&&key!=='brk'&&!inTurn)R.pl=null;
  if(key!==R.key){const old=R.key;R.key=key;R.from=R.prev;R.at=t;R.dur=6;R.ez='io';
   if(old==='brk'&&key!=='brk'){R.dur=4;R.ez='back';R.recAt=t;R.key=key='rec';o=Object.assign({},THBASE,thIdle(t))}}
  if(key!=='brk'&&key!=='atk'&&R.from&&t-R.at<R.dur)o=mixP(R.from,o,ease[R.ez](cl01((t-R.at)/R.dur)));
  o=Object.assign({},o);
  /* 一度でも盗んだら、袋はふくらんだまま（撃破で裂けて光が戻る。thDown） */if(o.bag==null)o.bag=e.stolen?1:0;
  /* パリィされた撃を拾う。弾かれた瞬間の姿勢から、小は少しすくむだけ、大は決まった形へのけぞる */
  if(G.state==='enemy'&&G.en===e&&G.strikes)for(const q of G.strikes){if(q.done&&q.res==='parry'&&!q.cx&&!q.fake&&!R.seen.has(q)){R.seen.add(q);/* 弾かれた瞬間の姿勢は、技のキーの当たりの時刻から取る（前のフレームの姿勢だと、踏みこみの途中になる） */const PS=pl&&pl.ks?thKeyAt(pl.kS&&!q.proj&&thSteal(pl,q.impact-1)?pl.kS:pl.ks,q.impact):Object.assign({},THBASE,R.prev||o);if(pl&&pl.dag){PS.dB=o.dB;PS.dF=o.dF}let kind,Tp;
   if(q.proj){const D=G.strikes.filter(z=>z.proj&&!z.cx);kind=q===D[D.length-1]?'b':'s';Tp=kind==='s'?Object.assign({},PS,{lean:(PS.lean||0)-.1,x:(PS.x||0)+1.5,hd:(PS.hd||0)-.1}):Object.assign({},PS,TH_PRYB,{x:(PS.x||0)+6})}
   else{kind='b';Tp=Object.assign({},PS,TH_PRYC,{x:(PS.x||0)+8})}
   R.rx.push({at:t-Math.max(0,G.et-q.impact),kind,T:Tp,claw:!q.proj,PS})}}
  R.rx=R.rx.filter(r=>t-r.at<STOP+60);
  if(key==='brk'){/* ブレイクは、ブレイクにした撃を弾かれた瞬間の姿勢から（踏みこんだ所で、のけぞってからひざをつく） */const r=R.rx.length?R.rx[R.rx.length-1]:null;o=Object.assign({},r&&Math.abs(r.at-R.at)<=STOP+2?r.PS:(R.from||THBASE))}
  if(o.bag==null)o.bag=e.stolen?1:0;
  const keep={dB:o.dB,dF:o.dF,belt:o.belt,bag:o.bag};/* 持った短剣の数と袋は、のけぞりで混ぜない */
  for(const r of R.rx){const w=pryW(r,t-r.at);if(w>0)o=Object.assign(mixP(o,r.T,w),keep);const d=t-r.at;if(d>=0&&d<STOP)o.x=(o.x||0)+((t&1)?1:-1)*(r.kind==='b'?2:1.4)*(1-d/STOP)}
  /* ブレイク：止まりの6F後から16Fで、ひざをつく（th_brk の brk.at） */
  if(key==='brk'){const u=ease.s(cl01((t-R.at-STOP-6)/16));if(u>0)o=mixP(o,thBrk(t),u)}
  /* 立て直し：ずり落ちた袋は、跳ね起きてから8Fで背に戻る */
  if(key==='rec')o.bagDrop=Math.max(0,.35-(t-R.recAt)/8);
  /* やられ：軽いので大きく押される。ブレイク中は押されて頭が揺れるだけ */
  if(e.hurt>0&&!R.lastHurt){const two=R.hurt.length&&t-R.hurt[R.hurt.length-1].at<30;R.hurt.push({at:t,two})}R.lastHurt=e.hurt;
  R.hurt=R.hurt.filter(h=>t-h.at<60);
  if(R.hurt.length){let A=0,Bk=0;for(const h of R.hurt){if(h.two)Bk=Math.max(Bk,kb(t-h.at,key==='brk'?8:9));else A=Math.max(A,kb(t-h.at,6))}const m=Math.max(A,Bk);
   if(key==='brk'){o.x=(o.x||0)+2*A+3*Bk;o.hd=(o.hd||0)+.15*m}else{o.x=(o.x||0)+3*A+5*Bk;o.lean=(o.lean||0)-.3*m;o.hd=(o.hd||0)-.3*A+.2*Bk;o.lift=(o.lift||0)+2*Bk}}
  R.prev=o;return thOut(R,o)}
 const thOut=(R,o)=>{const Q=Object.assign({},o);R.sdx=Math.round((Q.x||0)*THS.k);Q.x=0;R.posture=Q;return Q};
 /* パリィされた爪のかけら（th_pryc の chip）、立て直しの土ぼこり、やられの布の切れ端（キャンバスの上に） */
 function thHitFx(B,J,e,R){const t=G.anim,Jp=J.P||{},V=THV[Jp.tint]||THV.n;
  for(const r of R.rx){if(!r.claw||!J.claws)continue;const d=t-r.at-STOP;if(d<0||d>=30)continue;for(let i=0;i<3;i++){const x=J.claws[1][0]-1+i*.8+d*.3,y=Math.min(THFL,J.claws[1][1]+d*d*.1-d*.8);B.set(x,y,THTUSK[i%2?1:0],5)}}
  if(R.key==='rec'&&R.recAt!=null){const d=t-R.recAt,w=10;if(d>=0&&d<10)for(let q=0;q<w;q++)B.set(J.footF[0]-w+q*2+(q<w/2?-d*.6:d*.6),THFL-((d+q)%3)-(thHash(q*7)>.6?1:0),q%2?THDUST[0]:THDUST[1],5)}
  const hp=[Math.min(J.sc[0],J.hip[0])-1,J.sc[1]+2];
  for(const h of R.hurt){const d=t-h.at;if(d<0||d>=16)continue;for(let i=0;i<5;i++){const q=thHash(i*3+(h.two?4:3)),x=hp[0]+3+d*(1+q)*.8,y=hp[1]-3-d*(1.2-q)+d*d*.1;if(y<THFL)B.set(x,y,i%2?V.cl[2]:V.cl[1],5)}}}
 /* 画面の上に描くもの（fx）：投げる短剣の場所を撃に覚えさせ（ゲームの飛ぶ短剣はそこから飛ぶ）、盗んだ見切りの光の粒を主人公の剣から袋の口金へ */
 function thFxScr(e,x,y){const R=st(e),J=R.J,pl=R.pl;if(!J||!pl)return;const T=R.thT;
  if(pl.dag){const i=pl.REL.findIndex((r,j)=>T<r&&pl.D[j]&&!pl.D[j].cx);if(i>=0){const p=(pl.hands[i]==='F'?J.dF[0]:J.dB[0])||J.dB[0]||J.dF[0]||J.hdB;pl.D[i].p0=scr(p,x,y,THW,THHH)}return}
  if(!thSteal(pl,T)||!J.bagMouth)return;const m=scr(J.bagMouth,x,y,THW,THHH),S0=pl.h+4;
  if(T>=S0&&T<pl.S1+2)for(let i=0;i<8;i++){const u=(T-S0-i*2)/14;if(u<=0||u>=1)continue;const o=[HX+12+i*1.6,FLOOR-20-i*.8+(i%2)],ee=u*u,X=Math.round(lerp(o[0],m.x,ee)),Y=Math.round(lerp(o[1],m.y,ee)-Math.sin(u*Math.PI)*10);px(X,Y,i%2?THHSL[0]:THHSL[1]);if(u<.5)px(X+1,Y,THHSL[2])}
  /* 吸いこみきったとき、口金の鍔が3Fだけかすかにうすい青（点滅させない） */if(T>=pl.S1&&T<pl.S1+3)px(m.x,m.y,THHSL[1])}
 /* 爪の跡（三本の平行な弧）と、踏みこみの土ぼこり（th_claw の fx）。キャンバスの上に */
 const THFL=THHH-1,THDUST=['#5a5260','#3e3846'];
 function thPost(B,J,R){const pl=R.pl;if(!pl||pl.dag||!J.claws)return;const T=R.thT,d=T-pl.h+3;
  if(d>=0&&d<6&&!thSteal(pl,T))for(let s=0;s<3;s++)for(let i=0;i<9;i++){const u=i/8,x=lerp(J.claws[s][0]+10,J.claws[s][0]-2,u)+s,y=lerp(THFL-3,J.claws[s][1],u)+Math.sin(u*Math.PI)*3;B.set(x,y,i>5?'#ffffff':'#bfe8ff',4)}
  const g=T-(pl.s.start+14);if(g>=0&&g<8)for(let q=0;q<5;q++)B.set(J.footF[0]-6+q*3,THFL-((g+q)%3),THDUST[0],5)}
 /* ---- 出現・ひまなとき・撃破（thief.js の th_enter・th_bored・th_down。T146） ----
    出現：上の階から垂れた縄をすべり降り（28F）、着地してかがみ、帯の短剣を指で三つ数えて（44・54・64F）構える。縄はたぐり上げられる（110F）。落ちる高さは体のずれ（sdy）で出し、縄は画面の上から描く。
    ひまなとき：背の袋を腰のうしろへずり下ろし、口金の銀の鍔を磨いて、あたりを見回し、袋をぽんとたたく（140F）。光らない。
    撃破：のけぞってひざから崩れ、袋が落ちて裂ける。盗まれていた見切りの光が粒になって主人公の剣へ戻り、口金の銀の鍔が床を転がって止まる。うつぶせに倒れる（96F。撃破の長さに合わせて伸び縮み）。
      戻る見切りは、この敵が盗んだ量（e.stolenMk）×【牙の盗賊：倒したときに戻る見切りの割合】。粒が剣に届いたとき（48F）に戻す。盗んでいなければ粒は出ない。
      撃破の芯のかけらは「布の切れ端と牙のかけら」（ko2.js の KOMAT.th。閃光は8F目） */
 const KOTH={frag:['#4e3e2a','#2e2418','#a49a7e','#3a2e20'],smoke:['#3e3630','#524a40']},TH_FLASH=8,TH_FLASH_Y=12;
 const thW=(...a)=>Object.assign({},...a);
 /* 落ちる高さ：資料集は縄の上端（カードの上の端）から56。ゲームは部屋が高いので、画面の上の外から降りてくるように床からの高さで（→ 仮） */const TE_DROP=FLOOR-8,TE_RD=28,TE_CT=[44,54,64],TH_ENTER_LEN=110,TE_ROPE={ua:2.1,fa:2.4,ua2:-1.62,fa2:-1.58,cr:0,lean:0,hd:-.1,ff:-3,fb:3};
 const TH_ENTER_KS=[{t:0,p:thW(TE_ROPE,{lift:56})},{t:TE_RD,p:thW(TE_ROPE,{lift:0}),e:'in'},{t:TE_RD+4,p:thW(THI,{cr:7,lean:.4,hd:.1}),e:'out'},
  ...TE_CT.flatMap(c=>[{t:c-4,p:thW(THBELTP,{hd:.35})},{t:c,p:thW(THBELTP,{fa2:2.95,hd:.35}),e:'in'},{t:c+4,p:thW(THBELTP,{hd:.35})}]),{t:80,p:THI,e:'io'},{t:TH_ENTER_LEN,p:THI}];
 const TB_PL=18,TB_PR=72,TB_LK=86,TH_BORED_LEN=140,TB_A={ua2:.95,fa2:-.2,hd:.3,lean:.18};
 const TH_BORED_KS=[{t:0,p:THI},{t:TB_PL,p:thW(THI,TB_A),e:'io'},...[0,1,2,3,4].flatMap(i=>[{t:TB_PL+8+i*10,p:thW(THI,TB_A,{fa2:.05}),e:'io'},{t:TB_PL+13+i*10,p:thW(THI,TB_A,{fa2:-.4}),e:'io'}]),
  {t:TB_PR,p:thW(THI,TB_A,{hd:-.2}),e:'io'},{t:TB_LK,p:thW(THI,TB_A,{hd:-.35}),e:'io'},{t:TB_LK+10,p:thW(THI,TB_A,{ua2:.75,fa2:-.6,hd:-.1}),e:'in'},{t:TB_LK+14,p:thW(THI,TB_A,{hd:-.1})},{t:126,p:THI,e:'io'},{t:TH_BORED_LEN,p:THI}];
 const TD_K=6,TD_B=16,TD_T=24,TD_E=62,TD_RET=TD_T+24,TH_DOWN_SRC=96,TD_FLAT=thW(THKNEEL,{lean:.95,hd:.7,cr:4,ua:2.95,fa:3.12,ua2:2.5,fa2:2.9});
 const TH_DOWN_KS=[{t:0,p:THI},{t:3,p:thW(THI,{x:3,lean:-.25,hd:-.35}),e:'out'},{t:TD_K+8,p:THKNEEL,e:'io'},{t:TD_E-12,p:THKNEEL},{t:TD_E,p:TD_FLAT,e:'io'},{t:TH_DOWN_SRC,p:TD_FLAT}];
 /* 撃破の時刻は、資料集の96Fを【撃破の長さ（モブ）】に合わせて伸び縮みさせる */
 const thDownT=(e,d)=>Math.round(Math.max(0,d)*TH_DOWN_SRC/downLen(e));
 const thStole=e=>(e.stolenMk||0)>0;
 function thEnter(t){const o=thKeyAt(TH_ENTER_KS,t);o.belt=3;return o}
 function thBored(t,e){const o=thKeyAt(TH_BORED_KS,t);o.cr=(o.cr||0)+thIdle(t).cr-THS.pose.cr;o.bagDrop=t<TB_PL-6?0:t<TB_PL+4?(t-TB_PL+6)/10*.6:t<126?.6:Math.max(0,.6-(t-126)/10*.6);return o}
 function thDown(T,e){const o=thKeyAt(TH_DOWN_KS,T),b=e.stolen?1:0;o.bag=T<TD_T?b:Math.min(b,.25);o.bagDrop=T<TD_B?0:Math.min(1,(T-TD_B)/8);o.bagTorn=T>=TD_T?1:0;o.guardGone=T>=TD_T?1:0;return o}
 const thDust=(B,x,d,w)=>{if(d<0||d>=10)return;for(let q=0;q<w;q++)B.set(x-w+q*2+(q<w/2?-d*.6:d*.6),THFL-((d+q)%3)-(thHash(q*7)>.6?1:0),q%2?THDUST[0]:THDUST[1],5)};
 /* キャンバスの上に描くもの：出現の土ぼこりと短剣を数える音の光、ひまなときに袋をたたいたほこり、撃破の土ぼこりと転がる銀の鍔 */
 function thCanFx(B,J,R){
  if(R.enterT!=null){const t=R.enterT;thDust(B,J.footF[0],t-TE_RD,10);for(const c of TE_CT){const d=t-c;if(d>=0&&d<4)B.set(J.hip[0]-2+TE_CT.indexOf(c)*1.4,J.hip[1]-6,THSTEEL[1],5)}}
  if(R.boredT!=null){const d=R.boredT-(TB_LK+10);if(d>=0&&d<6&&J.bag)for(let i=0;i<3;i++)B.set(J.bag[0]+3+i,J.bag[1]-4-d*.4,'#5a5260',5)}
  if(R.downT!=null){const t=R.downT;thDust(B,J.footF[0],t-(TD_K+8),10);if(J.bag)thDust(B,J.bag[0],t-TD_T,8);
   /* 口金の銀の鍔：袋から外れて、主人公のほうへ床を転がり、止まる（光らない） */if(t>=TD_T&&J.bag){const u=Math.min(1,(t-TD_T)/(TD_E-TD_T)),ee=1-(1-u)*(1-u),x=lerp(J.bag[0]-2,J.footF[0]-14,ee),y=Math.min(THFL,lerp(J.bag[1]-4,THFL,Math.min(1,u*3)))-(u<.33?0:Math.abs(Math.sin(u*9))*1.5*(1-u));
    B.line(x-2,y,x+2,y-(u<1?((t>>2)&1):0),THSILVER[1],4);B.set(x,y-1,THSILVER[2],4);B.set(x-2,y,THSILVER[0],4)}}}
 /* 出現の縄（画面の上から手まで。降りきると、たぐって上へ引き上げられる） */
 function thRopeScr(e,x,y){const R=st(e),J=R.J,t=R.enterT;if(t==null||!J||t>=TE_RD+28)return;const top=t<TE_RD?scr(J.hdB,x,y,THW,THHH):scr([J.hip[0]+6,J.hip[1]],x,y,THW,THHH),fl=scr([0,THFL],x,y,THW,THHH).y;
  const bot=t<TE_RD?top.y+3:Math.round(Math.min(fl,lerp(fl,-10,Math.max(0,(t-TE_RD-12)/16))));for(let yy=0;yy<=bot;yy++)px(top.x,yy,(yy>>1)%2?THROPE:'#5e5238')}
 /* 撃破：盗まれていた見切りの光の粒が、裂けた袋から主人公の剣へ戻る（主人公より手前に描く。RIG.koFx から） */
 function thKoScr(e){const R=st(e),T=R.downT;if(T==null||!R.bagS||!thStole(e))return;const bl=typeof HERO!=='undefined'&&HERO.blade?HERO.blade():null;
  const at=i=>bl?[lerp(bl[0].x,bl[1].x,.25+i*.09),lerp(bl[0].y,bl[1].y,.25+i*.09)]:[HX+12+i*1.8,FLOOR-20-i*.8];
  if(T>=TD_T&&T<TD_E+10)for(let i=0;i<9;i++){const u=(T-TD_T-2-i)/14;if(u<=0||u>=1)continue;const o=at(i),ee=1-(1-u)*(1-u),X=Math.round(lerp(R.bagS.x,o[0],ee)),Y=Math.round(lerp(R.bagS.y-2,o[1],ee)-Math.sin(u*Math.PI)*12);px(X,Y,i%2?THHSL[0]:THHSL[1]);if(u<.5)px(X-1,Y,THHSL[2])}
  if(T>=TD_E-4&&T<TD_E+6&&(T&1))for(let i=0;i<9;i++){const o=at(i);px(Math.round(o[0]),Math.round(o[1]),THHSL[1])}}
 /* ---- 登録（T132の形）。パリィされ・ブレイク・やられは T145（own）、出現・ひまなとき・撃破は T146。T146 から ?new なしでも新しい絵（neu を外した） ---- */
 defKind({is:isTH,nat:true,dy:true,noTint:true,act:true,own:true,dx:true,
  size:[THW,THHH],posture:thPose,draw:(B,e,R,posture,t)=>thiefFig(B,(THW>>1)+TH_OX,THHH,THS,Object.assign({tint:e.tint||'n',belt:thBelt(e)},posture),t),
  post:(B,J,e,R)=>{thPost(B,J,R);if(!G.ko)thHitFx(B,J,e,R);thCanFx(B,J,R)},fx:(e,x,y)=>{const R=st(e);if(R.J){thFxScr(e,x,y);thRopeScr(e,x,y);R.bagS=R.J.bag?scr(R.J.bag,x,y,THW,THHH):null}return tip(e,x,y)},koScr:thKoScr,
  /* 合図の場所：短剣は次に投げる短剣の切っ先（手に持つまでは奥の手）、爪はまん中の牙の先（資料集の cues） */
  tip:(e,R,x,y,s)=>scr(s&&s.proj?(R.J.dB&&R.J.dB[0]||R.J.dF&&R.J.dF[0]||R.J.hdB):R.J.claw,x,y,THW,THHH),star:(J,x,y)=>scr(J.head,x,y,THW,THHH),/* 星はゲームの側で頭の11上に回る（資料集は頭の10上） */
  /* 爪の踏みこみは骨組みの x で歩くので、ゲームの寄せは重ねない */slide:()=>0,
  shw:()=>12,
  down:e=>({len:downLen(e),flash:TH_FLASH,y:TH_FLASH_Y,mat:KOTH,ret:{at:Math.round(TD_RET*downLen(e)/TH_DOWN_SRC),v:Math.round((e.stolenMk||0)*P.thBackPct/100)}}),
  bored:()=>({len:TH_BORED_LEN,taps:[TB_LK+10]}),
  enter:()=>TH_ENTER_LEN});
});
