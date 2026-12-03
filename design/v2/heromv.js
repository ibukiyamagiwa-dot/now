/* ===== 主人公のモーション =====
   相手役は門番。敵の合図（白・赤）から当たりまでは28Fで、主人公の受け方を、その当たりの瞬間に重ねて見せる。
   主人公の剣の光・跡・火花は、敵の合図の4色と取り違えないよう、うすい青で描く（まほうの色だけは、ゲームの ほのお・かみなり・ひかり の色）。
   剣は腕で振る：刃は拳から前腕の続きで出し、手首を下へ折らない。 */
const HP_={
 guard:{ua:1.25,fa:-.2,sw:-1.3,ua2:2.95,fa2:3.05,cr:2,lean:-.08},  /* ガード：盾を前へ突き出して受ける（剣は盾の後ろで立てたまま） */
 parry:{ua:2.9,fa:-2.6,sw:-2.2,lean:.15,x:-2},                /* パリィ：当たる直前に、前へ弾く */
 parryFT:{ua:-2.75,fa:-2.2,sw:-1.75,lean:.22,x:-4},            /* パリィの振り切り：止まりが解けたら、刃を頭上まで払い上げて粘る */
 parryHFT:{ua:-2.8,fa:-2.25,sw:-1.8,cr:2,lean:.15,x:2,ff:-9,fb:8},
 parryH:{ua:2.7,fa:-2.4,sw:-2.0,cr:3,lean:.1,x:3,ff:-9,fb:8},  /* 赤をパリィ：腰を落として踏んばる */
 dodge:{x:12,lean:-.35,cr:3,ff:-3,fb:8,ua:1.6,fa:1.9,sw:2.6},  /* ジャスト回避：低く後ろへすり抜ける */
 hurt:{x:6,lean:-.3,hd:-.3,ua:1.2,fa:1.0,sw:2.4,cr:1},         /* やられ */
 magic:{ua:2.2,fa:-1.9,sw:-1.57,cr:.5,hd:.15},                 /* まほう：剣を顔の前に、まっすぐ縦に */
 kneel:{kn:1,lean:.35,ua:1.5,fa:1.7,sw:1.45,hd:.3},            /* 膝をつく（剣を床に突く） */
 early:{ua:2.75,fa:-2.45,sw:-2.0,lean:-.12,cr:-.5}};          /* 早押し：弾こうとして空振り、固まる */
const GW={ua:-2.4,fa:-1.6,sw:-1.2,ua2:1.0,fa2:.6,sw2:.2,x:4,cr:2},GS={ua:2.8,fa:2.6,sw:2.2,x:-40,lean:.3},GREC={ua:-2.2,fa:-1.9,sw:-1.5,x:-22,lean:-.3,hd:-.2,cr:1};
const HC=20,HIT=48;/* 門番の合図と、当たり（28F） */
const hbase=()=>Object.assign({},PDEF,SPEC.hero.pose);
function heroCard(o){const HM={keys:o.hero};const I=MV.find(m=>m.id==='g_idle'),gbase=Object.assign({},PDEF,SPEC.gate.pose);
 return mv({f:'gate',id:o.id,n:o.n,bg:'gate',len:o.len||120,hero:true,cat:o.cat,keys:o.gate||[K(0,{})],
  pp:(P,t)=>{if(!o.gate){Object.assign(P,poseAt0(I,t%I.len,gbase))}if(o.gpp)o.gpp(P,t)},
  heroP:t=>{const P=poseAt0(HM,t,hbase());if(o.hpp)o.hpp(P,t);return P},
  cues:o.cues||[],hits:[],fx:o.fx,post:o.post,cap:o.cap,why:o.why})}
const GSTRIKE=after=>[K(0,{}),K(8,{}),K(HC,GW,'out'),K(HIT-4,GW),K(HIT,GS,'in')].concat(after);
const ghit=(B,x,y,d,col,big)=>{if(d<0||d>=(big?12:8))return;const c=col||HSL;for(let i=0;i<(big?14:8);i++){const a=i/(big?14:8)*TAU+.4,r=2+d*(big?2:1.3);B.set(x+Math.cos(a)*r,y+Math.sin(a)*r*.8,i%2?c[1]:c[0],4)}if(d<(big?5:3)){const r=(big?7:4)-d;for(let i=-r;i<=r;i++){B.set(x+i,y,c[0],4);B.set(x,y+i,c[0],4)}}};
const CPX=HXX+16,CPY=FL-20;/* 刃と刃がぶつかる場所 */
/* 刃の手元と剣先（画面の向き） */
function heroBlade(t,keys){const P=poseAt0({keys},t,hbase()),J=joints(CW-HXX,FL,SPEC.hero,Object.assign({},hbase(),P)),h=J.hdF,tp=add(h,dir(P.sw,SPEC.hero.w.len*SPEC.hero.k));return[[CW-1-h[0],h[1]],[CW-1-tp[0],tp[1]],[CW-1-J.hdB[0],J.hdB[1]]]}
/* 刃そのものを光らせる（u＝つばから剣先へ、どこまで光ったか） */
function bladeGlow(B,h,tp,u,col,t){const dx=tp[0]-h[0],dy=tp[1]-h[1],L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,n=Math.ceil(L);
 for(let i=3;i<=n;i++){const q=i/n;if(q>u)break;const x=h[0]+dx*q,y=h[1]+dy*q,edge=q>u-.12;
  B.set(x+nx,y+ny,col[0],4);B.set(x-nx,y-ny,col[0],4);if(((i+t)&1))B.set(x+nx*2,y+ny*2,col[0],4);else B.set(x-nx*2,y-ny*2,col[0],4);
  B.set(x,y,edge?'#ffffff':col[1],5)}}
/* 刃の振りの跡（太い三日月）：t0〜t1 の剣先を手元から扇で塗る */
function bladeArc(B,keys,t0,t1,cols){for(let s=t0;s<t1;s+=.25){const[h,tp]=heroBlade(s,keys);const k=(s-t0)/(t1-t0);for(let q=.45;q<=1.02;q+=.03){const x=lerp(h[0],tp[0],q),y=lerp(h[1],tp[1],q);B.set(x,y,q>.85||k>.7?cols[0]:cols[1],4)}}}
function afterimage(B,t,P,dx,col){const H=new Buf(CW,CH);knight(H,CW-HXX,FL,SPEC.hero,P,t);const F=new Buf(CW,CH);F.blit(H,true);for(let i=0;i<F.c.length;i++){const x=i%CW,y=(i/CW)|0;if(F.c[i]&&!B.c[i]&&((x+y+t)&1)){if(x+dx>=0&&x+dx<CW)B.set(x+dx,y,col,5)}}}

