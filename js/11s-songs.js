/* ===== 曲のデータ（T302〜T310）。鳴らす仕組みは js/11m-music.js =====
   どの曲も、ほかの曲からまねていない。動機（モチーフ）は3つだけで、場面ごとに編曲して世界をつなぐ
   （2023-02-01「環境音楽としてのゲーム音楽」：メインテーマを作り、場面ごとにアレンジする。曲を増やしすぎない）。
   ・騎士の動機：「レ ド レ ラ」（付点のはね）。タイトル・ザコ戦・勝ち・クリアで鳴る
   ・門の動機：「レ ミ♭ レ」（半音で上へ寄って戻る）。ならく・門番・門のぬし・暗い穴で鳴る
   ・赤い騎士は門のぬしの別の世界線（資料集 DECISIONS）。旋律の形は門のぬしと同じで、半音（ミ♭）が全音（ミ）になって長調になる。
     赤い門のぬしは2つの世界線が重なるので、ミ♭とミが両方出る
   書き方は js/11m-music.js の builder を見る（16分＝1、1小節＝16）。 */
/* ---- 楽器 ---- */
MZ.ins('flute',{w:'add',h:[1,.2,.07,.03],a:.05,d:.4,s:.85,r:.22,v:.2,vib:[5,.16,.3],br:.22,lp:3400,q:.4});
MZ.ins('shaku',{w:'add',h:[1,.12,.1,.02],a:.08,d:.5,s:.8,r:.25,v:.2,vib:[4.5,.3,.35],br:.5,lp:2600,q:.5});/* 尺八のような息の多い笛 */
MZ.ins('lead',{w:'pulse',duty:.25,a:.008,d:.25,s:.72,r:.16,v:.12,vib:[5.5,.14,.28],lp:3600,q:.5});
MZ.ins('lead2',{w:'pulse',duty:.5,a:.012,d:.3,s:.65,r:.2,v:.12,lp:2000,vib:[5,.12,.3],q:.4});
MZ.ins('saw',{w:'saw',det:6,a:.01,d:.25,s:.7,r:.15,v:.24,lp:1500,le:2200,ld:.15,vib:[5.5,.15,.3],q:.5});
MZ.ins('bell',{w:'fm',r:3.5,ix:2.2,ixd:.25,a:.002,d:.9,s:0,r:.9,v:.18});/* オルゴール */
MZ.ins('tbell',{w:'fm',r:1.41,ix:3,ixd:1.2,a:.003,d:3,s:0,r:3,v:.13});/* 低い寺の鐘・門の鐘 */
MZ.ins('harp',{w:'saw',a:.002,d:.7,s:0,r:.45,v:.085,lp:450,le:3200,ld:.11,q:.4});
MZ.ins('koto',{w:'pulse',duty:.3,a:.001,d:.45,s:0,r:.3,v:.14,lp:700,le:4200,ld:.05,q:.6});
MZ.ins('pluck',{w:'pulse',duty:.125,a:.002,d:.16,s:0,r:.1,v:.14,lp:3000,q:.3});
MZ.ins('pad',{w:'saw',det:9,a:.4,d:1,s:.8,r:.9,v:.05,lp:1200,q:.3});
MZ.ins('str',{w:'saw',det:7,a:.07,d:.5,s:.82,r:.3,v:.055,lp:2600,vib:[5,.1,.3],q:.3});
MZ.ins('strL',{w:'saw',det:7,a:.05,d:.5,s:.85,r:.3,v:.14,lp:3000,vib:[5.2,.14,.25],q:.3});/* 旋律を歌うストリングス */
MZ.ins('trem',{w:'saw',det:8,a:.005,d:.08,s:.5,r:.05,v:.05,lp:1800,q:.3});/* 刻むストリングス */
MZ.ins('brass',{w:'saw',det:5,a:.025,d:.3,s:.72,r:.14,v:.085,lp:650,le:2600,ld:.12,q:.6});
MZ.ins('organ',{w:'add',h:[1,.7,0,.45,0,.3,0,.2],a:.04,d:.5,s:.9,r:.35,v:.05,lp:2400,q:.3});
MZ.ins('choir',{w:'add',h:[1,.55,.4,.3,.12,.08],a:.35,d:.8,s:.85,r:.7,v:.045,vib:[4.5,.12,.4],br:.08,lp:1700,q:.6});
MZ.ins('bass',{w:'pulse',duty:.5,a:.004,d:.25,s:.72,r:.08,v:.09,lp:420,le:900,ld:.08,q:.5});/* 四角い波：低い音でも倍音がスマホから出る */
MZ.ins('bassS',{w:'saw',a:.004,d:.3,s:.6,r:.1,v:.13,lp:380,le:1400,ld:.07,q:.7,drv:1.4});/* 歪んだ低音（戦い） */
MZ.ins('bassL',{w:'tri',a:.08,d:1,s:.9,r:.6,v:.13,o2:.25});/* 長くのばす低音 */
MZ.ins('drums',{w:'drum',v:.5});
MZ.ins('taiko',{w:'drum',kind:'T',v:.2});
MZ.ins('timp',{w:'drum',kind:'P',v:.16});
MZ.ins('anvil',{w:'drum',kind:'A',v:.4});

/* ---- タイトル（T302）：ぴたりの騎士（メインテーマ）----
   絵本のはじまり。オルゴールとハープで始め、笛が騎士の動機を歌う。最後の4小節で門の動機（ミ♭）が影を落としてから頭に戻る。
   84BPM（2022-10-14：タイトルは落ち着いた速さで、遊ぶ前の気分を作る） */
