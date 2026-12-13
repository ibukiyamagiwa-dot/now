/* ===== 骨組み：牙の盗賊（design/v2/thief.js。T143）。
   共有の部分（Buf・PDEF・joints・add・rot・lerp・dir など）と入口（render・on・tip など）は js/24r-rig.js。ここの名前は、ほかの骨組みのファイルと一つの入れ物（RIG の中）を分けあう（RIG.def で登録し、読みこみ終わりに一つにまとめる）。
   ほかの骨組みのファイルの名前も使えるが、使うときはそのファイルの名前を grep で引く。 ===== */
RIG.def('thief',function(){

 /* ---- 牙の盗賊（T068・T069）：design/v2/thief.js の THV・色・thDagger・thFan・thLimb・thiefFig をそのまま移したもの（下の「資料集から」の間。直すときは資料集を先に直して写し直す）。
   ゲームの kind は 'beast'（もとの獣の姿の名残り）。絵は資料集どおり頭巾と口布の小柄な人間で、いまの獣の姿と赤い目（EYE.beast）は使わない（目は光らない）。
   資料集どおり k=.74 で、ゲームの拡大はかけない（nat）。主人公（k=.72）と同じくらいの背を、いつも低くかがめる。
   覚悟の段は THV の布と頭巾の色そのもので出すので、ゲームの段の色（nCol の tint）は重ねない。
   腰の帯の鞘三つ＝残りの短剣の数（e.daggers）。いままでの頭の上に浮かぶ短剣はやめる（25-draw.js の beast の分岐は ?new のとき通らない）。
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
 /* ---- 登録（T132の形）。?new のときだけ（neu）。技・パリィされ・やられ・出現などは T144〜T146 ---- */
 defKind({is:isTH,neu:true,nat:true,noTint:true,
  size:[THW,THHH],posture:()=>thIdle(G.anim),draw:(B,e,R,posture,t)=>thiefFig(B,(THW>>1)+TH_OX,THHH,THS,Object.assign({tint:e.tint||'n',belt:thBelt(e)},posture),t),
  /* 合図の場所：短剣は次に投げる短剣の切っ先（手に持つまでは奥の手）、爪はまん中の牙の先（資料集の cues） */
  tip:(e,R,x,y,s)=>scr(s&&s.proj?(R.J.dB&&R.J.dB[0]||R.J.dF&&R.J.dF[0]||R.J.hdB):R.J.claw,x,y,THW,THHH),star:(J,x,y)=>scr(add(J.head,[0,-10]),x,y,THW,THHH),
  shw:()=>12});
});