/* ---------- 出現・待機 ---------- */
heroCard({id:'hh_enter',cat:'enter',n:'出現：階段を降りてくる',len:110,
 hero:[K(0,{x:40,ff:-8,fb:6}),K(10,{x:32,ff:-2,fb:2}),K(20,{x:24,ff:-8,fb:6}),K(30,{x:16,ff:-2,fb:2}),K(40,{x:8,ff:-8,fb:6}),K(52,{x:0,ff:-5,fb:5,ua:1.6,fa:1.9,sw:2.4}),K(64,{ua:1.6,fa:1.9,sw:2.4}),K(70,{},'out'),K(110,{})],
 cap:'剣を下ろしたまま歩いて入ってくる。相手の前で足を止め、剣を起こして構える。',why:'主人公は「下へ降りていく者」。歩いてきて、立ち止まって構える。顔を見せないので、構えるまでの動きが「覚悟を決める」瞬間になる。'});
heroCard({id:'hh_idle',cat:'idle',n:'待機：構えて待つ',len:120,hpp:(P,t)=>{P.cr=(P.cr||0)+Math.max(0,Math.sin(t*.105))*.8},hero:[K(0,{}),K(120,{})],
 cap:'肘を曲げて剣を前に立て、盾を引いて待つ。ゆっくり息をして、肩がわずかに上下する。',why:'いつでも弾ける構え。ボタン一つでガードも攻撃もするので、待機は「どちらにも動ける」姿にした。'});

/* ---------- こうげき ---------- */
/* こうげきの時刻（2026-11-26 Ibuki）：振りかぶって止まった瞬間に剣先が光り（HGL）、光ってから20Fで当たる（HHIT。28Fは少し遅かった）。最後の6Fで斬り下ろす */
const HGL=20,HHIT=HGL+20;
const HATK=(X,extra)=>[K(0,{}),K(10,{}),K(HGL,Object.assign({x:X*.88},HUP),'out'),K(HHIT-6,Object.assign({x:X*.88},HUP)),K(HHIT,Object.assign({x:X},HDN),'in'),K(HHIT+7,Object.assign({x:X},HDN2))].concat(extra||[K(HHIT+27,Object.assign({x:X*.15,lean:-.1},HREST),'out'),K(HHIT+35,HREST),K(220,HREST)]);
const HX_=-((EXX-6)-22-25)/.72;/* 門番の胴まで届く踏みこみ */
function heroTip(t,HM){const P=poseAt0(HM,t,hbase()),H=new Buf(1,1),J=joints(CW-HXX,FL,SPEC.hero,Object.assign({},hbase(),P)),tp=add(J.hdF,dir(P.sw,SPEC.hero.w.len*SPEC.hero.k));return[CW-1-tp[0],tp[1]]}
function heroAtkCard(id,n,kind,cap,why){const extra=kind==='chase'?[K(HHIT+11,Object.assign({x:HX_},HDN2)),K(HHIT+15,Object.assign({x:HX_},HUPS),'in'),K(HHIT+21,Object.assign({x:HX_},HUPS)),K(HHIT+39,Object.assign({x:HX_*.15,lean:-.1},HREST),'out'),K(HHIT+47,HREST),K(220,HREST)]:kind==='heavy'?[K(HHIT+19,Object.assign({x:HX_},HDN2)),K(HHIT+39,Object.assign({x:HX_*.15,lean:-.1},HREST),'out'),K(HHIT+47,HREST),K(220,HREST)]:null;
 const HM={keys:HATK(HX_,extra)},hp=[EXX-6,FL-22];
 return heroCard({id,n,cat:'atk',len:140,hero:HM.keys,
  gate:[K(0,{}),K(HHIT,{}),K(HHIT+4,{x:kind==='heavy'?10:5,lean:-.25,hd:-.3},'out'),K(HHIT+(kind==='chase'?15:11),{x:kind==='heavy'?12:4,lean:-.2}),K(HHIT+(kind==='chase'?19:17),{x:kind==='chase'?10:kind==='heavy'?14:5,lean:-.3,hd:-.3},'out'),K(HHIT+57,{},'io'),K(140,{})],
  fx:(B,J,t)=>{/* 剣先の光（押す合図）：振りかぶりの最後に、うすい青で */const tp=heroTip(t,HM);if(t>=HGL&&t<HGL+6){const d=t-HGL;for(let i=-3+(d>>1);i<=3-(d>>1);i++){B.set(tp[0]+i,tp[1],HSL[0],4);B.set(tp[0],tp[1]+i,HSL[0],4)}}
   if(kind==='heavy'){if(t>=HHIT&&t<HHIT+4)for(let i=0;i<B.c.length;i++){if(B.t[i]===1&&(i%CW)>EXX-12)B.c[i]=((i%CW+((i/CW)|0))&1)?'#ffffff':'#fff3b0'}const d=t-HHIT;if(d>=0&&d<16){ghit(B,hp[0],hp[1],d,['#ffffff','#fff3b0'],true);if(d<4)for(let x=0;x<CW;x++)if((x+d)%3)B.set(x,hp[1]+((x*7)%5)-2,d<2?'#ffffff':'#fff3b0',5)}}
   else{heroSlash(B,hp,t-HHIT,false);heroSpark(B,hp,t-HHIT)}
   if(kind==='chase'){const d=t-HHIT-15;heroSlash(B,[hp[0],hp[1]-2],d,true);if(d>=0&&d<10){for(let i=-5+(d>>1);i<=5-(d>>1);i++){B.set(hp[0]+i,hp[1]-3+i,'#ffd27a',4);B.set(hp[0]+i,hp[1]-3-i,'#ffd27a',4)}}}},
  cap,why})}
heroAtkCard('hh_atk','こうげき：斬りかかる','one','駆け寄って振りかぶり、止まった瞬間に剣先がうすく光る。光ってから20Fで当たる。最後の6Fで斬り下ろす。','剣先の光は「押せる」合図。押さなければ、ふつうの一太刀で終わる。');
heroAtkCard('hh_chase','追撃：二の太刀','chase','剣先が光ってから当たるまでのあいだ（当たりの8F前から）に押すと、斬り下ろしのあとに、もう一度斬り上げる。二太刀目には金の×の印。','敵の連撃をタイミングで受けるのと同じく、自分の攻撃もタイミングで伸ばせる。「いまだ！」の名前どおり、攻めにもタイミングの遊びがある。');
heroAtkCard('hh_heavy','重い一撃','heavy','当たるちょうどその瞬間（3F）に押すと、重い一撃になる。当たった瞬間、相手が白く光り、画面が長く止まって揺れる。','いちばん狭い受付に、いちばん大きなごほうび。手応え（止まり・光・揺れ）を最大にして、狙いたくなるようにした。');

