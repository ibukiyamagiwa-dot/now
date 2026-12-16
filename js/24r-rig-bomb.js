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
 const BMMAT={n:'封印石のかけらと火の粉',frag:['#746a64','#4e4642','#c86a2a','#3a3230'],smoke:['#3e3836','#54504c']};/* 撃破の芯（bomb.js の BMMAT） */
 /* ---- 資料集から（ここまで） ---- */
 /* 立ち絵（bm_idle）：96F で、ときどき小さく弾む（資料集の bmIdlePP） */
 const bmIdle=t=>({bmSq:1-Math.abs(Math.sin(t*Math.PI/48))*.04});
 /* 結び目の数＝ゲームの残りの数（e.fuse は敵の番のはじめに一つ減る。0で爆発の番） */
 const bmFuseOf=e=>Math.max(0,Math.min(3,e&&e.fuse!=null?e.fuse:3));
 const isBM=e=>!!e&&e.kind==='bomb';
 /* ---- 技（bomb.js の bm_slam・bm_boom・bm_zap。T140） ----
    体の動きはゲームの撃の時刻（start・cue・impact）から決める。補間は資料集と同じ（行き先のキーの ease）。キーにない値は立ち絵の姿勢。
    体当たり：構え始めから10Fで後ろへ低く縮んで止まる（合図の前に縮み終える）。当たりの4F前に跳び、当たりでぶつかり、はね返って元の場所へもどる（当たりから36F）。
      ゲームの寄せ（lunge）は使わず、跳ぶ距離を体の x で歩く（寄せは番の終わり＝当たりの8F後に0へ戻るので、はね返りがそこで飛んでしまうため）。
      跳ぶ距離は、資料集のカードの間合い（敵と主人公の間 BM_GAP）から残りの分を、カードの x に比例させて足す。番が終わっても、はね返りの続きは同じキーで描く。
    爆発：資料集の構え始めから合図まで（40F）を、ゲームの構え始めから合図まで（いまの36F）に縮めて合わせる。合図からあとはそのまま（28Fで爆ぜる）。爆ぜたら体は残らない（自爆）。
    誘爆：かみなりで倒れたときの撃破として出す（雷が導火線に落ちた瞬間＝撃破の始まり。火が結び目を8Fで走り、14Fふくらんで爆ぜる）。爆ぜたときの閃光とかけらは撃破の芯（koFx）。 */
 const BM_GAP=60,BM_SLAM_X=34,BM_REACH=(EX-HX-BM_GAP)/BMS.k;
 const BMBASE=Object.assign({},PDEF,BMPDEF,BMS.pose,{x:0,lift:0,lean:0});delete BMBASE.bmFuse;/* 結び目の数はゲームの残りの数（爆発・誘爆のときだけ姿勢で上書き） */
 const BMFL=BMHH-1,BMDUST=['#6a6278','#4a4458'];
 const BM_IDLE={bmSq:1},BM_SQ={bmSq:.7,lean:.18,x:5},BM_HOP={bmSq:1.12,lean:-.3,x:-26,lift:7},BM_SLAM={bmSq:.8,lean:-.15,x:-34};
 const bmW=(p,o)=>Object.assign({},p,o),bmR=p=>p.x<0?bmW(p,{x:p.x*(1+BM_REACH/BM_SLAM_X)}):p;
 /* ぶつかって止まるのは資料集の8Fより短い2Fにし、当たりの8F後（番の終わり）には主人公の剣先より奥へはね返り終える（→ 仮。T140）。資料集のままだと、主人公が構えにもどったあとも体が主人公に重なるため。もどる長さ（はね返って着いてから22F）は資料集のまま */
 const BM_HOLD=2,BM_SLAM_BACK=36;
 const bmBack=s=>s.boom?s.impact+8:s.impact+BM_SLAM_BACK;
 function bmStrike(e){if(G.state!=='enemy'||G.en!==e||!G.strikes)return null;return G.strikes.find(s=>!s.cx&&!s.fake&&G.et>=s.start&&G.et<bmBack(s))||null}
 function bmKeys(s){const c=s.cue,h=s.impact,ks=[];let last=-1e9;const put=(t,p,ez)=>{t=Math.max(t,last);ks.push({t,p:bmR(p),e:ez});last=t};
  if(s.boom){/* bm_boom：資料集の時刻（BS 16・BO 40・BH 68）を、ゲームの時刻へ写す */const T=bmBoomT(s);for(const[tc,p,ez]of[[0,BM_IDLE],[16,BM_IDLE],[40,{bmSq:1,bmSwell:.22},'out'],[66,{bmSq:1,bmSwell:.26}],[68,{bmSq:1,bmSwell:.3}]])put(T.inv(tc),p,ez);return ks}
  /* bm_slam：縮む（10F）→止まって待つ→跳ぶ（当たりの2F前）→ぶつかる→はね返る→もどる */
  put(s.start,BM_IDLE);put(Math.min(s.start+10,c),BM_SQ,'out');put(h-4,BM_SQ);put(h-2,bmW(BM_HOP,{x:-14}));put(h,BM_SLAM,'in');put(h+BM_HOLD,bmW(BM_SLAM,{bmSq:.92}));
  put(h+8,bmW(BM_IDLE,{x:-20,lift:4}),'out');put(h+14,bmW(BM_IDLE,{x:-16}),'in');put(h+BM_SLAM_BACK,BM_IDLE,'io');return ks}
 /* 爆発の資料集の時刻 tc ↔ ゲームの時刻（合図までは縮め、合図からあとはそのまま） */
 function bmBoomT(s){const st=s.start,c=s.cue,k=(c-st)/40;return{of:t=>t<c?(t-st)/Math.max(.01,k):40+(t-c),inv:tc=>tc<40?st+tc*k:c+(tc-40)}}
 function bmKeyAt(ks,T){let a=ks[0],b=null;for(const k of ks){if(k.t<=T)a=k;if(k.t>=T){b=k;break}}const A=Object.assign({},BMBASE,a.p);if(!b||b===a)return A;
  const Bp=Object.assign({},BMBASE,b.p),u=EZ[b.e||'io'](cl01((T-a.t)/(b.t-a.t))),o={};for(const k in Bp)o[k]=typeof A[k]==='number'&&typeof Bp[k]==='number'?A[k]+(Bp[k]-A[k])*u:(u<.5?A[k]:Bp[k]);return o}
 /* 爆発の pp：最後の結び目が石に焼けこみ（〜16）、割れ目が開き（16〜40）、縄がはじけ切れ（24〜30）、小さく震えて、68で爆ぜて消える */
 function bmBoomPP(o,tc){o.bmFuse=tc<16?Math.max(0,1-tc/16):0;o.bmOpen=tc<16?0:Math.min(1,(tc-16)/24);o.bmSnap=tc<24?0:Math.min(1,(tc-24)/6);o.bmGone=tc>=68?1:0;
  if(tc>=16&&tc<68){const q=(tc-16)/52;o.x=(o.x||0)+((Math.floor(tc)>>1)%2?.12:-.12)*q}return o}
 /* 誘爆（bm_zap）：tz＝撃破の始まりからのフレーム。雷が落ちた瞬間が 0 */
 const BZ_F=8,BZ_X=22;
 const BM_ZAP_KS=[{t:0,p:BM_IDLE},{t:2,p:{bmSq:.86}},{t:BZ_F,p:{bmSq:1,bmSwell:.12},e:'out'},{t:BZ_X,p:{bmSwell:.3},e:'in'}];
 function bmZap(tz,f0){const o=bmKeyAt(BM_ZAP_KS,tz);o.bmFuse=Math.max(0,f0*(1-tz/BZ_F));o.bmOpen=tz<BZ_F?0:Math.min(1,(tz-BZ_F)/(BZ_X-BZ_F));o.bmSnap=tz<BZ_F+4?0:1;o.bmGone=tz>=BZ_X?1:0;
  if(tz>=BZ_F&&tz<BZ_X)o.x=(o.x||0)+((Math.floor(tz)&1)?.5:-.5);return o}
 /* 爆ぜた（自爆・はね返した）か。爆発の撃の当たりを過ぎた */
 const bmBoomed=e=>isBM(e)&&G.en===e&&!!G.strikes&&G.strikes.some(s=>s.boom&&G.et>=s.impact);
 /* ---- パリィされ・爆発をはね返す・ブレイク・やられ（bomb.js の bm_pry・bm_pryb・bm_brk・bm_rec・bm_hurt。T141） ----
    パリィされ（体当たり）：はね返されて後ろへ転がり（のけぞる）、ぐらぐら揺れて止まる。結び目の数は変わらない（ゲームの fuse のまま）。
      転がった先は、資料集のとおり当たりの位置（主人公に重ならないよう x を -30 で止める）から 14 うしろ。跳ぶ距離と同じく間合いの分を足す。
    爆発をはね返す：撃破として出す。炎の輪が石の中へ縮み、体がさらに一回りふくらんで、撃破の始まりの4F後に奥（右）へ向かって爆ぜる。
      ゲームの炎の粒と輪（主人公の側へも飛ぶ）は出さず、撃破の芯のかけらも奥へだけ飛ばす（mat.back）。
    ブレイク：横へころんとひっくり返り（足が横を向く）、火種が消えて細い煙、熾火の目が暗くなる。立て直し：はね起きて火がつき直す。
    やられ：小さく後ろへ弾み（つぶれて戻る）、石のかけらと暗い橙の火の粉が散る。押し下がり（ゲームの knock・hurtDx）は重ねない（own） */
 const BM_PRY=bmR({x:-16,lift:5,lean:.55,bmSq:1.05});
 const BM_TIP={bmRoll:-1.35,bmSq:.92,bmDim:1,bmLit:0,lift:-1.5};/* ひっくり返る（bomb.js の BM_TIP） */
 const bmBrk=t=>Object.assign({},BMBASE,BM_TIP,{bmSq:.92+Math.sin(t*.06)*.02});
 const bmLin=(A,Bp,u)=>{const o=Object.assign({},A);for(const k in Bp)if(typeof Bp[k]==='number'&&typeof A[k]==='number')o[k]=A[k]+(Bp[k]-A[k])*u;return o};
 const bmHash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
 const BMFLC=['#fffbe0','#ffe680','#ffb040','#ff7a1a','#d8401a','#7a1a10','#2a0a08'];/* 炎の色（heromv.js の BMFLC） */
 const BMMAT_B=Object.assign({},BMMAT,{back:true});
 /* 爆発をはね返した撃破：q＝当たりからのフレーム（撃破の始まりまではヒットストップと待ちの分、BM_PB_Q0 で頭打ち）。BM_PB_Q0+4 で爆ぜる */
 const BM_PB_Q0=22,BM_PB_X=BM_PB_Q0+4;
 function bmPryB(q){const u=cl01(q/BM_PB_X);return Object.assign({},BMBASE,{lean:.12,bmSwell:.3+u*.12,bmOpen:1,bmSnap:1,bmFuse:0,bmGone:q>=BM_PB_X?1:0})}
 function bmPryBFx(B,J,q){const k=J.k;
  /* 弾いた瞬間から：前へ出かけた炎の輪が、石の中へ縮む */if(q<BM_PB_X){const u=q/BM_PB_X,r=(1-u)*12*k;for(let a=0;a<Math.PI*2;a+=.25)B.set(J.c[0]+Math.cos(a)*r,J.c[1]+Math.sin(a)*r*.75,u<.5?BMFLC[3]:BMFLC[4],4);return}
  /* 奥へ爆ぜる：炎は右（奥）へだけ。遠くへ飛ぶかけらは撃破の芯（koFx） */const d=q-BM_PB_X;if(d<9)for(let i=0;i<16;i++){const a=-1.1+i*.15,r=d*(1.8+(i%4)*.45);B.set(J.c[0]+Math.cos(a)*r+3,Math.min(BMFL-1,J.c[1]+Math.sin(a)*r*.7+d*d*.03),i%3===0?BMMAT.frag[0]:d<4?BMFLC[2]:BMFLC[4],4)}
  if(d<40)for(let i=0;i<5;i++){const ph=d+i*4;B.set(J.c[0]+6+i*3+ph*.3,J.c[1]-ph*.45,ph<20?BMSMOKE[1]:BMSMOKE[0],5)}}
 /* パリィされの土ぼこりと灰色のかけら、ブレイクの細い煙、立て直しの土ぼこり、やられの石のかけらと火の粉（斬られた所＝体の正面から） */
 function bmHitFx(B,J,R,t){const Q=J.P||{},V=BMV[Q.tint]||BMV.n,k=J.k;
  for(const r of R.rx){const d=t-r.at-STOP;bmDust(B,J.c[0],d-10,8);if(d>=0&&d<12)for(let i=0;i<3;i++)B.set(J.c[0]-6+i*3,J.c[1]-k*7-d*.5,'#8a8496',5)}
  if(R.key==='brk'&&J.fuseTip){const d=t-R.at-STOP-14;if(d>=0)for(let q=0;q<2;q++){const ph=(d+q*7)%20;B.set(J.fuseTip[0]+q,J.fuseTip[1]-2-ph,BMSMOKE[ph<10?1:0],5)}}
  if(R.key==='rec'&&R.recAt!=null)bmDust(B,J.c[0],t-R.recAt,10);
  const hp=[J.front[0]+4,J.front[1]];
  for(const h of R.hurt){const d=t-h.at;if(d<0||d>=14)continue;for(let i=0;i<6;i++){const q=bmHash(i*3+(h.two?4:3)),x=hp[0]+3+d*(1+q)*.7,y=hp[1]-2-d*(1.1-q)+d*d*.1;if(y<BMFL)B.set(x,y,i%3?V.st[2]:BMEMB[1],5)}}}
 /* ---- 出現・ひまなとき・撃破（bomb.js の bm_enter・bm_bored・bm_down。T142） ----
    出現：天井から封印石のかけらが落ちてドスンと着き（つぶれて戻る）、少しして導火線の先にくらやみがのぼって火種がつく（110F）。落ちる高さは体のずれ（sdy）で出す。
    ひまなとき：火種から火の粉が一つ前の床へ落ち、目で追い、少し前へ出て、その場で小さく二度はねて踏み消す（120F）。縮まないので体当たりの構えと取り違えない。光らない。
    撃破：火種がしゅっと消え、目が暗くなり、その場の体の絵が割れ目で左右に分かれて外へ倒れ、すぐに上から崩れて小石の山が二つ残る。ほどけた縄が床に落ち、細い煙（96F。撃破の長さに合わせて伸び縮み）。
      撃破の芯のかけらは「封印石のかけらと火の粉」（ko2.js の KOMAT.bm。閃光は8F目） */
 const KOBM={frag:['#746a64','#4e4642','#8a3a1c','#3a3230'],smoke:['#3e3836','#54504c']},BM_FLASH=8,BM_FLASH_Y=12;
 const BE_F=16,BE_L=40,BM_ENTER_LEN=110;
 const BM_ENTER_KS=[{t:0,p:{lift:60,bmSq:1.1}},{t:BE_F,p:{lift:0,bmSq:1.1},e:'in'},{t:BE_F+3,p:{bmSq:.68},e:'out'},{t:BE_F+12,p:{bmSq:1.06},e:'io'},{t:BE_F+20,p:{bmSq:1},e:'io'},{t:BM_ENTER_LEN,p:{}}];
 function bmEnter(t){const o=bmKeyAt(BM_ENTER_KS,t);o.bmLit=t<BE_L?0:1;return o}
 function bmEnterFx(B,J,t){bmDust(B,J.c[0],t-BE_F,10);
  /* 火がつく：導火線の先に、下からくらやみがのぼって火種になる */if(J.fuseTip&&t>=BE_L-10&&t<BE_L+6){const d=t-(BE_L-10);for(let i=0;i<3;i++)B.set(J.fuseTip[0]+(i-1),J.fuseTip[1]+4-Math.min(4,d*.5)-i,d<10?BMSEEP[1]:BMEMB[2],3)}}
 const BB_S=30,BB_D=50,BB_J1=62,BB_J2=78,BM_BORED_LEN=120;
 const BM_BORED_KS=[{t:0,p:{}},{t:BB_D,p:{lean:-.12},e:'io'},{t:BB_J1-4,p:{lean:-.12,x:-3}},{t:BB_J1,p:{lean:-.1,x:-5,lift:3},e:'out'},{t:BB_J1+4,p:{lean:-.1,x:-6,bmSq:.9},e:'in'},{t:BB_J1+8,p:{lean:-.08,x:-6}},{t:BB_J2-4,p:{lean:-.08,x:-6}},{t:BB_J2,p:{lean:-.05,x:-6,lift:3},e:'out'},{t:BB_J2+4,p:{x:-6,bmSq:.9},e:'in'},{t:BB_J2+10,p:{x:-6}},{t:110,p:{},e:'io'},{t:BM_BORED_LEN,p:{}}];
 function bmBored(t){const o=bmKeyAt(BM_BORED_KS,t);o.bmSq=(o.bmSq??1)*bmIdle(t).bmSq;return o}
 /* 落ちた火の粉：火種から前の床へ落ち、二度目の踏みで消える。踏むたびに小さな煙 */
 function bmEmber(B,J,t){const k=J.k;if(t>=BB_S&&t<BB_J2+4){const tip=J.fuseTip||J.c,gx=J.c[0]-9*k,u=Math.min(1,(t-BB_S)/(BB_D-BB_S)),x=lerp(tip[0],gx,u),y=Math.min(BMFL-1,lerp(tip[1],BMFL-1,u*u)),on=t<BB_J2;B.set(x,y,on?((t>>1)%2?BMEMB[2]:BMEMB[1]):'#3a3230',3);if(t>=BB_J1+4&&on)B.set(x+1,y,BMEMB[0],3)}
  for(const t0 of[BB_J1+4,BB_J2+4]){const d=t-t0;if(d>=0&&d<8)for(let q=0;q<3;q++)B.set(J.c[0]-9*k-2+q*2,BMFL-2-d*.6-(q%2),BMSMOKE[1],5)}}
 const BD_C=10,BD_S=30,BM_DOWN_SRC=96;
 const BM_DOWN_KS=[{t:0,p:{}},{t:4,p:{x:2,lean:.2,bmSq:.9},e:'out'},{t:BD_C,p:{bmSq:.95}},{t:BM_DOWN_SRC,p:{bmSq:.95}}];
 /* 撃破の時刻は、資料集の96Fを【撃破の長さ（モブ）】に合わせて伸び縮みさせる */
 const bmDownT=(e,d)=>Math.round(Math.max(0,d)*BM_DOWN_SRC/downLen(e));
 function bmDown(T){const o=bmKeyAt(BM_DOWN_KS,T);o.bmLit=T<BD_C?1:0;o.bmDim=T<BD_C+6?0:1;o.bmSplit=T<BD_S?0:ease.io(Math.min(1,(T-BD_S)/16));o.bmCrumble=T<BD_S+20?0:Math.min(1,(T-BD_S-20)/26);return o}
 /* ほどけた封じの縄が床に落ちて残り、細い煙がのぼる */
 function bmDownFx(B,J,T){if(T<BD_S+10)return;const c=[J.c[0],BMFL],k=J.k;for(let i=0;i<10;i++)B.set(c[0]-9*k+i*1.3,BMFL-(i%5===2?1:0),i%3?BMROPE[2]:BMROPE[0],2);
  if(T-BD_S<36)for(let q=0;q<4;q++){const ph=(T-BD_S+q*6)%24;B.set(c[0]-3+q*2,BMFL-9-ph,BMSMOKE[ph<12?1:0],5)}}
 /* いまの姿勢。R は骨組みの覚え（st）。sdx＝画面で跳ぶ分（x を画面で動かす） */
 function bmPose(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;R.zapT=null;R.pbQ=null;R.enterT=R.boredT=R.downT=null;R.sdy=0;R.rx=R.rx||[];R.hurt=R.hurt||[];R.seen=R.seen||new Set();
  if(G.ko){let o;if(e.bmPryB){/* 爆発をはね返した：撃破の始まりまでは当たりからの時間、そのあとは撃破の時間で進める */if(R.pbAt==null)R.pbAt=t;R.pbQ=G.ko.down0!=null?BM_PB_Q0+koDownD():Math.min(t-R.pbAt,BM_PB_Q0);o=bmPryB(R.pbQ)}
   else if(e.bmZap){/* 撃破のヒットストップの間は、雷が落ちた瞬間で止める */if(R.zapF0==null)R.zapF0=bmFuseOf(e);R.zapT=G.ko.down0!=null?koDownD():0;o=bmZap(R.zapT,R.zapF0)}else if(bmBoomed(e))o=Object.assign({},R.prev||BMBASE,{bmGone:1});else if(G.ko.down0!=null){R.downT=bmDownT(e,koDownD());o=bmDown(R.downT)}else o=R.prev||Object.assign({},BMBASE,bmIdle(t));R.key='ko';R.prev=o;return bmOut(R,o)}
  if(G.state==='enter'&&G.enter&&G.enter.rig){/* 出現：資料集のキーのまま（落ちる高さは sdy） */R.enterT=G.enter.t;const o=bmEnter(R.enterT);R.sdy=Math.round((o.lift||0)*BMS.k);o.lift=0;R.key='enter';R.prev=o;R.from=null;return bmOut(R,o)}
  const s=bmStrike(e);let o,key;
  if(e.broken){key='brk'}
  else if(R.recAt!=null&&t-R.recAt<20){key='rec';o=Object.assign({},BMBASE,bmIdle(t))}
  else if(s){key='atk';if(R.bmS!==s){R.bmS=s;R.bmKs=bmKeys(s);R.bmBack=bmBack(s)}R.bmBase=t-G.et;o=bmKeyAt(R.bmKs,G.et);if(s.boom)bmBoomPP(o,bmBoomT(s).of(G.et))}
  else if(R.bmKs&&R.bmBase!=null&&t-R.bmBase<R.bmBack&&!(R.bmS&&R.bmS.boom)){/* 番が終わっても、はね返りの続きを同じキーで */key='atk';o=bmKeyAt(R.bmKs,t-R.bmBase)}
  else if(G.bored&&G.state==='cmd'&&e===G.en){key='bored';R.boredT=t-G.bored.at;o=bmBored(R.boredT)}
  else{key='idle';o=Object.assign({},BMBASE,bmIdle(t))}
  if(key!=='atk'){R.bmS=null;R.bmKs=null}
  if(key!==R.key){const old=R.key;R.key=key;R.from=R.prev;R.at=t;R.dur=6;R.ez='io';
   if(old==='brk'&&key!=='brk'){/* 立て直し：ぴょんとはね起きて、火がつき直す（少し行き過ぎて収まる） */R.dur=4;R.ez='back';R.recAt=t;R.key=key='rec';o=Object.assign({},BMBASE,bmIdle(t))}}
  if(key==='brk')o=Object.assign({},R.from||BMBASE);else if(key!=='atk'&&R.from&&t-R.at<R.dur)o=mixP(R.from,o,ease[R.ez](cl01((t-R.at)/R.dur)));
  o=Object.assign({},o);
  /* パリィされた体当たりを拾う（爆発をはね返したときは撃破になるので、ここでは拾わない） */
  if(G.state==='enemy'&&G.en===e&&G.strikes)for(const q of G.strikes){if(q.done&&q.res==='parry'&&!q.boom&&!q.cx&&!q.fake&&!R.seen.has(q)){R.seen.add(q);R.rx.push({at:t-Math.max(0,G.et-q.impact),kind:'b',T:Object.assign({},BMBASE,BM_PRY)})}}
  R.rx=R.rx.filter(r=>t-r.at<STOP+60);
  for(const r of R.rx){const w=pryW(r,t-r.at);if(w>0)o=bmLin(o,r.T,w);const d=t-r.at;if(d<STOP)o.x=(o.x||0)+((t&1)?1:-1)*2*(1-d/STOP);
   /* ぐらぐら揺れて止まる */else if(d>=STOP+10&&d<STOP+40&&key!=='brk'){const v=(d-STOP-10)/30;o.lean=(o.lean||0)+Math.sin((d-STOP-10)*.55)*.14*(1-v)}}
  /* ブレイク：パリィされの戻りの途中（止まりの4F後）から、14Fでひっくり返る（bm_brk の brk.at） */
  if(key==='brk'){const u=ease.io(cl01((t-R.at-STOP-4)/14));if(u>0)o=mixP(o,bmBrk(t),u)}
  if(key==='rec'&&t-R.recAt<2){o.bmLit=0;o.bmDim=1}
  /* やられ：小さく後ろへ弾み、つぶれて戻る。ブレイク中は押されるだけ */
  if(e.hurt>0&&!R.lastHurt){const two=R.hurt.length&&t-R.hurt[R.hurt.length-1].at<30;R.hurt.push({at:t,two})}R.lastHurt=e.hurt;
  R.hurt=R.hurt.filter(h=>t-h.at<60);
  if(R.hurt.length){let A=0,Bk=0;for(const h of R.hurt){if(h.two)Bk=Math.max(Bk,kb(t-h.at,key==='brk'?8:9));else A=Math.max(A,kb(t-h.at,6))}const m=Math.max(A,Bk);
   if(key==='brk')o.x=(o.x||0)+1.5*A+2.5*Bk;else{o.x=(o.x||0)+2*A+3*Bk;o.lift=(o.lift||0)+1.5*m;o.bmSq=(o.bmSq||1)-.1*m}}
  R.prev=o;return bmOut(R,o)}
 /* 横の位置（x）は画面で動かす（覚えの sdx） */
 function bmOut(R,o){const P0=Object.assign({},o);R.sdx=Math.round((P0.x||0)*BMS.k);P0.x=0;R.posture=P0;return P0}
 /* 足もとの土ぼこり（bm_slam の fx）：ぶつかった所と、はね返って着いた所 */
 const bmDust=(B,x,d,w)=>{if(d<0||d>=10)return;for(let q=0;q<w;q++)B.set(x-w+q*2+(q<w/2?-d*.6:d*.6),BMFL-((d+q)%3),q%2?BMDUST[0]:BMDUST[1],5)};
 function bmFx(B,J,R){const s=R.bmS;if(!J||!R.bmKs||R.bmBase==null)return;const T=G.anim-R.bmBase,k=J.k;
  if(!s||!s.boom){const h=s?s.impact:null;if(h==null)return;const d=T-h;if(d>=0&&d<8)for(let q=0;q<6;q++)B.set(J.c[0]-6*k-q*2,BMFL-((d+q)%3),BMDUST[0],5);const d2=T-(h+14);if(d2>=0&&d2<6)for(let q=0;q<4;q++)B.set(J.c[0]+q*3-4,BMFL-(d2%2),BMDUST[0],5);return}
  const tc=bmBoomT(s).of(T);
  /* 結び目が石に焼けこむ：火種が縄をつたって石へ */if(tc<16&&J.fuseTip)for(let q=0;q<2;q++)B.set(J.fuseTip[0]+q,J.fuseTip[1]-1-q,BMEMB[2],3);
  /* 縄がはじける瞬間：縄のくず */const ds=tc-24;if(ds>=0&&ds<8)for(let q=0;q<5;q++)B.set(J.c[0]-8*k+q*4,J.c[1]-4-ds*(q%2?1:.6),BMROPE[2],4)}
 /* 誘爆の fx：火が結び目を走る（BMFIRE は資料集の BMFLC[2]） */
 const BMFIRE='#ffb040';
 function bmZapFx(B,J,tz){if(tz==null||!J)return;
  /* 雷そのものは主人公のかみなり（まほうの絵）が落とすので、ここでは描かない（資料集のカードには主人公のまほうがないので雷を描いている） */
  if(tz>=0&&tz<BZ_F&&J.fuseTip)for(let i=0;i<3;i++)B.set(J.fuseTip[0]+i-1,J.fuseTip[1]-i,BMFIRE,3)}
 /* ---- 登録（T132の形）。T142 で ?new なしでも新しい絵にした（neu を外した）。技は T140、パリィされ・ブレイク・やられは T141（own）、出現・ひまなとき・撃破は T142 ---- */
 defKind({is:isBM,trPt:J=>[2*J.c[0]-J.front[0],J.c[1]]/* 体のうしろの端：帯は体のうしろにのびる */,trMv:'charge',trWorld:true/* 体当たりの通り道に軌跡（T248） */,nat:true,dy:true,noTint:true,act:true,own:true,dx:true,
  size:[BMW,BMHH],posture:e=>bmPose(e),draw:(B,e,R,posture,t)=>{const J=bombFig(B,(BMW>>1)+BM_OX,BMHH,BMS,Object.assign({tint:e.tint||'n',bmFuse:bmFuseOf(e)},posture),t);if(!G.ko){bmFx(B,J,R);bmHitFx(B,J,R,t)}bmZapFx(B,J,R.zapT);if(R.pbQ!=null)bmPryBFx(B,J,R.pbQ);if(R.enterT!=null)bmEnterFx(B,J,R.enterT);if(R.boredT!=null)bmEmber(B,J,R.boredT);if(R.downT!=null)bmDownFx(B,J,R.downT);return J},
  /* 合図の場所：体当たりは正面、爆発は体の真ん中（資料集の cues） */
  tip:(e,R,x,y)=>{const bs=G.state==='enemy'&&G.strikes.find(s=>s.boom&&!s.done);return scr(bs?R.J.c:R.J.front,x,y,BMW,BMHH)},star:(J,x,y)=>scr(add(J.c,[0,-11*J.k]),x,y,BMW,BMHH),
  /* 寄せは使わない（跳ぶ距離は体の x で歩く） */
  slide:()=>0,
  /* 撃破：爆発をはね返した（T141）・誘爆・自爆（T140）・ふつう（二つに割れる。T142）。爆ぜる閃光とかけらは撃破の芯（封印石のかけらと火の粉） */
  down:e=>e.bmPryB?{len:downLen(e),flash:BM_PB_X-BM_PB_Q0,y:14,mat:BMMAT_B}:e.bmZap?{len:downLen(e),flash:BZ_X,y:14,mat:BMMAT}:bmBoomed(e)?{len:downLen(e),flash:0,y:14,mat:BMMAT}:{len:downLen(e),flash:BM_FLASH,y:BM_FLASH_Y,mat:KOBM},
  bored:()=>({len:BM_BORED_LEN,taps:[BB_J1+4,BB_J2+4]}),
  enter:()=>BM_ENTER_LEN,
  shw:()=>20});
});