MZ.song('title',{title:'ぴたりの騎士（メインテーマ）',bpm:84,tr:{
 fl:{i:'flute',st:'mel',p:-.1},ld:{i:'lead',st:'mel',p:.1},ct:{i:'lead2',st:'mel',p:.3},st:{i:'strL',st:'mel',p:-.15},
 bl:{i:'bell',st:'acc',p:.35},hp:{i:'harp',st:'acc',p:-.3},pd:{i:'pad',st:'acc'},bs:{i:'bass',st:'acc'},bl2:{i:'bassL',st:'acc'},tb:{i:'tbell',st:'acc',p:.1},dr:{i:'drums',st:'perc'}},mix:{mel:1,acc:1,perc:.8},rev:1.3,gain:1.4},B=>{
 const I=B.sec(4,'はじまり').ch('Dmadd9 Bbmaj7 Gm6 A7sus4:8 A7:8');
 I.arp('hp',[0,1,2,3,4,3,2,1],{st:2,lo:50});I.pad('pd',{lo:57,n:4,v:.6,off:4});I.bass('bl2','R:16',{lo:38,v:.7});
 I.notes('tb','d3:16 r:16 d3:16 r:16');I.notes('bl','r:48 r:8 a5:2 c#6:2 e6:2 g6:2');
 const MA='d5:6 c5:2 d5:4 a4:4 | bb4:4 c5:4 a4:8 | g4:6 a4:2 bb4:4 d5:4 | c5:6 bb4:2 a4:8 | d5:6 c5:2 d5:4 f5:4 | e5:4 d5:4 c5:4 e5:4 | f5:6 e5:2 d5:4 c#5:4 | d5:16';
 const CA='Dm Bbmaj7 Gm F Dm C Bb:8 A7sus4:4 A7:4 Dm';
 const A=B.sec(8,'A 笛').ch(CA).notes('fl',MA);
 A.notes('bl','r:16 | r:8 d6:2 c6:2 bb5:2 a5:2 | r:16 | r:8 f5:2 a5:2 c6:2 f6:2 | r:16 | r:16 | r:16 | r:8 a5:2 f5:2 d5:2 a4:2');
 A.arp('hp',[0,2,1,2,3,2,1,2],{st:2,lo:50,v:.9});A.pad('pd',{lo:57,v:.55});A.bass('bs','R:6 R:2 5:8',{v:.8});
 const MB='a5:6 g5:2 f5:4 c5:4 | d5:6 e5:2 f5:4 g5:4 | a5:8 c6:4 a5:4 | g5:6 f5:2 e5:4 c5:4 | f5:6 e5:2 d5:4 a4:4 | bb4:4 d5:4 f5:4 bb5:4 | a5:8 g5:4 e5:4 | d5:12 r:4';
 const Bs=B.sec(8,'B 弦').ch('F Bb F/A Gm:8 C7:8 Dm Bb Gm9:8 A7:8 Dm').notes('st',MB);
 Bs.notes('ct','c5:16 | d5:8 bb4:8 | c5:16 | bb4:8 bb4:8 | a4:16 | f4:16 | bb4:8 c#5:8 | a4:12 r:4',{v:.8});
 Bs.notes('fl','r:16 | r:16 | r:16 | r:16 | r:16 | r:16 | r:16 | r:8 a5:2 f5:2 e5:2 c#5:2',{v:.7});
 Bs.arp('hp',[0,1,2,3,2,1],{st:2,lo:53});Bs.pad('pd',{lo:55,v:.6});Bs.bass('bs','R:4 5:4 8:4 5:4',{v:.85});Bs.drum('dr','K:8 Z:2 Z:2 Z:2 Z:2',{v:.55});
 const A2=B.sec(8,'A 騎士').ch(CA).notes('ld',MA).notes('fl',MA,{tp:12,v:.45});
 A2.notes('ct','f4:16 | f4:16 | d4:16 | c4:16 | f4:16 | e4:16 | d4:8 e4:8 | f4:12 r:4',{v:.7});
 A2.arp('bl',[0,2,1,3,2,4,3,1],{st:2,lo:69,v:.55});A2.pad('pd',{lo:57,v:.6});A2.bass('bs','R:6 R:2 5:4 8:4');
 A2.drum('dr','K:4 H:2 H:2 S:4 H:2 H:2',{v:.6,fill:'K:4 H:2 H:2 S:2 S:2 S:2 S:2'});
 /* 門の影：ミ♭の和音（Eb）で低い鐘が「レ ミ♭」と鳴り、ラで頭（Dm）へ戻る。ループの前に山を作る（2023-07-10「アレンジの手法」） */
 const C=B.sec(4,'門の影').ch('Bb C Dm:8 Eb:8 A7sus4:8 A7:8');
 C.notes('st','f5:8 d5:8 | e5:8 g5:8 | a5:8 bb5:8 | a5:12 r:4');C.notes('fl','d5:8 bb4:8 | c5:8 e5:8 | f5:8 g5:8 | e5:8 c#5:8',{v:.6});
 C.notes('tb','r:16 | r:16 | d3:8 eb3:8 | r:16');C.pad('pd',{lo:55,v:.7});C.bass('bl2','R:16',{v:.8});C.arp('hp',[0,1,2,3,4,5,4,3],{st:2,lo:50,v:.8});
 C.drum('dr','r:16',{fill:'r:8 P:2 R:2 R:2 R:2'});
 B.intro([I]);B.loop([A,Bs,A2,C])});

/* ---- ザコ戦（T303）：迷宮をゆく ----
   騎士の動機で歩く曲。何度も聞くので、旋律は覚えやすく、伴奏は薄く（2024-04-02「環境音のバランス」：主役はゲームの音）。
   覚悟の階ごとに遅く、暗くする（2022-10-14：ドラクエ1は奥へ行くほどテンポが落ちる）。
   上の階 112・迷宮の階 104・赤い階 96（にごった笛と太鼓）・黒い階 88（オルゴールだけが残る）・紫の階 76（息の笛と声、門の鐘）。
   敵の番は旋律を引く。打ち合いの間は曲を止める（T340。刻みは【打ち合いの刻み】で戻せる） */
const FIELD_K=[
 {bpm:112,ld:'lead',ct:'lead2',ar:'pluck',bs:'bass',rh:'R:4 5:4 8:4 5:4',dr:'K:4 Z:2 Z:2 X:4 Z:2 Z:2'},
 {bpm:104,ld:'lead2',ct:'lead',ar:'harp',bs:'bass',rh:'R:6 R:2 5:4 R:4',dr:'K:4 Z:4 X:4 Z:4'},
 {bpm:96,ld:'saw',ct:'lead2',ar:'harp',bs:'bassS',rh:'R:2 R:2 R:2 R:2 R:2 R:2 5:2 R:2',tk:'d2:6 d2:2 r:4 d2:4'},
 {bpm:88,ldv:1.6,ld:'bell',ct:'lead2',ar:'harp',bs:'bassL',rh:'R:16',tb:1,dark:1},
 {bpm:76,ctv:.8,ld:'flute',ct:'shaku',ar:'harp',bs:'bassL',rh:'R:16',tb:1,dark:1,choir:1}];
MZ.song('field',o=>{const F=FIELD_K[Math.max(0,Math.min(4,o.K|0))];return{title:'迷宮をゆく',bpm:F.bpm,tr:{
 ld:{i:F.ld,st:'mel',p:.05,v:F.ldv||1},ct:{i:F.ct,st:'mel',p:-.25,v:F.ctv||1},ar:{i:F.ar,st:'acc',p:.3},pd:{i:F.choir?'choir':'pad',st:'acc'},bs:{i:F.bs,st:'acc'},
 tb:{i:'tbell',st:'acc'},tk:{i:'taiko',st:'perc'},dr:{i:'drums',st:'perc'}},
 duck:{mel:[.4,.1],acc:[.8,.35],perc:[.5,.25]},ral:62,gain:F.dark?.95:1,rev:F.dark?1.4:1}},(B,o)=>{const F=FIELD_K[Math.max(0,Math.min(4,o.K|0))],dk=F.dark,lo=dk?-12:0;
 const FA='d5:4 c5:2 d5:2 a4:8 | bb4:2 c5:2 d5:2 f5:2 f5:4 d5:4 | e5:4 d5:2 e5:2 g5:4 e5:4 | c#5:8 a4:8 | d5:4 c5:2 d5:2 f5:4 a5:4 | g5:4 f5:2 g5:2 bb5:4 g5:4 | f5:4 d5:4 e5:4 c#5:4 | d5:12 r:4';
 const CA='Dm Bb C A Dm Gm Bb:8 A7:8 Dm';
 const FB='c5:4 f5:4 a5:4 g5:2 f5:2 | g5:4 c5:4 e5:8 | f5:4 d5:4 a5:4 f5:2 d5:2 | e5:12 c#5:4 | d5:4 f5:2 d5:2 bb4:4 d5:4 | c5:4 a4:2 c5:2 f5:8 | bb4:4 d5:4 c5:4 e5:4 | d5:8 c#5:8';
 const CB='F C/E Dm A/C# Bb F/A Gm:8 C:8 A7sus4:8 A7:8';
 const acc=(S,ar)=>{S.arp('ar',ar||(dk?[0,2,1,-1,2,-1,1,-1]:[0,1,2,1,3,1,2,1]),{st:2,lo:dk?50:57,v:dk?1.1:1.3});S.pad('pd',{lo:dk?50:55,v:F.choir?.6:.7});S.bass('bs',F.rh,{lo:38,v:.9});
  if(F.dr)S.drum('dr',F.dr,{v:.5});if(F.tk)S.drum('tk',F.tk,{v:1});return S};
 const A=acc(B.sec(8,'A').ch(CA).notes('ld',FA,{tp:lo}));
 const Bs=acc(B.sec(8,'B').ch(CB).notes('ld',FB,{tp:lo}).notes('ct','a4:8 c5:8 | e4:8 g4:8 | f4:8 a4:8 | c#5:16 | f4:8 bb4:8 | a4:16 | g4:8 g4:8 | a4:16',{tp:lo,v:.75}));
 /* 2回目のA：旋律を1オクターブ下の楽器へ渡し、上に高い対旋律をのせる */
 const A2=acc(B.sec(8,'A2').ch(CA).notes('ct',FA,{tp:-12+(dk?12:0),v:1.1}).notes('ld','a5:16 | f5:16 | g5:16 | e5:16 | a5:16 | bb5:16 | f5:8 e5:8 | f5:12 r:4',{tp:lo,v:.6}),[0,2,4,2,1,2,4,2]);
 /* 息つぎ：旋律を休み、低音が騎士の動機を歩く。深い階では門の鐘（レ ミ♭）が混じる */
 const C=B.sec(4,'息つぎ').ch('Dm Bb Gm A7');C.arp('ar',[0,1,2,3],{st:4,lo:dk?50:57,v:.7});C.pad('pd',{lo:dk?50:55,v:.8});
 C.notes('bs','d3:4 c3:2 d3:2 a2:8 | bb2:4 a2:2 bb2:2 f2:8 | g2:4 f2:2 g2:2 d3:8 | a2:4 g2:2 a2:2 c#3:8',{tp:F.bs==='bassL'?12:0,v:1.1});
 if(F.tb)C.notes('tb','d3:16 | r:16 | d3:8 eb3:8 | r:16');
 if(F.dr)C.drum('dr',F.dr,{v:.4,fill:'K:4 X:2 X:2 X:2 X:2 X:2 X:2'});
 B.loop([A,Bs,A2,C])});

