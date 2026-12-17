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
 function slShape(cx,by,W,H,lean,ph,air,ff,sk,wb,tp){sk=sk||0;wb=wb==null?1:wb;tp=tp||0;const pts=[],N=26;
  for(let i=0;i<=N;i++){const a=Math.PI*2*i/N,s=Math.sin(a),c=Math.cos(a);let x,y;
   if(s>=0){x=cx+c*W*(1+.14*Math.pow(1-s,1.6))+(lean+sk)*H*.55*s*s;y=by-H*Math.pow(s,.7)*(1+wb*(.09*Math.sin(3*a+ph)+.05*Math.sin(5*a+ph*1.7)))-tp*H*.42*Math.pow(s,10)}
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
 /* 見た目の案（2026-12-17。Ibuki「ボーナスキャラなのに可愛げが一切ないの悲しいという意見が出た」「デザイン性など全てに意義意味を持たせること自体は変わらず 浮かないようにはして」。確認待ち）
    now＝いままで（顔なし・濁った金茶）／a＝澄んだ金の子（おすすめ）／b＝宝を抱えた小心者（色と形はいまのまま、顔と大きな動きだけ足す）／c＝金の雫（顔なし。しずくの形と、ぷるんとした動き）。
    2026-12-17 Ibuki が a を選んだ（ゲームは a だけ。ほかの案は比べた記録として、ここと比べるページに残す）。比べるページ：design/v2/gscmp.html */
 const GSLOOK='a'/* ゲーム：案A「澄んだ金の子」（2026-12-17 Ibuki が選んだ。T355 で ?gs= の切りかえを外した。資料集の写しの区画には、ほかの案の分も残る） */;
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
 function gslimeFig(B,ox,oy,S,P0,T){const Q=Object.assign({},PDEF,S.pose||{},P0||{}),k=S.k,V=GSV[Q.tint]||GSV.n,t=T||0,L=gsL();if(Q.gshide)return{k,c:[ox,oy-8],tip:[ox,oy-8],front:[ox,oy-8],hdF:[ox,oy-8],shard:[ox,oy-8],P:Q};
  const sz=Q.gssz==null?1:Q.gssz,q=Q.gsq||0,ln=Q.gsln||0,ff=Q.gsff||0,u=Q.gsu||0,[W,H]=slWH(9*k*sz,11.4*k*L.hk*sz,q),fx=1.14-.4*ff;
  const home=ox+(Q.gsx||0)*k,tgt=(S.near||0)+4+W*fx;let cx=u>0?lerp(home,tgt,u*u*(3-2*u)):home,lift=(Q.gsy||0)+(u>0&&u<1?Math.sin(Math.PI*u)*3:0);
  cx+=(Q.gsshv||0);const by=oy-lift,air=Math.min(1,lift/3);
  /* 床の影：膜はない（群れにつながれない）。体の下に、ただの暗い影だけ */
  for(let x=-Math.round(W);x<=Math.round(W);x++)if(Math.abs(x)<W-1||x%2)B.set(cx+x,oy+1,'#15131b',5);
  const T2=new Buf(B.w,B.h),sh=slShape(cx,by,W,H,ln,1.3,air,ff,.1,L.wb,L.tp*(1-ff));
  if(L.clear){T2.poly(sh,GSHN[1],GSHN[2],GSHN[0],1);/* 光が透けて、下の奥ほど明るい */slIn(T2,slShape(cx+W*.06,by-H*.02,W*.62,H*.4,ln*.6,2.6,air,ff*.6,.06,L.wb),GSHN[2]);slIn(T2,slShape(cx+W*.08,by,W*.4,H*.2,ln*.4,2.6,air,ff*.4,0,L.wb),GSHN[3])}
  else{T2.poly(sh,V.gel[2],V.gel[3],V.gel[1],1);slIn(T2,slShape(cx+W*.1,by-H*.02,W*.66,H*.44,ln*.6,2.6,air,ff*.6,.06,L.wb),V.deep)}
  /* かけらは、いつも体の奥（主人公から遠い側）に抱える */
  const fr=Q.gsfr!=null?Q.gsfr:.34,fp=[cx+(fr+Math.sin(t*.029)*.04)*W,Math.min(oy-3,by-H*(.48+(Q.gsfy||0)+Math.sin(t*.021)*.04))],fa=-2.3+Math.sin(t*.013)*.2+(Q.gsfa||0);
  /* 目の場所：主人公の側（前）の、背の下から四割ほど（おでこが広い）。gsel＝目をやる向き（＋でうしろ＝かけらのほう） */
  const ey=Math.round(by-H*.5),el=Math.round(Q.gsel||0),ex=[Math.round(cx-W*.68+ln*H*.3+ff*1.5)+el,Math.round(cx-W*.16+ln*H*.3+ff*1.5)+el],eyeOn=L.eye&&!Q.gsnoeye,nearEye=(x,y)=>eyeOn&&y>=ey-3&&y<=ey+4&&((x>=ex[0]-2&&x<=ex[0]+3)||(x>=ex[1]-2&&x<=ex[1]+3));
  /* 外の寒天には、くらやみの濁り（細かな暗い点）がある。かけらのまわりだけ、濁りが入らず澄んでいる。覚悟が深いほど、その輪は狭い。
     澄んだ金（a・c）では、封印の金が体じゅうを守っていて、濁りは外の皮にしか入れない（覚悟が深いほど皮が厚い） */
  const zc=L.clear?[lerp(cx,fp[0],.3),lerp(by-H*.5,fp[1],.3)]:fp,R=L.clear?V.cz*Math.max(W,H)*.88:V.cz*Math.min(W,H)*.85,zone=(x,y)=>Math.hypot(x+.5-zc[0],y+.5-zc[1])/R+.1*Math.sin(Math.atan2(y-zc[1],x-zc[0])*3+1.3);
  for(let y=0;y<T2.h;y++)for(let x=0;x<T2.w;x++){if(T2.t[y*T2.w+x]!==1)continue;const d=zone(x,y);
   if(L.clear){if(d>=1)T2.set(x,y,((x*7+y*13+(x>>2))%4===0)?mixC(V.gel[1],'#0c0614',.35):V.gel[2],1)}
   else if(d<1)T2.set(x,y,d<.35?GSNEAR[2]:GSNEAR[1],1);else if(((x*7+y*13+(x>>2))%6===0)&&!nearEye(x,y))T2.set(x,y,mixC(V.gel[1],'#0c0614',.35),1)}
  if(Q.gsfade>0){/* 撃破：外の寒天は溶けて消えていくが、かけらのまわりの澄んだ所だけは残る（澄んだ金では、濁った皮だけがはがれ落ちる） */const Rk=L.clear?R:Math.max(R,4.6);for(let y=0;y<T2.h;y++)for(let x=0;x<T2.w;x++){const i=y*T2.w+x;if(!T2.t[i])continue;const d=L.clear?zone(x,y):Math.hypot(x+.5-fp[0],y+.5-fp[1])/Rk;if(d>=1&&slH(x,y)<Q.gsfade*1.15+(d-1)*.4){T2.c[i]=0;T2.t[i]=0}}}
  if(V.thread){/* 黒い段から：外から黒い糸がかけらへのびて、澄んだ輪のふちでとまる */for(const a0 of[.7,2.6,-.5]){for(let j=0;j<7;j++){const r=R*1.05+j*1.1,x=zc[0]+Math.cos(a0+Math.sin(t*.04+j)*.07)*r,y=zc[1]+Math.sin(a0)*r;if(T2.tag(Math.round(x),Math.round(y))===1)T2.set(x,y,j%2?'#22142e':'#0c0614',1)}}}
  gsShard(T2,fp,fa);
  if(V.eye){/* 紫の段：外の濁りの中に目が一つ開き、かけらを見ている */const e=L.clear?[cx+W*.9,by-H*.3]:[fp[0]-R-2,fp[1]-1];if(T2.tag(Math.round(e[0]),Math.round(e[1]))===1){T2.set(e[0],e[1],'#7a3a50',2);T2.set(e[0]+1,e[1],'#7a3a50',2)}}
  const hl=L.clear?GSHL[0]:V.hl;for(let a=.6;a<.84;a+=.05){const s=Math.sin(a*Math.PI),c=Math.cos(a*Math.PI),x=cx+c*W*.86+(ln+.1)*H*.5*s*s,y=by-H*.8*Math.pow(s,.7);if(Math.round(a*100)%8!==0&&T2.tag(Math.round(x),Math.round(y))===1)T2.set(x,y,hl,2)}
  if(L.clear){/* 澄んだ寒天の照り返し：左上に小さな光の点（光らない。合図の白より、ずっと暗い） */const hx=Math.round(cx-W*.46+ln*H*.5),hy=Math.round(by-H*.74);if(T2.tag(hx,hy)===1){T2.set(hx,hy,GSHL[1],2);if(T2.tag(hx+1,hy-1)===1)T2.set(hx+1,hy-1,GSHL[0],2)}
   if(Q.gsgl>0&&Q.gsgl<1){/* 照り返しが、ぷるんと揺れた拍子に体の上をすべる */const a=lerp(.82,.2,Q.gsgl),s=Math.sin(a*Math.PI),c=Math.cos(a*Math.PI),x=cx+c*W*.7+ln*H*.4*s*s,y=by-H*.66*Math.pow(s,.7);if(T2.tag(Math.round(x),Math.round(y))===1)T2.set(x,y,GSHL[1],2)}}
  if(eyeOn){const e=Q.gse||'n';gsEye(T2,ex[0],ey,e,0);gsEye(T2,ex[1],ey,e,1);if(e==='w'){/* 口：小さな「お」 */const mx=Math.round((ex[0]+ex[1])/2)+1,my=Math.round(ey)+3;if(T2.tag(mx,my)===1)T2.set(mx,my,GSEYE[0],2)}}
  T2.outline();slBlit(B,T2);
  const xf=cx-W*fx;return{k,c:[cx,by-H*.45],tip:[xf+(ff>.5?1:W*.3),by-H*(ff>.5?.42:.7)],front:[xf,by-H*.4],hdF:[xf,by-H*.5],shard:fp,P:Q}}
 const slIdlePP=(Q,t,N)=>{N=N||Q.slN||SLV[Q.tint||'n'].num;const T0=t%120,bead=T0<40?T0/40:-1;Q.slBead=bead;Q.slBeadTo=0;
  for(let i=0;i<4;i++){const U=SLU[i],per=[37,43,31,47][i];Q['slq'+i]=Math.sin(t*Math.PI*2/per+U.ph)*.08;
   if(bead>=0&&i<N){/* 粒が通りすぎる瞬間 */const last=N-1,pos=1-bead,at=last?i/last:0,d=Math.abs(pos-at);if(d<.12)Q['slq'+i]+=(.12-d)*2.2}}};
 /* 金色：立ち。かけらを奥に抱え、落ちつかずに小さく震える。ときどき、うしろ（逃げ道）へ身をかたむけて、退く。
    a・b・c：息をするように、ぷるんと大きくつぶれて伸びる（小さい者ほど大げさに。2023-11-21「フェイシャル」・2023-06-21「扁平スケーリング」）。
    退くときは、目で奥のかけらを確かめる（a・b）。ときどき、まばたき。c は、ぷるんとした拍子に照り返しが体の上をすべる */
 /* 金色：立ち。かけらを奥に抱え、落ちつかずに小さく震える。ときどき、うしろ（逃げ道）へ身をかたむけて、退く。
    a・b・c：息をするように、ぷるんと大きくつぶれて伸びる（小さい者ほど大げさに。2023-11-21「フェイシャル」・2023-06-21「扁平スケーリング」）。
    退くときは、目で奥のかけらを確かめる（a・b）。ときどき、まばたき。c は、ぷるんとした拍子に照り返しが体の上をすべる */
 const gsIdlePP=(Q,t)=>{const T0=t%110,L=gsL();
  if(GSLOOK==='now'){Q.gsq=Math.sin(t*.13)*.06;Q.gsshv=(t%9<2)?((t>>1)%2?.5:-.5):0;Q.gsfr=.38;
   if(T0>=60&&T0<92){const v=(T0-60)/32,e=Math.sin(v*Math.PI);Q.gsln=.32*e;Q.gsx=2.2*e;Q.gsfr=.38+.12*e}else{Q.gsln=0;Q.gsx=0}return}
  const e=T0>=60&&T0<92?Math.sin((T0-60)/32*Math.PI):0;
  Q.gsq=(L.tp?.12:.09)*Math.sin(t*Math.PI*2/55);Q.gsln=.32*e+(L.tp?.06*Math.sin(t*Math.PI*2/27.5):0);Q.gsx=2.2*e;Q.gsfr=.38+.12*e;
  Q.gsshv=GSLOOK==='b'?((t%7<2)?((t>>1)%2?1:-1):0):(e>.4&&t%6<2?((t>>1)%2?.6:-.6):0);
  if(L.eye){Q.gse=((T0>=30&&T0<34)||(T0>=100&&T0<104))?'b':'n';Q.gsel=e>.25?2:0}
  if(L.tp)Q.gsgl=T0>=4&&T0<26?(T0-4)/22:0};
 /* 表情と、案ごとの動きの大きさ（a・b・c）。kind＝いまの動き（enter・bored・atk・pry・brk・rec・hurt）、t＝その動きの中の時刻。いままで（now）では何もしない */
 function gsFace(kind,t,Q){const L=gsL();if(GSLOOK==='now')return Q;
  if(kind==='enter'){/* くらやみから必死に逃げてくる（目をぎゅっと。跳ねは大きく）→ 来たほうを振り返る → 主人公に気づいて、目を見ひらいて跳び上がる */
   if(t<36)Q.gsy=(Q.gsy||0)*L.hop;
   if(L.eye&&t<80){Q.gse=t<36?'x':'n';if(t>=40&&t<54)Q.gsel=2;if(t>=56&&t<72)Q.gse='w';/* 前に抱えたかけらが顔にかからないよう、低く抱える */if((Q.gsfr||0)<.2)Q.gsfy=(Q.gsfy||0)-.24*Math.min(1,(.2-(Q.gsfr||0))/.3)}
   if(t>=56&&t<64)Q.gsy=(Q.gsy||0)+Math.sin((t-56)/8*Math.PI)*4*L.hop/1.7;
   if(L.tp&&t>=36&&t<44)Q.gsgl=(t-36)/8}
  else if(kind==='bored'){/* かけらを回して確かめるあいだ、目でずっと追う。確かめ終わると、にっこり */if(L.eye){Q.gse='n';if(t>=16&&t<96)Q.gsel=2;if(t>=96&&t<118)Q.gse='h'}if(L.tp&&t>=96&&t<110)Q.gsgl=(t-96)/14}
  else if(kind==='atk'){/* 体当たり：目をぎゅっとつぶって、押しのけにくる（戦いたいのではない）。ぶつかった拍子に目をまるくする */if(L.eye)Q.gse=t>=8&&t<GS_H+4?'x':t>=GS_H+4&&t<GS_H+24?'w':'n'}
  else if(kind==='pry'){if(L.eye)Q.gse=(Q.gsu>0||Q.gsy>0)?'x':'w'}
  else if(kind==='brk'){/* くずれて、目を回す（ときどき、かけらを戻そうとして目をつぶる） */if(L.eye)Q.gse=(t%50<4)?'b':'x'}
  else if(kind==='rec'){if(L.eye)Q.gse=(Q.gsq||0)>.6?'x':'n'}
  else if(kind==='hurt'){if(L.eye)Q.gse='x'}
  return Q}
 /* 撃破（a・c）：濁った外の皮だけがはがれ落ち、くらやみの入っていない澄んだ金の寒天が、小さな丸になって残る（封印の金のまわりに、くらやみは入れない）。
    主人公のほうへ、澄んだしずくを一つ、ぷるっと飛ばす。これが薬（くらやみの入っていない寒天は、傷に効く）。そのあと、ほっとして目を細める（a）。
    b は、いままでどおり溶けて、かけらのまわりだけが残る（目は閉じる）。表の時刻：GS_DROP＝しずくが出る、GS_DROPF＝主人公の足もとに落ちるまで */
 const GS_DROP=64,GS_DROPF=18;
 function gsDownLook(Q,t){const L=gsL();if(GSLOOK==='now')return Q;
  if(!L.drop){if(L.eye)Q.gse=t<34?'x':'b';return Q}
  const sh=t<8?((t&1)?1:-1):0,u=Math.min(1,Math.max(0,(t-8)/36)),uu=u*u*(3-2*u);
  Object.assign(Q,{gsx:2,gsy:0,gsu:0,gsff:0,gsln:t<8?.3:0,gsfr:lerp(.38,.62,uu),gsfy:lerp(0,-.12,uu),gsshv:sh,gssz:lerp(1,.66,uu),gsfade:t<10?0:Math.min(1,(t-10)/24)});
  Q.gsq=t<8?.45:t<GS_DROP-4?lerp(.3,.08,uu)+.05*Math.sin(t*.3):t<GS_DROP?.08+.3*(t-GS_DROP+4)/4:t<GS_DROP+4?.38-.6*(t-GS_DROP)/4:lerp(-.22,.06,Math.min(1,(t-GS_DROP-4)/8));
  if(t>=GS_DROP+16)Q.gsq=.06*Math.sin((t-GS_DROP-16)*.2);
  if(L.eye){Q.gse=t<44?'x':t<56?'b':t<GS_DROP+GS_DROPF+2?'n':'h';if(t>=56&&t<GS_DROP+GS_DROPF+2)Q.gsel=-1}
  if(L.tp&&t>=GS_DROP+GS_DROPF&&t<GS_DROP+GS_DROPF+14)Q.gsgl=(t-GS_DROP-GS_DROPF)/14;
  return Q}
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
 function gsFleePose(t){const L=gsL(),Q={gsx:0,gsy:0,gsu:0,gsq:0,gsln:0,gsff:0,gsfr:.38,gsfa:0,gsfy:0,gsshv:0};
  if(GSLOOK==='now'){Q.gshide=t>=16||((t>>1)&1)===1;return Q}
  if(t<10){const v=t/10;Q.gsq=.35*Math.sin(v*Math.PI);Q.gsln=.3*v;Q.gsfr=.38+.22*v;if(L.eye){Q.gse=t<5?'w':'x';Q.gsel=t<5?0:3}return Q}
  const i=Math.min(3,Math.floor((t-10)/12)),v=t>=58?1:((t-10)%12)/12,turn=i===1&&v>.2&&v<.9;
  Object.assign(Q,{gsx:i*14+14*v,gsy:t>=58?0:Math.sin(v*Math.PI)*6*L.hop,gsq:t>=58?0:v<.15||v>.85?.3:-.2,gsln:turn?-.18:.3,gsfr:.6});
  if(L.eye){Q.gse=turn?'n':'x';Q.gsel=turn?-1:3}if(L.tp&&turn)Q.gsgl=(v-.2)/.7;if(t>=58)Q.gshide=1/* 画面の外へ出きった */;return Q}
 /* ---- 資料集から（ここまで） ---- */
 /* 床の膜は足元の一つ下の段（床の線）に描くので、キャンバスの下を2段あけ、絵を1段下げる（R.sdy＝−1） */
 /* 跳ぶ先（主人公の前）まで描けるよう、キャンバスは左右に広い（ゲームの敵の x がまん中） */
 const SLW=288,SLHH=48,SL_OX=0,SLFL=SLHH-2,SLS={k:1.3,pose:{}};
 const GSW=240,GSHH=44,GSFL=GSHH-2,GSS={k:1.25,pose:{}};
 /* 覚悟の段：ゲームは金色に段の色をつけない（e.tint なし。14-state.js の gold）。絵だけ、いまの覚悟から資料集の段（GSV）を引く。名前はいまのまま */
 const gsTint=e=>e.tint||(typeof G!=='undefined'&&G.K>=2&&typeof tintOf==='function'&&tintOf(G.K))||'n';
 const isSL=e=>!!e&&e.kind==='slime'&&e.key!=='gslime',isGS=e=>!!e&&e.kind==='slime'&&e.key==='gslime';
 /* 立っている数：ゲームの残り（e.uhp。覚悟1は三匹、覚悟2からは四匹）。倒れるのは前の一匹から（20-hero.js の uhp を前から削る） */
 const slAlive=e=>{const N=e.uhp?e.uhp.length:(SLV[e.tint||'n']||SLV.n).num,A=[];for(let i=0;i<N;i++)if(!e.uhp||e.uhp[i]>0)A.push(i);if(!A.length)A.push(N-1);return{N,A}};
 /* 立ち絵（sl_idle）：息は一匹ずつ周期がちがう。120Fごとに、気配の粒が奥から前へ膜をつたい、通りすぎる一匹ごとにふるっと震える */
 const slIdle=(t,N,A)=>{const Q={slN:N,slA:A,slTear:0,slF0:0};slIdlePP(Q,t,N);for(let i=0;i<4;i++){Q['sll'+i]=0;Q['slu'+i]=0;Q['slr'+i]=0;Q['slx'+i]=0;Q['sly'+i]=0}return Q};
 /* ---- 技（T161）：design/v2/slime.js の sl_jump（順に飛びかかる）・gs_ram（体当たり）。slJumpState・gs_ram のキーは資料集のまま ----
    時刻はゲームの撃から決める。群れ：一匹めは構えに入りきって14Fで合図（いまのまま）、合図から28Fで当たり、続きは【連撃の間】スライムの群れ：順に飛びかかる＝38 のあと。
    撃の順は、立っている一匹の前から（ゲームの aliveIdx と同じ）。粒は、その一匹の合図の16F前に奥のはしを出て、8F前に届く。
    跳ぶ先は、主人公の前（資料集の NEAR＝主人公のまん中＋8。ゲームの間合いに合わせて、キャンバスの中の場所に直す） */
 function slJumpState(Q,i,t,c,h,ready){let q=ready?.22:0,ln=ready?-.14:0,u=0,r=0;
  if(t>=c-8&&t<c){const e=1-Math.pow(1-(t-c+8)/8,3);q=lerp(q,.85,e);ln=lerp(ln,-.32,e)}/* 深くつぶれて止まる */
  else if(t>=c&&t<h-7){q=.85+.1*(t-c)/(h-7-c);ln=-.32}/* 予兆の間は、ゆっくり沈むだけ（静） */
  else if(t>=h-7&&t<h){const v=(t-h+7)/7;u=v;q=v<.2?-.7:lerp(-.5,.1,v);ln=-.1}/* 伸びて飛ぶ（動） */
  else if(t>=h&&t<h+4){u=1;q=1.05;ln=0}/* 手前でつぶれる */
  else if(t>=h+4&&t<h+22){r=(t-h-4)/18;q=r<.85?-.3:.55;ln=.1}/* 跳ねて家へ戻る */
  else if(t>=h+22&&t<h+30){const v=(t-h-22)/8;q=v<.5?lerp(.55,-.18,v*2):lerp(-.18,0,(v-.5)*2)}/* 着いて、少し行き過ぎて戻る */
  Q['slq'+i]+=q;Q['sll'+i]=ln;Q['slu'+i]=u;Q['slr'+i]=r}
 /* この番の撃（取り消しでないもの）と、跳ぶ一匹 */
 function slPlan(L,A){const S=L.filter(q=>!q.fake);if(!S.length)return null;return{S,U:S.map((q,j)=>A[Math.min(j,A.length-1)]),t0:S[0].start,end:S[S.length-1].impact+30}}
 function slAtk(Q,T,pl){const{S,U,t0}=pl;Q.slBead=-1;
  /* 気配の粒：奥のはしから、次の一匹へ（その一匹が深くつぶれる直前に届く） */
  S.forEach((s,j)=>{if(s.cx)return;const b0=s.cue-16,b1=s.cue-8;if(T>=b0&&T<b1){Q.slBead=(T-b0)/(b1-b0);Q.slBeadTo=U[j]}});
  /* 群れの全員が身を低くして前へかたむく（来る数）。取り消された撃（ブレイクなど）の一匹は跳ばない */
  S.forEach((s,j)=>{const i=U[j];if(s.cx&&T<s.impact){Q['sll'+i]=0;return}const r0=t0+2+j*2,ready=T>=r0&&T<s.impact+30,e=cl01((T-r0)/6);slJumpState(Q,i,T,s.cue,s.impact,ready&&e>=1);if(ready&&e<1){Q['slq'+i]+=.22*e;Q['sll'+i]=-.14*e}})}
 /* つぶれた拍子に、寒天のしずくが前へ散る（光らない。資料集の slJumpFX） */
 function slSplat(B,T,pl,near,oy){for(const s of pl.S){if(s.cx)continue;const d=T-s.impact;if(d>=0&&d<6)for(let j=0;j<4;j++){const x=near+4-j*2-d*.8,y=oy-3-((j*5)%4)-d*(j%2?.6:.2)+d*d*.08;B.set(x,y,j%2?'#3a4422':'#56602e',5)}}}
 /* 形の変わり目（技の終わりなど）は6Fでつなぐ */
 const SL_MIX=6,slMix=(R,key,o,t)=>{if(key!==R.key){R.from=R.prev;R.at=t}const d=t-R.at;if(R.from&&d<SL_MIX)o=mixP(R.from,o,ease.out(cl01(d/SL_MIX)));R.key=key;R.prev=o;return o};
 /* 金色：体当たり（gs_ram）。資料集のキーの時刻（カードの合図＝GS_CU、当たり＝GS_H）を、ゲームの撃の合図・当たりに合わせる。
    ゲームの待ちは8F（構えに入りきって8Fで合図）なので、カードの構えに入る10Fは、番の始めの GS_IN F に縮める（→ 仮：おすすめ） */
 const GS_CU=18,GS_H=GS_CU+28,GS_IN=4,GSB={gsx:0,gsq:0,gsln:0,gsff:0,gsfr:.38,gsu:0,gsy:0,gsshv:0};
 const GS_HOLD={gsx:5,gsq:.62,gsln:.26,gsff:1,gsfr:.62},GS_HOLD2=Object.assign({},GS_HOLD,{gsq:.74,gsx:5.5});
 const GS_RAM=[{t:0,p:{gsx:0,gsq:0,gsln:0,gsff:0,gsfr:.38}},{t:10,p:GS_HOLD,e:'out'},{t:GS_H-6,p:GS_HOLD2,e:'io'},{t:GS_H-5,p:Object.assign({},GS_HOLD2,{gsq:.5,gsln:-.05})},{t:GS_H,p:{gsx:5,gsq:-.32,gsln:-.1,gsff:1,gsfr:.66,gsu:1},e:'in'},{t:GS_H+4,p:{gsx:5,gsq:-.32,gsff:1,gsfr:.66,gsu:1}},{t:GS_H+5,p:{gsx:5,gsq:.2,gsff:.4,gsfr:.6,gsu:1}},{t:GS_H+22,p:{gsx:10,gsq:.1,gsln:.3,gsff:0,gsfr:.5,gsu:0},e:'out'},{t:96,p:{gsx:0,gsq:0,gsln:0,gsff:0,gsfr:.38,gsu:0},e:'io'}];
 function gsKeyAt(ks,T){let a=ks[0],b=null;for(const k of ks){if(k.t<=T)a=k;if(k.t>=T){b=k;break}}const A=Object.assign({},GSB,a.p);if(!b||b===a||b.t===a.t)return A;
  const Bp=Object.assign({},GSB,b.p),u=EZ[b.e||'io'](cl01((T-a.t)/(b.t-a.t))),o={};for(const k in Bp)o[k]=A[k]+(Bp[k]-A[k])*u;return o}
 /* 資料集の gs_ram の pp：飛ぶ6Fと、はね返って退く弧 */
 function gsRamPP(Q,t){if(t>=GS_H-6&&t<GS_H){Q.gsu=(t-GS_H+6)/6}else if(t>=GS_H&&t<GS_H+5)Q.gsu=1;else if(t>=GS_H+5&&t<GS_H+22){const v=(t-GS_H-5)/17;Q.gsu=1-v;Q.gsy=Math.sin(v*Math.PI)*6}
  if(t<4||t>=GS_H+30)Q.gsshv=(t%9<2)?((t>>1)%2?.5:-.5):0}
 /* ゲームの時刻 → カードの時刻（番の始めから GS_IN F で構えに入りきり、合図まではゆっくり沈み、合図からはカードのまま） */
 function gsCardT(s,T){const st0=s.start,inE=Math.min(st0+GS_IN,s.cue-1);if(T<inE)return(T-st0)/(inE-st0)*10;if(T<s.cue)return 10+(T-inE)/(s.cue-inE)*(GS_CU-10);return T-s.cue+GS_CU}
 /* 金色の立ち絵（gs_idle）：かけらを奥に抱え、落ちつかずに小さく震える。110Fごとに、うしろへ身をかたむけて少し退く */
 const gsIdle=t=>{const Q=Object.assign({},GSB);gsIdlePP(Q,t);return Q};
 /* つぶれた拍子に、寒天のしずくが前へ散る（資料集の gs_ram の fx） */
 function gsSplat(B,d,near,oy){if(d==null||d<0||d>=6)return;for(let j=0;j<4;j++)B.set(near+4-j*2-d*.7,oy-4-((j*3)%4)-d*(j%2?.5:.15),j%2?'#5e4a20':'#7a6430',5)}
 /* 主人公の前（資料集の NEAR＝主人公のまん中＋8）を、キャンバスの中の場所に直す。ox はゲームの敵の x（EX）に置かれる */
 const slNear=ox=>ox-(EX-HX)+8;
 /* ---- パリィされ・ブレイク・やられ（T162）：design/v2/slime.js の sl_pry・sl_brk・sl_rec・sl_hurt・sl_mhurt と gs_pry・gs_brk・gs_rec・gs_hurt ----
    群れのパリィされ：飛びかかった一匹が刃の面にべたりと張りついて細く伸び、はね返される（ほかの者は構えのまま）。途中の一匹（小）は高い弧で家へ跳ね戻る。
      最後の一匹（大。またはそれでブレイクした一匹）は高く放り上げられて家に落ち、床に平たく広がって（水たまり）、ゆっくり集まり、少し行き過ぎて形が戻る。しずくが低く散る。
    群れのブレイク：最後の一匹が落ちて平たく広がると、膜が奥のはしでちぎれ、全員が床へ平たくくずれる。気配の粒はちぎれ目で止まって消える。星はまん中の一匹の上。
    群れの立て直し（sl_rec）：ブレイクが解けたとき（ゲームでは、主人公の斬りかかりが終わった時）、気配の粒が奥から一気に走って膜がつながり直し、全員がいっせいに立つ。
    群れのやられ：斬られるのは前に立つ一匹（ゲームの体力も前から減る）。へこんでうしろへ押され、しずくが散り、ふるえが膜をつたってうしろの者へ順に伝わる。ブレイク中は sl_rec の押され方。
    群れのまほうのやられ：光がまん中の一匹から膜をつたって全部に回り、届いた順に一度白く閃いてから透けて、中の持ち物が影になる。
      頭上のすき間と光の一筋は、ゲームでは主人公のまほうの絵が来るので描かない（夜のコウモリ・鉄の守り手と同じ）。光の色はまほうの色に合わせた（夜のコウモリと同じ。→ 仮）。
    倒れた一匹（ゲームの残りが減ったとき）：その一匹がふるえてから膜へ溶けて沈む（資料集の sl_down のまん中の一匹の溶け方を、一匹ぶんだけ使う。→ 仮：おすすめ）。
    金色：パリィされは大だけ（前の面が張りつき、かけらが前へずれてすぐ奥へ戻り、高い弧でもとより遠くへはね返る）。ブレイクは平たくくずれ、かけらが主人公の側へ滑って横倒しになる。
      立て直しはかけらを奥へひったくって起き、もとの所へにじり寄る。やられはへこんでうしろへ押され、外の濁りがこぼれ、かけらがさらに奥へ。まほうはふつうのやられで受ける ---- */
 const slSplash=(B,x,d,V,n,oy)=>{if(d<0||d>=10)return;for(let j=0;j<(n||6);j++){const s=j%2?1:-1,v=.6+slH(j,4)*.9,px=x+s*(3+j*1.4+d*v),py=oy-1-Math.sin(Math.min(1,d/9)*Math.PI)*(1.5+slH(j,7)*2);B.set(px,py,j%3?V.gel[2]:V.gel[3],5)}};
 const slOoze=(B,c,d,n,cols,oy)=>{if(d<0||d>26)return;for(let i=0;i<n;i++){const h=slH(i,7),a=-2.6+h*2.2,v=.9+slH(i,3)*1.2,x=c[0]+Math.cos(a)*v*d*.9+3,y=c[1]+Math.sin(a)*v*d*.9+.05*d*d;if(y<oy)B.set(x,y,cols[i%cols.length],4)}};
 const slBl=(o,T,w,skip)=>{if(w<=0)return;for(const k in T){if(typeof T[k]!=='number'||(skip&&skip.includes(k)))continue;const a=o[k]==null?0:o[k];o[k]=a+(T[k]-a)*Math.min(1,w)}};
 const SL_BRK_AT=16,SL_REC=15,SL_DIE=26,SL_MS=4,SL_SPD=2.6,SLMCOL=[['#7fe3ff','#e8fbff'],['#7fe3ff','#e8fbff'],['#ffe14a','#fff8d0'],['#ff9a3a','#fff3b0']]/* 段の色（T083 で 1 ひかり・2 かみなり・3 ほのお） */;
 const SLBRK=t=>{const T0=t%96,Q={slTear:1,slF0:0,slBead:T0<20?T0/20*.13:-1,slBeadTo:0};
  for(let i=0;i<4;i++){const U=SLU[i];Q['slq'+i]=.75+.06*Math.sin(t*.05+U.ph);Q['sll'+i]=.06*Math.sin(t*.031+U.ph);Q['slu'+i]=0;Q['slr'+i]=0;Q['slx'+i]=0;Q['sly'+i]=0}return Q};
 /* パリィされの形（資料集の kitS）：弾かれた一匹が刃に張りついて細く伸びる */
 const slKit=(r,i)=>r.kind==='s'?{['slq'+i]:-.55,['sll'+i]:.45}:{['slq'+i]:-.75,['sll'+i]:.6};
 /* 弾いたあと（資料集の pryPP）：e は止まり（STOP）のあとの時刻 */
 function slPryPP(o,r,d,brk){const i=r.i,e=d-STOP;
  if(e<0){if(d>=0)o['slx'+i]=(o['slx'+i]||0)+(r.kind==='b'?2:1.4)*(1-d/STOP)/* 止まりの震えは、弾かれた一匹だけ。主人公のほうへは寄らない */;return}
  if(r.kind==='s'){if(e>=4&&e<22)o['sly'+i]=(o['sly'+i]||0)+Math.sin(Math.PI*(e-4)/18)*5;return}
  if(e<16){const u=e/16;o['slu'+i]=0;o['slr'+i]=Math.max(.001,ease.io(u));o['sly'+i]=Math.sin(Math.PI*u)*11;o['slq'+i]=lerp(-.6,-.35,u);o['sll'+i]=lerp(.6,-.25,u);return}
  o['slu'+i]=0;o['slr'+i]=0;o['sly'+i]=0;const q0=o['slq'+i]||0;
  if(brk){const w=ease.io(cl01((e-16)/24));o['slq'+i]=lerp(2.3,q0,w);o['sll'+i]=(o['sll'+i]||0)*w}
  else if(e<44){o['slq'+i]=lerp(2.3,1.4,ease.io((e-16)/28))+.05*Math.sin(e*.8);o['sll'+i]=0}else if(e<64)o['slq'+i]=lerp(1.4,q0,ease.back(cl01((e-44)/14)))}
 /* 光が届くまで（まん中の一匹から膜をつたう） */
 const slDl=(i,m)=>Math.abs(SLU[i].dx-SLU[m].dx)*SLS.k/SL_SPD;
 function slPose(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;const{N,A}=slAlive(e);R.sdy=-1;
  R.rx=R.rx||[];R.hurt=R.hurt||[];R.seen=R.seen||new WeakSet();R.dead=R.dead||[];
  /* 撃破・出現は資料集のキーのまま（弾かれ・斬られを重ねない）。撃破は、倒れる前の姿勢から4Fでつなぐ（T163） */
  R.enterT=R.boredT=R.downT=null;if(G.ko)return slKoPose(e,R,t,N,A);R.koU=null;R.koFrom=null;
  if(G.state==='enter'&&G.enter&&G.enter.rig){R.enterT=G.enter.t;const o=slEnterPose(t,N,A,R.enterT);o.slN=N;o.slA=A;R.key='enter';R.prev=o;R.from=null;R.brk=!!e.broken;R.A0=A.slice();R.posture=o;return o}
  const brk=!!e.broken;if(R.brk&&!brk&&!G.ko)R.recAt=t;if(!R.brk&&brk)R.brkAt=t;R.brk=brk;
  if(G.state==='enemy'&&G.en===e&&G.strikes&&R.slL!==G.strikes){R.slL=G.strikes;R.pl=slPlan(G.strikes,A)}
  const inTurn=G.state==='enemy'&&G.en===e&&R.slL===G.strikes,pl=inTurn?R.pl:null,T=G.et;
  /* パリィされ：一撃ごとに、跳んだ一匹（小）。最後の一撃か、それでブレイクしたときは大 */
  if(inTurn&&pl){const L=G.strikes.filter(q=>!q.fake&&!q.cx);for(const q of G.strikes){if(q.done&&q.res==='parry'&&!q.cx&&!q.fake&&!R.seen.has(q)){R.seen.add(q);const j=pl.S.indexOf(q);if(j<0)continue;
   R.rx.push({at:t-Math.max(0,G.et-q.impact),kind:q===L[L.length-1]||brk?'b':'s',i:pl.U[j]})}}}
  R.rx=R.rx.filter(r=>t-r.at<STOP+70);
  /* 倒れた一匹は、膜へ溶けて沈むあいだも描く（→ 仮） */
  /* 弾かれて倒れた一匹は、家へ跳ね戻って着いてから。斬られて倒れた一匹は、押されたのを見せてから */
  if(R.A0&&!G.ko)for(const i of R.A0)if(!A.includes(i)&&!R.dead.some(d=>d.i===i)){const r=R.rx.find(x=>x.i===i&&t-x.at<STOP+40);R.dead.push({i,at:r?Math.max(t,r.at+STOP+(r.kind==='b'?40:22)):t+8})}R.A0=A.slice();R.dead=R.dead.filter(d=>t-d.at<SL_DIE);
  const D=A.concat(R.dead.map(d=>d.i)).sort((a,b)=>a-b);
  let o=slIdle(t,N,D),key='idle';
  if(pl&&T>=pl.t0&&T<pl.end){key='atk';slAtk(o,T,pl)}
  else if(!brk&&G.bored&&G.state==='cmd'&&e===G.en&&t-G.bored.at<SL_BORED_LEN){key='bored';R.boredT=t-G.bored.at;o=slBoredPose(t,N,D,R.boredT)}
  /* 立て直し（sl_rec）：粒が奥から一気に走って膜がつながり直し（8F）、全員がいっせいに立つ（7F、少し行き過ぎて戻る） */
  const rd=!brk&&R.recAt!=null?t-R.recAt:-1;if(rd>=0&&rd<SL_REC){const Bp=SLBRK(t);if(rd<8){slBl(o,Bp,1,['slBead','slBeadTo']);o.slTear=1-rd/8;o.slBead=rd/8;o.slBeadTo=0}
   else{const u=ease.back(cl01((rd-8)/7)),u2=ease.io(cl01((rd-8)/7)),I=Object.assign({},o);for(const k in Bp){if(typeof Bp[k]!=='number'||k==='slBead'||k==='slBeadTo')continue;const a=Bp[k],b=I[k]==null?0:I[k];o[k]=a+(b-a)*(k.startsWith('slx')?u2:u)}o.slTear=0}}
  for(const r of R.rx){const d=t-r.at,w=brk&&r.kind==='b'&&d>=STOP?1:pryW(r,d);slBl(o,slKit(r,r.i),w)}
  /* ブレイク（sl_brk）：最後の一匹が落ちて広がるころ（止まりの16F後）から16Fで、膜がちぎれ、全員が平たくくずれる */
  if(brk){const r=R.rx.length?R.rx[R.rx.length-1]:null,T0=r?r.at+STOP+SL_BRK_AT:(R.brkAt||t),u=ease.io(cl01((t-T0)/16));if(u>0){const Bp=SLBRK(t);slBl(o,Bp,u,['slBead','slBeadTo']);o.slBead=u>=1?Bp.slBead:-1;o.slBeadTo=0}}
  for(const r of R.rx)slPryPP(o,r,t-r.at,brk);
  /* やられ：斬られたら sl_hurt（前の一匹）、ブレイク中は sl_rec の押され方、まほうで受けたら sl_mhurt（全部） */
  if(e.hurt>0&&!R.lastHurt&&G.state!=='enemy'){const pv=R.hurt[R.hurt.length-1],two=!!pv&&!pv.mag&&t-pv.at<30,mag=!!(G.act&&G.act.n===2);R.hurt.push({at:t,two,mag,lv:mag?G.act.lv:0,brk,i:(R.hurtI!=null&&two?R.hurtI:D[0])});if(!two)R.hurtI=D[0]}R.lastHurt=e.hurt;
  R.hurt=R.hurt.filter(h=>t-h.at<60);R.mag=null;
  for(const h of R.hurt){const d=t-h.at;
   if(h.mag){const m=D.includes(1)?1:D[Math.floor(D.length/2)];for(const i of D){const di=d-slDl(i,m);if(di<0)continue;
     if(di<SL_MS){o['slx'+i]=(o['slx'+i]||0)+((t&1)?1:-1)*(1-di/SL_MS)*.8;o['slq'+i]-=.35}else if(di<SL_MS+26){const u=(di-SL_MS)/26;o['slq'+i]+=.55*Math.sin(Math.min(1,u*2)*Math.PI/2)*(1-ease.io(u))-.1*Math.sin(u*Math.PI*3)*(1-u)}}
    if(d<SL_MS+30)R.mag={d,lv:h.lv,m};continue}
   const f=h.i;if(!D.includes(f))continue;const k=h.brk?(h.two?kb(d,8):kb(d,6)):(h.two?kb(d,9):kb(d,6));
   if(d>=0&&d<6)o['slx'+f]=(o['slx'+f]||0)+((t&1)?1:-1)*1.6*(1-d/6);/* 止まりの震えは、斬られた一匹だけ */
   if(h.brk){o['slq'+f]+=h.two?-.4*k:.35*k;o['sll'+f]=(o['sll'+f]||0)+.25*k;o['slx'+f]=(o['slx'+f]||0)+(h.two?2.5:1.5)*k}
   else{o['slq'+f]+=h.two?-.45*k:.45*k;o['sll'+f]=(o['sll'+f]||0)+.3*k;o['slx'+f]=(o['slx'+f]||0)+(h.two?3.5:2)*k}
   /* ふるえは膜をつたって、うしろの者へ一匹ずつ順に伝わる */
   D.filter(i=>i!==f).forEach((i,p)=>{const dd=d-(h.brk?3:5)*(p+1);o['slq'+i]+=h.brk?.18*kb(dd,5):.3*kb(dd,5)*(dd>=0&&dd<12?Math.cos(dd*1.6):0)})}
  /* 倒れた一匹：ふるえてから、膜へ溶けて沈む */
  for(const dd of R.dead){const d=t-dd.at,i=dd.i;if(d<0)continue;if(d<6){o['slx'+i]=(o['slx'+i]||0)+((t&1)?1.2:-1.2);o['slq'+i]+=.3}else{const u=ease.io(cl01((d-6)/(SL_DIE-6)));o['slv'+i]=1-u;o['slq'+i]=lerp(.3,1.4,u)}}
  R.pl2=key==='atk'?pl:null;R.posture=slMix(R,key,o,t);R.posture.slN=N;R.posture.slA=D;return R.posture}
 /* 群れのパリィされ・ブレイク・やられの粒：大で落ちたしずく、立て直しのしずく、斬られたしずく、光が膜をつたって全部に回る */
 function slFx2(B,J,R,e,t,oy){const V=SLV[e.tint||'n']||SLV.n;
  for(const r of R.rx){if(r.kind==='b'&&J.sl[r.i])slSplash(B,J.sl[r.i].c[0],t-r.at-STOP-16,V,8,oy)}
  if(!R.brk&&R.recAt!=null){const d=t-R.recAt-8;if(d>=0&&d<10)for(const s of J.sl)if(s&&s.H)slSplash(B,s.c[0],d,V,4,oy)}
  for(const h of R.hurt){if(h.mag)continue;const s=J.sl[h.i];if(!s)continue;const hp=[Math.round(s.front[0])+4,Math.round(s.front[1])],d=t-h.at;slOoze(B,h.two?[hp[0],hp[1]-2]:hp,d,h.two?8:6,[V.gel[3],V.gel[2],V.hl],oy)}
  if(R.mag){const{d,lv,m}=R.mag,C=SLMCOL[lv]||SLMCOL[3],s1=J.sl[m];if(!s1)return;
   for(let i=0;i<J.sl.length;i++){const s=J.sl[i];if(!s||!s.H)continue;const Dl=slDl(i,m);
    if(i!==m&&d>=0&&d<Dl+2){const x=lerp(s1.c[0],s.c[0],Math.min(1,d/Math.max(1,Dl)));for(const dx of[-1,0,1])B.set(x+dx,oy+1,dx?C[0]:C[1],5)}/* 光が膜をつたって走る */
    const di=d-Dl;if(di<0||di>=SL_MS+8)continue;const u=di<SL_MS?1:1-(di-SL_MS)/8;/* 届いた一匹：寒天が透けて光り、中の持ち物が黒い影になって浮かぶ */
    for(let y=Math.floor(s.c[1]-s.H);y<=oy;y++)for(let x=Math.floor(s.c[0]-s.W*1.25);x<=Math.ceil(s.c[0]+s.W*1.25);x++){if(x<0||x>=B.w||y<0||y>=B.h)continue;const q=y*B.w+x,tg=B.t[q];if(!B.c[q]||!(di<SL_MS||slH(x,y)<u))continue;
     if(tg===1)B.c[q]=di<2?'#ffffff':(x+y)&1?C[1]:C[0];else if(tg===2)B.c[q]=B.c[q]===V.hl?C[1]:'#14101c'}}}}
 /* 金色 */
 const GSBRK=t=>Object.assign({},GSB,{gsx:14,gsq:.85+.06*Math.sin(t*.05),gsln:-.08+.04*Math.sin(t*.031),gsfr:-.42+.03*Math.sin(t*.04),gsfa:1.1,gsfy:-.08,gsshv:(t%70<6)?((t&1)?.6:-.6):0});
 const GS_KIT={gsq:-.45,gsln:.5,gsff:.3,gsfr:.05,gsu:1},GS_REC=46;
 /* 弾いたあと（資料集の gpPP） */
 function gsPryPP(o,r,d,brk){const e=d-STOP;if(e<0)return;const O={};
  if(e<16){const u=e/16;Object.assign(O,{gsu:1-Math.sin(Math.min(1,u*1.4)*Math.PI/2),gsy:Math.sin(Math.PI*u)*12,gsx:5+9*ease.io(u),gsq:-.35,gsln:lerp(.5,.15,u),gsff:.3*(1-u),gsfr:lerp(.05,.72,ease.io(Math.min(1,e/6)))})}
  else Object.assign(O,{gsu:0,gsy:0,gsx:14,gsq:e<22?lerp(.9,.35,(e-16)/6):.35,gsln:0,gsff:0,gsfr:.6});
  slBl(o,O,brk?(e<16?1:1-ease.io(cl01((e-16)/22))):(e<26?1:1-ease.io(cl01((e-26)/16))))}
 function gsPose(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;R.sdy=-1;R.rx=R.rx||[];R.hurt=R.hurt||[];R.seen=R.seen||new WeakSet();
  R.enterT=R.boredT=R.downT=null;R.sdx=0;
  if(G.ko){let o;if(G.ko.down0!=null){const td=R.downT=slDT(e);if(GSLOOK!=='now'&&gsL().drop&&typeof gsSnd==='function')gsSnd(R,'down',td,[GS_DROP,GS_DROP+GS_DROPF])/* ぷるっ・しずくが届く音（T355） */;if(R.koFrom==null)R.koFrom=R.prev||gsIdle(t);o=gsDownLook(gsDownPose(td),td);if(td<4)o=mixP(R.koFrom,o,ease.out(cl01(td/4)))}else o=R.prev||gsIdle(t);R.key='ko';R.prev=o;R.posture=o;return o}
  R.koFrom=null;
  /* 逃げる（3ターン目。案 a・b・c）：かけらを抱えて四度跳ねて去り、一度だけ振り返る。いままで（now）は点滅して消える（RIG.flee が 0） */
  if(G.fled&&GSLOOK!=='now'){const tf=Math.min(G.t||0,GS_FLEE_LEN);if(typeof gsSnd==='function')gsSnd(R,'flee',tf,[10,22,34,46])/* 四度の跳ねの頭（gsFleePose の 10+12i）でぴょこ（T355） */;const o=gsFleePose(tf);R.key='flee';R.prev=o;R.posture=o;return o}
  if(G.state==='enter'&&G.enter&&G.enter.rig){R.enterT=G.enter.t;const o=gsFace('enter',R.enterT,gsEnterPose(R.enterT));R.sdx=Math.round(GS_EN_OFF*(1-ease.out(cl01(R.enterT/36))));R.key='enter';R.prev=o;R.from=null;R.brk=!!e.broken;R.posture=o;return o}
  const brk=!!e.broken;if(R.brk&&!brk&&!G.ko)R.recAt=t;if(!R.brk&&brk)R.brkAt=t;R.brk=brk;
  const inTurn=G.state==='enemy'&&G.en===e&&G.strikes,s=inTurn&&G.strikes.find(q=>!q.fake),T=G.et;let o=gsIdle(t),key='idle';
  if(s&&!(s.cx&&T<s.impact)&&T>=s.start){const c=gsCardT(s,T);if(c<96){key='atk';o=gsKeyAt(GS_RAM,c);gsRamPP(o,c);gsFace('atk',c,o);R.gsHit=T-s.impact}}
  if(key!=='atk')R.gsHit=null;
  if(key==='idle'&&!brk&&G.bored&&G.state==='cmd'&&e===G.en&&t-G.bored.at<GS_BORED_LEN){key='bored';R.boredT=t-G.bored.at;o=gsFace('bored',R.boredT,gsBoredPose(R.boredT))}
  /* 立て直し（gs_rec）：かけらを奥へひったくって起き（6F、少し行き過ぎて戻る）、16F後から、もとの所へにじり寄る */
  const rd=!brk&&R.recAt!=null&&key!=='atk'?t-R.recAt:-1;if(rd>=0&&rd<GS_REC){const I=Object.assign({},GSB,{gsx:14,gsfa:0,gsfy:0}),Bp=GSBRK(t),u=ease.back(cl01(rd/6)),o2={};for(const k in I)o2[k]=Bp[k]+(I[k]-Bp[k])*u;
   if(rd>=16)o2.gsx=lerp(14,0,ease.io(cl01((rd-16)/30)));o=gsFace('rec',rd,o2)}
  /* パリィされ（大だけ） */
  if(inTurn){for(const q of G.strikes){if(q.done&&q.res==='parry'&&!q.cx&&!q.fake&&!R.seen.has(q)){R.seen.add(q);R.rx.push({at:t-Math.max(0,G.et-q.impact),kind:'b'})}}}
  R.rx=R.rx.filter(r=>t-r.at<STOP+70);
  for(const r of R.rx){const d=t-r.at;slBl(o,GS_KIT,brk&&d>=STOP?1:pryW(r,d));if(d>=0&&d<STOP)o.gsshv=(o.gsshv||0)+((t&1)?1:-1)*2*(1-d/STOP)}
  /* ブレイク（gs_brk）：はね返されて落ちたころ（止まりの16F後）から16Fで、平たくくずれ、かけらが主人公の側へ滑ってくる */
  if(brk){const r=R.rx.length?R.rx[R.rx.length-1]:null,T0=r?r.at+STOP+16:(R.brkAt||t),u=ease.io(cl01((t-T0)/16));if(u>0)slBl(o,GSBRK(t),u)}
  for(const r of R.rx)gsPryPP(o,r,t-r.at,brk);
  /* 表情（案 a・b）：はね返されて目をつぶる／くずれて目を回す */
  if(brk)gsFace('brk',t-(R.brkAt||t),o);else if(R.rx.some(r=>t-r.at<STOP+40))gsFace('pry',0,o);
  /* やられ（gs_hurt）。ブレイク中は gs_rec の押され方。まほうもふつうのやられで受ける */
  if(e.hurt>0&&!R.lastHurt&&G.state!=='enemy'){const pv=R.hurt[R.hurt.length-1],two=!!pv&&t-pv.at<30;R.hurt.push({at:t,two,brk})}R.lastHurt=e.hurt;
  R.hurt=R.hurt.filter(h=>t-h.at<40);
  {let A=0,Bk=0;for(const h of R.hurt){const d=t-h.at;if(d>=0&&d<6)o.gsshv=(o.gsshv||0)+((t&1)?1:-1)*1.6*(1-d/6);if(h.two)Bk=Math.max(Bk,kb(d,h.brk?8:9));else A=Math.max(A,kb(d,6))}
   const m=Math.max(A,Bk);if(m>0)gsFace('hurt',0,o);if(m>0){if(brk){o.gsq+=.25*A-.3*Bk;o.gsx=(o.gsx||0)+1.5*A+2.5*Bk;o.gsln=(o.gsln||0)+.2*m}
    else{o.gsq=(o.gsq||0)+.4*A-.4*Bk;o.gsln=(o.gsln||0)+.3*m;o.gsx=(o.gsx||0)+2*A+3.5*Bk;o.gsfr=(o.gsfr==null?.38:o.gsfr)+.18*m}}}
  {const fc={gse:o.gse,gsel:o.gsel,gsgl:o.gsgl};R.posture=Object.assign(slMix(R,key,o,t),fc)/* 表情は混ぜない（いまの動きのもの） */}return R.posture}
 function gsFx2(B,J,R,e,t,oy){const V=GSV[gsTint(e)]||GSV.n;for(const r of R.rx)slSplash(B,J.c[0],t-r.at-STOP-16,V,6,oy);
  const hp=[Math.round(J.front[0])+4,Math.round(J.front[1])],C=['#0c0614',mixC(V.gel[1],'#0c0614',.35),V.gel[3]];for(const h of R.hurt)slOoze(B,h.two?[hp[0],hp[1]-2]:hp,t-h.at,h.two?9:6,C,oy)}
 /* ---- 出現・ひまなとき・撃破（T163）：design/v2/slime.js の sl_enter・sl_bored・sl_down と gs_enter・gs_bored・gs_down ----
    群れの出現：くらやみの側（右）から床の膜が30Fかけてのび、膜の上に奥の一匹から順に（26Fから10Fおき、一匹16Fで）寒天が盛り上がって立ち、少し行き過ぎて戻る。
      最後に気配の粒が一つ、奥から前へ通り、通りすぎる一匹ごとにふるっと震える（130F）。
    群れのひまなとき：寒天の量が膜をつたって前の一匹から奥の一匹へ流れ（前は低く細く、奥は太る）、粒は前から奥へ一度だけ通る。全員が少しうしろへ反り、
      まん中の一匹の中を泡が一つのぼる。しばらくして量が前へ戻る（140F）。一匹しか立っていなければ、量は流れない。
    群れの撃破：資料集では、残るのはまん中の一匹。ゲームでは前から倒れるので、最後に倒した一匹が、とどめでふるえて膜へ溶けて沈む（まほうでまとめて倒したときは、まん中の一匹）。
      持ち物（さびた柄）が床に残り、膜がくらやみの側へ引いていくのに引きずられて消える。撃破の札（閃光と「撃破！」）は、その一匹の位置で出す。
      撃破の時間は、資料集の96Fを、ゲームの撃破の長さに合わせて写す（ほかの敵と同じ）。閃光は資料集のかけらの時刻（8F）。芯のかけらは ko2.js の KOMAT.sl
    金色の出現：くらやみの側の外から四度あわてて跳ねてきて、振り返り、主人公に気づくと背がのびて震え、かけらを奥へ移す（110F）。
      カードの始めの位置は、ゲームの画面ではまだ見えるので、跳ねてくる36Fのあいだだけ画面でずらす（GS_EN_OFF。→ 仮）。
    金色のひまなとき：うしろへ身をかたむけて背をのばし、かけらをゆっくり一回転させて確かめ、小さく満足げに震える（130F）。
    金色の撃破：とどめでふるえ、閃光。寒天は床に平たく溶け、かけらのまわりの澄んだ丸だけが残り、床をはってくる暗い点がそのふちで止まる。
      資料集は丸を残したまま終わるが、床に残さない決まり（T163）なので、最後の16Fで丸と点もほどけて消える（→ 仮） ---- */
 const SL_FL0=30,SL_RS=26,SL_RG=10,SL_RD=16,SL_ENTER_LEN=130,SL_BORED_LEN=140,SL_FLASH=8,SL_FLASH_Y=9;
 const KOSL={frag:['#444f22','#2e381a','#5e5c64','#2a3016'],smoke:['#2a3018','#3a4224']},KOGS={frag:['#665022','#4a3818','#806a36','#3c2e14'],smoke:['#3a2e16','#4c3e22']};
 const SL_DOWN_SRC=96,slDT=e=>Math.min(SL_DOWN_SRC,Math.round(Math.max(0,koDownD()||0)*SL_DOWN_SRC/downLen(e)));
 function slEnterPose(t,N,D,te){const o=slIdle(t,N,D),n=D.length,span=(SLU[D[n-1]].dx-SLU[D[0]].dx)*SLS.k+30;o.slBead=-1;o.slF0=span*(1-ease.io(cl01(te/SL_FL0)));
  D.forEach((i,p)=>{const u=(te-SL_RS-(n-1-p)*SL_RG)/SL_RD;o['slv'+i]=u<=0?0:u<1?ease.back(u):1;if(u>0&&u<1)o['slq'+i]+=.25*Math.sin(u*Math.PI*2)});
  const tb=SL_RS+(n-1)*SL_RG+SL_RD+14;if(te>=tb&&te<tb+40){o.slBead=(te-tb)/40;o.slBeadTo=D[0];D.forEach((i,p)=>{const d=Math.abs(1-o.slBead-(n>1?p/(n-1):0));if(d<.12)o['slq'+i]+=(.12-d)*2.2})}
  return o}
 function slBoredPose(t,N,D,tb){const o=slIdle(t+30,N,D);o.slBead=-1;const g=tb<20?0:tb<56?ease.io((tb-20)/36):tb<84?1:tb<118?1-ease.io((tb-84)/34):0;
  if(tb>=8&&tb<34){o.slBead=1-(tb-8)/26;o.slBeadTo=D[0]}/* 粒は前から奥へ（いつもと逆） */
  const f=D[0],b=D[D.length-1];if(f!==b){o['slv'+f]=1-.14*g;o['slw'+f]=1-.14*g;o['slq'+b]-=.1*g;o['slw'+b]=1+.16*g}
  for(const i of D)o['sll'+i]=.14*g*(1+.4*Math.sin(tb*.05+SLU[i].ph));return o}
 /* 泡：まん中の一匹の中を、一つだけゆっくりのぼる（光らない） */
 function slBubble(B,J,D,d,V,oy){if(d<0||d>=26)return;const m=D.includes(1)?1:D[D.length>>1],s=J.sl[m];if(!s||!s.H)return;const x=s.c[0]+2+Math.sin(d*.4),y=oy-3-d*(s.H-4)/26;
  for(const[dx,dy]of[[0,-1],[-1,0],[1,0],[0,1]])if(B.tag(Math.round(x+dx),Math.round(y+dy))===1)B.set(x+dx,y+dy,V.gel[3],1)}
 /* 撃破：u＝最後に倒した一匹。とどめでふるえ（10F）、膜へ溶けて沈み（26F）、42Fから膜がくらやみの側へ引いていく */
 function slDownPose(t,N,u,td,R){R.dead=R.dead.filter(d=>d.i!==u&&t-d.at<SL_DIE);const D=[u].concat(R.dead.map(d=>d.i)).sort((a,b)=>a-b),o=slIdle(t,N,D);o.slBead=-1;
  for(const dd of R.dead){const d=t-dd.at,i=dd.i;if(d<0)continue;if(d<6){o['slx'+i]=((t&1)?1.2:-1.2);o['slq'+i]+=.3}else{const w=ease.io(cl01((d-6)/(SL_DIE-6)));o['slv'+i]=1-w;o['slq'+i]=lerp(.3,1.4,w)}}
  if(td<10){o['slq'+u]+=.5-.06*td;o['sll'+u]=.3;o['slx'+u]=td<4?((t&1)?1.2:-1.2):0}else{const w=ease.io(cl01((td-10)/26));o['slv'+u]=1-w;o['slq'+u]=lerp(.3,1.4,w)}
  o.slF0=((SLU[D[D.length-1]].dx-SLU[D[0]].dx)*SLS.k+36)*ease.io(cl01((td-42)/42));o.slA=D;return o}
 /* 床に残ったさびた柄：膜が引くのにつれて、奥へ引きずられ、くらやみへ消える（96Fのうちに消えて、床に残らない） */
 function slHilt(B,ox,u,D,td,oy){if(td<30)return;const k=SLS.k,home=ox+SLU[u].dx*k,w=ease.io(cl01((td-46)/38)),x0=Math.round(lerp(home-4,ox+SLU[D[D.length-1]].dx*k+26,w)),y=oy-1;
  if(w>=1||x0>B.w-2)return;const fade=w>.75?(1-w)/.25:1;for(let i=0;i<10;i++){if(fade<1&&slH(i,td)>fade)continue;const c=i<3?SLIRON[1]:i===3?SLRUST[2]:i<8?SLRUST[1]:SLRUST[0];B.set(x0+i,y,c,4);if(i===3){B.set(x0+i,y-1,SLRUST[2],4);B.set(x0+i,y-2,SLRUST[1],4)}}}
 function slKoPose(e,R,t,N,A){if(R.koU==null){const P0=R.A0&&R.A0.length?R.A0:A;R.koU=P0.includes(1)&&P0.length>1?1:P0[P0.length>>1]}
  let o;if(G.ko.down0!=null){const td=R.downT=slDT(e);if(R.koFrom==null)R.koFrom=R.prev||slIdle(t,N,[R.koU]);o=slDownPose(t,N,R.koU,td,R);if(td<4){const sa=o.slA;o=mixP(R.koFrom,o,ease.out(cl01(td/4)));o.slA=sa}}
  else o=R.prev||slIdle(t,N,[R.koU]);o.slN=N;R.key='ko';R.prev=o;R.posture=o;return o}
 /* 撃破の札の場所（ゲームの敵の x からのずれ）：最後に倒した一匹の家 */
 const slKoX=e=>{const R=st(e);return R.koU==null?0:Math.round(SL_OX+SLU[R.koU].dx*SLS.k)};
 /* 金色 */
 const GSI2=Object.assign({},GSB,{gsfa:0,gsfy:0}),gsI=p=>Object.assign({},GSI2,p);
 const GS_HOP=[0,9,18,27,36],GS_NO=56,GS_ENTER_LEN=110,GS_EN_OFF=24/* 出現の始めに画面で右へずらす量（画面の外から跳ねてくる） */,GS_BORED_LEN=130,GS_GONE=80;
 const GS_ENTER_KS=[{t:0,p:gsI({gsx:48,gsln:.25,gsfr:-.3})},{t:36,p:gsI({gsx:0,gsln:.25,gsfr:-.3}),e:'out'},{t:42,p:gsI({gsln:.38,gsfr:-.32,gsq:-.08})},{t:GS_NO-2,p:gsI({gsln:.38,gsfr:-.32,gsq:-.08})},
  {t:GS_NO+3,p:gsI({gsln:.34,gsq:-.3,gsfr:.1}),e:'out'},{t:GS_NO+10,p:gsI({gsln:.3,gsq:-.16,gsfr:.55})},{t:GS_NO+24,p:GSI2},{t:GS_ENTER_LEN,p:GSI2}];
 function gsEnterPose(te){const o=gsKeyAt(GS_ENTER_KS,te);for(let i=0;i<4;i++){const a=GS_HOP[i],b=GS_HOP[i+1];if(te>=a&&te<b){const u=(te-a)/(b-a);o.gsy=Math.sin(u*Math.PI)*5;o.gsq=u<.15||u>.85?.3:-.2}}
  if(te>=GS_NO&&te<GS_NO+20)o.gsshv=((te&1)?.7:-.7)*(1-(te-GS_NO)/20);if(te>=GS_NO+24)gsIdlePP(o,te-GS_NO-24);return o}
 const GS_BORED_KS=[{t:0,p:GSI2},{t:16,p:gsI({gsln:.22,gsq:-.12,gsfy:.06})},{t:84,p:gsI({gsln:.22,gsq:-.12,gsfy:.06,gsfa:Math.PI*2})},{t:96,p:gsI({gsfa:Math.PI*2})},{t:GS_BORED_LEN,p:gsI({gsfa:Math.PI*2})}];
 function gsBoredPose(tb){const o=gsKeyAt(GS_BORED_KS,tb);if(tb>=84)o.gsfa-=Math.PI*2/* 一回りして同じ向き。立ちへ戻るときに逆へ回らないように */;
  if(tb>=96&&tb<110)o.gsq+=.14*Math.sin((tb-96)/14*Math.PI*3)*(1-(tb-96)/14);if(tb<4||tb>=110)o.gsshv=(tb%9<2)?((tb>>1)%2?.5:-.5):0;return o}
 const GS_DOWN_KS=[{t:0,p:gsI({gsq:.45,gsln:.3,gsx:1})},{t:8,p:gsI({gsq:.2,gsln:.25,gsx:2})},{t:36,p:gsI({gsq:2.6,gsln:0,gsx:2,gsfr:.3,gsfy:-.2}),e:'out'},{t:SL_DOWN_SRC,p:gsI({gsq:2.8,gsx:2,gsfr:.3,gsfy:-.2})}];
 function gsDownPose(td){const o=gsKeyAt(GS_DOWN_KS,td);if(td<8)o.gsshv=(td&1)?1:-1;o.gsfade=td<34?0:Math.min(1,(td-34)/26);return o}
 /* 床をはってくる暗い点（くらやみ）：画面の右のはしから来て、かけらのまわりの丸のふちで止まる。最後の16Fで、丸ごとほどけて消える */
 function gsDownFx(B,J,td,ox,oy){const d=td-56;if(d>=0){const stop=J.shard[0]+7,x1=ox+(LW-EX)+4;for(let i=0;i<9;i++){const h=slH(i,23),x=Math.max(stop+h*3,x1-d*(1.1+h*.8)-i*3),y=oy-(i%3===0?1:0);if(x<B.w)B.set(x,y,i%2?'#0c0614':'#22142e',5)}}
  if(td>=GS_GONE){const g=(td-GS_GONE)/(SL_DOWN_SRC-GS_GONE);for(let i=0;i<B.c.length;i++)if(B.c[i]&&slH(i%B.w,(i/B.w)|0)<g*1.05){B.c[i]=0;B.t[i]=0}}}
 /* ---- 登録（T132の形）。T163 で ?new なしでも新しい絵にした（neu を外した）。技（T161。act）、パリィされ・ブレイク・やられ（T162。own・star）、出現・ひまなとき・撃破（T163。down・bored・enter） ----
    still：息は骨組みの slIdlePP・gsIdlePP で出すので、ゲームの揺れ（idle）をかけない。shw：−1＝ゲームの影を描かない（群れは床の膜、金色は自分の影を描く）。
    own：弾かれ・斬られの押され方は骨組みの姿勢で出すので、ゲームの押し（G.knock・hurtDx）は重ねない */
 defKind({is:isSL,act:true,own:true,/* 跳ぶのは骨組みの一匹ずつなので、ゲームの寄せ（群れごと前へ）は重ねない */slide:()=>0,nat:true,noTint:true,still:true,dy:true,
  size:[SLW,SLHH],posture:slPose,
  draw:(B,e,R,posture,t)=>{const ox=(SLW>>1)+SL_OX,near=slNear(ox),J=slimeFig(B,ox,SLFL,Object.assign({near},SLS),Object.assign({tint:e.tint||'n'},posture),t);R.gel=(SLV[e.tint||'n']||SLV.n).gel[2];
   if(R.downT!=null){slHilt(B,ox,R.koU,posture.slA,R.downT,SLFL);return J}if(R.enterT!=null)return J;if(R.boredT!=null)slBubble(B,J,posture.slA,R.boredT-62,SLV[e.tint||'n']||SLV.n,SLFL);
   if(R.pl2)slSplat(B,G.et,R.pl2,near,SLFL);slFx2(B,J,R,e,t,SLFL);return J},
  /* 合図の場所：次に跳ぶ一匹（番の外では、いちばん前に立つ一匹）の、体の前の上のふち（資料集の cues。一撃ごと） */
  tip:(e,R,x,y,s)=>{const pl=R.pl2,j=pl&&s?pl.S.indexOf(s):-1,u=j>=0&&R.J.sl[pl.U[j]];return scr(u?u.cue:R.J.tip,x,y,SLW,SLHH)},
  /* ブレイクの星：まん中の一匹の上（資料集の slStar。まん中が倒れていれば、いちばん前に立つ一匹） */
  star:(J,x,y)=>{const s=J.sl[1]||J.sl.find(Boolean)||{c:J.c};return scr([s.c[0]+1,Math.min(s.c[1],SLFL-8)-9],x,y,SLW,SLHH)},
  shw:()=>-1,
  down:e=>({len:downLen(e),flash:SL_FLASH,y:SL_FLASH_Y,mat:KOSL,x:slKoX(e)}),bored:()=>({len:SL_BORED_LEN,taps:[]}),enter:()=>SL_ENTER_LEN});
 defKind({is:isGS,act:true,own:true,slide:()=>0,nat:true,noTint:true,still:true,dx:true,dy:true,
  size:[GSW,GSHH],posture:gsPose,
  draw:(B,e,R,posture,t)=>{const ox=GSW>>1,near=slNear(ox),J=gslimeFig(B,ox,GSFL,Object.assign({near},GSS),Object.assign({tint:gsTint(e)},posture),t);if(R.downT!=null){gsDownFx(B,J,R.downT,ox,GSFL);gsDropFx(B,J,R.downT,near,GSFL);return J}if(R.enterT!=null)return J;gsSplat(B,R.gsHit,near,GSFL);gsFx2(B,J,R,e,t,GSFL);return J},
  /* 合図の場所：体の前の上のふち（体当たりでは平らな前の面。資料集の tip） */
  tip:(e,R,x,y)=>scr(R.J.tip,x,y,GSW,GSHH),star:(J,x,y)=>scr([J.c[0],Math.min(J.c[1],GSFL-8)-9],x,y,GSW,GSHH),
  shw:()=>-1,
  down:e=>({len:downLen(e),flash:SL_FLASH,y:SL_FLASH_Y,mat:KOGS}),bored:()=>({len:GS_BORED_LEN,taps:[]}),enter:()=>GS_ENTER_LEN,flee:()=>GSLOOK==='now'?0:GS_FLEE_LEN});
});