/* ---------- まもる（ガード・パリィ・ジャスト回避・早押し） ---------- */
const GUARDK=[K(0,{}),K(HIT-12,{}),K(HIT-6,HP_.guard,'out'),K(HIT,HP_.guard),K(HIT+3,Object.assign({},HP_.guard,{x:4,lean:-.15})),K(HIT+14,Object.assign({},HP_.guard,{x:3})),K(HIT+30,{},'io'),K(110,{})];
heroCard({id:'hh_guard',cat:'def',n:'ガード（30F・盾）',len:110,cues:[{t:HC,col:'w'}],gate:GSTRIKE([K(56,GS),K(80,{},'io'),K(110,{})]),
 hero:GUARDK,
 fx:(B,J,t)=>{const d=t-HIT;if(d<0||d>=10)return;const sh=heroBlade(t,GUARDK)[2],x=sh[0]+5,y=sh[1];ghit(B,x,y,d,['#c8ccd8','#7c84a0']);
  /* 受けた重さ：盾の後ろへ、押された線が3本 */if(d<6)for(let i=0;i<3;i++)for(let j=0;j<4-d/2;j++)B.set(sh[0]-6-j-d,y-4+i*4,'#7c84a0',4)},
 cap:'当たる30F前までに押すと、盾を前へ突き出して受ける。剣は盾の後ろで立てたまま。受けた勢いで少し押し下がる。火花は小さく、灰色。ダメージは減るが、少し受ける。','why':'いちばん広い受付。とりあえず身を守れる。盾で「耐える」、剣で「弾く」と道具を分けて、ガードとパリィの差を一目でわかるようにした（まほうの縦の剣とも形が別になる）。せっかく持っている盾を、ここで使う。'});
const PARRYK=[K(0,{}),K(HIT-3,{}),K(HIT,HP_.parry,'in'),K(HIT+12,HP_.parry),K(HIT+15,HP_.parryFT,'out'),K(HIT+34,HP_.parryFT),K(HIT+50,{},'io'),K(120,{})];
const PARRYHK=[K(0,{}),K(HIT-3,{}),K(HIT,HP_.parryH,'in'),K(HIT+18,HP_.parryH),K(HIT+21,HP_.parryHFT,'out'),K(HIT+40,HP_.parryHFT),K(HIT+56,{},'io'),K(130,{})];
function parryFx(B,t,keys,stop){const d=t-HIT,c=['#ffffff','#bfe8ff'];
 if(d>=0&&d<2)for(let i=0;i<B.c.length;i++)if(B.t[i]===1&&(i%CW)<HXX+9&&((i/CW)|0)>FL-40)B.c[i]=((i%CW+((i/CW)|0))&1)?'#ffffff':'#d8f2ff';/* 弾いた瞬間、主人公が白く光る */
 ghit(B,CPX,CPY,d,c,true);
 if(d>=0&&d<stop){/* 止まりのあいだ、弾いた点から集中線 */for(let i=0;i<16;i++){const a=i/16*TAU+.2,r0=9+(i%3)*2,r1=r0+5+((i*7)%5)-d*.3;if(r1<=r0)continue;for(let r=r0;r<r1;r++)B.set(CPX+Math.cos(a)*r,CPY+Math.sin(a)*r*.75,i%2?c[1]:c[0],5)}}
 if(d>=-3&&d<2)bladeArc(B,keys,HIT-3,Math.min(t,HIT)+.01,['#ffffff','#7cc8f0']);
 const e=t-(HIT+stop);if(e>=0&&e<8)bladeArc(B,keys,HIT+stop+Math.max(0,e-4),Math.min(t,HIT+stop+3)+.01,e<3?['#ffffff','#7cc8f0']:['#bfe8ff','#3a6a90'])}
heroCard({id:'hh_parry',cat:'def',n:'パリィ（6F）',len:120,cues:[{t:HC,col:'w'}],gate:GSTRIKE([K(HIT+12,GS),K(HIT+16,GREC,'out'),K(HIT+40,GREC),K(110,{},'io')]),
 hero:PARRYK,
 fx:(B,J,t)=>parryFx(B,t,PARRYK,12),
 cap:'当たる直前（6F）に押すと、刃で前へ弾く。弾いた瞬間に2F白く光り、刃のまわりに青白い集中線が走って、二人とも12F止まる。止まりが解けると、刃は太い三日月の跡を引いて頭上まで払い上がり、そこで粘る。門番の剣ははね上がり、体ごとのけぞって下がる。','why':'遊びの核で、成功の型。ジャスト回避（残像＝逃げた跡）より一段上に見せるため、パリィだけが「打ち勝った跡」（太い三日月）と、止まりの間の集中線を持つ。振り切りで粘るのは 2023-02-22「フォロースルーで印象が決まる」。'});
heroCard({id:'hh_parryH',cat:'def',n:'赤い光をパリィ',len:130,cues:[{t:HC,col:'r'}],gate:GSTRIKE([K(HIT+18,GS),K(HIT+22,Object.assign({},GREC,{x:-10,lean:-.45}),'out'),K(HIT+50,GREC),K(120,{},'io')]),
 hero:PARRYHK,
 fx:(B,J,t)=>{const d=t-HIT;parryFx(B,t,PARRYHK,18);if(d>=0&&d<26)for(let i=0;i<10;i++){const x=HXX+4-d*.5-i*1.5,y=FL-((i*3+d)%3);if(hsh(i,d)>.3)B.set(x,y,i%2?'#8a7a66':'#5a4a3e',5)}},
 cap:'赤い光（重い）でも、6Fで押せば弾ける。腰を落として踏んばり、足が床を削って土ぼこりが立つ。止まりは18F（ふつうより6F長い）。止まりが解けると、踏んばったまま刃を頭上まで払い上げる。','why':'重い一撃を弾いた手応えは、ふつうのパリィより重く長く。足元の土ぼこりで「押しこまれたのを止めた」と見せる。'});
