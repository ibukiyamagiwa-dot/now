/* ===== 骨組み：突進イノシシ・暴れ大イノシシ（design/v2/boar.js を BOR にまるごと移した。T106）。
   共有の部分（Buf・knight・st・mixP など）と入口（render・on・tip など）は js/24r-rig.js。ここの名前は、ほかの骨組みのファイルと一つの入れ物（RIG の中）を分けあう（RIG.def で登録し、読みこみ終わりに一つにまとめる。T129）。
   ほかの骨組みのファイルの名前も使えるが、使うときはそのファイルの名前を grep で引く。 ===== */
RIG.def('boar',function(){

 /* ---- 突進イノシシ・暴れ大イノシシ（T020）：design/v2/boar.js の BMUD・BV・BPDEF・drawBoar をそのまま移したもの（下の「資料集から」の間。直すときは資料集を先に直して写し直す）。
   四つ足は騎士の骨組みではないので、竜と同じく描き方をまるごと BOR の中に閉じこめる。形を作る部品（dDisc・dCurve・dShade など）は竜と同じものを使う。?new のときだけ。
   大イノシシは資料集どおり同じ骨格の1.25倍で描く（ゲームの拡大 sc はかけない＝nat）。足元のまん中は、資料集のカードと同じく敵の位置から BOAR の ox だけうしろ。
   覚悟の段は BV の色そのもので出すので、ゲームの段の色（nCol の tint）は重ねない。姿勢は立ち絵（b_idle・bM_idle の boarIdle）。技の動きは T105 ---- */
 const BRW=96,BOX=48;
 const BOR=(()=>{
  const{dDisc,dCurve,cub,LP,UK,dShade,hsh}=DRG.fx,mix=mixC;
  /* ---- 資料集から（design/v2/boar.js）。ちがうのは、姿勢の入れ物の名前 P を BP にしたことだけ（台帳の P とぶつけない。CLAUDE.md の決まり⑤）---- */
  const BMUD=['#07060a','#110d17','#1d1728'];/* 下の階の泥：黒に、ほんの少しの紫 */
  const BV={
   n:{lbl:'覚悟1 ふつう',name:'突進イノシシ',coat:['#140c0a','#2e1c14','#4c3020','#6a4630','#8a6244'],mane:['#0c0706','#1e120e','#342018'],tusk:['#5e5446','#a89a84','#e8dcc6','#fffaf0'],mud:BMUD,eye:'#ffb070',sclera:'#d8d0c4',mudH:.35,smoke:0,third:0,vein:0},
   r:{lbl:'覚悟2 赤い',name:'赤い突進イノシシ',coat:['#160808','#341414','#52201c','#72322a','#94483c'],mane:['#0e0505','#220c0a','#3a1612'],tusk:['#5e5446','#a89a84','#e8dcc6','#fffaf0'],mud:BMUD,eye:'#ff5a3c',sclera:'#e8c8c0',mudH:.75,smoke:0,third:0,vein:1},
   k:{lbl:'覚悟3 黒い',name:'黒い突進イノシシ',coat:['#08070a','#1a171e','#2c2832','#423c48','#5c5464'],mane:['#050406','#121016','#221e28'],tusk:['#5e5446','#a89a84','#e8dcc6','#fffaf0'],mud:BMUD,eye:'#ff4040',sclera:'#c8c0c8',mudH:1.3,smoke:1,third:0,vein:1},
   v:{lbl:'覚悟4 紫の',name:'紫の突進イノシシ',coat:['#0c0614','#22122e','#3a2050','#56347a','#7650a0'],mane:['#08040e','#180c24','#2a163c'],tusk:['#5e5446','#a89a84','#e8dcc6','#fffaf0'],mud:BMUD,eye:'#ff6ad8',sclera:'#e0d0f0',mudH:1.7,smoke:1,third:1,vein:2}};
  const BPDEF={calm:0,fs:1,seep:0,trem:0,look:0,x:0,y:0,cr:0,hd:0,run:0,runA:0,gal:0,paw:0,pawL:0,brs:0,roll:0,dead:0,blink:0,snort:0,dust:0,lean:0,daze:0,jaw:0};
  function drawBoar(B,ox,oy,S,P0,T){const BP=Object.assign({},BPDEF,S.pose||{});for(const[a,v]of Object.entries(P0||{}))if(v!==undefined&&!(typeof v==='number'&&!isFinite(v)))BP[a]=v;
   if(BP.hide)return{k:S.k||1,D:BV[BP.tint||'n'],hoofs:[],gone:true};
   const k=S.k||1,D=BV[BP.tint||S.tint||'n'],M=!!S.mid,dd=Math.max(0,Math.min(1,BP.dead)),fd=c=>dd>0?mix(c,'#0a0608',.35*dd):c;
   const C=D.coat.map(fd),MA=D.mane.map(fd),TU=D.tusk,MU=D.mud.map(fd),FAR=a=>a.map(c=>mix(c,'#000000',.45));
   /* 体の回転（壁に激突・たおれる）：腰のあたりを中心に回す */
   const fs=BP.fs,sg=fs<0?-1:1,ro=BP.roll,cx=ox+(BP.x+(BP.trem?Math.sin(T*2.3)*.6*BP.trem:0))*k,cy=oy+BP.y*k,piv=[cx,cy-10*k];
   const MX=x=>-8+(x+8)*fs;/* 向きの鏡写しは体の真ん中（x=-8）を軸にする */
   const Q=(x,y)=>{let p=[cx+MX(x)*k,cy+(y+BP.cr*(y<-4?.8:.2))*k];if(ro){const d=[p[0]-piv[0],p[1]-piv[1]],r=rot(d,ro);p=[piv[0]+r[0],piv[1]+r[1]]}return p};
   const br=Math.sin(T*.11)*(1-dd)*(BP.runA?0:1);/* 息：おびえて浅く速い */
   const J={k,D};
   /* ===== 脚：肩と腰から、ひざ、ひづめ。足の運びは run（位相）と runA（振れ幅） ===== */
   const legs=[{h:[-9,-9],far:1,ph:.5,fr:1},{h:[9,-8],far:1,ph:0,fr:0},{h:[-7,-9],far:0,ph:0,fr:1},{h:[11,-8],far:0,ph:.5,fr:0}];
   const legL=M?[5.2,5]:[4.6,4.4],hoofs=[];
   function leg(L){const hp=Q(L.h[0],L.h[1]+(L.fr?br*.2:0));const ph=(BP.run+L.ph)*Math.PI*2,A=BP.runA;
    let fx=L.h[0]+(L.fr?-1:1)+Math.cos(ph)*5*A*(BP.gal?1.3:1),fy=-Math.max(0,Math.sin(ph))*3.2*A;
    if(L.fr&&!L.far&&(BP.paw||BP.pawL)){fx+=-4*BP.paw+BP.pawL*7;fy=-8*BP.paw}/* 前足で地をかく：持ち上げて、後ろへかく */
    let ft=[cx+MX(fx)*k,cy+fy*k];if(ro){const d=[ft[0]-piv[0],ft[1]-piv[1]],r=rot(d,ro);ft=[piv[0]+r[0],piv[1]+r[1]]}
    if(dd>.6&&L.fr)ft=LP(ft,add(hp,[-6*k,3*k]),(dd-.6)/.4);
    const kn=ik(hp,ft,legL[0]*k,legL[1]*k,(L.fr?-1:1)*sg);
    const R=L.far?FAR(C):C,m=new Set();dCurve(m,t=>LP(hp,kn,t),3*k,1.7*k,6);dCurve(m,t=>LP(kn,ft,t),1.6*k,1.2*k,6);dShade(B,m,R,null,null,false);
    /* くらやみの泥：下の階を走ってきた跡。覚悟が上がるほど上までのぼる */
    const mh=Math.min(1,D.mudH+BP.seep);for(const key of m){const[x,y]=UK(key),u=(ft[1]-y)/((ft[1]-hp[1])||1);if(u<mh*1.02+(hsh(x,0)-.5)*.18)B.set(x,y,L.far?MU[0]:(u<mh*.5?MU[1]:MU[2]),1)}
    /* ひづめ：二つに割れた黒いひづめ。中ボスは割れが深く、すり減っている（地をかく癖） */
    const hc=L.far?'#060406':'#16100e';B.set(ft[0]-1,ft[1]-1,hc,1);B.set(ft[0],ft[1]-1,M&&L.fr?'#2a2220':hc,1);B.set(ft[0]+1,ft[1]-1,hc,1);B.set(ft[0]-1,ft[1],hc,1);B.set(ft[0]+1,ft[1],hc,1);
    hoofs.push(ft)}
   legs.filter(L=>L.far).forEach(leg);
   /* ===== 胴：高い肩、低い腰。前が重い ===== */
   const body=new Set();const sp=cub([14,-11],[8,-15],[-2,-22],[-10,-21]);
   dCurve(body,t=>Q(...sp(t)),t=>lerp(6.2,9.2,t)*(M?1.08:1),0,12,.03,1);
   dDisc(body,...Q(12,-11),6.4,0,0);dDisc(body,...Q(-11,-15+br*.4),7.6*(M?1.06:1),.04,2);
   /* 腹の下がわは、えぐれて細い（やせて逃げてきた） */
   dShade(B,body,C,null,null,false);
   for(const key of body){const[x,y]=UK(key);const lo=Q(0,-8)[1];if(y>lo-1&&D.mudH+BP.seep>1){const u=(y-(lo-1))/4;if(u<D.mudH+BP.seep-1+hsh(x,y)*.4)B.set(x,y,y>lo+1?MU[1]:MU[2],1)}}
   /* 毛並み：胴に斜めの短い毛のすじ（ドットを一つおきに暗く） */
   for(const key of body){const[x,y]=UK(key);if(hsh(x,y)>.82&&B.get(x,y)===C[2]&&B.get(x,y-1)===C[2])B.set(x,y,C[1],1);else if(hsh(x,y)>.93&&B.get(x,y)===C[3])B.set(x,y,C[2],1)}
   /* 尾：短く、先に房。おびえると巻き上がる */
   {const a=Q(16,-12),b=add(a,rot([3*k*fs,(-1-BP.brs*2)*k],ro)),c=add(b,rot([1*k*fs,(2-BP.brs*4)*k],ro));B.line(a[0],a[1],b[0],b[1],C[1]);B.line(b[0],b[1],c[0],c[1],MA[1]);B.set(c[0],c[1]+1,MA[0],1)}
   /* ===== たてがみ：背の高いところに逆立つ硬い毛。おびえと怒りで立つ（brs）。中ボスは長く黒い ===== */
   const nb=M?13:9;for(let i=0;i<nb;i++){const t=i/(nb-1),p=sp(lerp(.15,1.05,t)),root=Q(p[0],p[1]-2.5),H=(M?3.2:2.2)+Math.sin(t*Math.PI)*(M?2.6:1.8)+BP.brs*(M?2.2:1.6)+(i%2)*.8,a=-Math.PI/2+.55-t*.5+Math.sin(T*.3+i)*.04*BP.brs+ro,dv=dir(a,H*k),tip=add(root,[dv[0]*fs,dv[1]]);
    const mid=LP(root,tip,.55);B.line(root[0],root[1],mid[0],mid[1],MA[2]);B.line(mid[0],mid[1],tip[0],tip[1],i%3?MA[1]:MA[0]);
    if(D.smoke&&!dd&&i%2===0){/* 黒い段から：毛の先から細い黒い煙 */const ph=(T*.5+i*7)%14;for(let j=0;j<3;j++){const q=add(tip,[Math.sin((ph+j*4)*.4+i)*1.2,-(ph*.6+j*2)]);if(ph+j*2<12)B.set(q[0],q[1],j?MU[1]:MU[2],5)}}}
   legs.filter(L=>!L.far).forEach(leg);
   /* ===== 頭：低く、前へ。鼻先は地面に近い。hd で下げる（突進の構え） ===== */
   const hA=-.12+BP.hd*.55-BP.snort*.12+BP.daze*.3-BP.look*.5,hb=Q(-16,-15),hq=(x,y)=>{const r=rot([x*k,y*k],hA+ro);return[hb[0]+r[0]*fs,hb[1]+r[1]]};
   const head=new Set();dCurve(head,t=>hq(lerp(2,-15,t),lerp(-3.5,.8,t)),t=>lerp(7,3.4,t)*(M?1.06:1),0,12,.02,3);dDisc(head,...hq(-2,-1),5.6,0,0);
   dShade(B,head,C,null,null,false);
   /* 鼻先（平たい円盤）。中ボスは鼻すじに古い傷 */
   const sn=hq(-17,1.2);B.disc(sn[0],sn[1],2.4*k,C[3],C[4],C[1],1);B.set(sn[0]-sg*k,sn[1]-.4*k,'#120a08',1);B.set(sn[0]-sg*k,sn[1]+.8*k,'#120a08',1);
   if(BP.snort>0&&!dd){/* 鼻息：白い小さな息が二つ */for(let j=0;j<2;j++){const q=add(sn,[sg*(-3*k-BP.snort*4-j*2),(j?2:-1)+Math.sin(T*.5+j)]);B.set(q[0],q[1],'#9a9090',5);B.set(q[0]-sg,q[1],'#6a6266',5)}}
   /* 耳：寝かせた三角（おびえ） */{const e0=hq(0,-6.5),e1=hq(5.5,-9-BP.brs*1.5),e2=hq(3,-4);B.poly([e0,e1,e2],C[2],C[3],C[1],1);B.set(...hq(3,-5.5),MA[1],1)}
   /* 中ボス：割れた額。何度も壁にぶつかってきた（弾かれると壁に激突する、の物語） */
   if(M){const a=hq(-4,-6),b=hq(-6.5,-4.5),c=hq(-6,-2.5);B.line(a[0],a[1],b[0],b[1],C[0]);B.line(b[0],b[1],c[0],c[1],C[0]);B.set(...hq(-3.5,-5.5),C[4],1);B.set(...hq(-7,-4),C[0],1)}
   /* 目：小さく、白目をむいている（おびえ）。紫の段では額に三つ目の細い目が開く（のまれるほど目が増える） */
   {const e=hq(-5,-3);if(!(BP.blink>0||dd>.7)){B.set(e[0],e[1],D.sclera,2);B.set(e[0]-sg,e[1],dd>.3?C[1]:D.eye,2);B.set(e[0]+sg,e[1],D.sclera,2);if(!BP.calm)B.set(e[0],e[1]+1,D.sclera,2);/* calm：気がそれている間は白目をむかない */B.set(e[0]-sg,e[1]-1,C[0],1);B.set(e[0],e[1]-1,C[0],1)}else B.line(e[0]-1,e[1],e[0]+1,e[1],C[0]);J.eye=e;
    if(D.third&&dd<.5){const f=hq(-2,-6);B.set(f[0],f[1]-1,D.eye,2);B.set(f[0],f[1],D.sclera,2);B.set(f[0],f[1]+1,D.eye,2)}
    if(D.vein){/* 赤い段から：目のまわりから首へ、くらやみの筋 */for(let i=0;i<2+D.vein;i++){const q=hq(-2+i*2.2,-1+((i*7)%3)*.8);B.set(q[0],q[1],MU[2],1)}}}
   /* 下あご（jaw）と牙。牙は体でいちばん明るい：合図はいつも牙の先に出る。中ボスの手前の牙は折れている */
   const jw=hq(-13,2.8+BP.jaw*2);{const m=new Set();dCurve(m,t=>LP(hq(-1,2.8),jw,t),2.8*k,1.6*k,8);dShade(B,m,C.map(c=>mix(c,'#000000',.15)),null,null,false)}
   const tusk=(base,far,broken)=>{const L=(M?11:9.5)*(broken?.38:1),pts=[];for(let i=0;i<=10;i++){const t=i/10,p=hq(base[0]-Math.sin(t*2.6)*L*.42+t*L*.2,base[1]-t*L*.9);pts.push(p)}
    const lit=!far||M;for(let i=0;i<pts.length;i++){const p=pts[i],c=!lit?TU[1]:i>pts.length-3?TU[3]:i>3?TU[2]:TU[1];if(i)B.line(pts[i-1][0],pts[i-1][1],p[0],p[1],c,2);else B.set(p[0],p[1],c,2);if(i<6&&!far){B.set(p[0]+sg,p[1],TU[1],2)}if(i<3)B.set(p[0]+sg,p[1]+1,TU[0],2)}
    if(broken){const e=pts[pts.length-1];B.set(e[0]-1,e[1],TU[0],2);B.set(e[0],e[1]-1,TU[2],2)}return pts[pts.length-1]};
   const tf=tusk([-13.5,1.4],true,false);J.tip=tusk([-15.5,2.2],false,M);if(M)J.tip=tf;/* 中ボスは折れていない奥の牙が合図の場所 */
   J.tipNear=J.tip;J.head=hq(-6,-3);J.snout=sn;J.hoofs=hoofs;J.back=Q(-6,-24);J.hip=Q(10,-10);J.tail=Q(16,-12);
   /* 気絶：頭のまわりを小さな星がまわる（ただの飾り、合図の色は使わない） */
   if(BP.daze>0)for(let i=0;i<3;i++){const a=T*.18+i*2.1,q=add(hq(-3,-9),[Math.cos(a)*5*k,Math.sin(a)*1.6*k]);B.set(q[0],q[1],'#b8b0a0',5);B.set(q[0],q[1]-1,'#6a645a',5)}
   /* 土ぼこり（足元） */
   if(BP.dust>0)for(let i=0;i<6;i++){const h=hsh(i,Math.floor(T/3)),q=[cx+MX(10+i*3+h*4)*k,cy-1-h*3*BP.dust];B.set(q[0],q[1],i%2?'#4a4048':'#6a5c64',5)}
   return J}
  /* ---- 資料集からここまで ---- */
  const BOAR={boar:{k:1,ox:8},boarM:{k:1.25,ox:4}};/* mobs.js の BOAR（k と、敵の位置から足元のまん中までのずれ ox） */
  /* 立ち絵（mobs.js の boarIdle）：まばたき、たてがみが息で少し立つ、ときどき鼻を鳴らす */
  function boarIdle(BP,t){BP.blink=(t%67<3)?1:0;BP.brs=.25+.15*Math.sin(t*.09);BP.snort=(t%53<6)?Math.sin((t%53)/6*Math.PI)*.6:0}
  /* ---- 姿勢（T105・T021・T022）：資料集のカード（mobs.js の boarCharge・b_wall・b_bored・bM_look・b_down、parried.js の boarBreak、hurt.js の b_hurt・b_enter）を、
     ゲームの撃の時刻で動かす。横の移動（後ずさり・走る・壁へ飛ぶ・戻る）はゲームの boarX が受け持つので、ここでは体の動きと、その場の小さなずれだけ ---- */
  const B_SPIN=[26,50,68,82,92],B_BACK=116;/* ひまなとき（b_bored）：向きを変え始める時刻と、主人公に気づいて向き直る時刻 */
  function boarFs(t){let s=1,v=1;for(const f of B_SPIN.concat([B_BACK])){if(t>=f+3)s=-s;else if(t>=f){const u=(t-f)/3;v=s*(1-2*u);return Math.abs(v)<.35?(v<0?-.35:.35):v}}return s}
  function boarMoth(t){const fl=Math.sin(t*1.3)*1.2;if(t<10)return[14+(10-t)*2,-26+fl+(10-t)];if(t<104)return[17,-15+fl];const d=t-104;return[17+d*.6,-15-d*1.1+fl]}
  const BDOWN={boar:{cover:[6,30],flash:36,n:18,len:96},boarM:{cover:[6,36],flash:42,n:28,len:110}};
  const ENTER_LEN={boar:150,boarM:170},BORED_LEN2={boar:176,boarM:150};
  /* 立ち絵（b_idle・bM_idle） */
  function stand(BP,t){boarIdle(BP,t);BP.cr=Math.max(0,Math.sin(t*.11))*.6;if(t%80>60&&t%80<70)BP.look=.3}
  /* 突進（boarCharge）：後ずさる（boarBk）→ 構えで止まる（はじめの5Fで頭を下げる。溜め突進は地を三回かいて鼻を鳴らす）→ 合図で走る → すくい上げ4F・粘り8F → 後ずさって戻る */
  function charge(BP,s,T){const bk=boarBk(s.back),crs=s.start+bk,c=s.cue,h=s.impact;
   if(T<crs){if(T>s.start){BP.run=-(T-s.start)/9;BP.runA=.55}return}
   if(T<c){const u=Math.min(1,(T-crs)/5);BP.hd=u;BP.cr=2*u;BP.x=1.5*u;BP.brs=.6+.4*u;BP.blink=0;
    if(s.red){const d=T-crs,pw=P.pawBoarM,iv=pw/3,n=Math.min(3,Math.floor(d/iv)),v=(d%iv)/iv;if(d<pw){BP.paw=Math.sin(v*Math.PI);BP.pawL=v;BP.dust=v>.5?1:0;BP.cr=-1.2*BP.paw}else BP.paw=0;BP.brs=.6+n*.3;BP.snort=(d>=pw&&d<pw+6)?1:0;BP.hd=Math.min(1,.4+n*.2)}return}
   if(T<h){BP.run=(T-c)/7;BP.runA=1;BP.gal=1;BP.hd=1;BP.brs=1;BP.dust=1;BP.blink=0;return}
   const d=T-h;if(s.res==='parry'){wall(BP,d);return}
   if(d<4){BP.hd=-.6;BP.jaw=1;BP.cr=-1;BP.brs=1;BP.blink=0}else if(d<12){BP.hd=-.4;BP.jaw=.6;BP.brs=1}else{BP.brs=.8;BP.trem=.4;if(d<40){BP.run=-(d-12)/9;BP.runA=.55}}}
  /* 弾くと壁に激突（b_wall の 36F から）：はね返って回りながら【壁へ】→ ひっくり返って足が宙をかく【宙をかく】→ 背中で一度はねて起き（中割りしない）→ 戻る */
  function wall(BP,d){const W0=P.wallBoar0,W1=P.wallBoar1;
   if(d<W0){const u=d/W0;BP.y=-Math.sin(u*Math.PI)*7;BP.roll=Math.PI*u;BP.hd=-.4;BP.brs=1;return}
   if(d<W0+W1){const q=d-W0;BP.roll=Math.PI;BP.y=q<6?-3*Math.sin(q/6*Math.PI):-2;BP.run=q/5;BP.runA=q<W1*.55?.5:.2;BP.daze=1;BP.blink=q%20<4?1:0;return}
   const q=d-W0-W1;BP.roll=q<3?Math.PI:0;BP.y=q<3?-2-q*2:q<8?-6*(1-(q-3)/5):0;BP.dust=q>=6&&q<14?1:0;BP.daze=q<20?1:0;BP.trem=.6;if(q>P.wallBoar2&&q<P.wallBoar2+P.wallBoar3){BP.run=q/6;BP.runA=.6}}
  /* ブレイク（b_brk）：ひっくり返ったまま、起きられない。足が弱く宙をかき、ときどき震える */
  function brk(BP,t){BP.x=4;BP.roll=Math.PI;BP.y=-2;BP.run=t/9;BP.runA=.15+Math.max(0,Math.sin(t*.05))*.1;BP.daze=0;BP.hd=(BP.hd||0)+.3;BP.trem=(t%60<14)?.5:0;BP.blink=t%24<5?1:0}
  /* 立て直し（b_rec の after＝壁の起き上がり）：背中で一度はねて、ぱっと起きる */
  function rec(BP,d){BP.roll=d<3?Math.PI:0;BP.y=d<3?-2-d*2:d<8?-6*(1-(d-3)/5):0;BP.dust=d>=6&&d<14?1:0;BP.daze=d<20?1:0;BP.trem=.6;BP.x=4*(1-Math.min(1,d/20))}
  /* 出現（b_enter・bM_enter）。x は画面の上でずらす（sdx） */
  function enter(BP,M,t){if(!M){if(t<24){BP.x=lerp(34,6,t/24);BP.run=t/6;BP.runA=1;BP.gal=1;BP.hd=.3;BP.dust=1}
    else if(t<34){const u=(t-24)/10;BP.x=lerp(6,0,Math.sin(u*Math.PI/2));BP.hd=-.5;BP.cr=-1;BP.brs=1.5;BP.dust=1;BP.runA=0}
    else if(t<70){BP.hd=-.3;BP.brs=1.5;BP.trem=1;BP.look=t<50?.6:0;BP.x=t<50?0:lerp(0,3,(t-50)/20)}
    else{const u=Math.min(1,(t-70)/14);BP.x=3*(1-Math.min(1,(t-84)/30>0?(t-84)/30:0));BP.hd=lerp(-.3,0,u);BP.brs=lerp(1.5,.3,u);BP.trem=1-u}return}
   if(t<60){BP.x=lerp(30,0,t/60);BP.run=t/12;BP.runA=.55;BP.hd=.2}else if(t<90){BP.hd=-.35;BP.snort=(t%14<5)?1:0;BP.brs=.6}
   else if(t<120){const u=(t-90)/30;BP.look=Math.sin(u*Math.PI*4)*.35*(1-u);BP.brs=1.2;BP.trem=.6}else{const u=Math.min(1,(t-120)/12);BP.hd=lerp(-.1,0,u);BP.brs=lerp(1.2,.3,u)}}
  /* ひまなとき：突進イノシシは尾を追って回る（b_bored）、大イノシシは下をかいでおびえる（bM_look）。光らない */
  function bored(BP,M,t){if(M){if(t>=10&&t<50){const u=Math.min(1,(t-10)/8);BP.hd=1.3*u;BP.cr=1.5*u;BP.snort=(t%8<3)?.8:0}
    if(t>=50&&t<56){BP.hd=-.2;BP.look=1;BP.brs=1.4;BP.x=2}if(t>=56&&t<110){BP.hd=-.1;BP.look=.8;BP.brs=1.4;BP.x=2+Math.min(3,(t-56)*.2);BP.trem=1;BP.blink=0}
    if(t>=110){const u=Math.min(1,(t-110)/20);BP.look=.8*(1-u);BP.brs=1.4-u;BP.x=5*(1-u);BP.trem=1-u}return}
   BP.fs=boarFs(t);BP.calm=t<B_BACK?1:0;if(t>=12&&t<26){BP.brs=.5+.3*Math.sin(t*.9);BP.look=.25}
   if(t>=26&&t<104){const sp=t<68?.6:.9;BP.run=(t-26)/(t<68?6:4.5);BP.runA=sp;BP.hd=.15;BP.brs=.7;BP.x=Math.sin((t-26)*.12)*3;BP.snort=(t%19<3)?.5:0}
   if(t>=104&&t<B_BACK){BP.run=0;BP.runA=0;BP.hd=-.1;BP.look=.6;BP.x=3}
   if(t>=B_BACK&&t<146){const d=t-B_BACK;BP.x=3-Math.min(3,d*.5);BP.y=d<8?-Math.sin(d/8*Math.PI)*3:0;BP.brs=1.4;BP.look=d<4?.8:.3;BP.trem=d<24?1:0;BP.blink=0}
   if(t>=146){const u=Math.min(1,(t-146)/16);BP.brs=1.4-1.1*u;BP.snort=(t>=150&&t<158)?.9:0}}
  /* 撃破（b_down・bM_down）：鳴いて前足が折れ、泥が足元から全身をのぼり、閃光とともに消える（閃光とかけらは koFx） */
  function down(BP,M,t){const D=BDOWN[M?'boarM':'boar'];if(t<6){BP.hd=-.5;BP.brs=1.4;BP.x=2;BP.jaw=1}
   else if(t<=D.flash){const u=Math.min(1,(t-6)/16);BP.dead=u*.7;BP.cr=3*u;BP.hd=1.1*u;BP.y=4*u;BP.brs=1.4*(1-u);BP.x=2;if(t>D.flash-8){BP.trem=2;BP.y-=.5}}else BP.hide=1}
  /* やられ（b_hurt・bM_hurt）：鳴いて頭をはね上げ、二太刀目で後ろへずり下がって震える。大はほとんど下がらず、首を振る */
  function hurt(BP,M,a,b){const A=kb(a,6),Bk=kb(b,9),s=M?.55:1;BP.x=(BP.x||0)+(3*A+6*Bk)*s;BP.hd=(BP.hd||0)-.6*A-.5*Bk;BP.jaw=(BP.jaw||0)+A+Bk;if(A+Bk>.05)BP.brs=1;
   if(b>=0&&b<30){BP.trem=1;BP.blink=b<6?1:0}if(M&&b>16&&b<40)BP.look=(BP.look||0)+Math.sin((b-16)*.7)*.4*(1-(b-16)/24)}
  /* いまの姿勢：1フレームに1回。R は骨組みの状態（st） */
  function pose(e,R){const M=e.key==='boarM',t=G.anim,BP={tint:e.tint||'n'};boarIdle(BP,t);let key;const s=typeof boarStrike==='function'&&boarStrike();
   if(G.ko){key='ko';if(G.ko.down0!=null)down(BP,M,koDownD());else stand(BP,t)}
   else if(G.state==='enter'&&G.enter&&G.enter.rig){key='enter';enter(BP,M,G.enter.t)}
   else if(e.broken){key='brk';if(R.key!=='brk')R.brkAt=t;/* はね返って回り、ひっくり返ってから（b_brk は壁の動きから） */if(s&&s.res==='parry'&&G.et-s.impact<P.wallBoar0)wall(BP,G.et-s.impact);else brk(BP,t-R.brkAt)}
   else if(R.recAt!=null&&t-R.recAt<P.wallBoar2+20){key='rec';rec(BP,t-R.recAt)}
   else if(s){key='atk';charge(BP,s,G.et)}
   else if(G.bored&&G.state==='cmd'&&e===G.en){key='bored';bored(BP,M,t-G.bored.at)}
   else{key='idle';stand(BP,t)}
   if(key!==R.key){if(R.key==='brk'&&key!=='ko'){R.recAt=t;key='rec';rec(BP,0)}if(R.key==='bored'&&R.fs<0){R.turnAt=t}R.key=key}
   /* ひまなときを背を向けた所で打ち切ったら、3Fで主人公へ向き直る（背を向けたまま構えへ飛ばない） */
   if(key!=='bored'&&R.turnAt!=null&&t-R.turnAt<3){const u=(t-R.turnAt)/3,v=-1+2*u;BP.fs=Math.abs(v)<.35?(v<0?-.35:.35):v}
   R.fs=BP.fs==null?1:BP.fs;
   if(e.hurt>0&&!R.lastHurt){const two=R.hurt.length&&t-R.hurt[R.hurt.length-1].at<30;R.hurt.push({at:t,two})}R.lastHurt=e.hurt;R.hurt=R.hurt.filter(h=>t-h.at<60);
   if(key!=='ko'&&key!=='brk'&&R.hurt.length){let a=-1,b=-1;for(const h of R.hurt){if(h.two)b=t-h.at;else a=t-h.at}hurt(BP,M,a,b)}
   /* 出現の横のずれは画面の上で（sdx） */R.sdx=key==='enter'?Math.round((BP.x||0)*BOAR[M?'boarM':'boar'].k):0;if(key==='enter')BP.x=0;
   R.boredT=key==='bored'?t-G.bored.at:null;R.downD=key==='ko'&&G.ko.down0!=null?koDownD():null;return BP}
  /* 撃破の泥（b_down の fx）：泥が足元から全身をのぼり、のぼりきると体は泥の塊になる */
  function mud(B,J,M,d){const D=BDOWN[M?'boarM':'boar'],k=BOAR[M?'boarM':'boar'].k,u=Math.max(0,Math.min(1,(d-D.cover[0])/(D.cover[1]-D.cover[0])));if(u<=0||J.gone)return;
   const top=H-u*u*(3-2*u)*30*k;for(let i=0;i<B.c.length;i++){if(B.t[i]!==1||!B.c[i])continue;const x=i%B.w,y=i/B.w|0,edge=top+(hsh(x,3)-.5)*3;if(y>=edge){const L=parseInt(B.c[i].slice(1,3),16)+parseInt(B.c[i].slice(3,5),16)+parseInt(B.c[i].slice(5,7),16);const top1=y>0&&B.t[i-B.w]!==1;B.c[i]=y<edge+1.5||top1?'#3e2e54':L/765>.35?BMUD[2]:L/765>.18?BMUD[1]:BMUD[0]}}
   if(u<1)for(let x=0;x<B.w;x+=3)if(B.tag(x,Math.round(top))===1&&hsh(x,Math.floor(d/3))>.5)B.set(x,top-1,'#4e2c70',4)}
  /* ひまなときの羽虫（b_bored の fx）。光らない、くすんだ色 */
  function moth(B,J,t){if(t>=136||!J.tail)return;const m=boarMoth(t),s=boarFs(t)<0?-1:1,o=[J.tail[0]+(m[0]-16)*s*J.k,J.tail[1]+(m[1]+12)*J.k],w=(t>>1)&1;B.set(o[0],o[1],'#4a4238',5);B.set(o[0]-1,o[1]-w,'#2e2a26',5);B.set(o[0]+1,o[1]-w,'#2e2a26',5)}
  /* 溜め突進の土くれ（bM_paw の fx）と、走るときの速さの線（boarCharge の fx） */
  function chargeFx(B,J,s,T){if(!s)return;const c=s.cue,h=s.impact;if(T>=c&&T<h)for(let i=0;i<4;i++){const y=J.back[1]+6+i*4,x=J.hip[0]+6+((T*3+i*5)%9);B.line(x,y,x+5+i,y,s.red?'#7a3038':'#4a4458',5)}
   if(s.red){const d=T-(s.start+boarBk(s.back));if(d>=0&&d<P.pawBoarM&&d%(P.pawBoarM/3)>=P.pawBoarM/6){const f=J.hoofs[2]||J.hoofs[0];if(f)for(let i=0;i<4;i++)B.set(f[0]+4+i*2+((d*3+i)%3),f[1]-1-((i*5+d)%3),i%2?'#4a4048':'#6a5c64',5)}}}
  function draw(B,e){const R=st(e),M=e.key==='boarM',B0=BOAR[M?'boarM':'boar'],BP=pose(e,R),J=drawBoar(B,BOX+Math.round(B0.ox*B0.k),H,{k:B0.k,mid:M},BP,G.anim);
   if(R.downD!=null)mud(B,J,M,R.downD);if(R.boredT!=null&&!M)moth(B,J,R.boredT);if(R.key==='atk'&&!J.gone)chargeFx(B,J,boarStrike(),G.et);return J}
  /* 牙の先が、足元の画面の x からどれだけ前に出るか（当たりの姿勢。boarC で牙が主人公に届く位置を決める） */
  const TIP={};function tipOff(key){if(TIP[key]==null){const M=key==='boarM',B0=BOAR[key],B=new Buf(BRW,H),BP={};boarIdle(BP,0);Object.assign(BP,{hd:-.6,jaw:1,cr:-1,brs:1,blink:0});const J=drawBoar(B,BOX+Math.round(B0.ox*B0.k),H,{k:B0.k,mid:M},BP,0);TIP[key]=J.tip[0]-(BRW>>1)}return TIP[key]}
  return{draw,tipOff,enterLen:e=>ENTER_LEN[e.key==='boarM'?'boarM':'boar'],boredLen:e=>BORED_LEN2[e.key==='boarM'?'boarM':'boar'],down:e=>{const D=BDOWN[e.key==='boarM'?'boarM':'boar'];return{len:D.len,flash:D.flash,y:9,mat:{frag:['#1d1728','#2c2238','#7a4aa8','#110d17'],smoke:['#2c2238','#43365a']}}}}})();
 const isBR=e=>!!e&&e.kind==='boar';
 /* ---- 登録（T132） ---- */
 defKind({is:isBR,nat:true,own:true,act:true,dx:true,noTint:true,
  size:[BRW,H],draw:(B,e)=>BOR.draw(B,e),
  /* 合図はいつも牙の先（大イノシシは折れていない奥の牙） */
  tip:(e,R,x,y)=>R.J.tip?scr(R.J.tip,x,y,BRW,H):{x,y:y-12},star:(J,x,y)=>scr(J.head,x,y,BRW,H),
  down:e=>BOR.down(e),
  bored:e=>({len:BOR.boredLen(e),taps:[]}),
  enter:e=>BOR.enterLen(e),
  shw:e=>e.key==='boarM'?24:19});
});
