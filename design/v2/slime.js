/* ===== スライムの群れ・金色のスライム（モブ。拾われたもの） =====
   設定（どの描きこみにも、この筋の意味がある）：
   - 一本の筋：スライムの群れは、倒れた者を溶かすもの。何匹にも見えるが、床にうすく広がった膜でつながった、一つの体。
     中に浮かぶのは、溶かしかけの持ち物（兜の面・さびた柄・くさりの輪）。いちばん前の一匹の「目」に見えるのは、中に浮かぶ兜の面の目の穴（目は持たない）。
     一つの体なので、動こうとする気配は一つしかない。気配は膜をつたって奥（くらやみの側）から来て、届いた一匹だけが動く。だから1匹ずつ順に飛びかかる。
     （言葉では言わない。よく見た人だけが気づく手がかり：床の膜、膜をつたう粒、目に見えるものが兜の面であること）
   - ゲームのルールと同じ筋：1匹ずつ順に飛びかかる（気配は一つ）／まほうは全体に当たる（一つの体なので、一匹に落ちた光が膜をつたって全部に回る）。いまのゲームのルールは一つも変えない。
   - 金色のスライム：ぬしの金のかけら（門の封印の金）を飲みこんだ一匹。封印の金のまわりだけは、くらやみが入れない。
     だから、この一匹は拾われきらず、群れの膜につながれない（くらやみの側にもいられない）。逃げるのは、かけらを取られないため。
     どの覚悟でも、かけらのまわりだけ、濁りのない金茶のまま残る。覚悟が深いほど、そのまわりへ外の色が迫る。かけらはいつも、主人公から遠い側に抱えている。
   見た目の決まり：
   - 体は濁った寒天。素材を描かず、光を描く（2022-09-07）：鈍い照り返しと、透けて見える中身で「柔らかい・半ば透ける」を見せる。照り返しは光らせない（合図の白より、ずっと暗い）。
   - 色は、くすんだオリーブ（溶かすものの色）。かいふくの緑・毒キノコの青緑・コウモリの灰から分ける。いまのゲームの黄色い目は、合図の金とぶつかるので持たない。
   - 形は、ただの楕円にしない（2023-06-21「扁平スケーリング」：つぶれたら横へ広がり、量は保つ。下のほうに量感を持たせる）。大きさも間もそろえない。
   - いちばん大事な原則（構えで来るものが分かる）：
     順に飛びかかる（白・立っている数だけ・間38F）＝気配が膜をつたって奥から来ると、群れの全員が少し身を低くして前へかたむく（数は、身を低くした数）。
     気配が届いた一匹が、深くつぶれて止まり、体の前の上のふち（ぶつかる所）が白く光る。28Fで伸びて飛び、主人公の手前でつぶれる。跳ねて戻るあいだに、次の一匹が深くつぶれる。
     体当たり（金色・白・一撃）＝少し退いて、かけらを体の奥へ寄せ、前の面を平らな壁にして低くつぶれる。光るのは前の面。 */
const SLV={
 n:{lbl:'覚悟1 ふつう',name:'スライムの群れ',gel:['#1a2010','#2e381a','#444f22','#5a6632'],deep:'#283014',hl:'#76804c',film:['#222812','#343c1e'],bead:'#5c6638',num:3,thread:0,melt:0,eye:0},
 r:{lbl:'覚悟2 赤い',name:'赤いスライムの群れ',gel:['#260c12','#44182a','#62262e','#7a3640'],deep:'#3a141a',hl:'#8e5058',film:['#26100e','#3a1a18'],bead:'#6a3a36',num:4,thread:0,melt:0,eye:0},
 k:{lbl:'覚悟3 黒い',name:'黒いスライムの群れ',gel:['#0e100c','#1a1e14','#282e1e','#383f2c'],deep:'#14170e',hl:'#4e5640',film:['#0c0614','#22142e'],bead:'#4a5236',num:4,thread:1,melt:1,eye:0},
 v:{lbl:'覚悟4 紫の',name:'紫のスライムの群れ',gel:['#160f22','#281e3c','#3a2e54','#4e406a'],deep:'#1e1630',hl:'#685a84',film:['#0c0614','#22142e'],bead:'#584a74',num:4,thread:1,melt:1,eye:1}};
const SLEYE3='#7a3a50',SLRUST=['#3a2a20','#5a4232','#76583e'],SLIRON=['#2c2a2c','#44424a','#5e5c64'],SLHOLE='#0e0808',SLBRASS=['#4e4226','#7a6a3a'];
/* 一匹ずつ：家（立つ位置。前から順）・大きさ（半幅 W・高さ H）・中に浮かぶもの。どれもそろえない。四匹めは、あとから倒れた者を溶かしている小さな一匹（覚悟2から） */
const SLU=[{dx:-16,W:6.6,H:9.6,in:'visor',ph:.4,sk:-.16},{dx:0,W:8,H:11.6,in:'hilt',ph:2.1,sk:.22},{dx:15,W:6,H:8.4,in:'rings',ph:4.0,sk:-.06},{dx:26,W:4.6,H:6,in:'buckle',ph:5.3,sk:.12}];/* sk＝頂の寄り（一匹ずつちがう。ならんだ丘に見せない） */
/* 量を保ってつぶす：q＞0 で平たく広く、q＜0 で細く高く */
function slWH(W0,H0,q){return q>=0?[W0*(1+.5*q),H0/(1+.5*q)]:[W0/(1-.6*q),H0*(1-.6*q)]}
/* 体の形：上の半分は、下ほどふくらむ（量感）。lean＝上の寄り（−で主人公の側へ）。air＝床を離れたぶん、底も丸くなる。ff＝前の面を平らな壁にする（金色の体当たり） */
function slShape(cx,by,W,H,lean,ph,air,ff,sk,wb,tp){sk=sk||0;wb=wb==null?1:wb;tp=tp||0;const pts=[],N=26;
 for(let i=0;i<=N;i++){const a=Math.PI*2*i/N,s=Math.sin(a),c=Math.cos(a);let x,y;
  if(s>=0){x=cx+c*W*(1+.14*Math.pow(1-s,1.6))+(lean+sk)*H*.55*s*s;y=by-H*Math.pow(s,.7)*(1+wb*(.09*Math.sin(3*a+ph)+.05*Math.sin(5*a+ph*1.7)))-tp*H*.42*Math.pow(s,10)}
  else{x=cx+c*W*(1.14-.3*air*(-s));y=by+H*.34*air*(-s)}
  if(ff&&c<0){const xf=cx-W*(1.14-.4*ff);if(x<xf)x=lerp(x,xf,ff)}
  pts.push([x,y])}return pts}
/* 体の中だけに塗る（奥のよどみが、体の外へはみ出さないように） */
function slIn(T,pts,col){for(const q of T.mask(pts)){const x=(q%4096)-1024,y=Math.floor(q/4096)-1024;if(T.tag(x,y)===1)T.set(x,y,col,1)}}
/* 中に浮かぶものを、寒天ごしに描く（体の色へ寄せる）。melt＝溶けかけ（点が抜ける） */
function slPx(B,x,y,c,gel,f,melt,seed){if(melt&&((Math.round(x)*7+Math.round(y)*3+seed)%3===0))return;const i=Math.round(y)*B.w+Math.round(x);if(x<0||y<0||x>=B.w||y>=B.h||(B.t[i]!==1&&B.t[i]!==2))return;B.set(x,y,mix(c,gel,f),2)}
function slInner(B,kind,cx,by,W,H,t,V,ph){const g=V.gel[2],m=V.melt,dr=Math.sin(t*.031+ph)*.06,dy=Math.sin(t*.023+ph*1.3)*.05;
 const at=(rx,ry)=>[cx+(rx+dr)*W,by-(ry+dy)*H];
 if(kind==='visor'){/* 兜の面：少しかたむいた帯に、目の穴が二つ。寒天ごしだと、これが「目」に見える（目の穴は左右でそろえない） */const p=at(-.3,.6),a=-.16;
  for(let i=-4;i<=4;i++)for(let j=0;j<4;j++){if((i===-4||i===4)&&j===3)continue;const x=p[0]+Math.cos(a)*i-Math.sin(a)*j,y=p[1]+Math.sin(a)*i+Math.cos(a)*j-1;slPx(B,x,y,j===0?SLIRON[2]:j===3?SLIRON[0]:SLIRON[1],g,.22,m,1)}
  for(const[i,w]of[[-3,2],[1,3]]){for(let q=0;q<w;q++){const x=p[0]+Math.cos(a)*(i+q)-Math.sin(a)*1.5,y=p[1]+Math.sin(a)*(i+q)+Math.cos(a)*1.5-1;slPx(B,x,y,SLHOLE,g,.06,0,0)}}
  {const q=at(.2,.3);slPx(B,q[0],q[1],SLIRON[1],g,.45,m,2);slPx(B,q[0]+1,q[1]+1,SLIRON[0],g,.45,m,2)}/* 兜の鉢のかけら（もう溶けかけ） */}
 if(kind==='hilt'){/* さびた柄：つば・握り・柄頭と、折れた刃の根元。斜めに沈んでいる */const p=at(-.05,.42),a=-.62+Math.sin(t*.017+ph)*.05,u=[Math.cos(a),Math.sin(a)],n=[-u[1],u[0]];
  for(let i=-4;i<=5;i++){const x=p[0]+u[0]*i,y=p[1]+u[1]*i;slPx(B,x,y,i<-1?SLIRON[1]:i<=0?SLRUST[2]:SLRUST[1],g,.24,m,3)}/* 折れた刃の根元・つばの芯・握り */
  for(let j=-3;j<=2;j++)slPx(B,p[0]+n[0]*j+u[0]*-1,p[1]+n[1]*j+u[1]*-1,SLRUST[j<0?2:1],g,.32,m,4);/* つば（左右でそろえない） */
  slPx(B,p[0]+u[0]*6,p[1]+u[1]*6,SLRUST[0],g,.25,0,0)}
 if(kind==='rings'){/* くさりの輪：ばらばらにほどけた小さな輪 */for(const[rx,ry,s]of[[-.4,.34,0],[-.05,.5,1],[.26,.26,0],[.1,.66,1],[-.22,.16,0]]){const p=at(rx,ry);slPx(B,p[0],p[1],SLIRON[1],g,.35,m,5);slPx(B,p[0]+1,p[1],SLIRON[s?2:0],g,.35,m,5);slPx(B,p[0],p[1]+1,SLIRON[0],g,.35,m,6)}}
 if(kind==='buckle'){/* 金具と革ひも：まだ溶けていない（あとから倒れた者） */const p=at(-.12,.44);for(const[x,y]of[[0,0],[1,0],[2,0],[0,1],[2,1],[0,2],[1,2],[2,2]])slPx(B,p[0]+x,p[1]+y,SLBRASS[1],g,.3,0,0);slPx(B,p[0]+1,p[1]+1,SLBRASS[0],g,.2,0,0);for(let i=1;i<4;i++)slPx(B,p[0]+2+i,p[1]+1+(i>2?1:0),'#3a2a1e',g,.3,0,0)}}
/* 一匹を描く。state：x（家からのずれ）・y（浮き）・q（つぶれ）・ln（かたむき） */
function slOne(B,U,i,cx,base,st,V,t,k){let[W,H]=slWH(U.W*k,U.H*k,st.q||0);const by=base-(st.y||0),air=Math.min(1,(st.y||0)/3),v=st.v==null?1:st.v,wk=st.w==null?1:st.w;
 /* v：床の膜から立ち上がっている量（出現で膜から盛り上がり、撃破で膜へ溶けて戻る）。量は保たず、膜へ沈む */
 if(v<1){H*=Math.max(0,v);W*=1+.35*(1-Math.max(0,v))}
 W*=wk;/* w：横の太さ（ひまなときに量が膜をつたって奥へ流れる） */
 if(v<.06)return{cue:[cx-W*.78,by-1],c:[cx,by-1],front:[cx-W,by-1],W,H:0};
 const T=new Buf(B.w,B.h),pts=slShape(cx,by,W,H,st.ln||0,U.ph,air,0,U.sk);
 T.poly(pts,V.gel[2],V.gel[3],V.gel[1],1);
 /* 奥のよどみ：下のほうが深く、暗い */
 slIn(T,slShape(cx+W*.14,by-H*.02,W*.7,H*.46,(st.ln||0)*.6,U.ph+1,air,0,U.sk*.6),V.deep);
 slInner(T,U.in,cx,by,W,H,t,V,U.ph);
 if(V.eye&&i===1){const p=[cx-W*.3,by-H*.72+Math.sin(t*.04)];T.set(p[0],p[1],SLEYE3,2);T.set(p[0]+1,p[1],SLEYE3,2)}/* 紫の段：寒天の中に目が一つ浮く */
 /* 鈍い照り返し：左上に、とぎれた三日月（光らない） */
 for(let a=.6;a<.86;a+=.045){const s=Math.sin(a*Math.PI),c=Math.cos(a*Math.PI),x=cx+c*W*.86+(st.ln||0)*H*.5*s*s,y=by-H*.8*Math.pow(s,.85);if(Math.round(a*100)%9!==0)T.set(x,y,V.hl,2)}
 T.outline();B.blit(T);return{cue:[cx-W*.78+(st.ln||0)*H*.3,by-H*.72],c:[cx,by-H*.45],front:[cx-W*1.16,by-H*.3],W,H}}
