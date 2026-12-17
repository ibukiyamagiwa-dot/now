/* ===== 敵が出てくるときの音（T312） =====
   骨組みの出現（RIG.enter の長さ）のコマに合わせて鳴らす。どの音も、その敵の出現の動きの節目（着地・起き上がり・目が開く・構える）に置く。
   2024-01-26「効果音の指示」：その音が何を伝えるか（どこから来た・どれだけ重い・どんな性格か）から決める。
   2023-03-28「音はフィクション」：本物の音らしさより、その敵らしさを大げさに。
   2022-11-02：出現の音は「技」より小さく、足音・小さな動きの大きさにする（とどめや予兆を食わない）。
   コマの数字は、それぞれの骨組みの出現の表（js/24r-rig-*.js の *_ENTER）から取る */
const AP={
 /* 小さな部品：足音・ころがる石・羽ばたき・ぷにっ・金物のチン */
 step(v){noise(.05,.16*v,320,'lowpass');tone(150,.05,'triangle',.05*v,100)},
 gravel(v){noise(.09,.2*v,1400,'bandpass');setTimeout(()=>noise(.06,.14*v,2200,'bandpass'),45)},
 flap(v){noise(.07,.22*v,700,'bandpass');tone(260,.05,'triangle',.025*v,180)},
 plop(v,f){tone(f||260,.09,'sine',.09*v,(f||260)*2.2);noise(.05,.12*v,900,'lowpass')},
 chin(v,f){tone(f||3200,.05,'triangle',.04*v,(f||3200)*.96);tone((f||3200)*1.5,.08,'sine',.02*v)},
 land(v){tone(95,.12,'sine',.12*v,55);tone(210,.08,'triangle',.07*v,120);noise(.08,.25*v,380,'lowpass')},
 swoosh(d,v,a,b){sweep(d,.35*v,a,b,.9)},
 hum(f,d,v){tone(f,d,'triangle',.05*v,f*1.02);tone(f*2,d*.7,'sine',.025*v)}};
