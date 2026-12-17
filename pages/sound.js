// 音の試聴のページ（T301。2026-12-17 作り直し）：ゲーム本体の画面・見た目・タイトルの重ねを一切読みこまない、音だけの独立したページ。
// 読むのは本編の音の js（02-sfx・02e-appear・11m-music・11s-songs・11a-amb）だけで、曲と効果音は本編とまったく同じ仕組みで鳴る。
// 2022-12-28「いろんな環境で聞き比べ」：スマホのスピーカーとイヤホンの両方で聞く。
const SND_SONGS=[
 {n:'title',l:'タイトル（メインテーマ）',h:'絵本のはじまり。笛が騎士の動機「レ ド レ ラ」を歌い、最後に門の鐘（レ ミ♭）が影を落とす'},
 {n:'field',l:'ザコ戦「迷宮をゆく」',h:'騎士の動機で歩く。深い階ほど遅く暗い。敵の番は旋律を引く',v:[['上の階',{K:0}],['迷宮の階',{K:1}],['赤い階',{K:2}],['黒い階',{K:3}],['紫の階',{K:4}]]},
 {n:'mid',l:'中ボス「立ちはだかる影」',h:'イ短調。ザコ戦と同じ5つの階で分け、どの階もザコ戦よりひと回り速い。深い階ほど遅く重く、紫の階では門の鐘が鳴る',v:[['上の階',{K:0}],['迷宮の階',{K:1}],['赤い階',{K:2}],['黒い階',{K:3}],['紫の階',{K:4}]]},
 {n:'gate',l:'門番',h:'都節（和の音階）の尺八・琴・和太鼓・拍子木。黒い門番は歪んだ笛と声で、門の鐘が鳴る',v:[['門番',{k:0}],['黒い門番',{k:1}]],pv:'T342：120→132（黒い門番 110→120）。みならいの周の最後のボスなのに、手前の中ボス（138）より遅かった。黒い門番は旋律を +2dB（スマホで埋もれていた）'},
 {n:'dragon',l:'くらやみの竜',h:'8分の6拍子で波のように押し寄せる（付点4分で80、三つ首は88）。低い金管と声。三つ首は旋律が3本に分かれる',v:[['竜',{h:0}],['三つ首',{h:1}]],pv:'T342：付点4分で 60→80（三つ首 65→88）。前は、ならくの迷宮（76）よりも遅く、周の山なのにその周でいちばん遅い曲だった。8分音符の流れを、その周の中ボスと同じくらいにした'},
 {n:'lord',l:'門のぬし',h:'門の動機「レ ミ♭ レ」がそのまま主題。オルガンと声。途中で騎士の動機が一度だけ聞こえる。暗い門のぬしへは小節を合わせて切りかわる',v:[['門のぬし',{B:0}],['暗い門のぬし',{B:1}]],live:1},
 {n:'red',l:'赤い騎士',h:'門のぬしと同じ旋律で、ミ♭がミになり明るい行進に。本気へは小節を合わせて速くなる',v:[['赤い騎士',{p2:0}],['本気',{p2:1}]],live:1},
 {n:'fallen',l:'赤い門のぬし',h:'ミ♭（門のぬし）とミ（赤い騎士）が同じ旋律に交互に出る。第二形態へは小節を合わせて切りかわる',v:[['第一形態',{p2:0}],['第二形態',{p2:1}]],live:1},
 {n:'win',l:'勝ち（中ボス・ボス）',h:'騎士の動機を1回、最後だけ長調に明ける。ザコに勝ったときは曲を止めず、上の「ザコに勝つ」の短い音だけ鳴る',v:[['中ボス・ボス',{b:1}]]},
 {n:'clear',l:'クリア「門は閉じた」',h:'メインテーマを長調に。結果を読むあいだループする'},{n:'lose',l:'負け',h:'尺八が動機をほどくように下がり、解決しないまま鐘で終わる'},{n:'hole',l:'暗い穴',h:'拍のない闇。鐘がレ・ミ♭・ミを遠く鳴らす（ループ）'}];