/* 床の膜：家から家へ、うすくとぎれとぎれに。奥のはしは、くらやみの側へ消えていく。黒い段から、膜は黒い糸になって体の底へのぼる */
function slFilm(B,x0,x1,oy,V,t,cut){for(let x=Math.round(x0);x<=x1+16;x++){const f=x>x1?(x-x1)/16:0;if(((x*5+Math.floor(x/7))%4===0)||f>Math.abs(Math.sin(x*1.7)))continue;
  if(cut&&cut.w>0&&cut.at.some(m=>Math.abs(x-m)<cut.w))continue;/* ちぎれ目（ブレイク）：膜がくらやみの側のはしで切れている */B.set(x,oy+1,f>.5?V.film[0]:V.film[1],5);if((x*3)%11===0&&f<.4)B.set(x,oy,V.film[0],5)}
 if(cut&&cut.w>0)for(const m of cut.at){/* ちぎれた両はしは、少しめくれ上がる */B.set(m-cut.w-1,oy,V.film[1],5);B.set(m-cut.w,oy+1,V.film[1],5);B.set(m+cut.w+1,oy,V.film[0],5);B.set(m+cut.w,oy+1,V.film[0],5)}}
function slThreads(B,homes,oy,t){for(const h of homes)for(const o of[-5,-1,3]){const x=h+o+(o%2);for(let j=0;j<3+((o+7)%3);j++)B.set(x+Math.round(Math.sin(t*.05+o+j*.7)*.6),oy-j,j%2?'#22142e':'#0c0614',5)}}
function slimeFig(B,ox,oy,S,P0,T){const P=Object.assign({},PDEF,S.pose||{},P0||{}),k=S.k,V=SLV[P.tint]||SLV.n,t=T||0,N=P.slN||V.num;
 const homes=SLU.slice(0,N).map(U=>ox+U.dx*k),lastX=homes[homes.length-1];
 /* slF0：膜の前のはしを、奥（くらやみの側）へずらす（出現でのびてくる・撃破で引いていく） */
 const f0=homes[0]-6+(P.slF0||0),mids=[lastX+11];/* ちぎれ目は、膜が奥のくらやみへつながる所（一匹と一匹のあいだは、体どうしがふれていて見えない） */
 if(f0<lastX+20)slFilm(B,f0,lastX+4,oy,V,t,{w:(P.slTear||0)*4,at:mids});if(V.thread)slThreads(B,homes.filter(h=>h>f0+4),oy,t);
 /* 膜をつたう気配の粒：奥のはしから、次に動く一匹へ */
 if(P.slBead>=0&&P.slBead<=1){const to=homes[Math.min(N-1,P.slBeadTo||0)],x=lerp(lastX+18,to,P.slBead);B.set(x,oy+1,V.bead,5);B.set(x+1,oy+1,V.bead,5);B.set(x,oy,V.film[1],5)}
 const J={k,c:[ox,oy-8],sl:[],tip:null,front:null,P};const order=[];for(let i=N-1;i>=0;i--)order.push(i);
 /* 飛んでいる一匹は、いちばん手前に描く */
 order.sort((a,b)=>((P['slu'+a]||0)>0)-((P['slu'+b]||0)>0));
 for(const i of order){const U=SLU[i],u=P['slu'+i]||0,r=P['slr'+i]||0,q=P['slq'+i]||0,ln=P['sll'+i]||0;
  const[Wq]=slWH(U.W*k,U.H*k,q),home=homes[i],tgt=NEAR+3+Wq*1.16;
  let cx=home,y=0;if(u>0){const e=u*u*(3-2*u);cx=lerp(home,tgt,e);y=Math.sin(Math.PI*Math.min(1,u))*(6+(home-tgt)*.16)}
  if(r>0){cx=lerp(tgt,home,r);y=Math.sin(Math.PI*r)*7}
  J.sl[i]=slOne(B,U,i,cx+((P.x||0)+(P['slx'+i]||0))*k,oy,{q,ln,y:y+(P['sly'+i]||0),v:P['slv'+i],w:P['slw'+i]},V,t+i*17,k)}
 J.tip=J.sl[0].cue;J.front=J.sl[0].front;J.hdF=J.sl[0].cue;return J}
SPEC.slime={name:'スライムの群れ',k:1.3,hk:1,lk:1,tk:1,pal:PAL.guard,w:{len:0},pose:{},tintable:true,draw:(B,ox,oy,S,P,T)=>slimeFig(B,ox,oy,S,P,T)};

/* ---------- 金色のスライム ---------- */
/* 見た目の案（2026-12-17。Ibuki「ボーナスキャラなのに可愛げが一切ないの悲しいという意見が出た」「デザイン性など全てに意義意味を持たせること自体は変わらず 浮かないようにはして」。確認待ち）
   now＝いままで（顔なし・濁った金茶）／a＝澄んだ金の子（おすすめ）／b＝宝を抱えた小心者（色と形はいまのまま、顔と大きな動きだけ足す）／c＝金の雫（顔なし。しずくの形と、ぷるんとした動き）。
   2026-12-17 Ibuki が a を選んだ（ゲームは a だけ。ほかの案は比べた記録として、ここと比べるページに残す）。比べるページ：design/v2/gscmp.html */
var GSLOOK=typeof GSLOOK==='string'?GSLOOK:'a';
/* eye＝自分の目を持つ／clear＝体が澄んだ金（濁りは外の皮だけ）／hop＝跳ねの大きさ／wb＝上のでこぼこ（1＝群れと同じ）／hk＝背の高さ／tp＝しずくのとがり／drop＝撃破で澄んだ寒天のしずく（薬）を落とす */
const GSL={now:{eye:0,clear:0,hop:1,wb:1,hk:1,tp:0,drop:0},a:{eye:1,clear:1,hop:1.7,wb:.3,hk:1.28,tp:0,drop:1},b:{eye:1,clear:0,hop:1.6,wb:1,hk:1,tp:0,drop:0},c:{eye:0,clear:1,hop:1.7,wb:.25,hk:1.14,tp:.6,drop:1}};
const gsL=()=>GSL[GSLOOK]||GSL.a;
const GSV={
 n:{lbl:'覚悟1 ふつう',name:'金色のスライム',gel:['#2c200c','#4a3818','#665022','#806a36'],deep:'#3c2e14',hl:'#9e8a58',cz:1.0,thread:0,eye:0},
 r:{lbl:'覚悟2 赤い',name:'赤い金色のスライム',gel:['#260c12','#44182a','#62262e','#7a3640'],deep:'#3a141a',hl:'#8e5058',cz:.8,thread:0,eye:0},
 k:{lbl:'覚悟3 黒い',name:'黒い金色のスライム',gel:['#0e100c','#1a1e14','#282e1e','#383f2c'],deep:'#14170e',hl:'#4e5640',cz:.66,thread:1,eye:0},
 v:{lbl:'覚悟4 紫の',name:'紫の金色のスライム',gel:['#160f22','#281e3c','#3a2e54','#4e406a'],deep:'#1e1630',hl:'#685a84',cz:.56,thread:1,eye:1}};
const GSNEAR=['#4a3818','#665022','#806a36'],GSGOLD=['#6a521c','#957a32','#b8983e']/* 封印の金：鈍い。合図の金（#ffd040）より、ずっと暗い */;
/* 澄んだ金（a・c）：くらやみの入っていない寒天。ふち→まん中→下の奥（光が透けて、下ほど明るい）。どれも合図の金（#ffd040）より、ずっと暗い。光らない */
const GSHN=['#4a3210','#7a5a1e','#8e6a26','#a27c30'],GSHL=['#c8ac6a','#e0cc96']/* 照り返し：合図の白より、ずっと暗い */;
const GSEYE=['#1c1008','#e4d4a6']/* 目：暗い粒と、照り返しの一点（黄色い目にしない：合図の金とまぎれるため） */;
/* 金のかけら：封印の輪のふちが欠けた、弓なりのかけら。外のふちに、封印の印の切れはしが一つ */
function gsShard(B,p0,a){/* 弓のまん中が p0 に来るように、輪の中心をとる */const p=[p0[0]-Math.cos(a)*4.6,p0[1]-Math.sin(a)*4.6],ok=(x,y)=>{const t=B.tag(Math.round(x),Math.round(y));return t===1||t===2};
 for(let s=-.8;s<=.8;s+=.08){if(Math.abs(s-.28)<.05)continue;/* 欠け：封印の輪のふちの切れ目 */for(const d of[0,-1,-2]){const r=5.4+d,x=p[0]+Math.cos(a+s)*r,y=p[1]+Math.sin(a+s)*r,c=d===-2?'#3a2c12':Math.abs(s)>.68?GSGOLD[0]:d?GSGOLD[1]:GSGOLD[2];if(ok(x,y))B.set(x,y,c,2)}}/* 内がわの暗いすじ：寒天ごしに見える、かけらの厚み */
 {const x=p[0]+Math.cos(a-.2)*6.6,y=p[1]+Math.sin(a-.2)*6.6;if(ok(x,y))B.set(x,y,GSGOLD[1],2)}/* 印の切れはし（外のふちに一つ） */}
/* 目（a・b）：二つの小さな暗い粒。くらやみに拾われたものは自分の目を持たない（群れの「目」は兜の面の穴、のまれるほど上の者の目が増える）。
   この一匹だけは封印の金のおかげで拾われきっていないので、まだ自分の目で見ている。表情（gse）：n ふつう／b まばたき／w 目を見ひらく／x ぎゅっとつぶる／h にっこり */
function gsEye(T,x,y,e,r){const D=GSEYE[0],L=GSEYE[1],s=(dx,dy,c)=>{const X=Math.round(x+dx),Y=Math.round(y+dy);if(T.tag(X,Y)===1||T.tag(X,Y)===2)T.set(X,Y,c,2)};
 if(e==='b'){s(0,2,D);s(1,2,D);return}
 if(e==='x'){if(r){s(1,0,D);s(0,1,D);s(1,2,D)}else{s(0,0,D);s(1,1,D);s(0,2,D)}return}
 if(e==='h'){s(-.5,2,D);s(.5,1,D);s(1.5,2,D);return}
 if(e==='w'){s(0,-1,L);s(1,-1,D);for(let j=0;j<3;j++){s(0,j,D);s(1,j,D)}return}
 s(0,0,L);s(1,0,D);s(0,1,D);s(1,1,D);s(0,2,D);s(1,2,D)}
