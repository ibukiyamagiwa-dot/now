/* ===== 技の練習：門番たちの技をひとつ選んで、それだけを繰り返し出させる（開発用の技指定をそのまま遊びに出したもの）
   [技, 名前, 説明, 第二形態の技なら1, 本当の技の印（キーとちがうとき）]　第二形態（赤い騎士は本気）の技は、第二形態に出会うまで？？？ */
const PMOVES={
 /* 三つ首の竜（T116）：首が三本のときに出る技。名前は資料集（design/v2/moves.js の h_*） */
 hydra:[['three','鳴いた数（三本）','首が鳴った数・順・リズムで噛む　タタ……タン'],['two','鳴いた数（二本）','首が鳴った数・順・リズムで噛む　タタ'],['one','三本同時','三本そろって白い光　一撃'],['grab','握りしめ','赤い光　三方から包んで握る'],['crawl','指歩き','トン・トン・トンの次の拍で突き刺す'],['fake','鳴いたのに来ない首','紫の輪の首は来ない　白い首だけ弾く']],
 lord:[['two','二連撃','剣の二連撃'],['swap','逆の二連撃','二連撃の順番が逆'],['thrust','赤い突き','鍵を深く引いて止まったら　赤い一撃'],['unlock','解錠','まわして見せた回数だけ　突いたあとにひねる　最後だけ赤'],['feint','突きのフェイント','紫の輪は空振り　本物は次の突き'],['rally','打ち合い','金のひと振りを弾くと始まる'],['dmagic','くらやみのまほう','鍵を床に突き立てて光を吸う　足元の門が赤く光ったら　重い一撃'],
  ['whis','ささやき','第二形態　光が消える　鍵の高さと声で読む',1],['back','背中の触手','第二形態　目が光った順に3本',1],['arm','腕の触手','第二形態　白い光',1],['sa','剣と触手の三連','第二形態　二連撃のあと腕の触手',1],['reach','伸びる刃','第二形態　赤なら本物　紫の輪なら空振り',1],['maw','胸の口','第二形態　赤い光　当たると門のぬしが回復する',1],['pool','足元の溜まりから','第二形態　足もとまで広がって　泡の白い光',1],['gate','門の向こうの指','第二形態　タン・タタ　指の目が光った順',1]],
 /* 赤い門のぬし（fallenTurn）・第二形態（fallen2Turn）：名前は資料集（design/v2/moves.js の f_・f2_）。両方の形態にある技は、5つ目に本当の技の印を書いて、キーを分ける */
 fallen:[['cutten','剣と触手','剣の一撃のあと　腕の触手の先が光る'],['sa','剣と触手の三連','打ち下ろし・すくい上げ・腕の触手　一撃ごとに光る'],['twin','二つの高さ','上の影、下の本体の順に2回'],['shift','ずれた斬撃','影が半歩先に斬る　見るのは光'],
  ['dmagic','くらやみのまほう','剣を水に突き立てて光を吸う　足元の門が赤く光ったら　重い一撃'],
  ['back','背中の触手','タン・タン……タン　三本目だけ遅れる'],['cage','マントの触手の檻','タ・タ・タ　水面から三本が閉じてくる'],['arm','腕の触手','ときどき赤い光'],['reach','伸びる刃','赤い光'],['maw','胸の口','赤い光　当たると回復される'],
  ['iai','くらやみの居合','目が光ったら来る'],['silent','無音の居合','光らない　チャキの音から'],['dark','ささやき','光が消える　音と構えで読む'],['dfeint','二重フェイント','紫の輪が2つ　本物は赤い光　輪で押すと見抜かれる'],['zan','残心に手を出す','待てば構えを解く　手を出すと赤い光'],['rally','打ち合い','金のひと振りを弾くと始まる'],
  ['four','四連撃','すくい上げ・打ち下ろし・触手・赤い打ち下ろし',1],['tsubame','つばめ返し','上からの弧、下からの弧',1],['juji','十文字と触手','赤いタタンのあと　触手のタン',1],['ring','門の輪の触手','タン……タ・タン　輪の目の順',1],['fingers','アーチの奥の指','タタタ……タン　指が3本、最後に剣',1],
  ['core','胸の核','赤い光',1],['close','アーチが閉じる','赤い光',1],['mirror','水面の先読み','光は水の中の剣先',1],['reflect','映り姿の居合','映り姿の目が光ったら来る',1],['dfeint2','水面の二重フェイント','紫の輪は映り姿の目　本物は赤い光',1,'dfeint'],
  ['silentiai','水の中の無音の居合','光らない　チャキの音から',1],['pulse','光らない核の拍','光らない　ドクン3回のあと4拍目',1],['zan2','残心に手を出す','待てば構えを解く　手を出すと赤い光',1,'zan'],['rally2','五合の打ち合い','金のひと振りを弾くと始まる',1,'rally']],
 gateK:[['vlash','かぶとの触手','目が開いた順に3本'],['cape','マントの触手','低く薙ぐ　ときどき赤い光'],['yank','手元の触手','紫の輪は空振り　本物は次の斬り'],['two','二連撃','剣の二連撃'],['beat','鎖の拍','床を3回打って　次の拍で来る　打ち跡を数える']],
 /* 赤い騎士（redTurn）・本気：名前は資料集（design/v2/moves.js の r_・r2_）。返しの構えは技のあとに出るので一覧にない */
 red:[['two','勢いあまりの二連撃','V字　柄頭が二度光る　タン・タン（速い）'],['swap','逆の二連撃','柄頭が二度光る　タン……タン'],['tri','三段突き','柄頭が三度光る　最後は赤い光'],['combo4','四連撃','柄頭が四度光る　最後の突きは赤い光'],
  ['thrust','突き','赤い光'],['delay','遅らせ突き','長く溜める　動きでなく光で押す'],['feint','踏みこみのフェイント','紫の輪だけ　押すと見抜かれる'],['zan','残心に手を出す','待てば構えを解く　手を出すと赤い光'],['rally','打ち合い','金のひと振りを弾くと始まる'],
  ['tsubame','つばめ返し','切っ先が二度光る　タン・タン',1],['juji','十文字','切っ先が赤く二度光る　タタン　重い',1],['iai2','弐の居合','目が二度光る　タン……タン',1],['moon','満月','頭上から大きな弧',1],['thrust2','伸び突き','片手で伸びる　赤い光',1,'thrust'],
  ['hold','溜め','切っ先が動かない　光で押す',1],['holdfeint','溜めの中のふり','紫の輪のあと　待てば白い光',1],['iai','居合','チンと納めて　目が光ったら来る',1],['silent','無音の居合','光らない　チャキの音から',1],
  ['dfeint','二重フェイント','紫の輪が2つ　本物は赤い光',1],['zan2','残心に手を出す','待てば構えを解く　手を出すと赤い光',1,'zan'],['rally2','五合の打ち合い','金のひと振りを弾くと始まる',1,'rally'],['dmagic2','くらやみのまほう（穴からも）','第二形態　床の柱と頭上の穴の柱　二撃',1,'dmagic']]};
