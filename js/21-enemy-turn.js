/* ===== 敵の行動：予兆（キラッ）から着弾までは常に一定 ===== */
/* 合図（予兆の光と音）は一回の攻撃ごとに出す。意図して間の速い連撃（前の当たりから【予兆から着弾までのフレーム】より短い撃）は「二回当たる一回の攻撃」なので、続きの撃には合図を出さない（覚悟「みならい」だけ出す：【速い連撃の二撃目以降の合図】）。紫の輪・別の「見る場所」（目・首・触手の目・ランプ・拍）・打ち合い・技の始まり（lead）は、いつも出す */
function cueK(){return G.chal?G.chal.K:G.mode==='run'?G.K:G.mode==='prac'?PV+1:G.mode==='tut'?0:1}
/* 連携・切り返しのあとに続く技は、その技の最初の本物の撃に合図を出す */
function leadFirst(L){const j=L.findIndex(x=>!x.fake&&!x.ping);return j<0?L:L.map((x,i)=>i===j?Object.assign({},x,{lead:true}):x)}
/* 予告の連撃（yokoku）は、間の長さによらず、続きの撃の合図を【速い連撃の二撃目以降の合図】に従って隠す（予告でリズムを先に見せているので） */
/* 間の空いた予告の連撃（T235。2026-12-16 Ibuki「タタ…タン・タン…タタのように間が空くものは、いつ来るのかがつかみにくすぎる」）：
   予告の連撃のうち、前の当たりから【間の空いた予告の連撃：続きに合図を出す間】以上あき、しかもその連撃のいちばん短い間の【…何倍から】以上ある撃は、
   間で区切られた別の攻撃なので、ほかの攻撃と同じく合図（光と音）を出す。同じ間で続く連撃と、間の詰まった続き（タタ）は、いままでどおり（みならいだけ） */
function ykPause(s){if(!s||!s.yokoku||s.fake||!s.nth||!G.strikes)return false;/* 形で「遅れる」と決まっている撃（pz。弐の居合の二撃目・背中の触手の三本目）は、間の長さによらず間の空いた続き（T246。2026-12-16 Ibuki「弐の居合にも印つけて」「赤い主の背中の触手もつけて」） */if(s.pz)return true;/* 間は詰める前の当たりの時刻で測る（パリィのヒットストップのぶん、残りの当たりは詰める。sh はその詰めた量） */const at=x=>x.impact+(x.sh||0),ys=G.strikes.filter(x=>x.yokoku&&!x.fake&&isFinite(x.impact)).sort((a,b)=>at(a)-at(b));if(ys.length<3)return false;const i=ys.indexOf(s);if(i<1)return false;
 const gs=ys.slice(1).map((x,j)=>at(x)-at(ys[j])),g=at(s)-at(ys[i-1]);return g>=P.ykPauseF&&g>=P.ykPauseK*Math.min(...gs)}
/* 技の一撃目（lead。実戦だけ前に撃が足される赤い騎士の切り返し・門のぬしの連携のあと）は、予告の連撃でも続きの撃として隠さない（T300） */
function cueHid(s){if(s.yokoku&&s.nth>0&&!s.fake&&!s.lead)return ykPause(s)?false:cueK()>P.cue2K;return s.nth>0&&s.prevG!=null&&s.prevG<P.cueF&&!s.fake&&!s.rally&&!s.lead&&!s.keep&&s.note==null&&!s.heads&&s.ten==null&&!s.beat&&!s.beats&&cueK()>P.cue2K}
/* 遅れて来る技（T379。2026-12-17 Ibuki「巨人の3拍後の攻撃など…最初の白い予兆のせいで、ほかの攻撃で慣れた白い予兆からのハクでパリィを押してしまう」）：
   白い星（キラッ）と予兆の音は、ほかのどの技でも「当たりの【予兆から着弾までのフレーム】前」。拍を数えてから当たる技（岩の巨人の胸の印・竜のたたきつけ／尾／赤い炎・三つ首の指歩き）だけ、
   同じ白い星から当たりまでが長かった。光る拍の技のうち、合図から当たりまでがいつもの間より長いものを「遅れて来る技」とし、【遅れて来る技の合図】で最初の合図の形と音を分ける
   （いちばん大事な原則「構えを見れば、来るものが分かる」。2023-08-01「色による区分」：絵や色は文字より速く分かる／2023-12-22「知っていることは話が早い」：覚えた約束はそのまま手が出る）。
   光らない拍（ゆうれい・溜まり）、投げ（小鬼）、からくり（キリッの音とランプ）は、はじめから白い星を出さないので変えない */
function lateCue(s){return!!s&&!!s.beat&&!s.fake&&!s.dark&&!s.lob&&!s.nolight&&!s.silent&&s.cl>P.cueF}
/* ひまなとき（依頼の一覧「大ボスの『ひまなとき』の待機」、問3）：コマンドを選ばずに【ひまなときまでの秒】たつと、敵ごとの待機を一度だけ見せる。
   光らない・撃を作らないので攻撃ではない。「まもる」の意味は変えない。どの敵が持つかと長さ・音の時刻は boredOf が返す（いまは ?new の門番だけ） */
function boredOf(e){return RIG.bored(e)}
/* からくりの灯っているランプの数（d＝キリッからのフレーム）：拍ごとに一つ。数え直し（rc）は、消える拍で0に戻って一から */
function dollLit(s,d){if(d<0)return 0;const b=Math.floor(d/s.beats[0]);return s.rc==null?Math.min(4,b):b<s.rc?b:Math.min(4,b-s.rc)}
function boredStep(){const e=G.en;
 if(G.bored){const d=G.anim-G.bored.at;if(G.bored.taps.includes(d))SFX.kotsu();return}
 if(G.t!==Math.round(P.boredS*60)||G.mode==='tut'||G.rp||G.act||!e||e.hp<=0||e.broken||e.sleep)return;
 const b=boredOf(e);if(b)G.bored={at:G.anim,len:b.len,taps:b.taps}}