function gslimeFig(B,ox,oy,S,P0,T){const P=Object.assign({},PDEF,S.pose||{},P0||{}),k=S.k,V=GSV[P.tint]||GSV.n,t=T||0,L=gsL();if(P.gshide)return{k,c:[ox,oy-8],tip:[ox,oy-8],front:[ox,oy-8],hdF:[ox,oy-8],shard:[ox,oy-8],P};
 const sz=P.gssz==null?1:P.gssz,q=P.gsq||0,ln=P.gsln||0,ff=P.gsff||0,u=P.gsu||0,[W,H]=slWH(9*k*sz,11.4*k*L.hk*sz,q),fx=1.14-.4*ff;
 const home=ox+(P.gsx||0)*k,tgt=NEAR+4+W*fx;let cx=u>0?lerp(home,tgt,u*u*(3-2*u)):home,lift=(P.gsy||0)+(u>0&&u<1?Math.sin(Math.PI*u)*3:0);
 cx+=(P.gsshv||0);const by=oy-lift,air=Math.min(1,lift/3);
 /* 床の影：膜はない（群れにつながれない）。体の下に、ただの暗い影だけ */
 for(let x=-Math.round(W);x<=Math.round(W);x++)if(Math.abs(x)<W-1||x%2)B.set(cx+x,oy+1,'#15131b',5);
 const T2=new Buf(B.w,B.h),sh=slShape(cx,by,W,H,ln,1.3,air,ff,.1,L.wb,L.tp*(1-ff));
 if(L.clear){T2.poly(sh,GSHN[1],GSHN[2],GSHN[0],1);/* 光が透けて、下の奥ほど明るい */slIn(T2,slShape(cx+W*.06,by-H*.02,W*.62,H*.4,ln*.6,2.6,air,ff*.6,.06,L.wb),GSHN[2]);slIn(T2,slShape(cx+W*.08,by,W*.4,H*.2,ln*.4,2.6,air,ff*.4,0,L.wb),GSHN[3])}
 else{T2.poly(sh,V.gel[2],V.gel[3],V.gel[1],1);slIn(T2,slShape(cx+W*.1,by-H*.02,W*.66,H*.44,ln*.6,2.6,air,ff*.6,.06,L.wb),V.deep)}
 /* かけらは、いつも体の奥（主人公から遠い側）に抱える */
 const fr=P.gsfr!=null?P.gsfr:.34,fp=[cx+(fr+Math.sin(t*.029)*.04)*W,Math.min(oy-3,by-H*(.48+(P.gsfy||0)+Math.sin(t*.021)*.04))],fa=-2.3+Math.sin(t*.013)*.2+(P.gsfa||0);
 /* 目の場所：主人公の側（前）の、背の下から四割ほど（おでこが広い）。gsel＝目をやる向き（＋でうしろ＝かけらのほう） */
 const ey=Math.round(by-H*.5),el=Math.round(P.gsel||0),ex=[Math.round(cx-W*.68+ln*H*.3+ff*1.5)+el,Math.round(cx-W*.16+ln*H*.3+ff*1.5)+el],eyeOn=L.eye&&!P.gsnoeye,nearEye=(x,y)=>eyeOn&&y>=ey-3&&y<=ey+4&&((x>=ex[0]-2&&x<=ex[0]+3)||(x>=ex[1]-2&&x<=ex[1]+3));
 /* 外の寒天には、くらやみの濁り（細かな暗い点）がある。かけらのまわりだけ、濁りが入らず澄んでいる。覚悟が深いほど、その輪は狭い。
    澄んだ金（a・c）では、封印の金が体じゅうを守っていて、濁りは外の皮にしか入れない（覚悟が深いほど皮が厚い） */
 const zc=L.clear?[lerp(cx,fp[0],.3),lerp(by-H*.5,fp[1],.3)]:fp,R=L.clear?V.cz*Math.max(W,H)*.88:V.cz*Math.min(W,H)*.85,zone=(x,y)=>Math.hypot(x+.5-zc[0],y+.5-zc[1])/R+.1*Math.sin(Math.atan2(y-zc[1],x-zc[0])*3+1.3);
 for(let y=0;y<T2.h;y++)for(let x=0;x<T2.w;x++){if(T2.t[y*T2.w+x]!==1)continue;const d=zone(x,y);
  if(L.clear){if(d>=1)T2.set(x,y,((x*7+y*13+(x>>2))%4===0)?mix(V.gel[1],'#0c0614',.35):V.gel[2],1)}
  else if(d<1)T2.set(x,y,d<.35?GSNEAR[2]:GSNEAR[1],1);else if(((x*7+y*13+(x>>2))%6===0)&&!nearEye(x,y))T2.set(x,y,mix(V.gel[1],'#0c0614',.35),1)}
 if(P.gsfade>0){/* 撃破：外の寒天は溶けて消えていくが、かけらのまわりの澄んだ所だけは残る（澄んだ金では、濁った皮だけがはがれ落ちる） */const Rk=L.clear?R:Math.max(R,4.6);for(let y=0;y<T2.h;y++)for(let x=0;x<T2.w;x++){const i=y*T2.w+x;if(!T2.t[i])continue;const d=L.clear?zone(x,y):Math.hypot(x+.5-fp[0],y+.5-fp[1])/Rk;if(d>=1&&hsh(x,y)<P.gsfade*1.15+(d-1)*.4){T2.c[i]=0;T2.t[i]=0}}}
 if(V.thread){/* 黒い段から：外から黒い糸がかけらへのびて、澄んだ輪のふちでとまる */for(const a0 of[.7,2.6,-.5]){for(let j=0;j<7;j++){const r=R*1.05+j*1.1,x=zc[0]+Math.cos(a0+Math.sin(t*.04+j)*.07)*r,y=zc[1]+Math.sin(a0)*r;if(T2.tag(Math.round(x),Math.round(y))===1)T2.set(x,y,j%2?'#22142e':'#0c0614',1)}}}
 gsShard(T2,fp,fa);
 if(V.eye){/* 紫の段：外の濁りの中に目が一つ開き、かけらを見ている */const e=L.clear?[cx+W*.9,by-H*.3]:[fp[0]-R-2,fp[1]-1];if(T2.tag(Math.round(e[0]),Math.round(e[1]))===1){T2.set(e[0],e[1],'#7a3a50',2);T2.set(e[0]+1,e[1],'#7a3a50',2)}}
 const hl=L.clear?GSHL[0]:V.hl;for(let a=.6;a<.84;a+=.05){const s=Math.sin(a*Math.PI),c=Math.cos(a*Math.PI),x=cx+c*W*.86+(ln+.1)*H*.5*s*s,y=by-H*.8*Math.pow(s,.7);if(Math.round(a*100)%8!==0&&T2.tag(Math.round(x),Math.round(y))===1)T2.set(x,y,hl,2)}
 if(L.clear){/* 澄んだ寒天の照り返し：左上に小さな光の点（光らない。合図の白より、ずっと暗い） */const hx=Math.round(cx-W*.46+ln*H*.5),hy=Math.round(by-H*.74);if(T2.tag(hx,hy)===1){T2.set(hx,hy,GSHL[1],2);if(T2.tag(hx+1,hy-1)===1)T2.set(hx+1,hy-1,GSHL[0],2)}
  if(P.gsgl>0&&P.gsgl<1){/* 照り返しが、ぷるんと揺れた拍子に体の上をすべる */const a=lerp(.82,.2,P.gsgl),s=Math.sin(a*Math.PI),c=Math.cos(a*Math.PI),x=cx+c*W*.7+ln*H*.4*s*s,y=by-H*.66*Math.pow(s,.7);if(T2.tag(Math.round(x),Math.round(y))===1)T2.set(x,y,GSHL[1],2)}}
 if(eyeOn){const e=P.gse||'n';gsEye(T2,ex[0],ey,e,0);gsEye(T2,ex[1],ey,e,1);if(e==='w'){/* 口：小さな「お」 */const mx=Math.round((ex[0]+ex[1])/2)+1,my=Math.round(ey)+3;if(T2.tag(mx,my)===1)T2.set(mx,my,GSEYE[0],2)}}
 T2.outline();B.blit(T2);
 const xf=cx-W*fx;return{k,c:[cx,by-H*.45],tip:[xf+(ff>.5?1:W*.3),by-H*(ff>.5?.42:.7)],front:[xf,by-H*.4],hdF:[xf,by-H*.5],shard:fp,P}}
SPEC.gslime={name:'金色のスライム',k:1.25,hk:1,lk:1,tk:1,pal:PAL.guard,w:{len:0},pose:{},tintable:true,draw:(B,ox,oy,S,P,T)=>gslimeFig(B,ox,oy,S,P,T)};

/* ---------- 動き ---------- */
/* 立ち：息はそろえない（一匹ずつ周期がちがう）。ときどき気配の粒が膜をつたい、通りすぎる一匹ごとに、ふるっと震える（一つの体） */
const slIdlePP=(P,t,N)=>{N=N||P.slN||SLV[P.tint||'n'].num;const T0=t%120,bead=T0<40?T0/40:-1;P.slBead=bead;P.slBeadTo=0;
 for(let i=0;i<4;i++){const U=SLU[i],per=[37,43,31,47][i];P['slq'+i]=Math.sin(t*Math.PI*2/per+U.ph)*.08;
  if(bead>=0&&i<N){/* 粒が通りすぎる瞬間 */const last=N-1,pos=1-bead,at=last?i/last:0,d=Math.abs(pos-at);if(d<.12)P['slq'+i]+=(.12-d)*2.2}}};
/* 順に飛びかかる：一匹 i の動き。c＝合図、h＝当たり */
function slJumpState(P,i,t,c,h,ready){let q=ready?.22:0,ln=ready?-.14:0,u=0,r=0;
 if(t>=c-8&&t<c){const e=1-Math.pow(1-(t-c+8)/8,3);q=lerp(q,.85,e);ln=lerp(ln,-.32,e)}/* 深くつぶれて止まる */
 else if(t>=c&&t<h-7){q=.85+.1*(t-c)/(h-7-c);ln=-.32}/* 予兆の間は、ゆっくり沈むだけ（静） */
 else if(t>=h-7&&t<h){const v=(t-h+7)/7;u=v;q=v<.2?-.7:lerp(-.5,.1,v);ln=-.1}/* 伸びて飛ぶ（動） */
 else if(t>=h&&t<h+4){u=1;q=1.05;ln=0}/* 手前でつぶれる */
 else if(t>=h+4&&t<h+22){r=(t-h-4)/18;q=r<.85?-.3:.55;ln=.1}/* 跳ねて家へ戻る */
 else if(t>=h+22&&t<h+30){const v=(t-h-22)/8;q=v<.5?lerp(.55,-.18,v*2):lerp(-.18,0,(v-.5)*2)}/* 着いて、少し行き過ぎて戻る */
 P['slq'+i]+=q;P['sll'+i]=ln;P['slu'+i]=u;P['slr'+i]=r}
const SL_CU=14,SL_IV=38;/* 一匹めは構えに入りきって14F（いまのゲームの待ち14F）。【連撃の間】スライムの群れ：順に飛びかかる＝38F（前の当たりのあと10Fで次の合図） */
/* 立っている数：覚悟1は三匹、覚悟2からは四匹（いまのゲームと同じ）。同じ技で、来る数は立っている数（身を低くした数）で読む。
   資料集の覚悟の切りかえで、札も三匹・四匹に切りかわる（数ごとに別の技を立てない） */
const slNow=()=>(typeof KTINT!=='undefined'&&KTINT&&KTINT!=='n')?4:3;
function slJumpData(N){const C=[],H=[];for(let i=0;i<N;i++){const h=SL_CU+28+i*SL_IV;H.push(h);C.push(h-28)}
 return{N,C,H,len:H[N-1]+44,keys:[K(0,{slN:N}),K(H[N-1]+44,{slN:N})],cues:C.map((c,i)=>({t:c,col:'w',at:J=>J.sl[i].cue}))}}
/* 数 N の「順に飛びかかる」の動き（札と、パリィされ・ブレイクの札で共通） */
const slJumpPP=D=>(P,t)=>{const{N,C,H}=D;P.slN=N;slIdlePP(P,t+9,N);P.slBead=-1;
 /* 気配の粒：奥のはしから、次の一匹へ（その一匹が深くつぶれる直前に届く） */
 for(let i=0;i<N;i++){const b0=C[i]-16,b1=C[i]-8;if(t>=b0&&t<b1){P.slBead=(t-b0)/(b1-b0);P.slBeadTo=i}}
 for(let i=0;i<N;i++){const ready=t>=2+i*2&&t<H[i]+30;/* 群れの全員が身を低くして前へかたむく＝来る数 */const e=Math.min(1,Math.max(0,(t-2-i*2)/6));slJumpState(P,i,t,C[i],H[i],ready&&e>=1);if(ready&&e<1){P['slq'+i]+=.22*e;P['sll'+i]=-.14*e}}};