heroCard({id:'hh_just',cat:'def',n:'ジャスト回避（12F）',len:120,cues:[{t:HC,col:'w'}],gate:GSTRIKE([K(HIT+10,GS),K(90,{},'io'),K(120,{})]),
 hero:[K(0,{}),K(HIT-4,{}),K(HIT,HP_.dodge,'out'),K(HIT+18,HP_.dodge),K(HIT+40,{},'io'),K(120,{})],
 fx:(B,J,t)=>{const d=t-HIT;if(d>=0&&d<14){afterimage(B,t,{},0,d<6?'#9dffc4':'#5a9a7a')}if(d>=0&&d<10)for(let i=0;i<6;i++){const a=i*1.05+d*.3;B.set(HXX+Math.cos(a)*(4+d),FL-16+Math.sin(a)*(4+d),'#9dffc4',4)}},
 cap:'弾くには少し早い（12F以内）とき、低く後ろへすり抜ける。いた場所に、うすい緑の残像が残り、門番の剣は残像を斬る。ダメージなし。','why':'パリィの半歩手前のごほうび。残像を斬らせて「かわした」が一目でわかる。緑はゲームの「ジャスト！」の色。'});
heroCard({id:'hh_early',cat:'def',n:'早押し（硬直24F）',len:130,cues:[{t:HC,col:'w'}],gate:GSTRIKE([K(56,GS),K(80,{},'io'),K(130,{})]),
 hero:[K(0,{}),K(12,{}),K(15,HP_.early,'in'),K(38,HP_.early),K(HIT,Object.assign({},HP_.early,{cr:0})),K(HIT+3,HP_.hurt,'out'),K(HIT+16,HP_.hurt),K(HIT+40,{},'io'),K(130,{})],
 hpp:(P,t)=>{if(t>=15&&t<HIT)P.x=(P.x||0)+((t%6<3)?.4:-.4)},
 fx:(B,J,t)=>{if(t>=15&&t<HIT){/* 固まっているあいだ、頭の上に小さな汗 */const y=FL-34-((t-15)%12)*.3;B.set(HXX-2,y,'#8ab8e0',4);B.set(HXX-2,y+1,'#5a7ca8',4)}ghit(B,HXX+6,FL-18,t-HIT,['#ff7060','#a02a30'])},
 cap:'あわてて、合図が光る前に押すと（当たりの30Fより前）、空振りして固まる（24F）。小刻みに震え、汗が浮く。固まっているあいだに合図が光り、当たる。','why':'あわてて押すと損をする、を体で見せる。合図を見たら、すぐではなく「いまだ！」で押す。'});

/* ---------- かいふく・まほう ---------- */
heroCard({id:'hh_heal',cat:'idle',n:'かいふく：薬を飲む',len:120,
 hero:[K(0,{}),K(10,{ua:1.7,fa:2.0,sw:2.6,cr:1},'out'),K(20,{ua:1.7,fa:2.0,sw:2.6,cr:1,hd:-.45,ua2:-2.2,fa2:-2.6}),K(44,{ua:1.7,fa:2.0,sw:2.6,cr:1,hd:-.45,ua2:-2.2,fa2:-2.6}),K(56,{ua:1.7,fa:2.0,sw:2.6,cr:0},'io'),K(76,{},'io'),K(120,{})],
 fx:(B,J,t)=>{if(t>=14&&t<48){/* 小瓶：盾の手で、かぶとの口元へ傾ける */const p=[HXX+3-(t<20?(20-t)*.4:0),FL-28+(t<20?(20-t)*.8:0)];for(let yy=0;yy<4;yy++)for(let xx=0;xx<3;xx++)B.set(p[0]+xx,p[1]+yy,yy===0?'#d8d0c0':(xx===1&&yy===1)?'#d8ffe8':'#4ac078',4);B.set(p[0]+1,p[1]-1,'#8a6a4a',4)}
  if(t>=28&&t<84)for(let i=0;i<12;i++){const u=((t-28)*1.1+i*7)%34,x=HXX-8+((i*5)%18),y=FL-1-u;if(u<30){B.set(x,y,u<14?'#8dffb0':'#4ac078',5);if(u<8)B.set(x,y-1,'#d8ffe8',5)}}},
 cap:'剣先を下ろし、盾の手で小瓶を取って、かぶとの口元へ傾ける。足元から緑の光の粒がのぼる。毒も消える。','why':'顔を見せないので、かぶとの口元へ傾けるだけ。緑はゲームの回復の数字と同じ色。'});
const SPC={1:['#ff9a3a','#ffd27a'],2:['#ffe14a','#fff6b0'],3:['#7fe3ff','#e8fbff']};
/* まほう（2026-12-04 Ibuki、T080）：見切った一瞬だけ、門のこちらと向こう（のまれなかった別の世界線）が重なり、光がこぼれる。主人公はそれを銀の剣にためる（見切りの光）。
   まほうは、ためた光で相手の頭上に門を開き、向こうのものを通すこと。ゲージが多いほど門は大きく開き、通るものが重なる（重ねて通る）：
   1 ひかり＝すき間から、光だけ／2 かみなり＝半分開いて、光、少し遅れて音／3 ほのお＝開ききって、光、音、そして熱（向こうの真昼の火）。
   どのまほうも、まず光から来る。ただし2・3の「先の光」は、かすかな糸一本にとどめる（主役はその段のもの）。
   当たりの絵は段ごとに作る（2023-01-02「閃光、爆発、残煙」：白い閃光 → 色 → 残り。2022-11-09「キャラクターを際立たせる」：相手の輪郭を光で縁どる）。
   表に出すのは、ゲームと同じ読み（色・形・強さ）だけ。裏の意味は、よく見た人だけが気づく程度にとどめる。 */
const SPCN={1:SPC[3],2:SPC[2],3:SPC[1]},SPDN={1:'#2a6a80',2:'#6a5a1a',3:'#7a3a14'};
const openGate=(B,cx,cy,w,h,col)=>{for(const s of[-1,1]){for(let i=0;i<=w;i++){B.set(cx+s*(1+i),cy-h+Math.round(i*.35),col,4);B.set(cx+s*(1+i),cy+Math.round(i*.15),col,4)}for(let y=cy-h;y<=cy;y++)B.set(cx+s*(1+w),y,col,4)}};
const skyGate=(B,cx,W,o,dk,inner)=>{if(o<=0)return;const g=Math.max(1,Math.round(W*o));for(let x=-g;x<=g;x++){B.set(cx+x,1,inner,4);if(o>.4)B.set(cx+x,2,inner,4)}
 for(const s of[-1,1])for(let i=0;i<=W-g+3;i++){const x=cx+s*(g+i);B.set(x,1+Math.round(i*o*.5),dk,4)}};
