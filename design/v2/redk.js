/* ===== 赤の系統：まほうのやられ（T181、2026-12-13 確認待ち） =====
   赤い騎士・本気・赤い門のぬし・第二形態は、返しの構え（返し斬りの構え）のとき、まほうで構えが崩れる（ゲームの ◎構えを崩す）。
   構えは前から来る刃を受ける形。まほうは上から来るので受けられず、構えだけがほどける（ブレイクにはしない）。
   時刻はほかの敵のまほうのやられと同じ：魔法陣 8F → 頭上の門 16F → 光が落ちる 22F（止め4F）→ 112F までに立ち絵へ。光の色は主人公のまほうの色。合図の4色は使わない。覚悟の段ごとの差分は作らない。
   赤い騎士：光が兜の上から肩・腰へ抜け、引いた剣が下がり、いからせた肩のまま大きく息を吐いて、握り直して構えに戻る。
   本気：鞘の口からのぞく刃が光を一瞬照り返し、腰がくずれる。納めきれない刃が抜け、低い正眼（待機）へ戻る。顔と目は動かさない。
   赤い門のぬし：受け止めに伸びかけた触手の腕が、光に縮んで引っこむ。胸の封印のひびの奥の赤い目が一瞬照らされる。
   第二形態：受け止めにはアーチの触手が前へ出る。光は頭上の穴の口を通って落ち、アーチの触手が光をよけて縮む。水面にも光の筋が映る。水面の映り姿は構えたまま崩れない。
   ここに置くのは、主人公のまほうの姿勢（heromv.js）を使うため（moves.js より後に読む）。 */
{const HC=8,OPN=16,HM=22,MS=4,COL=['#7fe3ff','#e8fbff'];
 const HKEYS={keys:[K(0,{}),K(HC,HP_.magic,'out'),K(HM-2,HP_.magic),K(HM+2,{ua:-1.5,fa:-1.7,sw:-1.05,lean:.05,x:-2},'in'),K(HM+MS+10,{ua:-1.5,fa:-1.7,sw:-1.05,lean:.05,x:-2}),K(HM+MS+36,{},'io'),K(120,{})]};
 const chestAt=J=>add(J.hip,rot([0,-9*J.k*.95],-J.lean));
 /* 主人公の側：足元の魔法陣、剣先の星、頭上の門のすき間、光の一筋、上の輪郭の縁どり（ほかの敵のまほうのやられと同じ） */
 const sky=(B,J,t,top)=>{const d=t-HM,c=COL,cx=Math.round(J.head[0]);
  if(t>=HC&&t<HM+2){const q=Math.min(1,(t-HC)/6),rx=10*q;for(let a=0;a<48;a++){const th=a/48*TAU;B.set(HXX+Math.cos(th)*rx,FL+1+Math.sin(th)*3,c[0],4)}const tp=heroTip(t,HKEYS);if(t>=HC+4)for(let i=-2;i<=2;i++){B.set(tp[0]+i,tp[1],i?c[1]:'#ffffff',5);B.set(tp[0],tp[1]+i,i?c[1]:'#ffffff',5)}}
  const op=t<OPN?0:t<HM+MS+6?Math.min(.25,(t-OPN)/3):Math.max(0,.25*(1-(t-HM-MS-6)/6));skyGate(B,cx,6,op,SPDN[1],'#c8f4ff');
  if(t>=HM-2&&t<HM+MS+8){const q=t<HM?1:Math.max(0,1-Math.max(0,d-MS)/8),y1=t<HM?2+(top-2)*(t-HM+2)/2:top;lightRay(B,cx,y1,q,c)}
  if(d>=0&&d<2)rimEnemy(B,'top',['#ffffff'],t);else if(d>=2&&d<MS+2)rimEnemy(B,'top',[c[1],c[0]],t)};
 /* 光が肩から腰へ抜ける（通り道の体が上から順に光る） */
 const band=(B,J,t,R)=>{const d=t-HM,c=COL;if(d<0||d>=MS+12)return;const a=J.neck,b=J.hip,u=d<MS+2?1:1-(d-MS-2)/10,y0=Math.floor(a[1]-1),y1=Math.ceil(b[1]+1);
  for(let y=y0;y<=y1;y++){const e=Math.max(0,Math.min(1,(y-a[1])/(b[1]-a[1]))),mx=lerp(a[0],b[0],e)+1*J.k;if(d<MS&&y>y0+(y1-y0)*(d+1)/MS)break;
   for(let x=Math.floor(mx-R);x<=mx+R;x++){const i=y*CW+x;if(!B.c[i]||(B.t[i]!==1&&B.t[i]!==2))continue;const e2=Math.abs(x-mx)/(R+.01);if(e2<.55?hsh(x,y)<u*1.15:hsh(x,y+t)<u*(1-e2)*1.6)B.c[i]=d<2?'#ffffff':(e2<.3?c[1]:c[0])}}};
 /* 胸の奥だけが照らされる：封印のひび（第二形態は開いた胸の扉）の奥の赤い目が、一瞬白く光を受ける */
 const chestLit=(B,J,t,R,crk)=>{const d=t-HM,c=COL;if(d<0||d>=MS+14)return;const s=chestAt(J),u=d<MS+4?1:1-(d-MS-4)/10;
  for(let y=-R-1;y<=R+1;y++)for(let x=-R-1;x<=R+1;x++){const px=Math.round(s[0]+x),py=Math.round(s[1]+y),i=py*CW+px;if(x*x+y*y>R*R||!B.c[i])continue;if(hsh(px,py)>u)continue;const cc=B.c[i];
   if(cc==='#140a10'||cc==='#0a0306'||cc==='#a01030')B.c[i]=(x+y)&1?c[0]:c[1];else if(cc==='#ff3050'||cc==='#ffb0a0')B.c[i]=d<2?'#ffffff':c[1]}
  if(crk){const k=J.k,cr=[[s[0]-3*k,s[1]-2*k],[s[0]-1*k,s[1]],[s[0]-2*k,s[1]+3*k]];for(let q=0;q+1<cr.length;q++)B.line(...cr[q].map(Math.round),...cr[q+1].map(Math.round),hsh(q,t)<u?COL[1]:'#140a10',1)}/* 封印のひびの線も光る */
  if(crk&&d<MS+4){const e=[Math.round(s[0]),Math.round(s[1])];B.set(e[0],e[1],d<2?'#ffffff':COL[1],5);B.set(e[0]-1,e[1],d<2?COL[1]:COL[0],5)}/* 奥の目が一瞬白く光り、その光が腕ごしにもれる */
  if(d<MS+8)for(let i=0;i<(crk?9:6);i++){const a=hsh(i,3)*TAU,r=2+d*.7+hsh(i,5)*3;if((i+d)%3)B.set(Math.round(s[0]+Math.cos(a)*r*1.2),Math.round(s[1]+Math.sin(a)*r),c[0],5)}};
 /* 触手の腕（左手）：主人公がまほうを構えると、受け止めに前へ伸びかける。光が落ちると、光をよけて縮み、引っこむ */
 const REACH=HC+4;
 const armTen=(B,J,t)=>{const d=t-HM;let L=t<REACH?0:t<HM?Math.min(1,(t-REACH)/6):d<2?1:Math.max(0,1-(d-2)/8);if(L<=.05)return;const s=d>=0&&d<10?1-.25*Math.min(1,d/3):1;/* 光を受けて細る */
  const h=J.hdB,tip=add(h,[-20*L,-7*L]),mid=add(h,[-9*L,-12*L]),r0=1.5*J.k*s,lit=d>=0&&d<6;B.tube(h,mid,tip,r0+1,1.3,lit?'#2a6a80':'#6a1a3a',lit?COL[0]:'#c04070',lit?'#1a3a50':'#3a1430',1);tentacle(B,h,mid,tip,r0,.45,false);/* 縁はぬしの気配の色（体の縁と同じ）。光を受けるあいだだけ、縁が水色になる（先は光らせない：触手の先は合図の場所） */
};
 /* やられの時刻（共通）：構え → 光 22F → 止め 4F → 構えがほどける 32〜42F → 立ち絵 106〜112F */
 const PRS=p=>Object.assign({},p,{cr:(p.cr||0)+.8,hd:(p.hd||0)+.12,lean:(p.lean||0)+.04});
 const CAP_TOP='まほうは上から来る。返しの構えは前から来る刃を受ける形なので、上からの光は受けられない。頭上のすき間から光の一筋が兜の上へ落ち、上の輪郭だけが白く縁どられる。';
 const WHY='返しの構えは、前から来る刃を受ける形。まほうは上から来るので受けられず、構えが崩れる（ゲームのルールと同じ筋：まほうで構えを崩す）。崩れるのは構えだけで、ブレイクにはしない。';

 /* --- 赤い騎士 --- */
 {const RIp=Object.assign({},SPEC.red.pose);
  const DROP={ua:1.3,fa:1.0,sw:.95,ua2:1.35,fa2:1.25,cr:2.2,lean:.04,hd:0,ff:-10,fb:8,x:1};/* 引いた剣が下がる（剣先は床の上で止まる。肩はいからせたまま） */
  const INH=Object.assign({},DROP,{cr:1.4,lean:-.06,hd:-.18});/* 大きく吸う：いからせた肩がさらに上がり、あごが上がる */
  const EXH=Object.assign({},DROP,{cr:2.8,lean:.1,hd:.04});/* 大きく吐く：肩はいからせたまま、胸だけが沈む（頭は垂れない） */
  const GRIP=Object.assign({},RIp,{cr:3.2,lean:.16});/* 柄をぎゅっと握り直して、力んだ構えへ */
  mv({f:'red',id:'r_mhurt',n:'やられ：まほう（剣が下がり、肩で大きく息を吐く）',bg:'red',len:120,noHero:false,heroP:t=>poseAt0(HKEYS,t,hbase()),
   keys:[K(0,RKA),K(HM,RKA),K(HM+MS,PRS(RKA),'out'),K(HM+MS+6,PRS(RKA)),K(HM+MS+16,DROP,'in'),K(HM+MS+22,DROP),K(HM+MS+32,INH,'io'),K(HM+MS+38,INH),K(HM+MS+46,EXH,'out'),K(HM+MS+60,EXH),K(HM+MS+74,GRIP,'out'),K(HM+MS+86,RIp,'io'),K(120,RIp)],
   pp:(P,t)=>{const d=t-HM;if(d>=0&&d<MS)P.x=(P.x||0)+((t&1)?.8:-.8)*(1-d/MS)},
   fx:(B,J,t)=>{const d=t-HM;sky(B,J,t,J.head[1]-7*J.k);band(B,J,t,3.4*J.k);
    if(J.head)breath(B,add(J.head,[-4,2]),d-(MS+40),true);/* 大きく吐く息（一度だけ） */},
   cap:CAP_TOP+'剣は後ろへ引いたまま前しか払えず、光は肩から腰へ抜ける。引いた剣が下がり（剣先は床の上で止まる）、構えがほどける。いからせた肩をさらに上げて大きく吸い、肩はいからせたまま胸だけを沈めて、大きく一度息を吐く。柄をぎゅっと握り直して、力んだ構えに戻る。',
   why:WHY+'赤い騎士は、斬られても力む人。構えを崩されても、力みはほどけない（肩を落とすのは「本気になる」ときだけ）。斬られたときの速い息とはちがう、崩された人の大きな一つの息。'})}

 /* --- 本気の赤い騎士 --- */
 {const glint=(B,J,t)=>{const d=t-HM;if(d<0||d>=6)return;const k=J.k,h=J.hip,a=add(h,[-1*k,1*k]);
   for(let i=0;i<4;i++)B.set(a[0]-2*k-i*1.1*k,a[1]+1*k+i*.4*k,d<2?'#ffffff':(i%2?COL[1]:COL[0]),2);/* 鞘の口の刃が光を照り返す */
   if(d<4){const p=[Math.round(a[0]-3.5*k),Math.round(a[1]+1.6*k)];for(const q of[[-1,-1],[1,1],[-2,-2],[2,2]].slice(0,d<2?4:2))B.set(p[0]+q[0],p[1]+q[1],COL[0],5)}};/* 斜めの短いきらめき（十字にしない：合図の星と分ける） */
  const HD=R2K.hd+R2K.lean;/* 顔の向き（体の傾き＋首）は動かさない */
  const SINK=Object.assign({},R2K,{cr:6.1,lean:.3});/* 光を受けて、さらに沈んで止まる */
  const BRK=Object.assign({},R2K,{cr:4.1,lean:.1,ff:-12,fb:8,x:1});/* 納めきれずに腰がくずれる（手は柄から離さない） */
  const DRAWN={ua:1.95,fa:1.75,sw:2.3,ua2:1.8,fa2:1.55,cr:3.8,lean:.1,ff:-12,fb:8,sheath:0,x:1},R2Gp=Object.assign({},SPEC.red2.pose);/* 納めきれない刃が鞘から抜け、抜き身を低く下げる → 低い正眼（待機）へ */
  mv({f:'red2',id:'r2_mhurt',n:'やられ：まほう（鞘の口の刃が照り返し、腰がくずれる）',bg:'red',len:120,noHero:false,heroP:t=>poseAt0(HKEYS,t,hbase()),
   keys:[K(0,R2K),K(HM,R2K),K(HM+MS,SINK,'out'),K(HM+MS+6,SINK),K(HM+MS+14,BRK,'in'),K(HM+MS+36,BRK),K(HM+MS+37,DRAWN,'snap'),K(HM+MS+46,DRAWN),K(HM+MS+82,R2Gp,'io'),K(120,R2Gp)],
   pp:(P,t)=>{const d=t-HM;if(d>=0&&d<MS)P.x=(P.x||0)+((t&1)?.6:-.6)*(1-d/MS);P.hd=HD-(P.lean||0)},
   fx:(B,J,t)=>{if(t<HM+MS+37)bladePeek(B,J);glint(B,J,t);sky(B,J,t,J.head[1]-7*J.k);band(B,J,t,3*J.k)},
   cap:CAP_TOP+'返しの構え（鯉口を切った居合の構え）の鞘は前しか向かず、光は肩から腰へ抜けて、鞘の口からのぞく刃が光を一瞬照り返す（キラリ）。いったん深く沈んで止まり、腰がくずれて構えがほどける。手は柄から離さない。納めきれない刃が鞘から抜け、抜き身を低く下げてから、低い正眼に戻る。顔と目は少しも動かさない。',
   why:WHY+'本気は削ぎ落とし。崩れるのは腰だけで、手も顔も目も動かさない。照り返すのは、返しの構えの印（鞘の口の銀色）そのもの。印が光って、その構えがほどけたと分かる。居合の構えは待機にしないので、ほどけたら抜き身の正眼へ戻る。'})}

 /* --- 赤い門のぬし・第二形態 --- */
 for(const two of[false,true]){const f=two?'fallen2':'fallen',pre=two?'f2_':'f_',I=Object.assign({},SPEC[f].pose);
  const DROP={ua:1.45,fa:1.15,sw:1.15,ua2:1.2,fa2:1.6,cr:2.6,lean:.12,hd:.22,ff:-10,fb:8,x:2};/* 引いた剣が下がり（剣先は床の上）、首が落ちる */
  const RFK={keys:[K(0,RKA),K(HM+MS+40,RKA),K(HM+MS+80,I,'io'),K(120,I)]};/* 水面の映り姿：構えたまま崩れず、本体が立ち絵へ戻るのと同じ割合で戻る */
  const shrink=t=>{const d=t-HM;return t<REACH?0:d<0?-.4*Math.min(1,(t-REACH)/6):d<4?-.4+1.4*d/4:d<MS+16?1:Math.max(0,1-(d-MS-16)/24)};/* アーチの触手が受け止めに少し前へ出る → 光をよけて縮む → ゆっくり戻る */
  const mouth=(B,J,t)=>{/* 頭上の穴の口（高さ12）：光が通ると、口のふちが内から照らされる */const d=t-HM,cx=Math.round(J.head[0]);if(t<HM-2||d>=MS+8)return;/* 光が通るあいだだけ、手前のふちの弧が見える（輪にはしない） */
   for(let a=0;a<=16;a++){const th=.35+a/16*(Math.PI-.7),x=Math.round(cx+Math.cos(th)*8),y=Math.round(DM_CEIL+Math.sin(th)*2);if((a+t)%2)B.set(x,y,d<MS?COL[0]:'#2a6a80',4)}};
  const streak=(B,J,t)=>{/* 水面に映る光の筋 */const d=t-HM,cx=Math.round(J.head[0]);if(t<HM||d>=MS+14)return;const u=d<MS+2?1:1-(d-MS-2)/12;
   for(let y=FL+2;y<CH;y++){const x=Math.round(cx+Math.sin(y*.6+t*.3)*1.2);if(hsh(x,y+t)<u*(1-(y-FL)/(CH-FL)*.5)){B.set(x,y,(y+t)&1?COL[0]:COL[1],8);if(d<MS&&(y&1))B.set(x+1,y,COL[0],8)}}};
  mv({f,id:pre+'mhurt',n:two?'やられ：まほう（穴の口から光が落ち、アーチの触手が縮む）':'やられ：まほう（触手の腕が縮み、ひびの奥の目が照らされる）',bg:'hole',len:120,noHero:false,heroP:t=>poseAt0(HKEYS,t,hbase()),
   keys:[K(0,RKA),K(HM,RKA),K(HM+MS,PRS(RKA),'out'),K(HM+MS+6,PRS(RKA)),K(HM+MS+16,DROP,'in'),K(HM+MS+40,DROP),K(HM+MS+80,I,'io'),K(120,I)],
   pp:(P,t)=>{const d=t-HM;if(d>=0&&d<MS)P.x=(P.x||0)+((t&1)?.8:-.8)*(1-d/MS);if(two)P.archShrink=shrink(t);else if(t<HM-4||d>=MS+40)glitch(P,t)},
   fx:(B,J,t)=>{if(two)mouth(B,J,t);else armTen(B,J,t);sky(B,J,t,J.head[1]-7*J.k);chestLit(B,J,t,two?4*J.k:2.2*J.k,!two)},
   post:(B,J,t)=>{water(B,t);if(two){reflection(B,t,'red',poseAt0(RFK,t,Object.assign({},PDEF,SPEC.fallen2.pose)),EXX);streak(B,J,t)}},
   cap:two?CAP_TOP.replace('頭上のすき間から','頭上の穴の口を通って')+'剣を引いて待つ構えに、受け止めに背中のアーチの触手が少し前へ出る。光が落ちると、アーチの触手は光をよけていっせいに縮む。開いた胸の扉の奥の目が一瞬白く光を受け、引いた剣が下がって構えがほどける。水面にも光の筋が映る。水面の映り姿は、構えたまま少しも崩れない（本体が立ち絵へ戻るのといっしょに戻る）。':CAP_TOP+'剣を引いて待つ構えに、受け止めに前へ伸びかけた触手の腕が、光をよけて縮み、引っこむ。胸の封印のひびの奥の赤い目が一瞬だけ照らされ（その光が腕ごしにもれる）、引いた剣が下がって首が落ち、構えがほどける。',
   why:two?WHY+'くらやみの触手は光を嫌う。受けに出た門のアーチの触手も、光から逃げる。光が届くのは、穴の底へ差すただ一つの道（頭上の穴）から。映り姿は斬撃と同じく、くらやみの殻の外にいるので崩れない。':WHY+'受けに出たのは、くらやみの腕。光から逃げて引っこむ。光が届くのは胸の封印のひびの奥だけ。そこには門に誓った者の赤い目が残っている（よく見た人だけが気づく）。'})}
 Object.assign(MCAT_HURT,{red:['r_hurt','r_mhurt'],red2:['r2_hurt','r2_mhurt'],fallen:['f_hurt','f_mhurt'],fallen2:['f2_hurt','f2_mhurt']})}