const slJumpFX=D=>(B,J,t)=>{for(const h of D.H){const d=t-h;if(d>=0&&d<6){/* つぶれた拍子に、寒天のしずくが前へ散る（光らない） */for(let j=0;j<4;j++){const x=NEAR+4-j*2-d*.8,y=FL-3-((j*5)%4)-d*(j%2?.6:.2)+d*d*.08;B.set(x,y,j%2?'#3a4422':'#56602e',5)}}}};
function slJumpMove(id,n,cap,why){const D={3:slJumpData(3),4:slJumpData(4)},cur=()=>D[slNow()];
 const M=mv({f:'slime',ox:-2,id,n,bg:'def',
  pp:(P,t)=>slJumpPP(cur())(P,t),
  fx:(B,J,t)=>slJumpFX(cur())(B,J,t),
  cap,why});
 /* 数・間・長さ・合図は、いま見ている覚悟の数から取る。点検の道具が一時的に書きかえても、もとに戻せるようにしておく */
 for(const k of['len','keys','cues','hits']){let over;Object.defineProperty(M,k,{get:()=>over!==undefined?over:(k==='hits'?cur().H:cur()[k]),set:v=>{over=(k==='hits'?(v===cur().H?undefined:v):(v===cur()[k]?undefined:v))},enumerable:true,configurable:true})}
 return M}
function slCards(){
 mv({f:'slime',ox:-2,id:'sl_idle',n:'立ち絵',bg:'def',len:120,keys:[K(0,{}),K(120,{})],pp:(P,t)=>slIdlePP(P,t),
  cap:'くすんだオリーブ色の、濁った寒天のかたまりが三つ。大きさも間も、そろっていない。中には溶かしかけの持ち物が透けて浮かぶ（いちばん前の一匹は兜の面、まん中はさびた柄、うしろは、ほどけたくさりの輪）。床には、うすい膜が家から家へとぎれとぎれに広がり、奥のはしは暗がりへ消える。ときどき、膜を小さな粒がつたい、通りすぎる一匹ごとに、ふるっと震える。',
  why:'倒れた者を溶かすもの。いちばん前の一匹の「目」に見えるのは、中に浮かぶ兜の面の目の穴（目は持たない）。何匹にも見えるが、膜でつながった一つの体で、動こうとする気配は膜をつたって奥から来る。いまのゲームの黄色い目は、合図の金とぶつかるので持たない。覚悟2からは、あとから倒れた者を溶かしている小さな一匹が、いちばんうしろに増える（いまのゲームの数と同じ）。'});
 slJumpMove('sl_jump','順に飛びかかる（白・立っている数だけ・間38F）',
  '気配の粒が膜をつたって奥から来ると、立っている全員が少し身を低くして、前へかたむく（これで来る数が分かる。覚悟1は三匹、覚悟2からは四匹）。粒が前の一匹に届くと、その一匹が深くつぶれて止まり、体の前の上のふちが白く光る。28Fで細く伸びて飛び、主人公の手前でつぶれる。跳ねて家へ戻るあいだに、粒が次の一匹へ届き、次が深くつぶれて光る。一匹で一撃、間は38F。',
  '数は、身を低くした数（立っている数）。倒すと一匹ずつ減り、撃も減る。光るのは、ぶつかる体のふち。予兆の間は、つぶれたまま、ゆっくり沈むだけで、最後に伸びて飛ぶ（静と動。2023-06-21「扁平スケーリング」：つぶれたら横へ広がり、伸びたら細くなる。量は保つ）。次の一匹は、前の一匹が当たってから10Fで光るので、弾いてから次を読む間がある。四匹めは、まだ溶けきらない金具と革ひもを抱えた、いちばん小さな一匹。')}
slCards();
/* 金色：立ち。かけらを奥に抱え、落ちつかずに小さく震える。ときどき、うしろ（逃げ道）へ身をかたむけて、退く。
   a・b・c：息をするように、ぷるんと大きくつぶれて伸びる（小さい者ほど大げさに。2023-11-21「フェイシャル」・2023-06-21「扁平スケーリング」）。
   退くときは、目で奥のかけらを確かめる（a・b）。ときどき、まばたき。c は、ぷるんとした拍子に照り返しが体の上をすべる */
const gsIdlePP=(P,t)=>{const T0=t%110,L=gsL();
 if(GSLOOK==='now'){P.gsq=Math.sin(t*.13)*.06;P.gsshv=(t%9<2)?((t>>1)%2?.5:-.5):0;P.gsfr=.38;
  if(T0>=60&&T0<92){const v=(T0-60)/32,e=Math.sin(v*Math.PI);P.gsln=.32*e;P.gsx=2.2*e;P.gsfr=.38+.12*e}else{P.gsln=0;P.gsx=0}return}
 const e=T0>=60&&T0<92?Math.sin((T0-60)/32*Math.PI):0;
 P.gsq=(L.tp?.12:.09)*Math.sin(t*Math.PI*2/55);P.gsln=.32*e+(L.tp?.06*Math.sin(t*Math.PI*2/27.5):0);P.gsx=2.2*e;P.gsfr=.38+.12*e;
 P.gsshv=GSLOOK==='b'?((t%7<2)?((t>>1)%2?1:-1):0):(e>.4&&t%6<2?((t>>1)%2?.6:-.6):0);
 if(L.eye){P.gse=((T0>=30&&T0<34)||(T0>=100&&T0<104))?'b':'n';P.gsel=e>.25?2:0}
 if(L.tp)P.gsgl=T0>=4&&T0<26?(T0-4)/22:0};
/* 表情と、案ごとの動きの大きさ（a・b・c）。kind＝いまの動き（enter・bored・atk・pry・brk・rec・hurt）、t＝その動きの中の時刻。いままで（now）では何もしない */
function gsFace(kind,t,P){const L=gsL();if(GSLOOK==='now')return P;
 if(kind==='enter'){/* くらやみから必死に逃げてくる（目をぎゅっと。跳ねは大きく）→ 来たほうを振り返る → 主人公に気づいて、目を見ひらいて跳び上がる */
  if(t<36)P.gsy=(P.gsy||0)*L.hop;
  if(L.eye&&t<80){P.gse=t<36?'x':'n';if(t>=40&&t<54)P.gsel=2;if(t>=56&&t<72)P.gse='w';/* 前に抱えたかけらが顔にかからないよう、低く抱える */if((P.gsfr||0)<.2)P.gsfy=(P.gsfy||0)-.24*Math.min(1,(.2-(P.gsfr||0))/.3)}
  if(t>=56&&t<64)P.gsy=(P.gsy||0)+Math.sin((t-56)/8*Math.PI)*4*L.hop/1.7;
  if(L.tp&&t>=36&&t<44)P.gsgl=(t-36)/8}
 else if(kind==='bored'){/* かけらを回して確かめるあいだ、目でずっと追う。確かめ終わると、にっこり */if(L.eye){P.gse='n';if(t>=16&&t<96)P.gsel=2;if(t>=96&&t<118)P.gse='h'}if(L.tp&&t>=96&&t<110)P.gsgl=(t-96)/14}
 else if(kind==='atk'){/* 体当たり：目をぎゅっとつぶって、押しのけにくる（戦いたいのではない）。ぶつかった拍子に目をまるくする */if(L.eye)P.gse=t>=8&&t<GS_H+4?'x':t>=GS_H+4&&t<GS_H+24?'w':'n'}
 else if(kind==='pry'){if(L.eye)P.gse=(P.gsu>0||P.gsy>0)?'x':'w'}
 else if(kind==='brk'){/* くずれて、目を回す（ときどき、かけらを戻そうとして目をつぶる） */if(L.eye)P.gse=(t%50<4)?'b':'x'}
 else if(kind==='rec'){if(L.eye)P.gse=(P.gsq||0)>.6?'x':'n'}
 else if(kind==='hurt'){if(L.eye)P.gse='x'}
 return P}
/* 撃破（a・c）：濁った外の皮だけがはがれ落ち、くらやみの入っていない澄んだ金の寒天が、小さな丸になって残る（封印の金のまわりに、くらやみは入れない）。
   主人公のほうへ、澄んだしずくを一つ、ぷるっと飛ばす。これが薬（くらやみの入っていない寒天は、傷に効く）。そのあと、ほっとして目を細める（a）。
   b は、いままでどおり溶けて、かけらのまわりだけが残る（目は閉じる）。表の時刻：GS_DROP＝しずくが出る、GS_DROPF＝主人公の足もとに落ちるまで */
const GS_DROP=64,GS_DROPF=18;
function gsDownLook(P,t){const L=gsL();if(GSLOOK==='now')return P;
 if(!L.drop){if(L.eye)P.gse=t<34?'x':'b';return P}
 const sh=t<8?((t&1)?1:-1):0,u=Math.min(1,Math.max(0,(t-8)/36)),uu=u*u*(3-2*u);
 Object.assign(P,{gsx:2,gsy:0,gsu:0,gsff:0,gsln:t<8?.3:0,gsfr:lerp(.38,.62,uu),gsfy:lerp(0,-.12,uu),gsshv:sh,gssz:lerp(1,.66,uu),gsfade:t<10?0:Math.min(1,(t-10)/24)});
 P.gsq=t<8?.45:t<GS_DROP-4?lerp(.3,.08,uu)+.05*Math.sin(t*.3):t<GS_DROP?.08+.3*(t-GS_DROP+4)/4:t<GS_DROP+4?.38-.6*(t-GS_DROP)/4:lerp(-.22,.06,Math.min(1,(t-GS_DROP-4)/8));
 if(t>=GS_DROP+16)P.gsq=.06*Math.sin((t-GS_DROP-16)*.2);
 if(L.eye){P.gse=t<44?'x':t<56?'b':t<GS_DROP+GS_DROPF+2?'n':'h';if(t>=56&&t<GS_DROP+GS_DROPF+2)P.gsel=-1}
 if(L.tp&&t>=GS_DROP+GS_DROPF&&t<GS_DROP+GS_DROPF+14)P.gsgl=(t-GS_DROP-GS_DROPF)/14;
 return P}
/* 薬のしずく：澄んだ金の小さな粒。主人公の足もと（near）へ弧をえがいて落ち、ぷるんとつぶれる。光らない（照り返しの一点だけ） */
function gsDropFx(B,J,t,near,oy){const L=gsL();if(GSLOOK==='now'||!L.drop)return;const d=t-GS_DROP;if(d<0)return;
 const v=Math.min(1,d/GS_DROPF),x0=J.c[0]-4,y0=J.c[1],x1=near+7,x=lerp(x0,x1,v),y=lerp(y0,oy-1,v)-Math.sin(v*Math.PI)*12,sq=d>=GS_DROPF&&d<GS_DROPF+4;
 const px=(dx,dy,c)=>B.set(Math.round(x)+dx,Math.round(y)+dy,c,5);
 if(sq){for(const dx of[-2,-1,0,1,2])px(dx,0,Math.abs(dx)===2?GSHN[1]:GSHN[3]);px(0,-1,GSHN[2]);px(-1,-1,GSHL[1]);return}
 for(const[dx,dy]of[[0,-2],[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0]])px(dx,dy,dy===0?GSHN[2]:GSHN[3]);px(-1,-1,GSHL[1]);
 for(const[dx,dy]of[[0,-3],[-2,-1],[2,-1],[-2,0],[2,0],[-1,1],[0,1],[1,1]])if(!B.get(Math.round(x)+dx,Math.round(y)+dy))px(dx,dy,OUT)}
/* 逃げる（3ターン目）：いままで（now）は、その場で点滅して消える。a・b・c は、かけらを抱えたまま、くらやみの側（右）へ四度跳ねて去る。
   二度目の跳ねで、一度だけ主人公のほうを振り返る（「また会える」の余韻。2022-12-12「ズルを許す」：お得な敵は印象に残る） */
const GS_FLEE_LEN=64;
function gsFleePose(t){const L=gsL(),P={gsx:0,gsy:0,gsu:0,gsq:0,gsln:0,gsff:0,gsfr:.38,gsfa:0,gsfy:0,gsshv:0};
 if(GSLOOK==='now'){P.gshide=t>=16||((t>>1)&1)===1;return P}
 if(t<10){const v=t/10;P.gsq=.35*Math.sin(v*Math.PI);P.gsln=.3*v;P.gsfr=.38+.22*v;if(L.eye){P.gse=t<5?'w':'x';P.gsel=t<5?0:3}return P}
 const i=Math.min(3,Math.floor((t-10)/12)),v=t>=58?1:((t-10)%12)/12,turn=i===1&&v>.2&&v<.9;
 Object.assign(P,{gsx:i*14+14*v,gsy:t>=58?0:Math.sin(v*Math.PI)*6*L.hop,gsq:t>=58?0:v<.15||v>.85?.3:-.2,gsln:turn?-.18:.3,gsfr:.6});
 if(L.eye){P.gse=turn?'n':'x';P.gsel=turn?-1:3}if(L.tp&&turn)P.gsgl=(v-.2)/.7;if(t>=58)P.gshide=1/* 画面の外へ出きった */;return P}