/* ---- 中ボス（T304）：立ちはだかる影 ----
   ザコより一段速く、8分で刻む歪んだ低音と太鼓で押す。旋律の頭は騎士の動機をラの音から（ラ ソ ラ ミ）。
   ザコ戦の曲の世界のまま、「強いのが来た」と分かる。
   12/17 Ibuki「少し明るすぎる」→ 暗くした：旋律を1オクターブ下げ、明るい四角い波の笛をこもったのこぎり波に。
   明るく聞こえていた F→G（長調へ上がる進み）をやめ、シ♭（半音上の和音）とミ（ソ♯を含む属和音）で影を落とす。
   12/17 Ibuki「中ボスも階層でわけた方がいい」→ ザコ戦と同じ5つの階で編曲を分ける。どの階でもザコ戦よりひと回り速い。
   小節の数と並びはどの階も同じ（階が変わっても、つなぎ目で切りかえられる）。
   上の階 138（のこぎり波の笛と8ビート）・迷宮の階 132（細い笛に替わり、刻む弦が増える）・赤い階 126（にごった笛に和太鼓）・
   黒い階 116（こもった金管が旋律を吹き、太鼓は半分の速さで重く、声と門の鐘）・紫の階 104（息の笛。門の鐘が門の動機「ラ シ♭ ラ」を鳴らす） */
const MID_K=[
 {bpm:138,ld:'saw',ldv:.6,ct:'strL',rock:1},
 {bpm:132,ld:'lead2',ldv:.9,ct:'strL',rock:1,trA:1},
 {bpm:126,ld:'saw',ldv:.6,ct:'lead2',rock:1,tk:1},
 {bpm:116,ld:'brass',ldv:1.5,ct:'strL',ctv:.5,tk:1,tb:1,dark:1},
 {bpm:104,ld:'shaku',ldv:1.1,ct:'strL',ctv:.6,tb:1,gate:1,dark:1}];
const midF=o=>MID_K[Math.max(0,Math.min(4,(o&&o.K!=null?o.K:0)|0))];
MZ.song('mid',o=>{const F=midF(o);return{title:'立ちはだかる影',bpm:F.bpm,tr:{ld:{i:F.ld,st:'mel',p:.05,v:F.ldv},ct:{i:F.ct,st:'mel',p:-.25,v:.7*(F.ctv||1)},br:{i:'brass',st:'acc',p:.2},tr:{i:'trem',st:'acc',p:-.3},
 pd:{i:'choir',st:'acc'},tb:{i:'tbell',st:'acc',p:-.1},bs:{i:'bassS',st:'acc'},dr:{i:'drums',st:'perc',v:.55},tk:{i:'taiko',st:'perc'},tp:{i:'timp',st:'perc'}},
 duck:{mel:[.25,0],acc:[.7,.3],perc:[.55,.3]},hb:1,ral:57,gain:F.dark?1:1.05,rev:F.dark?1.4:1}},(B,o)=>{const F=midF(o);
 /* 太鼓：上の3つの階は8ビート、黒・紫の階は半分の速さで重く */
 const rock=F.rock?'K:2 H:2 S:2 H:2 K:2 K:2 S:2 H:2':'K:4 H:4 S:4 H:2 K:2';
 const rockB=F.rock?'K:2 H:2 S:2 H:2 K:2 H:2 S:2 K:2':'K:4 H:4 S:4 K:2 H:2';
 const tkA='e2:6 e2:2 r:4 e2:4';
 const I=B.sec(2,'前ぶれ').ch('Am Am');I.bass('bs','R:2 R:2 8:2 R:2 R:2 8:2 5:2 R:2');I.drum('dr','K:4 H:4 K:4 H:4',{fill:'S:2 S:2 S:2 S:2 S:1 S:1 S:1 S:1 S:2 S:2'});I.notes('tp','a2:16 | r:16');
 if(F.tb)I.notes('tb',F.gate?'a2:8 bb2:4 a2:4 | r:16':'a2:16 | r:16');if(F.dark)I.pad('pd',{lo:52,n:2,v:.7});
 const CA='Am Am Dm E Am Am:8 Bb:8 Dm E';
 const MA='a4:4 g4:2 a4:2 e4:8 | c5:2 b4:2 a4:2 g#4:2 a4:4 e4:4 | f4:4 e4:2 f4:2 a4:4 d5:4 | c5:4 b4:2 a4:2 g#4:8 | a4:4 g4:2 a4:2 e4:8 | c5:2 d5:2 e5:4 f5:4 d5:4 | d5:4 f5:4 e5:4 d5:4 | c5:4 b4:4 g#4:4 e4:4';
 /* 門の鐘：紫の階は5小節目に門の動機（ラ シ♭ ラ）を低く鳴らす */
 const TBA=F.gate?'a2:16 | r:16 | r:16 | r:16 | a2:8 bb2:4 a2:4 | r:16 | r:16 | e2:16':'a2:16 | r:16 | r:16 | r:16 | a2:16 | r:16 | r:16 | r:16';
 const A=B.sec(8,'A').ch(CA).notes('ld',MA);A.bass('bs','R:2 R:2 8:2 R:2 R:2 8:2 5:2 R:2');A.drum('dr',rock,{v:.8,fill:'K:2 H:2 S:2 H:2 S:2 S:2 S:1 S:1 S:1 S:1'});
 A.pad('br',{lo:57,n:3,v:.55,re:8,gap:4});A.notes('tp','a2:16 | r:16 | r:16 | e2:16 | a2:16 | r:16 | r:16 | e2:16');
 if(F.trA)A.pad('tr',{lo:52,n:3,v:.6,re:2});if(F.tk)A.drum('tk',tkA,{v:1});if(F.tb)A.notes('tb',TBA);if(F.dark)A.pad('pd',{lo:52,n:3,v:.55});
 const CB='Dm Am Bb E Dm Am Bb E7';
 const MB='f5:8 d5:8 | e5:8 c5:8 | d5:12 c5:2 bb4:2 | b4:8 g#4:8 | d5:4 f5:4 a5:8 | e5:4 c5:4 a4:8 | bb4:4 d5:4 f5:8 | e5:4 d5:4 b4:4 g#4:4';
 const Bs=B.sec(8,'B').ch(CB).notes('ld',MB).notes('ct','a3:8 f4:8 | e4:8 c4:8 | d4:8 f4:8 | e4:16 | f4:8 a4:8 | e4:8 c4:8 | d4:8 bb3:8 | b3:8 g#3:8');
 if(F.dark)Bs.pad('pd',{lo:50,n:3,v:.9});else Bs.pad('tr',{lo:50,n:3,v:.9,re:2});
 Bs.bass('bs','R:2 R:2 R:2 R:2 R:2 R:2 R:2 R:2');Bs.drum('dr',rockB,{v:.8,fill:'S:2 S:2 S:2 S:2 S:1 S:1 S:1 S:1 C:4'});if(F.tk)Bs.drum('tk',tkA,{v:.8});
 if(F.tb)Bs.notes('tb','d3:16 | r:16 | r:16 | e2:16 | d3:16 | r:16 | r:16 | e2:16');
 const A2=B.sec(8,'A2').ch(CA).notes('ld',MA).notes('ct',MA,{tp:-12,v:.9});A2.bass('bs','R:2 R:2 8:2 R:2 R:2 8:2 5:2 R:2');A2.drum('dr',rock,{v:.85});A2.pad('br',{lo:57,n:3,v:.6,re:4,gap:2});
 if(F.trA)A2.pad('tr',{lo:52,n:3,v:.6,re:2});if(F.tk)A2.drum('tk',tkA,{v:1});if(F.tb)A2.notes('tb',TBA);if(F.dark)A2.pad('pd',{lo:52,n:3,v:.55});
 /* 息を止める4小節：低音がシ♭からミへ落ち、金管が拍の頭を叩き、太鼓が詰めていってAの頭へ落ちる */
 const C=B.sec(4,'ため').ch('Dm Bb E E7');C.bass('bs','R:4 R:4 R:4 R:4');C.pad('br',{lo:57,n:3,v:.8,re:4,gap:2});
 C.drum('dr','K:4 r:4 K:4 r:4',{v:.8,fill:'S:2 S:2 S:2 S:2 S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1'});C.notes('tp','d2:8 d2:8 | bb1:8 bb1:8 | e2:8 e2:8 | e2:4 e2:4 e2:2 e2:2 e2:2 e2:2');
 C.notes('ct','r:16 | r:16 | r:16 | e4:2 f4:2 g#4:2 a4:2 b4:2 c5:2 d5:2 e5:2',{v:1.2});if(F.tb)C.notes('tb',F.gate?'r:16 | a2:8 bb2:8 | a2:16 | r:16':'r:16 | r:16 | e2:16 | r:16');
 B.intro([I]);B.loop([A,Bs,A2,C])});

