/* ===== とどめ：止めて、寄って、砕く（ボスは連鎖爆発のあとで砕く） ===== */
function contactPt(){const e=G.en;if(e._cp)return e._cp;
 const img=eSpr(e,'n'),w=img.width,h=img.height,d=img.getContext('2d').getImageData(0,0,w,h).data,y0=Math.floor(h*.35),y1=Math.floor(h*.85);
 let fx=-1;outer:for(let i=0;i<w;i++)for(let y=y0;y<=y1;y++)if(d[(y*w+i)*4+3]>128){fx=i;break outer}
 /* 絵がまだ空（出現の途中など）のときは覚えない。赤い騎士は出現の途中で覚えて、主人公が画面の左の外へ斬りかかって消えていた（2026-12-14 Ibuki の知らせ） */const tmp=fx<0||G.state==='enter';if(fx<0)fx=w>>1;
 const SC=e.sc||1,px=EX-((w*SC)>>1)+fx*SC+1,py=FLOOR-Math.round(h*SC*.5)-(e.fly||0),ac=Math.asin(Math.max(-.55,Math.min(.55,(py-(FLOOR-10))/15)));
 const cp={x:px,y:py,ac,hx:px-6-Math.round(15*Math.cos(ac))};if(!tmp)e._cp=cp;return cp}
