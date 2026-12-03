/* ===== 岩の巨人（モブ。門のために作られたもの） =====
   門のぬしが作った石の番兵。体は、崩れた門のアーチの石を積んで作られている。頭はアーチのかなめ石（上が広く下が狭い）。
   見た目の決まり：
   - 巨体の骨格（騎士の部品を使わない、石の積み木の体）。脚は短い石の柱、腕は長く、拳は四角い石の塊。
   - 胸に印が三つ（ぬしの封印と同じ「3」）。消えていると暗い彫り、灯るとくすんだ金。数えるための目盛りで、合図ではない（光らせない）。
   - かなめ石の頭に横一本ののぞき溝。奥には何もない（作られたもの）。覚悟の段で、溝の奥に光らない目が開く。
   - いちばん大事な原則（構えで数・重さが分かる）：
     胸の印（光らない、拍で来る）＝前の拳を胸の前に構える。ゴンと胸をたたくたびに一歩踏み出し、印が一つ灯る。三つ灯った次の拍で、両の拳を振り下ろす。
     なぎ払い（白、一撃）＝重く二歩踏みこんでから、両腕を体の後ろへ大きくひねって止まる。前の拳が白く光り、28Fで横になぎ払う。 */
const GLV={
 n:{lbl:'覚悟1 ふつう',name:'岩の巨人',st:['#2e2c34','#5a5862','#7e7c88','#a4a2ae'],crack:0,eyes:0},
 r:{lbl:'覚悟2 赤い',name:'赤い岩の巨人',st:['#341e1a','#664038','#8a5a4c','#ac7a66'],crack:1,eyes:0},
 k:{lbl:'覚悟3 黒い',name:'黒い岩の巨人',st:['#18161a','#38343a','#524c56','#6c6670'],crack:2,eyes:1},
 v:{lbl:'覚悟4 紫の',name:'紫の岩の巨人',st:['#1c1424','#3a2c48','#544264','#6e5a80'],crack:2,eyes:3}};
const GLMARK=['#24202a','#8a7030','#b0923c'],GLSLIT='#0e0a10',GLEYE='#7a3a50',GLSEEP=['#0c0614','#22142e'],GLMORTAR='#1e1c22';
Object.assign(PDEF,{glLit:0});
/* 出自の描きこみ（体の色の範囲で、光らせない。胸の印と拳より目立たせない）：腰に門の扉を締めていた鉄の帯、ひじに扉のちょうつがい。かなめ石に、ぬしが削り取った門の封印の跡 */
const GLIRON=['#2a2428','#3e363c','#584c52'];
/* 石の積み木：a から b への角ばった石。継ぎ目の線を一本入れる */
function glBlock(B,a,b,w,V,front){const S=V.st,u=[b[0]-a[0],b[1]-a[1]],L=Math.hypot(u[0],u[1])||1,n=[-u[1]/L*w,u[0]/L*w];
 B.poly([[a[0]+n[0],a[1]+n[1]],[b[0]+n[0],b[1]+n[1]],[b[0]-n[0],b[1]-n[1]],[a[0]-n[0],a[1]-n[1]]],front?S[1]:S[0],front?S[2]:S[1],S[0]);
 const m=[lerp(a[0],b[0],.5),lerp(a[1],b[1],.5)];for(let i=-1;i<=1;i+=.25)B.set(m[0]+n[0]*i*.9,m[1]+n[1]*i*.9,GLMORTAR,2)}
