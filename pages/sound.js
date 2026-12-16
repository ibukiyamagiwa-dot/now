// 試聴のページ（T301）：曲と効果音を1つずつ聞く。本編と同じ js/ を読んだあとに動き、曲は本編と同じ仕組み（js/11m-music.js）で鳴らす。
// 2022-12-28「いろんな環境で聞き比べ」：スマホのスピーカーとイヤホンの両方で聞く。
const SOUNDPAGE=true;
{const P0=press;press=function(){if(SOUNDPAGE)return;return P0.apply(this,arguments)}} // 試聴中は押してもゲームは進まない
const SND_SONGS=[
 {n:'title',l:'タイトル（メインテーマ）',h:'絵本のはじまり。笛が騎士の動機「レ ド レ ラ」を歌い、最後に門の鐘（レ ミ♭）が影を落とす'},
 {n:'field',l:'ザコ戦「迷宮をゆく」',h:'騎士の動機で歩く。深い階ほど遅く暗い。敵の番は旋律を引く',v:[['上の階',{K:0}],['迷宮の階',{K:1}],['赤い階',{K:2}],['黒い階',{K:3}],['紫の階',{K:4}]]},
 {n:'mid',l:'中ボス',h:'イ短調138。弦の刻みと四角い波の笛で、ザコより一段速く押してくる'},
 {n:'gate',l:'門番',h:'都節（和の音階）の尺八・琴・和太鼓・拍子木。黒い門番は歪んだ笛と声で、門の鐘が鳴る',v:[['門番',{k:0}],['黒い門番',{k:1}]]},
 {n:'dragon',l:'くらやみの竜',h:'8分の6拍子で波のように押し寄せる。低い金管と声。三つ首は旋律が3本に分かれる',v:[['竜',{h:0}],['三つ首',{h:1}]]},
 {n:'lord',l:'門のぬし',h:'門の動機「レ ミ♭ レ」がそのまま主題。オルガンと声。途中で騎士の動機が一度だけ聞こえる。暗い門のぬしへは小節を合わせて切りかわる',v:[['門のぬし',{B:0}],['暗い門のぬし',{B:1}]],live:1},
 {n:'red',l:'赤い騎士',h:'門のぬしと同じ旋律で、ミ♭がミになり明るい行進に。本気へは小節を合わせて速くなる',v:[['赤い騎士',{p2:0}],['本気',{p2:1}]],live:1},
 {n:'fallen',l:'赤い門のぬし',h:'ミ♭（門のぬし）とミ（赤い騎士）が同じ旋律に交互に出る。第二形態へは小節を合わせて切りかわる',v:[['第一形態',{p2:0}],['第二形態',{p2:1}]],live:1},
 {n:'win',l:'勝ち',h:'騎士の動機を1回、最後だけ長調に明ける',v:[['ザコ',{b:0}],['ボス',{b:1}]]},
 {n:'clear',l:'クリア「門は閉じた」',h:'メインテーマを長調に。結果を読むあいだループする'},{n:'lose',l:'負け',h:'尺八が動機をほどくように下がり、解決しないまま鐘で終わる'},{n:'hole',l:'暗い穴',h:'拍のない闇。鐘がレ・ミ♭・ミを遠く鳴らす（ループ）'}];
/* 効果音：本編で鳴る名前のまま。大きさの順は tools/sfxlevel.mjs で測る（T313） */
const SND_SFX=[
 ['合図（予兆）',[['cue','予兆の音'],['cueRed','赤い光の予兆'],['cueFake','フェイントの予兆'],['rallyCue','打ち合いの予兆'],['ready','構え'],['gyu','赤い騎士の握り直し'],['chiri','本気の鍔の音'],['dokun',['核の拍のドクン',0]]]],
 ['主人公の手応え',[['parry','パリィ'],['just','ジャスト回避'],['guard','ガード'],['hit','被弾'],['slash','斬る'],['crit','会心'],['early','早すぎ'],['miss','空振り'],['brk','ブレイク'],['ko','とどめ'],['shatter','くだける'],['rallyStart','打ち合いの始まり'],['kengeki','剣戟'],['praise','ほめる']]],
 ['まほう・かいふく',[['magic','まほう'],['cast','唱える'],['fire','ほのお'],['light','ひかり'],['thunder','かみなり'],['blaze','大きなほのお'],['holy','聖なる光'],['heal','かいふく'],['full','全快'],['glint','きらめき']]],
 ['敵の音',[['roar','咆哮'],['rage','怒り'],['thud','どすん'],['stab','突き'],['breath','息'],['paw','前足'],['snort','鼻息'],['gallop','駆ける'],['gong','ゴン'],['step','足音'],['iron','鉄の足音'],['creak','鉄ぐつのきしみ'],['metal','金属'],['iai','居合'],['kiri','切り'],['whistle','風切り'],['charge','溜め'],['whoosh','振り'],['rock','岩'],['goo','ぐちゃ'],['gigi','ぜんまい'],['kotsu','こつん'],['rattle','かたかた'],['toss','投げる'],['fall','落ちる'],['ping','ピン'],['eye','目'],['tick','時計'],['holdTick','溜めの刻み'],['grind','きしむ'],['clang','カーン'],['wet','ぬめる'],['crack','ひび'],['maw','口'],['poison','毒'],['block','受ける'],['boom','爆発'],['slice','切り裂く'],['chase','追う']]],
 ['くらやみ・門',[['whisper','ささやき'],['gateHum','門のうなり'],['dmSuck','くらやみを吸う'],['dmCrack','ひび'],['dmOpen','門が開く'],['dmPillar','柱'],['dmKin','光が戻る'],['heart','鼓動']]],
 ['画面',[['ui','えらぶ'],['accept','決める'],['back','もどる'],['win','勝ちの短い音（曲と同じニ長調）'],['lose','負けの短い音']]]];
