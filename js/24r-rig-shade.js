/* ===== 骨組み：影の剣士・うそつきの影（design/v2/shade.js。T093・T094・T008）。
   共有の部分（Buf・knight・st・mixP など）と入口（render・on・tip など）は js/24r-rig.js。ここの名前は、ほかの骨組みのファイルと一つの入れ物（RIG の中）を分けあう（RIG.def で登録し、読みこみ終わりに一つにまとめる。T129）。
   ほかの骨組みのファイルの名前も使えるが、使うときはそのファイルの名前を grep で引く。 ===== */
RIG.def('shade',function(){
 /* ---- 影の剣士・うそつきの影（design/v2/shade.js の SPEC.shadeK・SPEC.shadeMK・SHV・shadeDraw） ----
   2体とも影の剣士の大きさ（k=.86）で描く。うそつきの影の1.25倍は、ゲームがキャンバスごと拡大する（EN の sc）ので、資料集の k=1.075 と同じ大きさになる */
 const W_LONG={len:21,w:1.1,col:'#d8dce8',hi:'#ffffff',lo:'#7a8098',guard:'#2a1a22',guardHi:'#6a4a50',grip:'#2a1a22',gw:2};
 const SHADE={hk:1.2,lk:.9,k:.86,pal:PAL_GUARD,helm:{type:'kettle'},cape:{len:11,col:'#3a4054',hi:'#6a7488',lo:'#1a1c24',tatter:3},w:W_LONG,
  pose:{ua:1.85,fa:2.75,sw:3.7,ua2:1.45,fa2:1.85,ff:-6,fb:6,cr:1.5,lean:.1}};
 const SHADE_M=Object.assign({},SHADE,{cape:{len:16,col:'#3a4054',hi:'#6a7488',lo:'#1a1c24',tatter:6}});
 /* 剣は体より明るい灰紫（合図が出る場所）。覚悟の段：拾われた影がくらやみにのまれていく。剣の色は変えない。のまれるほど影にない目が開く（光らない） */
 const SHBL=['#3a3250','#6a5e8a','#a89cc8'],SHEYE='#7a2a4a';
 const SHV={n:{body:['#08060e','#120d1c','#1c1529','#2a2040'],rim:'#56467a',tail:'#0a0710',rip:0,eyes:0,tailW:1},
  r:{body:['#0c0408','#1c0a12','#2c121c','#40202c'],rim:'#6a3a4e',tail:'#100608',rip:.35,eyes:0,tailW:1},
  k:{body:['#030205','#09070c','#110e16','#1c1824'],rim:'#46405a',tail:'#020103',rip:.35,eyes:1,tailW:2},
  v:{body:['#0a0414','#180a2a','#28143e','#3c2058'],rim:'#6a4a96',tail:'#0c0418',rip:.5,eyes:3,tailW:2}};
 /* ふつうの騎士として描いてから、明るさで3段の影色に置きかえる。剣（剣なしで描いたときにない画素）だけ明るい灰紫（design/v2/shade.js の shadeDraw）。
    stretch＝後ろのかかとより前を、前へ引きのばす（のびる）／flat＝床へ倒れて平たくなる（0〜1）／rip＝輪郭のゆらぎ／cut＝斬られた筋（すき間）。
    先に影色の絵を作ってから、出力の画素ごとに元の画素を引く（のばしても、すき間ができない）。背中側（上と右）の内側1画素を明るくして、暗い背景に溶けないようにする */
 function shadeDraw(B,ox,oy,S,posture,T,tint){const V=SHV[tint]||SHV.n;
  /* mimic＝主人公の形（丸い兜・羽根飾り・マント・盾）に入れかわる（shM_bored）。形だけ主人公の骨組み（js/24h-hero.js）から借りる */
  let W1,J,W2;if((posture.mimic||0)>.5&&typeof HERO!=='undefined'){const a=HERO.fig(B.w,B.h,ox,oy,posture,T,S.k,true);W1=a.B;J=a.J;W2=HERO.fig(B.w,B.h,ox,oy,posture,T,S.k,false).B}
  else{W1=new Buf(B.w,B.h);J=knight(W1,ox,oy,S,posture,T);W2=new Buf(B.w,B.h);knight(W2,ox,oy,S,Object.assign({},posture,{sw:null,sw2:null}),T)}
  const flat=posture.flat||0,st=posture.stretch||0,rip=Math.max(posture.rip||0,V.rip),ax=J.footB?J.footB[0]:ox,cut=posture.cut||0;
  const X=(x,y)=>{let nx=x<ax?ax-(ax-x)*(1+st):x;if(rip)nx+=Math.round(Math.sin(y*.9+T*.6)*rip);return nx},Y=y=>oy-(oy-y)*(1-flat);
  const tx=Math.round(X(ax,oy-1));for(let x=tx-2;x<B.w;x++){B.set(x,oy-1,V.tail,3);if(V.tailW>1&&(x<tx+30||(x*3+T)%7))B.set(x,oy-2,V.tail,3)}
  const L=c=>{if(!c||c[0]!=='#')return .2;const n=parseInt(c.slice(1),16);return(((n>>16)&255)*.3+((n>>8)&255)*.59+(n&255)*.11)/255};
  const src=new Buf(B.w,B.h);let x0=B.w,x1=0,y0=B.h;
  for(let i=0;i<W1.c.length;i++){const c=W1.c[i];if(!c)continue;const x=i%B.w,y=(i/B.w)|0,blade=!W2.c[i],l=L(c),SP=V.body;
   if(cut&&!blade){const ly=oy-cut*.62*J.k*14+(x-ox)*.45;if(Math.abs(y-ly)<1)continue}
   src.set(x,y,blade?(l>.75?SHBL[2]:l>.45?SHBL[1]:SHBL[0]):(l>.5?SP[3]:l>.3?SP[2]:l>.15?SP[1]:SP[0]),blade?2:1);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y)}
  const out=new Buf(B.w,B.h),dx0=Math.floor(X(x0,y0))-4,dy0=Math.floor(Y(y0))-1;
  for(let y=Math.max(0,dy0);y<=Math.min(B.h-1,oy+1);y++)for(let x=Math.max(0,dx0);x<=Math.min(B.w-1,x1+4);x++){
   let sx=x;if(rip)sx-=Math.round(Math.sin(y*.9+T*.6)*rip);if(sx<ax)sx=ax-(ax-sx)/(1+st);const sy=oy-(oy-y)/Math.max(1-flat,.07);
   let ssx=Math.round(sx),ssy=Math.round(sy);if(cut&&ssy<oy-cut*.62*J.k*14+(ssx-ox)*.45)ssx-=1;
   const c=src.get(ssx,ssy);if(c)out.set(x,y,c,src.tag(ssx,ssy))}
  if(flat<.6)for(let i=0;i<out.c.length;i++){if(out.t[i]!==1)continue;const x=i%B.w,y=(i/B.w)|0;if(!out.get(x,y-1)||!out.get(x+1,y))out.c[i]=V.rim}
  for(let i=0;i<out.c.length;i++)if(out.c[i]){B.c[i]=out.c[i];B.t[i]=out.t[i]}
  if(V.eyes&&flat<.5){const ey=[[J.sc,[0,1]],[J.head,[-2,0]],[J.head,[1,0]]].slice(0,V.eyes);for(const[p0,o]of ey){const q=[Math.round(X(p0[0],p0[1])+o[0]),Math.round(Y(p0[1])+o[1])];if(B.get(q[0],q[1])&&(T+q[0]*7)%140>6)B.set(q[0],q[1],SHEYE,1)}}
  const tr=v=>Array.isArray(v)?(v.length===2&&typeof v[0]==='number'?[X(v[0],v[1]),Y(v[1])]:v.map(tr)):v;for(const k in J)if(k!=='k')J[k]=tr(J[k]);return J}
 /* 立ち絵（sh_idle・shM_idle）：腰が120Fでゆっくり上下し、90Fに一度、10Fだけ輪郭がゆらぐ */
 const SH_IDLE=t=>Object.assign({},PDEF,SHADE.pose,{cr:1.9-.4*Math.cos(t/120*TAU),rip:(t%90<10)?.6:0});
 /* ---- 影の技（design/v2/shade.js の sh_strike・sh_feint・sh_two・shM_feint・shM_dfeint）：資料集のキーを、ゲームの撃の時刻に置き直す ----
    キーは基本の姿勢（PDEF＋SHADE.pose）との差。補間は行き先のキーの ease（無ければ io）。足は動かさない（寄るのはゲームの lungeDist、体は stretch でのびる） */
 const SHW={ua:-2.4,fa:-1.8,sw:-1.2,lean:-.12,cr:2.2},SHS={ua:2.75,fa:2.55,sw:2.3,lean:.32,cr:1,stretch:.85};/* 振りかぶり／のびる斬りの当たり */
 const SHL={ua:1.25,fa:.75,sw:.45,lean:-.04,cr:3.2},SHR={ua:-2.55,fa:-2.75,sw:-2.65,lean:.22,cr:1,stretch:.85};/* 脇構え（剣を低く後ろへ）／すくい上げの当たり */
 const SHF={ua:3.3,fa:3.5,sw:3.4,lean:.2,cr:1.5,stretch:.35,rip:1.6},SHF0=Object.assign({},SHF,{stretch:0,rip:2}),SHF1=Object.assign({},SHF,{stretch:0,rip:.4});/* ふり／縮む／縮んで止まった姿勢（うそつきの影） */
 const SHBASE=Object.assign({},PDEF,{ua:1.85,fa:2.75,sw:3.7,ua2:1.45,fa2:1.85,ff:-6,fb:6,cr:1.5,lean:.1,flat:0,stretch:0,rip:0,cut:0});
 function shKeys(){const ss=G.strikes.filter(s=>!s.cx&&!s.ping),ks=[{t:0,p:{}}];let last=0;
  const put=(t,p,e)=>{t=Math.max(t,last);ks.push({t,p,e});last=t};
  for(let i=0;i<ss.length;i++){const s=ss[i],nx=ss[i+1],pv=ss[i-1],liar=pv&&pv.fake&&pv.aft==='afShadeM';
   if(s.fake){/* ふり：振りかぶって止まり（紫の輪）、ふりの時刻にのびかけて止まり、縮む。影の剣士は振りかぶりへ戻り、うそつきの影は縮んだ姿勢のまま */
    if(liar){put(s.fk-4,SHF1);put(s.fk,Object.assign({},SHF,{stretch:.5}),'in');put(s.fk+6,SHF1)}
    else{put(s.cue-14,{});put(s.cue,SHW,'out');put(s.fk-4,SHW);put(s.fk,SHF,'in');if(s.aft==='afShadeM')put(s.fk+8,SHF1);else{put(s.fk+8,SHF0);put(s.fk+16,SHW,'io')}}
    continue}
   const h=s.impact;
   if(nx&&!nx.fake&&nx.iv){/* 本物が2回続く：脇構えで止まり、すくい上げて頭上で止まる */put(s.cue-14,{});put(s.cue,SHL,'out');put(h-4,SHL);put(h,SHR,'in');put(h+3,SHR);put(h+6,SHW,'out');continue}
   if(liar)put(h-4,SHF1);else if(s.iv||(pv&&pv.fake))put(h-4,SHW);else{put(s.cue-14,{});put(s.cue,SHW,'out');put(h-4,SHW)}
   put(h,SHS,'in');put(h+8,SHS);if(!nx){put(h+12,Object.assign({},SHS,{stretch:.3}));put(h+26,{},'io')}else put(h+20,{},'io')}
  return ks}
 function shAtkAt(e,T){const R=st(e);if(R.skFor!==G.strikes){R.skFor=G.strikes;R.sk=shKeys()}const ks=R.sk;let a=ks[0],b=ks[0];
  for(let i=0;i<ks.length;i++){if(ks[i].t<=T)a=ks[i];if(ks[i].t>=T){b=ks[i];break}if(i===ks.length-1)b=ks[i]}
  const A=Object.assign({},SHBASE,a.p),Bp=Object.assign({},SHBASE,b.p);if(a===b||b.t===a.t)return A;
  const u=EZ[b.e||'io'](cl01((T-a.t)/(b.t-a.t))),o={};for(const k in Bp)o[k]=typeof A[k]==='number'&&typeof Bp[k]==='number'?A[k]+(Bp[k]-A[k])*u:(u<.5?A[k]:Bp[k]);return o}
 /* パリィされ（design/v2/shade.js の SK＝knightKit＋影）：小＝剣がはね上がり、のびた体が一瞬で縮んで輪郭がゆらぐ。大＝床へ半分倒れて平たくなり、ゆらぎながら起き上がる */
 function shPry(kind,hp){if(kind==='s')return{ua:hp.ua+.55,fa:hp.fa+1.2,sw:hp.sw+1.9,x:(hp.x||0)+3,lean:(hp.lean||0)-.2,hd:-.15,stretch:0,rip:2};
  return{ua:4.9,fa:5.4,sw:5.8,ua2:.6,fa2:.3,x:(hp.x||0)+4,lean:-.4,hd:-.35,cr:1.5,stretch:-.1,flat:.45,rip:3}}
 /* ブレイク（sh_brk）：床へ倒れて平たい影になり、剣士の形のまま床に伸びる。ときどき輪郭がゆらぐ */
 const SHBRK=t=>Object.assign({},SHBASE,{flat:.86+Math.sin(t*.07)*.02,rip:.6,ua:1.6,fa:1.9,sw:2.5,lean:.15,hd:.4,cr:3});
 /* 出現：床の影のまますべってきて、一気に立ち上がる（少し背が伸びすぎて収まる）。110F */
 const SH_ENTER=KS([[0,{x:-30,flat:1}],[40,{x:0,flat:1},'out'],[52,{x:0,flat:-.08},'out'],[58,{flat:.04}],[62,{flat:0}],[110,{}]]),SH_ENTER_LEN=110;
 const shEnter=T=>{const o=keyAt(SH_ENTER,T);if(T>=40&&T<58)o.rip=1.2;return o};
 /* ひまなとき：影の剣士は首だけ後ろへ向けて尾の先（持ち主のほう）を見る（160F）。うそつきの影は主人公の形に入れかわって同じ構えで息をする（180F）。光らない */
 const SH_BORED=KS([[0,{}],[30,{}],[44,{hd:-.35,lean:-.15,sw:3.2},'io'],[96,{hd:-.35,lean:-.15,sw:3.2}],[110,{},'io'],[160,{}]]);
 const SHM_MIM={ua:2.2,fa:2.0,sw:-2.3,lean:.05,cr:1},SHM_BORED=KS([[0,{}],[40,{}],[48,SHM_MIM,'io'],[130,SHM_MIM],[140,{},'io'],[180,{}]]);
 function shBored(e,T){if(e.key!=='shadeM'){const o=keyAt(SH_BORED,T);o.rip=(T%90<10)?.6:0;return o}
  const o=keyAt(SHM_BORED,T);o.mimic=T>=46&&T<132?1:0;if(T>=44&&T<50||T>=128&&T<134)o.rip=2;return o}
 /* 撃破：輪郭が大きくゆらいで床に倒れ、平たい影になって、尾をたどって画面の外へ引きずられる。資料集の130Fを【撃破の長さ】へ縮める（ko2.js の koCore） */
 const SH_DOWN=KS([[0,{}],[6,{lean:-.3,hd:-.3,rip:3},'out'],[20,{flat:1,rip:1},'in'],[36,{flat:1}],[110,{flat:1,x:70},'in'],[130,{flat:1,x:70}]]),SH_DOWN_SRC=130;
 function shDown(e,d){const T=Math.round(Math.max(0,d)*SH_DOWN_SRC/downLen(e)),o=keyAt(SH_DOWN,T);if(T<20)o.rip=2.5*(1-T/20);return o}
 /* 撃破の閃光は倒れはじめの10F後（ko2.js の影の F＝[10,16]）、高さは床から16画素（中ボスは1.25倍） */
 const SH_FLASH=10,SH_FLASH_Y=16;
 /* ---- まほうのやられ（design/v2/shade.js の sh_mhurt・shM_mhurt・sh_mhurtx・shM_mhurtx。T188） ----
    絵は段の番号でなく、まほうの種類（SPELL）で選ぶ。ひかり：上から水色にほどけて薄れ（体の高さの6割まで。足もと・剣・目は残る）、床へ半分引っこんでから一気に立ち上がり直す。
    かみなり・ほのお：先に来るかすかな光の糸一本で兜の上がほんの少しほどけてすぐ戻り、雷・火の塊は影をすり抜けて床に届く（主人公のまほうの絵。影は黒いまま波打つだけ）。
    時刻は資料集の光の当たり（22F）を、ゲームで傷が入った時（d=0）にそろえる。頭上のすき間・光の一筋・魔法陣は主人公のまほうの絵が描く */
 const SH_MS=4,SH_DS=10/* 上から白くほどけきるまで */,SH_BK=SH_MS+18/* 光が抜けて、影が戻りはじめる */,SH_BKE=SH_MS+34,SH_SK=SH_MS+26/* 床へ半分引っこむ */,SH_UP=SH_MS+52/* 立ち上がる */,SH_MH_LEN=108,SH_MX_LEN=36;
 const SHMCOL={'ひかり':['#7fe3ff','#e8fbff'],'かみなり':['#ffe14a','#fff8d0'],'ほのお':['#ff9a3a','#fff3b0']};
 const SH_SINK={flat:.5,cr:2.6,lean:.18,hd:.35,ua:1.6,fa:1.9,sw:2.5};
 const SH_MH=KS([[0,{}],[SH_MS,{lean:-.12,hd:-.25,cr:2},'out'],[SH_MS+12,{lean:-.08,hd:-.2,cr:2.2}],[SH_SK,SH_SINK,'in'],[SH_UP-2,SH_SINK],[SH_UP+4,{flat:-.08},'out'],[SH_UP+8,{flat:.04}],[SH_UP+12,{}],[SH_MH_LEN,{}]]);
 const shHsh=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
 function shMh(M,t){const d=t-M.at,o=keyAt(SH_MH,d);if(d<SH_MS)o.x=(o.x||0)+((t&1)?1:-1)*(1-d/SH_MS);/* 止めの震え */
  if(d>=SH_MS&&d<SH_BKE)o.rip=Math.max(o.rip||0,1.4*(1-Math.max(0,d-SH_BK)/(SH_BKE-SH_BK)));/* ほどけるあいだ、輪郭がゆらぐ */
  if(d>=SH_UP-2&&d<SH_UP+10)o.rip=Math.max(o.rip||0,1.2);/* 立ち上がりは出現と同じ */
  if(d>=SH_UP+12)o.rip=(t%90<10)?.6:0;return o}
 /* かみなり・ほのお：輪郭が波打つだけ（雷は26F、火は34F）。止めで小さく震える */
 function shMx(M,t,P0){const d=t-M.at,fi=M.ty==='ほのお',L=fi?34:26;if(d<0||d>=L)return P0;const o=Object.assign({},P0);o.rip=Math.max(o.rip||0,(fi?2.8:2)*(1-d/L));if(d<4)o.x=(o.x||0)+((t&1)?1:-1)*(fi?.8:.6);return o}
 const shBox=B=>{let y0=1e9,y1=-1,x0=1e9,x1=-1;for(let i=0;i<B.c.length;i++){if(B.t[i]!==1||!B.c[i])continue;const x=i%B.w,y=(i/B.w)|0;y0=Math.min(y0,y);y1=Math.max(y1,y);x0=Math.min(x0,x);x1=Math.max(x1,x)}return{y0,y1,x0,x1}};
 function shMagFx(B,J,e,R,t){const a=G.act;
  /* 先の光（かみなり・ほのお）：かすかな糸一本が兜の上に触れたところだけ、ほんの少しほどけて、すぐ戻る（主人公の糸と同じ時刻） */
  if(a&&a.n===2&&SPELL[a.lv]!=='ひかり'&&J.head){const dr=a.t-(magCast()+5);if(dr>=0&&dr<4){const bb=shBox(B),cx=Math.round(J.head[0]);if(bb.y1>=0)for(let i=0;i<B.c.length;i++){if(B.t[i]!==1||!B.c[i]||B.c[i]===SHEYE)continue;const x=i%B.w,y=(i/B.w)|0;if(y>bb.y0+2||Math.abs(x-cx)>4)continue;if(shHsh(x,y+dr)<.5){B.c[i]=dr<2?'#7fb8c8':'#4a7a90';B.t[i]=5}}}}
  const M=R.mh;if(!M||M.ty!=='ひかり'||R.key!=='mhurt')return;const d=t-M.at,c=SHMCOL['ひかり'];if(d<0||d>=SH_BKE)return;const bb=shBox(B);if(bb.y1<0)return;
  if(d<2){/* 当たりの一瞬：上の輪郭だけが白く縁どられる */for(let x=0;x<B.w;x++)for(let y=0;y<B.h;y++){const g=B.t[y*B.w+x];if(B.c[y*B.w+x]&&(g===1||g===2)){B.set(x,y,'#ffffff',g);break}}return}
  /* うそつきの影：ほどける一瞬だけ、まねていた「ふり」の影が本体のうしろへずれて見え、すぐ重なり直す */
  if(e.key==='shadeM'&&d<SH_MS+12){const dx=d<5?(d-1)*2:Math.round(7*(1-(d-5)/(SH_MS+7))),V=SHV[e.tint]||SHV.n;if(dx>0){const T2=new Buf(B.w,B.h);shadeDraw(T2,OX+dx,H,SHADE_M,Object.assign({},R.posture,{hd:(R.posture.hd||0)+.2,lean:(R.posture.lean||0)+.06,rip:1.2}),t+3,e.tint);
    for(let i=0;i<T2.c.length;i++){if(T2.t[i]!==1||B.c[i])continue;const x=i%B.w,y=(i/B.w)|0,edge=!T2.c[i-1]||!T2.c[i+1]||!T2.c[i-B.w];if(edge)B.set(x,y,V.rim,5);else if((x+y)&1)B.set(x,y,V.body[2],5)}}}
  /* 上から水色にほどける：境目より上は光にほどけて薄れ（向こうが見える）、境目は水色に縁どられる。光が抜けると、下から影が戻る。目はくらやみのもの（ほどけない） */
  const yb=bb.y0+(bb.y1-bb.y0)*.62,ys=bb.y0+(yb-bb.y0)*Math.min(1,(d-1)/SH_DS),cl=d<SH_BK?1:1-(d-SH_BK)/(SH_BKE-SH_BK);
  for(let i=0;i<B.c.length;i++){const cc=B.c[i];if(B.t[i]!==1||!cc||cc===SHEYE)continue;const x=i%B.w,y=(i/B.w)|0;if(y>=ys)continue;
   if(shHsh(x,y)>cl*(.35+.65*(ys-y)/(ys-bb.y0+1)))continue;
   if(y>=ys-2){B.c[i]=c[1];B.t[i]=5;continue}
   if(shHsh(x*3,y*7)<.18){B.c[i]=c[0];B.t[i]=5;continue}
   B.c[i]=0;B.t[i]=0}
  /* ほどけた粒が、光の中を上へ昇って消える */
  if(d<SH_MS+22)for(let i=0;i<10+(e.key==='shadeM'?4:0);i++){const h=shHsh(i,17),q=shHsh(i,19),up=(d-2)*(.35+h*.5),px=bb.x0+(bb.x1-bb.x0)*q,py=bb.y0+(yb-bb.y0)*h-up;if((i+d)%3&&py>2)B.set(Math.round(px+Math.sin(d*.2+i)),Math.round(py),(i&1)?c[0]:c[1],5)}}
 /* 影の姿勢を1フレームに1回進める（門番の pose と同じ組み立て。撃破は T009 まで、倒れる前の姿勢のまま） */
 function shState(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;
  let key,T;
  if(e.hurt>0&&!R.lhM&&G.act&&G.act.n===2)R.mh={at:t,lv:G.act.lv,ty:SPELL[G.act.lv]};R.lhM=e.hurt;/* まほうが当たった（T188） */
  if(R.mh&&(G.ko||e.broken||t-R.mh.at>=(R.mh.ty==='ひかり'?SH_MH_LEN:SH_MX_LEN)))R.mh=null;
  if(G.ko){key='ko';T=G.ko.down0!=null?shDown(e,koDownD()):(R.prev||SH_IDLE(t))}
  else if(G.state==='enter'&&G.enter&&G.enter.rig){key='enter';T=shEnter(G.enter.t)}
  else if(e.broken){key='brk';T=SHBRK(t)}
  else if(G.state==='enemy'&&G.strikes&&G.strikes.length){key='atk';T=shAtkAt(e,G.et)}
  else if(R.mh&&R.mh.ty==='ひかり'){key='mhurt';T=shMh(R.mh,t)}/* まほうのやられ（sh_mhurt・shM_mhurt。T188） */
  else if(G.bored&&G.state==='cmd'&&e===G.en){key='bored';T=shBored(e,t-G.bored.at)}
  else{key='idle';T=SH_IDLE(t)}
  if(key==='atk')R.mh=null;/* 敵の番が来たら、まほうのやられはそこで終わる */
  if(key!==R.key){const old=R.key;R.key=key;R.from=R.prev;R.at=t;
   if(key==='brk'){R.dur=16;R.ez='s'}else if(old==='brk'){R.dur=5;R.ez='back'}else if(key==='idle'){R.dur=20;R.ez='io'}else{R.dur=6;R.ez='io'}}
  let posture=T;if(R.from&&t-R.at<R.dur&&key!=='ko'&&key!=='enter'){const u=ease[R.ez](cl01((t-R.at)/R.dur));posture=mixP(R.from,T,u)}
  /* 出現と撃破は資料集のキーのまま（弾かれ・斬られを重ねない）。横へすべる分は画面で動かす */
  if(key==='enter'||(key==='ko'&&G.ko.down0!=null)){R.sdx=(posture.x||0)*SHADE.k*(e.sc||1);posture=Object.assign({},posture,{x:0});R.prev=posture;R.posture=posture;return posture}
  R.sdx=0;
  if(G.state==='enemy'&&G.strikes){const ss=G.strikes.filter(isMain),last=ss[ss.length-1];for(const s of ss){if(s.done&&s.res==='parry'&&!R.seen.has(s)){R.seen.add(s);const kind=s===last?'b':'s';R.rx.push({at:t-Math.max(0,G.et-s.impact),kind,T:shPry(kind,shAtkAt(e,s.impact))})}}}
  R.rx=R.rx.filter(r=>t-r.at<STOP+60);
  for(const r of R.rx){const w=pryW(r,t-r.at);if(w>0)posture=mixP(posture,r.T,w)}
  /* 弾かれた側は横にだけ大きく震えて、だんだん小さく（ゲームの止まり12Fのあいだ） */
  for(const r of R.rx){const d=t-r.at;if(d>=0&&d<STOP){posture=Object.assign({},posture);posture.x=(posture.x||0)+((t&1)?1:-1)*(r.kind==='b'?2:1.4)*(1-d/STOP)}}
  /* やられ（sh_hurt）：刃の通った筋が細いすき間になり、上半分がずれて、ゆらいで閉じる。血も火花も押し下がりも無い。ブレイク中は輪郭が大きくゆらぐだけ（sh_rec） */
  if(R.mh&&R.mh.ty!=='ひかり'&&key!=='atk')posture=shMx(R.mh,t,posture);/* かみなり・ほのお（sh_mhurtx）：波打つだけ */
  if(e.hurt>0&&!R.lastHurt&&!(R.mh&&R.mh.at===t)){const two=R.hurt.length&&t-R.hurt[R.hurt.length-1].at<30;R.hurt.push({at:t,two})}R.lastHurt=e.hurt;
  R.hurt=R.hurt.filter(h=>t-h.at<60);
  if(R.hurt.length){let A=0,Bk=0;for(const h of R.hurt){if(h.two)Bk=Math.max(Bk,kb(t-h.at,9));else A=Math.max(A,kb(t-h.at,6))}const m=Math.max(A,Bk);posture=Object.assign({},posture);
   if(key==='brk')posture.rip=Math.max(posture.rip||0,3*m);else{posture.cut=m>.15?(Bk>A?1.3:1):0;posture.rip=Math.max(posture.rip||0,2.2*m);posture.x=(posture.x||0)+2*A+3*Bk}}
  R.prev=posture;R.posture=posture;return posture}
 /* ---- 登録（T132）。ゲームの段の色は重ねない：覚悟の段は影の色そのもので出す ---- */
 defKind({is:e=>e.kind==='shade',own:true,act:true,dx:true,noTint:true,
  posture:shState,draw:(B,e,R,posture,t)=>shadeDraw(B,OX,H,e.key==='shadeM'?SHADE_M:SHADE,posture,t,e.tint),
  pre:(B,J,e,R,posture,t)=>kinRx(B,J,R,t),
  post:(B,J,e,R,t)=>shMagFx(B,J,e,R,t),
  tip:(e,R,x,y,s)=>scr(tipCut2(R.J,s),x,y),
  star:(J,x,y)=>scr([J.hip[0],H-1],x,y),/* 影は床に伸びているので、星は床の少し上（sh_brk） */
  down:e=>({len:downLen(e),flash:SH_FLASH,y:SH_FLASH_Y,mat:KOSH}),
  bored:e=>({len:e.key==='shadeM'?180:160,taps:[]}),
  enter:()=>SH_ENTER_LEN});
});