/* 敵ごとの出現の音：t は出現のコマ（1から）、n はその出現の長さ */
const APPEAR={
 /* 影の剣士・うそつきの影：床の影がすべってきて（0〜40）、立ち上がり（40〜58）、刃が鳴る */
 shade(t){if(t===2)AP.swoosh(.6,.8,300,1400);if(t===40){tone(180,.35,'sine',.05,360);noise(.3,.12,2600,'highpass')}if(t===58)SFX.chiri()},
 /* 居合：草履で歩み（16コマで一歩）、柄に手をかける（70）。鞘の中で鯉口が鳴る */
 samurai(t){if(t<48&&t%8===4)AP.step(.6);if(t===70){AP.chin(.9,2600);noise(.04,.12,4200,'highpass')}if(t===106)AP.step(.4)},
 /* 石なげ小鬼：上から落ちて（18で着地）、ひひっと笑う。おかしらは歩いてきて、にやりと笑う（68） */
 imp(t,n,e){const M=e&&e.key==='impM';if(!M){if(t===2)AP.swoosh(.3,.5,2200,700);if(t===18)AP.land(.8);if(t===42||t===48){tone(1300,.05,'square',.03,1700);tone(1900,.04,'square',.02,2400)}}
  else{if(t<56&&t%8===4)AP.step(.8);if(t===60)AP.gravel(.6);if(t===68||t===74){tone(820,.07,'square',.035,1150);tone(1240,.05,'square',.02,1600)}}},
 /* 夜のコウモリ：画面の外から急降下（0〜14）、羽ばたき、耳を立てて高く鳴く（57） */
 bat(t){if(t===1)AP.swoosh(.35,.8,3200,900);if(t===20||t===28||t===36||t===44)AP.flap(.7);if(t===57){tone(3600,.07,'triangle',.05,4600);setTimeout(()=>tone(4200,.06,'triangle',.035,5000),70)}},
 /* スライムの群れ：ずるずる寄ってきて（0〜30）、一匹ずつ起き上がる（ぷにっ。数だけ） */
 slime(t,n,e){if(t===4)noise(.5,.12,500,'lowpass');const k=(e&&e.swarm)||3;for(let i=0;i<k;i++)if(t===30+i*8)AP.plop(.8,220+i*40)},
 /* 金色のスライム：はねて来て（0・9・18・27・36で着地）、止まってきらりと光る（56） */
 gslime(t){const h=[1,10,19,28,37].indexOf(t);if(h>=0)SFX.pyoko(.6+h*.06,560+h*50)/* ぴょこ：近づくほど少し大きく高く（T355） */;if(t===56){AP.chin(.8,3600);setTimeout(()=>AP.chin(.6,4800),80)}},
 /* ばくだん岩：上から落ちて重く着地（16）、導火線に火がつく（40） */
 bomb(t){if(t===16){AP.land(1.1);AP.gravel(.7)}if(t===40){noise(.6,.1,5200,'highpass');tone(2400,.12,'square',.02,1800)}},
 /* 岩の巨人：がれきが集まり（18〜58 ごろごろ）、目に火がともり（66）、立ち上がる（84〜100）。ゆっくりの分だけ遅らせる */
 golem(t,n){const s=n/124,f=x=>Math.round(x*s);if(t>f(18)&&t<f(58)&&t%7===0)AP.gravel(.5+.5*(t/f(58)));if(t===f(58))AP.land(1);if(t===f(66))AP.hum(110,.6,1.2);if(t===f(84))SFX.step(1,4);if(t===f(100))SFX.step(3,4)},
 /* 鉄の守り手：床の下からせり上がり（26〜48 鉄がこすれる）、盾を構えて止まる（80） */
 armor(t){if(t===26){noise(.5,.14,1600,'bandpass');tone(300,.5,'sawtooth',.02,420)}if(t===80)SFX.block()},
 /* 毒キノコ：地面からぽんと生え（16〜44）、かさをふって胞子を出す（70） */
 shroom(t){if(t===16)tone(180,.2,'sine',.07,520);if(t===44)AP.plop(.8,520);if(t===70)noise(.35,.12,2400,'bandpass')},
 /* 牙の盗賊：縄で降りて着地（28）、ベルトのナイフを3回たしかめる（44・54・64） */
 thief(t){if(t===2)AP.swoosh(.4,.4,1800,600);if(t===28)AP.land(.8);if(t===44||t===54||t===64)AP.chin(.7,2800+(t-44)*20)},
 /* 突進イノシシ：走ってきて（0〜24 ひづめ）、急ブレーキ（24）、鼻を鳴らす。大イノシシはゆっくり歩き、鼻息を3回 */
 boar(t,n,e){const M=e&&e.key==='boarM';if(!M){if(t<24&&t%6===1)SFX.gallop(.3);if(t===24){noise(.25,.22,900,'bandpass');AP.gravel(.6)}if(t===40)SFX.snort()}
  else{if(t<60&&t%12===2)SFX.gallop(.5);if(t===62||t===76||t===88)SFX.snort();if(t===100)SFX.paw()}},
 /* からくり人形：背中の鍵が回り（キリキリ、0〜62）、ランプが順に点き、首がカクンと起きる（68）。大は二本の刃を打ち合わせる（106） */
 doll(t,n,e){const M=e&&e.key==='dollM';if(t<62&&t%5===0)tone(t%10?1700:2100,.025,'square',.025);if([30,38,46,54].includes(t))AP.chin(.5,1200+t*10);if(t===68){tone(620,.04,'square',.06);noise(.03,.2,3000,'highpass')}if(M&&t===106)SFX.clang(1)},
 /* 足音のゆうれい：すうっと寄り（0〜30）、のぞきこみ（44）、足音を1つ鳴らしてしまう（74）。大ゆうれいは鉄ぐつで降りてくる（58） */
 ghost(t,n,e){const B=e&&e.key==='ghostM';if(!B){if(t===2)SFX.whisper();if(t===44)tone(520,.25,'sine',.03,620);if(t===74)SFX.step(2,4)}else{if(t===24)SFX.whisper();if(t===58){SFX.thud(1);AP.chin(.6,900)}}},
 /* 黒い門番になる場面：くらやみが背中からのみ（24〜150 低いうなり）、目が3つ順に開く（174・182・190） */
 gateK(t){if(t===24)tone(70,2.6,'sawtooth',.05,55);if(t===24)tone(140,2.4,'triangle',.03,110);if(t===150)SFX.maw();if(t===174||t===182||t===190)tone(t===190?660:520,.12,'triangle',.05,t===190?700:540)},
 /* くらやみの竜：闇から形が溶けて（0〜20）、のぼってきて（20〜108 地鳴り）、目が3つ開く（110・120・132） */
 dragon(t){if(t===4)tone(60,1.8,'sawtooth',.05,45);if(t===20)noise(1.6,.16,240,'lowpass');if(t===60)noise(1.2,.14,300,'lowpass');if(t===110||t===120||t===132)SFX.gong(t===132?2:t===120?1:0)},
 /* 三つ首：裂け目を押し広げ（84〜96 ばきっ）、這い出て（124〜226）、首が3本もたげる（246） */
 hydra(t,n){const c=t+(280-n);if(c===84)noise(.6,.14,500,'lowpass');if(c===96)SFX.crack();if(c===124||c===186||c===206||c===226)SFX.thud(0);if(c===246){SFX.roar()}}};
/* 名前の揺れ（M・B のつく変わり種）を本体の音へ寄せる */
const APPEAR_KEY={shadeM:'shade',samuraiM:'samurai',impM:'imp',boarM:'boar',dollM:'doll',ghostM:'ghost',beast:'thief'};
function appearSfx(e,t,n){if(!AC||!e)return;const k=APPEAR_KEY[e.key]||e.key,f=APPEAR[k]||APPEAR[(e.key||'').replace(/[A-Z].*$/,'')];if(f)f(t,n,e)}
/* 門番の登場（大ボスの暗転の中、72コマで二本の剣を打ち合わせる） */
function appearBin(e,t){if(!AC||!e)return;if(e.key==='samuraiB'){if(t===30||t===38||t===46)AP.step(.6);if(t===72){SFX.clang(2);AP.chin(1,4200)}}}
/* 金色のスライムの撃破と逃げの音（T355）。骨組みの姿勢（js/24r-rig-slime.js の gsPose）が、その動きの時刻 t と節目の時刻を渡す。
   前に渡された t から今の t までに節目を越えたら鳴らす（絵が1コマ飛んでも鳴らしもらさない。止めている間は t が進まないので鳴らない） */
function gsSnd(R,kind,t,at){const m=R.snd||(R.snd={}),p=m[kind];m[kind]=t;if(p==null||t<=p)return;const hit=x=>p<x&&x<=t;
 if(kind==='down'){if(hit(at[0]))SFX.gsDrop();if(hit(at[1]))SFX.gsGet()}
 else if(kind==='flee')at.forEach((x,i)=>{if(hit(x))SFX.pyoko(.75-i*.17,700-i*35)})/* 跳ねて去る：遠ざかるほど小さく、少し低く */}