/* 効果音：本編で鳴る名前のまま。大きさの順は tools/sfxlevel.mjs で測る（T313） */
/* パリィが続く音（T349）：本編では連続の数ごとに半音ずつ上がる。ここで1〜8回を続けて鳴らす */
SFX.parryRun=()=>{for(let i=0;i<8;i++)setTimeout(()=>{try{SFX.parry(i)}catch(_){}},i*480)};
/* 金色のスライム（T355）：本編と同じ間（ぷるっから届くまで18コマ、逃げの跳ねは12コマおき）で続けて鳴らす */
SFX.gsDownRun=()=>{SFX.gsDrop();setTimeout(()=>{try{SFX.gsGet()}catch(_){}},300)};
SFX.gsFleeRun=()=>{for(let i=0;i<4;i++)setTimeout(()=>{try{SFX.pyoko(.75-i*.17,700-i*35)}catch(_){}},167+i*200)};
const SND_SFX=[
 ['合図（予兆）',[['cue','予兆の音'],['cueRed','赤い光の予兆'],['cueFake','フェイントの予兆'],['cueCount','数える合図（遅れて来る技）'],['rallyCue','打ち合いの予兆'],['ready','構え'],['gyu','赤い騎士の握り直し'],['chiri','本気の鍔の音'],['dokun',['核の拍のドクン',0]]]],
 ['主人公の手応え',[['parry','パリィ'],['parryRun',['パリィが続く（1〜8回、半音ずつ上がる）',0]],['just','ジャスト回避'],['guard','ガード'],['hit','被弾'],['slash','斬る'],['crit','会心'],['early','早すぎ'],['miss','空振り'],['brk','ブレイク'],['ko','とどめ'],['shatter','くだける'],['rallyStart','打ち合いの始まり'],['kengeki','剣戟'],['praise','ほめる']]],
 ['まほう・かいふく',[['magic','まほう'],['cast','唱える'],['fire','ほのお'],['light','ひかり'],['thunder','かみなり'],['blaze','大きなほのお'],['holy','聖なる光'],['heal','かいふく'],['full','全快'],['glint','きらめき']]],
 ['敵の音',[['roar','咆哮'],['rage','怒り'],['thud','どすん'],['stab','突き'],['breath','息'],['paw','前足'],['snort','鼻息'],['gallop','駆ける'],['gong','ゴン'],['step','足音'],['iron','鉄の足音'],['creak','鉄ぐつのきしみ'],['metal','金属'],['iai','居合'],['kiri','切り'],['whistle','風切り'],['charge','溜め'],['whoosh','振り'],['rock','岩'],['goo','ぐちゃ'],['gigi','ぜんまい'],['kotsu','こつん'],['rattle','かたかた'],['toss','投げる'],['fall','落ちる'],['ping','ピン'],['eye','目'],['tick','時計'],['holdTick','溜めの刻み'],['grind','きしむ'],['clang','カーン'],['wet','ぬめる'],['crack','ひび'],['maw','口'],['poison','毒'],['block','受ける'],['boom','爆発'],['slice','切り裂く'],['chase','追う']]],
 ['金色のスライム「澄んだ金の子」',[['pyoko','ぴょこ（跳ねる）'],['gsDrop','ぷるっ（薬のしずくが出る）'],['gsGet','しずくが手もとに届く'],['gsDownRun','倒したとき（ぷるっ→届く）'],['gsFleeRun','逃げる（四度跳ねて去る）']]],
 ['くらやみ・門',[['whisper','ささやき'],['gateHum','門のうなり'],['dmSuck','くらやみを吸う'],['dmCrack','ひび'],['dmOpen','門が開く'],['dmPillar','柱'],['dmKin','光が戻る'],['heart','鼓動']]],
 ['画面',[['ui','えらぶ'],['accept','決める'],['back','もどる'],['win','勝ちの短い音（曲と同じニ長調）'],['lose','負けの短い音']]]];
/* 敵が出てくる音（T312）：出現のコマを60コマ/秒で進め、本編と同じ appearSfx を鳴らす（画面の動きはない） */
const SND_APPEAR=[['slime','スライムの群れ'],['gslime','金色のスライム'],['bat','夜のコウモリ'],['shroom','毒キノコ'],['beast','牙の盗賊'],['boar','突進イノシシ'],['boarM','暴れ大イノシシ'],
 ['imp','石なげ小鬼'],['impM','小鬼のおかしら'],['ghost','足音のゆうれい'],['ghostM','鉄ぐつの大ゆうれい'],['doll','からくり人形'],['dollM','大からくり人形'],['shade','影の剣士'],['shadeM','うそつきの影'],
 ['samurai','居合の剣士'],['samuraiM','居合のおかしら'],['armor','鉄の守り手'],['bomb','ばくだん岩'],['golem','岩の巨人'],['samuraiB','門番'],['gateK','黒い門番'],['dragon','くらやみの竜'],['hydra','三つ首の竜']];