const lungeD=()=>contactPt().hx-HX;
function heroX(){let x=HX+Math.round(rallyW()*8);const k=G.hpose?G.hpose.k:'idle';x+=Math.round(lungeK(G.act)*lungeD());if(k==='dodge')x-=11;if(k==='hit')x-=3;if(k==='parry')x+=2;x+=hvX();return x}
/* ?new で自前の撃破（倒れる・ひざをつく・崩れる）を持つ敵。長いヒットストップ・白黒の点滅・ボスの連鎖爆発・体の上の「撃破！」が、撃破の動きを隠していた（2026-12-14 Ibuki の知らせ）。門のぬしたち（cine）の運びは lordKoStep */
function ownKo(e){return!!(e&&RIG.on(e)&&(RIG.down(e)||(e.boss&&RIG.keep(e))))}
/* 「撃破！」「たおした！」の高さ：自前の撃破を持つ敵は、体に重ねず頭の上に出す */
function koTxtY(e,parry){const d=FLOOR-(parry?20:46);if(!ownKo(e))return d;const img=eSpr(e,'n'),w=img.width,h=img.height,a=img.getContext('2d').getImageData(0,0,w,h).data;let top=h;for(let y=0;y<h&&top===h;y++)for(let x=0;x<w;x++)if(a[(y*w+x)*4+3]>128){top=y;break}const SC=RIG.nat(e)?1:(e.sc||1);return Math.max(14,Math.min(d,Math.round(FLOOR-RIG.dy(e)-(h-top)*SC)-8))}
function koSlowLen(){if(G.ko&&ownKo(G.en))return P.koOwnSlowF;return!G.ko?P.koSlowF:G.ko.boss?Math.max(P.koSlowF,45):G.ko.parry?Math.round(P.koSlowF*.6):P.koSlowF}
function koZoomEnd(){const k=G.ko;return Math.max(koSlowLen(),k.boss?48:k.parry?16:6)}
function ko(parry,quiet){
 if(G.en&&G.en.phases===2&&!G.en.p2){md3P1(G.en)/* 3枚目のマス（T378） */;return lordPhase2(quiet)}
 const e=G.en,b=!!e.boss,p=enemyPose();mdKo(e);
 const ex=G.ex!=null?Math.round(G.ex):e.kind==='boar'?boarX():Math.round(ENX(e)+p.lean*5-p.lunge*lungeDist(e)-p.twitch*6),hx=heroX();
 G.strikes.forEach(x=>x.done=true);G.state='ko';tipCut();G.t=0;e.hurt=0;e.broken=0;
 const l0=Math.min(hx,ex)-26,r0=Math.max(hx,ex)+34;let z=S;for(let zz=S+P.koZoom;zz>S;zz--){if(960/zz>=r0-l0+8){z=zz;break}}
 G.stop=quiet?P.stopKoQuietF:b?P.stopBossF:e.mid&&!parry?Math.round(P.stopKoF*P.stopKoMidMul):parry?Math.round(P.stopKoF*P.stopKoParryMul):P.stopKoF;
 const own=ownKo(e);if(own)G.stop=quiet?Math.min(G.stop,P.stopOwnKoF):b?P.stopOwnBossF:P.stopOwnKoF;
 G.ko={boss:b,parry:!!parry,shattered:false,sliced:false,ex,stop0:G.stop,cam:{z,fx:(l0+r0)/2,fy:FLOOR-22}};
 /* T320 決め：体を残すボスのとどめは、やられの動きに入る前に一拍止めて、白→金・一閃・波紋・集中線と響く音で「決まった」を見せる（桜井 2022-08-24「大事なところはストップ!」のボスストップ）。やられの動きとは時間を分けて重ねない（2026-12-14） */
 const kime=own&&b&&!quiet;if(kime){G.ko.kime=1;G.ko.ky=Math.round((FLOOR+koTxtY(e,false))/2);G.ko.ka=parry?-.2:-.34}
 const f=[];
 if(parry){for(let i=0;i<(b?5:2);i++)f.push('#ffffff','#7fe3ff','#000000')}
 else for(let i=0;i<(b?8:5);i++){const cc=i%2?'#000000':'#ffffff';f.push(cc,cc)}
 if(kime){shake(P.kimeShake);SFX.ko();SFX.kime()}else if(!quiet){flash(own?(parry?['#ffffff','#7fe3ff']:['#ffffff']):f);shake(P.koShake*.4);SFX.ko()}if(parry)SFX.parry();
 G.txt=G.txt.filter(t=>t.big&&t.s!=='パリィ！');
 msg(quiet?`打ち返しで${e.name}を倒した！`:parry?`見切った！ ${e.name}を返し斬りで倒した！`:b?`${e.name}をたおした！`:`${e.name}を倒した！`);
}
function sliceGeo(w,h,x0,y0){/* 斬る線は体の幅で引く（?new の竜はキャンバスが主人公の足元まで広いので、体のある所だけ。RIG.cut） */const c=G.en&&RIG.cut(G.en);if(c){x0+=c.l;w=c.w}return{ax:x0-6,ay:y0+h*.7,bx:x0+w+6,by:y0+h*.25}}
function sliceOff(){const k=Math.min(1,G.ko.sliceT/10);return{ux:Math.round(9*k),uy:-Math.round(5*k),lx:-Math.round(2*k),ly:0}}
function nudge(t){if(G.anim-(G.nudgeA??-99)<8)return;G.nudgeA=G.anim;tone(230,.035,'square',.035);ring(HX+8,FLOOR-16,3,9,8,'#7a6870');if(t)text(HX+8,FLOOR-40,t,'#bba9b0')}
function ring(x,y,r0,r1,life,col){G.rings.push({x,y,r0,r1,t:0,life,col})}
function boom(){
 const e=G.en,img=eSpr(e,'n'),x=G.ko.ex+(Math.random()-.5)*img.width*.8,y=FLOOR-Math.random()*img.height*.8;
 burst(x,y,'#ffd27a',18,1.8,2);burst(x,y,'#ffffff',8,2.6,1);ring(x,y,2,14,14,'#ffd27a');SFX.boom();shake(P.koShake*.5);flash(['#ffd27a']);
}
function shatter(){
 /* 骨組みで描くボス（門番・門のぬし。T088）は砕かない：体は残して、資料集の撃破で膝をつく・溶ける（ボスは爆散させない） */
 if(RIG.keep(G.en)){const K=G.ko,cx=K.ex,cy=FLOOR-24,ac2=K.parry?'#7fe3ff':'#e8c46a';if(ownKo(G.en)){/* 撃破の動きの最中なので、閃光とかけらで体を隠さない。輪と音と、頭の上の文字だけ */ring(cx,cy,2,36,22,ac2);SFX.shatter();shake(P.koShake*.5);text(K.ex,koTxtY(G.en,K.parry),K.boss?'たおした！':'撃破！','#e8c46a',true);return}burst(cx,cy,'#ffffff',16,2.4,2);burst(cx,cy,ac2,12,1.8,2);ring(cx,cy,2,36,22,ac2);SFX.shatter();shake(P.koShake);flash(['#ffffff','#ffffff',ac2]);text(K.ex,FLOOR-(K.parry?20:46),K.boss?'たおした！':'撃破！','#e8c46a',true);return}
 const e=G.en,K=G.ko,img=eSpr(e,'n'),w=img.width,h=img.height,x0=K.ex-(w>>1),y0=FLOOR-h,cx=K.ex,cy=FLOOR-h/2;
 const d=img.getContext('2d').getImageData(0,0,w,h).data,sg=sliceGeo(w,h,x0,y0),so=K.sliced?sliceOff():null;
 for(let by=0;by<h;by+=2)for(let bx=0;bx<w;bx+=2){const i=(by*w+bx)*4;if(d[i+3]<128)continue;
  let ox=0,oy=0,up=false;if(so){const X=x0+bx,yl=sg.ay+(sg.by-sg.ay)*(X-sg.ax)/(sg.bx-sg.ax);up=y0+by<yl;ox=up?so.ux:so.lx;oy=up?so.uy:so.ly}
  G.pts.push({x:x0+bx+ox,y:y0+by+oy,vx:(bx-w/2)*.07+(Math.random()-.5)*.9,vy:-1.1-Math.random()*1.6+(by-h/2)*.02-(up?.8:0),t:0,life:70+Math.random()*50,col:`rgb(${d[i]},${d[i+1]},${d[i+2]})`,sz:2,drag:.985,g:.06,bounce:true})}
 const ac2=K.parry?'#7fe3ff':'#e8c46a';
 burst(cx,cy,'#ffffff',24,3,2);burst(cx,cy,ac2,20,2.2,2);
 ring(cx,cy,3,60,22,'#ffffff');ring(cx,cy,2,36,30,ac2);
 G.ko.shattered=true;SFX.shatter();shake(P.koShake);flash(['#ffffff','#ffffff',ac2]);
 text(K.ex,FLOOR-(K.parry?20:46),G.ko.boss?'たおした！':'撃破！','#e8c46a',true);
}
function slice(){
 const K=G.ko,e=G.en,img=eSpr(e,'n'),cy=FLOOR-img.height/2;
 K.sliced=true;K.sliceT=0;SFX.slice();shake(P.koShake*.7);flash(['#ffffff','#7fe3ff']);
 burst(K.ex,cy,'#bff4ff',22,2.6,1);ring(K.ex,cy,2,28,16,'#7fe3ff');text(K.ex-6,FLOOR-36,'返し斬り！','#7fe3ff',true);
}
/* 自前の撃破（RIG.down）が始まってからのフレーム。win() で G.t が0に戻っても、撃破の続きとして数え続ける（T126：戻すと撃破の頭の姿と閃光が勝ちの画面で出なおした） */
function koDownD(){const K=G.ko;if(!K||K.down0==null)return null;return G.state==='ko'?G.t-K.down0:(K.downEnd||0)+G.t}
function koStep(){
 const K=G.ko;G.t++;if(K.sliced)K.sliceT++;
 if(G.act&&G.t>koZoomEnd()){if(G.act.t<30)G.act.t++;else G.act=null}
 if(K.parry&&G.t===1)slice();
 if(G.en.kind==='lord'&&G.en.cine)return lordKoStep(K);
 if(K.boss){const own=ownKo(G.en);/* 自前の撃破を持つボスは連鎖爆発をやめ、撃破の動きが終わるまで勝ちの画面を待つ */if(!own&&((!K.parry&&G.t===1)||G.t===10||G.t===20||G.t===30))boom();if(G.t===42)shatter();if(G.t>=(own?Math.max(120,RIG.koLen(G.en)):120))win()}
 else if(RIG.down(G.en)){/* ?new の影：砕かずに、資料集の撃破（倒れて、尾をたどって画面の外へ）。閃光とかけらと残煙は RIG.koFx */const D=RIG.down(G.en),s0=K.parry?12:1;if(G.t===s0)K.down0=s0;const d=G.t-s0;
  if(D.ret&&d===D.ret.at&&D.ret.v>0){gain(D.ret.v);G.en.stolenMk=0}/* 牙の盗賊：盗まれた見切りが戻る（T146） */
  if(d===D.flash){SFX.shatter();shake(P.koShake);text(K.ex+(D.x||0)/* 札の場所のずれ（スライムの群れは最後に倒した一匹。T163） */,koTxtY(G.en,K.parry),'撃破！','#e8c46a',true)}if(d>=D.len){K.downEnd=d;win()}}
 else{if(G.t===(K.parry?12:1))shatter();if(G.t>=(K.parry?50:50))win()}
}
function streakUp(x,y){G.streak++;const n=G.streak;if(G.mode==='run'||G.chal){G.maxStreak=Math.max(G.maxStreak||0,n);if(n>REC.bestChain){REC.bestChain=n;G.newChain=true;saveRec()}}if(n<2)return;
 const w=n>=5?'達人！':n>=3?'見事！':'';if(G.rally&&G.rally.on){if(w&&has('brk'))gain(P.mkStreak);return}text(x+4,y-8,`${n}連続！`,'#bff4ff');
 if(w){text(x,y-40,w,'#fff3b0',true);SFX.praise(n);if(has('brk'))gain(P.mkStreak);burst(x,y-20,'#fff3b0',14,1.6,1)}}