/* 相手の画素（主人公より右）を、光の来る向きで縁どる。dir＝'top'（上から）/'bot'（下から）/'arc'（ところどころ電気） */
const rimEnemy=(B,mode,cols,t)=>{const L=[];for(let i=0;i<B.c.length;i++){const x=i%CW;if(x<EXX-34||B.t[i]!==1||!B.c[i])continue;const up=!B.c[i-CW]||B.t[i-CW]!==1,dn=!B.c[i+CW]||B.t[i+CW]!==1,sd=!B.c[i-1]||!B.c[i+1];
  if(mode==='top'&&up)L.push([i,cols[0]]);else if(mode==='bot'&&(dn||sd)&&((i/CW)|0)>FL-26)L.push([i,cols[(x+t)&1]]);else if(mode==='arc'&&(up||sd)&&hsh(i,t>>1)<.28)L.push([i,cols[(i+t)&1]])}for(const[i,c]of L)B.c[i]=c};
/* 一筋の光：門のすき間から床まで。芯は1画素の白、まわりは天窓と同じ広がり方（1行に0.14画素）でかすかに広がる */
const lightRay=(B,cx,y1,k,col,faint)=>{if(k<=0)return;for(let y=2;y<=y1;y++){if(faint){if(((y+(k*7|0))&1))B.set(cx,y,col[0],5);continue}const hw=y*.14;for(let x=Math.round(cx-hw);x<=cx+hw;x++){const e=1-Math.abs(x-cx)/(hw+.01);if(x===Math.round(cx)){B.set(x,y,y%4?'#ffffff':col[1],5);B.set(x+1,y,col[1],5)}else if(((x+y)&1)&&hsh(x,y)<k*e*.9)B.set(x,y,col[0],4)}}};
/* 炎：base の高さ H、はば W。根もとは白と黄、まん中は橙、先は赤から黒いふちへ。舌のようにゆらぐ */
const FLC=['#fffbe0','#ffe680','#ffb040','#ff7a1a','#d8401a','#7a1a10','#2a0a08'];
const flame=(B,cx,by,H,W,t,sd)=>{for(let y=0;y<H;y++){const q=y/H,w=W*(1-q*.85)*(.75+.25*Math.sin(y*.45+t*.7+sd));for(let x=Math.round(cx-w);x<=cx+w;x++){const e=Math.abs(x-cx)/(w+.01),n=hsh(x+sd*7,y+(t*2>>0)),v=q*1.1+e*.6+n*.35-.15;if(v>1.05)continue;
  B.set(x,by-y,FLC[Math.max(0,Math.min(6,Math.floor(v*6.2)))],4)}}};
/* 止め（ヒットストップ。ゲームの【まほうのヒットストップフレーム】と同じ段の値）と揺れ（2022-12-09「8つのヒットストップ仕様」：受けた側を大きく、横に、だんだん小さく。受けた側は約4Fでやられの形へ移る。2023-05-05「画面振動」：小は縦だけ、中から横も、大は少し乱れて、だんだん収まる） */
/* 段ごとの手応えは、ゲージに比例させず、段が上がるほど大きく跳ねる（2022-12-09「8つのヒットストップ仕様」：強い技ほど係数をかけて、攻撃力以上の手応えに）。
   ひかり＝軽く鋭く、ほとんど止めない／かみなり＝しっかり止め、縦横に揺れる／ほのお＝長く止め、止めが明けても火がゆっくり広がる（スロー）、画面が大きく二度揺れる */