function glFist(B,p,k,V,front){const S=V.st,r=2.8*k;B.poly([[p[0]-r,p[1]-r],[p[0]+r,p[1]-r],[p[0]+r,p[1]+r],[p[0]-r,p[1]+r]],front?S[2]:S[1],front?S[3]:S[2],S[0]);for(let i=-r+1;i<r;i+=1.5)B.set(p[0]-r+1,p[1]+i,GLMORTAR,2)}
function golemFig(B,ox,oy,S,P0,T){const P=Object.assign({},PDEF,S.pose||{},P0||{}),k=S.k,V=GLV[P.tint]||GLV.n,ST=V.st;
 const hip=[ox+P.x*k,oy-10*k+(P.cr||0)-(P.lift||0)*k],L=-(P.lean||0),R=v=>add(hip,rot(v,L)),sc=R([0,-15*k]),head=R([0,-18.8*k]);
 const shF=R([-6.4*k,-14*k]),shB=R([6*k,-14*k]),elF=add(shF,dir(P.ua,6.5*k)),hdF=add(elF,dir(P.fa,6.5*k)),elB=add(shB,dir(P.ua2,6.5*k)),hdB=add(elB,dir(P.fa2,6.5*k));
 const footF=[hip[0]+(P.ff||-5)*k,oy],footB=[hip[0]+(P.fb||5)*k,oy],kF=[lerp(hip[0]-3*k,footF[0],.5),lerp(hip[1],oy,.5)],kB=[lerp(hip[0]+3*k,footB[0],.5),lerp(hip[1],oy,.5)];
 /* 奥の脚と腕 */glBlock(B,R([3*k,0]),kB,2.4*k,V,false);glBlock(B,kB,footB,2.6*k,V,false);B.poly([[footB[0]-3.4*k,oy],[footB[0]+3.4*k,oy],[footB[0]+3*k,oy-2*k],[footB[0]-3*k,oy-2*k]],ST[0],ST[1],ST[0]);
 glBlock(B,shB,elB,2.4*k,V,false);glBlock(B,elB,hdB,2.8*k,V,false);glFist(B,hdB,k,V,false);
 /* 胴：腰が細く、肩が広い。積んだ石の段 */
 B.poly([R([-4.6*k,1*k]),R([4.6*k,1*k]),R([7.6*k,-13*k]),R([5.4*k,-16*k]),R([-5.8*k,-16*k]),R([-8*k,-13*k])],ST[1],ST[2],ST[0]);
 for(const y of[-4.5,-10])for(let x=-7;x<=7;x+=.5){const w=4.6+(7.6-4.6)*(-y/14);if(Math.abs(x)<w)B.set(...R([x*k,y*k]),GLMORTAR,2)}
 for(const[x,y]of[[-2,-1],[2.5,-7],[-3.5,-7],[1,-12.5]])for(let i=0;i<4;i++)B.set(...R([(x)*k,(y-i*.6)*k]),GLMORTAR,2);
 /* 胸の印三つ：アーチの形に並ぶ。灯ると、くすんだ金（光らない目盛り） */
 const lit=Math.round(P.glLit||0);[[-3.2,-8.6],[0,-10.6],[3.2,-8.6]].forEach(([x,y],i)=>{const c=R([x*k,y*k]),on=i<lit;for(let dy=-2;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)B.set(c[0]+dx,c[1]+dy,on?(dy===-2&&dx<1?GLMARK[2]:GLMARK[1]):(dy===-2?GLMORTAR:GLMARK[0]),2)});
 /* 覚悟の段：赤い段からひび、黒い段でひびの奥からくらやみがにじむ */
 if(V.crack){const cr=[[-6,-14],[-4.5,-12],[-5,-10],[-3,-8],[-3.5,-6]],cr2=[[5,-3],[3.5,-1.5],[4,0]];for(const line of V.crack>=2?[cr,cr2]:[cr])for(let i=0;i<line.length-1;i++){const a=R([line[i][0]*k,line[i][1]*k]),b=R([line[i+1][0]*k,line[i+1][1]*k]);B.line(a[0],a[1],b[0],b[1],V.crack>=2?GLSEEP[0]:ST[0],2)}
  if(V.crack>=2)for(const[x,y]of[[-4.6,-11],[-3.2,-7.6],[4,-2]])B.set(...R([x*k,y*k]),GLSEEP[1],2)}
 /* 門の扉を締めていた鉄の帯（腰）。ひじのちょうつがいは腕を描いたあと */
 {B.poly([R([-5*k,-.6*k]),R([5*k,-.6*k]),R([5.3*k,-2.6*k]),R([-5.3*k,-2.6*k])],GLIRON[1],GLIRON[2],GLIRON[0],2);for(const x of[-3.6,0,3.6])B.set(...R([x*k,-1.6*k]),GLIRON[2],2);for(const x of[-4.4,4.4])B.set(...R([x*k,-.4*k]),'#3a2a24',2)}
 /* 頭：かなめ石（上が広く、下が狭い）。横一本ののぞき溝 */
 const H=v=>add(head,rot(v,L-(P.hd||0)));B.poly([H([-4.2*k,-3*k]),H([4.2*k,-3*k]),H([2.8*k,2.8*k]),H([-2.8*k,2.8*k])],ST[2],ST[3],ST[0]);
 for(let x=-2.8;x<=2.2;x+=.5)B.set(...H([x*k,-.2*k]),GLSLIT,2);
 /* 案C：かなめ石に彫られていた門の封印が、のみで削り取られている（ぬしが印を胸へ移した）。黒い段から、削り跡にくらやみがたまる */
 {/* 削り跡：のみの縦の筋の集まり（長さも間もそろえない）。左の角に、閉じた門の紋章の線が削り残っている */
  for(const[x,y0,y1,c]of[[-1.6,-2.3,-1.3,0],[-.8,-2.1,-1.6,1],[0,-2.4,-1.1,0],[.7,-2.0,-1.4,1],[1.5,-2.3,-1.7,0]]){const p=H([x*k,y0*k]),q=H([x*k,y1*k]);B.line(p[0],p[1],q[0],q[1],c?ST[1]:GLMORTAR,2)}
  for(const[x,y]of[[-2.4,-2.5],[-1.9,-2.5],[-2.4,-2.0]])B.set(...H([x*k,y*k]),ST[0],2);
  if(V.crack>=2)for(const[x,y]of[[0,-1.4],[-1.6,-1.6]])B.set(...H([x*k,y*k]),GLSEEP[1],2)}
 if(V.eyes){const E=V.eyes>=3?[-2.2,-.6,1]:[-1.4];for(const x of E)B.set(...H([x*k,-.2*k]),GLEYE,2)}
 /* 手前の脚と腕 */glBlock(B,R([-3*k,0]),kF,2.6*k,V,true);glBlock(B,kF,footF,2.8*k,V,true);B.poly([[footF[0]-3.8*k,oy],[footF[0]+3.4*k,oy],[footF[0]+3*k,oy-2*k],[footF[0]-3.4*k,oy-2*k]],ST[1],ST[2],ST[0]);

 glBlock(B,shF,elF,2.6*k,V,true);glBlock(B,elF,hdF,3*k,V,true);glFist(B,hdF,k,V,true);
 for(const[e,f]of[[elB,false],[elF,true]]){/* ひじに門のちょうつがい（腕が扉のように振れる） */for(let dy=-2;dy<=2;dy++)for(let dx=-1;dx<=1;dx++)B.set(e[0]+dx,e[1]+dy,dx===-1?GLIRON[2]:dy===0?GLIRON[0]:GLIRON[1],2);B.set(e[0],e[1]-3,f?GLIRON[2]:GLIRON[1],2)}
 const J={k,hip,sc,head,neck:sc,shF,shB,elF,hdF,elB,hdB,footF,footB,kneeF:kF,kneeB:kB,tip:hdF,lean:P.lean||0};J.P=P;return J}