function confetti(){const cols=['#ff7b86','#ffd27a','#7fe3ff','#9dffc4','#c9a8ff','#ffffff'];for(let i=0;i<70;i++)G.pts.push({x:Math.random()*LW,y:-Math.random()*40,vx:(Math.random()-.5)*.5,vy:.25+Math.random()*.6,t:0,life:110+Math.random()*50,col:cols[i%cols.length],sz:Math.random()<.3?2:1,drag:1,g:.004})}
function praiseLine(){const b=G.bs;if(b.hurt===0)return'ノーダメージ！';if(b.parry>=4)return'見事な見切り！';if(b.parry>=2)return'いい受けだった！';return''}
function win(){
 if(G.mode==='tut')return tutClear();
 if(G.en&&G.en.phases===2&&!G.en.p2)return lordPhase2();
 if(!G.rp&&!REC.beatFallen&&(G.mode==='run'?G.order[G.bi]:G.pkey)==='fallen'){REC.beatFallen=1;saveRec();G.dojoNew=true;G.dojoTxt=1}
 recWin();
 const h=G.hero,hidH=G.mode==='run'&&(G.K===2||G.K===3)&&G.order[G.bi]==='dragon'&&!G.order.includes('hydra'),hidR=G.mode==='run'&&G.K>=4&&G.order[G.bi]==='lord'&&!G.order.includes('red')&&/[SA]/.test(battleRank(G.bs)),boss=!G.chal&&G.bi>=runLen()-1;/* ちょうせんの1戦は、たびの最後の戦でもクリアにしない（T373） *//* T322：覚悟2・3の竜も、まずクリアにする。クリアの画面のあとで亡骸がひきつり、三つ首へ進める（rift.next） *//* T318：門のぬしは、まずクリアにする。ランクSかAなら、クリアの画面のあとで門が揺らぎ、赤い騎士へ進める（rift） */const hole=G.mode==='run'&&G.order[G.bi]==='red'&&!G.order.includes('fallen');G.state=hole||boss?'clear':'win';G.t=0;G.csel=0;SFX.win();confetti();/* T319：赤い騎士を倒したら、まず「赤い騎士をたおした！」を見せ、つづけるで暗い穴を開く */
 if(G.en.gold){h.pot=Math.min(P.potCap,h.pot+1);gain(100);SFX.praise(5)}
 const rk=battleRank(G.bs);(G.ranks=G.ranks||[]).push(rk);
 if(G.en.mid&&G.mode==='run'){gain(100);let got='見切り+1段';if((rk==='S'||rk==='A')&&h.pot<P.potCap){h.pot++;got+='　薬+1'}G.midGot=got;SFX.praise(4)}if(rk==='S')SFX.praise(5);
 G.gotPot=false;if(rk==='S'&&h.pot<P.potCap){h.pot++;G.gotPot=true}
 /* 勝ちの字（T343）：大事な順に上から。ランクがいちばん大きく（桜井 2023-09-15「大事なものをより大きく」）、すぐ下にほめ言葉（2023-04-14「ほめてやれ！」）、次にごほうび */
 if(G.state!=='clear')winRow(`ランク ${rk}`,RANKC[rk],true,P.winRankBig)/* クリアでは、ランクは結果の画面で判を押す（T318）。帯の「クリア！」がいちばん大きい */;const pl=praiseLine();if(pl)winRow(pl,'#fff3b0',true);
 if(G.en.gold)winRow('ごほうび！ 薬+1 見切り+1段','#ffe878',true);if(G.midGot){winRow('中ボス撃破！ '+G.midGot,'#ffe878',true);G.midGot=null}
 if(G.gotPot)winRow('薬+1','#8dffb0');
 if(FEAT.unlocks){const sg=boss?3:1;META.soul+=sg;G.soulRun+=sg;saveMeta();winRow(`魂 +${sg}`,'#c9a8ff')}
 if(G.dojoTxt){winRow('れんしゅうに「打ち合い道場」が開いた','#c9a8ff');G.dojoTxt=0}
 if(hole)G.clr={red:true,extra:true,boss:G.en.name,K:G.Kmin,rank:rk,bs:Object.assign({},G.bs),chain:G.maxStreak||0};
 if(boss&&!hole){bookClear();if((hidR||hidH)&&!G.clr.extra)G.clr.rift={t:-1,next:hidH?'hydra':'red'}}
 else if(G.chal){if(G.en.key==='hydra'&&!REC.hydra){REC.hydra=1;saveRec()}msg(`${G.en.name}をたおした！ ランク ${rk}　── A で盤へもどる`)}
 else if(G.mode==='prac'){md2Prac();msg(`${G.en.name}をたおした！ ランク ${rk}　── A でもう一度（メニューで敵を変える）`)}
 else{const v=Math.max(0,Math.min(h.max-h.hp,P.winHeal+kNow().heal+RM2.heal));h.hp+=v;msg(`${G.en.name}をたおした！${v?` HP+${v}`:''}${G.gotPot?'　ランクSで薬+1':''}`)}
}
/* T318：同じ周で2回目のクリア（門のぬしのクリアのあと、赤い騎士・暗い穴・赤い門のぬしの先）は、記録を二重に数えない（extra） */
function bookClear(){const ex=!!G.booked,st=G.stats,tot=st.parry+st.just+st.guard+st.hit,pr=tot?st.parry/tot:0;let rr=runRank(G.ranks);const t=G.runT||0;
  const K=G.Kmin,kr=(REC.k=REC.k||{})[K]||{};rr=capRank(rr,1);
  G.clr={boss:EN[G.order[G.bi]].name,hydra:G.order[G.bi]==='hydra',K,rank:rr,time:t,pr,chain:G.maxStreak||0,newRank:!ex&&betterRank(rr,kr.rank),newTime:!ex&&(kr.time==null||t<kr.time),newChain:!ex&&!!G.newChain,extra:ex,noLose:!G.lost,retried:G.K>=3&&G.retries>0&&'SABC'[Math.min(3,G.K===5?P.ipRetryDrop:1)],first:!ex&&!REC.clears,firstK:!ex&&!kr.rank,unlock:!ex&&K<3&&!(REC.k[K])&&K>=1};
  if(G.order[G.bi]==='hydra')REC.hydra=1;if(!ex){REC.clears++;REC.k[K]={rank:G.clr.newRank?rr:kr.rank,time:G.clr.newTime?t:kr.time};if(betterRank(rr,REC.bestRank))REC.bestRank=rr;if(REC.bestTime==null||t<REC.bestTime)REC.bestTime=t;if(rr==='S')REC.ham=(REC.ham||0)+1;/* かなづち（T278） */recClear(K)}G.booked=1;saveRec();G.csel=0;msg(`${EN[G.order[G.bi]].name}をたおした！ ランク ${rr}　タイム ${fmtT(t)}`)}