const MG_STOP=[0,4,12,26],MG_SHAKE=[0,1,2,4],MG_SCR=[0,1,2,5],MG_SCRL=[0,4,22,48],MG_KNOCK=[0,3,8,14],MG_SLOW=[0,0,0,16];
const shiftBuf=(B,dx,dy)=>{if(!dx&&!dy)return;const c=B.c.slice(),tg=B.t.slice();B.c.fill(0);B.t.fill(0);for(let y=0;y<B.h;y++)for(let x=0;x<B.w;x++){const sx=x-dx,sy=y-dy;if(sx<0||sy<0||sx>=B.w||sy>=B.h)continue;const i=sy*B.w+sx,j=y*B.w+x;B.c[j]=c[i];B.t[j]=tg[i]}};
function magicCard(lv,id,n,cap,why){const S=MG_STOP[lv],c0=14,full=c0+12,cast=c0+16,col=SPCN[lv],dk=SPDN[lv],RAY=lv===1?cast+2:cast+5,SND=cast+12,hit=lv===1?cast+3:lv===2?cast+14:cast+34,W=[0,4,9,18][lv];
 const fin=lv===1?{ua:-1.5,fa:-1.7,sw:-1.05,lean:.05,x:-2}:lv===2?{ua:-1.9,fa:-1.7,sw:-1.3,lean:-.1}:{ua:1.5,fa:1.7,sw:1.45,kn:.6,lean:.2};
 const MK=[K(0,{}),K(6,{}),K(c0,HP_.magic,'out'),K(cast-2,HP_.magic),K(cast+2,fin,'in'),K(hit+S+8,fin),K(hit+S+40,{},'io'),K(hit+S+60,{})];
 const R1=lv===3?{x:2,lean:-.3,hd:-.32,cr:1.5}:{x:1,lean:-.18,hd:-.2},R2=lv===3?{x:MG_KNOCK[3],lean:-.5,hd:-.45,cr:3}:lv===2?{x:MG_KNOCK[2],lean:-.36,hd:-.34,cr:1}:{x:MG_KNOCK[1],lean:-.2,hd:-.2};/* 止めの4Fでやられの形へ移り、止めが明けたら段の強さで押し下がる */
 const GR=[K(0,{}),K(hit,{}),K(hit+Math.min(4,S),R1,'out'),K(hit+S,R1),K(hit+S+(lv===3?8:3),R2,'out'),K(hit+S+(lv===3?40:lv===2?18:8),Object.assign({},R2,{x:R2.x-1})),K(hit+S+(lv===3?72:lv===2?44:24),{},'io'),K(hit+S+(lv===3?90:60),{})];
 return heroCard({id,cat:'magic',n,len:hit+S+(lv===3?100:lv===2?64:40),gate:GR,hero:MK,
  gpp:(P,t)=>{if(t>=hit&&t<hit+S)P.x=(P.x||0)+MG_SHAKE[lv]*(1-(t-hit)/S)*((t&1)?1:-1)},/* 止めのあいだ、受けた側だけ横に震える（だんだん小さく） */
  post:(B,J,t)=>{const dr=t-hit,L=MG_SCRL[lv];if(dr<0||dr>=L)return;let a=MG_SCR[lv]*(1-dr/L);if(lv===3&&dr>=S+10&&dr<S+22)a=Math.max(a,3*(1-(dr-S-10)/12));/* ほのおは炎の波で二度目の揺れ */const sg=(dr&1)?1:-1,j=lv===3?(hsh(dr,7)-.5)*2:0;shiftBuf(B,lv>=2?Math.round(a*sg*.7+j):0,Math.round(a*-sg))},/* 画面の揺れ：ひかり＝縦だけ短く、かみなり＝縦横、ほのお＝大きく乱れて長く、二度 */
  fx:(B,J,t)=>{const ex=EXX-6,ey=FL-20,dR=t-hit,SL=MG_SLOW[lv],d=dR<0?dR:dR<S?Math.min(dR,2):dR-S<SL*2?2+(dR-S)*.5:dR-S-SL+2;/* d＝止めとスローを除いた当たりからの時間。ほのおは止めが明けて16F分を半分の速さで見せる *//* d＝止めを除いた当たりからの時間（止めのあいだは当たりの2F目で止まる）、dR＝実際の時間（閃光と縁どりに使う） */
   if(t>=c0&&t<cast+6){const[h,bt]=heroBlade(t,MK),u=Math.min(1,(t-c0)/12);if(t<cast||((t-cast)&1)===0)bladeGlow(B,h,bt,t<cast?u:1-(t-cast)/6,col,t);
    const f=t-full;if(f>=0&&t<cast){const r=f<2?6:3+((t>>1)&1);for(let i=-r;i<=r;i++){B.set(bt[0]+i,bt[1],Math.abs(i)<2?'#ffffff':col[1],5);B.set(bt[0],bt[1]+i,Math.abs(i)<2?'#ffffff':col[1],5)}}}
   if(t>=c0&&t<hit+4){const k=Math.min(1,(t-c0)/6),rx=(10+lv*3)*k,ry=2+lv;for(let a=0;a<64;a++){const th=a/64*TAU;B.set(HXX+Math.cos(th)*rx,FL+1+Math.sin(th)*ry,col[0],4)}for(let i=0;i<4+lv*2;i++){const th=t*.1+i*TAU/(4+lv*2);B.set(HXX+Math.cos(th)*rx,FL+1+Math.sin(th)*ry,'#ffffff',4)}
    if(t>=full&&t<cast+2)openGate(B,HXX,FL+1,Math.round(rx*.45),Math.max(1,ry-1),dk)}
   const op=t<cast?0:lv===1?Math.min(.25,(t-cast)/2):lv===2?(t<SND?Math.min(.25,(t-cast)/8):Math.min(.6,.25+(t-SND)/8)):(t<SND?Math.min(.25,(t-cast)/8):Math.min(1,.25+(t-SND)/10)),close=hit+S+(lv===3?26:6),oc=t<close?op:op*Math.max(0,1-(t-close)/6);
   skyGate(B,ex,W+2,oc,dk,lv===1?'#c8f4ff':lv===2?'#fff6c8':'#fffbe0');
   if(lv===1){/* ひかり：すき間が開くと、2Fで床まで一筋が突き抜ける。当たると相手の上の輪郭が水色に縁どられ、床に光の輪、ひし形のきらめきが散る */
    if(t>=RAY-2&&t<hit+S+10){const k=t<hit?1:1-Math.max(0,d-4)/6,y1=t<RAY?2+(FL-2)*(t-RAY+2)/2:FL;lightRay(B,ex,y1,Math.max(0,k),col)}
    if(dR>=0&&dR<S+1)rimEnemy(B,'top',[dR<2?'#ffffff':col[1]],t);
    if(d>=0&&d<14){const r=2+d*1.6;for(let a=0;a<40;a++){const th=a/40*TAU;if(a%2)B.set(ex+Math.cos(th)*r,FL+1+Math.sin(th)*r*.22,d<5?col[1]:col[0],4)}/* 床に届いた光の輪 */
     if(d<3)for(let i=-7;i<=7;i++)B.set(ex+i,ey,Math.abs(i)<3?'#ffffff':col[1],5);/* 貫いた点の横に走る光 */
     for(let i=0;i<6;i++){const th=i*1.047+.3,r2=3+d*1.3;if(d<10){const x=ex+Math.cos(th)*r2,y=ey+Math.sin(th)*r2*.8;B.set(x,y-1,col[1],5);B.set(x-1,y,col[0],5);B.set(x+1,y,col[0],5);B.set(x,y+1,col[1],5);if(d<4)B.set(x,y,'#ffffff',5)}}}}
   if(lv>=2&&t>=RAY-2&&t<RAY+3)lightRay(B,ex,ey,1,['#4a7a90'],true);/* 先の光：かすかな糸一本（主役はその段のもの） */
   const snd=lv===2?hit+S+5:lv===3?SND:-99;if(snd>0&&t>=snd&&t<snd+10){const dd=t-snd;for(let q=0;q<2;q++){const r=4+dd*3+q*5;for(let a=0;a<36;a++){const th=a/36*TAU;if(a%2)B.set(ex+Math.cos(th)*r,(lv===2?ey:6)+Math.sin(th)*r*.45,q?'#5a5460':dk,4)}}}
   if(lv===2){/* かみなり：三本の雷。当たると相手の輪郭を電気が這い、足元が焦げる。雷鳴は5F遅れて */
    if(t>=cast&&t<hit){if((t>>1)%2)for(let i=0;i<5;i++){const tp=heroTip(t,{keys:MK});B.set(tp[0]+(hsh(i,t)-.5)*9,tp[1]+(hsh(t,i)-.5)*9,col[i%2],4)}}
    if(d>=0&&d<10){for(let b=0;b<3;b++){if(d<b*2&&dR>=S)continue;let x=ex+(b-1)*6,y=2;const x1=ex+(b-1)*3,sd=b*97+(t>>1)%3*13;for(let i=1;i<=9;i++){const nx=lerp(ex+(b-1)*6,x1,i/9)+(i<9?(hsh(i,sd)-.5)*14:0),ny=2+(ey+4-2)*i/9;B.line(x,y,nx,ny,b===1?'#ffffff':col[0],4);B.line(x+1,y,nx+1,ny,b===1?col[1]:'#a88a20',4);x=nx;y=ny}}
     if(dR>=0&&dR<2)for(let i=0;i<B.c.length;i++)if(!B.c[i]&&((i%CW+((i/CW)|0))&1))B.set(i%CW,(i/CW)|0,'#4a4420',5)}
    if(dR>=0&&d<12)rimEnemy(B,'arc',['#ffffff',col[0]],t);
    if(d>=0&&d<30)for(let i=0;i<10;i++){const x=ex-12+i*2.6;if(hsh(i,7)<.7)B.set(x,FL+1,d<8?col[0]:'#2a2418',4)}/* 足元の焦げ */}
   if(lv===3){/* ほのお：剣を床に突き片ひざ。頭上の門が開ききり、向こうの真昼がのぞく。光の筋（後光）が扉のすき間から部屋へ差し、部屋は上から暖かく染まる。
     真昼の熱が一つの火の塊にまとまり、重く、ゆっくり落ちてくる（大きくなりながら、長い炎の尾）。当たると白→橙の閃光、火の塊がつぶれて火柱が立ち、床を左右へ炎の波、火の粉が長く舞い、最後に煙が昇る */
    if(t>=SND&&t<hit+30){const a=Math.min(1,(t-SND)/10)*(t<hit+16?1:1-(t-hit-16)/14);/* 後光：門から斜めに差す光の筋 */for(let r=0;r<7;r++){const ang=-.9+r*.3,len=40+r%3*14;for(let s=2;s<len;s++){const x=ex+Math.sin(ang)*s*1.1,y=2+Math.cos(ang)*s*.9;if(y>FL-4)break;if(((s+r+(t>>1))%(s<20?1:2))===0&&hsh(r,s)<a*(s<20?.9:.55))B.set(x,y,s<10?'#fff0b0':s<24?'#c89050':'#7a4a24',4)}}
     for(let y=0;y<FL;y++)for(let x=0;x<CW;x++){const i=y*CW+x;if(B.c[i]&&B.t[i]!==6)continue;if(((x+y*3)&7)===0&&hsh(x,y)<a*.6*(1-y/FL))B.set(x,y,'#3a1e10',6)}/* 部屋が上から暖かく染まる */}
    const fall0=SND+8;if(t>=fall0&&t<hit){const k=(t-fall0)/(hit-fall0),y=lerp(8,ey-4,k*k),r=6+k*8;/* 重く、ゆっくり、最後に速く */
     for(let i=1;i<24;i++){const ty=y-i*2-r*.6,tw=Math.max(0,r*.9*(1-i/24)),wob=Math.sin(i*.8+t*.5)*1.5;for(let x=-tw;x<=tw;x++){const v=i/24+Math.abs(x)/(tw+1)*.5+hsh(i,x+t)*.2;if(v<1){const c=FLC[Math.min(6,1+Math.floor(v*5.5))];B.set(ex+x+wob,ty,c,4);B.set(ex+x+wob,ty+1,c,4)}}}/* 炎の尾 */
     B.disc(ex,y,r+2,'#2a0a08',null,null,4);B.disc(ex,y,r+1,'#d8401a',null,null,4);B.disc(ex,y,r,'#ff9a3a',null,null,4);B.disc(ex,y,r*.7,'#ffd27a',null,null,4);B.disc(ex,y,r*.35,'#fffbe0',null,null,4);
     for(let i=0;i<12;i++){const th=i/12*TAU+t*.15,rr=r+3+((i+t)&1)*2;B.set(ex+Math.cos(th)*rr,y+Math.sin(th)*rr,i%2?'#ffd27a':'#ff7a1a',4)}/* 炎のかんむり */}
    if(dR>=0&&dR<2){for(let i=0;i<B.c.length;i++)if(!B.c[i]||B.t[i]===6)B.set(i%CW,(i/CW)|0,dR<1?'#fff3d0':'#ffb060',6)}/* 閃光：白、そして橙（実時間で2F） */
    if(d>=0&&d<26){const H=d<4?30+d*12:Math.max(0,78-(d-4)*3.4),Wd=d<4?10+d*3:Math.max(4,22-(d-4)*.7);flame(B,ex-9,FL,Math.round(H*.55),Wd*.45,t,3);flame(B,ex+9,FL,Math.round(H*.6),Wd*.45,t,5);flame(B,ex,FL,Math.round(H),Wd,t,1)}/* 火柱：まん中の大きな柱と、左右の小さな柱 */
    if(d>=0&&d<30){for(const s of[-1,1])for(let i=4;i<Math.min(60,d*5);i++){const x=ex+s*i,ph=i-d*4.2,hgt=Math.max(0,(14-Math.abs(ph)*.5))*(1-d/30);if(hgt>1)flame(B,x,FL,Math.round(hgt),1.2,t,i)}}/* 炎の波 */
    if(dR>=0&&d<16)rimEnemy(B,'bot',['#ffb040','#ff7a1a'],t);/* 炎に下から照らされる */
    if(d>=2&&d<60)for(let q=0;q<22;q++){const life=(d*1.4+q*7)%40,x=ex+(hsh(q,1)-.5)*70+Math.sin(life*.2+q)*3,y=FL-life*1.6;if(life<34&&hsh(q,d>>2)<1-d/70)B.set(x,y,life<10?'#ffe680':life<22?'#ff7a1a':'#7a2a14',4)}/* 火の粉が長く舞う */
    if(d>=16&&d<70)for(let q=0;q<16;q++){const u=(d-16)/54,x=ex+(hsh(q,2)-.5)*30+Math.sin(d*.08+q)*4,y=FL-6-u*50-hsh(q,3)*20;if(hsh(q,d>>2)<1-u)B.set(x,y,q%3?'#2a2422':'#3e3634',4)}/* 煙 */
    if(t>=SND+6&&t<hit+S+50){const dd=t-SND-6,x=ex+20+Math.sin(dd*.18)*4,y=3+dd*1.2;if(y<FL-2){B.set(x,y,'#c8ccd8',4);B.set(x+1,y-1,'#c8ccd8',4);B.set(x-1,y+1,'#9aa0b0',4)}}/* 裏：羽根が一枚 */
    if(t>=close&&t<close+30){for(let i=0;i<3;i++){const dd=t-close-i*4;if(dd<0)continue;const x=ex+(i-1)*7+Math.sin(dd*.2+i)*2,y=2+dd*1.1;if(y<FL-4)B.set(x,y,'#000000',5)}}/* 裏：黒い粒がすべりこむ */}
  },
  cap,why})}