const GS_CU=18,GS_H=GS_CU+28;/* 構えに入りきって8Fで合図（いまのゲームの待ち8F・18Fのうち、8Fにそろえた） */
function gsCards(){
 mv({f:'gslime',ox:0,id:'gs_idle',n:'立ち絵',bg:'def',len:110,keys:[K(0,{}),K(110,{})],pp:gsIdlePP,
  cap:'濁った金茶の寒天のかたまり。奥のほうに、鈍い金の、弓なりのかけらが一つ透けて浮かび、そのまわりだけ寒天が澄んでいる。床に膜はなく、影だけが落ちる。落ちつかずに小さく震え、ときどき、うしろへ身をかたむけて少し退く。かけらは、いつも主人公から遠い側に抱えている。',
  why:'ぬしの金のかけら（門の封印の輪のふちが欠けたもの。外のふちに、封印の印の切れはしが一つ）を飲みこんだ一匹。封印の金のまわりだけは、くらやみが入れないので、この一匹は拾われきらず、群れの膜にもつながれない。逃げるのは、かけらを取られないため（3ターンで逃げる）。金は合図の色なので、かけらも体も、合図の金よりずっと暗く、光らない。'});
 const HOLD={gsx:5,gsq:.62,gsln:.26,gsff:1,gsfr:.62},HOLD2=Object.assign({},HOLD,{gsq:.74,gsx:5.5});
 mv({f:'gslime',ox:0,id:'gs_ram',n:'体当たり（白・一撃）',bg:'def',len:96,
  keys:[K(0,{gsx:0,gsq:0,gsln:0,gsff:0,gsfr:.38}),K(10,HOLD,'out'),K(GS_H-6,HOLD2,'io'),K(GS_H-5,Object.assign({},HOLD2,{gsq:.5,gsln:-.05})),K(GS_H,{gsx:5,gsq:-.32,gsln:-.1,gsff:1,gsfr:.66,gsu:1},'in'),K(GS_H+4,{gsx:5,gsq:-.32,gsff:1,gsfr:.66,gsu:1}),K(GS_H+5,{gsx:5,gsq:.2,gsff:.4,gsfr:.6,gsu:1}),K(GS_H+22,{gsx:10,gsq:.1,gsln:.3,gsff:0,gsfr:.5,gsu:0},'out'),K(96,{gsx:0,gsq:0,gsln:0,gsff:0,gsfr:.38,gsu:0},'io')],
  pp:(P,t)=>{if(t>=GS_H-6&&t<GS_H){P.gsu=(t-GS_H+6)/6}else if(t>=GS_H&&t<GS_H+5)P.gsu=1;else if(t>=GS_H+5&&t<GS_H+22){const v=(t-GS_H-5)/17;P.gsu=1-v;P.gsy=Math.sin(v*Math.PI)*6}
   if(t<4||t>=GS_H+30)P.gsshv=(t%9<2)?((t>>1)%2?.5:-.5):0},
  cues:[{t:GS_CU,col:'w',at:J=>J.tip}],hits:[GS_H],
  fx:(B,J,t)=>{const d=t-GS_H;if(d>=0&&d<6)for(let j=0;j<4;j++)B.set(NEAR+4-j*2-d*.7,FL-4-((j*3)%4)-d*(j%2?.5:.15),j%2?'#5e4a20':'#7a6430',5)},
  cap:'少し退いて、かけらを体のいちばん奥へ寄せ、主人公の側の面を平らな壁にして、低くつぶれて止まる（この構えが「体当たり」）。平らな前の面が白く光り、いつもの間で、低く跳んで前の面からぶつかる。当たると、はね返って、もとの所より遠くへ退く。',
  why:'戦いたいのではなく、押しのけて逃げたい。かけらを奥へ寄せるのは、ぶつかる側から遠ざけて守るため。光るのは、ぶつかる前の面。予兆の間は、つぶれたまま、ゆっくり沈むだけ（静）。一匹で一撃なので、群れの「身を低くした数」の読み方とも、ぶつからない。'})}
gsCards();
/* ===== 確定のモーション（T077） ===== */
const slIdleP=(t,N)=>{const P={slN:N||slNow(),slTear:0,slF0:0};slIdlePP(P,t,P.slN);for(let i=0;i<4;i++){P['sll'+i]=0;P['slu'+i]=0;P['slr'+i]=0;P['slx'+i]=0;P['sly'+i]=0}return P};
/* 群れの数（覚悟1は三匹、覚悟2からは四匹）で当たりの数が変わる札は、数ごとに二枚作り、いま見ている覚悟の数のほうを見せる（数ごとに別の技を立てない） */
function slByN(id,make){const C={3:make(3),4:make(4)};for(const n of[3,4]){const j=MV.indexOf(C[n]);if(j>=0)MV.splice(j,1);C[n].id=id}
 const cur=()=>C[slNow()],X=new Proxy({},{get:(o,k)=>cur()[k],set:(o,k,v)=>{cur()[k]=v;return true},has:(o,k)=>k in cur(),ownKeys:()=>Reflect.ownKeys(cur()),
  getOwnPropertyDescriptor:(o,k)=>{const d=Object.getOwnPropertyDescriptor(cur(),k);if(d)d.configurable=true;return d}});MV.push(X);return X}
const slSrc=N=>{const D=slJumpData(N);return{f:'slime',ox:-2,id:'sl_jump',bg:'def',len:D.len,keys:D.keys,hits:D.H,cues:D.cues,pp:slJumpPP(D),fx:slJumpFX(D)}};
/* 寒天のしずく：床に落ちた拍子に、まわりへ低く散る（光らない） */
function slSplash(B,x,d,V,n){if(d<0||d>=10)return;for(let j=0;j<(n||6);j++){const s=j%2?1:-1,v=.6+hsh(j,4)*.9,px=x+s*(3+j*1.4+d*v),py=FL-1-Math.sin(Math.min(1,d/9)*Math.PI)*(1.5+hsh(j,7)*2);B.set(px,py,j%3?V.gel[2]:V.gel[3],5)}}
/* ブレイク：膜がくらやみの側のはし（奥の一匹のうしろ）でちぎれ、気配が届かなくなる。全員が床へ平たくくずれ、中の持ち物が底へ沈む。
   気配の粒は、ときどき奥から来ようとするが、ちぎれ目で止まって消える */
/* 平たく広がった一匹が、画面の右のはしからはみ出さないよう、左へずらす量（P の単位） */
const slFit=(i,q)=>{const k=SPEC.slime.k,U=SLU[i],home=EXX-2+U.dx*k,[W]=slWH(U.W*k,U.H*k,q),over=home+W*1.16-(CW-3);return over>0?-over/k:0};
const SLBRK=t=>{const N=slNow(),T0=t%96,P={slN:N,slTear:1,slF0:0,slBead:T0<20?T0/20*.13:-1,slBeadTo:0};
 for(let i=0;i<4;i++){const U=SLU[i];P['slq'+i]=.75+.06*Math.sin(t*.05+U.ph);P['sll'+i]=.06*Math.sin(t*.031+U.ph);P['slu'+i]=0;P['slr'+i]=0;P['slx'+i]=slFit(i,.85);P['sly'+i]=0}return P};
