/* ===== 三つ首の竜：まほうのやられ（T183、2026-12-13 確認待ち） =====
   ゲームの三つ首の竜は、まほうが首すべてに効く（◎首すべてに効く）。そのわけを絵で見せる：三本の首は、裂け目の奥の一つの手の指。
   光は頭上のすき間から、まん中の首（いちばん長い指。切られない）の頭へ落ちる。首をつたって付け根（裂け目）まで下り、そこで分かれて、残っている首を一本ずつ上へのぼり、上から照らす。
   光が届いた首から順に、のけぞる（頭が上へ反り、口が開く）。首の数の段（三本・二本・一本）ごとに札を分け、残っている首だけに回る。切り株には回らない。
   スライムの群れ（sl_mhurt）の「膜をつたって全部に回る」と同じ見せ方。光の色は主人公のひかりの色で、合図の4色は使わない（目も白く光らせない）。覚悟の段ごとの差分は作らない。
   絵は moves.js の三つ首の技のそばに置きたいが、まほうの道具（heromv.js）より前に読まれるので、門のぬし（lordk.js）・赤の系統（redk.js）と同じく後ろのファイルに置く。 */
{const HC=8,OPN=16,HM=22,MS=4,DN=6/* まん中の首を付け根まで下りる */,UPF=[6,8]/* 付け根から上の首・下の首の頭までのぼる */,COL=SPCN[1],REAR=[.3,.3,.3]/* 付け根から上へ反る角度。三本そろえて、首どうしの間をあけたまま反る */;
 const ARR=[HM+DN+UPF[0],HM+MS,HM+DN+3+UPF[1]];/* 首ごとに、のけぞり始める時刻（上の首・まん中・下の首）。まん中は当たり（22F）で止めの震え4Fのあいだ一筋の下にとどまり、震えが終わってから反る。上・下は光が頭に届いたとき */
 const HFIN1={ua:-1.5,fa:-1.7,sw:-1.05,lean:.05,x:-2};
 const HKEYS={keys:[K(0,{}),K(HC,HP_.magic,'out'),K(HM-2,HP_.magic),K(HM+2,HFIN1,'in'),K(HM+MS+10,HFIN1),K(HM+MS+36,{},'io'),K(120,{})]};
/* 門と一筋の位置：のけぞる前のまん中の頭。頭がのけぞっても、門と光は動かない */
 let HEAD0=null;const head0=()=>HEAD0||(HEAD0=SPEC.hydra.draw(new Buf(CW,CH),EXX,FL,SPEC.hydra,Object.assign({},HI,{cut:[0,0,0],lit:[0,0,0]}),HM).fingers[1]);
 const env=d=>d<0?0:d<3?Math.sin(d/3*Math.PI/2):d<10?1:d<26?1-easeIO((d-10)/16):0;/* のけぞり：3Fで反り、7F止まって、16Fかけて戻る */
 /* 首の道すじ（付け根→頭）を1画素ごとに並べる */
 const path=ch=>{const q=[];for(let j=0;j<3;j++){const a=ch[j],b=ch[j+1],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])));for(let s=0;s<n;s++)q.push(LP(a,b,s/n))}q.push(ch[3]);return q};
 /* 首の上側を照らす：道すじの各点から上へ見て、いちばん上の首の画素を光の色に */
 const rimNeck=(B,m,pts,a,b,col,dith)=>{if(!m)return;const own=(x,y)=>m.has(MK(x,y))&&B.tag(x,y)===1;for(let s=Math.max(0,Math.floor(a));s<Math.min(pts.length,b);s++){if(dith&&(s&1))continue;const x=Math.round(pts[s][0]),y0=Math.round(pts[s][1]);for(let y=y0-7;y<=y0+1;y++){if(own(x,y)){B.set(x,y,col[0],5);if(!dith&&own(x,y+1)&&(s%3===0))B.set(x,y+1,col[1],5);break}}}};/* その首自身の画素だけ（亡骸・切り株・裂け目は照らさない） */
 /* 首をつたう光の粒（芯も水色。白いのは当たりの2Fだけ。目の画素は塗らない） */
 const dot=(B,p,col)=>{for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(!a||!b){const x=Math.round(p[0]+a),y=Math.round(p[1]+b-1);if(B.tag(x,y)!==2)B.set(x,y,a||b?col[0]:col[1],5)}};
 const card=(id,cut,nm,cap,why)=>mv({f:'hydra',id,n:nm,bg:'hole',len:120,noHero:false,heroP:t=>poseAt0(HKEYS,t,hbase()),keys:[K(0,HI),K(120,HI)],
  pp:(P,t)=>{P.cut=cut;P.lit=[0,0,0];const sw=Math.sin(t*.05)*.02;P.rift=1+sw;
   for(let i=0;i<3;i++){if(cut[i])continue;const e=env(t-ARR[i]);if(e>0){P['rear'+i]=REAR[i]*e;P['j'+i]=.9*e}}
   const d=t-HM;if(d>=0&&d<MS)P.x=(P.x||0)+((t&1)?.8:-.8)*(1-d/MS)},/* 止めの震え */
  fx:(B,J,t)=>{const d=t-HM,ch=J.chains,tip=J.fingers&&J.fingers[1];if(!ch||!tip)return;const h0=head0(),cx=Math.round(h0[0]),hy=Math.round(h0[1])-5;
   /* 足元の魔法陣・剣先の星（ほかの敵のまほうと同じ） */if(t>=HC&&t<HM+2){const q=Math.min(1,(t-HC)/6),rx=10*q;for(let a=0;a<48;a++){const th=a/48*TAU;B.set(HXX+Math.cos(th)*rx,FL+1+Math.sin(th)*2,COL[0],4)}const tp=heroTip(t,HKEYS);if(t>=HC+4)for(let i=-2;i<=2;i++){B.set(tp[0]+i,tp[1],i?COL[1]:'#ffffff',5);B.set(tp[0],tp[1]+i,i?COL[1]:'#ffffff',5)}}
   const op=t<OPN?0:t<HM+MS+16?Math.min(.25,(t-OPN)/3):Math.max(0,.25*(1-(t-HM-MS-16)/6));skyGate(B,cx,6,op,SPDN[1],'#c8f4ff');/* 頭上の門のすき間（まん中の首の上） */
   /* 一筋：まん中の頭の上の、首の画素にぴったり当たるところまで。頭が反って一筋の下からはずれたら、宙に残さず消す */
   const m1=J.masks&&J.masks[1];let hit=null;if(m1)for(const x of[cx,cx+1,cx-1]){for(let y=8;y<FL;y++)if(m1.has(MK(x,y))){if(!hit||y<hit[1])hit=[x,y];break}}
   if(t>=HM-2&&t<HM+MS+3&&hit){const k=t<HM+MS?1:.6-(t-HM-MS)*.2,y1=t<HM?2+(hit[1]-3)*(t-HM+2)/2:hit[1]-1;lightRay(B,cx,y1,Math.max(0,k),COL)}
   if(hit&&d>=0&&d<MS){const[hx,hy2]=hit;for(let q=0;q<6;q++){const a=-Math.PI*(q+.5)/6,r=2+d*1.5+hsh(q,d)*1.5;B.set(hx+Math.cos(a)*r,hy2-1+Math.sin(a)*r*.6,d<2?COL[1]:COL[0],5)}}/* 当たったところから光のしぶきが上へ散る（止めの震えのあいだ） */
   if(d<0)return;
   const fade=d<26?0:d<34?1:2;if(fade>1)return;const dith=fade===1;
   /* まん中の首：頭から付け根へ下りる */const pm=path(ch[1]),N=pm.length,u=Math.min(1,d/DN),lo=Math.round(N*(1-u));
   if(d<2&&hit){for(const s of[-1,0,1,2])if(B.tag(hit[0]+s,hit[1])!==2)B.set(hit[0]+s,hit[1],'#ffffff',5)}/* 当たりの2Fだけ、首の当たったところが白く */
   rimNeck(B,J.masks&&J.masks[1],pm,lo,N,COL,dith);
   if(d>=2&&d<DN)dot(B,pm[Math.max(0,lo-1)],COL);/* 光の粒が首を下りる */
   /* 付け根で分かれる：裂け目のふちが一瞬光る */const rr=J.rift;if(d>=DN&&d<DN+6){const r=3+(d-DN)*1.4;for(let a=0;a<20;a++){const th=a/20*TAU;if(a%2)B.set(rr[0]+Math.cos(th)*r*.6,rr[1]+Math.sin(th)*r,(d-DN)<3?COL[1]:COL[0],5)}}
   /* 残っている首を、付け根から頭へのぼる（上の首が先、下の首があと） */for(const[i,st,len]of[[0,DN,UPF[0]],[2,DN+3,UPF[1]]]){if(cut[i])continue;const dd=d-st;if(dd<0)continue;const pi=path(ch[i]),M=pi.length,hi=Math.round(M*Math.min(1,dd/len));rimNeck(B,J.masks&&J.masks[i],pi,0,hi,COL,dith);
    if(dd<len&&hi<M*.7)dot(B,pi[hi],COL)}/* 粒は頭の手前（7割）で消える */
   /* 一本だけのとき：光は付け根で行き場がなく、裂け目の奥へしみこむ */if(cut[0]&&cut[2]&&d>=DN&&d<DN+14){for(let q=0;q<5;q++){const h=hsh(q,5),dd=d-DN,x=rr[0]+(h-.5)*6,y=rr[1]+(hsh(q,9)-.5)*12;if((q+dd)%3)B.set(x,y,dd<6?COL[1]:COL[0],5)}}},
  cap,why});
 card('h_mhurt',[0,0,0],'やられ：まほう（三本。光が付け根で分かれて全部の首へ）',
  '頭上のすき間から光の一筋が、まん中の首の頭へ落ちる。光の粒は首をつたって付け根の裂け目まで下り、そこで分かれて、上の首・下の首を順にのぼる。光が届いた首から、上側が水色に照らされ、頭が上へ反って口が開く（まん中 → 上 → 下の順に、のけぞる）。',
  '三本の首は、裂け目の奥の一つの手の指。一本に落ちた光は、手のひら（付け根）を通って、ほかの指にも回る（まほうは首すべてに効く）。のけぞる順番は、光が届いた順。');
 card('h_mhurt2',[1,0,0],'やられ：まほう（二本。残っている首だけ）',
  '上の首を切ったあと。光はまん中の首から付け根へ下り、残っている下の首だけをのぼる。切り株には回らない。まん中 → 下の順に、のけぞる。',
  '切り落とした指には、もう光は回らない。残っている指だけが同じ手でつながっている。');
 card('h_mhurt1',[1,0,1],'やられ：まほう（一本。付け根でしみこむ）',
  '二本を切ったあと。光はまん中の首から付け根まで下りると、行き場がなく、裂け目の奥へしみこんで消える。まん中の首だけが、のけぞる。',
  '残りは一本でも、付け根まで光が下りる絵は変えない（首が減っても、手は一つ）。');
 MCAT_HURT.hydra=['h_hurt','h_mhurt','h_mhurt2','h_mhurt1'];
}