magicCard(1,'hh_light','まほう：ひかり（1段）','剣を顔の前にまっすぐ立て、足元に魔法陣が回り、見切りの光がつばから剣先へのぼって刃が満ち、剣先が星のように光る（ゲージ1本）。剣を相手の頭上へ向けると、そこに細いすき間が開き、水色の一筋の光が針のように相手を貫く。速く、短く、鋭い。',
 'いちばん初歩のまほうが、ひかり。門がわずかに開いたとき、最初に通るのは重さのない光。くらやみのまほう（部屋の光を奪い、下から太い柱を上げる大技）に、上から落ちる細い一筋で返す。くらやみのまほうを弾いて取り返す見切り（100）は、ちょうど1本＝一筋のひかり。裏の手がかり：陣にのぞく「開いた門」の紋。一筋のまわりのかすかな光は、下へいくほど誓いの間の天窓と同じ割合で広がる（主人公がいちばん多く使う光は、のまれなかった赤い騎士の世界線の天窓の光）。');
magicCard(2,'hh_thunder','まほう：かみなり（2段）','構えから剣を頭上へ掲げると、剣に小さな雷が集まる。相手の頭上の門が半分開き、まず一筋の光が差し（稲光）、続いて三本の雷が少しずつずれて門番に落ちる（まん中は白）。落ちた瞬間、画面がうすく光り、雷鳴の響きは少し遅れて広がる（ゲージ2本）。',
 '門が半分開くと、光の次に音が通る（重ねて通る）。稲光が先、雷鳴があと＝光は音より速い。掲げた剣が避雷針になる。三本は門の数字。');
