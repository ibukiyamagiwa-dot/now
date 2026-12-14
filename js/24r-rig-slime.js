/* ===== 骨組み：スライムの群れ・金色のスライム（design/v2/slime.js。T160）。
   共有の部分（Buf・PDEF・lerp・mixC など）と入口（render・on・tip など）は js/24r-rig.js。ここの名前は、ほかの骨組みのファイルと一つの入れ物（RIG の中）を分けあう（RIG.def）。
   ほかの骨組みのファイルの名前も使えるが、使うときはそのファイルの名前を grep で引く。 ===== */
RIG.def('slime',function(){
 /* ---- スライムの群れ・金色のスライム（T077）：design/v2/slime.js の SLV・色・SLU・slWH・slShape・slIn・slPx・slInner・slOne・slFilm・slThreads・slimeFig、
   GSV・GSNEAR・GSGOLD・gsShard・gslimeFig、slIdlePP・gsIdlePP をそのまま移したもの（下の「資料集から」の間。直すときは資料集を先に直して写し直す）。
   群れは、膜でつながった一つの体。くすんだオリーブの濁った寒天に、溶かしかけの持ち物が透ける。金色は膜につながれず、影だけ。どれも光らない。
   いまの緑（#4fae6a）・金（#e8c040）と黄色い目（EYE.slime）は使わない。資料集どおり、群れは k=1.3・金色は k=1.25 で、ゲームの拡大はかけない（nat）。
   覚悟の段は SLV・GSV の寒天の色そのもので出すので、ゲームの段の色（nCol の tint）は重ねない。
   ちがうのは、姿勢の入れ物の名前 P を Q にしたこと、mix を mixC に、hsh を slH に、Buf の blit を slBlit にしたこと、主人公の手前（資料集の NEAR）を S.near で渡すこと、
   群れは、立っている一匹（Q.slA。ゲームの残り。前の一匹から倒れる）だけを描くこと（台帳の P とぶつけない。CLAUDE.md の決まり⑤） ---- */
 const slH=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
 /* 別の入れ物に描いた一匹を重ねる（資料集の Buf.blit） */
 const slBlit=(B,S)=>{for(let i=0;i<S.c.length;i++){if(!S.c[i])continue;B.set(i%S.w,(i/S.w)|0,S.c[i],S.t[i])}};
 /* ---- 資料集から（design/v2/slime.js） ---- */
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
 function slPx(B,x,y,c,gel,f,melt,seed){if(melt&&((Math.round(x)*7+Math.round(y)*3+seed)%3===0))return;const i=Math.round(y)*B.w+Math.round(x);if(x<0||y<0||x>=B.w||y>=B.h||(B.t[i]!==1&&B.t[i]!==2))return;B.set(x,y,mixC(c,gel,f),2)}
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
  T.outline();slBlit(B,T);return{cue:[cx-W*.78+(st.ln||0)*H*.3,by-H*.72],c:[cx,by-H*.45],front:[cx-W*1.16,by-H*.3],W,H}}
 /* 床の膜：家から家へ、うすくとぎれとぎれに。奥のはしは、くらやみの側へ消えていく。黒い段から、膜は黒い糸になって体の底へのぼる */
 function slFilm(B,x0,x1,oy,V,t,cut){for(let x=Math.round(x0);x<=x1+16;x++){const f=x>x1?(x-x1)/16:0;if(((x*5+Math.floor(x/7))%4===0)||f>Math.abs(Math.sin(x*1.7)))continue;
   if(cut&&cut.w>0&&cut.at.some(m=>Math.abs(x-m)<cut.w))continue;/* ちぎれ目（ブレイク）：膜がくらやみの側のはしで切れている */B.set(x,oy+1,f>.5?V.film[0]:V.film[1],5);if((x*3)%11===0&&f<.4)B.set(x,oy,V.film[0],5)}
  if(cut&&cut.w>0)for(const m of cut.at){/* ちぎれた両はしは、少しめくれ上がる */B.set(m-cut.w-1,oy,V.film[1],5);B.set(m-cut.w,oy+1,V.film[1],5);B.set(m+cut.w+1,oy,V.film[0],5);B.set(m+cut.w,oy+1,V.film[0],5)}}
 function slThreads(B,homes,oy,t){for(const h of homes)for(const o of[-5,-1,3]){const x=h+o+(o%2);for(let j=0;j<3+((o+7)%3);j++)B.set(x+Math.round(Math.sin(t*.05+o+j*.7)*.6),oy-j,j%2?'#22142e':'#0c0614',5)}}
 function slimeFig(B,ox,oy,S,P0,T){const Q=Object.assign({},PDEF,S.pose||{},P0||{}),k=S.k,V=SLV[Q.tint]||SLV.n,t=T||0,N=Q.slN||V.num;
  const homes=SLU.slice(0,N).map(U=>ox+U.dx*k),A=Q.slA||homes.map((_,i)=>i)/* 立っている一匹（ゲームの残り。前から倒れる。T160） */,lastX=homes[A[A.length-1]];
  /* slF0：膜の前のはしを、奥（くらやみの側）へずらす（出現でのびてくる・撃破で引いていく） */
  const f0=homes[A[0]]-6+(Q.slF0||0),mids=[lastX+11];/* ちぎれ目は、膜が奥のくらやみへつながる所（一匹と一匹のあいだは、体どうしがふれていて見えない） */
  if(f0<lastX+20)slFilm(B,f0,lastX+4,oy,V,t,{w:(Q.slTear||0)*4,at:mids});if(V.thread)slThreads(B,A.map(i=>homes[i]).filter(h=>h>f0+4),oy,t);
  /* 膜をつたう気配の粒：奥のはしから、次に動く一匹へ */
  if(Q.slBead>=0&&Q.slBead<=1){const to=homes[Math.max(A[0],Math.min(N-1,Q.slBeadTo||0))],x=lerp(lastX+18,to,Q.slBead);B.set(x,oy+1,V.bead,5);B.set(x+1,oy+1,V.bead,5);B.set(x,oy,V.film[1],5)}
  const J={k,c:[ox,oy-8],sl:[],tip:null,front:null,P:Q};const order=[];for(let j=A.length-1;j>=0;j--)order.push(A[j]);
  /* 飛んでいる一匹は、いちばん手前に描く */
  order.sort((a,b)=>((Q['slu'+a]||0)>0)-((Q['slu'+b]||0)>0));
  for(const i of order){const U=SLU[i],u=Q['slu'+i]||0,r=Q['slr'+i]||0,q=Q['slq'+i]||0,ln=Q['sll'+i]||0;
   const[Wq]=slWH(U.W*k,U.H*k,q),home=homes[i],tgt=(S.near||0)+3+Wq*1.16;
   let cx=home,y=0;if(u>0){const e=u*u*(3-2*u);cx=lerp(home,tgt,e);y=Math.sin(Math.PI*Math.min(1,u))*(6+(home-tgt)*.16)}
   if(r>0){cx=lerp(tgt,home,r);y=Math.sin(Math.PI*r)*7}
   J.sl[i]=slOne(B,U,i,cx+((Q.x||0)+(Q['slx'+i]||0))*k,oy,{q,ln,y:y+(Q['sly'+i]||0),v:Q['slv'+i],w:Q['slw'+i]},V,t+i*17,k)}
  const F=J.sl[A[0]];J.tip=F.cue;J.front=F.front;J.hdF=F.cue;return J}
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
 function gslimeFig(B,ox,oy,S,P0,T){const Q=Object.assign({},PDEF,S.pose||{},P0||{}),k=S.k,V=GSV[Q.tint]||GSV.n,t=T||0;
  const q=Q.gsq||0,ln=Q.gsln||0,ff=Q.gsff||0,u=Q.gsu||0,[W,H]=slWH(9*k,11.4*k,q),fx=1.14-.4*ff;
  const home=ox+(Q.gsx||0)*k,tgt=(S.near||0)+4+W*fx;let cx=u>0?lerp(home,tgt,u*u*(3-2*u)):home,lift=(Q.gsy||0)+(u>0&&u<1?Math.sin(Math.PI*u)*3:0);
  cx+=(Q.gsshv||0);const by=oy-lift,air=Math.min(1,lift/3);
  /* 床の影：膜はない（群れにつながれない）。体の下に、ただの暗い影だけ */
  for(let x=-Math.round(W);x<=Math.round(W);x++)if(Math.abs(x)<W-1||x%2)B.set(cx+x,oy+1,'#15131b',5);
  const T2=new Buf(B.w,B.h);T2.poly(slShape(cx,by,W,H,ln,1.3,air,ff,.1),V.gel[2],V.gel[3],V.gel[1],1);
  slIn(T2,slShape(cx+W*.1,by-H*.02,W*.66,H*.44,ln*.6,2.6,air,ff*.6,.06),V.deep);
  /* かけらは、いつも体の奥（主人公から遠い側）に抱える */
  const fr=Q.gsfr!=null?Q.gsfr:.34,fp=[cx+(fr+Math.sin(t*.029)*.04)*W,Math.min(oy-3,by-H*(.48+(Q.gsfy||0)+Math.sin(t*.021)*.04))],fa=-2.3+Math.sin(t*.013)*.2+(Q.gsfa||0);
  /* 外の寒天には、くらやみの濁り（細かな暗い点）がある。かけらのまわりだけ、濁りが入らず澄んでいる。覚悟が深いほど、その輪は狭い */
  const R=V.cz*Math.min(W,H)*.85,zone=(x,y)=>Math.hypot(x+.5-fp[0],y+.5-fp[1])/R+.1*Math.sin(Math.atan2(y-fp[1],x-fp[0])*3+1.3);
  for(let y=0;y<T2.h;y++)for(let x=0;x<T2.w;x++){if(T2.t[y*T2.w+x]!==1)continue;const d=zone(x,y);
   if(d<1)T2.set(x,y,d<.35?GSNEAR[2]:GSNEAR[1],1);else if(((x*7+y*13+(x>>2))%6===0))T2.set(x,y,mixC(V.gel[1],'#0c0614',.35),1)}
  if(Q.gsfade>0){/* 撃破：外の寒天は溶けて消えていくが、かけらのまわりの澄んだ所だけは残る */const Rk=Math.max(R,4.6);for(let y=0;y<T2.h;y++)for(let x=0;x<T2.w;x++){const i=y*T2.w+x;if(!T2.t[i])continue;const d=Math.hypot(x+.5-fp[0],y+.5-fp[1])/Rk;if(d>=1&&slH(x,y)<Q.gsfade*1.15+(d-1)*.4){T2.c[i]=0;T2.t[i]=0}}}
  if(V.thread){/* 黒い段から：外から黒い糸がかけらへのびて、澄んだ輪のふちでとまる */for(const a0 of[.7,2.6,-.5]){for(let j=0;j<7;j++){const r=R*1.05+j*1.1,x=fp[0]+Math.cos(a0+Math.sin(t*.04+j)*.07)*r,y=fp[1]+Math.sin(a0)*r;if(T2.tag(Math.round(x),Math.round(y))===1)T2.set(x,y,j%2?'#22142e':'#0c0614',1)}}}
  gsShard(T2,fp,fa);
  if(V.eye){/* 紫の段：外の濁りの中に目が一つ開き、かけらを見ている */const e=[fp[0]-R-2,fp[1]-1];if(T2.tag(Math.round(e[0]),Math.round(e[1]))===1){T2.set(e[0],e[1],'#7a3a50',2);T2.set(e[0]+1,e[1],'#7a3a50',2)}}
  for(let a=.6;a<.84;a+=.05){const s=Math.sin(a*Math.PI),c=Math.cos(a*Math.PI),x=cx+c*W*.86+(ln+.1)*H*.5*s*s,y=by-H*.8*Math.pow(s,.7);if(Math.round(a*100)%8!==0&&T2.tag(Math.round(x),Math.round(y))===1)T2.set(x,y,V.hl,2)}
  T2.outline();slBlit(B,T2);
  const xf=cx-W*fx;return{k,c:[cx,by-H*.45],tip:[xf+(ff>.5?1:W*.3),by-H*(ff>.5?.42:.7)],front:[xf,by-H*.4],hdF:[xf,by-H*.5],shard:fp,P:Q}}
 const slIdlePP=(Q,t,N)=>{N=N||Q.slN||SLV[Q.tint||'n'].num;const T0=t%120,bead=T0<40?T0/40:-1;Q.slBead=bead;Q.slBeadTo=0;
  for(let i=0;i<4;i++){const U=SLU[i],per=[37,43,31,47][i];Q['slq'+i]=Math.sin(t*Math.PI*2/per+U.ph)*.08;
   if(bead>=0&&i<N){/* 粒が通りすぎる瞬間 */const last=N-1,pos=1-bead,at=last?i/last:0,d=Math.abs(pos-at);if(d<.12)Q['slq'+i]+=(.12-d)*2.2}}};
 const gsIdlePP=(Q,t)=>{const T0=t%110;Q.gsq=Math.sin(t*.13)*.06;Q.gsshv=(t%9<2)?((t>>1)%2?.5:-.5):0;Q.gsfr=.38;
  if(T0>=60&&T0<92){const v=(T0-60)/32,e=Math.sin(v*Math.PI);Q.gsln=.32*e;Q.gsx=2.2*e;Q.gsfr=.38+.12*e}else{Q.gsln=0;Q.gsx=0}};
 /* ---- 資料集から（ここまで） ---- */
 /* 床の膜は足元の一つ下の段（床の線）に描くので、キャンバスの下を2段あけ、絵を1段下げる（R.sdy＝−1） */
 const SLW=128,SLHH=48,SL_OX=0,SLFL=SLHH-2,SLS={k:1.3,pose:{},near:0};
 const GSW=64,GSHH=44,GSFL=GSHH-2,GSS={k:1.25,pose:{},near:0};
 const isSL=e=>!!e&&e.kind==='slime'&&e.key!=='gslime',isGS=e=>!!e&&e.kind==='slime'&&e.key==='gslime';
 /* 立っている数：ゲームの残り（e.uhp。覚悟1は三匹、覚悟2からは四匹）。倒れるのは前の一匹から（20-hero.js の uhp を前から削る） */
 const slAlive=e=>{const N=e.uhp?e.uhp.length:(SLV[e.tint||'n']||SLV.n).num,A=[];for(let i=0;i<N;i++)if(!e.uhp||e.uhp[i]>0)A.push(i);if(!A.length)A.push(N-1);return{N,A}};
 /* 立ち絵（sl_idle）：息は一匹ずつ周期がちがう。120Fごとに、気配の粒が奥から前へ膜をつたい、通りすぎる一匹ごとにふるっと震える */
 const slIdle=(t,N,A)=>{const Q={slN:N,slA:A,slTear:0,slF0:0};slIdlePP(Q,t,N);for(let i=0;i<4;i++){Q['sll'+i]=0;Q['slu'+i]=0;Q['slr'+i]=0;Q['slx'+i]=0;Q['sly'+i]=0}return Q};
 function slPose(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;const{N,A}=slAlive(e);R.key='idle';R.sdy=-1;R.posture=slIdle(t,N,A);return R.posture}
 /* 立ち絵（gs_idle）：かけらを奥に抱え、落ちつかずに小さく震える。110Fごとに、うしろへ身をかたむけて少し退く */
 /* 覚悟の段：ゲームは金色に段の色をつけない（e.tint なし。14-state.js の gold）。絵だけ、いまの覚悟から資料集の段（GSV）を引く。名前はいまのまま */
 const gsTint=e=>e.tint||(typeof G!=='undefined'&&G.K>=2&&typeof tintOf==='function'&&tintOf(G.K))||'n';
 function gsPose(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;const Q={};gsIdlePP(Q,t);R.key='idle';R.sdy=-1;R.posture=Q;return Q}
 /* ---- 登録（T132の形）。?new のときだけ（neu）。技は T161、パリィされ・ブレイク・やられは T162、出現・ひまなとき・撃破は T163 ----
    still：息は骨組みの slIdlePP・gsIdlePP で出すので、ゲームの揺れ（idle）をかけない。shw：−1＝ゲームの影を描かない（群れは床の膜、金色は自分の影を描く） */
 defKind({is:isSL,neu:true,nat:true,noTint:true,still:true,dy:true,
  size:[SLW,SLHH],posture:slPose,
  draw:(B,e,R,posture,t)=>slimeFig(B,(SLW>>1)+SL_OX,SLFL,SLS,Object.assign({tint:e.tint||'n'},posture),t),
  /* 合図の場所：いちばん前に立つ一匹の、体の前の上のふち（資料集の cue） */
  tip:(e,R,x,y)=>scr(R.J.tip,x,y,SLW,SLHH),star:(J,x,y)=>scr((J.sl.find(Boolean)||J).c,x,y,SLW,SLHH),
  shw:()=>-1});
 defKind({is:isGS,neu:true,nat:true,noTint:true,still:true,dy:true,
  size:[GSW,GSHH],posture:gsPose,
  draw:(B,e,R,posture,t)=>gslimeFig(B,GSW>>1,GSFL,GSS,Object.assign({tint:gsTint(e)},posture),t),
  /* 合図の場所：体の前の上のふち（体当たりでは平らな前の面。資料集の tip） */
  tip:(e,R,x,y)=>scr(R.J.tip,x,y,GSW,GSHH),star:(J,x,y)=>scr(J.c,x,y,GSW,GSHH),
  shw:()=>-1});
});