/* ---- 門番（T305）：関所の門番 ----
   関所を守る侍。都節の音階（レ ミ♭ ソ ラ シ♭）で、門の動機「レ ミ♭ レ」がそのまま旋律の頭になる。
   尺八のような笛・琴・和太鼓・拍子木。黒い門番は同じ旋律を、遅く、1オクターブ下のにごった笛で。声と門の鐘が増える。
   T342：120→132（黒い門番 110→120）。みならいの周では、門番が周の最後のボスなのに、手前の中ボス（138）より遅く、山が下がっていた
   （2022-10-14「ゲームに合ったテンポ感」：場面の緊張感に合う速さにする。スマブラの対戦曲は130〜170）。侍の重さは速さではなく間と太鼓で出す。
   黒い門番のにごった笛は、スマホで旋律が伴奏に埋もれていた（旋律と伴奏の差 2.5dB）ので +2dB */
MZ.song('gate',o=>({title:o.k?'黒い門番':'関所の門番',bpm:o.k?120:132,tr:{ld:{i:o.k?'saw':'shaku',st:'mel',p:0,v:o.k?1.15:.85},ct:{i:'strL',st:'mel',p:-.3,v:.6},
 kt:{i:'koto',st:'acc',p:.35},pd:{i:o.k?'choir':'pad',st:'acc'},bs:{i:o.k?'bassS':'bass',st:'acc'},tb:{i:'tbell',st:'acc',p:-.1},tk:{i:'taiko',st:'perc'},dr:{i:'drums',st:'perc',v:2.5}},
 duck:{mel:[.2,0],acc:[.65,.3],perc:[.6,.35]},hb:1,ral:62,gain:.95,rev:o.k?1.4:1.1}),(B,o)=>{const k=o.k?1:0,lo=k?-12:0;
 const I=B.sec(2,'名のり').ch('D5 D5');I.notes('tb','d3:16 | r:16');I.notes('dr','X:4 r:8 X:2 X:2 | X:16');I.notes('tk','r:16 | d2:4 r:4 d2:2 d2:2 d2:4');I.pad('pd',{lo:50,n:2,v:.8});
 const CA='D5 Gm:8 Dsus4:8 Ebmaj7 D5 Dsus4 Gm Ebmaj7:8 Gm:4 D5:4 D5';
 const MA='d5:6 eb5:2 d5:4 a4:4 | bb4:4 a4:2 g4:2 a4:8 | g4:4 bb4:4 eb5:4 d5:4 | d5:16 | a5:6 bb5:2 a5:4 g5:4 | bb5:4 a5:2 g5:2 d5:8 | eb5:6 d5:2 bb4:4 a4:4 | d5:12 r:4';
 const tkA=k?'d2:4 r:2 d2:2 a2:4 d2:4':'d2:4 r:4 d2:2 r:2 d2:4';
 const A=B.sec(8,'A').ch(CA).notes('ld',MA,{tp:lo});A.arp('kt',[0,1,2,3,2,1,0,1],{st:2,lo:62,v:.8});A.pad('pd',{lo:50,v:.7});A.bass('bs','R:6 R:2 r:4 R:4');
 A.drum('tk',tkA,{v:.9});A.drum('dr','X:4 r:12',{v:.6});if(k)A.notes('tb','d3:16 | r:16 | r:16 | r:16 | d3:16 | r:16 | r:16 | r:16');
 const CB='Gm:8 Dsus4:8 Eb Gm Ebmaj7 Bb Eb Dsus4 D5';
 const MB='g5:8 a5:8 | bb5:12 a5:4 | g5:4 a5:4 bb5:4 d6:4 | eb6:12 d6:4 | d6:8 bb5:8 | g5:8 eb5:8 | a5:8 g5:8 | a5:16';
 const Bs=B.sec(8,'B').ch(CB).notes('ld',MB,{tp:lo}).notes('ct','d5:16 | g4:16 | d5:16 | bb4:16 | f4:16 | g4:16 | d4:16 | d4:16',{tp:k?-12:0});
 Bs.arp('kt',[0,1,2,4,2,1],{st:1,lo:62,v:.6});Bs.pad('pd',{lo:50,v:.8});Bs.bass('bs','R:2 R:2 r:2 R:2 8:2 R:2 r:2 R:2');
 Bs.drum('tk','d2:2 d2:2 r:2 a2:2 d2:4 a2:2 a2:2',{v:.9,fill:'d2:2 d2:2 d2:2 d2:2 a2:1 a2:1 a2:1 a2:1 d2:2 d2:2'});Bs.drum('dr','X:4 r:4 X:2 r:6',{v:.5});
 /* 構え：旋律を止め、鐘と太鼓の間だけになる。門の動機を琴が低く2回。そこから頭へ斬りこむ */
 const C=B.sec(4,'構え').ch('D5 Eb D5 Eb');C.notes('tb','d3:16 | eb3:16 | d3:16 | r:16');C.pad('pd',{lo:50,n:2,v:.9});
 C.notes('kt','d4:4 eb4:4 d4:8 | r:16 | d4:4 eb4:4 d4:8 | r:8 a4:2 bb4:2 a4:2 eb5:2',{v:1.1});
 C.drum('tk','d2:4 r:12',{v:1,fill:'d2:2 r:2 d2:2 r:2 d2:1 d2:1 d2:1 d2:1 a2:2 a2:2'});C.drum('dr','r:16',{fill:'r:12 X:2 X:2'});
 B.intro([I]);B.loop([A,Bs,A,C])});

/* ---- くらやみの竜・三つ首の竜（T306） ----
   8分の6拍子（1小節＝16分12個）で、大きな体が波のように押し寄せる。ハ短調。低い金管と声、ティンパニと和太鼓。
   中ほどで和音がレ♭（ナポリの六）へ沈み、門前の広間の闇（門の動機の半音）を思わせる。
   三つ首は同じ曲を少し速く、首の数だけ旋律を3本に分ける（金管が主旋律、下に3度で2本目、上の笛が1小節おきに答える）。
   T342：4分音符 90→120（三つ首 98→132）。8分の6拍子は付点4分で拍を感じるので、前は1分に60拍と、ならくの迷宮（76）よりも遅く、
   覚悟1〜3の周の山（最後のボス）なのに、その周でいちばん遅い曲になっていた。付点4分で80（三つ首88）にする。
   8分音符の流れ（1分に240・264）はその周の中ボス（132〜116の8分）と同じくらいで、拍は付点4分なので中ボスより重い。
   大きな体の重さは拍で、戦いの速さは8分の流れで出す（2022-10-14「ゲームに合ったテンポ感」） */