/* 敵が出てくる音（T312）：出現のコマを60コマ/秒で進め、本編と同じ appearSfx を鳴らす（画面の動きはない） */
const SND_APPEAR=[['slime','スライムの群れ'],['gslime','金色のスライム'],['bat','夜のコウモリ'],['shroom','毒キノコ'],['beast','牙の盗賊'],['boar','突進イノシシ'],['boarM','暴れ大イノシシ'],
 ['imp','石なげ小鬼'],['impM','小鬼のおかしら'],['ghost','足音のゆうれい'],['ghostM','鉄ぐつの大ゆうれい'],['doll','からくり人形'],['dollM','大からくり人形'],['shade','影の剣士'],['shadeM','うそつきの影'],
 ['samurai','居合の剣士'],['samuraiM','居合のおかしら'],['armor','鉄の守り手'],['bomb','ばくだん岩'],['golem','岩の巨人'],['samuraiB','門番'],['gateK','黒い門番'],['dragon','くらやみの竜'],['hydra','三つ首の竜']];
function sndAppear(k){const e=Object.assign({},EN[k]||{},{key:k,swarm:3});let n=150;try{n=(k==='samuraiB'?120:RIG.enter(e))||150}catch(_){}
 clearInterval(sndAppear._i);let t=0;sndAppear._i=setInterval(()=>{t++;try{k==='samuraiB'?appearBin(e,t):appearSfx(e,t,n)}catch(_){}if(t>=n)clearInterval(sndAppear._i)},1000/60)}