function enterPick(){G.state='pick';G.t=0;G.opts=rollOpts();G.psel=0;msg('強化を1つ選ぶ（↑↓ で選んで A）')}
function choose(i){const u=G.opts[i];if(!u)return;u.apply();RM2.taken[u.id]=1;SFX.full();next();syncStats()}
function next(){G.fled=false;if(G.chal)return mdChBack();if(G.mode==='prac')return startPractice(G.pkey);G.hero.mk=Math.floor(G.hero.mk*P.mkCarry/100);startBattle(G.bi+1,false)}
function enterResult(won){G.state='result';G.t=0;G.won=won;G.learnedList=[];
 let n;while((n=nextSys())&&META.soul>=n.cost){META.soul-=n.cost;META.lv++;G.learnedList.push(n)}saveMeta();
 G.learnedList.forEach((x,i)=>setTimeout(()=>SFX.praise(4),450+i*380));if(G.learnedList.length)setTimeout(confetti,450);
 const m=nextSys();msg((G.learnedList.length?`覚えた技：${G.learnedList.map(x=>x.name).join('・')}`:'')+(m?`次の技${qn(m.name)}まで 魂 あと${m.cost-META.soul}`:'')+'A で次の周へ')}
function resultPress(){newRun()}


/* T325 とどめの色（クリアチェッカーでそろえた列の数で増える。16m-medal.js の MD_KC・REC.kc）：[あとの淡い光, 集中線, 輪, 一閃の外, 一閃の中]。
   決めの一拍は敵がやられたあとだけなので、見切りの光・かいふくの緑などの合図とは同じ時に出ない。虹は1Fごとに色相を回す */