MZ.song('dragon',o=>({title:o.h?'三つ首の竜':'くらやみの竜',bpm:o.h?132:120,bar:12,tr:{ld:{i:'brass',st:'mel',p:0,v:2.4},l2:{i:'brass',st:'mel',p:-.35,v:1.5},l3:{i:'saw',st:'mel',p:.35,v:.75},
 ch:{i:'choir',st:'acc'},tr:{i:'trem',st:'acc',p:.25,v:1.6},bs:{i:'bassS',st:'acc'},bl:{i:'bassL',st:'acc'},tp:{i:'timp',st:'perc',v:.6},tk:{i:'taiko',st:'perc',v:.75},dr:{i:'drums',st:'perc',v:.45}},
 duck:{mel:[.2,0],acc:[.65,.3],perc:[.6,.35]},hb:1,ral:60,gain:1,rev:1.3}),(B,o)=>{const h=o.h?1:0;
 const I=B.sec(2,'目ざめ').ch('Cm Cm');I.notes('tp','c2:12 | c2:2 c2:2 c2:2 c2:1 c2:1 c2:1 c2:1 c2:2');I.pad('ch',{lo:48,v:.9});I.bass('bl','R:12');
 const CA='Cm Cm Ab Ab Fm Fm G G Cm Cm Ab Bb Eb G/B Cm:6 G:6 Cm';
 const MA='c5:6 g5:6 | f5:2 eb5:2 d5:2 eb5:6 | ab4:6 c5:4 eb5:2 | eb5:12 | f5:6 ab5:6 | g5:2 f5:2 eb5:2 f5:6 | d5:6 b4:6 | g4:12 | c5:6 g5:6 | ab5:2 g5:2 f5:2 g5:6 | c6:6 ab5:6 | bb5:6 d6:6 | eb6:12 | d6:6 b5:6 | c6:6 b5:6 | c6:12';
 const tkA=h?'c2:2 c2:2 c2:2 c2:4 g2:2':'c2:6 c2:4 c2:2';
 const A=B.sec(16,'A').ch(CA).notes('ld',MA,{tp:-12});A.pad('ch',{lo:48,v:.8});A.pad('tr',{lo:55,v:.6,re:2});A.bass('bs',h?'R:2 R:2 R:2 R:2 8:2 R:2':'R:6 R:4 8:2');
 A.drum('tk',tkA,{v:1});A.drum('dr',h?'K:2 K:2 K:2 S:4 K:2':'K:6 S:6',{v:.7});A.notes('tp','c2:12 | r:12 | r:12 | r:12 | f2:12 | r:12 | g2:12 | g2:2 g2:2 g2:2 g2:2 g2:2 g2:2 | c2:12 | r:12 | r:12 | r:12 | eb2:12 | r:12 | g2:12 | c2:12');
 if(h){A.harm('ld','l2',{v:.9});A.notes('l3','r:12 | f5:2 eb5:2 d5:2 eb5:6 | r:12 | eb5:12 | r:12 | g5:2 f5:2 eb5:2 f5:6 | r:12 | g5:12 | r:12 | ab5:2 g5:2 f5:2 g5:6 | r:12 | bb5:6 d6:6 | r:12 | d6:6 b5:6 | r:12 | c6:12')}
 /* 闇へ沈む8小節：チェロのような低い弦が歌い、和音がレ♭へ落ちる。太鼓は休む */
 const Bs=B.sec(8,'B').ch('Ab Ab Fm Fm Dbmaj7 Dbmaj7 G7 G7').notes('ld','ab3:6 c4:6 | eb4:12 | f4:6 ab4:6 | c5:12 | db5:6 c5:6 | ab4:12 | g4:6 b4:6 | d5:6 f5:6',{v:.8});
 Bs.pad('ch',{lo:48,v:1.1});Bs.bass('bl','R:12');Bs.drum('tk','c2:12',{v:.6,skip:[1,3,5]});Bs.notes('tp','r:12 | r:12 | r:12 | r:12 | r:12 | r:12 | g2:12 | g2:1 g2:1 g2:1 g2:1 g2:1 g2:1 g2:1 g2:1 g2:1 g2:1 g2:1 g2:1');
 if(h)Bs.harm('ld','l3',{up:1,v:.7});
 /* 咆える前：低音と太鼓が詰めていき、頭のハ短調へ */
 const C=B.sec(4,'咆える前').ch('Cm Cm Ab G');C.pad('ch',{lo:48,v:1});C.pad('tr',{lo:55,v:.8,re:1});C.bass('bs','R:2 R:2 R:2 R:2 R:2 R:2');
 C.drum('tk','c2:6 c2:6',{v:1,fill:'c2:2 c2:2 c2:2 g2:1 g2:1 g2:1 g2:1 g2:1 g2:1'});C.drum('dr','K:6 S:6',{v:.7,fill:'S:2 S:2 S:2 S:1 S:1 S:1 S:1 C:2'});
 B.intro([I]);B.loop([A,Bs,C])});

/* ---- 門のぬし・暗い門のぬし（T307） ----
   門の動機「レ ミ♭ レ」をそのまま主題にする、レのフリギア（ミ♭が半音上にある暗い旋法）。オルガンと声と門の鐘。
   B（8小節）で、のまれる前の騎士の動機「レ ド レ ラ」が高い声で一度だけ聞こえる（赤い騎士と同じ人。DECISIONS）。
   暗い門のぬしは同じ曲の別の編曲で、小節を数え合わせたまま切りかわる：少し速く、1オクターブ下の歪んだ影が旋律に重なり、
   鐘がレとミ♭を交互に鳴らし、太鼓が刻みはじめる（2023-07-10「アレンジの手法」：同じ旋律で場面の段を上げる） */