SPEC.golem={name:'岩の巨人',k:1.9,hk:1,lk:1,tk:1,pal:PAL.guard,w:{len:0},pose:{ua:2.2,fa:1.9,ua2:1.6,fa2:1.9,ff:-5,fb:5},draw:(B,ox,oy,S,P,T)=>golemFig(B,ox,oy,S,P,T)};
/* 構え */
const GL_IDLE={},GL_POUND={ua:3.0,fa:-1.5,ua2:1.5,fa2:1.9,lean:.04},GL_HIT={ua:2.35,fa:-.15,ua2:1.5,fa2:1.9,lean:.08,cr:1.5},/* 前の拳を胸の前に構える／胸をたたく */
 GL_UP={ua:-2.2,fa:-1.9,ua2:-1.9,fa2:-1.7,lean:-.12,cr:-1},GL_SMASH={ua:2.5,fa:1.75,ua2:2.3,fa2:1.65,lean:.38,cr:4},/* 両の拳を頭上へ／振り下ろす */
 GL_TWIST={ua:.2,fa:.4,ua2:.4,fa2:.7,lean:-.1,hd:-.15,x:0},GL_SWEEP={ua:3.1,fa:3.3,ua2:2.8,fa2:3.0,lean:.22,cr:2};/* 両腕を後ろへひねる／横になぎ払う */