magicCard(3,'hh_fire','まほう：ほのお（3段）','構えから剣を床に突き立て、片ひざを落とす。相手の頭上の門が開ききる。まず一筋の光、続いて響き、門の中が真昼のようにまぶしくなって、部屋がわずかに暖かく沈む。黒いふちの火の塊が火の粉を引いて落ち、当たって爆ぜ、床を左右へ炎の波が走る（ゲージ3本）。いちばん長く、いちばん強い。',
 '門が開ききると、光、音、そして熱と重さを持つもの（向こうの世界の真昼の火）が通る（重ねて通る）。剣を床に突き片ひざ＝門に誓う形のいちばん深いもの。火の黒いふちは、門を通ったしるし。裏の手がかり：開ききった門からは、小さな灰白の羽根が一枚落ちる（白い大羽根と同じく、向こうからこぼれたもの）。門が閉じるとき、黒い粒が二つ三つ、こちらへすべりこむ（門はどちらへも通じる。開ききるのは赤い騎士が禁じたことで、主人公はいちばん強いまほうのたびに、それをしている）。');

/* ---------- やられ・撃破 ---------- */
heroCard({id:'hh_hurt',cat:'hurt',n:'やられ：斬られる',len:110,cues:[{t:HC,col:'w'}],gate:GSTRIKE([K(56,GS),K(80,{},'io'),K(110,{})]),
 hero:[K(0,{}),K(HIT,{}),K(HIT+3,HP_.hurt,'out'),K(HIT+16,HP_.hurt),K(HIT+40,{},'io'),K(110,{})],
 hpp:(P,t)=>{const d=t-HIT;if(d>=0&&d<6)P.x=(P.x||0)+((t&1)?1.4:-1.4)*(1-d/6)},
 post:(B,J,t)=>{const d=t-HIT;if(d>=0&&d<2)for(let i=0;i<B.c.length;i++)if(B.t[i]===1&&(i%CW)<HXX+12)B.c[i]=((i%CW+((i/CW)|0))&1)?'#ff9a8a':'#ffffff';ghit(B,HXX+6,FL-18,d,['#ff7060','#a02a30'])},
 cap:'押さずに当たると、白と赤に光って、のけぞって押し下がる。盾の腕がはね、剣先が下がる。すぐ構えに戻る。','why':'痛さは見せるが、長くは止めない（次の攻撃が来るかもしれない）。赤い火花は主人公が受けた傷の印。'});
heroCard({id:'hh_down',cat:'down',n:'撃破：力尽きる',len:200,cues:[{t:HC,col:'r'}],gate:GSTRIKE([K(56,GS),K(90,{},'io'),K(200,{})]),
 hero:[K(0,{}),K(HIT,{}),K(HIT+3,HP_.hurt,'out'),K(HIT+14,Object.assign({},HP_.hurt,{x:8})),K(HIT+34,Object.assign({},HP_.kneel,{x:6}),'io'),K(HIT+70,Object.assign({},HP_.kneel,{x:6})),K(HIT+96,Object.assign({},HP_.kneel,{x:7,lean:.9,hd:.9,ua:1.8,fa:1.6,sw:.6}),'in'),K(200,Object.assign({},HP_.kneel,{x:7,lean:.9,hd:.9,ua:1.8,fa:1.6,sw:.6}))],
 post:(B,J,t)=>{const d=t-HIT;if(d>=0&&d<2)for(let i=0;i<B.c.length;i++)if(B.t[i]===1&&(i%CW)<HXX+12)B.c[i]=((i%CW+((i/CW)|0))&1)?'#ff9a8a':'#ffffff';ghit(B,HXX+6,FL-18,d,['#ff7060','#a02a30'],true);
  if(t>HIT+100){/* 足元に、くらやみがほんの少しにじむ（倒れたものは、くらやみに拾われる） */const r=Math.min(12,(t-HIT-100)*.25);for(let x=-r;x<=r;x++){if((x+(t>>2))%3)B.set(HXX+Math.round(x),FL+1,INK.col,6)}}},
 cap:'赤い光の重い一撃を受けて大きくのけぞり、ひざから崩れて剣を床に突く。剣にすがって一度こらえ、そのまま前へ倒れる。最後に、足元にくらやみがほんの少しにじむ。','why':'倒れたものは、くらやみに拾われる。主人公も例外ではない、とだけほのめかす。剣を突いてこらえる姿は、門番や赤い騎士の膝をつく姿と同じ型。'});

/* 主人公のモーションの並び（主人公のページで使う） */
const HMV_IDS=['hh_enter','hh_idle','hh_heal','hh_atk','hh_chase','hh_heavy','hh_guard','hh_parry','hh_parryH','hh_just','hh_early','hh_light','hh_thunder','hh_fire','hh_hurt','hh_down'];
const HCATS=[['all','すべて'],['enter','出現'],['idle','待機'],['atk','攻撃'],['def','まもる'],['magic','まほう'],['hurt','やられ'],['down','撃破']];