MZ.song('lord',o=>({title:o.B?'暗い門のぬし':'門のぬし',bpm:o.B?104:96,tr:{ld:{i:'organ',st:'mel',p:0,v:1.7},l2:{i:'saw',st:'mel',p:-.2,v:.6},vo:{i:'choir',st:'mel',p:.25,v:2.6},
 ch:{i:'choir',st:'acc'},og:{i:'organ',st:'acc',p:-.2,v:.9},tr:{i:'trem',st:'acc',p:.3,v:2},tb:{i:'tbell',st:'acc',p:-.1},bs:{i:'bassS',st:'acc'},bl:{i:'bassL',st:'acc'},
 tp:{i:'timp',st:'perc',v:.6},tk:{i:'taiko',st:'perc',v:.7},dr:{i:'drums',st:'perc',v:.45}},
 duck:{mel:[.2,0],acc:[.65,.3],perc:[.6,.35]},hb:1,ral:62,gain:1,rev:1.5,live:1}),(B,o)=>{const b=o.B?1:0;
 /* 門がきしむ：鐘のレとミ♭、声が下から湧く */
 const I=B.sec(4,'門の鐘').ch('Dm Eb Dm Eb');I.notes('tb','d3:16 | eb3:16 | d3:16 | eb3:8 d3:8');I.pad('ch',{lo:50,v:.8});I.bass('bl','R:16');
 I.notes('tp','r:16 | r:16 | r:16 | d2:2 d2:2 d2:2 d2:2 d2:1 d2:1 d2:1 d2:1 d2:1 d2:1 d2:1 d2:1');
 const CA='Dm Eb Dm Eb Cm Bb Eb Dm';
 const MA='d5:6 eb5:2 d5:8 | g5:4 f5:4 eb5:4 bb4:4 | a4:6 bb4:2 a4:4 f4:4 | g4:12 r:4 | c5:6 d5:2 eb5:4 g5:4 | f5:4 d5:4 c5:4 bb4:4 | bb4:4 g4:4 eb4:4 g4:4 | d5:12 r:4';
 const A=B.sec(8,'A').ch(CA).notes('ld',MA);A.pad('og',{lo:50,v:.7});A.pad('ch',{lo:57,v:.7});
 if(b){A.notes('l2',MA,{tp:-12});A.pad('tr',{lo:55,v:.7,re:2});A.bass('bs','R:2 R:2 R:2 R:2 8:2 R:2 R:2 R:2');
  A.notes('tb','d3:16 | eb3:16 | d3:16 | eb3:16 | d3:16 | eb3:16 | d3:16 | eb3:16');A.drum('tk','d2:4 r:2 d2:2 d2:4 a2:4',{v:.9});A.drum('dr','K:4 r:4 S:4 r:4',{v:.6})}
 else{A.bass('bl','R:8 R:8');A.notes('tb','d3:16 | r:16 | r:16 | r:16 | d3:16 | r:16 | r:16 | r:16');A.drum('tk','d2:8 d2:8',{v:.7,skip:[1,3,5]})}
 A.notes('tp','d2:16 | r:16 | r:16 | r:16 | c2:16 | r:16 | r:16 | a1:4 a1:4 a1:2 a1:2 a1:2 a1:2');
 /* 高い声に騎士の動機。和音は明るい B♭ へ開くが、最後にラの長三和音（ド♯）で門へ引き戻される */
 const MB='d6:6 c6:2 d6:4 a5:4 | bb5:8 f5:8 | d6:6 c6:2 d6:4 g5:4 | bb5:16 | eb6:6 d6:2 c6:4 bb5:4 | g5:8 bb5:8 | a5:6 g5:2 e5:4 c#5:4 | e5:8 a4:8';
 const Bs=B.sec(8,'B').ch('Dm Bb Gm Gm Cm Eb A7 A7').notes('vo',MB,{tp:-12}).notes('ld','d4:16 | d4:16 | bb3:16 | bb3:16 | g3:16 | g3:16 | e4:16 | c#4:16',{v:.7});
 Bs.pad('og',{lo:50,v:.8});Bs.arp('tr',[0,1,2,1],{st:2,lo:62,v:b?.9:.6});
 if(b){Bs.notes('l2',MB,{tp:-24,v:.8});Bs.bass('bs','R:2 R:2 r:2 R:2 8:2 R:2 r:2 R:2');Bs.drum('tk','d2:2 d2:2 r:2 a2:2 d2:4 a2:2 a2:2',{v:.8,fill:'d2:2 d2:2 d2:2 d2:2 a2:1 a2:1 a2:1 a2:1 d2:2 d2:2'});Bs.drum('dr','K:4 S:4 K:2 K:2 S:4',{v:.6})}
 else{Bs.bass('bl','R:16');Bs.drum('tk','d2:16',{v:.6,skip:[1,3,5]})}
 /* 鐘の間：旋律を止め、門の動機を鐘とオルガンの低い音で2回。ティンパニが詰めて頭へ */
 const C=B.sec(4,'鐘の間').ch('Dm Eb Dm A7');C.notes('tb','d3:16 | eb3:16 | d3:16 | r:16');C.pad('ch',{lo:50,v:1});
 C.notes('og','d3:6 eb3:2 d3:8 | r:16 | d3:6 eb3:2 d3:8 | a2:16',{v:1.2});
 C.notes('tp','d2:16 | r:16 | d2:16 | a1:2 a1:2 a1:2 a1:2 a1:1 a1:1 a1:1 a1:1 a1:1 a1:1 a1:1 a1:1');
 if(b){C.bass('bs','R:4 R:4 R:4 R:4');C.drum('tk','d2:4 r:12',{v:1,fill:'d2:2 d2:2 d2:2 d2:2 a2:1 a2:1 a2:1 a2:1 a2:1 a2:1 a2:1 a2:1'})}else C.bass('bl','R:16');
 B.intro([I]);B.loop([A,Bs,A,C])});

/* ---- 赤い騎士・本気（T308） ----
   赤い騎士は、くらやみにのまれなかった門のぬし（同じ人。DECISIONS）。だから旋律の形は門のぬしとまったく同じで、
   ミ♭がミになり、暗いフリギアが明るいニ長調になる。金管とストリングスの行進、小太鼓。
   B で騎士の動機「レ ド レ ラ」が胸をはって鳴る（ドは♮のまま、気高く）。
   本気は同じ曲の別の編曲：小節を合わせたまま速くなり、2本目の金管が3度上で重なり、刻みが16分になる */
MZ.song('red',o=>({title:o.p2?'赤い騎士（本気）':'赤い騎士',bpm:o.p2?144:132,tr:{ld:{i:'brass',st:'mel',p:0,v:2.4},l2:{i:'brass',st:'mel',p:.3,v:2.2},ct:{i:'strL',st:'mel',p:-.3,v:.7},
 tr:{i:'trem',st:'acc',p:.25,v:3},pd:{i:'str',st:'acc',p:-.2},bs:{i:'bassS',st:'acc'},tp:{i:'timp',st:'perc',v:.6},tk:{i:'taiko',st:'perc',v:.6},dr:{i:'drums',st:'perc',v:.55}},
 duck:{mel:[.2,0],acc:[.65,.3],perc:[.6,.35]},hb:1,ral:62,gain:1,rev:1.1,live:1}),(B,o)=>{const p=o.p2?1:0;
 /* 名のり：小太鼓のロールとティンパニ、金管が動機の頭だけを2回 */
 const I=B.sec(2,'名のり').ch('D D');I.notes('ld','d4:6 e4:2 d4:8 | d4:6 e4:2 a4:8',{v:.8});I.pad('pd',{lo:50,v:.8});
 I.drum('dr','S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1',{v:.5});I.notes('tp','d2:16 | a1:2 a1:2 a1:2 a1:2 d2:8');
 const CA='D Em D G C D7 Em D';
 const MA='d5:6 e5:2 d5:8 | g5:4 e5:4 d5:4 b4:4 | a4:6 b4:2 a4:4 f#4:4 | g4:12 r:4 | c5:6 d5:2 e5:4 g5:4 | f#5:4 d5:4 c5:4 a4:4 | b4:4 g4:4 e4:4 g4:4 | d5:12 r:4';
 const A=B.sec(8,'A').ch(CA).notes('ld',MA);A.pad('pd',{lo:50,v:.8});A.bass('bs',p?'R:2 R:2 8:2 R:2 R:2 R:2 8:2 R:2':'R:4 8:2 R:2 R:4 5:4');
 A.notes('ct','f#4:16 | g4:16 | f#4:16 | b3:16 | e4:16 | f#4:16 | g4:16 | f#4:16');
 if(p){A.harm('ld','l2',{up:1,v:.8});A.arp('tr',[0,1,2,1],{st:1,lo:62,v:.7});A.drum('dr','K:2 S:1 S:1 K:2 S:2 K:2 S:1 S:1 K:2 S:2',{v:.7});A.drum('tk','d2:4 d2:4 d2:4 d2:2 a2:2',{v:.6})}
 else{A.arp('tr',[0,1,2,1],{st:2,lo:62,v:.6});A.drum('dr','K:4 S:2 S:2 K:4 S:4',{v:.6,fill:'K:4 S:2 S:2 S:1 S:1 S:1 S:1 S:2 S:2'})}
 A.notes('tp','d2:16 | r:16 | d2:16 | r:16 | c2:16 | d2:16 | r:16 | a1:4 a1:4 a1:2 a1:2 a1:2 a1:2');
 const MB='d6:6 c6:2 d6:4 a5:4 | b5:8 g5:8 | d6:6 c6:2 d6:4 g5:4 | b5:16 | e6:6 d6:2 c#6:4 b5:4 | a5:8 c#6:8 | b5:6 a5:2 f#5:4 d5:4 | e5:8 a4:8';
 const Bs=B.sec(8,'B').ch('D G G G A A Bm A7').notes('ld',MB,{tp:-12}).notes('ct','a4:16 | d4:16 | b3:16 | d4:16 | c#4:16 | e4:16 | d4:16 | c#4:16');
 Bs.pad('pd',{lo:50,v:.9});Bs.bass('bs',p?'R:2 R:2 8:2 R:2 R:2 R:2 8:2 R:2':'R:4 R:4 R:4 5:4');Bs.arp('tr',[0,1,2,3,2,1],{st:p?1:2,lo:62,v:.7});
 if(p){Bs.harm('ld','l2',{up:1,v:.8});Bs.drum('tk','d2:2 d2:2 r:2 a2:2 d2:4 a2:2 a2:2',{v:.6})}
 Bs.drum('dr',p?'K:2 S:1 S:1 K:2 S:2 K:2 S:1 S:1 K:2 S:2':'K:4 S:4 K:4 S:4',{v:.65,fill:'S:2 S:2 S:2 S:2 S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1'});
 /* 誓い：金管が止まり、ストリングスがのばす中で門の型（まほうの構え）の動機を低く。小太鼓のロールで頭へ */
 const C=B.sec(4,'誓い').ch('D Em D A7');C.pad('pd',{lo:50,v:1});C.notes('ct','d5:16 | e5:16 | f#5:16 | e5:8 c#5:8',{v:1});
 C.notes('ld','d3:6 e3:2 d3:8 | r:16 | d3:6 e3:2 d3:8 | a2:16',{v:.9});C.bass('bs','R:16');C.notes('tp','d2:16 | r:16 | d2:16 | a1:2 a1:2 a1:2 a1:2 a1:1 a1:1 a1:1 a1:1 a1:1 a1:1 a1:1 a1:1');
 C.drum('dr','r:16',{fill:'S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:2 C:2'});
 B.intro([I]);B.loop([A,Bs,A,C])});