const GLB=13,GLC=24,GLH=GLC+GLB*4;/* 胸の印：ゴンの拍 13F（ゲームの【岩の巨人：ゴンの間隔フレーム】）。三つ灯った次の拍で当たる */
const glIdlePP=(P,t)=>{P.cr=(P.cr||0)+Math.abs(Math.sin(t*Math.PI/56))*.6};
function glCards(){const f='golem',ox=8,bg='def';
 mv({f,ox,id:'gl_idle',n:'立ち絵',bg,len:112,keys:[K(0,{}),K(112,{})],pp:glIdlePP,
  cap:'崩れた門のアーチの石を積んで作られた番兵。頭はアーチのかなめ石（上が広く、下が狭い）で、横一本ののぞき溝の奥には何もない。胸に印が三つ（暗い彫り）。腰は細く、肩は広く、腕は長い。息はしないが、石がこすれて、ゆっくり沈む。',
  why:'門のぬしが作った。胸の印三つは、ぬしの封印と同じ「3」。体の石は、崩れた門のアーチそのもの（門を守るために、門の残骸で作られた）。'});
 mv({f,ox,id:'gl_pound',n:'胸の印（ゴン・ゴン・ゴン・ドン）',bg,len:GLH+50,
  keys:[K(0,GL_IDLE),K(12,GL_POUND,'out'),
   ...[1,2,3].flatMap(i=>{const b=GLC+GLB*i,x=-5*i;return[K(b-5,Object.assign({},GL_POUND,{x:x+5,ff:-7,fb:5,lift:1}),'out'),K(b,Object.assign({},GL_HIT,{x,ff:-5,fb:5}),'in'),K(b+3,Object.assign({},GL_POUND,{x}),'out')]}),
   K(GLH-10,Object.assign({},GL_UP,{x:-12}),'out'),K(GLH-3,Object.assign({},GL_UP,{x:-12})),K(GLH,Object.assign({},GL_SMASH,{x:-12}),'in'),K(GLH+16,Object.assign({},GL_SMASH,{x:-12})),K(GLH+40,Object.assign({},GL_IDLE,{x:-12}),'io'),K(GLH+50,Object.assign({},GL_IDLE,{x:-12}))],
  pp:(P,t)=>{P.glLit=t<GLC?0:t<GLH+16?Math.min(3,Math.floor((t-GLC)/GLB)):0},
  cues:[{t:GLC,col:'w',silent:true}],hits:[GLH],trails:[[GLH-3,GLH+2,'w',1,'arc']],
  fx:(B,J,t)=>{/* ゴン：胸をたたく拍ごとに、低い音の輪と、足元の土ぼこり */for(const i of[1,2,3]){const d=t-(GLC+GLB*i);if(d>=0&&d<8){const c=add(J.sc,[0,4*J.k]),r=3+d*1.4;for(let a=-1.1;a<=1.1;a+=.22)B.set(c[0]-Math.cos(a)*r*1.4,c[1]+Math.sin(a)*r,d<4?'#a8a0b0':'#6a6478',4);for(let q=0;q<5;q++)B.set(J.footF[0]-6+q*3,FL-((d+q)%3),'#6a6278',5)}}
   const d=t-GLH;if(d>=0&&d<10){for(let q=0;q<12;q++){const a=Math.PI*(q/11),r=4+d*2.4;B.set(J.hdF[0]+Math.cos(a)*r*1.6-4,FL-Math.sin(a)*r*.5,q%2?'#6a6278':'#a8a0b0',5)}}},
  cap:'前の拳を胸の前に構える（この構えが「胸の印」）。ゴンと胸をたたくたびに一歩踏み出し、胸の印が一つ灯る（くすんだ金。光らない目盛り）。三つ灯った次の拍で、両の拳を頭上へ振り上げ、振り下ろす。拳は光らない。拍は13F。',
  why:'数えるのは光ではなく、胸の印。拍の読み方は、小鬼のおかしら・大からくり人形で先に教わっている。印はいつも三つなので、構えた時点で「三つ数えて一撃」と分かる。巨人の歩みそのものが拍になる。'});
 mv({f,ox,id:'gl_sweep',n:'なぎ払い（白・一撃）',bg,len:110,
  keys:[K(0,GL_IDLE),K(10,Object.assign({},GL_IDLE,{x:-8,ff:-8,fb:4,lift:1.2}),'io'),K(16,Object.assign({},GL_IDLE,{x:-8}),'in'),K(26,Object.assign({},GL_IDLE,{x:-16,ff:-8,fb:4,lift:1.2}),'io'),K(32,Object.assign({},GL_IDLE,{x:-12}),'in'),
   K(40,Object.assign({},GL_TWIST,{x:-12}),'out'),K(72,Object.assign({},GL_TWIST,{x:-12})),K(76,Object.assign({},GL_SWEEP,{x:-17}),'in'),K(92,Object.assign({},GL_SWEEP,{x:-17})),K(110,Object.assign({},GL_IDLE,{x:-12}),'io')],
  cues:[{t:48,col:'w',at:J=>J.hdF}],hits:[76],trails:[[73,78,'w',1,'arc']],
  fx:(B,J,t)=>{for(const s of[16,32]){const d=t-s;if(d>=0&&d<8)for(let q=0;q<6;q++)B.set(J.footF[0]-8+q*3,FL-((d+q)%3),'#6a6278',5)}},
  cap:'重く二歩踏みこみ（ドスン、ドスン）、両腕を体の後ろへ大きくひねって止まる（胸の前の構えとはまるでちがう形）。前の拳が白く光り、いつもの間で、横になぎ払う。一撃。',
  why:'胸の印（拍で来る、光らない）と、光って来る一撃を、構えの形で分ける。ひねった腕が戻る速さが、いちばんの見せどころ（最後の4Fで振る）。'});}