(function(){try{localStorage.setItem('parryRPG.tutDone','1')}catch(_){}
 MUS.sim={tense:0,ral:0,low:0,n:1};
 const bar=document.createElement('div');bar.id='sndbar';
 const songRow=s=>`<div class="row" data-n="${s.n}"><div class="t"><b>${s.l}</b><span>${s.h}</span></div><div class="b">${s.v?s.v.map((v,i)=>`<button data-song="${s.n}" data-o='${JSON.stringify(v[1])}'>${v[0]}</button>`).join(''):`<button data-song="${s.n}" data-o="{}">▶ 聞く</button>`}</div></div>`;
 bar.innerHTML=`<div class="top"><button data-stop="1">■ 止める</button><button data-sim="tense">敵の番</button><button data-sim="ral">打ち合い</button><button data-sim="low">HPが少ない</button><button data-cue="1">予兆の音</button></div>
<p id="sndnow">曲を選ぶと鳴る。「敵の番」「打ち合い」で、戦いの中での音量の出し入れを聞ける</p>
<h3>曲</h3>${SND_SONGS.map(songRow).join('')}
<h3>環境音（いちばん小さく鳴る）</h3><div class="b">${[['k0','上の階'],['k1','迷宮の階'],['k2','赤い階'],['k3','黒い階'],['k4','紫の階'],['gate','門の前'],['dragon','竜の巣'],['lord','門のぬし'],['red','誓いの間'],['fallen','穴の底'],['hole','暗い穴']].map(([k,l])=>`<button data-amb="${k}">${l}</button>`).join('')}</div>
<h3>敵が出てくる音</h3><div class="b">${SND_APPEAR.map(([k,l])=>`<button data-app="${k}">${l}</button>`).join('')}</div>
<h3>効果音（T313：大きさを「とどめ＞手応え＞技＞ガード＞空振り＞小さな動き」の順にそろえた。合図はそのまま）</h3>${SND_SFX.map(([g,a])=>`<div class="grp"><b>${g}</b><div class="b">${a.map(([k,l])=>`<button data-sfx="${k}"${Array.isArray(l)?` data-arg="${l[1]}"`:''}>${Array.isArray(l)?l[0]:l}</button>`).join('')}</div></div>`).join('')}`;
 const st=document.createElement('style');st.textContent=`#sndbar{background:#0e0914;padding:8px 10px 40px;font:14px/1.5 sans-serif;color:#e8dcf0;flex:none;position:relative;z-index:6}/* タイトルの重ね（.ov、z-index:5）より上に出す */
#sndbar h3{margin:14px 0 6px;font-size:15px;color:#e8c46a}
#sndbar .top{display:flex;flex-wrap:wrap;gap:6px;position:sticky;top:0;background:#0e0914;padding:4px 0;z-index:2}
#sndbar button{background:#2a2036;color:#e8dcf0;border:1px solid #4a3a5a;border-radius:8px;padding:8px 10px;font-size:14px;min-height:40px}
#sndbar button.on{background:#e8c46a;color:#1a1008;border-color:#e8c46a}
#sndbar .row{display:block;margin:0;border-top:1px solid #2a2036;padding:8px 0}/* 本編の .row（2列の格子）を打ち消す。ボタンの多い曲で字が縦に1文字ずつになっていた */
#sndbar .row .t b{display:block}#sndbar .row .t span{color:#b9a9c8;font-size:13px}
#sndbar .b{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
#sndbar .grp{margin:8px 0}#sndbar .grp>b{color:#cdbfdc;font-size:13px}
#sndnow{margin:6px 2px;color:#cdbfdc;min-height:2.9em}
body.mob #pad,body.mob #mmsg,body.mob #mhud,body.mob #mMenu{display:none!important}
body.port #sndbar{flex:1;overflow-y:auto}
#ov{pointer-events:none}`/* 試聴ではタイトルのボタンを押させない（押しても曲が変わらないので） */;document.head.appendChild(st);document.querySelector('canvas').after(bar);
 const now=$('sndnow');let cur=null;
 const mark=()=>{bar.querySelectorAll('[data-song]').forEach(b=>b.classList.toggle('on',!!cur&&b.dataset.song===cur.n&&b.dataset.o===JSON.stringify(cur.o||{})));
  bar.querySelectorAll('[data-amb]').forEach(b=>b.classList.toggle('on',AMB.force===b.dataset.amb));
  bar.querySelectorAll('[data-sim]').forEach(b=>b.classList.toggle('on',!!MUS.sim[b.dataset.sim]))};
 bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();try{ac()}catch(_){}if(!CFG.bgm)CFG.bgm=5;
  if(b.dataset.stop){cur=null;MUS.force=null;AMB.force=null;now.textContent='止めた'}
  if(b.dataset.amb){AMB.force=AMB.force===b.dataset.amb?null:b.dataset.amb;now.textContent=AMB.force?b.textContent+'の環境音（曲と重ねて聞ける）':'環境音を止めた'}
  if(b.dataset.song){const s=SND_SONGS.find(x=>x.n===b.dataset.song),o=JSON.parse(b.dataset.o);cur={n:s.n,o};MUS.force=cur;
   now.textContent=s.l+(s.v?'：'+s.v.find(v=>JSON.stringify(v[1])===b.dataset.o)[0]:'')+'　'+s.h+(s.live?'（同じ曲の中の切りかえは、次の小節の頭で止めずに変わる）':'')}
  if(b.dataset.sim){const k=b.dataset.sim;MUS.sim[k]=MUS.sim[k]?0:1;if(k==='ral'){MUS.sim.n=MUS.sim.ral?1:1;if(MUS.sim.ral)clearInterval(bar._rn),bar._rn=setInterval(()=>{if(MUS.sim.ral)MUS.sim.n=Math.min(8,MUS.sim.n+1)},2500);try{SFX.rallyStart()}catch(_){}}}
  if(b.dataset.app){sndAppear(b.dataset.app);now.textContent=b.textContent+'が出てくる音（出現の動きの節目に合わせて鳴る）'}
  if(b.dataset.cue){try{SFX.cue()}catch(_){}}
  if(b.dataset.sfx){const f=SFX[b.dataset.sfx];if(f){try{b.dataset.arg!=null?f(+b.dataset.arg):f()}catch(err){now.textContent='鳴らせなかった：'+b.dataset.sfx}}}
  mark()});
 ['pointerdown','touchstart'].forEach(ev=>bar.addEventListener(ev,e=>e.stopPropagation()));
 mark()})();