/* iv：【連撃の間】の名前（P のキー）。二撃目以降は、前の当たりから P[iv] F後に当たる（ヒットストップは数えない） */
function buildStrikes(L,t,lastI){const e=G.en,cl0=e.cue||P.cueF;let nth=0;const list=L.map(s=>{
  if(s.ping){t+=s.pre||0;G.pings.push({t,heads:s.heads||(s.head!=null?[s.head]:null),note:s.note??G.pings.length,yk:s.yk,yi:s.yi,col:s.col,done:false,i:G.pings.length});return null}
  /* ふり：aft（【ふりのあとの間】の名前）があれば、紫の輪から【予兆から着弾までのフレーム】後にふり（fk）、ふりから P[aft] 後に次の合図（次の撃は pre なし）。なければ前のとおり、輪の直後にふる */
  if(s.fake&&s.aft){t+=s.pre||0;const fk=t+cl0;const o={fake:true,aft:s.aft,mv:s.mv,cue:t,fk,end:fk+10,start:t-12,impact:Infinity,cl:cl0,m:0,red:false,res:null,done:false,cued:false};t=fk+P[s.aft];return o}
  if(s.fake){t+=s.pre??12;const o={fake:true,mv:s.mv,rk:s.rk,heads:s.heads,cue:t,end:t+(s.fe||14),start:t-12,impact:Infinity,cl:14,m:0,red:false,res:null,done:false,cued:false};t+=30;return o}
  const cl=s.cl||cl0,iv=s.iv&&nth>0?P[s.iv]:null,pI=lastI;if(s.gap!=null)t=lastI+s.gap;else if(iv!=null)t=lastI+iv;else t+=(s.pre||0)+cl;lastI=t;const red=!!s.red||(!!e.redP&&!dbg.fix&&Math.random()<e.redP);if(red)tipOnce('red','赤い光は重い攻撃　痛いですが、弾けば大きく返せます');
  const o={impact:t,cue:t-cl,cl,beat:!!s.beat,mv:s.mv,bf:s.bf,bn:s.bn,proj:!!s.proj,melee:!!s.melee,start:s.st!=null?s.st:iv!=null?Math.max(pI+3,t-cl-(s.pre||0)):t-cl-(s.pre||0),prevG:nth>0?t-pI:null,nth:nth++,iv:iv!=null,lead:!!s.lead,keep:!!s.keep,ft:s.ft||0,m:s.m||1,feint:!!s.feint,red,boom:!!s.boom,counter:!!s.counter,kae:!!s.kae,dark:!!s.dark,back:s.back||0,beats:s.beats,rc:s.rc,lob:!!s.lob,head:s.head,heads:s.heads,spit:!!s.spit,dmag:!!s.dmag,dmTop:!!s.dmTop,note:s.note,rhythm:!!s.rhythm,rally:!!s.rally,rallyOpen:!!s.rallyOpen,rallyEnd:!!s.rallyEnd,lock:!!s.lock,rk:s.rk,nc:!!s.nc,bo:s.bo||0,sdrain:!!s.drain,ten:s.ten,nolight:!!s.nolight,silent:!!s.silent,yokoku:!!s.yokoku,pz:!!s.pz,rg:!!s.rg,res:null,done:false,cued:false};t+=8;return o}).filter(Boolean);
 /* 次の撃までの間（静と動：当たったポーズで止まり、次の構えへ移って止まる） */
 const R=list.filter(x=>!x.fake);for(let i=0;i+1<R.length;i++)if(R[i+1].nth>0)R[i].nxG=R[i+1].impact-R[i].impact;return{list,t}}