glCards();
/* 資料集に入れる */
MOVES_OF.golem=['gl_idle','gl_pound','gl_sweep'];
FORMS.push({key:'golem',ttl:'岩の巨人',en:'THE STONE SENTINEL · モブ',stage:[],sox:66,vt:'GLV',old:'golem',vnote:'覚悟の段は、作られた石の体にくらやみがしみこんでいく段階。赤い段から胸の左にひび、黒い段で石が黒ずみ、ひびの奥からくらやみがにじみ、のぞき溝の奥に光らない目が一つ開く（奥には何もないはずだった）。紫の段では目が三つ。胸の印（数える目盛り）の色はどの段でも変えない。',
 variants:[['n','灰色の石'],['r','赤い石。胸にひび'],['k','黒い石。ひびからくらやみ、溝の奥に目'],['v','紫の石。目が三つ']],
 lore:'門のぬしが作った石の番兵。体は、崩れた門のアーチの石。頭はかなめ石。胸の三つの印は、ぬしの封印と同じ。息はしないが、石がこすれる音で、ゆっくり動く。',
 parts:[['かなめ石の頭','上が広く下が狭い。のぞき溝の奥には何もない（作られたもの）'],['胸の印三つ','アーチの形に並ぶ。ゴンのたびに一つずつ、くすんだ金に灯る（目盛り。光らせない）'],['長い腕と四角い拳','前の拳を胸の前＝胸の印。両腕を後ろへひねる＝なぎ払い']],
 pal:[['#5a5862','石','光らない'],['#8a7030','灯った印','くすんだ金。光らない目盛り（合図の金とは明るさで分ける）'],['#24202a','消えた印','暗い彫り'],['#0e0a10','のぞき溝','奥には何もない']]});
