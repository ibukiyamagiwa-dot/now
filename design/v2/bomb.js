/* ===== ばくだん岩（モブ。門のために作られたもの） =====
   崩れた門の封印石のかけら。くらやみがしみて、中からゆっくり燃えている。体に巻いた縄は、封印石を縛っていた封じの縄で、
   その端が導火線になっている。結び目は三つ（ぬしの封印と同じ「3」）。ターンごとに火が結び目を一つ焼き、三つ目が石に届くと封印が切れて爆発する。
   見た目の決まり：
   - 割れた石の塊。正面の割れ目の奥に、熾火（おきび）の目が二つ。くすんだ橙で、光らない（体の色は光らせない）。
   - 封じの縄を斜めに一巻き。上の端が導火線になって立ち、結び目の数＝爆発までのターン数（いちばん大事な数。いつも見えるようにする）。
   - 導火線の先は、くすぶる火種（暗い橙と煙）。合図ではないので光らせない。
   - いちばん大事な原則（構えで来るものが分かる）：
     体当たり（白・一撃）＝後ろへ低く縮んで止まる（つぶれた形）。正面が白く光り、28Fで跳んでぶつかる。
     爆発（赤・重い）＝最後の結び目が石に焼けこむ→その場でゆっくりふくらみ、割れ目が開いて中が赤黒く見え、封じの縄がはじけ切れる（ふくらんだ形）。体の真ん中が赤く光り、28Fで爆ぜる。 */
const BMV={
 n:{lbl:'覚悟1 ふつう',name:'ばくだん岩',st:['#2a2422','#4e4642','#746a64','#958a82'],crack:0,eyes:2},
 r:{lbl:'覚悟2 赤い',name:'赤いばくだん岩',st:['#2e1a16','#5a3a30','#7e5444','#9c705c'],crack:1,eyes:2},
 k:{lbl:'覚悟3 黒い',name:'黒いばくだん岩',st:['#141214','#2e2a2c','#48424a','#625a64'],crack:2,eyes:2},
 v:{lbl:'覚悟4 紫の',name:'紫のばくだん岩',st:['#1a1220','#382a44','#52405e','#6c5878'],crack:2,eyes:3}};
