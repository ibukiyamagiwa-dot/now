/* ===== 骨組み：石なげ小鬼・小鬼のおかしら（design/v2/imp.js。T102・T103）。
   共有の部分（Buf・knight・st・mixP など）と入口（render・on・tip など）は js/24r-rig.js。ここの名前は、ほかの骨組みのファイルと一つの入れ物（RIG の中）を分けあう（RIG.def で登録し、読みこみ終わりに一つにまとめる。T129）。
   ほかの骨組みのファイルの名前も使えるが、使うときはそのファイルの名前を grep で引く。 ===== */
RIG.def('imp',function(){

 /* ===== 石なげ小鬼・小鬼のおかしら（design/v2/imp.js。T017） =====
    騎士の部品は使わない、小鬼だけの体（impFig）。約2頭身、猫背で腹が出て、腕が長く手が大きい。顔は1画素ずつ手で打ったドット絵（IMHEAD）。
    顔のドットを崩さないため、おかしら（1.25倍）はキャンバスを拡大せず、資料集と同じ k=.875 でそのまま描く（nat）。石は光らない */
 const IMV={n:{skin:['#34461e','#5e7a3a','#7e9a52','#9cb46a'],vein:0,eyes:0},r:{skin:['#4a2420','#8a4a3a','#aa6a52','#c4846a'],vein:1,eyes:0},
  k:{skin:['#1c1e1a','#3e4038','#5a5c52','#74766a'],vein:2,eyes:1},v:{skin:['#2a1c3a','#4e3a64','#6a5084','#8468a0'],vein:2,eyes:2}};
 const IMEYE='#cabe84',IMEYE2='#8a3a4a',IMTOOTH='#cfc6a6',IMMOUTH='#3a141a',IMTONGUE='#8a3a40',IMHAIR=['#d6caa4','#ece2c2','#a2967a'],IMSCAR='#a87a68',IMNAIL='#d8d0b4',
  ROCK=['#7a6e66','#a0948a','#463e3a'],ROCKHI='#cec4b6',SEAL=['#5e5a66','#807a8a','#33303a'],SEALG='#8a7030',
  IMRAG=['#5a4430','#7a6044','#2a1e14'],IMROPE='#9a8a64',IMNAVY=['#2e3a5e','#404e7a','#181e34'],IMNAVYG='#8a7030';
 /* 頭：記号は imp.js と同じ（x 黒の線／1〜4 肌／e 白目（にごった黄。光らない）／p 黒目／m 口の中／t 歯／n 耳の内側／o 舌／w u v 白い毛／s 古傷） */
 const IMHEAD={
  imp:{piv:[11,14],ctr:[8,7],
   face:["......xxxxx......","....xx443332x....","...x4433322221x..","...x433221222221x","..x4332212222221x",".x443333222222221x",".xx1111xx22222221x","..x1pee1122222221x","..xx1ee1122222221x",".x3x1122222222221x","x43x2222222222221x","x321x1xxxxx222221x",".x21xtmtmtx22221x.","..xx.xmmmtm1221x..","......x222221xx...",".......xxxxxx....."],
   ear:{at:[12,0],rows:["........xx",".......x4x","......x44x",".....x4n2x","....x4nn1x","...x3nn21x","..x3nn21x.",".x3nn21x..","x3nn21x...","x2221x....","xxxx......"]},
   earFlat:{at:[13,4],rows:["...xxxxx...","xxx44443xx.","x33nnnn21xx","x2211111x..","xxxxxxx...."]},
   mouth:{y:11,laugh:["x321xtmtmtx22221x",".x21xmmmmmx2221x.","..xx.xmoomt1221x.","......xt22221xx.."],o:["x321x1xxx1222221x",".x21xmmmx122221x.","..xx.xmmx11221x..","......x222221xx.."]},
   eye:[[4,7],[5,7],[6,7],[5,8],[6,8]],eyes:{wide:'epeee',shut:'xx1x2',daze:'xexxe'},
   vein:[[9,2],[10,3],[10,4],[11,5],[12,6]],third:[[7,3],[8,3]],more:[[[12,9],[13,9]],[[11,2],[12,2]]]},
  impM:{piv:[14,19],ctr:[11,9],front:15,
   face:["........xxxxxx........","......xx4443332x......",".....x44433322221x....","....x4433221111221x...","...x443322222222221x..","...x4332211111122221x.","..x43322222222222221x.",".xuuuuu43222222222221x","xuuwwwwwv22222222221x.",".xvwvwvvx12222222221x.","..xx1eeesx12222222221x.","...x1111x1s222222221x..","...x112222222222222x...","...x222222222222221x...","...x12222222222221x....","...xuuuuuuuuu12221x...","..xuuuuuuuuuuuuu221x","..xuuuwuuuuwuuuuw121x",".xuwwwwuwwwwwwwwv121x..",".xvxwvxwwvxwvxwvx1x....","....xwwvwwvwwvwwx1x....","....xwwvwwvwwvwx.......",".....xwvwwvwwvx........",".....xwvwwvwvx.........","......xvwwvwx..........","......xwvwvx...........",".......xvwx............"],
   ear:{at:[15,0],rows:["...........ww","..........xwx",".........x4nx","........x4n.x",".......x4nn1x","......x4nnn1x",".....x3nnn21x","....x3nnn21x.","...x3nnn21x..","..x3nn221x...",".x32n21x.....","x22221x......","xxxxx........"]},
   earFlat:{at:[16,6],rows:["...xxxxxxx....","xxx4444443xxww","x33nnnn.n21xx.","x22111111x....","xxxxxxxxx....."]},
   mouth:{y:19,laugh:[".xvxxmoomxxwvxwvx1x"],o:[".xvxwxmmxwxwvxwvx1x"]},
   eye:[[5,9],[6,9],[7,9],[5,10],[6,10]],eyes:{wide:'epeee',shut:'xx1x2',daze:'xexxe'},
   vein:[[12,2],[13,3],[14,4],[15,5],[16,6],[17,7]],third:[[9,4],[10,4]],more:[[[16,11],[17,11]],[[14,1],[15,1]]],beard:[9,26]}};
 function imGrid(Hd,Q){const g=Hd.face.map(r=>r.split(''));const put=(ox,oy,rows)=>rows.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='.')return;const Y=oy+y,X=ox+x;while(g.length<=Y)g.push([]);while(g[Y].length<=X)g[Y].push('.');g[Y][X]=c}));
  const ear=Q.ear>=.5?Hd.earFlat:Hd.ear;put(ear.at[0],ear.at[1],ear.rows);
  const g2=Q.grin||0;if(Q.ear>=.5)put(0,Hd.mouth.y,Hd.mouth.o);else if(g2>=.6)put(0,Hd.mouth.y,Hd.mouth.laugh);
  const es=Q.daze?'daze':(Q.ear>=.5||Q.ear<=-.5)?'wide':g2>=.9?'shut':null;if(es)Hd.eye.forEach(([x,y],i)=>{g[y][x]=Hd.eyes[es][i]});
  const at=(x,y)=>(g[y]&&g[y][x])||'.';return g.map((r,y)=>r.map((c,x)=>c==='x'&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>at(x+a,y+b)==='.')?'.':c))}
 function imStamp(B,Hd,Q,at,a,V,y0){y0=y0||0;const g=imGrid(Hd,Q),sk=V.skin,col={'1':sk[0],'2':sk[1],'3':sk[2],'4':sk[3],x:OUT,p:OUT,e:IMEYE,m:IMMOUTH,t:IMTOOTH,n:mixC(sk[0],'#9a4a4a',.45),o:IMTONGUE,w:IMHAIR[0],u:IMHAIR[1],v:IMHAIR[2],s:IMSCAR,k:sk[0]};
  const ax=Math.round(at[0]),ay=Math.round(at[1]),[px0,py0]=Hd.piv,c=Math.cos(a),sn=Math.sin(a),h=g.length,w=Math.max(...g.map(r=>r.length));
  const L2D=(lx,ly)=>{const dx=lx+.5-px0,dy=ly+.5-py0;return[ax+dx*c-dy*sn,ay+dx*sn+dy*c]};
  if(a===0){g.forEach((r,y)=>r.forEach((ch,x)=>{if(ch!=='.'&&y>=y0)B.set(ax+x-px0,ay+y-py0,col[ch],1)}))}
  else{const Rr=Math.hypot(w,h)+2;for(let Y=Math.floor(ay-Rr);Y<=ay+Rr;Y++)for(let X=Math.floor(ax-Rr);X<=ax+Rr;X++){const dx=X+.5-ax,dy=Y+.5-ay,lx=Math.floor(dx*c+dy*sn+px0),ly=Math.floor(-dx*sn+dy*c+py0);const ch=ly>=y0&&g[ly]&&g[ly][lx];if(ch&&ch!=='.')B.set(X,Y,col[ch],1)}}
  const put=(x,y,cc)=>{const d=L2D(x,y);B.set(Math.floor(d[0]),Math.floor(d[1]),cc,1)};
  if(y0)return{ctr:L2D(Hd.ctr[0],Hd.ctr[1]),L2D};
  /* 覚悟の段：頭に黒い筋、光らない目が増える */
  if(V.vein>=1)Hd.vein.forEach(([x,y])=>put(x,y,'#1a1220'));
  if(V.eyes>=1){put(Hd.third[0][0],Hd.third[0][1],IMEYE2);put(Hd.third[1][0],Hd.third[1][1],OUT)}
  if(V.eyes>=2)for(const e2 of Hd.more){put(e2[0][0],e2[0][1],IMEYE2);put(e2[1][0],e2[1][1],OUT)}
  return{ctr:L2D(Hd.ctr[0],Hd.ctr[1]),L2D}}
 /* 石：光らせず、ふちの明るい一点で数えやすくする。封印の石には閉じた門の紋章（くすんだ金）と爪で削った欠け */
 function rock(B,x,y,r,c){B.disc(x,y,r,(c||ROCK)[0],(c||ROCK)[1],(c||ROCK)[2]);if(!c&&r>=1.5)B.set(x-r*.45,y-r*.45,ROCKHI,1)}
 const BIGR=7.4,impRockR=k=>2.2*k/.7;
 function sealRock(B,x,y,r){rock(B,x,y,r,SEAL);for(let a=Math.PI;a<=Math.PI*2.01;a+=.3)B.set(x+Math.cos(a)*r*.5,y+Math.sin(a)*r*.5+r*.1,SEALG,2);B.line(x-r*.5,y+r*.12,x-r*.5,y+r*.5,SEALG);B.line(x+r*.5,y+r*.12,x+r*.5,y+r*.5,SEALG);B.line(x,y-r*.35,x,y+r*.5,SEALG);
  B.line(x+r*.35,y-r*.8,x+r*.75,y-r*.15,SEAL[2]);B.line(x+r*.42,y-r*.7,x+r*.8,y-r*.1,SEAL[2]);for(const[dx,dy]of[[-.3,-.6],[.6,.3],[-.7,.0]])B.set(x+r*dx,y+r*dy,SEAL[2],2)}
 function imArm(B,sh,el,hd,k,sk,front){const b=front?sk[1]:sk[0],h=front?sk[2]:sk[1],l=sk[0];
  B.thick(sh,el,1.05*k,b,h,l);B.thick(lerpP(el,hd,.1),lerpP(el,hd,.8),1.35*k,b,h,l);B.disc(el[0],el[1],1.25*k,b,h,l);imHand(B,el,hd,k,sk,front,true)}
 function imHand(B,el,hd,k,sk,front,arm){const b=front?sk[1]:sk[0],h=front?sk[2]:sk[1],l=sk[0];const u=[hd[0]-el[0],hd[1]-el[1]],L=Math.hypot(u[0],u[1])||1,d=[u[0]/L,u[1]/L],n=[-d[1],d[0]];B.disc(hd[0],hd[1],1.75*k,b,h,l);
  for(const s2 of[-1,0,1]){const p=[hd[0]+d[0]*2.2*k+n[0]*s2*1.3*k,hd[1]+d[1]*2.2*k+n[1]*s2*1.3*k];B.set(p[0],p[1],front||!arm?b:l,1);B.set(p[0]+d[0]*1.1,p[1]+d[1]*1.1,IMNAIL,1)}}
 function imLeg(B,hp,kn,ft,k,sk,front){const b=front?sk[1]:sk[0],h=front?sk[2]:sk[1],l=sk[0];
  B.thick(hp,kn,1.55*k,b,h,l);const an=[ft[0]+.5*k,ft[1]-1.6*k];B.thick(kn,an,1.05*k,b,h,l);B.disc(kn[0],kn[1],1.3*k,b,h,l);
  B.poly([[ft[0]-5.5*k,ft[1]],[ft[0]+2.2*k,ft[1]],[ft[0]+1.8*k,ft[1]-2.4*k],[ft[0]-1.6*k,ft[1]-2.2*k],[ft[0]-4.5*k,ft[1]-1.2*k]],b,h,l);
  for(const i of[0,1.6])B.set(ft[0]-5.8*k+i*k,ft[1]-.6,IMNAIL,1)}
 /* 背中側の封印の石（おかしら）と、手の石・お手玉・頭の上の大岩 */
 function impBehind(B,J,S,Q){if(S.big&&!(Q.bigUp>0)&&!Q.bigGone)sealRock(B,J.hip[0]+(14*J.k)+3+(Q.bigX||0),H-BIGR+.5,BIGR)}
 function impFront(B,J,S,Q,T){const k=J.k,rr=impRockR(k);
  if(Q.rF)rock(B,J.hdF[0]-1,J.hdF[1]-rr*.7,rr);if(Q.rB)rock(B,J.hdB[0],J.hdB[1]-rr*.7,rr);
  if(Q.jug>0&&Q.jn>0){const c=J.jc||[J.head[0]-13*k/.7,J.head[1]+1],per=Q.jugP||39,TJ=Q.jT!=null?Q.jT:T;for(let i=0;i<Q.jn;i++){const a=(TJ/per+i/3)*TAU;rock(B,c[0]+Math.cos(a)*4*k,c[1]+Math.sin(a)*7*k,rr)}}
  if(Q.bigUp&&J.big)sealRock(B,J.big[0],J.big[1],BIGR)}
 /* 描く順：封印の石→マント→奥の腕→奥の脚→胴（こぶ・腹・腰巻・袋）→手前の脚→（大岩なら手前の腕）→首と頭→あごひげ→手前の腕→ひげの手前側→石 */
 function imDraw(B,ox,oy,S,P0,T,tint){const Q=Object.assign({},PDEF,IMPOSE,P0);Q.cr=(Q.cr||0)*.62;
  const J=joints(ox,oy,S,Q);J.P=Q;const k=S.k,V=IMV[tint]||IMV.n,sk=V.skin,L=-J.lean,h=J.hip,R=v=>add(h,rot(v,L)),isM=!!S.big;
  impBehind(B,J,S,Q);
  if(isM){const w=Math.sin(T*.06)*1.2,top=[R([-1.5*k,-11.5*k]),R([3*k,-12*k]),R([7*k,-9*k]),R([(10.5+w*.5)*k,-2*k])],hem=[],n=6,x0=h[0]+(11+w)*k,x1=h[0]+.5*k;
   for(let i=0;i<=n;i++){const t2=i/n;hem.push([lerp(x0,x1,t2),oy-2-((i%2)?3.5*k:0)-t2*3*k])}B.poly([...top,...hem,R([0,-2*k])],IMNAVY[0],IMNAVY[1],IMNAVY[2]);
   for(let i=0;i<=24;i++){const u=i/24;if(hs(i,7)<.3)continue;const p=u<.5?lerpP(top[2],top[3],u*2):lerpP(top[3],hem[0],(u-.5)*2);B.set(p[0],p[1],IMNAVYG,2)}
   const m=R([7*k,-5*k]);for(let a2=Math.PI;a2<=Math.PI*1.55;a2+=.3)B.set(m[0]+Math.cos(a2)*2,m[1]+Math.sin(a2)*2,IMNAVYG,2);B.line(m[0]-2,m[1],m[0]-2,m[1]+2,IMNAVYG,2)}
  const hb=R([-1.8*k,-10.5*k]),HD=IMHEAD[isM?'impM':'imp'];let a=-Q.lean*.35-Q.hd;if(Math.abs(a)<.12)a=0;
  {const dx=HD.ctr[0]+.5-HD.piv[0],dy=HD.ctr[1]+.5-HD.piv[1];J.head=[Math.round(hb[0])+dx*Math.cos(a)-dy*Math.sin(a),Math.round(hb[1])+dx*Math.sin(a)+dy*Math.cos(a)]}
  if(Q.bigUp){const top=J.head[1]-HD.ctr[1]-1,c1=[J.head[0]+1,top-BIGR+3],c0=[J.hip[0]+(14*k)+3,oy-BIGR+.5],u=Math.min(1,Q.bigUp),e2=u*u*(3-2*u),c=[c0[0]+(c1[0]-c0[0])*e2,c0[1]+(c1[1]-c0[1])*e2];J.big=c;
   for(const[s2,sh,ky]of[[-1,J.shF,'F'],[1,J.shB,'B']]){const hd=[c[0]+s2*(BIGR-1),c[1]+2],d=Math.hypot(hd[0]-sh[0],hd[1]-sh[1]),Lr=Math.max(7*k,d/2+.6);J['hd'+ky]=hd;J['el'+ky]=ik(sh,hd,Lr,Lr,s2<0?1:-1)}}
  if(Q.jug>0&&Q.jn>0){const kk=k/.7,c=[J.head[0]-13*kk,J.head[1]+1],per=Q.jugP||39;J.jc=c;const bob=Math.sin((Q.jT!=null?Q.jT:T)/per*Math.PI*6)*1;for(const[s2,sh,ky]of[[-1,J.shF,'F'],[1,J.shB,'B']]){const hd=[c[0]+s2*3*k,c[1]+7*k+(s2<0?bob:-bob)],d=Math.hypot(hd[0]-sh[0],hd[1]-sh[1]),Lr=Math.max(7*k,d/2+.6);J['hd'+ky]=hd;J['el'+ky]=ik(sh,hd,Lr,Lr,1)}}
  imArm(B,J.shB,J.elB,J.hdB,k,sk,false);imLeg(B,J.hpB,J.kneeB,J.footB,k,sk,false);
  B.poly([R([-2.5*k,-9.5*k]),R([2.5*k,-10.5*k]),R([5*k,-6.5*k]),R([3.5*k,.5*k]),R([-2.5*k,.5*k]),R([-4.5*k,-4*k])],sk[1],sk[2],sk[0]);
  B.disc(...R([2.4*k,-8*k]),3.2*k,sk[1],sk[2],sk[0]);
  const bc=R([-2.2*k,-3.6*k]);B.disc(bc[0],bc[1],5.3*k,sk[1],sk[3],sk[0]);
  B.set(bc[0]-1,bc[1]+1,sk[0],1);for(let i=0;i<3;i++)B.set(...R([(-1+i*.9)*k,(-6.8+i*.2)*k]),sk[0],1);
  for(let i=0;i<3;i++)B.set(...R([(4.6-i*.3)*k,(-7-i*1.6)*k]),sk[3],1);
  const rg=[R([-4.6*k,-.8*k]),R([4*k,-1*k]),R([4.6*k,2.6*k]),R([3*k,1.8*k]),R([2*k,3.4*k]),R([.4*k,2.2*k]),R([-1*k,3.8*k]),R([-2.6*k,2.4*k]),R([-4.2*k,3*k])];
  B.poly(rg,IMRAG[0],IMRAG[1],IMRAG[2]);
  for(let i=0;i<=8;i++){const p=R([lerp(-4.6,4.2,i/8)*k,(-.9-(i%2)*.3)*k]);B.set(p[0],p[1],i%2?IMROPE:mixC(IMROPE,'#000000',.4),1)}
  if(!Q.noPouch){const pc=R([3.6*k,1.8*k]);B.disc(pc[0],pc[1],2.5*k,IMRAG[0],IMRAG[1],IMRAG[2]);B.line(pc[0]-1,pc[1]-2.2*k,pc[0]+1,pc[1]-2.2*k,IMROPE);B.set(pc[0]-1,pc[1]-2.6*k,ROCK[1],1);B.set(pc[0]+1,pc[1]-2.8*k,ROCK[0],1)}
  imLeg(B,J.hpF,J.kneeF,J.footF,k,sk,true);
  if(Q.bigUp)imArm(B,J.shF,J.elF,J.hdF,k,sk,true);
  B.thick(R([-.5*k,-9*k]),hb,1.6*k,sk[1],sk[2],sk[0]);
  const ST=imStamp(B,HD,Q,hb,a,V);J.head=ST.ctr;J.hb=hb;
  if(HD.beard){const kk=k/.7,c0=ST.L2D(HD.beard[0],HD.beard[1]-.5),sw=Math.sin(T*.07)*1+Q.lean*4,up=Q.ear>=.5?1:0;
   const end=[c0[0]+sw+(up?-5*kk:1.5*kk),c0[1]+(up?2:3.5)*kk],mid=[lerp(c0[0],end[0],.5)+(up?-2:1.2)*kk,lerp(c0[1],end[1],.5)];
   J.beard=[mid,end];J.beardDraw=()=>{B.tube(c0,mid,end,1.1*kk,.5*kk,IMHAIR[0],IMHAIR[1],IMHAIR[2],1);B.set(end[0],end[1]-1,IMROPE,1);B.set(end[0]+1,end[1]-1,IMROPE,1);B.disc(end[0]+.5,end[1]+1.4,1.2*kk,SEAL[0],SEAL[1],SEAL[2],1);B.set(end[0]+.5,end[1]+1.4,SEALG,1)}}
  if(Q.stroke>0&&J.beard){const b=ST.L2D(9,22.5+Math.sin(T*.22)*2.5),hd=[b[0]+1,b[1]],d=Math.hypot(hd[0]-J.shF[0],hd[1]-J.shF[1]),L2=Math.max(7*k,d/2+.6),u2=Math.min(1,Q.stroke);J.hdF=lerpP(J.hdF,hd,u2);J.elF=ik(J.shF,J.hdF,L2,L2,1)}
  if(!Q.bigUp)imArm(B,J.shF,J.elF,J.hdF,k,sk,true);
  if(HD.front){imStamp(B,HD,Q,hb,a,V,HD.front);if(J.beardDraw)J.beardDraw();if(Q.stroke>.5&&!Q.bigUp)imHand(B,J.elF,J.hdF,k,sk,true)}
  if(V.vein>=2){for(const[a2,b2]of[[J.shF,J.elF],[J.elF,J.hdF]])for(let i=0;i<4;i++)B.set(lerp(a2[0],b2[0],i/4)+(i%2),lerp(a2[1],b2[1],i/4),'#1a1220',2)}
  impFront(B,J,S,Q,T);
  return J}
 const IMPOSE={ua:2.0,fa:2.4,sw:null,ua2:1.5,fa2:2.0,ff:-6,fb:6,cr:2.4,lean:.16,hd:-.05};
 const IMP={k:.7,hk:2.05,lk:.5,tk:.66},IMP_M=Object.assign({},IMP,{k:.875,big:true});
 const IMBASE=Object.assign({},PDEF,IMPOSE,{x:0,ear:0,grin:0,rF:0,rB:0,jug:0,jn:0,bigUp:0,bigGone:0,bigX:0,daze:0,stroke:0});
 /* 立ち絵（im_idle・imM_idle）：息で腰がわずかに上下する（96F） */
 const imIdlePP=(Q,t)=>{Q.cr=(Q.cr||0)+Math.abs(Math.sin(t*Math.PI/48))*.5;return Q};
 const imIdle=t=>imIdlePP(Object.assign({},IMBASE),t);
 /* ---- 小鬼の技（imp.js の im_two・imM_three・imM_big。T102）：資料集のキーを、ゲームの撃の時刻（構え始め・ポイ・赤い光・当たり）に置き直す ----
    構えで数が分かる：両手に一つずつ＝二つ、お手玉＝三つ、封印の石を頭の上へ＝大きな岩。ポイの2F前に振りかぶり、ポイで投げる。
    ひざ（二つ投げ）とお手玉（三つ投げ）で、最初のポイの1拍前から拍をとる。手の石は投げたら減る */
 const IMW1={ua:-2.5,fa:-2.0,rF:1},IMW1J={ua:-2.5,fa:-2.0},IMR1={ua:-1.0,fa:-.55,rF:0,lean:.24},IMW2={ua2:-2.3,fa2:-1.9,rB:1},IMR2={ua2:-1.0,fa2:-.6,rB:0,lean:.24};
 const IM2={ua:1.6,fa:-.4,ua2:1.3,fa2:-.7,rF:1,rB:1,cr:3.2,lean:.12,grin:.6};/* 二つ投げ：両手に石を一つずつ */
 const IMJ={ua:2.6,fa:-2.3,ua2:2.4,fa2:-2.0,jug:1,jn:3,cr:2.6,lean:.02,hd:-.25,grin:.8};/* 三つ投げ：三つでお手玉 */
 const IMB={ua:-1.85,fa:-1.6,ua2:-1.4,fa2:-1.75,bigUp:1,cr:4.2,lean:-.04,ff:-8,fb:8,hd:-.1,grin:.2};/* 大きな岩：封印の石を頭の上へ */
 const IMBT={ua:2.5,fa:2.8,ua2:2.3,fa2:2.7,bigUp:0,cr:3,lean:.42,ff:-9,fb:7,grin:1};/* 投げつけたあと */
 const IMBIG_FLY=8;/* 大きな岩は、当たりの8F前に手を離れる（ゲームの BIG_FLY と同じ） */
 const imMain=s=>isMain(s)&&(s.lob||s.mv==='big');
 const IA=(...o)=>Object.assign({},...o);
 function imKeys(e){const ss=G.strikes.filter(imMain),ks=[];let last=0;const put=(t,p,ez)=>{t=Math.max(t,last);ks.push({t,p,e:ez});last=t};if(!ss.length)return{ks:[{t:0,p:{}}],ss,end:0};
  const s0=ss[0],L=ss[ss.length-1];
  if(s0.mv==='big'){const S=s0.start,Hh=s0.impact;put(S,{});put(S+10,IMB,'out');put(Hh-14,IMB);put(Hh-12,IA(IMB,{lean:-.2,cr:3.6}),'out');put(Hh-IMBIG_FLY,IMBT,'in');put(Hh-2,IMBT);put(Hh+22,IMBT);put(Hh+42,{},'io');put(Hh+62,{})}
  else if(s0.lob&&e.key==='impM'){const J0=IMJ;put(s0.start,{});put(s0.start+8,J0,'out');
   ss.forEach((s,i)=>{put(s.cue-2,IA(J0,IMW1J),'out');put(s.cue,IA(J0,IMR1),'in')});put(L.cue+16,{grin:1},'io');put(L.impact+30,{},'io')}
  else{put(s0.start,{});put(s0.start+8,IM2,'out');const a=ss[0],b=ss[1];put(a.cue-4,IM2);put(a.cue-2,IA(IM2,IMW1),'out');put(a.cue,IA(IM2,IMR1),'in');
   if(b){put(b.cue-4,IA(IM2,IMR1,IMW2),'out');put(b.cue-2,IA(IM2,IMR1,IMW2));put(b.cue,IA(IM2,IMR1,IMR2),'in')}put(L.cue+17,{grin:1},'io');put(L.impact+30,{},'io')}
  return{ks,ss,end:last}}
 function imKeyAt(ks,T){let a=ks[0],b=null;for(const k of ks){if(k.t<=T)a=k;if(k.t>=T){b=k;break}}const A=Object.assign({},IMBASE,a.p);if(!b||b===a)return A;
  const Bp=Object.assign({},IMBASE,b.p),u=EZ[b.e||'io'](cl01((T-a.t)/(b.t-a.t))),o={};for(const k in Bp)o[k]=typeof A[k]==='number'&&typeof Bp[k]==='number'?A[k]+(Bp[k]-A[k])*u:(u<.5?A[k]:Bp[k]);return o}
 /* 拍：二つ投げはひざで1拍、三つ投げはお手玉（石の数は投げるたびに減る）、大きな岩は重くてひざがふるえる */
 function imPP(Q,T,ss,M){const s0=ss[0];if(!s0||T<s0.start)return Q;
  if(s0.mv==='big'){if(T>=s0.start+10&&T<s0.impact-12){const q=(T>>1)&1;Q.x=(Q.x||0)+(q?.6:-.6);Q.cr=(Q.cr||0)+q*.5}if(T>=s0.impact-IMBIG_FLY)Q.bigGone=1;return Q}
  const B=s0.beats?s0.beats[0]:13,C=s0.cue;
  if(M){let n=0;for(const s of ss)if(T<s.cue)n++;Q.jn=n;if(!n)Q.jug=0;Q.jugP=3*B;Q.jT=T-(C-30)}
  else{if(T>=C-B&&T<C)Q.cr=(Q.cr||0)+Math.abs(Math.sin((T-(C-B))*Math.PI/B))*.9;if(T>=C)Q.rF=0;if(ss[1]&&T>=ss[1].cue)Q.rB=0}
  return Q}
 /* ---- 小鬼のパリィされ・ブレイク・やられ・撃破（imp.js の im_pry・imM_pry・imM_prybig・im_brk・im_rec・im_hurt・im_down。T018） ----
    弾かれるのは石。小鬼は、小＝びくっと首をすくめて目をむく、大（最後の一つ・大きな岩）＝両手を振り上げて地団駄（遊びをじゃまされた子ども） */
 function imPry(kind,hp){return kind==='s'?{ear:-1,hd:(hp.hd||0)-.25,x:(hp.x||0)+1,grin:0}:{ear:1,grin:0,ua:-2.6,fa:-2.3,ua2:-2.4,fa2:-2.1,lean:-.3,hd:-.3,cr:1}}
 /* ブレイク：しりもちをついて、後ろ手をつき、頭をふらふらさせて目を回す。袋から石がこぼれる */
 const IMBRK=t=>Object.assign({},IMBASE,{cr:7.5,lean:-.32+Math.sin(t*.1)*.04,ff:-12,fb:-3,ua:1.0,fa:.6,ua2:.8,fa2:.4,hd:.32+Math.sin(t*.13)*.12,ear:1,grin:0,x:2,daze:1});
 /* 撃破：飛び上がってひっくり返り、袋の石がころがり出る。体が足元の暗がりへ沈み、石だけが残る。資料集の140Fを【撃破の長さ】へ縮める */
 const IM_DOWN_SRC=140,IMDN={cr:7.5,lean:-.8,ff:-14,fb:-1,ua:-.6,fa:-.9,ua2:-.4,fa2:-.7,hd:.5,ear:1,daze:1};
 const IM_DOWN=[{t:0,p:{}},{t:6,p:{lift:6,ear:1,lean:-.3},e:'out'},{t:16,p:IMDN,e:'in'},{t:40,p:IA(IMDN,{ff:-12,fb:-3,ua:1.0,fa:.6,ua2:.8,fa2:.4,hd:.4})},{t:100,p:IA(IMDN,{lift:-62}),e:'in'},{t:140,p:IA(IMDN,{lift:-62})}];
 const imDownT=(e,d)=>Math.round(Math.max(0,d)*IM_DOWN_SRC/downLen(e));
 const KOIM={frag:['#5a5048','#3e3832','#8a7e70','#4a423a'],smoke:['#4a4038','#5e5248']},IM_FLASH=10,IM_FLASH_Y=12;
 function imState(e){const R=st(e),t=G.anim;if(R.memo===t&&R.posture)return R.posture;R.memo=t;const M=e.key==='impM';
  const has=G.strikes&&G.strikes.some(imMain);if(has&&R.skFor!==G.strikes){R.skFor=G.strikes;R.ik=imKeys(e)}
  const T0=!has?null:G.state==='enemy'?G.et:(G.state==='cmd'||G.state==='hero')&&G.eEnd!=null?G.et+(t-G.eEnd):null;R.curT=T0;
  let key,T;
  if(G.ko){key='ko';T=G.ko.down0!=null?imKeyAt(IM_DOWN,imDownT(e,koDownD())):(R.prev||imIdle(t))}
  else if(G.state==='enter'&&G.enter&&G.enter.rig){key='enter';T=imEnter(M,G.enter.t)}
  else if(e.broken){key='brk';T=IMBRK(t)}
  else if(R.recAt!=null&&t-R.recAt<12){key='rec';T=IA(imIdle(t),{grin:.4})}
  else if(T0!=null&&(G.state==='enemy'||T0<=R.ik.end)){key='atk';T=imPP(imKeyAt(R.ik.ks,T0),T0,R.ik.ss,M)}
  else if(G.bored&&G.state==='cmd'&&e===G.en){key='bored';T=imBored(M,t-G.bored.at)}
  else{key='idle';T=imIdle(t)}
  if(key!==R.key){const old=R.key;R.key=key;R.from=R.prev;R.at=t;
   if(key==='brk'){R.dur=16;R.ez='io';R.brkAt=t}else if(old==='brk'&&key!=='ko'){/* 立て直し：ぴょんと飛び起きて身構える（少し低くしゃがみすぎてから収まる） */R.dur=4;R.ez='back';R.recAt=t;key='rec';R.key='rec';T=IA(imIdle(t),{grin:.4})}else{R.dur=key==='idle'?20:6;R.ez='io'}}
  R.downD=key==='ko'&&G.ko.down0!=null?koDownD():null;if(R.downD!=null){R.prev=T;R.posture=T;return T}
  /* 出現は資料集のキーのまま。高さと横は画面の上でずらす */
  R.enterT=key==='enter'?G.enter.t:null;R.boredT=key==='bored'?t-G.bored.at:null;
  if(key==='enter'){R.sdx=Math.round((T.x||0)*(M?IMP_M:IMP).k);R.sdy=Math.round((T.lift||0)*(M?IMP_M:IMP).k);const o=IA(T,{x:0,lift:0});R.prev=o;R.posture=o;return o}R.sdx=0;R.sdy=0;
  let posture=T;if(R.from&&t-R.at<R.dur&&key!=='ko')posture=mixP(R.from,T,ease[R.ez](cl01((t-R.at)/R.dur)));
  if(key==='atk'||key==='bored'){for(const k of['jn','jug','jugP','jT','rF','rB','bigUp','bigGone','stroke'])if(T[k]!=null)posture[k]=T[k]}
  if(key==='brk'||key==='rec'){posture.daze=key==='brk'?1:0;posture.ear=key==='brk'?1:posture.ear}
  /* パリィされた撃を拾う（最後の撃なら大） */
  if(G.state==='enemy'&&has){const ss=G.strikes.filter(imMain),last=ss[ss.length-1];for(const s of ss){if(s.done&&s.res==='parry'&&!R.seen.has(s)){R.seen.add(s);const kind=s===last?'b':'s';
   R.rx.push({at:t-Math.max(0,G.et-s.impact),kind,T:imPry(kind,imPP(imKeyAt(R.ik.ks,s.impact),s.impact,R.ik.ss,M))})}}}
  R.rx=R.rx.filter(r=>t-r.at<STOP+60);
  if(key!=='ko'){for(const r of R.rx){const w=pryW(r,t-r.at);if(w>0){posture=mixP(posture,r.T,w);for(const k of['ear','grin'])if(w>.5)posture[k]=r.T[k]}}
   for(const r of R.rx){const d=t-r.at;if(d>=0&&d<STOP){posture=Object.assign({},posture);posture.x=(posture.x||0)+((t&1)?1:-1)*(r.kind==='b'?2:1.4)*(1-d/STOP)}
    /* 大：地団駄（4Fごとに足を踏みかえる） */const q=d-STOP;if(r.kind==='b'&&q>=0&&q<36&&key!=='brk'){const s2=(q>>2)&1;posture.ff=s2?-9:-5;posture.fb=s2?3:7;posture.cr=(posture.cr||0)+s2*.8}}}
  /* やられ：ぎゃっと飛び上がって耳を寝かせ、着地するとまたにやける（こりない）。ブレイク中は、頭をのけぞらせるだけ */
  if(e.hurt>0&&!R.lastHurt){const two=R.hurt.length&&t-R.hurt[R.hurt.length-1].at<30;R.hurt.push({at:t,two})}R.lastHurt=e.hurt;
  R.hurt=R.hurt.filter(h=>t-h.at<60);
  if(R.hurt.length&&key!=='ko'){let A=0,Bk=0;for(const h of R.hurt){if(h.two)Bk=Math.max(Bk,kb(t-h.at,9));else A=Math.max(A,kb(t-h.at,6))}const m=Math.max(A,Bk),lastH=t-R.hurt[R.hurt.length-1].at;posture=Object.assign({},posture);
   if(key==='brk'){posture.hd=(posture.hd||0)-.4*m;posture.ear=1}
   else{posture.lift=(posture.lift||0)+4*m;posture.ear=m>.3?1:0;posture.grin=m>.3?0:(lastH>=12?1:posture.grin);posture.lean=(posture.lean||0)-.25*m;posture.x=(posture.x||0)+2*A+3*Bk}}
  R.prev=posture;R.posture=posture;return posture}
 /* ブレイクで袋からこぼれた石（崩れてから20F後、腰の前の床に三つ） */
 function imSpill(B,J,R,t){if(R.key!=='brk'||R.brkAt==null||t-R.brkAt<20)return;for(let i=0;i<3;i++)rock(B,J.hip[0]+8+i*4,H-2,impRockR(J.k)*.8)}
 /* 撃破の後味：体が沈むあいだに足元へ暗がりが広がり、袋の石がころがり出て、石だけが残る（資料集の時刻で） */
 function imDownPost(B,J,e,d){const T=imDownT(e,d),k=J.k;
  for(let i=0;i<B.c.length;i++){const y=i/W|0;if(y>=H-0&&(B.t[i]===1||B.t[i]===2||B.t[i]===3)){B.c[i]=0;B.t[i]=0}}
  if(T>=40){const u=Math.min(1,(T-40)/60),x0=J.hip[0];for(let dx=-14;dx<=14;dx++){if(Math.abs(dx)<14*Math.min(1,u*1.5)+2&&hs(dx,T>>3)<.8)B.set(x0+dx,H-1,'#0c0910',4)}}
  if(T>=16){if(R_IMROCK[e.key]==null||T<20)R_IMROCK[e.key]=J.hip[0];const hx=R_IMROCK[e.key],n=e.key==='impM'?3:2;for(let i=0;i<n;i++){const u=Math.min(1,(T-16)/20);rock(B,hx-6+i*7+u*(i-1)*6,H-2,impRockR(k)*.9)}}}
 const R_IMROCK={};
 /* 石を投げる手（imp.js の handF）：飛ぶ石は、ここから出る */
 function hand(e,x,y){const R=st(e);if(!R.J)render(e,'n');const J=R.J;return scr(add(J.hip,[-5*J.k,-20*J.k]),x,y)}
 /* お手玉の音の輪（imM_three の fx）：受けるたびに小さな輪。光らない */
 function imJugFx(B,J,ss,T){const s0=ss[0];if(!s0||!s0.lob||!J.sc)return;const Bt=s0.beats[0],c=add(J.sc,[-5*J.k,-18*J.k]);for(const s of[{cue:s0.cue-Bt},...ss]){const d=T-s.cue;if(d<0||d>=3)continue;const r=2+d*.9;for(let a=-.8;a<=.8;a+=.2){B.set(c[0]-Math.cos(a)*r,c[1]+Math.sin(a)*r,'#a8a0b0',4);B.set(c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r,'#a8a0b0',4)}}}
 /* ---- 小鬼の出現・ひまなとき（imp.js の im_enter・imM_enter・im_bored・imM_bored。T019）。光らない ----
    出現：小鬼は上の暗がりから飛び降りて、しゃがんで着地し、ケケケと肩をゆらして笑う（110F）。
    おかしらは封印の石を背中で引きずって歩いてきて、止まって石をぽんとたたき、にやりとする（110F）。
    高さ（lift）と横（x）は、キャンバスの外へ出るので画面の上でずらす（dx・dy） */
 const IM_ENTER_LEN=110,IM_BORED_LEN=150,IMM_BORED_LEN=210,IM_DROP=[18,26];
 const IMK=a=>a.map(([t,p,e])=>({t,p,e}));
 const IM_ENTER=IMK([[0,{lift:70,ua:-2.4,fa:-2.2,ua2:-2.2,fa2:-2.0,cr:0}],[18,{lift:0,ua:-2.4,fa:-2.2,ua2:-2.2,fa2:-2.0,cr:0},'in'],[22,{cr:6,lean:.3}],[30,{cr:1.5},'out'],[40,{grin:1}],[70,{grin:1}],[90,{},'io'],[110,{}]]);
 const IMM_ENTER=IMK([[0,{x:44,ua2:.4,fa2:.2,lean:.3}],[56,{x:0,ua2:.4,fa2:.2,lean:.3},'lin'],[60,{ua2:-.9,fa2:-1.5,lean:.1},'out'],[64,{ua2:.6,fa2:.1,lean:.2},'in'],[68,{grin:1},'io'],[110,{}]]);
 function imEnter(M,t){const Q=imKeyAt(M?IMM_ENTER:IM_ENTER,t);if(M&&t<56){const s=Math.sin(t*TAU/16);Q.ff=-6+s*3;Q.fb=6-s*3}if(t>=40&&t<70)Q.lean=(Q.lean||0)+((t>>2)&1)*.06;return Q}
 /* 着地の土ぼこり（小鬼） */
 function imEnterFx(B,J,t){if(t<IM_DROP[0]||t>=IM_DROP[1])return;for(let i=0;i<6;i++)B.set(J.footF[0]-6+i*3,H-1-((t+i)%2),'#6a6278',4)}
 const IM_BORED=IMK([[0,{}],[16,{}],[28,{ua:2.6,fa:2.2,lean:.45,cr:4,hd:.3},'io'],[44,{ua:2.6,fa:2.2,lean:.45,cr:4,hd:.3}],[56,{ua:-2.6,fa:-2.6,rF:1,lean:.05,hd:-.2},'io'],[84,{ua:-2.6,fa:-2.6,rF:1,lean:.05,hd:-.2}],[92,{ua:-1.2,fa:-.4,rF:0,lean:-.12,hd:-.35,grin:1},'out'],[120,{grin:1},'io'],[150,{}]]);
 const IMM_BORED=IMK([[0,{}],[20,{}],[34,{ua2:.3,fa2:.15,hd:.7,lean:-.08},'io'],[130,{ua2:.3,fa2:.15,hd:.7,lean:-.08}],[144,{grin:1,stroke:1},'io'],[190,{grin:1,stroke:1}],[210,{}]]);
 function imBored(M,t){const Q=imIdlePP(imKeyAt(M?IMM_BORED:IM_BORED,t),t);
  if(M){if(t>=34&&t<130)Q.fa2=.15+Math.sin(t*.8)*.25}else{Q.rF=t>=44&&t<92?1:0;if(t>=92&&t<120)Q.cr+=((t>>2)&1)*.6}return Q}
 /* 小鬼：後ろへぽいと放った小石／おかしら：封印の石から飛ぶ石くず */
 function imBoredFx(B,J,M,t){if(!M){if(t>=92&&t<130){const d=t-92;rock(B,J.head[0]+4+d*1.6,J.head[1]-6-d*1.2+d*d*.09,1.6)}return}
  if(t>=36&&t<130&&(t%6)<2){const c=[J.hip[0]+12*J.k,H-9];for(let i=0;i<3;i++)B.set(c[0]+i-1,c[1]-((t+i)%3),ROCK[1],4)}}
 /* ---- 登録（T132） ---- */
 defKind({is:e=>e.kind==='imp',nat:true,own:true,act:true,dx:true,dy:true,noTint:true,
  posture:imState,draw:(B,e,R,posture,t)=>imDraw(B,OX,H,e.key==='impM'?IMP_M:IMP,posture,t,e.tint),
  pre:(B,J,e,R,posture,t)=>kinRx(B,J,R,t),
  post:(B,J,e,R,t)=>{if(R.key==='bored'&&G.bored&&J.tip)tapFx(B,Math.round(J.tip[0]),t-G.bored.at);
   if(R.key==='atk'&&R.ik&&e.key==='impM')imJugFx(B,J,R.ik.ss,R.curT);
   imSpill(B,J,R,t);if(R.downD!=null)imDownPost(B,J,e,R.downD);if(R.enterT!=null&&e.key==='imp')imEnterFx(B,J,R.enterT);if(R.boredT!=null)imBoredFx(B,J,e.key==='impM',R.boredT)},
  tip:(e,R,x,y)=>scr(R.J.big||R.J.hdF,x,y),
  down:e=>({len:downLen(e),flash:IM_FLASH,y:IM_FLASH_Y,mat:KOIM}),
  bored:e=>({len:e.key==='impM'?IMM_BORED_LEN:IM_BORED_LEN,taps:[]}),
  enter:()=>IM_ENTER_LEN});
});