const KC_PAL={gold:['#ffe7a0','255,250,230','255,214,110','255,200,90','255,246,214'],red:['#ffb8ac','255,236,232','255,100,84','240,64,56','255,220,212'],
 blue:['#b4daff','232,244,255','100,180,255','64,136,255','220,238,255'],green:['#bcf2c8','234,255,240','100,224,140','56,196,108','220,255,230'],violet:['#dcbcff','246,236,255','200,132,255','166,90,255','238,226,255']};
const kcHsl=(h,l)=>{const f=n=>{const k=(n+h/30)%12,a=Math.min(l,1-l);return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))))};return f(0)+','+f(8)+','+f(4)};
function kcPal(id,k){if(id!=='rainbow')return KC_PAL[id]||KC_PAL.gold;const h=(k*24)%360;return[`rgb(${kcHsl(h,.86)})`,kcHsl(h,.95),kcHsl((h+60)%360,.62),kcHsl(h,.56),kcHsl(h,.9)]}
const kcNow=()=>typeof mdKcCur==='function'?mdKcCur()[0]:'gold';
/* すがたの画面の見本：輪と一閃を小さく描く */
function kcSwatch(c,id){const p=kcPal(id,0);c.clearRect(0,0,64,60);c.fillStyle='#1c1018';c.fillRect(0,0,64,60);c.lineWidth=3;c.strokeStyle=`rgb(${p[2]})`;c.beginPath();c.arc(32,30,15,0,Math.PI*2);c.stroke();
 c.lineCap='butt';for(const [w,col] of [[9,`rgba(${p[3]},.7)`],[4,`rgb(${p[4]})`],[1.5,'#ffffff']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(4,54);c.lineTo(60,6);c.stroke()}}

/* T320 決めの一拍を画面の座標で描く（カメラの寄り・ゆれの上、字と閃光の下） */
function drawKime(c,cz){const K=G.ko;if(!K||!K.kime||G.state!=='ko'||G.stop<=0)return;
 const k=K.stop0-G.stop,L=K.stop0,fl=CFG.flash/100,z=cz.z,X=(K.ex-cz.x0)*z,Y=(K.ky-cz.y0)*z,W=P.kimeWhiteF,pc=kcPal(kcNow(),k);c.save();
 if(k<W){c.globalAlpha=(RM?.3:.78)*fl;c.fillStyle='#ffffff';c.fillRect(0,0,960,540)}
 else if(k<W+8){c.globalAlpha=(RM?.15:.42)*fl*(1-(k-W)/8);c.fillStyle=pc[0];c.fillRect(0,0,960,540)}
 c.globalAlpha=1;
 /* 集中線：はじめの6割だけ。2Fごとに少しずらしてふるえさせる */
 if(!RM&&k<L*.6){const n=30,sd=(k>>1)*7,a0=1-k/(L*.6);c.fillStyle=`rgba(${pc[1]},${(.38*a0).toFixed(3)})`;for(let i=0;i<n;i++){const j=((i*37+sd)%11)/11,an=i/n*Math.PI*2+j*.12,r0=150+j*90,r1=1150,dw=.012+j*.01;c.beginPath();c.moveTo(X+Math.cos(an)*r0,Y+Math.sin(an)*r0);c.lineTo(X+Math.cos(an-dw)*r1,Y+Math.sin(an-dw)*r1);c.lineTo(X+Math.cos(an+dw)*r1,Y+Math.sin(an+dw)*r1);c.closePath();c.fill()}}
 /* 波紋：金の輪と、5Fおくれて白の輪 */
 for(const [d,col,w0] of [[1,pc[2],12],[6,'255,255,255',7]]){const t=k-d;if(t<0)continue;const a=1-t/26;if(a<=0)continue;c.strokeStyle=`rgba(${col},${a.toFixed(3)})`;c.lineWidth=Math.max(1,w0*a);c.beginPath();c.arc(X,Y,24+t*(RM?14:28),0,Math.PI*2);c.stroke()}
 /* 一閃：左下から右上へ画面を横切り、伸びきったら細くなって消える */
 const S1=P.kimeSlashF,dx=Math.cos(K.ka),dy=Math.sin(K.ka),R=1200,p=Math.min(1,(k+1)/S1),f=Math.max(0,(k-S1)/(L*.75)),ax=X-dx*R,ay=Y-dy*R,hx=ax+dx*2*R*p,hy=ay+dy*2*R*p;
 if(f<1){c.lineCap='butt';for(const [w,col] of [[26*(1-f),`rgba(${pc[3]},${(.55*(1-f)).toFixed(3)})`],[10*(1-f),`rgba(${pc[4]},${(1-f).toFixed(3)})`],[3,`rgba(255,255,255,${(1-f*.6).toFixed(3)})`]]){if(w<.5)continue;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(ax,ay);c.lineTo(hx,hy);c.stroke()}}
 c.restore()}

/* T318 クリアの演出：倒したあと画面に大きな「クリア！」（桜井 2023-02-17「ごほうび要素はまっ先に」）→ 結果の画面（CSS の stag と clrstamp）→ ランクの判で音。
   覚悟4のランクSかAで門のぬしを倒したときは、そのあと門が一度だけ揺らぎ、赤い騎士へ進める（資料集では「倒れた瞬間」。クリアのあとへ移した。日報に書いた） */
function clearStep(){const c=G.clr;if(!c)return;const t=G.t,pf=P.clearPageF;
 if(t===6){SFX.thud(2);if(!RM)shake(5)}
 if(t===pf+1+P.clearStampF){SFX.gong(4);SFX.praise(c.rank==='S'?4:c.rank==='A'?3:2);shake(3);buzz(30)}
 const r=c.rift;if(!r)return;if(r.t<0){if(t>pf+P.riftWaitF)riftStart();return}
 r.t++;if(r.t===40||r.t===90){r.next==='hydra'?SFX.wet():SFX.gateHum();shake(3)}}
function riftStart(){const r=G.clr&&G.clr.rift;if(!r||r.t>=0)return;r.t=0;G.csel=0;SFX.thud(4);r.next==='hydra'?SFX.wet():SFX.gateHum();SFX.whisper();shake(10);buzz(70)}
/* 揺らぎに向き合う（竜のときは「亡骸をたしかめる」。T322）：いままでの「門のぬしを倒した勝ち」と同じだけ回復して、赤い騎士（三つ首）の戦いへ（区切り G.cp は赤い騎士の戦いのはじめに刻む。T219） */
function enterRift(){const h=G.hero,v=Math.max(0,Math.min(h.max-h.hp,P.winHeal+kNow().heal+RM2.heal));h.hp+=v;G.order.push((G.clr.rift&&G.clr.rift.next)||'red');G.hidNext=true;G.csel=0;next()}
function drawClearTitle(c){if(G.state!=='clear'||!G.clr)return;const t=G.t,pf=P.clearPageF;if(t>pf+30)return;
 const u=Math.min(UIS,1.6),s=RM?1:t<6?2.1-1.2*t/6:t<10?.9+.1*(t-6)/4:1,a=Math.min(1,(t+1)/4)*(t>pf?Math.max(0,1-(t-pf)/30):1),y=250,bh=Math.round(118*u),bw=Math.min(1,t/14)*480;
 c.save();c.globalAlpha=a*.62;c.fillStyle='#080308';c.fillRect(0,y-bh/2,960,bh);c.globalAlpha=a;
 c.strokeStyle='#e8c46a';c.lineWidth=2;c.beginPath();c.moveTo(480-bw,y-bh/2);c.lineTo(480+bw,y-bh/2);c.moveTo(480-bw,y+bh/2);c.lineTo(480+bw,y+bh/2);c.stroke();
 c.textAlign='center';c.textBaseline='middle';c.font=`${Math.round(84*u*s)}px ${FONT}`;c.lineWidth=10;c.lineJoin='round';c.strokeStyle='#120509';const big=G.clr.red?'撃破！':'クリア！';c.strokeText(big,480,y-6*u);c.fillStyle=t>=6&&t<10&&!RM?'#ffffff':'#ffd86a';c.fillText(big,480,y-6*u);
 if(t>=10){const cl=G.clr;c.globalAlpha=a*Math.min(1,(t-10)/10);c.font=`${Math.round(20*u)}px ${FONT}`;c.lineWidth=6;const sub=cl.extra?(cl.boss||'')+'をたおした'+(cl.red?'':''):`覚悟${cl.K}「${KAKU[cl.K].n}」`;c.strokeText(sub,480,y+38*u);c.fillStyle='#fff3b0';c.fillText(sub,480,y+38*u)}
 c.restore()}
/* T319 つづける：暗い穴を開く。穴は【暗い穴が開ききるまで】かけて育ち、地鳴りがだんだん大きくなる */
function openHole(){G.state='hole';G.t=0;G.csel=0}