let PMK=null,PMV=null;
/* 光なしのけいこ（T377）：れんしゅうで合図の光を消す。2枚目の★2N4 で開く。保存しない（敵の強さ PV と同じ） */
let NOLIT=false;
const pmvP2=k=>k==='red'?'本気':'第二形態';
function pmvOk(k,m){return!m[3]||(k==='fallen'?isSeen('fallen2')||!!REC.beatFallen:k==='red'?isSeen('red2')||isSeen('fallen'):isSeen('lordB')||isSeen('red')||isSeen('fallen'))}
function pmvOf(){const k=G&&(G.pmvKey||G.pmv);return k&&(PMOVES[G.pkey]||[]).find(m=>m[0]===k)||null}
const pmvDot=m=>m[0]==='rally'?'#e8c46a':/フェイント|紫の輪/.test(m[1]+m[2])?'#b07ae8':/赤い光/.test(m[2])?'#ff5a5a':null;
const pmvIt=k=>m=>pmvOk(k,m)?{l:m[1],s:m[2].replace(/^第二形態　/,''),dot:pmvDot(m),h:m[2],a:()=>{PMV=m[0];closeMenu();startPractice(k)}}:{l:'？？？',s:pmvP2(k)+'に出会うと練習できる',h:pmvP2(k)+'に出会うと練習できる',lock:true,a:()=>tone(200,.05,'square',.04)};
function pmvItems(){const k=PMK,L=PMOVES[k]||[];return[
 {l:'ふつうに戦う',h:EN[k].hint,a:()=>{PMV=null;closeMenu();startPractice(k)}},
 ...(L.some(m=>m[3])?[{sep:k==='red'?'赤い騎士の技':'第一形態の技'},...L.filter(m=>!m[3]).map(pmvIt(k)),{sep:pmvP2(k)+'の技'},...L.filter(m=>m[3]).map(pmvIt(k))]:[{sep:'技'},...L.map(pmvIt(k))]),
 {l:'もどる',h:'ひとつ前の画面へ',a:()=>menuBack()}]}