function startEnemy(list){
 const e=G.en;
 if(!list){
  if(e.flee!=null&&inBattle()){if(e.flee<=0)return fleeAway();e.flee--}
  if(e.fuse!=null&&inBattle())e.fuse--;
 }
 if(list)e.wasCounter=true;
 G.pings=[];const BS=buildStrikes(list||e.turn(),0,0);G.strikes=BS.list;let t=BS.t;
 if(!list&&e.demo&&G.strikes.length)e.demo=false;
 G.et=0;G.endT=Math.max(t+8,...G.strikes.map(x=>x.ft&&isFinite(x.impact)?x.impact+x.ft:0));G.lock=-1;G.state='enemy';tipCut();
 msg(list?`${e.name}の返し斬り！`:G.strikes.some(s=>s.boom)?`${e.name}が爆発する！`:`${e.name}の攻撃！`);
 if(G.strikes.some(s=>s.boom)){shake(P.shake*.6);SFX.rage()}
}
function fleeAway(){const e=G.en;G.state='win';G.t=0;G.fled=true;e.hp=0;SFX.miss();text(EX,FLOOR-50,'逃げられた…','#bba9b0',true);for(let i=0;i<10;i++)G.pts.push({x:EX-6+Math.random()*12,y:FLOOR-8,vx:1.2+Math.random(),vy:-.6-Math.random(),t:0,life:20,col:'#ffe878',sz:1});msg(`${e.name}は逃げていった　── A で${G.chal?'盤へもどる':'次へ'}`)}
/* 足音のゆうれいが消える前に床を打つ時刻（?new。T165。design/v2/ghost.js の ghTapPP）：足音と同じ数だけ、【幽霊が床を打つ間】おき。最後に打つのは最初の足音の16F前（10F止まって、4Fで消える）。番の始まりから9Fより前には打たない */
function ghTaps(s){const N=s.bn||2,S0=s.cue+(s.bf||12),I=P.ghTapF,last=Math.min(S0-14,Math.max(S0-16,s.start+9+(N-1)*I)),T=[];for(let i=0;i<N;i++)T.push(last-(N-1-i)*I);return T}
function turnEnd(){const e=G.en;
 if(e.wasCounter){e.wasCounter=false;e.stance=false;return}
 if(e.noStance){e.stance=false;return}if(e.iai&&inBattle()){if(e.stance)e.stance=false;else if(!e.broken&&(e.tn||0)>1&&Math.random()<(e.skin==='R'?(e.rage?P.stanceRed2:.45):.3)){e.stance=true;text(EX,FLOOR-66,'構えた','#ff9a9a',true);SFX.block();msg(`${e.name}は構えている　斬りかかると返される`)}return}
 if(e.kind==='samurai'&&!e.noIai&&inBattle()){e.stance=!e.broken&&!e.stance;if(e.stance){if(G.bs)G.bs.stSeen=1;text(EX,FLOOR-56,'構えた','#ff9a9a',true);SFX.block();msg(`${e.name}は構えている　斬りかかると返される`)}}
}
function enemyStep(){if(G.dh){G.dh=null;G.state='dying';G.t=0;return}
 G.et++;G.fxAt=null;dmStep();
 for(const s of G.strikes){
  /* 小鬼のおかしらのお手玉：最初のポイの1拍前に、石を受ける音（コツ）。そのあとの受けはポイと重なる */
  if(s.lob&&s.nth===0&&G.en.kind==='imp'&&G.en.key==='impM'&&s.beats&&G.et===s.cue-s.beats[0])SFX.kotsu();
  if(!s.cued&&G.et>=s.cue){s.cued=true;const LK=lateCue(s)?P.cueLateK:0;if(LK===1||LK===2){SFX.cueCount(s.red);tipOnce('late','ひし形の合図は数える合図　拍を数えて、その次の拍で来る')}else if(s.lob)SFX.toss();else if(s.dark){}else if(s.mv==='tick'){SFX.kiri()}else if(s.heads&&G.en.kind==='hydra'){/* 三つ首の合図の音は一撃に一つ（T236。Ibuki「音が多すぎて…分かりづらい」）：三本同時でも鳴るのは一回、赤は赤の音だけ、予告の連撃の続きは光と同じく、みならいでなければ鳴らさない *//* 音はほかの敵と同じ合図の音（首ごとの高さの音はやめた。T259。Ibuki「ほかの敵とおなじ予兆でいい / みつ首の全ての攻撃においてね」） */if(cueHid(s)&&!s.red){}else s.fake?SFX.cueFake():s.red?SFX.cueRed():SFX.cue()}else if(s.note!=null){SFX.cue();if(!eyeFoe())SFX.ping(s.note)}else if(cueHid(s)){}else s.fake?SFX.cueFake():s.red?SFX.cueRed():SFX.cue();if(s.red&&G.en.kind==='dragon'){SFX.rage();shake(P.shake*.6)}if(s.rallyOpen)SFX.rallyCue();if((G.en.kind==='lord'||G.en.key==='gateK')&&!s.fake&&(s.mv==='arm'||s.mv==='bk'||s.mv==='maw'||s.mv==='reach'||s.mv==='vlash'||s.mv==='cape'||s.mv==='cage'))SFX.wet()}
  /* 案B（T379）：数える合図のうえで、当たりのいつもの間の前にも白い星と予兆の音 */
  if(!s.done&&P.cueLateK===2&&lateCue(s)&&G.et===s.impact-P.cueF){if(s.red)SFX.cueRed();else SFX.cue()}
  if(s.beat&&!s.done){const k=G.et-s.cue-(s.bo||0),B=s.bf||P.golemBeatF,N=s.bn||4;if(k>=B&&k%B===0&&k<=B*N){if(s.mv==='slam'||s.mv==='hslam'){SFX.thud(k/B-1);shake(P.shake*.25)}else if(s.mv==='tail'||s.mv==='htent')SFX.rattle(k/B-1);else if(s.mv==='breath'){SFX.charge(k/B-1);shake(P.shake*.15)}else if(s.mv==='smash'){SFX.gong(k/B-1);shake(P.shake*P.glGonShake)}else if(s.mv==='step'&&k===B*(N+1)){}else if(s.mv==='pool'){SFX.step(k/B-1,N);const fx=poolX(s,G.et);for(let q=0;q<6;q++)G.pts.push({x:fx+(Math.random()-.5)*12,y:FLOOR-1,vx:(Math.random()-.5)*.9,vy:-.4-Math.random()*.7,t:0,life:18,col:'#6a3a8a',sz:1,drag:.95,g:.04})}else if(s.mv==='step'){/* ?new（T165）：大ゆうれいの足音だけ鉄の硬い音。床の弧・土ぼこり・鉄ぐつの跡は骨組みが描くので、粒と印は出さない */const gr=RIG.on(G.en);if(gr&&G.en.key==='ghostM')SFX.iron(k/B-1,N);else SFX.step(k/B-1,N);if(!gr){const fx=ghostStart(N)-(k/B)*GSTEP;for(let q=0;q<5;q++)G.pts.push({x:fx+(Math.random()-.5)*6,y:FLOOR,vx:(Math.random()-.5)*.8,vy:-.3-Math.random()*.5,t:0,life:18,col:'#4a4058',sz:1,drag:.95,g:0});mark(fx,FLOOR+1,'star',1,'#6a6080')}}else SFX.holdTick(k/B-1)}}
  /* 岩の巨人のなぎ払い（T136）：重い二歩（合図の32F前と16F前に足が着く）。ドスン、ドスン */
  if(s.mv==='sweep'&&!s.done&&(s.cue-G.et===32||s.cue-G.et===16)){SFX.thud(0);shake(P.shake*.2)}
  if(s.mv==='pool'&&!s.done&&G.et-s.cue===(s.bf||12)*((s.bn||2)+1)){SFX.whisper();const fx=poolX(s,G.et);for(let q=0;q<10;q++)G.pts.push({x:fx+(Math.random()-.5)*10,y:FLOOR-2,vx:(Math.random()-.5)*.8,vy:-.6-Math.random()*.8,t:0,life:20,col:'#9a62b4',sz:1,drag:.96,g:.05})}
  /* ?new の足音のゆうれい（T165）：消える前に、足音の数だけ床を打つ（モブは竿の石突きでコツ、大ゆうれいはその場で鉄ぐつを踏む） */
  /* 重い踏みこみの拍（T218）：鉄ぐつが上がりきって止まった所から、鉄が拍ごとにきしむ（音が一段ずつ上がる）。きしみが止まった次の拍で踏み下ろす。光らない */
  if(s.mv==='stomp'&&!s.done){const N=gmStBeats(),B=gmStBeatF(),k=G.et-s.cue;if(k>=0&&k<N*B&&k%B===0){SFX.creak(k/B,N);shake(P.shake*P.ghStompBeatShake)/* きしみの音は床を打つ鉄の音と分けた（T238） */}}
  if(s.mv==='step'&&!s.done&&RIG.on(G.en)&&ghTaps(s).includes(G.et)){if(G.en.key==='ghostM')SFX.iron(0,4,true);else SFX.kotsu()}
  if(s.mv==='step'&&!s.done&&G.et-s.cue===(s.bf||12)*((s.bn||2)+1)){SFX.whisper();if(!RIG.on(G.en))for(let q=0;q<10;q++)G.pts.push({x:GHX+(Math.random()-.5)*14,y:FLOOR-6-Math.random()*20,vx:(Math.random()-.5)*.6,vy:-.4-Math.random()*.6,t:0,life:20,col:'#8a9ac8',sz:1,drag:.96,g:0})}
  if(s.beats&&!s.done){const k=G.et-s.cue,bi=s.beats.indexOf(k);if(bi>=0){if(s.lob){if(G._tk!==G.et){G._tk=G.et;SFX.whistle(bi)}}else if(s.rc!=null){/* 数え直し：消える拍はギギッ、そのあとは一から数える（四つ目でいつもの高い音） */const b=bi+1;if(b===s.rc)SFX.gigi(1);else{/* チ・クの高い低いは、ふつうの攻撃と同じく拍の順番で交互（ギギッの拍も一拍。数え直しで交互がずれないように。T227）。四つ目のランプでチーン */const c=b<s.rc?bi:b-s.rc-1;SFX.tick(c===3?3:bi%2,4)}}else if(s.mv==='chain')SFX.thud(bi);else SFX.tick(bi,s.beats.length)}}
  /* 数え直しの構え：背中の鍵が逆にギギッとつっかえながら空回りする（5Fごとにつっかえる。design/v2/doll.js の dlM_recount） */
  if(s.rc!=null&&!s.done&&G.et>=s.start&&G.et<s.cue&&(G.et-s.start)%5===2)SFX.gigi(0);
  if(!s.done&&(s.mv==='tail'||s.mv==='htent')&&G.et===s.impact-9)SFX.whoosh();
  if(!s.done&&s.mv==='stab'&&G.et===s.impact-3)SFX.stab();
  if(!s.done&&s.mv==='feel'&&G.et===s.impact-3)SFX.stab();
  if(!s.done&&s.mv==='dive'){if(G.et===s.start)SFX.whisper();if(G.et===s.impact-3)SFX.whoosh()}
  if(!s.done&&s.lock&&G.rally&&G.rally.on&&G.et===s.start-16){SFX.grind();SFX.heart()}
  if(!s.done&&s.mv==='breath'&&G.et===s.impact-9)SFX.breath();
  if(s.fake){if(!s.done&&G.et>=s.end){s.done=true;if(G.lock<G.et-P.earlyLockF+1)text(EX-6,FLOOR-50,'フェイント','#c9a8ff')}continue}
  if(!s.done&&G.et>=s.impact+(s.res?0:LAG))resolve(s);/* 押していない撃は、補正のぶん当たりを待つ（T261。補正0なら今までと同じ） */
  /* 重い踏みこみ（T125）：踏み下ろしたら床がゆれて、低い「ゴン」（はね返されたときは踏めていないので鳴らさない） */
  if(s.mv==='stomp'&&s.done&&!s.cx&&!s.gon&&G.et>=s.impact){s.gon=1;if(s.res!=='parry'){SFX.gong(0);shake(P.shake*.6)}}
 }
 /* イノシシ：ふつうの突進は地をかかない。溜め突進（赤）だけ、後ずさったあと10Fおきに三回地をかき（ザッ）、止まるときに鼻を鳴らす */
 {const s=boarStrike();if(s&&!s.done){const q=G.et-s.start-boarBk(s.back);if(s.red&&G.et<s.cue&&q>=0&&q<P.pawBoarM&&q%10===0){SFX.paw();for(let j=0;j<4;j++)G.pts.push({x:boarX()+8,y:FLOOR,vx:1+Math.random(),vy:-.4-Math.random()*.6,t:0,life:16,col:'#6a5560',sz:1,drag:.95,g:.05})}if(s.red&&q===P.pawBoarM)SFX.snort();
   if(G.et===s.cue)SFX.snort();if(G.et>s.cue&&G.et<s.impact&&(G.et-s.cue)%5===0){SFX.gallop((G.et-s.cue)/(s.impact-s.cue));G.pts.push({x:boarX()+12,y:FLOOR,vx:1.5,vy:-.5,t:0,life:12,col:'#6a5560',sz:2,drag:.9,g:0})}}
  /* 弾くと壁に激突（boar.md）。起きて間合いへ戻るので、ブレイクにはしない（2026-12-10 Ibuki：資料集どおり。ブレイクは4回弾いたときだけ、起き上がれない）。ブレイクで崩れたときは壁まで飛ばない */
  if(s&&s.res==='parry'&&G.et===s.impact+P.wallBoar0&&G.en.hp>0&&!G.en.broken){SFX.rock();SFX.thud(2);shake(P.shake*2.2);flash(['#ffffff','#000000']);burst(boarWallX()+6,FLOOR-10,'#c8bcb0',22,2.2,2);ring(boarWallX()+6,FLOOR-10,3,24,14,'#fff3b0');text(EX-6,FLOOR-44,'壁に激突！','#fff3b0',true)}}
 for(const pg of G.pings||[]){if(!pg.done&&G.et>=pg.t){pg.done=true;pg.at=G.et;pg.yk?(pg.yk==='ring'?SFX.gyu():pg.yk==='tip'||pg.yk==='eye'?SFX.chiri():SFX.eye(pg.yi||0)):G.en.kind==='hydra'&&G.strikes.some(s=>s.heads&&s.cue===pg.t)?0/* 合図と同じ時刻の関節の音は、合図の音にまとめる（T236） */:eyeFoe()?SFX.eye(pg.note):SFX.ping(pg.note);if(G.en.kind==='echo'){ring(EX-2,FLOOR-30-(G.en.fly||0),2,30,18,'#7fe3e3');ring(EX-2,FLOOR-30-(G.en.fly||0),2,18,12,'#ffffff')}}}
 zanStep();iaiStep();
 if(G.state!=='enemy')return;
 if(G.strikes.every(s=>s.done)&&G.et>=G.endT){if(G.hero.psn>0&&G.mode!=='tut'){SFX.poison();hurt(G.hero.psn,P.psnCol);text(HX+10,FLOOR-30,'毒',P.psnCol);G.hero.psn+=3;if(G.hero.hp<=0){G.state='dying';G.t=0;return}}if(G.mode==='tut'){const st=TUT[G.tut.i];if(G.tut.done)return tutClear();if(st.loop===true||(st.loop==='gauge'&&G.hero.mk<100)){G.state='cmd';G.t=-20;startEnemy();return}}
 G.state='cmd';G.t=0;G.eEnd=G.anim;if(G.rally)G.rally.on=false;if(!usable(G.sel))G.sel=firstUsable();msg(G.mode==='tut'?tutLbl():'A で決定（↑↓ でコマンドを選ぶ）');turnEnd()}
}
function press(){
 ac();
 if(G.state==='win'){if(G.t>15)(FEAT.picks?enterPick():next());else nudge();return}
 if(G.state==='pick'){if(G.t>12)choose(G.psel);return}
 if(G.state==='lose'){if(G.t>20)(FEAT.unlocks?enterResult(false):G.mode==='run'?loseItems()[G.csel||0].a():startBattle(G.bi,true));else nudge();return}
 if(G.state==='hole'){const o=P.holeGrowF+P.holeBeatF;if(G.t>o)holeItems()[G.csel||0].a();else if(G.t>20)G.t=o+1/* T319：決定で穴が開ききった所へ飛ばす */;else nudge();return}
 if(G.state==='clear'){const r=G.clr&&G.clr.rift;if(G.t>P.clearPageF){if(r&&r.t<0)riftStart();else if(r&&r.t<20)return;else(FEAT.unlocks?enterResult(true):clearItems()[G.csel||0].a())}else if(G.t>20)G.t=P.clearPageF+1/* T318：クリアの文字は決定で飛ばせる */;else nudge();return}
 if(G.state==='result'){if(G.t>30)resultPress();return}
 if(G.state==='tutok'){if(G.t>20)nextTut();else nudge();return}
 if(G.state==='blown'){if(G.t>44&&G.t<128)G.t=128;else nudge();return}
 if(G.state==='ko'){if(G.t>30&&G.stop<=0)skipKo();else nudge();return}
 if(G.state==='roar'){if(G.rh>0){if(G.rh<ROAR_HOLD-24)G.rh=0;else nudge();return}if(G.en&&G.en.kind==='lord'&&G.t>8)skipRoar();else nudge();return}
 if(G.state==='bintro'){if(G.t>8&&G.t<66)G.t=65;else if(G.t>=70)G.t=119;else nudge();return}
 if(G.state==='enter'){if(G.enter&&G.enter.rig){if(G.enter.t>30)G.enter.t=G.enter.rig;else nudge();return}if(G.enter&&G.enter.t>30&&G.enter.t<140){G.enter.t=140;G.enter.dx=0;G.enter.f='guard';if(!G.banner)G.banner={s:G.en.name,t:0}}else nudge();return}
 if(G.state==='cmd'){if(G.t>=10)cmd(G.sel);else{G.buf=G.sel;nudge()}return}
 if(G.state==='hero'){const a=G.act;if(a&&a.n===1&&a.d&&a.t<a.d){nudge();return}if(a&&a.n===1&&!a.chase&&has('chase')){const r=a.I-a.t+LAG;/* タイミングの補正（T261） */
  if(r>P.chaseF||(r<-P.lateF&&r>=-14)){const early=r>0;tutOn('miss');gHelp('c',1);a.chase='miss';a.early=early;G.stats.miss++;syncStats();lose(P.mkMiss);SFX.miss();text(heroX(),FLOOR-34,early?'はやい！':'おそい！','#ff9a9a');if(!early)pose('early',12)}
  else if(r>P.chaseF||r<-14)nudge();
  else if(r<=P.chaseF&&r>=-P.lateF){gHelp('c',0);a.chase=r<=P.critF&&has('heavy')&&barMode()!=='chase'?'crit':'ok';if(a.chase==='ok'&&G.mode==='tut'&&TUT[G.tut.i].key==='heavy')tutOn('ok');SFX.accept(a.chase==='crit');if(a.chase==='ok'&&has('heavy'))tipOnce('heavy','追撃が入った　剣が触れる瞬間まで待つと「重い一撃」')/* T262 */}}else nudge();return}
 if(G.state!=='enemy')return nudge();
 if(G.mode==='tut'&&G.tut.watch){nudge('見ていよう');return}
 /* 赤の系統：紫の輪で押すと見抜かれる・残心に手を出すと二撃目（js/06-boss-red.js） */
 if(seePress()||zanPress())return;
 const s=G.strikes.find(s=>!s.done);
 if(!s||s.res||G.et<G.lock)return nudge();
 const r=s.impact-G.et+LAG;/* タイミングの補正（T261）：遅れて見える・聞こえるぶん、押した時刻を早める */
 if(r>Math.max(P.guardF,justF())){G.lock=G.et+P.earlyLockF;G.stats.early++;syncStats();SFX.early();G.streak=0;tutOn('early');tipOnce('early','早すぎた　光ってから、当たる直前まで引きつけて A')/* T262 */;if(s.fake){text(HX,FLOOR-34,'フェイント！','#c9a8ff',true);G.bs.fpr=1;feintPen()}else text(HX,FLOOR-34,'はやい','#9a8f96');pose('early',P.earlyLockF);return}
 s.pr=r;s.res=r<=effParry()?'parry':r<=justF()&&has('just')?'just':'guard';if(s.fpen)s.res='guard';/* ふりに押したあとの本物はガードだけ（T268） */{const bm=barMode();if(bm==='none')s.res='parry';if(bm==='guard'||(bm==='parry'&&s.res==='just'))s.res='guard'}
 pose(s.res==='guard'?'guard':'ready',r+1);
}
/* ふりに押したときの痛み（T268。根拠：2022-08-29「リスクとリターン」）：固まりを続く本物のガードの受付まで延ばし、その本物はパリィ・ジャスト回避にならない。まずうそつきの影と赤い騎士（本気も）だけ */
const FEINT_PEN=new Set(['shadeM','red']);
function feintPen(){const e=G.en;if(!e||!FEINT_PEN.has(e.key)||!P.feintPenOn)return;const R=G.strikes.find(x=>!x.done&&!x.fake&&!x.ping&&!x.cx&&isFinite(x.impact)&&x.impact>G.et);if(!R)return;R.fpen=1;G.lock=Math.max(G.lock,R.impact+LAG-P.guardF);tipOnce('feintPen','ふりに押すと体勢が崩れ、続く本物はガードしかできない')}
function EXc(){return G.fxAt!=null?G.fxAt:(G.ex??EX)}
/* 弾いた・よけた技のマス（T277） */
function mdParry(s,e){const k=e.key;if(k==='dragon'&&s.red)mdSet('B2');if(k==='lord'&&s.dmag)mdSet('B5');if(k==='boarM'&&s.mv==='charge')mdSet('M1');if(k==='samuraiM'&&s.counter)mdSet('M3');if(k==='impM'&&s.mv==='big')mdSet('M4');if(k==='ghostM'&&s.mv==='stomp')mdSet('M6');md2Parry(s,e)}
function mdJust(s,e){const k=e.key;if(k==='golem'&&s.mv==='smash')mdSet('N8');if(k==='samuraiB'&&s.mv==='cut2'&&G.strikes.some(x=>x.mv==='cut'&&x.res==='just'))mdSet('B1')}
function checkBreak(e){if(has('brk')&&e.brk>=breakNeed()&&e.hp>0){if(recRun()){REC.brkN=(REC.brkN||0)+1;saveRec()}G.bs.brkN=(G.bs.brkN||0)+1;if(G.bs.brkN>=P.mdl2Brk)md2Set('2W5');if(e.key==='dollM'&&e.wind)mdSet('M5');tipOnce('brk','ブレイク！ 次の攻撃のダメージが上がります');e.broken=1;e.brk=0;SFX.brk();text(EXc(),FLOOR-56,'ブレイク！','#e8c46a',true);if(e.kind==='doll'&&e.wind){e.wind=0;text(EXc(),FLOOR-40,'ゼンマイがほどけた','#fff3b0')}G.strikes.forEach(cancelS);G.endT=G.et+30;msg(`${e.name}の体勢が崩れた！ 次の一撃は${fmt(P.breakMul)}倍`)}}
function resolve(s){
 G.fxAt=G.en&&G.en.kind==='hydra'&&s.heads?HX+40:null;s.done=true;bossHitFx(s);if(G.bs){G.bs.n=(G.bs.n||0)+1;if(s.res==='just')G.bs.just=(G.bs.just||0)+1;if(!s.res)G.bs.hits=(G.bs.hits||0)+1}const h=G.hero,e=G.en,base=e.atk*s.m*P.enemyAtkMul*kEff().atk,cx=HX+16,cy=FLOOR-16;
 if(s.res==='parry'){
  /* イノシシは弾くと壁に激突する。起きて間合いへ戻るまで、敵の番をのばす（T021） */if(e.kind==='boar'&&s.mv==='charge')G.endT=Math.max(G.endT,s.impact+boarWallLen());
  tutOn('parry');gHelp('e',0);G.stats.parry++;recAdd('parry');mdParry(s,e);G.bs.parry++;gain(s.dmag?dmBase():P.mkParry);SFX.parry(G.streak);streakUp(cx,cy);G.stop=P.stopParryF;shake(P.shake*P.shakeParryMul);flash(['#ffffff','#000000','#c8f6ff','#000000']);
  burst(cx,cy,'#bff4ff',26,2.4,2);burst(cx,cy,'#ffffff',10,3.4,1);G.spark={x:cx,y:cy,t:0};
  text(cx,cy-24,'パリィ！','#7fe3ff',true);pose('parry',20);
  if(s.counter){G.txt=G.txt.filter(t=>t.s!=='パリィ！');G.stop=P.stopParryF+P.stopCounterAddF;G.vib='e';G.iai={t:0,y:cy-2};SFX.iai();shake(P.shake*P.shakeCounterMul);flash(['#ffffff','#000000','#000000','#7fe3ff','#000000']);text((HX+EX)/2,cy-40,e.kind==='lord'?'見切り返し！':'居合返し！','#fff3b0',true);if(e.kind==='lord'){G.iai=null;G.xs={t:0}}gain(25);for(let i=0;i<30;i++)G.pts.push({x:HX+20+Math.random()*(EX-HX-30),y:cy-2+(Math.random()-.5)*3,vx:(Math.random()-.5)*3.2,vy:-.6-Math.random()*1.6,t:0,life:22+Math.random()*16,col:i%3?'#fff3b0':'#ffffff',sz:1,drag:.95,g:.08})}
  else if(s.red){G.stop+=P.stopRedAddF;pose('parryH',HV_T);for(let i=0;i<10;i++)G.pts.push({x:HX+2+Math.random()*8,y:FLOOR-1,vx:-.4-Math.random()*1.4,vy:-.2-Math.random()*.6,t:0,life:18+Math.random()*10,col:i%2?'#8a7a66':'#5a4a3e',sz:i%3?1:2,drag:.93,g:.03});SFX.block();sfxAt(P.sndThudF,()=>SFX.thud&&SFX.thud(1))/* 盾の受けの重み。ゲームの時間で遅らせる（T349） */;flash(['#ffffff','#ff4a5a','#ffffff','#000000']);if(s.crush)text(cx+10,cy-44,'しのいだ！','#d9e2f2',true);else{text(cx+10,cy-44,'見切った！','#fff3b0',true);gain(s.dmag?dmCut():25)}ring(cx,cy,3,40,20,'#ff7b86');if(s.dmag)dmParried(s)}
  if(!e.noCounter&&!s.proj&&!s.nc)dmgEnemy(heroAtk()*(P.counterMul+RM2.counter)*(s.red?2:1)*(e.broken?P.breakMul:1),'#7fe3ff','counter');
  /* パリィされの震え：連撃の途中は小、最後の一撃・赤は大 */
  if(!s.counter){G.vib='p';e.pryAmp=s.red||!G.strikes.some(x=>!x.done&&!x.fake)?P.pryShakeB:P.pryShakeS}
  if(s.counter&&e.hp>0&&!e.broken&&!e.noCounterBrk){e.broken=1;e.brk=0;G.knock=10;text(EXc()+4,FLOOR-40,'構えが崩れた！','#e8c46a',true);msg(`${e.name}の構えが崩れた！ 次の一撃は${fmt(P.breakMul)}倍`)}
  /* 受けてから一本（T286）：敵の番でパリィを1回でも決めると隙あり。字は居合返しの「構えが崩れた！」と同じ並び */if(ipOn()&&e.hp>0)md3Sk(s,e,!e.suki)/* 3枚目のマス（T378） */;if(ipOn()&&e.hp>0&&!e.suki){e.suki=1;text(EXc()+4,FLOOR-(s.counter?52:40),'隙あり！','#e8c46a',true);tipOnce('suki','隙あり！　次の番の追撃か重い一撃で一本')}
  if(RM2.fire&&e.hp>0){dmgEnemy(8,'#ff9a3a','fire');burst(EXc()-8,FLOOR-14,'#ff9a3a',14,1.6,2)}
  if(s.proj&&e.kind==='imp'&&e.hp>0){/* 大きな岩は三つに割れて足元に落ちる（投げ返し三つ） */const nR=s.mv==='big'?3:1;text(EXc()+8,FLOOR-48,`${nR>1?'割れた':'弾き落とした'}　足元に岩${G.floorD=(G.floorD||0)+nR}個`,'#fff3b0',true);SFX.rock();for(let i=0;i<6;i++)G.pts.push({x:HX+24,y:FLOOR-6,vx:-.4+Math.random()*1.6,vy:-1.2-Math.random(),t:0,life:26,col:'#8a7d74',sz:1,drag:.98,g:.14,bounce:1})}
  else if(s.proj&&e.daggers>0&&e.hp>0){e.daggers--;text(EXc()+8,FLOOR-48,`叩き落とした　足元に${G.floorD=(G.floorD||0)+1}本`,'#fff3b0',true);SFX.metal();for(let i=0;i<6;i++)G.pts.push({x:HX+14,y:FLOOR-18,vx:-.4+Math.random()*1.6,vy:-1.6-Math.random(),t:0,life:30,col:'#d9e2f2',sz:1,drag:.98,g:.14,bounce:1})}
  if(e.shield&&e.guardUp){mdSet('N1');e.guardUp=false;text(EXc(),FLOOR-56,'盾が崩れた！','#fff3b0',true);SFX.block()}
  if(has('brk')&&G.mode!=='tut'&&!s.rally&&!s.crush){if((e.kind==='hydra'||s.rally)&&G.strikes.some(x=>!x.done&&x!==s))e.brkPend=(e.brkPend||0)+1;else{e.brk+=1+(e.brkPend||0);e.brkPend=0}}
  checkBreak(e);
 }else if(s.res==='just'){
  tutOn('just');gHelp('e',0);mdJust(s,e);tipOnce('just','ジャスト回避　ダメージを受けず、見切りも少し溜まります');G.stats.just++;recAdd('just');gain(P.mkJust);SFX.just();G.stop=Math.round(P.stopParryF*P.stopJustMul);burst(cx-6,cy,'#9dffc4',12,1.3,1);
  text(cx,cy-24,'ジャスト！','#9dffc4',true);pose('dodge',18);if(RM2.justC)dmgEnemy(heroAtk()*.6,'#9dffc4','counter');
 }else if(s.res==='guard'){
  G.lastHit={res:'guard',red:!!s.red};G.bs.gd=1;/* 負けたときの一言（T262） */tutOn('guard');gHelp('e',0);G.stats.guard++;G.streak=0;SFX.guard();G.stop=P.stopGuardF;shake(P.shake*P.shakeGuardMul);burst(cx,cy,'#9cc4ff',10,1,1);
  {/* いっぽん（T286）：ガードで受けたら【いっぽん ガードの削り】（0＝無傷） */const gv=ipOn()?Math.round(base*P.ipGuardChip):Math.max(1,Math.round(base*P.guardDmgMul*(1-RM2.guardCut)));if(gv>0)hurt(gv,'#9cc4ff')}text(cx,cy-24,'ガード','#9cc4ff');pose('guard',12);
 }else{
  G.lastHit={res:null,red:!!s.red,early:G.lock>G.et};tutOn('hit');gHelp('e',1);G.stats.hit++;G.streak=0;lose(s.dmag?dmShare(P.mkDmHit):P.mkHit);SFX.hit();G.stop=P.stopHitF;shake(P.shake*P.shakeHitMul);flash(s.dmag?['#000000','#000000']:['#5a0f18','#000000']);burst(cx-8,cy,'#ff7b86',16,1.6,2);
  const hv=Math.round(base*(s.red?1.5:1)*(s.dmag&&dmNog()?P.mulDmNog:1));if(ipOn()){/* いっぽん（T286）：一撃でも当たれば負け */hurt(Math.max(1,h.hp),'#ff7b86');text(cx,cy-36,'一本','#ff7b86',true)}else hurt(hv,'#ff7b86');pose('hit',16);
  if(s.sdrain&&e.hp>0){const dv=Math.min(e.hpMax-e.hp,hv);if(dv>0){e.hp+=dv;SFX.maw();text(EXc(),FLOOR-50,'くらやみが吸った +'+dv,'#e0b0ff');burst(EXc()-4,FLOOR-28,'#b07ad0',12,1,1)}}

  if(e.drain&&e.hp>0){const dv=Math.min(e.hpMax-e.hp,hv);if(dv>0){G.bs.drn=1;tipOnce('drain','噛まれると、そのぶんコウモリが回復します');e.hp+=dv;text(EXc(),FLOOR-40,'吸血 +'+dv,'#ff7b86');burst(EXc()-6,FLOOR-14,'#ff7b86',10,1,1)}}
 }
 md2Res(s,e);
 if(s.dmag)dmDone(s);
 if(s.melee&&e.thief&&(s.res==='guard'||!s.res)&&h.mk>0){e.stolenMk=(e.stolenMk||0)+Math.min(h.mk,60);/* 盗まれた量を覚え、倒したときに戻す（T146） */lose(60);s.steal=true;e.stolen=(e.stolen||0)+1;/* 「見切りを盗まれた！」は初めて起きたときだけ（記録は parryRPG.tips。色は盗まれた光のうすい青で、合図の白・赤・金・紫と取り違えない。T144） */if(!TIPS.steal){TIPS.steal=1;try{localStorage.setItem('parryRPG.tips',JSON.stringify(TIPS))}catch(_){}text(EXc()-6,FLOOR-48,'見切りを盗まれた！','#9fc8ec',true)}SFX.miss()}
 if(e.poison&&G.mode!=='tut'&&(s.res==='guard'&&!(ipOn()&&!P.ipGuardChip)||!s.res)&&h.hp>0){G.bs.psn=1;const was=h.psn||0;h.psn=Math.max(was,e.poison);if(!was){text(HX,FLOOR-56,'毒をうけた',P.psnCol,true);tipOnce('poison','毒は毎ターン強くなる　かいふくで消せる')}}
 if(s.boom){G.bs.boom=1;const bx=EXc()-6,by=FLOOR-14;/* ?new で爆発をはね返したときは、炎を主人公の側へ飛ばさない（ばくだん岩が奥へ爆ぜる bm_pryb を骨組みで描く。T141） */if(s.res==='parry'&&RIG.on(e))e.bmPryB=true;else{burst(bx,by,'#ffd27a',30,3,2);burst(bx,by,'#ff7a3c',20,2.2,2);ring(bx,by,4,46,20,'#ffd27a')}shake(P.shake*1.8);SFX.rage();
  if(s.res==='parry'){text(EXc()-10,FLOOR-64,'はね返した！','#fff3b0',true);dmgEnemy(Math.max(1,e.hp),'#ffd27a','counter')}
  else if(h.hp>0){e.hp=0;text(EXc()-10,FLOOR-64,'自爆した','#ffd27a',true)}}
 if(canRallyFrom(s))rallyFrom(s);
 rallyAfter(s);
 if(e.brkPend&&!G.strikes.some(x=>!x.done)){e.brk+=e.brkPend;e.brkPend=0;checkBreak(e)}
 /* 拍の連撃と予告の連撃（yokoku。予告で連撃のリズムを先に見せている）は、途中のヒットストップを【拍の連撃の途中のヒットストップの上限フレーム】までにし、止まった分だけ残りの撃を早めて、拍（予告の間）からずらさない */
 if((s.rhythm||s.yokoku)&&G.stop>0&&G.strikes.some(x=>!x.done&&x!==s)){G.stop=Math.min(G.stop,P.stopRhythmMaxF);const d=G.stop;for(const x of G.strikes)if(!x.done){x.impact-=d;x.cue-=d;x.start-=d;x.sh=(x.sh||0)+d}for(const pg of G.pings||[])if(!pg.done)pg.t-=d}
 /* 2枚目のマス（T374）：この番の撃がすべて済んだら、番ごとに一度だけ見る */if(!G.strikes.md2&&!G.strikes.some(x=>!x.done&&!x.fake)){G.strikes.md2=1;md2Turn(e);md3Turn(e)}
 syncStats();
 if(e.hp<=0)return ko(s.res==='parry');
 /* 体力が0になる一撃は長く止め、敵の当たりの姿と軌跡を残してから倒れる（T265。根拠：2022-08-24「大事なところはストップ!」） */
 if(h.hp<=0){G.strikes.forEach(x=>x.done=true);if(P.stopDeathF>0){G.stop=Math.max(G.stop,P.stopDeathF);G.dh={at:G.anim}}else{G.state='dying';G.t=0}}
}
function hurt(v,col){G.vib='h';G.bs.hurt+=v;if(!dbg.god)G.hero.hp=Math.max(G.mode==='tut'||G.mode==='prac'&&!G.chal?1:0,G.hero.hp-v)/* ちょうせんは倒される（T373） */;text(HX,FLOOR-40,'-'+v,col,true)}