const BMROPE=['#2e2418','#5a4a30','#7e6a46'],BMEMB=['#4a1a0e','#8a3a1c','#a8542a'],BMIN=['#2a0a0a','#5a1a14','#7a2a1c'],BMSEEP=['#0c0614','#22142e'],BMSMOKE=['#3a3438','#4e484c'];
Object.assign(PDEF,{bmSplit:0,bmCrumble:0,bmFuse:3,bmSq:1,bmSwell:0,bmOpen:0,bmSnap:0,bmGone:0,bmLit:1,bmDim:0,bmRoll:0});
/* 割れた石の形：角ばった十角形（半径の比をそろえない） */
const BMR=[1,.9,1.05,.95,1.08,.92,1.02,.86,1.04,.98];
function bombFig(B,ox,oy,S,P0,T){if(P0&&P0.bmSplit>0)return bombSplit(B,ox,oy,S,P0,T);const P=Object.assign({},PDEF,S.pose||{},P0||{}),k=S.k,V=BMV[P.tint]||BMV.n,ST=V.st,t=T||0;
 const sq=P.bmSq,sw=P.bmSwell,R=7*k,rx=R*(1+(1-sq)*.55+sw),ry=R*sq*(1+sw),L=(P.lean||0)+(P.bmRoll||0);
 const c=[ox+(P.x||0)*k,oy-2*k-ry-(P.lift||0)*k],at=(a,f)=>{const r=BMR[((Math.round(a/(Math.PI/5))%10)+10)%10]*(f||1);return[c[0]+Math.cos(a+L)*rx*r,c[1]+Math.sin(a+L)*ry*r]};
 const J={k,c,hip:c,sc:[c[0],c[1]-ry*.6],head:[c[0],c[1]-ry*.5],neck:c,front:[c[0]-rx*.85,c[1]],tip:[c[0]-rx,c[1]],hdF:[c[0]-rx,c[1]],footF:[c[0]-3*k,oy],footB:[c[0]+3*k,oy],lean:L,P};
 if(P.bmGone)return J;
 /* 足：短い石の出っぱり二つ（跳ねるための）。体といっしょに回る（ひっくり返ると横を向く） */{const Lf=L,fp=(x,y)=>add(c,rot([x,y],Lf));for(const fx of[-3.2,3.2]){const y0=ry*.8,y1=Math.abs(Lf)<.3?Math.min(oy-c[1],ry+2.2*k):ry+2.2*k;B.poly([fp(fx*k-2*k,y0),fp(fx*k+2*k,y0),fp(fx*k+1.6*k,y1),fp(fx*k-1.8*k,y1)],ST[0],ST[1],ST[0])}}
 /* 体：割れた封印石 */const pts=[];for(let i=0;i<10;i++)pts.push(at(i*Math.PI/5+.2));B.poly(pts,ST[1],ST[2],ST[0]);
 /* 左上の切り口：封印石の割れた面。半分だけ残った印の彫り（よく見た人だけ気づく） */
 const cut=[at(3.35,.98),at(4.1,.97),[c[0]-rx*.15,c[1]-ry*.45]];B.poly(cut,ST[2],ST[3],ST[1]);{const m=[lerp(cut[0][0],cut[2][0],.45),lerp(cut[0][1],cut[2][1],.45)];for(let dy=-1;dy<=1;dy++)B.set(m[0],m[1]+dy,ST[0],2);B.set(m[0]+1,m[1]-1,ST[0],2)}
 /* 割れ目と熾火の目：横に走る一本の割れ目の中に、くすんだ橙の目 */
 const rp=(x,y)=>add(c,rot([x,y],L)),eyy=-ry*.32;for(let x=-rx*.75;x<=rx*.05;x+=.5)B.set(...rp(x,eyy+Math.round(Math.sin(x*.7)*.6)),'#140a0a',2);
 const E=V.eyes>=3?[-.62,-.38,-.14]:[-.55,-.25];E.forEach((f,i)=>{const[ex,ey]=rp(rx*f,eyy),fl=((t>>3)+i)%5===0;const ec=P.bmDim>.5?BMEMB[0]:fl?BMEMB[2]:BMEMB[1];B.set(ex,ey,ec,2);B.set(ex+1,ey,P.bmDim>.5?ST[0]:BMEMB[1],2);B.set(ex,ey-1,BMEMB[0],2)});
 /* 覚悟の段のひび、黒い段からくらやみがにじむ */
 if(V.crack){const cr=[[.2,-.7],[.35,-.35],[.25,-.1],[.45,.25]];for(let i=0;i<cr.length-1;i++)B.line(c[0]+cr[i][0]*rx,c[1]+cr[i][1]*ry,c[0]+cr[i+1][0]*rx,c[1]+cr[i+1][1]*ry,V.crack>=2?BMSEEP[0]:ST[0],2);if(V.crack>=2)for(const[x,y]of[[.33,-.4],[.38,.1]])B.set(c[0]+x*rx,c[1]+y*ry,BMSEEP[1],2)}
 /* 爆発の前：割れ目が開き、中の赤黒い火が見える（光らない。明るさは合図に残す） */
 if(P.bmOpen>0){const o=P.bmOpen,rays=[[-.9,-.5],[.5,-.85],[.85,.15],[-.6,.6],[.2,.8]];rays.forEach(([x,y],i)=>{const n=Math.round(6*o*(.6+(i%3)*.2));let px=c[0],py=c[1];for(let j=0;j<n;j++){px+=x*rx/7;py+=y*ry/7;B.set(px,py,j<2?BMIN[2]:j<4?BMIN[1]:BMIN[0],2);if(o>.5)B.set(px+1,py,BMIN[0],2)}})}
 /* 封じの縄：体を斜めに一巻き。はじけ切れると、両端が垂れる */
 const ra=at(2.45,1.02),rb=at(5.35,1.02);
 if(!P.bmSnap){for(let i=0;i<=24;i++){const u=i/24,x=lerp(ra[0],rb[0],u),y=lerp(ra[1],rb[1],u)+Math.sin(u*Math.PI)*ry*.22;B.set(x,y,i%3===0?BMROPE[0]:BMROPE[2],2);B.set(x,y+1,i%3===1?BMROPE[0]:BMROPE[1],2)}}
 else{const sn=P.bmSnap;for(const[a,dirn]of[[ra,1],[rb,-1]])for(let i=0;i<7;i++){const x=a[0]+dirn*i*.8,y=a[1]+i*(.4+sn*.9);B.set(x,y,i%3===0?BMROPE[0]:BMROPE[2],2)}}
 /* 導火線：縄の上の端が立つ。結び目が三つ（爆発までのターン数）。先にくすぶる火種 */
 const base=rb,fu=Math.max(0,P.bmFuse),seg=4.2*k,len=fu*seg;
 if(fu>0||P.bmSnap===0){let x=base[0],y=base[1];const path=[];for(let s=0;s<=len;s+=.5){const u=s/k;path.push([base[0]+u*.55*k+Math.sin(u*.6)*.8,base[1]-u*.85*k])}
  path.forEach(([x,y],i)=>{B.set(x,y,i%3===0?BMROPE[0]:BMROPE[2],2);B.set(x+1,y,BMROPE[1],2)});
  for(let n=1;n<=Math.floor(fu+1e-6);n++){const p=path[Math.min(path.length-1,Math.round((n-1)*seg/.5))]||base;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=2;dx++)B.set(p[0]+dx,p[1]+dy,(dx===-1&&dy===-1)?BMROPE[1]:BMROPE[0],2)}
  const tp=path[path.length-1]||base;J.fuseTip=tp;const fl=(t>>2)%3;if(P.bmLit>0){B.set(tp[0],tp[1],fl?BMEMB[1]:BMEMB[2],2);B.set(tp[0]+1,tp[1]-1,BMEMB[0],2)}else B.set(tp[0],tp[1],'#2a2420',2);
  if(P.bmLit>0)for(let q=0;q<3;q++){const ph=(t*.35+q*6)%18;B.set(tp[0]+Math.sin((t+q*9)*.15)*1.5,tp[1]-3-ph,ph<9?BMSMOKE[1]:BMSMOKE[0],3)}}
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
/* ひっくり返る（ブレイク）：体ごと横に回す */
SPEC.bomb={name:'ばくだん岩',k:1.6,hk:1,lk:1,tk:1,pal:PAL.guard,w:{len:0},pose:{},draw:(B,ox,oy,S,P,T)=>bombFig(B,ox,oy,S,P,T)};
SPEC['bomb@w']=flashSpec('bomb');
/* 構え */
const BM_IDLE={bmSq:1},BM_SQ={bmSq:.7,lean:.18,x:5},BM_HOP={bmSq:1.12,lean:-.3,x:-26,lift:7},BM_SLAM={bmSq:.8,lean:-.15,x:-34};
const bmIdlePP=(P,t)=>{P.bmSq=(P.bmSq||1)-Math.abs(Math.sin(t*Math.PI/48))*.04};
function bmCards(){const f='bomb',ox=4,bg='def';
 mv({f,ox,id:'bm_idle',n:'立ち絵',bg,len:96,keys:[K(0,BM_IDLE),K(96,BM_IDLE)],pp:bmIdlePP,
  cap:'割れた石の塊に、封じの縄が斜めに一巻き。縄の上の端が導火線になって立ち、結び目が三つ。先の火種がくすぶって煙を上げる。正面の割れ目の奥に、熾火の目が二つ（くすんだ橙。光らない）。短い石の足で、ときどき小さく弾む。',
  why:'崩れた門の封印石のかけら。縄は、封印石を縛っていた封じの縄。結び目三つは、ぬしの封印と同じ「3」で、いつも見えている爆発までの数。左上の切り口には、割れて半分になった印の彫りが残っている。'});
 mv({f,ox,id:'bm_slam',n:'体当たり（白・一撃）',bg,len:96,
  keys:[K(0,BM_IDLE),K(10,BM_SQ,'out'),K(44,BM_SQ),K(46,Object.assign({},BM_HOP,{x:-14})),K(48,BM_SLAM,'in'),K(56,Object.assign({},BM_SLAM,{bmSq:.92})),K(66,Object.assign({},BM_IDLE,{x:-30,lift:3}),'out'),K(74,Object.assign({},BM_IDLE,{x:-24}),'in'),K(96,BM_IDLE,'io')],
  pp:(P,t)=>{P.bmFuse=2},
  cues:[{t:20,col:'w',at:J=>J.front}],hits:[48],trails:[[44,49,'w',1]],
  fx:(B,J,t)=>{const d=t-48;if(d>=0&&d<8)for(let q=0;q<6;q++)B.set(J.c[0]-6*J.k-q*2,FL-((d+q)%3),'#6a6278',5);const d2=t-74;if(d2>=0&&d2<6)for(let q=0;q<4;q++)B.set(J.c[0]+q*3-4,FL-(d2%2),'#6a6278',5)},
  cap:'後ろへ低く縮んで止まる（つぶれた形がこの技の構え）。正面が白く光り、いつもの間で、跳んでぶつかる。一撃。ぶつかったあと、はね返って元の場所にもどる。待ちの長さは2通りあるが、構えてから光るまでの形は同じで、光ってから当たるまでは28F。',
  why:'つぶれる（体当たり）と、ふくらむ（爆発）で、形をまるで逆にする。結び目の数は、構えているあいだも見えている。'});
 const BS=16,BO=40,BH=BO+28;
 mv({f,ox,id:'bm_boom',n:'爆発（赤・重い）',bg,len:BH+46,
  keys:[K(0,BM_IDLE),K(BS,BM_IDLE),K(BO,{bmSq:1,bmSwell:.22},'out'),K(BH-2,{bmSq:1,bmSwell:.26}),K(BH,{bmSq:1,bmSwell:.3})],
  pp:(P,t)=>{P.bmFuse=t<BS?1-t/BS:0;P.bmOpen=t<BS?0:Math.min(1,(t-BS)/(BO-BS));P.bmSnap=t<BS+8?0:Math.min(1,(t-BS-8)/6);P.bmGone=t>=BH?1:0;
   if(t>=BS&&t<BH){const q=(t-BS)/(BH-BS);P.x=(P.x||0)+(((t>>1)%2)?.12:-.12)*q}},
  cues:[{t:BO,col:'r',at:J=>J.c}],hits:[BH],hitCol:'r',
  fx:(B,J,t)=>{/* 結び目が石に焼けこむ：火種が縄をつたって石へ */if(t<BS&&J.fuseTip){for(let q=0;q<2;q++)B.set(J.fuseTip[0]+q,J.fuseTip[1]-1-q,BMEMB[2],3)}
   /* 縄がはじける瞬間：縄のくず */const ds=t-(BS+8);if(ds>=0&&ds<8)for(let q=0;q<5;q++)B.set(J.c[0]-8*J.k+q*4,J.c[1]-4-ds*(q%2?1:.6),BMROPE[2],4);
   /* 爆ぜる：閃光と、封印石のかけらと、火と煙 */const d=t-BH;if(d>=0){koBurst(B,[J.c[0],J.c[1]],d,26,1.4,1,BMMAT);
    if(d<14){const r=4+d*3.2;for(let a=0;a<Math.PI*2;a+=.2){const w=Math.sin(a*3+d)*.15+1;B.set(J.c[0]+Math.cos(a)*r*w,J.c[1]+Math.sin(a)*r*.75*w,d<5?FLC[2]:d<9?FLC[4]:FLC[5],4)}}
    if(d<20)for(let q=0;q<10;q++){const a=q*.63+1.2,r=d*(1.6+(q%3)*.5);B.set(J.c[0]+Math.cos(a)*r,Math.min(FL-1,J.c[1]-Math.abs(Math.sin(a))*r+d*d*.04),q%2?FLC[3]:FLC[4],4)}}},
  cap:'最後の結び目に火がとどき、石に焼けこむ。その場でゆっくりふくらみ、割れ目が開いて中の赤黒い火が見え、封じの縄がはじけ切れる（ふくらんだ形がこの技の構え）。小さく震えるだけで、ほとんど動かない。体の真ん中が赤く光り、いつもの間で爆ぜる。重い一撃。',
  why:'縄が切れる＝封印が切れる。結び目が尽きた時点で、来るのは爆発だと分かる。つぶれる体当たりと、ふくらむ爆発は、構えの形が逆。爆ぜたあと、ばくだん岩は残らない（自爆）。'});}

