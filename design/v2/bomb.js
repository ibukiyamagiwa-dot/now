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
Object.assign(PDEF,{bmFuse:3,bmSq:1,bmSwell:0,bmOpen:0,bmSnap:0,bmGone:0});
/* 割れた石の形：角ばった十角形（半径の比をそろえない） */
const BMR=[1,.9,1.05,.95,1.08,.92,1.02,.86,1.04,.98];
function bombFig(B,ox,oy,S,P0,T){const P=Object.assign({},PDEF,S.pose||{},P0||{}),k=S.k,V=BMV[P.tint]||BMV.n,ST=V.st,t=T||0;
 const sq=P.bmSq,sw=P.bmSwell,R=7*k,rx=R*(1+(1-sq)*.55+sw),ry=R*sq*(1+sw),L=P.lean||0;
 const c=[ox+(P.x||0)*k,oy-2*k-ry-(P.lift||0)*k],at=(a,f)=>{const r=BMR[((Math.round(a/(Math.PI/5))%10)+10)%10]*(f||1);return[c[0]+Math.cos(a+L)*rx*r,c[1]+Math.sin(a+L)*ry*r]};
 const J={k,c,hip:c,sc:[c[0],c[1]-ry*.6],head:[c[0],c[1]-ry*.5],neck:c,front:[c[0]-rx*.85,c[1]],tip:[c[0]-rx,c[1]],hdF:[c[0]-rx,c[1]],footF:[c[0]-3*k,oy],footB:[c[0]+3*k,oy],lean:L,P};
 if(P.bmGone)return J;
 /* 足：短い石の出っぱり二つ（跳ねるための） */for(const fx of[-3.2,3.2]){const f=[c[0]+fx*k,c[1]+ry*.8],fb=Math.min(oy,c[1]+ry+2.2*k);B.poly([[f[0]-2*k,f[1]],[f[0]+2*k,f[1]],[f[0]+1.6*k,fb],[f[0]-1.8*k,fb]],ST[0],ST[1],ST[0])}
 /* 体：割れた封印石 */const pts=[];for(let i=0;i<10;i++)pts.push(at(i*Math.PI/5+.2));B.poly(pts,ST[1],ST[2],ST[0]);
 /* 左上の切り口：封印石の割れた面。半分だけ残った印の彫り（よく見た人だけ気づく） */
 const cut=[at(3.35,.98),at(4.1,.97),[c[0]-rx*.15,c[1]-ry*.45]];B.poly(cut,ST[2],ST[3],ST[1]);{const m=[lerp(cut[0][0],cut[2][0],.45),lerp(cut[0][1],cut[2][1],.45)];for(let dy=-1;dy<=1;dy++)B.set(m[0],m[1]+dy,ST[0],2);B.set(m[0]+1,m[1]-1,ST[0],2)}
 /* 割れ目と熾火の目：横に走る一本の割れ目の中に、くすんだ橙の目 */
 const ey=c[1]-ry*.32;for(let x=-rx*.75;x<=rx*.05;x+=.5)B.set(c[0]+x,ey+Math.round(Math.sin(x*.7)*.6),'#140a0a',2);
 const E=V.eyes>=3?[-.62,-.38,-.14]:[-.55,-.25];E.forEach((f,i)=>{const ex=c[0]+rx*f,fl=((t>>3)+i)%5===0;B.set(ex,ey,fl?BMEMB[2]:BMEMB[1],2);B.set(ex+1,ey,BMEMB[1],2);B.set(ex,ey-1,BMEMB[0],2)});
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
  const tp=path[path.length-1]||base;J.fuseTip=tp;const fl=(t>>2)%3;B.set(tp[0],tp[1],fl?BMEMB[1]:BMEMB[2],2);B.set(tp[0]+1,tp[1]-1,BMEMB[0],2);
  for(let q=0;q<3;q++){const ph=(t*.35+q*6)%18;B.set(tp[0]+Math.sin((t+q*9)*.15)*1.5,tp[1]-3-ph,ph<9?BMSMOKE[1]:BMSMOKE[0],3)}}
 return J}
SPEC.bomb={name:'ばくだん岩',k:1.6,hk:1,lk:1,tk:1,pal:PAL.guard,w:{len:0},pose:{},draw:(B,ox,oy,S,P,T)=>bombFig(B,ox,oy,S,P,T)};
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
MOVES_OF.bomb=['bm_idle','bm_slam','bm_boom'];
FORMS.push({key:'bomb',ttl:'ばくだん岩',en:'THE SEAL SHARD · モブ',stage:[],sox:60,vt:'BMV',old:'bomb',vnote:'覚悟の段は、封印石のかけらにくらやみがしみこんでいく段階。赤い段から右にひび、黒い段で石が黒ずみ、ひびの奥からくらやみがにじむ。紫の段では熾火の目が三つ。結び目（爆発までの数）の見え方はどの段でも変えない。',
 variants:[['n','灰色の石'],['r','赤い石。ひび'],['k','黒い石。ひびからくらやみ'],['v','紫の石。目が三つ']],
 lore:'崩れた門の封印石のかけら。くらやみがしみて、中からゆっくり燃えている。体を縛る封じの縄の端が導火線で、結び目は三つ。火が三つ目の結び目を焼いて石に届くと、封印が切れて爆ぜる。かみなり（2段のまほう）の熱で誘爆する。',
 parts:[['封じの縄と結び目三つ','縄の端が導火線。結び目の数＝爆発までのターン数。いつも見える'],['割れ目の熾火の目','くすんだ橙。光らない'],['左上の切り口','割れて半分になった印の彫り（封印石だった手がかり）']],
 pal:[['#746a64','石','光らない'],['#7e6a46','封じの縄','結び目は暗い'],['#8a3a1c','熾火の目・火種','くすんだ橙。光らない'],['#5a1a14','開いた割れ目の中','赤黒い。光らない（明るい赤は合図だけ）']]});