const slStar=J=>{const s=J.sl[1]||J.sl[0];return[s.c[0]+1,Math.min(s.c[1],FL-8)-9]};
function slCards2(){const f='slime',ox=-2,bg='def';
 /* 出現：くらやみの側（右）から、まず膜がのびてくる。膜の上に、奥の一匹から順に、寒天が盛り上がって立ち上がる（少し行き過ぎて戻る）。
    中の持ち物は、体が立ち上がるにつれて床から浮き上がる。最後に気配の粒が一つ、奥から前へ通る */
 const FL0=30,RS=26,RG=10,RD=16;
 mv({f,ox,id:'sl_enter',n:'出現：膜がのびて、膜から一匹ずつ立ち上がる',bg,len:130,keys:[K(0,{}),K(130,{})],
  pp:(P,t)=>{const N=slNow();Object.assign(P,slIdleP(t));P.slBead=-1;const span=(SLU[N-1].dx-SLU[0].dx)*SPEC.slime.k+30;P.slF0=span*(1-easeIO(t/FL0));
   for(let i=0;i<N;i++){const t0=RS+(N-1-i)*RG,u=(t-t0)/RD;P['slv'+i]=u<=0?0:u<1?backOut(u):1;if(u>0&&u<1)P['slq'+i]+=.25*Math.sin(u*Math.PI*2)}
   const tb=RS+(N-1)*RG+RD+14;if(t>=tb&&t<tb+40){P.slBead=(t-tb)/40;P.slBeadTo=0;/* 粒が通りすぎる一匹ごとに、ふるっと震える（立ち絵と同じ） */for(let i=0;i<N;i++){const at=N>1?i/(N-1):0,d=Math.abs(1-P.slBead-at);if(d<.12)P['slq'+i]+=(.12-d)*2.2}}},
  cap:'くらやみの側（右）から、まず床の膜がのびてくる。膜の上に、奥の一匹から順に、寒天が盛り上がって立ち上がり、少し行き過ぎて戻る。中の持ち物（くさりの輪・さびた柄・兜の面）は、体が立ち上がるにつれて床から浮き上がる。最後に気配の粒が一つ、膜をつたって奥から前へ通り、通りすぎる一匹ごとに、ふるっと震える。光らない。',
  why:'何匹にも見えるが、膜でつながった一つの体なので、来るときも膜が先に来て、体は膜から立ち上がる。奥から順に立つのは、気配が奥（くらやみの側）から来るから。いちばん前の兜の面が最後に立ち上がり、そこで初めて「目」に見える（よく見た人だけが気づく）。'});
 /* ひまなとき：寒天の量が、膜をつたって前の一匹から奥の一匹へ流れる（前が少しやせ、奥が少し太る）。粒は前から奥へ、いつもと逆向きに通る。
    全員が少しうしろへ反り、まん中の一匹の中で泡が一つのぼる。しばらくして、量が戻る */
 const FW=[20,56],BK=[84,118];
 mv({f,ox,id:'sl_bored',n:'ひまなとき：寒天が膜をつたって奥へ流れ、また戻る',bg,len:140,keys:[K(0,{}),K(140,{})],
  pp:(P,t)=>{const N=slNow();Object.assign(P,slIdleP(t+30));P.slBead=-1;
   const g=t<FW[0]?0:t<FW[1]?easeIO((t-FW[0])/(FW[1]-FW[0])):t<BK[0]?1:t<BK[1]?1-easeIO((t-BK[0])/(BK[1]-BK[0])):0;
   if(t>=FW[0]-12&&t<FW[0]+14){P.slBead=1-(t-FW[0]+12)/26;P.slBeadTo=0}/* 粒は前から奥へ（逆向き） */
   P['slv0']=1-.14*g;P['slw0']=1-.14*g;P['slq'+(N-1)]-=.1*g;P['slw'+(N-1)]=1+.16*g;/* 量が前から奥へ：前は低く細く（つぶれて広がらない。構えの深いつぶれと分ける）、奥は太る */
   for(let i=0;i<N;i++)P['sll'+i]=.14*g*(1+.4*Math.sin(t*.05+SLU[i].ph))},
  fx:(B,J,t)=>{const d=t-62;if(d>=0&&d<26&&J.sl[1]){/* 泡：まん中の一匹の中を、一つだけゆっくりのぼる（光らない） */const s=J.sl[1],x=s.c[0]+2+Math.sin(d*.4),y=FL-3-d*(s.H-4)/26,V=SLV[J.P.tint]||SLV.n;for(const[dx,dy]of[[0,-1],[-1,0],[1,0],[0,1]])if(B.tag(Math.round(x+dx),Math.round(y+dy))===1)B.set(x+dx,y+dy,V.gel[3],1)}},
  cap:'寒天の量が、膜をつたって前の一匹から奥の一匹へ流れる。前の一匹は少しやせて低くなり、奥の一匹が少し太る。気配の粒は、いつもと逆に、前から奥へ通る。全員が少しうしろへ反り、まん中の一匹の中を泡が一つ、ゆっくりのぼる。しばらくして、量がゆっくり前へ戻る（粒は通らない）。光らない。',
  why:'一つの体なので、ひまなときは体の中で量を動かす。構え（気配が奥から来て、全員が身を低くして前へかたむく）とは、粒の向き（前から奥）も、かたむき（うしろへ反る）も逆なので、取り違えない。'});
 /* パリィされ：刃に当たった一匹が、刃の面にべたりと張りついて細く伸び（止まる）、はね返される。
    小＝いつもより高い弧で家へ跳ね戻り、すぐ次の構えへ。大（最後の一撃）＝高く放り上げられ、家に落ちて床に平たく広がる（水たまり）。ゆっくり集まって、少し行き過ぎて形が戻る */
 const kitS=(kind,th,P,which,i)=>kind==='s'?{['slq'+i]:-.55,['sll'+i]:.45}:{['slq'+i]:-.75,['sll'+i]:.6};
 const pryPP=brk=>(P,t,Hc,stop)=>{const last=Hc.length-1;Hc.forEach((H,i)=>{const e=t-H-stop;
  if(e<0){if(t>=H){/* 弾いた止まりの震えは、弾かれた一匹だけ。主人公のほうへは寄らない（右へだけ震える） */P['slx'+i]=(P['slx'+i]||0)+Math.abs(P.x||0);P.x=0}return}
  if(i<last){if(e>=4&&e<22)P['sly'+i]=(P['sly'+i]||0)+Math.sin(Math.PI*(e-4)/18)*5;return}
  if(e<16){const u=e/16;P['slu'+i]=0;P['slr'+i]=Math.max(.001,easeIO(u));P['sly'+i]=Math.sin(Math.PI*u)*11;P['slq'+i]=lerp(-.6,-.35,u);P['sll'+i]=lerp(.6,-.25,u);return}
  P['slu'+i]=0;P['slr'+i]=0;P['sly'+i]=0;const q0=P['slq'+i];
  if(brk){P['slq'+i]=lerp(2.3,q0,easeIO((e-16)/24));P['sll'+i]*=easeIO((e-16)/24)}
  else if(e<44){P['slq'+i]=lerp(2.3,1.4,easeIO((e-16)/28))+.05*Math.sin(e*.8);P['sll'+i]=0}else if(e<64)P['slq'+i]=lerp(1.4,q0,backOut((e-44)/14));
  if(e<64)P['slx'+i]=Math.min(P['slx'+i]||0,slFit(i,P['slq'+i]))})};
 const pryFX=(B,J,t,Hc,stop)=>{const last=Hc.length-1,s=J.sl[last];if(s)slSplash(B,s.c[0],t-Hc[last]-stop-16,SLV[J.P.tint]||SLV.n,8)};
 slByN('sl_pry',N=>parriedCard({id:'sl_pry',src:slSrc(N),n:'パリィされ：刃に張りつき、はね返される（小・大）',kit:kitS,rx:Array.from({length:N},(_,i)=>({kind:i<N-1?'s':'b'})),pp:pryPP(false),fx:pryFX,
  cap:'飛びかかった一匹が、刃の面にべたりと張りついて細く伸び、はね返される。途中の一匹（小）は、いつもより高い弧で家へ跳ね戻り、すぐ次の一匹の構えへつながる。最後の一匹（大）は高く放り上げられて、くるりと反り、家に落ちて床に平たく広がる（水たまり）。まわりに寒天のしずくが低く散り、ゆっくり集まって、少し行き過ぎて形が戻る。光らない。',
  why:'攻撃した部位は、この敵では体そのもの（体当たり）。だから崩れるのは、飛びかかった一匹だけで、ほかの者は構えのまま。最後の一撃だけ、待機とまったくちがう形（床に広がった水たまり）にする（2023-08-29「ダメージモーション」）。数は覚悟の数（三匹・四匹）に合わせて、最後の一匹が大。'}));
 slByN('sl_brk',N=>parriedCard({id:'sl_brk',src:slSrc(N),n:'ブレイク：膜がちぎれ、全員が平たくくずれる',len:220+(N-3)*50,kit:kitS,rx:Array.from({length:N},(_,i)=>({kind:i<N-1?'s':'b'})),pp:pryPP(true),fx:pryFX,brk:{at:16,P:SLBRK,star:slStar},
  cap:'最後の一匹が床に落ちて平たく広がると、床の膜が、くらやみの側のはし（奥の一匹のうしろ）でちぎれる。立っていた者もみな、力が抜けたように床へ平たくくずれ、中の持ち物が底へ沈む。気配の粒は、ときどき奥から来ようとするが、ちぎれ目で止まって消える。まん中の一匹の上を、うすい青の星が回る。',
  why:'一つの体を動かしているのは、膜をつたう一つの気配。膜がちぎれると、気配がどの一匹にも届かず、だれも構えられない＝いま斬れ。構え（全員が身を低くして前へかたむき、一匹が深くつぶれる）とは、膜がつながっていないこと、全員が同じように平たいことで、取り違えない。'}));
 recoverCard({id:'sl_rec',f,ox,bg,n:'ブレイク：斬られて、膜がつながり直し、全員が立ち上がる',P:SLBRK,idle:t=>slIdleP(t),star:slStar,
  react:(P,a,b)=>{const A=kb(a,6),Bk=kb(b,8);P.slx0=(P.slx0||0)+(P.x||0);P.x=0;/* 震えるのは斬られた前の一匹 */P.slq0+=.35*A-.4*Bk;P.sll0=(P.sll0||0)+.25*Math.max(A,Bk);P.slx0=(P.slx0||0)+1.5*A+2.5*Bk;for(let i=1;i<4;i++)P['slq'+i]+=.18*kb(a-3*i,5)+.18*kb(b-3*i,5)},
  after:(P,e)=>{const t=e+HH2+16,Bp=SLBRK(t),I=slIdleP(t);
   if(e<8){Object.assign(P,Bp);P.slTear=1-e/8;P.slBead=e/8;P.slBeadTo=0;return}/* 気配の粒が、つながり直していく膜を、奥から一気に走る */
   const u=backOut((e-8)/7),u2=easeIO((e-8)/7);for(const k in I){if(typeof I[k]!=='number'||k==='slN')continue;const a=Bp[k]==null?0:Bp[k];P[k]=a+(I[k]-a)*(k.startsWith('slx')?u2:u)}P.slTear=0;P.slBead=-1},
  fx:(B,J,t,R0)=>{const d=t-R0-8,V=SLV[J.P.tint]||SLV.n;for(const s of J.sl)if(s&&s.H)slSplash(B,s.c[0],d,V,4)},
  cap:'平たくくずれたまま、前の一匹が斬られる。斬られるたびに、ふるえが膜のちぎれ目の手前まで伝わる。二太刀目のあと、気配の粒が奥から一気に走り、通ったところから膜がつながり直す。粒が前に届いた瞬間、全員がいっせいに立ち上がり、少し行き過ぎて戻る。',
  why:'立て直しは、気配がもう一度、膜をつたって全員に届くこと。だから全員が同じ瞬間に戻る（一つの体）。少し行き過ぎて戻る（2022-10-24「やり過ぎてちょうどよい」）。'});
 /* やられ：前の一匹が斬られて、へこみ、うしろへ押される。寒天のしずくが散る。痛みは膜をつたって、うしろの者へ順にふるえとして伝わる（一つの体） */
 hurtMove(f,'sl_hurt',{react:(P,a,b)=>{const A=kb(a,6),Bk=kb(b,9),m=Math.max(A,Bk);P.slx0=(P.slx0||0)+(P.x||0);P.x=0;P.slq0+=.45*A-.45*Bk;P.sll0=(P.sll0||0)+.3*m;P.slx0=(P.slx0||0)+2*A+3.5*Bk;
   for(let i=1;i<4;i++){const d1=a-5*i,d2=b-5*i;P['slq'+i]+=.3*kb(d1,5)*(d1>=0&&d1<12?Math.cos(d1*1.6):0)+.3*kb(d2,5)*(d2>=0&&d2<12?Math.cos(d2*1.6):0)}},
  fx:(B,J,t,a,b,hp)=>{const V=SLV[J.P.tint]||SLV.n,C=[V.gel[3],V.gel[2],V.hl];ooze(B,hp,a,6,C);ooze(B,[hp[0],hp[1]-2],b,8,C)},
  cap:'前の一匹が斬られると、寒天がへこんで、うしろへ押される。二太刀目で下から斬り上げられ、細く伸びてから戻る。斬られた所から寒天のしずくが散る（光らない）。ふるえは床の膜をつたって、うしろの者へ一匹ずつ順に伝わる。',
  why:'一つの体なので、痛みも膜をつたって全員に回る（まほうが全体に当たる、のゲームのルールと同じ筋）。剣は一匹にしか当たらないが、ふるえは全員に届く（よく見た人だけが気づく）。'});
 /* まほうのやられ：頭上のすき間から光の一筋が、まん中の一匹へ落ちる。光は膜をつたって、前と奥の者へ走り、届いた順に寒天が透けて光り、中の持ち物が黒い影になって浮かぶ */
 {const HC=8,OPN=16,HM=22,MS=4,COL=['#7fe3ff','#e8fbff'],SPD=2.6;
  const HKEYS={keys:[K(0,{}),K(HC,HP_.magic,'out'),K(HM-2,HP_.magic),K(HM+2,{ua:-1.5,fa:-1.7,sw:-1.05,lean:.05,x:-2},'in'),K(HM+MS+30,{ua:-1.5,fa:-1.7,sw:-1.05,lean:.05,x:-2}),K(HM+MS+56,{},'io'),K(130,{})]};
  const dl=i=>Math.abs(SLU[i].dx-SLU[1].dx)*SPEC.slime.k/SPD;
  mv({f,ox,id:'sl_mhurt',n:'やられ：まほう（光が膜をつたって全部に回る）',bg,len:130,noHero:false,heroP:t=>poseAt0(HKEYS,t,hbase()),keys:[K(0,{}),K(130,{})],
   pp:(P,t)=>{const N=slNow();Object.assign(P,slIdleP(t));P.slBead=-1;for(let i=0;i<N;i++){const d=t-HM-dl(i);if(d<0)continue;
    if(d<MS){P['slx'+i]=((t&1)?1:-1)*(1-d/MS)*.8;P['slq'+i]-=.35}else if(d<MS+26){const u=(d-MS)/26;P['slq'+i]+=.55*Math.sin(Math.min(1,u*2)*Math.PI/2)*(1-easeIO(u))-.1*Math.sin(u*Math.PI*3)*(1-u)}}},
   fx:(B,J,t)=>{const s1=J.sl[1],cx=Math.round(s1.c[0]),N=J.sl.length,V=SLV[J.P.tint]||SLV.n;
    if(t>=HC&&t<HM+2){const k=Math.min(1,(t-HC)/6),rx=10*k;for(let a=0;a<48;a++){const th=a/48*TAU;B.set(HXX+Math.cos(th)*rx,FL+1+Math.sin(th)*3,COL[0],4)}const tp=heroTip(t,HKEYS);if(t>=HC+4)for(let i=-2;i<=2;i++){B.set(tp[0]+i,tp[1],i?COL[1]:'#ffffff',5);B.set(tp[0],tp[1]+i,i?COL[1]:'#ffffff',5)}}/* 足元の魔法陣、剣先の星（ほかの敵のまほうと同じ） */
    const op=t<OPN?0:t<HM+MS+6?Math.min(.25,(t-OPN)/3):Math.max(0,.25*(1-(t-HM-MS-6)/6));skyGate(B,cx,6,op,SPDN[1],'#c8f4ff');
    const top=s1.c[1]-s1.H*.6;if(t>=HM-2&&t<HM+MS+8){const k=t<HM?1:Math.max(0,1-Math.max(0,t-HM-MS)/8),y1=t<HM?2+(top-2)*(t-HM+2)/2:top;lightRay(B,cx,y1,k,COL)}
    for(let i=0;i<N;i++){const s=J.sl[i];if(!s||!s.H)continue;const D=dl(i),e=t-HM;
     if(i!==1&&e>=0&&e<D+2){/* 光が膜をつたって走る */const x=lerp(s1.c[0],s.c[0],Math.min(1,e/D));for(const dx of[-1,0,1])B.set(x+dx,FL+1,dx?COL[0]:COL[1],5)}
     const d=e-D;if(d<0||d>=MS+8)continue;const u=d<MS?1:1-(d-MS)/8;/* 届いた一匹：寒天が透けて光り、中の持ち物が黒い影になって浮かぶ */
     for(let y=Math.floor(s.c[1]-s.H);y<=FL;y++)for(let x=Math.floor(s.c[0]-s.W*1.25);x<=Math.ceil(s.c[0]+s.W*1.25);x++){if(x<0||x>=CW||y<0||y>=CH)continue;const q=y*CW+x,tg=B.t[q];if(!(d<MS||hsh(x,y)<u))continue;
      if(tg===1)B.c[q]=d<2?'#ffffff':(x+y)&1?COL[1]:COL[0];else if(tg===2)B.c[q]=B.c[q]===V.hl?COL[1]:'#14101c'}}},
   cap:'まほうは上から来る。頭上に細いすき間が開き、ひかりの一筋が、まん中の一匹へ落ちる。光は床の膜をつたって、前と奥の者へ走り、届いた順に、寒天が透けて水色に光り、中の持ち物（兜の面・さびた柄・くさりの輪）が黒い影になって浮かび上がる。光を受けた一匹は、ちぢんでから、ふくらんで震える。',
   why:'一つの体なので、一匹に落ちた光が、膜をつたって全部に回る（まほうは全体に当たる、のゲームのルールと同じ筋）。ふだんは濁って見えにくい中身が、光で初めてはっきり見える（よく見た人だけが気づく）。'})}
 /* 撃破：最後に倒した一匹がとどめを受け、膜へ溶けて沈む。群れは前の一匹から順に倒れるので、札は奥のいちばんうしろの一匹（ゲームと同じ。変更 T204。前はまん中の大きな一匹）。
    持ち物（さびた柄）はその一匹の所から床に残るが、膜がくらやみの側へ引いていくとき、いっしょに引きずられて、くらやみへ消える（倒れたものは、くらやみに拾われる） */
 const MT=[10,36],RT=[42,84];
 mv({f,ox,id:'sl_down',n:'撃破：膜へ溶け、膜ごとくらやみへ引いていく',bg,len:96,keys:[K(0,{}),K(96,{})],koDx:()=>Math.round(SLU[slNow()-1].dx*SPEC.slime.k),
  pp:(P,t)=>{const N=slNow(),U=N-1;Object.assign(P,slIdleP(t));P.slBead=-1;for(let i=0;i<4;i++)if(i!==U)P['slv'+i]=0;
   if(t<MT[0]){P['slq'+U]+=.5-.06*t;P['sll'+U]=.3;P['slx'+U]=t<4?((t&1)?1.2:-1.2):0}else{const u=easeIO((t-MT[0])/(MT[1]-MT[0]));P['slv'+U]=1-u;P['slq'+U]=lerp(.3,1.4,u)}
   const span=(SLU[N-1].dx-SLU[0].dx)*SPEC.slime.k+36;P.slF0=span*easeIO((t-RT[0])/(RT[1]-RT[0]))},
  fx:(B,J,t)=>{if(t<MT[1]-6)return;/* 床に残ったさびた柄：膜が引くのにつれて、奥へ引きずられていく */const k=SPEC.slime.k,home=J.c[0]+SLU[slNow()-1].dx*k,u=easeIO((t-RT[0]-4)/(RT[1]-RT[0]-4)),x0=Math.round(lerp(home-4,EXX+(SLU[slNow()-1].dx)*k+26,u)),y=FL-1;
   if(x0>CW-2)return;const fade=u>.75?(1-u)/.25:1;for(let i=0;i<10;i++){if(fade<1&&hsh(i,t)>fade)continue;const c=i<3?SLIRON[1]:i===3?SLRUST[2]:i<8?SLRUST[1]:SLRUST[0];B.set(x0+i,y,c,4);if(i===3){B.set(x0+i,y-1,SLRUST[2],4);B.set(x0+i,y-2,SLRUST[1],4)}}},
  cap:'最後に倒した一匹（群れは前から順に倒れるので、たいていは奥のいちばんうしろの一匹）が、とどめで寒天をふるわせる。閃光のあと、寒天は床の膜へ溶けて沈み、その一匹の所に、さびた柄だけが床に残る。膜はくらやみの側（右）へ、するすると引いていき、さびた柄もいっしょに引きずられて、くらやみへ消える。',
  why:'倒れたものは、くらやみに拾われる（柱の法則）。溶かしていた持ち物は、ここで返されるのではなく、また拾われていく。金色のスライムの金のかけらは、くらやみが入れないので床に残る（対になる）。'});
}
slCards2();
SPEC['slime@w']=flashSpec('slime');SPEC['gslime@w']=flashSpec('gslime');/* やられの白い閃き */

