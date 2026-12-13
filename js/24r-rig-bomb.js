/* ===== 骨組み：ばくだん岩（design/v2/bomb.js。T139）。
   共有の部分（Buf・PDEF・add・rot・lerp など）と入口（render・on・tip など）は js/24r-rig.js。ここの名前は、ほかの骨組みのファイルと一つの入れ物（RIG の中）を分けあう（RIG.def で登録し、読みこみ終わりに一つにまとめる）。
   ほかの骨組みのファイルの名前も使えるが、使うときはそのファイルの名前を grep で引く（撃破の切り分けの glHash は 24r-rig-golem.js）。 ===== */
RIG.def('bomb',function(){

 /* ---- ばくだん岩（T066・T067）：design/v2/bomb.js の BMV・BMROPE・bombFig・bombSplit をそのまま移したもの（下の「資料集から」の間。直すときは資料集を先に直して写し直す）。
   崩れた門の封印石のかけら。資料集どおり k=1.6 で、ゲームの拡大はかけない（nat）。足元のまん中は、資料集のカードと同じく敵の位置から BM_OX だけうしろ。
   覚悟の段は BMV の石の色そのもので出すので、ゲームの段の色（nCol の tint）は重ねない。熾火の目・火種は光らせない（GAME_REQUESTS「ばくだん岩」の最初の項）。
   結び目三つ＝爆発までの数。いままでの導火線の長さ（fuse*5）の見せ方をやめ、ゲームの残りの数（e.fuse）を結び目の数（bmFuse）にする。
   ちがうのは、姿勢の入れ物の名前 P を Q にしたことと、資料集が PDEF に足していた姿勢の初めの値を BMPDEF に分けたことだけ（台帳の P とぶつけない。CLAUDE.md の決まり⑤） ---- */
 const BMW=72,BMHH=80,BM_OX=4,BMS={k:1.6,pose:{}};
 const BMPDEF={bmSplit:0,bmCrumble:0,bmFuse:3,bmSq:1,bmSwell:0,bmOpen:0,bmSnap:0,bmGone:0,bmLit:1,bmDim:0,bmRoll:0};
 /* ---- 資料集から（design/v2/bomb.js） ---- */
 const BMV={
  n:{lbl:'覚悟1 ふつう',name:'ばくだん岩',st:['#2a2422','#4e4642','#746a64','#958a82'],crack:0,eyes:2},
  r:{lbl:'覚悟2 赤い',name:'赤いばくだん岩',st:['#2e1a16','#5a3a30','#7e5444','#9c705c'],crack:1,eyes:2},
  k:{lbl:'覚悟3 黒い',name:'黒いばくだん岩',st:['#141214','#2e2a2c','#48424a','#625a64'],crack:2,eyes:2},
  v:{lbl:'覚悟4 紫の',name:'紫のばくだん岩',st:['#1a1220','#382a44','#52405e','#6c5878'],crack:2,eyes:3}};
 const BMROPE=['#2e2418','#5a4a30','#7e6a46'],BMEMB=['#4a1a0e','#8a3a1c','#a8542a'],BMIN=['#2a0a0a','#5a1a14','#7a2a1c'],BMSEEP=['#0c0614','#22142e'],BMSMOKE=['#3a3438','#4e484c'];
 /* 割れた石の形：角ばった十角形（半径の比をそろえない） */
 const BMR=[1,.9,1.05,.95,1.08,.92,1.02,.86,1.04,.98];
 function bombFig(B,ox,oy,S,P0,T){if(P0&&P0.bmSplit>0)return bombSplit(B,ox,oy,S,P0,T);const Q=Object.assign({},PDEF,BMPDEF,S.pose||{},P0||{}),k=S.k,V=BMV[Q.tint]||BMV.n,ST=V.st,t=T||0;
  const sq=Q.bmSq,sw=Q.bmSwell,R=7*k,rx=R*(1+(1-sq)*.55+sw),ry=R*sq*(1+sw),L=(Q.lean||0)+(Q.bmRoll||0);
  const c=[ox+(Q.x||0)*k,oy-2*k-ry-(Q.lift||0)*k],at=(a,f)=>{const r=BMR[((Math.round(a/(Math.PI/5))%10)+10)%10]*(f||1);return[c[0]+Math.cos(a+L)*rx*r,c[1]+Math.sin(a+L)*ry*r]};
  const J={k,c,hip:c,sc:[c[0],c[1]-ry*.6],head:[c[0],c[1]-ry*.5],neck:c,front:[c[0]-rx*.85,c[1]],tip:[c[0]-rx,c[1]],hdF:[c[0]-rx,c[1]],footF:[c[0]-3*k,oy],footB:[c[0]+3*k,oy],lean:L,P:Q};
  if(Q.bmGone)return J;
  /* 足：短い石の出っぱり二つ（跳ねるための）。体といっしょに回る（ひっくり返ると横を向く） */{const Lf=L,fp=(x,y)=>add(c,rot([x,y],Lf));for(const fx of[-3.2,3.2]){const y0=ry*.8,y1=Math.abs(Lf)<.3?Math.min(oy-c[1],ry+2.2*k):ry+2.2*k;B.poly([fp(fx*k-2*k,y0),fp(fx*k+2*k,y0),fp(fx*k+1.6*k,y1),fp(fx*k-1.8*k,y1)],ST[0],ST[1],ST[0])}}
  /* 体：割れた封印石 */const pts=[];for(let i=0;i<10;i++)pts.push(at(i*Math.PI/5+.2));B.poly(pts,ST[1],ST[2],ST[0]);
  /* 左上の切り口：封印石の割れた面。半分だけ残った印の彫り（よく見た人だけ気づく） */
  const cut=[at(3.35,.98),at(4.1,.97),[c[0]-rx*.15,c[1]-ry*.45]];B.poly(cut,ST[2],ST[3],ST[1]);{const m=[lerp(cut[0][0],cut[2][0],.45),lerp(cut[0][1],cut[2][1],.45)];for(let dy=-1;dy<=1;dy++)B.set(m[0],m[1]+dy,ST[0],2);B.set(m[0]+1,m[1]-1,ST[0],2)}
  /* 割れ目と熾火の目：横に走る一本の割れ目の中に、くすんだ橙の目 */
  const rp=(x,y)=>add(c,rot([x,y],L)),eyy=-ry*.32;for(let x=-rx*.75;x<=rx*.05;x+=.5)B.set(...rp(x,eyy+Math.round(Math.sin(x*.7)*.6)),'#140a0a',2);
  const E=V.eyes>=3?[-.62,-.38,-.14]:[-.55,-.25];E.forEach((f,i)=>{const[ex,ey]=rp(rx*f,eyy),fl=((t>>3)+i)%5===0;const ec=Q.bmDim>.5?BMEMB[0]:fl?BMEMB[2]:BMEMB[1];B.set(ex,ey,ec,2);B.set(ex+1,ey,Q.bmDim>.5?ST[0]:BMEMB[1],2);B.set(ex,ey-1,BMEMB[0],2)});
  /* 覚悟の段のひび、黒い段からくらやみがにじむ */
  if(V.crack){const cr=[[.2,-.7],[.35,-.35],[.25,-.1],[.45,.25]];for(let i=0;i<cr.length-1;i++)B.line(c[0]+cr[i][0]*rx,c[1]+cr[i][1]*ry,c[0]+cr[i+1][0]*rx,c[1]+cr[i+1][1]*ry,V.crack>=2?BMSEEP[0]:ST[0],2);if(V.crack>=2)for(const[x,y]of[[.33,-.4],[.38,.1]])B.set(c[0]+x*rx,c[1]+y*ry,BMSEEP[1],2)}
  /* 爆発の前：割れ目が開き、中の赤黒い火が見える（光らない。明るさは合図に残す） */
  if(Q.bmOpen>0){const o=Q.bmOpen,rays=[[-.9,-.5],[.5,-.85],[.85,.15],[-.6,.6],[.2,.8]];rays.forEach(([x,y],i)=>{const n=Math.round(6*o*(.6+(i%3)*.2));let px=c[0],py=c[1];for(let j=0;j<n;j++){px+=x*rx/7;py+=y*ry/7;B.set(px,py,j<2?BMIN[2]:j<4?BMIN[1]:BMIN[0],2);if(o>.5)B.set(px+1,py,BMIN[0],2)}})}
  /* 封じの縄：体を斜めに一巻き。はじけ切れると、両端が垂れる */
  const ra=at(2.45,1.02),rb=at(5.35,1.02);
  if(!Q.bmSnap){for(let i=0;i<=24;i++){const u=i/24,x=lerp(ra[0],rb[0],u),y=lerp(ra[1],rb[1],u)+Math.sin(u*Math.PI)*ry*.22;B.set(x,y,i%3===0?BMROPE[0]:BMROPE[2],2);B.set(x,y+1,i%3===1?BMROPE[0]:BMROPE[1],2)}}
  else{const sn=Q.bmSnap;for(const[a,dirn]of[[ra,1],[rb,-1]])for(let i=0;i<7;i++){const x=a[0]+dirn*i*.8,y=a[1]+i*(.4+sn*.9);B.set(x,y,i%3===0?BMROPE[0]:BMROPE[2],2)}}
  /* 導火線：縄の上の端が立つ。結び目が三つ（爆発までのターン数）。先にくすぶる火種 */
  const base=rb,fu=Math.max(0,Q.bmFuse),seg=4.2*k,len=fu*seg;
  if(fu>0||Q.bmSnap===0){let x=base[0],y=base[1];const path=[];for(let s=0;s<=len;s+=.5){const u=s/k;path.push([base[0]+u*.55*k+Math.sin(u*.6)*.8,base[1]-u*.85*k])}
   path.forEach(([x,y],i)=>{B.set(x,y,i%3===0?BMROPE[0]:BMROPE[2],2);B.set(x+1,y,BMROPE[1],2)});
   for(let n=1;n<=Math.floor(fu+1e-6);n++){const p=path[Math.min(path.length-1,Math.round((n-1)*seg/.5))]||base;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=2;dx++)B.set(p[0]+dx,p[1]+dy,(dx===-1&&dy===-1)?BMROPE[1]:BMROPE[0],2)}
   const tp=path[path.length-1]||base;J.fuseTip=tp;const fl=(t>>2)%3;if(Q.bmLit>0){B.set(tp[0],tp[1],fl?BMEMB[1]:BMEMB[2],2);B.set(tp[0]+1,tp[1]-1,BMEMB[0],2)}else B.set(tp[0],tp[1],'#2a2420',2);
   if(Q.bmLit>0)for(let q=0;q<3;q++){const ph=(t*.35+q*6)%18;B.set(tp[0]+Math.sin((t+q*9)*.15)*1.5,tp[1]-3-ph,ph<9?BMSMOKE[1]:BMSMOKE[0],3)}}
  return J}
 /* 撃破：その場の体の絵を、割れ目（体の真ん中）で左右に分けて倒す。切りかわりで形が飛ばない */
 function bombSplit(B,ox,oy,S,P0,T){const sp=P0.bmSplit,Tb=new Buf(B.w,B.h),J=bombFig(Tb,ox,oy,S,Object.assign({},P0,{bmSplit:0}),T),k=S.k,cx=Math.round(J.c[0]),W=B.w;
  let y1=0;for(let i=0;i<Tb.c.length;i++)if(Tb.t[i]&&Tb.t[i]!==6)y1=Math.max(y1,Math.floor(i/W));
  const cr=P0.bmCrumble||0,cw=Math.max(3,Math.round(1.8*k));
  for(let i=0;i<Tb.c.length;i++){const t=Tb.t[i];if(!t||t===6)continue;const x=i%W,y=Math.floor(i/W),sg=x<cx?-1:1,h=y1-y;/* 下を軸に外へ倒れる */
   const a=sp*.42*sg;let X=x+sg*sp*2.5*k+Math.sin(a)*h,Y=y+h-Math.cos(a)*h;
   if(cr>0){/* 崩れる：石の大きさのかけらに分かれ、上のかけらほど遅れて床へ落ち、外へ散って小石になる */const gx=Math.floor(x/cw),gy=Math.floor(y/cw),n=gx*31+gy*17,hh=glHash(n),d=Math.min(.5,(1-h/(y1-Math.min(...[y1-20])+1))*0),del=(1-Math.min(1,h/22))*.25+hh*.15,u=Math.max(0,Math.min(1,(cr-del)/.5));
    if(u>0){const cy0=gy*cw+cw/2,cx0=gx*cw+cw/2,keep=(x-gx*cw)+(y-gy*cw)*7;if(u>.85&&(keep%2))continue;/* 小石になる：かけらの画素を減らす */
     const spread=sg*(2+hh*6)*k*u,ex=Math.abs(x+spread-cx),pile=Math.max(0,1-ex/(13*k))*3.2*k*(.5+hh*.5),bot=gy*cw+cw-1,fall=(oy-1-pile-(Y+(bot-y)))*u*u;X+=spread;Y+=fall}}
   B.set(X,Math.min(oy-1,Y),Tb.c[i],t)}
  return J}
 /* ---- 資料集から（ここまで） ---- */
 /* 立ち絵（bm_idle）：96F で、ときどき小さく弾む（資料集の bmIdlePP） */
 const bmIdle=t=>({bmSq:1-Math.abs(Math.sin(t*Math.PI/48))*.04});
 /* 結び目の数＝ゲームの残りの数（e.fuse は敵の番のはじめに一つ減る。0で爆発の番） */
 const bmFuseOf=e=>Math.max(0,Math.min(3,e&&e.fuse!=null?e.fuse:3));
 const isBM=e=>!!e&&e.kind==='bomb';
 /* ---- 登録（T132の形）。?new のときだけ（neu）。技・パリィされ・やられ・出現などは T140〜T142 ---- */
 defKind({is:isBM,neu:true,nat:true,noTint:true,
  size:[BMW,BMHH],posture:()=>bmIdle(G.anim),draw:(B,e,R,posture,t)=>bombFig(B,(BMW>>1)+BM_OX,BMHH,BMS,Object.assign({tint:e.tint||'n',bmFuse:bmFuseOf(e)},posture),t),
  /* 合図の場所：体当たりは正面、爆発は体の真ん中（資料集の cues） */
  tip:(e,R,x,y)=>{const bs=G.state==='enemy'&&G.strikes.find(s=>s.boom&&!s.done);return scr(bs?R.J.c:R.J.front,x,y,BMW,BMHH)},star:(J,x,y)=>scr(add(J.c,[0,-11*J.k]),x,y,BMW,BMHH),
  shw:()=>20});
});