function startPractice(k){RM2=freshMods();G=baseG();G.mode='prac';G.pkey=k;const pm=PMV&&(PMOVES[k]||[]).find(m=>m[0]===PMV);G.pmv=pm?pm[4]||pm[0]:null;G.pmvKey=pm?pm[0]:null;G.order=[k];G.hero.pot=3;startBattle(0,false);G.card=null;G.cards=[];G.noLit=NOLIT&&mdGot('2N4');
 if(pm&&pm[3]&&k==='lord'){const e=G.en;e.form='B';e.lit=true;e.p2=true;e.roared=true;e.rage=true;e.bFirst=1;e.name='暗い門のぬし'}
 /* 赤い門のぬしの第二形態の技は第二形態で、赤い騎士の本気の技は本気で始める（lordPhase2 と同じ印） */
 if(pm&&pm[3]&&(k==='fallen'||k==='red')){const e=G.en;e.lit=true;e.p2=true;e.roared=true;e.rage=true}
 msg(pm?`れんしゅう：${G.en.name}「${pm[1]}」だけを出してくる　${pm[2]}`:`れんしゅう：${G.en.name}　何度でも戦える（やられない）`)}
function practiceItems(){return[{l:'タイミングガイド',h:'攻撃が当たるまでのゲージを出す',v:()=>G&&G.mode==='run'&&kNow().noGuide?'出せない':CFG.guide?'あり':G&&G.mode==='run'&&kNow().guide?'失敗が続いたら':'なし',adj:()=>{CFG.guide=!CFG.guide;if(CFG.guide&&G)G.gdUsed=1/* 2W6（T374） */}},
 ...(mdGot('2N4')?[{l:'見切りの光',h:'なし：合図の光を消して、構えと音だけで読む　タイミングガイドも出ない（足音のゆうれいのマスのごほうび）',v:()=>NOLIT?'なし':'あり',adj:()=>{NOLIT=!NOLIT}}]:[])/* 光なしのけいこ（T377） */,
 {l:'敵の強さ',h:'赤い：攻撃1.3倍・HP1.2倍　黒い：攻撃1.6倍・HP1.35倍　紫の：攻撃1.9倍・HP1.5倍'+(!pvOpen(3)?'　（紫のは覚悟3をクリアで選べる）':''),v:()=>['ふつう','赤い','黒い','紫の'][PV],adj:d=>{const st=d<0?3:1;let n=PV;for(let j=0;j<4;j++){n=(n+st)%4;if(pvOpen(n))break}PV=n}},
 ...PGROUPS.flatMap(([g,ks])=>{const ok=ks.filter(k=>PRAC.includes(k)&&isSeen(k)),ng=ks.filter(k=>PRAC.includes(k)&&!isSeen(k)).length;if(!ok.length&&!ng)return[];
  return[{sep:g},...ok.map(k=>({l:(PV&&!EN[k].gold&&!EN[k].noTint?PVN[PV]:'')+EN[k].name,h:EN[k].hint+ohTxt(k)/* おはなし（T377） */,a:()=>{if(PMOVES[k]){PMK=k;openPage('pmv')}else{PMV=null;closeMenu();startPractice(k)}}})),...(ng?[{l:`まだ出会っていない ${ng}体`,h:'本番で出会うと、ここで練習できる',lock:true,wide:true,a:()=>tone(200,.05,'square',.04)}]:[])]}),
 ...(REC.beatFallen?[{l:'打ち合い道場',h:'門のぬし・赤い騎士・赤い門のぬしの打ち合いだけを練習する',a:()=>openPage('rp1')}]:[]),
 {l:'もどる',h:'ひとつ前の画面へ',a:()=>menuBack()}]}