/* ---------- 金色のスライム（確定のモーション） ---------- */
const GSI={gsx:0,gsy:0,gsu:0,gsq:0,gsln:0,gsff:0,gsfr:.38,gsfa:0,gsfy:0};
/* ブレイク：前の面の壁がくずれて、床へ平たく広がる。かけらを奥に抱えていられず、主人公の側へずるりと滑ってきて、横倒しになる（さらされる） */
const GSBRK=t=>Object.assign({},GSI,{gsx:14,gsq:.85+.06*Math.sin(t*.05),gsln:-.08+.04*Math.sin(t*.031),gsfr:-.42+.03*Math.sin(t*.04),gsfa:1.1,gsfy:-.08,gsshv:(t%70<6)?((t&1)?.6:-.6):0});
function gsCards2(){const f='gslime',ox=0,bg='def';
 /* 出現：くらやみの側（右）から、あわてて跳ねてくる。かけらは、くらやみから遠い側（前）に抱えている。立ち止まって、来たほうを振り返り、
    主人公に気づくと、びくりと低くなって、かけらを急いで奥（主人公から遠い側）へ移す */
 const HOP=[0,9,18,27,36],NO=56;/* 跳ねる数は四つ（「3」は門の数字なので使わない） */
 mv({f,ox,id:'gs_enter',n:'出現：くらやみから逃げてきて、主人公に気づく',bg,len:110,
  keys:[K(0,Object.assign({},GSI,{gsx:48,gsln:.25,gsfr:-.3})),K(36,Object.assign({},GSI,{gsx:0,gsln:.25,gsfr:-.3}),'out'),K(42,Object.assign({},GSI,{gsln:.38,gsfr:-.32,gsq:-.08})),K(NO-2,Object.assign({},GSI,{gsln:.38,gsfr:-.32,gsq:-.08})),
   K(NO+3,Object.assign({},GSI,{gsln:.34,gsq:-.3,gsfr:.1}),'out'),K(NO+10,Object.assign({},GSI,{gsln:.3,gsq:-.16,gsfr:.55}),'io'),K(NO+24,GSI,'io'),K(110,GSI)],
  pp:(P,t)=>{for(let i=0;i<4;i++){const a=HOP[i],b=HOP[i+1];if(t>=a&&t<b){const u=(t-a)/(b-a);P.gsy=Math.sin(u*Math.PI)*5;P.gsq=u<.15||u>.85?.3:-.2}}
   if(t>=NO&&t<NO+20)P.gsshv=(t&1)?.7*(1-(t-NO)/20):-.7*(1-(t-NO)/20);if(t>=NO+24)gsIdlePP(P,t-NO-24)},
  cap:'くらやみの側（右）から、小さく四度あわてて跳ねてくる。かけらは体の前のほう（くらやみから遠い側）に抱えている。立ち止まって、来たほうへ身をかたむけて振り返る。主人公に気づくと、びくりと背がのびて、うしろへ身を引いて震え、かけらを急いで体の奥（主人公から遠い側）へ移す。光らない。',
  why:'かけらは、いつも「こわいもの」から遠い側に抱える。くらやみから逃げてきたときは前に、主人公に気づいてからは奥に移る（よく見た人だけが気づく）。逃げるのは、かけらを取られないため。'});
 /* ひまなとき：うしろ（かけらの側）へ身をかたむけ、中のかけらを、その場でゆっくり一回転させて確かめる。確かめ終わると、小さく満足げに震える */
 mv({f,ox,id:'gs_bored',n:'ひまなとき：中のかけらを回して確かめる',bg,len:130,
  keys:[K(0,GSI),K(16,Object.assign({},GSI,{gsln:.22,gsq:-.12,gsfy:.06}),'io'),K(84,Object.assign({},GSI,{gsln:.22,gsq:-.12,gsfy:.06,gsfa:TAU}),'io'),K(96,Object.assign({},GSI,{gsfa:TAU}),'io'),K(130,Object.assign({},GSI,{gsfa:TAU}))],
  pp:(P,t)=>{if(t>=96&&t<110)P.gsq+=.14*Math.sin((t-96)/14*Math.PI*3)*(1-(t-96)/14);if(t<4||t>=110)P.gsshv=(t%9<2)?((t>>1)%2?.5:-.5):0},
  cap:'うしろ（かけらの側）へ少し身をかたむけ、背をのばす。中のかけらを、その場でゆっくり一回転させて、確かめる。確かめ終わると、背を戻して、小さく満足げに震える。光らない。',
  why:'かけらは、取られないように抱えている宝物。構え（少し退いて、かけらを奥へ寄せ、前の面を平らな壁にして低くつぶれる）とは、背が高いこと、前の面が丸いこと、かけらが回ることで、取り違えない。'});
 /* パリィされ（大だけ。一撃の技）：平らな前の面が刃にべたりと張りつき、はね返される。かけらは衝撃で前へずれ、すぐ奥へ引きもどされる。高い弧で、もとの所より遠くへ落ちる */
 const kitG=()=>({gsq:-.45,gsln:.5,gsff:.3,gsfr:.05,gsu:1});
 const gpPP=brk=>(P,t,Hc,stop)=>{const e=t-Hc[0]-stop;if(e<0)return;const O={};
  if(e<16){const u=e/16;Object.assign(O,{gsu:1-Math.sin(Math.min(1,u*1.4)*Math.PI/2),gsy:Math.sin(Math.PI*u)*12,gsx:5+9*easeIO(u),gsq:-.35,gsln:lerp(.5,.15,u),gsff:.3*(1-u),gsfr:lerp(.05,.72,easeIO(Math.min(1,e/6)))})}
  else Object.assign(O,{gsu:0,gsy:0,gsx:14,gsq:e<22?lerp(.9,.35,(e-16)/6):.35,gsln:0,gsff:0,gsfr:.6});
  const w=brk?(e<16?1:1-easeIO((e-16)/22)):(e<26?1:1-easeIO((e-26)/16));blendP(P,O,w)};
 const gpFX=(B,J,t,Hc,stop)=>{const V=GSV[J.P.tint]||GSV.n;slSplash(B,J.c[0],t-Hc[0]-stop-16,V,6)};
 parriedCard({id:'gs_pry',src:'gs_ram',n:'パリィされ：前の面が張りつき、遠くへはね返される（大）',kit:kitG,rx:[{kind:'b'}],pp:gpPP(false),fx:gpFX,
  cap:'平らな前の面が刃にべたりと張りついて、細く伸びる。かけらは衝撃で体の前のほうへずれるが、すぐ奥へ引きもどされる。高い弧で、もとの所より遠くへはね返されて落ち、つぶれてから、落ちつかない震えに戻る。光らない。',
  why:'一撃の技なので、パリィされは大だけ。攻撃した部位（前の面）が崩れる。かけらが前へずれて、すぐ奥へ戻るのは、取られまいとするから（よく見た人だけが気づく）。'});
 parriedCard({id:'gs_brk',src:'gs_ram',n:'ブレイク：平たくくずれ、かけらが主人公の側へ滑ってくる',len:200,kit:kitG,rx:[{kind:'b'}],pp:gpPP(true),fx:gpFX,brk:{at:16,P:GSBRK,star:J=>[J.c[0],Math.min(J.c[1],FL-8)-9]},
  cap:'はね返されて落ちたまま、起き上がれずに、床へ平たくくずれる。かけらを奥に抱えていられず、主人公の側へずるりと滑ってきて、横倒しになる。ときどき、かけらを奥へ戻そうとして小さく震えるが、戻せない。頭の上を、うすい青の星が回る。',
  why:'いつも主人公から遠い側に抱えている金のかけらが、主人公の側へ出てくる＝いま斬れ。構え（かけらを奥へ寄せ、前の面を平らな壁にする）とは、かけらの位置が逆なので、取り違えない。'});
 recoverCard({id:'gs_rec',f,ox,bg,n:'ブレイク：斬られて、かけらを奥へひったくる',P:GSBRK,idle:()=>Object.assign({},GSI,{gsx:14}),snap:6,star:J=>[J.c[0],Math.min(J.c[1],FL-8)-9],
  react:(P,a,b)=>{const A=kb(a,6),Bk=kb(b,8),m=Math.max(A,Bk);P.gsq+=.25*A-.3*Bk;P.gsx+=1.5*A+2.5*Bk;P.gsln+=.2*m},
  after:(P,e)=>{if(e>=16){const u=easeIO((e-16)/30);P.gsx=lerp(14,0,u)}if(e>=46)gsIdlePP(P,e-46)},
  cap:'平たくくずれたまま斬られる。二太刀目のあと、かけらを一気に体の奥へひったくり、体を起こして、少し行き過ぎて戻る。それから、落ちつかずに震えながら、もとの所へにじり寄る。',
  why:'立て直して最初にするのは、かけらを主人公から遠い側へ戻すこと（逃げる理由はかけら）。'});
 /* やられ：斬られて、へこみ、うしろへ押される。斬られた所から、外の寒天の濁り（暗い点）がこぼれる。かけらは、さらに奥へ引っこむ */
 hurtMove(f,'gs_hurt',{react:(P,a,b)=>{const A=kb(a,6),Bk=kb(b,9),m=Math.max(A,Bk);P.gsq=(P.gsq||0)+.4*A-.4*Bk;P.gsln=(P.gsln||0)+.3*m;P.gsx=(P.gsx||0)+2*A+3.5*Bk;P.gsfr=(P.gsfr==null?.38:P.gsfr)+.18*m},
  fx:(B,J,t,a,b,hp)=>{const V=GSV[J.P.tint]||GSV.n,C=['#0c0614',mix(V.gel[1],'#0c0614',.35),V.gel[3]];ooze(B,hp,a,6,C);ooze(B,[hp[0],hp[1]-2],b,9,C)},
  cap:'斬られると、寒天がへこんで、うしろへ押される。二太刀目で下から斬り上げられ、細く伸びてから戻る。斬られた所から、寒天のしずくと、外の濁り（細かな暗い点）がこぼれる。かけらは、さらに奥へ引っこむ。光らない。',
  why:'こぼれるのは、くらやみの濁り（外の寒天は、くらやみにのまれかけている）。かけらのまわりの澄んだ所からは、何もこぼれない。'});
 /* 撃破：とどめで寒天がふるえ、閃光。外の寒天は床に平たく溶けて消えていくが、かけらと、そのまわりの澄んだ寒天だけは、小さな丸として床に残る。
    床をはってくる暗い点（くらやみ）は、その丸のふちで止まる */
 mv({f,ox,id:'gs_down',n:'撃破：寒天が溶け、かけらのまわりだけが残る',bg,len:96,
  keys:[K(0,Object.assign({},GSI,{gsq:.45,gsln:.3,gsx:1})),K(8,Object.assign({},GSI,{gsq:.2,gsln:.25,gsx:2})),K(36,Object.assign({},GSI,{gsq:2.6,gsln:0,gsx:2,gsfr:.3,gsfy:-.2}),'out'),K(96,Object.assign({},GSI,{gsq:2.8,gsx:2,gsfr:.3,gsfy:-.2}))],
  pp:(P,t)=>{if(t<8)P.gsshv=(t&1)?1:-1;P.gsfade=t<34?0:Math.min(1,(t-34)/26)},
  fx:(B,J,t)=>{const d=t-56;if(d<0)return;/* 床をはってくる暗い点。かけらのまわりの丸のふちで止まる */const s=J.shard,stop=s[0]+7;for(let i=0;i<9;i++){const h=hsh(i,23),x=Math.max(stop+h*3,CW+4-d*(1.1+h*.8)-i*3),y=FL-(i%3===0?1:0);if(x<CW)B.set(x,y,i%2?'#0c0614':'#22142e',5)}},
  cap:'とどめで寒天がふるえ、閃光。寒天は床に平たく溶けて、ゆっくり消えていく。かけらと、そのまわりの澄んだ寒天だけは、小さな丸として床に残る。床をはってくる暗い点（くらやみ）は、その丸のふちで止まり、中へは入れない。',
  why:'封印の金のまわりだけは、くらやみが入れない。群れの持ち物は膜ごとくらやみへ引かれていくが、金のかけらは床に残る（対になる。よく見た人だけが気づく）。'});
}
gsCards2();
/* 逃げる（3ターン目）。いままでは動きがなく、点滅して消えるだけだった */
mv({f:'gslime',ox:0,id:'gs_flee',n:'逃げる：かけらを抱えて跳ねて去り、一度だけ振り返る',bg:'def',len:GS_FLEE_LEN,keys:[K(0,{}),K(GS_FLEE_LEN,{})],pp:(P,t)=>Object.assign(P,gsFleePose(t)),
 cap:'身をすくめ、かけらを体の奥（くらやみの側）へ寄せて、目をぎゅっとつぶる。くらやみの側（右）へ、四度大きく跳ねて去る。二度目の跳ねで、一度だけ主人公のほうを振り返る。光らない。',
 why:'逃げるのは、かけらを取られないため。くらやみの側へ戻っても、封印の金のまわりにはくらやみが入れないので、この一匹だけは平気でいられる。振り返るのは、また会える余韻（お得な敵は、逃げられたくやしさごと印象に残る）。'});
