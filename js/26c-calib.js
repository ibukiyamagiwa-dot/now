/* ===== タイミングの補正を測る（T261） =====
   桜井流 総点検 3-1：押す判定は 6F・12F と細かいのに、スマホの画面と音の遅れ（機械により数十ms）を直す手段が無かった。
   光と音（ふつうの合図と同じ音）が一定の間で鳴るのに合わせて CAL_N 回押す。はじめの CAL_SKIP 回は慣らしとして捨て、残りのずれの中央を補正 LAG（F）にする。
   ばらつきが大きいとき（CAL_SPREAD ms より広い）は変えない。押すのは pointerdown とキーで、click は使わない（スマホの click は指を離すまで遅れる）。 */
let CAL=null;const CAL_N=8,CAL_SKIP=2,CAL_MS=900,CAL_SPREAD=220;
function calStart(){CAL={taps:[],beats:[],next:performance.now()+1100,done:null};ovKey='';requestAnimationFrame(calLoop)}
function calLoop(){if(!CAL)return;if(!MENU||MENU.page!=='calib'){CAL=null;return}const now=performance.now();
 if(!CAL.done&&now>=CAL.next){CAL.beats.push(CAL.next);CAL.next+=CAL_MS;try{SFX.cue()}catch(_){}const o=document.getElementById('calO');if(o){o.classList.add('fl');setTimeout(()=>o.classList.remove('fl'),110)}}
 requestAnimationFrame(calLoop)}
function calTap(){if(!CAL||CAL.done||!CAL.beats.length)return;const now=performance.now(),b=[...CAL.beats,CAL.next].reduce((a,x)=>Math.abs(x-now)<Math.abs(a-now)?x:a);
 CAL.taps.push(now-b);tone(1500,.03,'square',.04);
 if(CAL.taps.length>=CAL_N){const d=CAL.taps.slice(CAL_SKIP).sort((x,y)=>x-y),m=d[d.length>>1];
  CAL.done=d[d.length-1]-d[0]>CAL_SPREAD?{bad:true}:{ms:Math.round(m),f:clamp(Math.round(m/(1000/60)),0,8)};if(!CAL.done.bad){LAG=CAL.done.f;saveLag()}ovKey=''}
 else{const n=document.getElementById('calN');if(n)n.textContent=calText()}}
function calText(){if(!CAL)return'';if(CAL.done)return CAL.done.bad?'押す間のばらつきが大きいので、補正は変えなかった。もう一度測ってみて':`ずれ ${CAL.done.ms>0?'+':''}${CAL.done.ms}ms → 補正を ${CAL.done.f?'+'+CAL.done.f+'F':'なし'} にした`;return`${CAL.taps.length} / ${CAL_N}`}
function calHtml(){return`<p class="goal">${CAL&&CAL.done?'測りおわった':`光と音に合わせて、${CAL_N}回押す（画面のどこでも・Space・Enter）`}</p><div id="calO" class="calo" aria-hidden="true"></div><p id="calN" class="calN">${esc(calText())}</p>`}
function calItems(){return[{l:'もう一度測る',h:'はじめから測りなおす',a:()=>calStart()},{l:'もどる',h:`いまの補正：${LAG?'+'+LAG+'F':'なし'}　せっていの「タイミングの補正」で、◀▶で1Fずつ直せる`,a:()=>{CAL=null;menuBack()}}]}
/* スマホは盤のどこを押しても「押す」。ボタン（もう一度測る・もどる）の上は除く */
$('ov').addEventListener('pointerdown',e=>{if(!MENU||MENU.page!=='calib'||!CAL||CAL.done)return;if(e.target.closest('[data-i]'))return;e.preventDefault();ac();calTap()});