/* 出現の長さ（コマ）。本編では RIG.enter(e) で決まる。試聴ページは本体の絵を読まないので、ここに写しておく（tests/sound.mjs が本体と同じかを見る） */
const SND_APPEAR_LEN={slime:130,gslime:110,bat:120,shroom:110,beast:110,boar:150,boarM:170,imp:110,impM:110,ghost:150,ghostM:150,doll:152,dollM:172,
 shade:110,shadeM:110,samurai:130,samuraiM:130,armor:130,bomb:110,golem:174,dragon:190,hydra:280,samuraiB:120,gateK:210};
const SND_AMB=[['k0','上の階'],['k1','迷宮の階'],['k2','赤い階'],['k3','黒い階'],['k4','紫の階'],['gate','門の前'],['dragon','竜の巣'],['lord','門のぬし'],['red','誓いの間'],['fallen','穴の底'],['hole','暗い穴']];
let sndApT=0;
function sndAppear(k){const e={key:k,swarm:3},n=SND_APPEAR_LEN[k]||150;clearInterval(sndApT);let t=0;
 sndApT=setInterval(()=>{t++;try{k==='samuraiB'?appearBin(e,t):appearSfx(e,t,n)}catch(_){}if(t>=n)clearInterval(sndApT)},1000/60)}