/* 案ごとの表情と動き（gsFace・gsDownLook・gsDropFx）を、資料集の技にもかける */
{const W0=(id,kind)=>{const M=MV.find(m=>m.id===id);if(!M)return;const p0=M.pp;M.pp=(P,t)=>{if(p0)p0(P,t);if(kind==='down')gsDownLook(P,t);else gsFace(kind,t,P)}};
 W0('gs_enter','enter');W0('gs_bored','bored');W0('gs_ram','atk');W0('gs_pry','pry');W0('gs_brk','brk');W0('gs_rec','rec');W0('gs_hurt','hurt');W0('gs_down','down');
 const D=MV.find(m=>m.id==='gs_down'),f0=D.fx;D.fx=(B,J,t,S,M)=>{f0(B,J,t,S,M);gsDropFx(B,J,t,NEAR,FL)}}
MOVES_OF.slime=['sl_idle','sl_bored','sl_jump'];MOVES_OF.gslime=['gs_idle','gs_bored','gs_ram'];
Object.assign(MCAT_ENTER,{slime:['sl_enter'],gslime:['gs_enter']});Object.assign(MCAT_DOWN,{slime:['sl_down'],gslime:['gs_down','gs_flee']});Object.assign(MCAT_HURT,{slime:['sl_hurt','sl_mhurt'],gslime:['gs_hurt']});
Object.assign(MCAT_PARRY,{slime:['sl_pry'],gslime:['gs_pry']});Object.assign(MCAT_BREAK,{slime:['sl_brk','sl_rec'],gslime:['gs_brk','gs_rec']});
FORMS.push({key:'slime',ttl:'スライムの群れ',en:'ONE BODY, MANY MOUTHS · モブ',stage:[],sox:48,vt:'SLV',old:'slime',vnote:'覚悟の段は、くらやみに拾われたものが、さらにのまれていく段階。赤い段から、あとから倒れた者を溶かしている小さな一匹が、いちばんうしろに増える（いまのゲームの数と同じ）。黒い段で、中の持ち物が溶けかけて点が抜け、床の膜は黒い糸になって、一匹ずつの底へのぼる（もう、くらやみだけでつないでいる）。紫の段で、まん中の一匹の寒天の中に、目が一つ浮く（ほかの敵の三つ目と同じ色）。',
 variants:[['n','くすんだオリーブ。三匹'],['r','赤い寒天。四匹め（金具と革ひも）'],['k','黒い寒天。中身が溶けかけ、膜が黒い糸に'],['v','紫の寒天。中に目が一つ']],
 lore:'倒れた者を溶かすもの。何匹にも見えるが、床にうすく広がった膜でつながった一つの体で、動こうとする気配は膜をつたって奥から来る。だから一匹ずつ順に飛びかかり、まほうの光は膜をつたって全部に回る。',
 parts:[['濁った寒天','くすんだオリーブ。鈍い照り返しと、透けて見える中身で柔らかさを見せる。光らない'],['中に浮かぶ持ち物','兜の面・さびた柄・くさりの輪（覚悟2から金具と革ひも）。溶かしかけ'],['兜の面の目の穴','いちばん前の一匹の「目」に見えるもの。目は持たない'],['床の膜','家から家へ、とぎれとぎれに。奥のはしは暗がりへ消える。一つの体'],['膜をつたう粒','動こうとする気配。届いた一匹が、深くつぶれて構える'],['体の前の上のふち','ぶつかる所。合図はここに出る']],
 pal:[['#444f22','寒天（くすんだオリーブ）','かいふくの緑・毒キノコの青緑・コウモリの灰と分ける'],['#76804c','照り返し','合図の白よりずっと暗い'],['#5a4232','さびた鉄','寒天ごしに、体の色へ寄せる'],['#343c1e','床の膜','光らない']]});
FORMS.push({key:'gslime',ttl:'金色のスライム',en:'THE ONE THAT KEPT THE GOLD · モブ',stage:[],sox:56,vt:'GSV',old:'gslime',vnote:'外の寒天は覚悟の色にのまれていくが、かけらのまわりだけは、どの段でも濁りのない金茶のまま残る（封印の金のまわりに、くらやみは入れない）。段が深いほど、そのまわりへ外の色が迫る。黒い段で、外から黒い糸がかけらへのびて、澄んだ輪のふちでとまる。紫の段で、外の濁りの中に目が一つ開き、かけらを見ている。かけらの金は、どの段でも変えない。',
 variants:[['n','金茶の寒天'],['r','外が赤い。かけらのまわりは金茶'],['k','外が黒い。黒い糸が輪のふちでとまる'],['v','外が紫。目がかけらを見ている']],
 lore:'ぬしの金のかけら（門の封印の金）を飲みこんだ一匹。封印の金のまわりだけは、くらやみが入れない。だから拾われきらず、群れの膜にもつながれない。逃げるのは、かけらを取られないため。くらやみの濁りは外の皮にしか届かず、中身はまだ自分のままの、この階でただ一匹の生きもの。だから自分の目を持ち、まばたきし、こわがり、倒されると皮だけがはがれて小さな中身が残る（2026-12-17 Ibuki「案A 澄んだ金の子」で確定。比べた案は v2/gscmp.html）。',
 parts:[['金のかけら','封印の輪のふちが欠けた、弓なりのかけら。外のふちに印の切れはしが一つ。合図の金よりずっと暗い'],['澄んだ金の中身','くらやみの入れない所。光が透けて下の奥ほど明るい（光らない）。覚悟が深いほど外の皮が厚くなり、狭まる'],['外の皮','体のふちにだけ残る、くらやみの濁り（暗い点）。撃破ではがれる'],['目','暗い粒が二つと、照り返しの一点。まばたき・ぎゅっとつむる・にっこり・びっくりで気持ちを見せる。黄色い目にしない（合図の金とまぎれる）。くらやみの目（覚悟4の一つ目）とは数も色も別'],['膜のない床','群れにつながれない。影だけが落ちる'],['平らな前の面','体当たりの構え。合図はここに出る']],
 pal:[['#8e6a26','中身（澄んだ金）','合図の金より、ずっと暗い'],['#a27c30','中身の底（光の透ける所）','光らない'],['#665022','外の皮（濁った金茶）','くらやみの濁り'],['#b8983e','かけらの金','鈍い封印の金。光らない'],['#1c1008','目','暗い粒'],['#e0cc96','照り返しの一点','合図の白より、ずっと暗い']]});