/* ---- 赤い門のぬし・第二形態（T309） ----
   赤い騎士がくらやみに拾われた姿（柱の法則）。2つの世界線が重なるので、門のぬしのミ♭と赤い騎士のミが、同じ旋律の中で交互に出る
   （1小節目は門のぬし、3小節目は赤い騎士の頭）。和声はニ短調の和声的短音階（ド♯）。金管・声・オルガン。
   B は声の合唱で、のまれた誓いの間の天窓のように高く遠い。
   第二形態は同じ曲の別の編曲：穴の底で、小節を合わせたまま速くなり、太鼓と歪んだ低音が入り、旋律が3度で二重になる */
MZ.song('fallen',o=>({title:o.p2?'赤い門のぬし（第二形態）':'赤い門のぬし',bpm:o.p2?120:108,tr:{ld:{i:'brass',st:'mel',p:0,v:2.4},l2:{i:'brass',st:'mel',p:.3,v:2},vo:{i:'choir',st:'mel',p:-.2,v:1.7},
 og:{i:'organ',st:'acc',p:-.2,v:.9},ch:{i:'choir',st:'acc'},tr:{i:'trem',st:'acc',p:.3,v:3},tb:{i:'tbell',st:'acc'},bs:{i:'bassS',st:'acc'},bl:{i:'bassL',st:'acc'},
 tp:{i:'timp',st:'perc',v:.6},tk:{i:'taiko',st:'perc',v:.7},dr:{i:'drums',st:'perc',v:.5}},
 duck:{mel:[.2,0],acc:[.65,.3],perc:[.6,.35]},hb:1,ral:62,gain:.9,rev:1.4,live:1}),(B,o)=>{const p=o.p2?1:0;
 /* 鐘がレとミ♭とミを鳴らし、金管が2つの頭を続けて名のる */
 const I=B.sec(4,'ふたつの名のり').ch('Dm Eb D A7');I.notes('tb','d3:16 | eb3:16 | d3:16 | e3:16');I.pad('ch',{lo:50,v:.8});
 I.notes('ld','d4:6 eb4:2 d4:8 | r:16 | d4:6 e4:2 d4:8 | r:16',{v:.8});I.bass('bl','R:16');I.notes('tp','r:16 | r:16 | r:16 | a1:2 a1:2 a1:2 a1:2 a1:1 a1:1 a1:1 a1:1 a1:1 a1:1 a1:1 a1:1');
 const CA='Dm Eb D Em Bb Gm A7 Dm';
 const MA='d5:6 eb5:2 d5:8 | g5:4 f5:4 eb5:4 bb4:4 | d5:6 e5:2 d5:8 | g5:4 e5:4 d5:4 b4:4 | f5:6 g5:2 f5:4 d5:4 | bb5:4 g5:4 f5:4 d5:4 | c#6:6 bb5:2 a5:4 e5:4 | d5:12 r:4';
 const A=B.sec(8,'A').ch(CA).notes('ld',MA);A.pad('ch',{lo:52,v:.7});A.pad('og',{lo:50,v:.6});
 if(p){A.harm('ld','l2',{v:.8});A.arp('tr',[0,1,2,1],{st:1,lo:62,v:.7});A.bass('bs','R:2 R:2 8:2 R:2 R:2 R:2 8:2 R:2');A.drum('tk','d2:4 r:2 d2:2 d2:4 a2:2 a2:2',{v:.8});A.drum('dr','K:4 S:4 K:2 K:2 S:4',{v:.65})}
 else{A.arp('tr',[0,1,2,1],{st:2,lo:62,v:.6});A.bass('bl','R:8 R:8');A.drum('dr','K:8 S:8',{v:.55})}
 A.notes('tp','d2:16 | r:16 | d2:16 | r:16 | bb1:16 | r:16 | a1:16 | a1:4 a1:4 a1:2 a1:2 a1:2 a1:2');
 /* 高く遠い合唱。オルガンが下でゆっくり回る */
 const MB='f5:16 | e5:16 | d5:8 eb5:8 | d5:16 | bb5:16 | a5:16 | g5:8 e5:8 | c#5:16';
 const Bs=B.sec(8,'B').ch('Bb A7 Ebmaj7 Dm Gm D Gm6 A7').notes('vo',MB);Bs.arp('og',[0,1,2,3,2,1,0,1],{st:2,lo:55,v:.8});Bs.bass('bl','R:16');
 Bs.notes('tb','r:16 | r:16 | eb3:16 | d3:16 | r:16 | r:16 | e3:16 | d3:16');
 if(p){Bs.harm('vo','l2',{up:1,v:.6});Bs.bass('bs','R:4 R:4 R:4 R:4');Bs.drum('tk','d2:8 d2:4 a2:4',{v:.7})}else Bs.drum('tk','d2:16',{v:.5,skip:[1,3,5]});
 /* 鎖：金管の低い音で、門のぬしの頭（ミ♭）と赤い騎士の頭（ミ）を突きあわせる */
 const C=B.sec(4,'鎖').ch('Dm Eb D A7');C.notes('ld','d3:6 eb3:2 d3:8 | r:16 | d3:6 e3:2 d3:8 | a2:16',{v:1});C.pad('ch',{lo:50,v:1});C.pad('og',{lo:50,v:.7});
 C.notes('tb','d3:16 | eb3:16 | d3:16 | e3:16');C.bass(p?'bs':'bl',p?'R:4 R:4 R:4 R:4':'R:16');
 C.notes('tp','d2:16 | r:16 | d2:16 | a1:2 a1:2 a1:2 a1:2 a1:1 a1:1 a1:1 a1:1 a1:1 a1:1 a1:1 a1:1');C.drum('dr','r:16',{fill:'S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:1 S:2 C:2'});
 B.intro([I]);B.loop([A,Bs,A,C])});

/* ---- 短い曲（T310） ----
   勝ち：騎士の動機を1回、最後だけニ長調（ド♯）に明けて終わる。ザコは軽く2小節、ボスは金管とティンパニで4小節。
   クリア：メインテーマの A を長調に直し、全部の楽器でゆっくり。結果を読むあいだ続くようにループする。
   負け：尺八が動機をほどくように下がり、和音を解決しないまま鐘で終わる。
   暗い穴：拍のない闇。鐘がレ・ミ♭・ミを遠く鳴らす（のぞけば赤い門のぬし。2つの世界線の音）。
   （2023-07-10「アレンジの手法」・2023-02-01：同じ動機を場面の長さに合わせて編曲する） */