const BMMAT={n:'封印石のかけらと火の粉',frag:['#746a64','#4e4642','#c86a2a','#3a3230'],smoke:['#3e3836','#54504c']};
bmCards();

/* ===== T067：出現・ひまなとき・パリィされ・爆発をはね返す・誘爆・ブレイク・やられ・撃破 ===== */
const BM_TIP={bmRoll:-1.35,bmSq:.92,bmDim:1,bmLit:0,lift:-1.5};/* ひっくり返る：横に倒れ、火種が消え、目が暗くなる */
const bmDust=(B,x,d,w)=>{if(d<0||d>=10)return;for(let q=0;q<w;q++)B.set(x-w+q*2+(q<w/2?-d*.6:d*.6),FL-((d+q)%3),q%2?'#6a6278':'#4a4458',5)};
function bmCards2(){const f='bomb',ox=4,bg='def';
 /* 出現：天井から封印石のかけらが落ちてくる。ドスンと着いて足が出て、導火線の先にくらやみの火がつく */
 const EF=16,EL=40;
 mv({f,ox,id:'bm_enter',n:'出現：上から落ちてきて、火がつく',bg,len:110,
  keys:[K(0,{lift:60,bmSq:1.1}),K(EF,{lift:0,bmSq:1.1},'in'),K(EF+3,{bmSq:.68},'out'),K(EF+12,{bmSq:1.06},'io'),K(EF+20,{bmSq:1},'io'),K(110,{})],
  pp:(P,t)=>{P.bmLit=t<EL?0:1},
  fx:(B,J,t)=>{bmDust(B,J.c[0],t-EF,10);/* 火がつく：導火線の先に、下からくらやみがのぼって火種になる */if(J.fuseTip&&t>=EL-10&&t<EL+6){const d=t-(EL-10);for(let i=0;i<3;i++)B.set(J.fuseTip[0]+(i-1),J.fuseTip[1]+4-Math.min(4,d*.5)-i,d<10?BMSEEP[1]:BMEMB[2],3)}},
  cap:'天井から封印石のかけらが落ちてきて、ドスンと着く（つぶれて、ふくらんで戻る）。短い石の足で立ち、少しして、導火線の先にくらやみがのぼって火種がつく。結び目は三つ。',
  why:'崩れた門の封印石が、天井から落ちたかけら。火は、しみこんだくらやみが燃えているもの。火がついた時点から、三つ数え始める。'});
 /* ひまなとき：火種から火の粉が一つ落ちる。目で追い、小さく二度はねて踏み消す */
 const BS0=30,BD0=50,J1=62,J2=78;
 mv({f,ox,id:'bm_bored',n:'ひまなとき：落ちた火の粉を踏み消す',bg,len:120,
  keys:[K(0,{}),K(BD0,{lean:-.12},'io'),K(J1-4,{lean:-.12,x:-3}),K(J1,{lean:-.1,x:-5,lift:3},'out'),K(J1+4,{lean:-.1,x:-6,bmSq:.9},'in'),K(J1+8,{lean:-.08,x:-6}),K(J2-4,{lean:-.08,x:-6}),K(J2,{lean:-.05,x:-6,lift:3},'out'),K(J2+4,{x:-6,bmSq:.9},'in'),K(J2+10,{x:-6}),K(110,{},'io'),K(120,{})],
  pp:bmIdlePP,
  fx:(B,J,t)=>{const k=J.k;if(t>=BS0&&t<J2+4){const tip=J.fuseTip||J.c,gx=J.c[0]-9*k,u=Math.min(1,(t-BS0)/(BD0-BS0)),x=lerp(tip[0],gx,u),y=Math.min(FL-1,lerp(tip[1],FL-1,u*u));const on=t<J2;B.set(x,y,on?((t>>1)%2?BMEMB[2]:BMEMB[1]):'#3a3230',3);if(t>=J1+4&&on)B.set(x+1,y,BMEMB[0],3)}
   for(const t0 of[J1+4,J2+4]){const d=t-t0;if(d>=0&&d<8)for(let q=0;q<3;q++)B.set(J.c[0]-9*k-2+q*2,FL-2-d*.6-(q%2),BMSMOKE[1],5)}},
  cap:'導火線の火種から、火の粉が一つ、前の床へ落ちる。ばくだん岩はそれを目で追い、少し前へ出て、その場で小さく二度はねて踏み消す。煙が上がる。光らない。',
  why:'封印の火は、自分の中のくらやみの火。床へこぼれた火を勝手に燃え広がらせない（自分のものだから）。はねるときは縮まないので、体当たりの構え（後ろへ低く縮む）とは取り違えない。'});
 /* パリィされ（体当たり）：はね返されて後ろへ転がり、ぐらぐら揺れて止まる */
 const kit=(kind,th,P)=>({x:(P.x||0)+14,lift:5,lean:.55,bmSq:1.05});
 parriedCard({id:'bm_pry',src:'bm_slam',n:'パリィされ：はね返されて、後ろへ転がる',kit,rx:[{kind:'b'}],minX:-30,
  fx:(B,J,t,Hc,stop)=>{const d=t-Hc[0]-stop;bmDust(B,J.c[0],d-10,8);if(d>=0&&d<12)for(let i=0;i<3;i++)B.set(J.c[0]-6+i*3,J.c[1]-J.k*7-d*.5,'#8a8496',5)},
  cap:'跳んでぶつかってきたのを弾くと、ばくだん岩ははね返され、後ろへ転がって、ぐらぐら揺れて止まる。導火線の火は消えない。',
  why:'体当たりを弾いても、爆発までの数は変わらない（結び目は減ったまま）。時間をかせげるのは、倒すことだけ。'});
 /* 爆発をはね返す：赤い爆発の瞬間に弾くと、炎が石の中へ押しもどされ、ばくだん岩が後ろへ向かって内側から爆ぜる */
 const SRC=MV.find(m=>m.id==='bm_boom'),BHx=SRC.hits[0],srcNoBurst=Object.assign({},SRC,{fx:(B,J,t,S2,M)=>{if(t<BHx)SRC.fx(B,J,t,S2,M)}});
 parriedCard({id:'bm_pryb',src:srcNoBurst,n:'爆発をはね返す：炎が石へ押しもどされ、後ろへ爆ぜる',kit:()=>({bmSwell:.36,lean:.12}),rx:[{kind:'s'}],len:BHx+70,
  pp:(P,t,Hc,stop)=>{const H=Hc[0];if(t>=H&&t<H+stop+4){P.bmGone=0;P.bmSwell=.3+(t-H)/(stop+4)*.12}else if(t>=H+stop+4)P.bmGone=1},
  fx:(B,J,t,Hc,stop)=>{const H=Hc[0],k=J.k;
   /* 弾いた瞬間：前に出かけた炎の輪が、石の中へ縮む */if(t>=H&&t<H+stop+4){const u=(t-H)/(stop+4),r=(1-u)*12*k;for(let a=0;a<Math.PI*2;a+=.25)B.set(J.c[0]+Math.cos(a)*r,J.c[1]+Math.sin(a)*r*.75,u<.5?FLC[3]:FLC[4],4)}
   /* 後ろへ爆ぜる：炎とかけらは右（奥）へだけ飛ぶ */const d=t-(H+stop+4);if(d>=0){flashCore(B,J.c,d,1.2);if(d<22)for(let q=0;q<16;q++){const a=-1.1+q*.15,r=d*(1.8+(q%4)*.45);const x=J.c[0]+Math.cos(a)*r+3,y=Math.min(FL-1,J.c[1]+Math.sin(a)*r*.7+d*d*.03);B.set(x,y,q%3===0?BMMAT.frag[0]:d<6?FLC[2]:d<12?FLC[4]:FLC[5],4)}
    if(d<40)for(let q=0;q<5;q++){const ph=d+q*4;B.set(J.c[0]+6+q*3+ph*.3,J.c[1]-ph*.45,ph<20?BMSMOKE[1]:BMSMOKE[0],5)}}},
  cap:'赤い光に合わせて弾くと、前へ出かけた炎の輪が、石の中へ押しもどされる。ふくらんだ体がさらに一回りふくらみ、後ろ（奥）へ向かって内側から爆ぜる。炎もかけらも、主人公の側へは来ない。',
  why:'爆発の力をそのまま本人に返す。いちばん怖い一撃を、いちばん気持ちよく終わらせる見せ場。爆ぜる向きが逆なので、自爆とはっきり見分けられる。'});
 /* 誘爆：かみなり（2段のまほう）が落ちると、火が結び目を一気に走り、その場で爆ぜる。主人公も少しあおられる */
 const ZB=14,ZF=22,ZX=36;
 mv({f,ox,id:'bm_zap',n:'誘爆：かみなりで、その場で爆ぜる',bg,len:ZX+56,
  keys:[K(0,{}),K(ZB,{}),K(ZB+2,{bmSq:.86}),K(ZF,{bmSq:1,bmSwell:.12},'out'),K(ZX,{bmSwell:.3},'in')],
  heroP:t=>t>=ZX+2&&t<ZX+14?{x:5,lean:.12}:{},
  pp:(P,t)=>{P.bmFuse=t<ZB?3:Math.max(0,3-(t-ZB)/(ZF-ZB)*3);P.bmOpen=t<ZF?0:Math.min(1,(t-ZF)/(ZX-ZF));P.bmSnap=t<ZF+4?0:1;P.bmGone=t>=ZX?1:0;if(t>=ZF&&t<ZX)P.x=(P.x||0)+((t&1)?.5:-.5)},
  fx:(B,J,t)=>{const k=J.k;/* かみなり：上から一本、導火線の先へ */const db=t-ZB;if(db>=-2&&db<4){const tp=J.fuseTip||J.c;let x=tp[0]+6,y=0;while(y<tp[1]){const ny=y+5;const nx=x+((y/5)%2?-3:3);B.line(x,y,nx,Math.min(ny,tp[1]),db<1?'#ffffff':'#b8c8ff',4);x=nx;y=ny}}
   /* 火が結び目を走る */if(t>=ZB&&t<ZF&&J.fuseTip)for(let i=0;i<3;i++)B.set(J.fuseTip[0]+i-1,J.fuseTip[1]-i,FLC[2],3);
   const d=t-ZX;if(d>=0){koBurst(B,[J.c[0],J.c[1]],d,26,1.4,1,BMMAT);if(d<14){const r=4+d*3.2;for(let a=0;a<Math.PI*2;a+=.2)B.set(J.c[0]+Math.cos(a)*r,J.c[1]+Math.sin(a)*r*.75,d<5?FLC[2]:d<9?FLC[4]:FLC[5],4)}}},
  cap:'かみなり（2段のまほう）が導火線の先に落ちると、火が三つの結び目を一気に走り（8F）、割れ目が開いて、その場で爆ぜる。爆発までの合図はない（こちらの技だから）。爆風で主人公も少しあおられる（ゲームでは少しダメージ）。',
  why:'雷の熱は、封じの縄を一瞬で焼き切る。ひかり（1段）は重さも熱もない光なので、火をつけない。2ゲージを払えば、待たずに終わらせられる。'});
 /* ブレイク：ひっくり返り、火種が消え、目が暗くなる */
 const BRK=t=>Object.assign({},BM_TIP,{bmSq:.92+Math.sin(t*.06)*.02});
 const kit2=(kind,th,P)=>({x:(P.x||0)+10,lift:3,lean:.5});
 parriedCard({id:'bm_brk',src:'bm_slam',n:'ブレイク：ひっくり返って、火が消える',len:200,kit:kit2,rx:[{kind:'b'}],minX:-30,brk:{at:4,P:BRK,star:J=>add(J.c,[0,-11*J.k])},
  fx:(B,J,t,Hc,stop)=>{const d=t-Hc[0]-stop-14;if(d>=0&&d<30&&J.fuseTip)for(let q=0;q<2;q++){const ph=(d+q*7)%20;B.set(J.fuseTip[0]+q,J.fuseTip[1]-2-ph,BMSMOKE[ph<10?1:0],5)}},
  cap:'四度目を弾くと、ばくだん岩は横へころんとひっくり返る。導火線の火種がしゅっと消えて細い煙になり、熾火の目が暗くなる。足は宙をかく。頭の上をうすい青の星が回る。',
  why:'火が消えているあいだは、爆発の数も止まって見える（いま斬れる）。ひっくり返った石は、自分では起きられない。'});
 recoverCard({id:'bm_rec',f,ox,bg,n:'ブレイク：斬られて、はね起き、火がつき直す',P:BRK,idle:()=>({}),snap:4,star:J=>add(J.c,[0,-11*J.k]),
  react:(P,a,b,t)=>{const A=kb(a,6),Bk=kb(b,8);P.x=(P.x||0)+1.5*A+2.5*Bk;const R0=HH2+16;if(t>=R0-2){P.bmLit=1;P.bmDim=0}},
  fx:(B,J,t,R0)=>{bmDust(B,J.c[0],t-R0,10)},
  cap:'ひっくり返ったまま斬られる。二太刀目のあと、ぴょんとはね起きて足で立ち、導火線の先にくらやみの火がつき直す。',
  why:'立て直しは一瞬。火がつき直したら、また数えている。'});
 /* やられ：小さく後ろへ弾み、割れ目から石のかけらと火の粉が散る */
 hurtMove(f,'bm_hurt',{react:(P,a,b)=>{const A=kb(a,6),Bk=kb(b,9),m=Math.max(A,Bk);P.x=(P.x||0)+2*A+3*Bk;P.lift=(P.lift||0)+1.5*m;P.bmSq=1-.1*m},
  fx:(B,J,t,a,b,hp)=>{const V=BMV[J.P&&J.P.tint]||BMV.n;for(const d of[a,b]){if(d<0||d>=14)continue;for(let i=0;i<6;i++){const h=hsh(i,d>=0?3:4),x=hp[0]+3+d*(1+h)*.7,y=hp[1]-2-d*(1.1-h)+d*d*.1;if(y<FL)B.set(x,y,i%3?V.st[2]:BMEMB[1],5)}}},
  cap:'斬られると、小さく後ろへ弾む（つぶれて戻る）。斬られた所から、石のかけらと、割れ目の火の粉が散る。',
  why:'軽い石なので、岩の巨人よりよく弾む。火の粉が散るのは、中で燃えているから（光らない暗い橙）。'});
 /* 撃破：火種が消え、割れ目にそって二つに割れ、封じの縄がほどけて落ちる。半分の印の彫りが上を向いて残る */
 const DC=10,DS=30;
 mv({f,ox,id:'bm_down',n:'撃破：火が消えて、二つに割れる',bg,len:96,noHero:true,
  keys:[K(0,{}),K(4,{x:2,lean:.2,bmSq:.9},'out'),K(DC,{bmSq:.95}),K(96,{bmSq:.95})],
  pp:(P,t)=>{P.bmLit=t<DC?1:0;P.bmDim=t<DC+6?0:1;P.bmSplit=t<DS?0:easeIO(Math.min(1,(t-DS)/16));P.bmCrumble=t<DS+20?0:Math.min(1,(t-DS-20)/26)},
  post:(B,J,t)=>{if(t<DS+10)return;const c=[J.c[0],FL],k=J.k;for(let i=0;i<10;i++)B.set(c[0]-9*k+i*1.3,FL-1-(i%5===2?1:0),i%3?BMROPE[2]:BMROPE[0],2);
   if(t-DS<36)for(let q=0;q<4;q++){const ph=(t-DS+q*6)%24;B.set(c[0]-3+q*2,FL-10-ph,BMSMOKE[ph<12?1:0],5)}},
  cap:'最後の一撃で、導火線の火種がしゅっと消える。熾火の目が暗くなり、割れ目にそって二つに割れて、左右へ倒れる。封じの縄がほどけて床に落ち、割れた面の半分の印の彫りが上を向いて残る。細い煙。',
  why:'爆ぜずに終わる＝封印の火が消えた。割れた面に残る半分の印が、これが門の封印石だったという手がかり（よく見た人だけ）。'});
}
bmCards2();
MOVES_OF.bomb=['bm_idle','bm_bored','bm_slam','bm_boom'];
Object.assign(MCAT_ENTER,{bomb:['bm_enter']});Object.assign(MCAT_DOWN,{bomb:['bm_down']});Object.assign(MCAT_HURT,{bomb:['bm_hurt']});
Object.assign(MCAT_PARRY,{bomb:['bm_pry','bm_pryb','bm_zap']});Object.assign(MCAT_BREAK,{bomb:['bm_brk','bm_rec']});
FORMS.push({key:'bomb',ttl:'ばくだん岩',en:'THE SEAL SHARD · モブ',stage:[],sox:60,vt:'BMV',old:'bomb',vnote:'覚悟の段は、封印石のかけらにくらやみがしみこんでいく段階。赤い段から右にひび、黒い段で石が黒ずみ、ひびの奥からくらやみがにじむ。紫の段では熾火の目が三つ。結び目（爆発までの数）の見え方はどの段でも変えない。',
 variants:[['n','灰色の石'],['r','赤い石。ひび'],['k','黒い石。ひびからくらやみ'],['v','紫の石。目が三つ']],
 lore:'崩れた門の封印石のかけら。くらやみがしみて、中からゆっくり燃えている。体を縛る封じの縄の端が導火線で、結び目は三つ。火が三つ目の結び目を焼いて石に届くと、封印が切れて爆ぜる。かみなり（2段のまほう）の熱で誘爆する。',
 parts:[['封じの縄と結び目三つ','縄の端が導火線。結び目の数＝爆発までのターン数。いつも見える'],['割れ目の熾火の目','くすんだ橙。光らない'],['左上の切り口','割れて半分になった印の彫り（封印石だった手がかり）']],
 pal:[['#746a64','石','光らない'],['#7e6a46','封じの縄','結び目は暗い'],['#8a3a1c','熾火の目・火種','くすんだ橙。光らない'],['#5a1a14','開いた割れ目の中','赤黒い。光らない（明るい赤は合図だけ）']]});
