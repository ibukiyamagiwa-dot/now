/* ===== 門のぬし・暗い門のぬし：返しの構え・返し斬り・まほうのやられ（T173、2026-12-13 確認待ち） =====
   ゲームのぬしは返しの構えをとる（js/03-enemies.js の iai:true）。構えに斬りかかると返し斬り（赤、合図から28F。弾けば見切り返し）、まほうで構えが崩れる。
   返しの構え：鍵を頭の前まで持ち上げて逆さに吊るし、鍵の先（歯）をひざの高さに下ろして、体の前をふさぐ（門に錠を下ろす）。
   解錠（鍵を顔の前に立てる、先が上）・くらやみのまほう（鍵を前の床に突き立てる）・赤い突き（体の後ろへ引く）と、鍵の向きで見分ける。
   返し斬り：斬りかかった刃を鍵で受け止め、カチと一つひねって払う。逆さの構えのまま鍵の先（歯）が赤く光り、28Fで下から斬り上げる（直線）。
   まほうのやられ：鍵は前しか向かないので、上からの光は受けられない。光が落ちると胸の封印のひびの奥だけが照らされ、鍵の先が床に落ちて構えがほどける。ブレイクにはしない */
{const LKA={ua:-2.8,fa:-2.4,sw:1.62,ua2:-2.6,fa2:-2.2,cr:3.5,lean:.05,ff:-8,fb:8};/* 返しの構え：鍵を頭の前まで持ち上げ、逆さに吊るす（先はひざの高さ） */
 const LKA2=Object.assign({},LKA,{cr:4.6,lean:.1});/* 受けたあと、さらに腰を落として止まる（静） */
 const LKTW=Object.assign({},LKA,{sw:1.98,x:3,lean:-.04,cr:3.4});/* 受けて、カチとひねる（鍵の先が主人公の側へ振れて、刃を払う） */
 const LKUP={ua:-2.7,fa:-2.55,sw:-2.25,ua2:-2.5,fa2:-2.4,x:-32,lean:.3,cr:2,ff:-13,fb:9};/* 斬り上げ終わり（鍵が頭上の前へ） */
 const HAK={ua:2.8,fa:2.55,sw:3.05,x:-14,lean:.3,ff:-9,fb:6};/* 主人公：斬りかかる（赤い騎士の返し斬りと同じ） */
 const sealAt=J=>add(J.hip,rot([0,-9*1.3*.95],-J.lean));
 const L2M=p=>Object.assign({},p,{ua2:p.ua2!=null?p.ua2*.6+.6:1.0,fa2:1.4});/* 暗い門のぬし：左腕は触手（打ち合いと同じ写し方） */
 for(const two of[false,true]){const f=two?'lord2':'lord',P=two?L2M:(p=>p),pre=two?'l2_':'l_',I=two?Object.assign({},L2I,{ff:-7,fb:7,cr:2,lean:.14}):Object.assign({},LI,{ff:-7,fb:7,cr:1.5,lean:.1});
  const grip=(B,J)=>{const g=J.hdF;tentacle(B,J.hdB,add(J.hdB,[-2,-3]),[g[0]+1,g[1]+2],1.3*J.k,.5,false)};/* 暗い門のぬし：触手の腕が鍵の柄に巻きつく */
  mv({f,id:pre+'kamae',n:'返しの構え',bg:'lord',len:120,keys:[K(0,P(LKA)),K(60,P(Object.assign({},LKA,{cr:3.4}))),K(120,P(LKA))],fx:two?((B,J)=>grip(B,J)):undefined,
   cap:'鍵を頭の前まで持ち上げて逆さに吊るし、鍵の先（歯）をひざの高さに下ろして、体の前をふさいで待つ。この構えのあいだに斬りかかると、返される。待てば、構えを解いて攻めてくる。',
   why:'門に錠を下ろす形。ここは通さない、を鍵の向きで言う。解錠（鍵を顔の前に立てて回して見せる、先が上）・くらやみのまほう（鍵を前の床に突き立てる）・赤い突き（体の後ろへ深く引く）とは、鍵の向きで見分ける。赤い騎士の返しの構え（剣先を外して誘う）と同じ問いを、番人は「閉ざす」でやる。'});
  mv({f,id:pre+'counter',n:'返し斬り',bg:'lord',len:140,heroP:t=>t>=14&&t<30?HAK:null,
   cap:two?'返しの構えに斬りかかると、触手の腕を柄に巻いた逆さの鍵で受け止められ、カチと一つひねって払われる。逆さの構えのまま、鍵の先（歯）が赤く光り、いつもの間で、触手をほどいて下から一直線に斬り上げる。重い。弾けば見切り返し。':'返しの構えに斬りかかると、逆さの鍵で受け止められ、カチと一つひねって払われる。逆さの構えのまま、さらに腰を落として止まり、鍵の先（歯）が赤く光る。いつもの間で、下から一直線に斬り上げる。重い。弾けば見切り返し。',
   why:'受けて、ひねって、開ける。鍵の使い方そのもので返す。合図は攻撃するもの（鍵の先）に出し、構えたままの鍵が光るので、斬りかかってしまっても、読めば返せる（合図から当たりまでは、いつもの28F）。',
   keys:[K(0,P(LKA)),K(20,P(LKA)),K(23,P(LKTW),'out'),K(27,P(LKTW)),K(32,P(LKA2),'io'),K(58,P(LKA2)),K(60,P(LKUP),'in'),K(90,P(LKUP)),K(130,P(LKA))],
   cues:[{t:32,col:'r'}],hits:[60],hitCol:'r',trails:[[57,62,'r',0,'line']],
   fx:(B,J,t)=>{if(t>=22&&t<30&&J.tip){const p=bladePt(J,.45);spark(B,Math.round(p[0]),Math.round(p[1]),t-22,'w')}
    if(two&&(t<60||t>=120))grip(B,J)}});/* 斬り上げのあいだだけ触手がほどける */
  /* まほうのやられ */
  {const HC=8,OPN=16,HM=22,MS=4,COL=['#7fe3ff','#e8fbff'];
   const HKEYS={keys:[K(0,{}),K(HC,HP_.magic,'out'),K(HM-2,HP_.magic),K(HM+2,{ua:-1.5,fa:-1.7,sw:-1.05,lean:.05,x:-2},'in'),K(HM+MS+10,{ua:-1.5,fa:-1.7,sw:-1.05,lean:.05,x:-2}),K(HM+MS+36,{},'io'),K(120,{})]};
   const DROP=Object.assign({},LKA,{ua:2.5,fa:-2.6,sw:1.6,ua2:2.3,fa2:-2.5,cr:4.6,lean:.16,hd:.25,x:2}),PLANT={ua:2.2,fa:1.3,sw:1.57,ua2:2.0,fa2:1.4,cr:1.8,lean:.06,ff:-7,fb:7};/* 手が落ちて鍵の先が床につき、そのまま柄に手をのせて立つ（派生の立ち絵「鍵を床に突く」と同じ形） *//* 手が下がり、鍵の先が床につく */
   mv({f,id:pre+'mhurt',n:two?'やられ：まほう（胸の扉の奥が照らされ、構えがほどける）':'やられ：まほう（封印のひびの奥が照らされ、構えがほどける）',bg:'lord',len:120,plant:true,noHero:false,heroP:t=>poseAt0(HKEYS,t,hbase()),
    keys:[K(0,P(LKA)),K(HM,P(LKA)),K(HM+MS,P(Object.assign({},LKA,{cr:3.6,hd:.12})),'out'),K(HM+MS+6,P(Object.assign({},LKA,{cr:3.6,hd:.12}))),K(HM+MS+14,P(DROP),'in'),K(HM+MS+30,P(DROP)),K(HM+MS+54,P(PLANT),'io'),K(120,P(PLANT))],
    pp:(P0,t)=>{const d=t-HM;if(d>=0&&d<MS)P0.x=(P0.x||0)+((t&1)?.8:-.8)*(1-d/MS)},
    fx:(B,J,t)=>{const d=t-HM,s=sealAt(J),cx=Math.round(J.head[0]),c=COL;if(two&&t<HM+MS+6)grip(B,J);/* 触手は手が落ちるまで柄に巻いたまま */
     if(t>=HC&&t<HM+2){const k=Math.min(1,(t-HC)/6),rx=10*k;for(let a=0;a<48;a++){const th=a/48*TAU;B.set(HXX+Math.cos(th)*rx,FL+1+Math.sin(th)*3,c[0],4)}const tp=heroTip(t,HKEYS);if(t>=HC+4)for(let i=-2;i<=2;i++){B.set(tp[0]+i,tp[1],i?c[1]:'#ffffff',5);B.set(tp[0],tp[1]+i,i?c[1]:'#ffffff',5)}}/* 足元の魔法陣、剣先の星 */
     const op=t<OPN?0:t<HM+MS+6?Math.min(.25,(t-OPN)/3):Math.max(0,.25*(1-(t-HM-MS-6)/6));skyGate(B,cx,6,op,SPDN[1],'#c8f4ff');/* 頭上の門のすき間 */
     if(t>=HM-2&&t<HM+MS+8){const k=t<HM?1:Math.max(0,1-Math.max(0,d-MS)/8),top=J.head[1]-7*J.k,y1=t<HM?2+(top-2)*(t-HM+2)/2:top;lightRay(B,cx,y1,k,c)}/* 一筋：兜の上まで */
     if(d>=0&&d<2)rimEnemy(B,'top',['#ffffff'],t);else if(d>=2&&d<MS+2)rimEnemy(B,'top',[c[1],c[0]],t);/* 上の輪郭だけが縁どられる（鍵は前を向いたまま。上からの光は受けられない） */
     if(d>=0&&d<MS+14){/* 胸の奥だけが照らされる：封印のひび（暗い門のぬしは胸の扉の奥）から光がもれ、奥の赤い目が白くなる */
      const k=J.k,u=d<MS+4?1:1-(d-MS-4)/10,R=two?4*k:1.8*k;
      for(let y=-R-1;y<=R+1;y++)for(let x=-R-1;x<=R+1;x++){const px=Math.round(s[0]+x),py=Math.round(s[1]+y),i=py*CW+px;if(x*x+y*y>R*R||!B.c[i])continue;if(hsh(px,py)>u)continue;const cc=B.c[i];if(cc==='#140a10'||cc==='#0a0306'||cc==='#a01030')B.c[i]=(x+y)&1?c[0]:c[1];else if(cc==='#ff3050'||cc==='#ffb0a0')B.c[i]=d<2?'#ffffff':c[1]}
      if(!two){const cr=[[s[0]-3*k,s[1]-2*k],[s[0]-1*k,s[1]],[s[0]-2*k,s[1]+3*k]];for(let q=0;q+1<cr.length;q++)B.line(...cr[q].map(Math.round),...cr[q+1].map(Math.round),hsh(q,t)<u?c[1]:'#140a10',1)}
      if(d<MS+8)for(let i=0;i<6;i++){const a=hsh(i,3)*TAU,r=2+d*.7+hsh(i,5)*3;if((i+d)%3)B.set(Math.round(s[0]+Math.cos(a)*r*1.2),Math.round(s[1]+Math.sin(a)*r),c[0],5)}}
     if(d>=MS+13&&d<MS+19&&J.tip){const e=d-MS-13;for(let a=0;a<12;a++){const th=a/12*Math.PI,r=2+e*1.3;if(a%2)B.set(Math.round(J.tip[0]+Math.cos(th)*r),Math.round(FL-Math.sin(th)*r*.4),e<3?'#a8a0b0':'#6a6278',4)}}},/* 鍵の先が床に落ちる（コツ。灰色の小さな弧） */
    cap:two?'まほうは上から来る。逆さの鍵は前しか向かないので、上からの光は受けられない。頭上のすき間から光の一筋が兜へ落ち、上の輪郭だけが白く縁どられて、開いた胸の扉の奥だけが光で照らされ、奥の目が一瞬白く光を受ける。手が落ちて鍵の先が床につき（コツ）、そのまま柄に手をのせて立つ。構えがほどける。崩れはしない（ブレイクにはならない）。':'まほうは上から来る。逆さの鍵は前しか向かないので、上からの光は受けられない。頭上のすき間から光の一筋が兜へ落ち、上の輪郭だけが白く縁どられて、胸の封印のひびの奥だけが光で照らされ、ひびの奥の赤い目が一瞬白く光を受ける。手が落ちて鍵の先が床につき（コツ）、そのまま柄に手をのせて立つ。構えがほどける。崩れはしない（ブレイクにはならない）。',
    why:'返しの構えは、前から来る刃を受ける形。まほうは上から来るので受けられず、構えが崩れる（ゲームのルールと同じ筋：まほうで構えを崩す）。光が届くのは胸の封印のひびの奥だけ。そこには門に誓った者の赤い目が残っている（よく見た人だけが気づく）。'})}}
 Object.assign(MCAT_HURT,{lord:['l_hurt','l_mhurt'],lord2:['l2_hurt','l2_mhurt']})}