MZ.song('win',o=>({title:o.b?'勝ち（ボス）':'勝ち',bpm:o.b?100:132,tr:{ld:{i:o.b?'brass':'lead',st:'mel',v:o.b?2.4:1},l2:{i:o.b?'strL':'lead2',st:'mel',p:.3,v:.8},
 hp:{i:'harp',st:'acc',p:-.3},bl:{i:'bell',st:'acc',p:.3},pd:{i:'str',st:'acc'},bs:{i:'bass',st:'acc'},tp:{i:'timp',st:'perc',v:.6},dr:{i:'drums',st:'perc',v:.6}},rev:1.2}),(B,o)=>{
 if(!o.b){const W=B.sec(3,'勝ち').ch('Bb C D:16');W.notes('ld','d5:3 c5:1 d5:2 a4:2 bb4:2 c5:2 d5:4 | e5:3 d5:1 e5:2 c5:2 e5:4 g5:4 | f#5:4 a5:4 d6:8');
  W.notes('l2','r:16 | r:16 | a4:4 d5:4 f#5:8',{v:.7});W.arp('hp',[0,1,2,3],{st:1,lo:55});W.bass('bs','R:8 R:8');W.notes('bl','r:16 | r:16 | r:8 a5:2 d6:2 f#6:4');W.notes('dr','r:16 | r:12 S:1 S:1 S:2 | C:16');
  B.intro([W]);B.loop([]);return}
 const W=B.sec(5,'勝ち').ch('Dm C Bb:8 C:8 D D');W.notes('ld','d5:6 c5:2 d5:4 a4:4 | bb4:4 c5:4 e5:4 g5:4 | f5:6 e5:2 g5:4 e5:4 | f#5:16 | f#5:8 r:8');
 W.notes('l2','f4:16 | g4:16 | d4:8 e4:8 | a4:16 | a4:8 r:8',{v:.9});W.pad('pd',{lo:50,v:.9});W.bass('bs','R:16');W.notes('bl','r:16 | r:16 | r:16 | r:4 d6:2 f#6:2 a6:4 d7:4 | r:16');
 W.notes('tp','d2:16 | c2:16 | c2:8 c2:2 c2:2 c2:1 c2:1 c2:1 c2:1 | d2:4 r:12 | r:16');W.notes('dr','r:16 | r:16 | r:12 S:1 S:1 S:1 S:1 | C:16 | r:16');
 B.intro([W]);B.loop([])});

MZ.song('clear',{title:'門は閉じた',bpm:88,tr:{fl:{i:'flute',st:'mel',p:-.1},st:{i:'strL',st:'mel',p:.15,v:1.3},ld:{i:'brass',st:'mel',v:1.6},
 bl:{i:'bell',st:'acc',p:.35},hp:{i:'harp',st:'acc',p:-.3},pd:{i:'pad',st:'acc'},bs:{i:'bass',st:'acc'},bl2:{i:'bassL',st:'acc'},tp:{i:'timp',st:'perc',v:.6},dr:{i:'drums',st:'perc',v:.6}},rev:1.4},B=>{
 /* 金管が動機の頭を長調で名のり、鐘が鳴る */
 const I=B.sec(2,'名のり').ch('D D');I.notes('ld','d4:6 c#4:2 d4:4 a3:4 | d4:6 e4:2 f#4:8');I.pad('pd',{lo:57,v:.7});I.bass('bl2','R:16 | R:16');
 I.notes('tp','d2:4 r:12 | a1:2 a1:2 a1:2 a1:2 d2:8');I.notes('dr','C:16 | r:16');
 const CA='D Bm7 Em A D Em7:8 A:8 Bm:12 A:4 D';
 const MA='d5:6 c#5:2 d5:4 a4:4 | b4:4 d5:4 a4:8 | g4:6 a4:2 b4:4 d5:4 | c#5:6 b4:2 a4:8 | d5:6 c#5:2 d5:4 f#5:4 | e5:4 d5:4 c#5:4 e5:4 | f#5:6 e5:2 d5:4 c#5:4 | d5:16';
 const A=B.sec(8,'A').ch(CA).notes('fl',MA);A.arp('hp',[0,2,1,2,3,2,1,2],{st:2,lo:50,v:.9});A.pad('pd',{lo:57,v:.55});A.bass('bs','R:6 R:2 5:8',{v:.8});
 A.notes('bl','r:16 | r:8 d6:2 c#6:2 b5:2 a5:2 | r:16 | r:8 e5:2 a5:2 c#6:2 e6:2 | r:16 | r:16 | r:16 | r:8 a5:2 f#5:2 d5:2 a4:2');
 const A2=B.sec(8,'A 弦').ch(CA).notes('st',MA).notes('fl',MA,{tp:12,v:.4});A2.arp('bl',[0,2,1,3,2,4,3,1],{st:2,lo:69,v:.5});A2.pad('pd',{lo:57,v:.6});A2.bass('bs','R:6 R:2 5:4 8:4');
 A2.drum('dr','K:4 H:2 H:2 S:4 H:2 H:2',{v:.5,fill:'K:4 H:2 H:2 S:2 S:2 S:2 S:2'});
 /* 静けさ：門のミ♭はもう出ない。鐘と弦がのばし、頭へ */
 const C=B.sec(4,'静けさ').ch('Gmaj7 D/F# Em7 A7sus4:8 A7:8');C.pad('pd',{lo:55,v:.7});C.notes('st','b5:16 | a5:16 | g5:16 | e5:8 c#5:8',{v:.8});
 C.arp('hp',[0,1,2,3,4,3,2,1],{st:2,lo:50,v:.8});C.bass('bl2','R:16',{v:.8});C.drum('dr','r:16',{fill:'r:8 P:2 R:2 R:2 R:2'});
 B.intro([I]);B.loop([A,A2,C])});

MZ.song('lose',{title:'力尽きて',bpm:72,tr:{ld:{i:'shaku',st:'mel'},pd:{i:'pad',st:'acc'},ch:{i:'choir',st:'acc'},tb:{i:'tbell',st:'acc'},bl:{i:'bassL',st:'acc'}},rev:1.6},B=>{
 const L=B.sec(5,'負け').ch('Dm Gm Bb A7sus4 Dm');L.notes('ld','d5:6 c5:2 d5:4 a4:4 | bb4:8 d5:4 g4:4 | f4:6 e4:2 d4:8 | e4:16 | r:16');
 L.pad('pd',{lo:50,v:.7});L.pad('ch',{lo:52,v:.5});L.bass('bl','R:16');L.notes('tb','r:16 | r:16 | r:16 | r:16 | d3:16');
 B.intro([L]);B.loop([])});

MZ.song('hole',{title:'暗い穴',bpm:60,tr:{tb:{i:'tbell',st:'acc',p:-.2},ch:{i:'choir',st:'acc'},bl:{i:'bassL',st:'acc'},dp:{i:'bell',st:'acc',p:.4,v:1.4},og:{i:'organ',st:'acc',v:1.2}},rev:2},B=>{
 /* 拍のない闇：のびる声と低音の上に、遠い鐘と、水の落ちるような高い音（穴の底の水面） */
 const H=B.sec(8,'穴').ch('D5 D5 Eb Eb D5 D5 Dsus2 Dsus2');H.pad('ch',{lo:48,n:2,v:.8});H.bass('bl','R:16 | R:16 | R:16 | R:16 | R:16 | R:16 | R:16 | R:16');
 H.notes('tb','d3:16 | r:16 | eb3:16 | r:16 | d3:16 | r:16 | e3:16 | r:16');H.notes('og','r:16 | a3:16 | r:16 | bb3:16 | r:16 | a3:16 | r:16 | a3:16',{v:.7});
 H.notes('dp','r:10 a6:6 | r:16 | r:4 d7:12 | r:16 | r:12 f6:4 | r:16 | r:6 e7:10 | r:16');
 B.intro([]);B.loop([H])});