(function(){
 MUS.sim={tense:0,ral:0,low:0,n:1};
 const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
 const B=(attrs,label)=>`<button ${attrs}>${esc(label)}</button>`;
 const songCard=s=>`<section class="card"><h3>${esc(s.l)}</h3><p>${esc(s.h)}</p><div class="btns">${
  (s.v||[['▶ 聞く',{}]]).map(v=>B(`data-song="${s.n}" data-o="${esc(JSON.stringify(v[1]))}"`,s.v?'▶ '+v[0]:v[0])+(s.pv&&MZ.SONG['前:'+s.n]?B(`class="prev" data-song="前:${s.n}" data-o="${esc(JSON.stringify(v[1]))}"`,'前の版'+(s.v?'：'+v[0]:'')):'')).join('')}</div>${s.pv?`<p class="note">${esc(s.pv)}</p>`:''}</section>`;
 const root=document.getElementById('sndbar');
 root.innerHTML=`<div class="top">${B('data-stop="1" class="stop"','■ 止める')}${B('data-sim="tense"','敵の番')}${B('data-sim="ral"','打ち合い')}${B('data-sim="low"','HPが少ない')}${B('data-cue="1"','予兆の音')}${B('data-zwin="1"','ザコに勝つ')}</div>
<p id="sndnow">聞きたい曲のボタンを押すと鳴る。点線の「前の版」は、直す前の曲（聞き比べ用）。曲を鳴らしたまま「敵の番」を押すと、曲がなだらかに下がり、足音3つ→予兆の音→0.47秒後にパリィの音がくり返し鳴る（曲より前に聞こえるか、当たりの前に曲が戻らないかを確かめる）。「ザコに勝つ」は、曲を止めずに勝ちの短い音を重ねる（ゲームでもザコ戦どうしは曲がつながる）。「打ち合い」を押すと、曲が消えて打ち合いの音だけになる（環境音を鳴らしていれば、風の音だけは残る）。もう一度押すと、曲は続きから戻る。</p>
<h2>曲</h2>${SND_SONGS.map(songCard).join('')}
<h2>環境音（いちばん小さく鳴る。曲と重ねて聞ける）</h2><section class="card"><div class="btns">${SND_AMB.map(([k,l])=>B(`data-amb="${k}"`,l)).join('')}</div></section>
<h2>敵が出てくる音</h2><section class="card"><div class="btns">${SND_APPEAR.map(([k,l])=>B(`data-app="${k}"`,l)).join('')}</div></section>
<h2>効果音</h2><p class="note">大きさは「とどめ＞手応え＞技＞ガード＞空振り＞小さな動き」の順にそろえてある。合図（予兆）の音は変えていない。</p>
${SND_SFX.map(([g,a])=>`<section class="card"><h3>${esc(g)}</h3><div class="btns">${a.map(([k,l])=>Array.isArray(l)?B(`data-sfx="${k}" data-arg="${l[1]}"`,l[0]):B(`data-sfx="${k}"`,l)).join('')}</div></section>`).join('')}`;
 const now=document.getElementById('sndnow');let cur=null;
 const mark=()=>{root.querySelectorAll('[data-song]').forEach(b=>b.classList.toggle('on',!!cur&&b.dataset.song===cur.n&&b.dataset.o===JSON.stringify(cur.o||{})));
  root.querySelectorAll('[data-amb]').forEach(b=>b.classList.toggle('on',AMB.force===b.dataset.amb));
  root.querySelectorAll('[data-sim]').forEach(b=>b.classList.toggle('on',!!MUS.sim[b.dataset.sim]))};
 /* 鳴らす：iPhone は押した瞬間でないと音を始められないので、押したその場で ac() と bgmTick() を呼ぶ */
 root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;try{ac()}catch(_){}
  const d=b.dataset;
  if(d.stop){cur=null;MUS.force=null;AMB.force=null;MUS.sim.tense=0;MUS.sim.ral=0;MUS.sim.n=1;sndTel(0);sndRal(0);now.textContent='止めた'}
  if(d.song){const pv=d.song.startsWith('前:'),s=SND_SONGS.find(x=>x.n===d.song.replace(/^前:/,'')),o=JSON.parse(d.o);cur={n:d.song,o};MUS.force=cur;
   const v=s.v&&s.v.find(v=>JSON.stringify(v[1])===d.o);now.textContent='♪ '+s.l+(v?'：'+v[0]:'')+(pv?'（前の版）':'')+(s.live?'（同じ曲の中の切りかえは、次の小節の頭で止めずに変わる）':'')}
  if(d.amb){AMB.force=AMB.force===d.amb?null:d.amb;now.textContent=AMB.force?'環境音：'+b.textContent:'環境音を止めた'}
  if(d.sim){MUS.sim[d.sim]=MUS.sim[d.sim]?0:1;if(d.sim==='ral')MUS.sim.n=MUS.sim.ral?3:1;if(d.sim==='tense')sndTel(MUS.sim.tense);if(d.sim==='ral')sndRal(MUS.sim.ral)}
  if(d.zwin){MUS.sim.winT=AC?AC.currentTime+1.4:0;try{SFX.win()}catch(_){}now.textContent='ザコに勝った（曲は止めずに少し下げ、勝ちの短い音を聞かせる）'}
  if(d.cue){try{SFX.cue()}catch(_){}now.textContent='予兆の音（鳴った直後は曲が一瞬下がる）'}
  if(d.app){sndAppear(d.app);now.textContent='出てくる音：'+b.textContent}
  if(d.sfx){const f=SFX[d.sfx];try{d.arg!=null?f(+d.arg):f()}catch(_){now.textContent='鳴らせなかった：'+d.sfx}}
  mark();sndTick()});
 /* 敵の番のまね：本編と同じ合図の音を、足音3つ（0.45秒おき）→予兆の音 の順にくり返す。曲は予兆の前から下がり、合図の直後にさらに下がる */
 let telT=null;function sndTel(on){clearInterval(telT);telT=null;if(!on)return;const one=()=>{[0,450,900].forEach((ms,i)=>setTimeout(()=>{if(MUS.sim.tense)try{SFX.step(i,3)}catch(_){}},ms));setTimeout(()=>{if(MUS.sim.tense)try{SFX.cue();if(AC)MUS.sim.holdT=AC.currentTime+.467+.1}catch(_){}},1500);setTimeout(()=>{if(MUS.sim.tense)try{SFX.parry()}catch(_){}},1500+467)};one();telT=setInterval(one,2600)}
/* 打ち合いのまね：金の予兆→28F（0.47秒）後に弾く、を6合くり返して少し休む（本編の門のぬしの打ち合いの間合い） */
 let ralT=null;function sndRal(on){clearInterval(ralT);ralT=null;if(!on)return;const one=()=>{for(let i=0;i<=6;i++)setTimeout(()=>{if(!MUS.sim.ral)return;try{if(i)SFX.parry();if(i<6)SFX.rallyCue()}catch(_){}},i*467)};one();ralT=setInterval(one,467*6+1200)}
 /* 曲を書き進める。画面の描きこみがないので、間隔で回す（本編は毎フレーム） */
 function sndTick(){try{bgmTick()}catch(err){now.textContent='エラー：'+err.message}}
 setInterval(sndTick,50);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&AC&&AC.state!=='running')AC.resume().catch(()=>{})});
})();