function kakuItems(){return[...KAKU.map((k,i)=>kOpen(i)?{l:`覚悟${i}　${k.n}`,h:k.d+((REC.k||{})[i]?`　（ベスト ${REC.k[i].rank}・${fmtT(REC.k[i].time)}）`:''),a:()=>{closeMenu();newRun(i)}}:{l:'？？？',h:i===5?'クリアチェッカーの49マスをすべてうめると選べる':`覚悟${i-1}でクリアすると選べる`,lock:true,a:()=>tone(200,.05,'square',.04)}),{l:'もどる',h:'ひとつ前の画面へ',a:()=>menuBack()}]}
function retryLim(){return G.K===2?3:G.K===5&&P.ipRetry>=0?P.ipRetry:Infinity}/* しにものぐるい・ならくもその戦から（周のランクが一つ下がる。T269） */
function loseItems(){const lim=retryLim(),left=lim-(G.retries||0),it=[];
 if(left>0)it.push({l:'もう一度',h:(lim===Infinity?'この戦闘の最初から':`この戦闘の最初から　残り${left}回`)+(G.mode==='run'&&G.K>=3&&!G.retries&&(G.K!==5||P.ipRetryDrop>0)?`　この周のランクは${'SABC'[Math.min(3,G.K===5?P.ipRetryDrop:1)]}までになる`:'')+'　HPは最低'+P.retryHp+'まで戻る',a:()=>{G.retries=(G.retries||0)+1;startBattle(G.bi,true)}});
 else{if(G.mode==='run'&&G.cp&&G.bi>=G.cp.bi)it.push({l:'赤い騎士の前から',h:'刻んだ区切りから、赤い騎士との戦いをやり直す　持ち物は区切りのときのまま、HPは最低'+P.retryHp+'まで戻る',a:()=>{G.snap=Object.assign({},G.cp.snap);startBattle(G.cp.bi,true)}});/* T219 */it.push({l:'この覚悟で最初から',h:`覚悟${G.K}「${kNow().n}」の1階からやり直す`,a:()=>newRun(G.K)})}if(G.K>0)it.push({l:'覚悟を下げてもう一度',h:`覚悟${G.K-1}「${KAKU[G.K-1].n}」で続ける　記録は下げた覚悟で残る`,a:()=>{G.K--;G.Kmin=Math.min(G.Kmin,G.K);startBattle(G.bi,true);msg(`覚悟を${G.K}「${kNow().n}」に下げた`)}});it.push({l:'タイトルへ',h:'この周をやめる',a:()=>toTitle()});return it}
function clearItems(){if(G.clr&&G.clr.red)return[{l:'つづける',h:'……奥で、何かが口を開けている',a:openHole}];const r=G.clr&&G.clr.rift;if(r&&r.t<0)return[];/* T318：揺らぐまでは選ぶものを出さない */const rf=!r?[]:r.next==='hydra'?[{l:'亡骸をたしかめる',h:'倒したはずの竜の中で、何かが動いた',a:enterRift}]/* T322 */:[{l:'揺らぎに向き合う',h:'門の向こうへ進む　ここまでの歩みは、門の前の石に刻まれた',a:enterRift}];const n=G.K+1,nx=n<KAKU.length&&kOpen(n)?[{l:`次の覚悟へ　${KAKU[n].n}`,h:KAKU[n].d,a:()=>newRun(n)}]:[];return[...rf,...nx,{l:'もう一度挑む',h:'同じ覚悟で次の周へ',a:()=>newRun(G.K)},{l:'タイトルへ',h:'最初の画面にもどる',a:()=>toTitle()}]}
let TIPS={};try{TIPS=JSON.parse(localStorage.getItem('parryRPG.tips')||'{}')}catch(e){}
function tip(s,dur,force){G.tipBox={s,t:dur||150,at:G.anim}}
/* T344：前の番に出たヒントは、敵の番の頭と撃破のときに消す（合図や撃破の上にかぶせない。桜井 2023-03-17「自然なチュートリアル」）。ただし読める長さ（1字あたり tipReadPerF、最低 tipReadMinF）は見せてから。いま出たばかりのヒント（敵の番を組むときに出た目の拍・ささやきなど）は消さない */
function tipCut(){const b=G.tipBox;if(!b||b.at===G.anim)return;const read=Math.max(P.tipReadMinF,b.s.length*P.tipReadPerF);b.t=Math.min(b.t,Math.max(P.tipFadeF,read-(G.anim-b.at)))}
function tipOnce(k,s){if(G.mode!=='run'||TIPS[k])return;TIPS[k]=1;try{localStorage.setItem('parryRPG.tips',JSON.stringify(TIPS))}catch(e){}tip(s,170)}

