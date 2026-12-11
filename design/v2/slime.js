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
function slShape(cx,by,W,H,lean,ph,air,ff,sk){sk=sk||0;const pts=[],N=26;
 for(let i=0;i<=N;i++){const a=Math.PI*2*i/N,s=Math.sin(a),c=Math.cos(a);let x,y;
  if(s>=0){x=cx+c*W*(1+.14*Math.pow(1-s,1.6))+(lean+sk)*H*.55*s*s;y=by-H*Math.pow(s,.7)*(1+.09*Math.sin(3*a+ph)+.05*Math.sin(5*a+ph*1.7))}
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
function slOne(B,U,i,cx,base,st,V,t,k){const[W,H]=slWH(U.W*k,U.H*k,st.q||0),by=base-(st.y||0),air=Math.min(1,(st.y||0)/3);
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
function slFilm(B,x0,x1,oy,V,t){for(let x=Math.round(x0);x<=x1+16;x++){const f=x>x1?(x-x1)/16:0;if(((x*5+Math.floor(x/7))%4===0)||f>Math.abs(Math.sin(x*1.7)))continue;B.set(x,oy+1,f>.5?V.film[0]:V.film[1],5);if((x*3)%11===0&&f<.4)B.set(x,oy,V.film[0],5)}}
function slThreads(B,homes,oy,t){for(const h of homes)for(const o of[-5,-1,3]){const x=h+o+(o%2);for(let j=0;j<3+((o+7)%3);j++)B.set(x+Math.round(Math.sin(t*.05+o+j*.7)*.6),oy-j,j%2?'#22142e':'#0c0614',5)}}
function slimeFig(B,ox,oy,S,P0,T){const P=Object.assign({},PDEF,S.pose||{},P0||{}),k=S.k,V=SLV[P.tint]||SLV.n,t=T||0,N=P.slN||V.num;
 const homes=SLU.slice(0,N).map(U=>ox+U.dx*k),lastX=homes[homes.length-1];
 slFilm(B,homes[0]-6,lastX+4,oy,V,t);if(V.thread)slThreads(B,homes,oy,t);
 /* 膜をつたう気配の粒：奥のはしから、次に動く一匹へ */
 if(P.slBead>=0&&P.slBead<=1){const to=homes[Math.min(N-1,P.slBeadTo||0)],x=lerp(lastX+18,to,P.slBead);B.set(x,oy+1,V.bead,5);B.set(x+1,oy+1,V.bead,5);B.set(x,oy,V.film[1],5)}
 const J={k,c:[ox,oy-8],sl:[],tip:null,front:null,P};const order=[];for(let i=N-1;i>=0;i--)order.push(i);
 /* 飛んでいる一匹は、いちばん手前に描く */
 order.sort((a,b)=>((P['slu'+a]||0)>0)-((P['slu'+b]||0)>0));
 for(const i of order){const U=SLU[i],u=P['slu'+i]||0,r=P['slr'+i]||0,q=P['slq'+i]||0,ln=P['sll'+i]||0;
  const[Wq]=slWH(U.W*k,U.H*k,q),home=homes[i],tgt=NEAR+3+Wq*1.16;
  let cx=home,y=0;if(u>0){const e=u*u*(3-2*u);cx=lerp(home,tgt,e);y=Math.sin(Math.PI*Math.min(1,u))*(6+(home-tgt)*.16)}
  if(r>0){cx=lerp(tgt,home,r);y=Math.sin(Math.PI*r)*7}
  J.sl[i]=slOne(B,U,i,cx+(P.x||0)*k,oy,{q,ln,y},V,t+i*17,k)}
 J.tip=J.sl[0].cue;J.front=J.sl[0].front;J.hdF=J.sl[0].cue;return J}
SPEC.slime={name:'スライムの群れ',k:1.3,hk:1,lk:1,tk:1,pal:PAL.guard,w:{len:0},pose:{},tintable:true,draw:(B,ox,oy,S,P,T)=>slimeFig(B,ox,oy,S,P,T)};

/* ---------- 金色のスライム ---------- */
const GSV={
 n:{lbl:'覚悟1 ふつう',name:'金色のスライム',gel:['#2c200c','#4a3818','#665022','#806a36'],deep:'#3c2e14',hl:'#9e8a58',cz:1.0,thread:0,eye:0},
 r:{lbl:'覚悟2 赤い',name:'赤い金色のスライム',gel:['#260c12','#44182a','#62262e','#7a3640'],deep:'#3a141a',hl:'#8e5058',cz:.8,thread:0,eye:0},
 k:{lbl:'覚悟3 黒い',name:'黒い金色のスライム',gel:['#0e100c','#1a1e14','#282e1e','#383f2c'],deep:'#14170e',hl:'#4e5640',cz:.66,thread:1,eye:0},
 v:{lbl:'覚悟4 紫の',name:'紫の金色のスライム',gel:['#160f22','#281e3c','#3a2e54','#4e406a'],deep:'#1e1630',hl:'#685a84',cz:.56,thread:1,eye:1}};
const GSNEAR=['#4a3818','#665022','#806a36'],GSGOLD=['#6a521c','#957a32','#b8983e']/* 封印の金：鈍い。合図の金（#ffd040）より、ずっと暗い */;
/* 金のかけら：封印の輪のふちが欠けた、弓なりのかけら。外のふちに、封印の印の切れはしが一つ */
function gsShard(B,p0,a){/* 弓のまん中が p0 に来るように、輪の中心をとる */const p=[p0[0]-Math.cos(a)*4.6,p0[1]-Math.sin(a)*4.6],ok=(x,y)=>{const t=B.tag(Math.round(x),Math.round(y));return t===1||t===2};
 for(let s=-.8;s<=.8;s+=.08){if(Math.abs(s-.28)<.05)continue;/* 欠け：封印の輪のふちの切れ目 */for(const d of[0,-1,-2]){const r=5.4+d,x=p[0]+Math.cos(a+s)*r,y=p[1]+Math.sin(a+s)*r,c=d===-2?'#3a2c12':Math.abs(s)>.68?GSGOLD[0]:d?GSGOLD[1]:GSGOLD[2];if(ok(x,y))B.set(x,y,c,2)}}/* 内がわの暗いすじ：寒天ごしに見える、かけらの厚み */
 {const x=p[0]+Math.cos(a-.2)*6.6,y=p[1]+Math.sin(a-.2)*6.6;if(ok(x,y))B.set(x,y,GSGOLD[1],2)}/* 印の切れはし（外のふちに一つ） */}
function gslimeFig(B,ox,oy,S,P0,T){const P=Object.assign({},PDEF,S.pose||{},P0||{}),k=S.k,V=GSV[P.tint]||GSV.n,t=T||0;
 const q=P.gsq||0,ln=P.gsln||0,ff=P.gsff||0,u=P.gsu||0,[W,H]=slWH(9*k,11.4*k,q),fx=1.14-.4*ff;
 const home=ox+(P.gsx||0)*k,tgt=NEAR+4+W*fx;let cx=u>0?lerp(home,tgt,u*u*(3-2*u)):home,lift=(P.gsy||0)+(u>0&&u<1?Math.sin(Math.PI*u)*3:0);
 cx+=(P.gsshv||0);const by=oy-lift,air=Math.min(1,lift/3);
 /* 床の影：膜はない（群れにつながれない）。体の下に、ただの暗い影だけ */
 for(let x=-Math.round(W);x<=Math.round(W);x++)if(Math.abs(x)<W-1||x%2)B.set(cx+x,oy+1,'#15131b',5);
 const T2=new Buf(B.w,B.h);T2.poly(slShape(cx,by,W,H,ln,1.3,air,ff,.1),V.gel[2],V.gel[3],V.gel[1],1);
 slIn(T2,slShape(cx+W*.1,by-H*.02,W*.66,H*.44,ln*.6,2.6,air,ff*.6,.06),V.deep);
 /* かけらは、いつも体の奥（主人公から遠い側）に抱える */
 const fr=P.gsfr!=null?P.gsfr:.34,fp=[cx+(fr+Math.sin(t*.029)*.04)*W,by-H*(.48+Math.sin(t*.021)*.04)],fa=-2.3+Math.sin(t*.013)*.2;
 /* 外の寒天には、くらやみの濁り（細かな暗い点）がある。かけらのまわりだけ、濁りが入らず澄んでいる。覚悟が深いほど、その輪は狭い */
 const R=V.cz*Math.min(W,H)*.85,zone=(x,y)=>Math.hypot(x+.5-fp[0],y+.5-fp[1])/R+.1*Math.sin(Math.atan2(y-fp[1],x-fp[0])*3+1.3);
 for(let y=0;y<T2.h;y++)for(let x=0;x<T2.w;x++){if(T2.t[y*T2.w+x]!==1)continue;const d=zone(x,y);
  if(d<1)T2.set(x,y,d<.35?GSNEAR[2]:GSNEAR[1],1);else if(((x*7+y*13+(x>>2))%6===0))T2.set(x,y,mix(V.gel[1],'#0c0614',.35),1)}
 if(V.thread){/* 黒い段から：外から黒い糸がかけらへのびて、澄んだ輪のふちでとまる */for(const a0 of[.7,2.6,-.5]){for(let j=0;j<7;j++){const r=R*1.05+j*1.1,x=fp[0]+Math.cos(a0+Math.sin(t*.04+j)*.07)*r,y=fp[1]+Math.sin(a0)*r;if(T2.tag(Math.round(x),Math.round(y))===1)T2.set(x,y,j%2?'#22142e':'#0c0614',1)}}}
 gsShard(T2,fp,fa);
 if(V.eye){/* 紫の段：外の濁りの中に目が一つ開き、かけらを見ている */const e=[fp[0]-R-2,fp[1]-1];if(T2.tag(Math.round(e[0]),Math.round(e[1]))===1){T2.set(e[0],e[1],'#7a3a50',2);T2.set(e[0]+1,e[1],'#7a3a50',2)}}
 for(let a=.6;a<.84;a+=.05){const s=Math.sin(a*Math.PI),c=Math.cos(a*Math.PI),x=cx+c*W*.86+(ln+.1)*H*.5*s*s,y=by-H*.8*Math.pow(s,.7);if(Math.round(a*100)%8!==0&&T2.tag(Math.round(x),Math.round(y))===1)T2.set(x,y,V.hl,2)}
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
function slJumpMove(id,n,cap,why){const D={3:slJumpData(3),4:slJumpData(4)},cur=()=>D[slNow()];
 const M=mv({f:'slime',ox:-2,id,n,bg:'def',
  pp:(P,t)=>{const{N,C,H}=cur();P.slN=N;slIdlePP(P,t+9,N);P.slBead=-1;
   /* 気配の粒：奥のはしから、次の一匹へ（その一匹が深くつぶれる直前に届く） */
   for(let i=0;i<N;i++){const b0=C[i]-16,b1=C[i]-8;if(t>=b0&&t<b1){P.slBead=(t-b0)/(b1-b0);P.slBeadTo=i}}
   for(let i=0;i<N;i++){const ready=t>=2+i*2&&t<H[i]+30;/* 群れの全員が身を低くして前へかたむく＝来る数 */const e=Math.min(1,Math.max(0,(t-2-i*2)/6));slJumpState(P,i,t,C[i],H[i],ready&&e>=1);if(ready&&e<1){P['slq'+i]+=.22*e;P['sll'+i]=-.14*e}}},
  fx:(B,J,t)=>{for(const h of cur().H){const d=t-h;if(d>=0&&d<6){/* つぶれた拍子に、寒天のしずくが前へ散る（光らない） */for(let j=0;j<4;j++){const x=NEAR+4-j*2-d*.8,y=FL-3-((j*5)%4)-d*(j%2?.6:.2)+d*d*.08;B.set(x,y,j%2?'#3a4422':'#56602e',5)}}}},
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
/* 金色：立ち。かけらを奥に抱え、落ちつかずに小さく震える。ときどき、うしろ（逃げ道）へ身をかたむけて、退く */
const gsIdlePP=(P,t)=>{const T0=t%110;P.gsq=Math.sin(t*.13)*.06;P.gsshv=(t%9<2)?((t>>1)%2?.5:-.5):0;P.gsfr=.38;
 if(T0>=60&&T0<92){const v=(T0-60)/32,e=Math.sin(v*Math.PI);P.gsln=.32*e;P.gsx=2.2*e;P.gsfr=.38+.12*e}else{P.gsln=0;P.gsx=0}};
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
MOVES_OF.slime=['sl_idle','sl_jump'];MOVES_OF.gslime=['gs_idle','gs_ram'];
FORMS.push({key:'slime',ttl:'スライムの群れ',en:'ONE BODY, MANY MOUTHS · モブ',stage:[],sox:48,vt:'SLV',old:'slime',vnote:'覚悟の段は、くらやみに拾われたものが、さらにのまれていく段階。赤い段から、あとから倒れた者を溶かしている小さな一匹が、いちばんうしろに増える（いまのゲームの数と同じ）。黒い段で、中の持ち物が溶けかけて点が抜け、床の膜は黒い糸になって、一匹ずつの底へのぼる（もう、くらやみだけでつないでいる）。紫の段で、まん中の一匹の寒天の中に、目が一つ浮く（ほかの敵の三つ目と同じ色）。',
 variants:[['n','くすんだオリーブ。三匹'],['r','赤い寒天。四匹め（金具と革ひも）'],['k','黒い寒天。中身が溶けかけ、膜が黒い糸に'],['v','紫の寒天。中に目が一つ']],
 lore:'倒れた者を溶かすもの。何匹にも見えるが、床にうすく広がった膜でつながった一つの体で、動こうとする気配は膜をつたって奥から来る。だから一匹ずつ順に飛びかかり、まほうの光は膜をつたって全部に回る。',
 parts:[['濁った寒天','くすんだオリーブ。鈍い照り返しと、透けて見える中身で柔らかさを見せる。光らない'],['中に浮かぶ持ち物','兜の面・さびた柄・くさりの輪（覚悟2から金具と革ひも）。溶かしかけ'],['兜の面の目の穴','いちばん前の一匹の「目」に見えるもの。目は持たない'],['床の膜','家から家へ、とぎれとぎれに。奥のはしは暗がりへ消える。一つの体'],['膜をつたう粒','動こうとする気配。届いた一匹が、深くつぶれて構える'],['体の前の上のふち','ぶつかる所。合図はここに出る']],
 pal:[['#444f22','寒天（くすんだオリーブ）','かいふくの緑・毒キノコの青緑・コウモリの灰と分ける'],['#76804c','照り返し','合図の白よりずっと暗い'],['#5a4232','さびた鉄','寒天ごしに、体の色へ寄せる'],['#343c1e','床の膜','光らない']]});
FORMS.push({key:'gslime',ttl:'金色のスライム',en:'THE ONE THAT KEPT THE GOLD · モブ',stage:[],sox:56,vt:'GSV',old:'gslime',vnote:'外の寒天は覚悟の色にのまれていくが、かけらのまわりだけは、どの段でも濁りのない金茶のまま残る（封印の金のまわりに、くらやみは入れない）。段が深いほど、そのまわりへ外の色が迫る。黒い段で、外から黒い糸がかけらへのびて、澄んだ輪のふちでとまる。紫の段で、外の濁りの中に目が一つ開き、かけらを見ている。かけらの金は、どの段でも変えない。',
 variants:[['n','金茶の寒天'],['r','外が赤い。かけらのまわりは金茶'],['k','外が黒い。黒い糸が輪のふちでとまる'],['v','外が紫。目がかけらを見ている']],
 lore:'ぬしの金のかけら（門の封印の金）を飲みこんだ一匹。封印の金のまわりだけは、くらやみが入れない。だから拾われきらず、群れの膜にもつながれない。逃げるのは、かけらを取られないため。',
 parts:[['金のかけら','封印の輪のふちが欠けた、弓なりのかけら。外のふちに印の切れはしが一つ。合図の金よりずっと暗い'],['かけらのまわりの澄んだ寒天','くらやみが入れない所。覚悟が深いほど狭まる'],['膜のない床','群れにつながれない。影だけが落ちる'],['平らな前の面','体当たりの構え。合図はここに出る']],
 pal:[['#665022','寒天（濁った金茶）','合図の金より暗い'],['#b8983e','かけらの金','鈍い封印の金。光らない'],['#806a36','照り返し','光らない']]});
