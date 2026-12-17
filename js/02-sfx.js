/* ===== 音（WebAudioで合成） ===== */
let AC=null;
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume().catch(()=>{});return AC}
function master(){if(!AC._m){AC._m=AC.createGain();AC._m.connect(AC.destination)}AC._m.gain.value=CFG.vol/10;return AC._m}
function tone(f,d,type,v,f2){const a=AC;if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type=type||'square';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(master());o.start(t);o.stop(t+d+.02)}
function sweep(d,v,f0,f1,q){const a=AC;if(!a)return;const n=Math.max(1,a.sampleRate*d|0),b=a.createBuffer(1,n,a.sampleRate),ch=b.getChannelData(0);for(let i=0;i<n;i++)ch[i]=(Math.random()*2-1)*(1-i/n)**1.5;const s=a.createBufferSource();s.buffer=b;const fl=a.createBiquadFilter();fl.type='bandpass';fl.Q.value=q||1;const t=a.currentTime;fl.frequency.setValueAtTime(f0,t);fl.frequency.exponentialRampToValueAtTime(f1,t+d);const g=a.createGain();g.gain.value=v;s.connect(fl).connect(g).connect(master());s.start()}
function noise(d,v,fq,type){const a=AC;if(!a)return;const n=Math.max(1,a.sampleRate*d|0),b=a.createBuffer(1,n,a.sampleRate),ch=b.getChannelData(0);for(let i=0;i<n;i++)ch[i]=(Math.random()*2-1)*(1-i/n)**2;const s=a.createBufferSource();s.buffer=b;const fl=a.createBiquadFilter();fl.type=type||'bandpass';fl.frequency.value=fq||2000;const g=a.createGain();g.gain.value=v||.2;s.connect(fl).connect(g).connect(master());s.start()}
/* ゲームの時間で遅らせて鳴らす音（T349）。setTimeout は実時間なので、止め（デバッグの「止める」）や処理落ちでゲームとずれる。tick() が1Fごとに進める */
const SFXQ=[];function sfxAt(f,fn){SFXQ.push({f:Math.max(1,f|0),fn})}
function sfxTick(){for(let i=SFXQ.length;i--;)if(--SFXQ[i].f<=0){const q=SFXQ.splice(i,1)[0];try{q.fn()}catch(_){}}}
const SFX={
 cue(){tone(2600,.07,'triangle',.1)},
 /* 予告の連撃の予告：赤い騎士は籠手のギュッ（握り直し）、本気は鍔のチリ */
 gyu(){noise(.07,.16,420,'lowpass');tone(170,.07,'sawtooth',.035,120)},
 chiri(){tone(3800,.04,'triangle',.035,4200);setTimeout(()=>tone(4700,.03,'triangle',.02),40)},
 ready(){tone(520,.08,'square',.06);setTimeout(()=>tone(780,.12,'square',.06),110)},
 ui(){tone(1500,.025,'square',.035);tone(2200,.02,'triangle',.02)},
 back(){tone(1300,.03,'square',.03);setTimeout(()=>tone(900,.04,'triangle',.03),35)},/* もどる（T313）：ui より低く、下がる2音 */
 rallyCue(){tone(1600,.1,'triangle',.1,2400);tone(3200,.16,'sine',.064,3000)},
 rallyStart(){SFX.metal();tone(220,.3,'square',.06,330);setTimeout(()=>tone(440,.4,'triangle',.06,660),120);noise(.2,.3,2500,'highpass')},
 /* 光らない核の拍のドクン（T247）：前の heart は60Hzの正弦で、スマホのスピーカーではほとんど聞こえず、二つ目の音が180ms後（約11F）で次の拍とまぎれた。
    スマホでも聞こえる高さの三角波と低いこもった音にし、ド・クンを近づけて一拍に一つのまとまりにする。n は何拍目か（0〜2。少しずつ強く） */
 dokun(n){const v=1+.25*(n||0);noise(.07,.2*v,300,'lowpass');tone(150,.1,'triangle',.11*v,80);setTimeout(()=>{noise(.05,.12*v,260,'lowpass');tone(120,.08,'triangle',.07*v,70)},75)},
 /* 60〜90Hz の低い音は、スマホのスピーカーではほとんど鳴らない（T267。総点検 7-1）。ドクン（T247）と同じく、聞こえる高さの三角波（もとの約2〜3倍）とこもった音を重ねる。もとの低い音は残す */
 heart(){const k=dk();tone(60,.12,'sine',.18*k,45);tone(150,.09,'triangle',.08*k,95);noise(.06,.12*k,320,'lowpass');setTimeout(()=>{tone(55,.1,'sine',.14*k,40);tone(135,.07,'triangle',.06*k,85)},180)},
 grind(){const k=dk();noise(.3,.18*k,2600,'bandpass');tone(900,.3,'sawtooth',.02*k,700)},
 clang(n){tone(1800+n*260,.09,'square',.05,1500+n*200);tone(3600+n*300,.18,'triangle',.04,3300);noise(.05,.25,5000,'highpass')},
 wet(){const k=dk();noise(.18,.22*k,700,'lowpass');tone(140,.22,'sine',.09*k,70)},
 crack(){noise(.12,.38,3000,'highpass');tone(900,.08,'square',.04,300);setTimeout(()=>noise(.25,.22,1200),60)},
 maw(){const k=dk();tone(90,.35,'sawtooth',.08*k,55);noise(.3,.25*k,500,'lowpass')},
 kengeki(){SFX.iai();noise(.18,.2,6500,'highpass');tone(1700,.45,'square',.015,1100);setTimeout(()=>{tone(2600,.5,'triangle',.07,2400);tone(3900,.7,'sine',.05,3700)},120);setTimeout(()=>tone(5200,.8,'sine',.04,5000),260)},
 /* 数える合図（T379）：遅れて来る技の最初の合図。予兆のキラッ（2600Hz の三角波）より低い、丸い鐘のポーン（sine で、予兆の三角波とも、フェイントの下がる三角波 900Hz とも分ける。少し長く響かせて「数え始め」にする）。赤（重い）はこもった低い音を重ねる */
 cueCount(red){tone(1560,.18,'sine',.1);tone(780,.22,'sine',.07);if(red)tone(260,.18,'sawtooth',.05,200)},
 cueFake(){tone(900,.09,'triangle',.07,700)},
 roar(){tone(110,.6,'sawtooth',.12,60);tone(165,.5,'square',.05,80);noise(.5,.3,500)},
 thud(n){tone(70+n*12,.18,'sine',.16,45);tone(175+n*30,.12,'triangle',.08,110);noise(.08,.18,300);noise(.06,.1,900)},
 stab(){sweep(.06,.35,7000,2500,2);tone(1400,.03,'square',.03)},
 breath(){sweep(.4,.5,800,3000,.8);noise(.35,.25,1200)},
 paw(){noise(.06,.2,900,'lowpass')},
 snort(){noise(.18,.35,600,'bandpass');tone(140,.14,'sawtooth',.05,90)},
 gallop(k){tone(80,.06,'sine',.08+.12*k,60);noise(.05,.15+.3*k,400,'lowpass');noise(.03,.17+.3*k,1500,'bandpass')},/* 蹄：足音と同じく、スマホで聞こえる帯域の打ちを重ねる */
 gong(n){tone(70+n*14,.32,'sine',.2,55+n*10);tone(140+n*28,.18,'triangle',.06,110);tone(210+n*42,.22,'triangle',.07,170+n*30);noise(.12,.25,260,'lowpass')},
 step(n,N){const u=(n+1)/(N||4);noise(.07,.18+.5*u,300+n*60,'lowpass');tone(90+n*8,.07,'sine',.08+.06*u,60);tone(225+n*20,.06,'triangle',.04+.04*u,150);noise(.035,.24+.26*u,1300+n*120,'bandpass')},/* 足音：低いドンはスマホのスピーカーでほとんど鳴らないので、靴底が床をこする短い音（1.3kHz あたり）を重ねる（bgm タスク） */
 tick(n,N){if(N&&n===N-1){tone(2400,.12,'triangle',.08,2300);tone(1200,.08,'square',.04)}else{tone(n%2?1250:1600,.035,'square',.06);noise(.02,.2,5000,'highpass')}},
 kiri(){tone(900,.05,'square',.05,1400);noise(.06,.22,3200,'highpass');setTimeout(()=>tone(1800,.08,'triangle',.06,2200),40)},
 whisper(){const k=dk()*.5;noise(.32,.22*k,4200,'highpass');tone(220,.3,'sine',.04*k,180);tone(660,.2,'triangle',.025*k,520)},
 whistle(n){tone(1500-n*260,.09,'sine',.07,1300-n*260);noise(.04,.12,3000,'highpass')},
 ping(n){tone(2200+n*180,.12,'sine',.07,2600+n*180);tone(4400,.05,'sine',.02)},
 eye(n){const f=[330,392,494][n%3]||392;tone(f*.75,.16,'triangle',.08,f);tone(f*1.5,.05,'sine',.02);noise(.06,.08,800,'lowpass')},
 toss(){sweep(.18,.25,600,2200,.9)},
 fall(){sweep(.2,.25,2600,500,1.2)},
 rattle(n){noise(.05,.18,2400+n*500,'highpass');tone(820+n*180,.05,'square',.03);tone(410+n*90,.04,'triangle',.02)},
 charge(n){tone(160+n*90,.22,'sawtooth',.07,320+n*180);noise(.14,.2,700+n*300,'lowpass')},
 holdTick(n){tone(1300+n*260,.05,'triangle',.06);tone(650+n*130,.04,'square',.02)},
 whoosh(){sweep(.26,.5,500,2600,1.1);tone(150,.24,'sawtooth',.05,70)},
 rock(){noise(.12,.3,700);tone(95,.14,'square',.07,55)},
 goo(){tone(340,.13,'sine',.11,110);tone(170,.1,'triangle',.05,90)},
 /* ギギッ：ぜんまいがつっかえる音。0＝数え直しの構えの小さなつっかえ、1＝ランプが全部消えるとき */
 gigi(big){if(big){tone(210,.07,'sawtooth',.07,140);noise(.07,.18,900);setTimeout(()=>{tone(190,.1,'sawtooth',.08,110);noise(.1,.22,700)},80)}else{tone(240,.03,'sawtooth',.03,180);noise(.03,.08,1100)}},
 /* 金色のスライム「澄んだ金の子」（T355）。どれも丸い sine の音で、予兆（2600Hz の三角波）と高さも音色も分ける。足音・小さな動きの大きさ（2022-11-02） */
 pyoko(v,f){v=v??1;f=f>100?f:640;tone(f,.07,'sine',.09*v,f*1.9);tone(f*2,.04,'sine',.025*v,f*3.2)},/* ぴょこ：跳ねる。下から上へ上がる短い音 */
 gsDrop(){tone(330,.13,'sine',.08,560);tone(560,.1,'sine',.035,300);noise(.05,.06,700,'lowpass')},/* ぷるっ：体から薬のしずくが出る */
 gsGet(){tone(1047,.08,'sine',.06);tone(1568,.16,'sine',.05);tone(2093,.12,'sine',.018);noise(.04,.05,900,'lowpass')},/* しずくが主人公の手もとに届く：ド・ソ・ドを重ねた明るい短い音（勝ちの曲のニ長調に寄せず、ひびきだけ明るく） */
 kotsu(){tone(520,.04,'triangle',.05,380);noise(.03,.1,1400,'lowpass')},
 /* 鉄ぐつの足音（?new の鉄ぐつの大ゆうれい。T165）：低い鉄の硬い音。n＝何歩目、N＝歩数。tap＝消える前にその場で踏む（小さめ） */
 creak(n,N){const v=.7+.3*(n+1)/(N||2);tone(240+n*60,.13,'sawtooth',.06*v,360+n*80);noise(.09,.3*v,1300+n*250,'bandpass');tone(120+n*20,.1,'square',.05*v,80)},/* 鉄ぐつのきしみ（T238）：ギギッと上がる音。床を打つ鉄の音（iron）と分け、拍ごとに一段高く */
 iron(n,N,tap){const v=tap?.5:.6+.4*(n+1)/(N||4);tone(170+n*12,.07,'square',.05*v,95);noise(.05,.22*v,1600+n*90,'bandpass');tone(880,.05,'triangle',.025*v,620)},
 metal(){tone(2300,.06,'square',.045);tone(3300,.12,'triangle',.04,2900)},
 iai(){tone(3400,.3,'triangle',.06,2600);tone(1700,.45,'square',.034,1100);noise(.18,.4,6500,'highpass');tone(70,.5,'sine',.2,35);setTimeout(()=>tone(4200,.6,'sine',.05,4000),90)},
 /* パリィ：続くたびに半音ずつ上げる（T349。画面の点滅を減らした T347 のぶん、手ごたえを音で返す）。n＝この前までの連続の数 */
 parry(n){const k=n>0?Math.min(n|0,P.sndParryMax):0,r=k?2**(k*P.sndParryUp/12):1,v=1+k*(k?P.sndParryVol:0);tone(1900*r,.2,'square',.12*v,1100*r);tone(2900*r,.3,'triangle',.09*v);noise(.12,.5*v,5200*Math.min(r,1.3),'highpass')},
 just(){tone(800,.14,'sine',.2,1700);tone(1600,.1,'triangle',.08,3200);noise(.08,.24,3500)},
 guard(){tone(150,.12,'square',.14,80);noise(.09,.3,700,'lowpass');noise(.05,.18,1500)},
 hit(){noise(.2,.8,650);tone(230,.2,'sawtooth',.16,80);noise(.06,.35,2400)},
 slash(){sweep(.1,.45,6000,1800,1.4);tone(2600,.05,'triangle',.03)},
 early(){tone(260,.06,'square',.06)},
 magic(lv){tone(500,.32,'triangle',.1,1500);noise(.28,.12,4200);if(lv>=2)tone(250,.4,'sawtooth',.1,800);if(lv>=3){noise(.6,.45,600,'lowpass');tone(120,.6,'square',.12,40)}},
 glint(){tone(2200,.05,'triangle',.06)},
 full(){tone(880,.08,'square',.07);setTimeout(()=>tone(1320,.14,'square',.07),70)},
 heal(){tone(660,.1,'sine',.1);setTimeout(()=>tone(990,.16,'sine',.1),90)},
 brk(){tone(160,.45,'sawtooth',.18,55);noise(.35,.5,1100);tone(1100,.12,'square',.04,500)},
 win(){[587,740,880,1175].forEach((f,i)=>setTimeout(()=>tone(f,.16,'square',.07),i*100))},
 lose(){tone(300,.6,'sawtooth',.1,70)},
 ko(){noise(.5,.8,300,'lowpass');tone(110,.8,'sawtooth',.26,28);tone(1600,.35,'square',.12,400);noise(.25,.6,6500,'highpass');noise(.3,.35,1200)},
 /* T320 決め：低い響きと、長く残る高い鈴の音（「決まったあーー」） */
 kime(){noise(.7,.6,180,'lowpass');noise(.16,.45,5200,'highpass');tone(52,1.3,'sine',.28,36);tone(1318,1.9,'triangle',.06);tone(1976,1.6,'sine',.04);setTimeout(()=>tone(2637,1.3,'sine',.026),45)},
 boom(){noise(.35,.5,500,'lowpass');tone(70,.4,'square',.14,30);tone(180,.3,'triangle',.09,70)},
 slice(){tone(3200,.25,'square',.06,500);noise(.2,.34,7000,'highpass');noise(.4,.26,900)},
 miss(){tone(160,.16,'square',.1,90);noise(.1,.25,500,'lowpass')},
 /* くらやみのまほう（T111）：吸う「スゥ…」（逆回しの残響）・ひび「ピシ」・門「ギ」・柱「ゴォ」・弾いて光が戻る（まほうを唱える音を短く） */
 dmSuck(){for(let i=0;i<6;i++)setTimeout(()=>noise(.09,.015+i*.012,300+i*140,'bandpass'),i*70)},
 dmCrack(){noise(.04,.12,3000,'highpass');tone(1900,.03,'square',.03,900)},
 dmOpen(){tone(90,.22,'sawtooth',.05,140);noise(.18,.05,500,'lowpass')},
 dmPillar(){noise(.5,.16,180,'lowpass');tone(55,.45,'sawtooth',.06,40)},
 dmKin(){tone(2400,.09,'triangle',.05,2200)},dmBack(){tone(700,.12,'triangle',.07,1500);setTimeout(()=>tone(1400,.1,'triangle',.04,1800),60)},
 cast(lv){tone(400+lv*150,.25,'triangle',.07,900+lv*300);if(lv>=3)tone(200,.5,'sine',.08,400)},
 fire(){noise(.3,.5,900);tone(180,.25,'sawtooth',.1,70)},
 /* まほう（T083。資料集 chars/hero.md）：ひかり＝高く澄んだ「キン」／かみなり＝「バリッ」のあと5F遅れて低い雷鳴／ほのお＝門が開く低い響き、当たりの重い「ドン」と炎のうなり（当たりの音をいちばん大きく） */
 light(){tone(1568,.22,'triangle',.08,2093);tone(3136,.14,'sine',.04);noise(.06,.18,6000,'highpass')},
 thunder(){noise(.18,.42,3000,'highpass');tone(140,.12,'square',.06,60);setTimeout(()=>{noise(.55,.5,380,'lowpass');tone(70,.6,'square',.1,35)},83)},
 gateHum(){tone(55,.7,'sine',.1,48);noise(.7,.18,300,'lowpass')},
 blaze(){noise(.35,.7,500,'lowpass');tone(60,.5,'square',.16,28);noise(.9,.35,1400)},
 holy(){[523,659,784,1046,1318].forEach((f,i)=>setTimeout(()=>tone(f,.7,'triangle',.06),i*45));noise(.8,.5,500,'lowpass');tone(60,1,'sawtooth',.16,25)},
 block(){tone(2400,.08,'square',.07,1800);noise(.06,.3,3500,'highpass')},
 cueRed(){tone(1200,.08,'square',.1,1800);tone(600,.12,'sawtooth',.07)},
 poison(){tone(300,.15,'triangle',.06,200)},
 rage(){tone(90,.6,'sawtooth',.16,50);noise(.5,.4,400,'lowpass')},
 accept(c){tone(c?2600:1900,.05,'square',.06)},
 chase(){sweep(.14,.55,5200,1200,1.2);noise(.04,.3,3000,'highpass');tone(2900,.1,'sine',.04)},
 crit(){noise(.02,.6,4000,'highpass');sweep(.22,.75,7500,650,1.1);sweep(.12,.35,2600,500,2);tone(110,.16,'sine',.16,45);tone(2900,.16,'sine',.05);tone(4350,.11,'sine',.035)},
 praise(n){[784,988,1175,1568].slice(0,Math.min(4,n)).forEach((f,i)=>setTimeout(()=>tone(f,.12,'square',.06),i*60))},
 shatter(){noise(.7,.85,900);tone(60,1,'sawtooth',.2,25);tone(120,.6,'sawtooth',.06,50);noise(.3,.4,5000,'highpass')}
};
/* 予兆の音（タイミングの合図）が鳴った直後は、飾りの音を下げる */
let DUCK=0;function dk(){return AC&&AC.currentTime<DUCK?.3:1}
/* 曲（BGM）を下げる合図の音（bgm タスク。Ibuki「予兆や足音など パリィタイミングに関わるような音が埋もれてはいけない」）：
   予兆の音だけでなく、足音・拍・刻み・予告の連撃の予告など、押す時刻を読むための音も、鳴ったら曲を一瞬下げる（2022-11-02「重要度で効果音のバランスを取る」）。
   SFX_TIMING の名前は tests/music.mjs が「曲より前に聞こえるか」を測る */
/* 予兆の音（cue・cueRed・cueFake・rallyCue）は約+3dB、足音・蹄のスマホで聞こえる打ちは約+4dB 上げた（2026-12-17 Ibuki「足音予兆をもう少し聞こえやすくして欲しい」。同時に BGM の基準を .3→.2）。どれもガード・パリィの手応えの音より小さいまま（2022-11-02「重要度で効果音のバランスを取る」） */
const SFX_TIMING=['cue','cueRed','cueFake','cueCount','rallyCue','step','gallop','paw','snort','iron','creak','kotsu','tick','holdTick','rattle','whistle','ping','eye','gigi','gyu','chiri','kiri','glint','dokun'];
for(const k of SFX_TIMING){const f=SFX[k];if(f)SFX[k]=function(...a){if(AC){DUCK=AC.currentTime+.35;if(typeof musCueNow==='function')try{musCueNow()}catch(_){}}return f.apply(SFX,a)}}

