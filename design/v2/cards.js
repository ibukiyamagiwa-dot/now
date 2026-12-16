/* 覚悟の段（ページ全体で切りかえる）：n ふつう／r 赤い／k 黒い／v 紫の。段を描いてある敵（tintable）だけ変わる */
let KTINT=null;
/* いちばん大事な原則（2026-11-25）：合図は一回の攻撃ごとに、どの覚悟でも出す。連撃も一撃ごとに当たりの28F前に置く。
   意図して間の速い連撃（前の当たりから28Fより短い撃、「タタン」）は二回当たる一回の攻撃で、続きの撃の合図は覚悟「みならい」（MINARAI）だけ出す（ゲームの【速い連撃の二撃目以降の合図】＝0）。
   速くても残す合図：フェイントの紫の輪、別の「見る場所」に順に灯る合図（目・首・輪・触手など、at のあるもの）、残心に手を出したときの一撃。
   同じ場所にもう一度出る合図は、at があっても速い続きなら隠す（CUE_HIDE）。
   予告の連撃（yokoku。2026-11-26）は、予告で順とリズムを先に見せ、予兆は一撃目だけ。続きの撃の合図は、間に関係なくみならいだけ出す。 */
let MINARAI=false;
const CUE_KEEP=new Set(['r_zanpunish','r2_zanpunish','f_zanpunish','f2_zanpunish']),CUE_HIDE=new Set([]);
function cueHidden(M,c){const id=M.cueOf||M.id,src=M.cueOf?MV.find(m=>m.id===M.cueOf):M,c0=c._src||c;if(!src||CUE_KEEP.has(id)||c0.col==='p')return false;
 const hs=(src.hits||[]).slice().sort((a,b)=>a-b);if(hs.length<2)return false;const i=hs.findIndex(h=>Math.abs(h-(c0.t+28))<=3);if(src.yokoku)return i>=1&&!ykPause(hs,i,src.ykPz);/* 予告の連撃：予兆は一撃目だけ。続きは予告で聞いたリズム（間の空いた続きは除く。変更 T239） */if(i<1||hs[i]-hs[i-1]>=28)return false;/* 前の当たりから28F以上あれば、ふつうの一撃 */
 return CUE_HIDE.has(id)||!c0.at}
/* ===== カードの描画：一枚に「主人公」と「敵」と「床」 ===== */
const CW=136,CH=118,FL=94,HXX_=26,FL_=94,EXX=92,HXX=26;
const SKY={def:['#1c1824','#241e2e'],gate:['#1e2230','#262c3c'],lord:['#140c18','#1e1424'],red:['#1e1418','#2a1c20'],hole:['#08060c','#100c18']};
function tipOf(S,P,ox,oy,which){const B0=new Buf(1,1),J=joints(ox,oy,S,Object.assign({},PDEF,S.pose,P));const W=which===2?S.w2:S.w,sw=which===2?P.sw2:P.sw;if(sw==null)return null;const h=which===2?J.hdB:J.hdF;return add(h,dir(sw,W.len*S.k))}
function drawHeroSmall(B,t,hit,PO){const H=new Buf(CW,CH);const P=PO||(hit?{ua:-.2,fa:-1.0,sw:-1.9,lean:.15,x:-1}:{});knight(H,CW-HXX,FL,SPEC.hero,P,t);B.blit(H,true)}
function spark(B,x,y,t,col){const c=FXC[col]||FXC.w;for(let i=0;i<8;i++){const a=i/8*Math.PI*2+t*.3,r=2+t*1.2;if(t<6)B.set(x+Math.cos(a)*r,y+Math.sin(a)*r,i%2?c[0]:c[1],4)}if(t<3)star(B,x,y,4-t,col)}
function floor(B,kind){const y=FL;const c=kind==='hole'?['#0c0a14','#1a1428']:kind==='lord'?['#1a1220','#2a1e30']:kind==='red'?['#2a1c1e','#3a2a2c']:['#22222e','#30303e'];for(let x=0;x<CW;x++){B.set(x,y+1,c[1],6);for(let yy=y+2;yy<CH;yy++)B.set(x,yy,((x+yy)%7===0)?c[1]:c[0],6)}}
function bgFill(ctx,kind){const g=SKY[kind]||SKY.def;ctx.fillStyle=g[0];ctx.fillRect(0,0,CW,CH);ctx.fillStyle=g[1];for(let y=0;y<FL;y+=4)ctx.fillRect(0,y,CW,1)}
/* 1コマ描く */
function frame(M,t){const tt=t%M.len,S=SPEC[M.fAt?M.fAt(tt):M.f],B=new Buf(CW,CH),base=Object.assign({},PDEF,S.pose);floor(B,M.bg||'def');
 const P=poseAt0(M,tt,base);if(M.pp)M.pp(P,tt);fixPose(S,M,P,EXX+(M.ox||0));if(KTINT&&S.tintable&&!P.tintFix)P.tint=KTINT;
 const ox=EXX+(M.ox||0),oy=FL;
 const hit=M.hits&&M.hits.some(h=>tt>=h&&tt<h+8);if(!M.noHero)drawHeroSmall(B,tt,hit,M.heroP?M.heroP(tt):null);
 if(M.pre)M.pre(B,tt,S,P);
 const J=(S.draw||knight)(B,ox,oy,S,P,tt);J.P=P;
 if(M.fx)M.fx(B,J,tt,S,M);
 /* 共通：合図の光と、当たった瞬間の火花 */
 for(const c of (M.cues||[])){if(c.silent||(!MINARAI&&cueHidden(M,c)))continue;/* silent＝光らない予兆（音で読む）。点検用に時刻だけ持つ */const d=tt-c.t;if(d>=0&&d<18){const tp=cueAnchor(M,S,c,base,ox,oy)||(c.at?c.at(J):(c.w===2?J.tip2:J.tip)||J.hdF);if(c.col==='p'){ring(B,tp[0],tp[1],4+d*.9,'p');ring(B,tp[0],tp[1],3+d*.9,'p');if(d<8)ring(B,tp[0],tp[1],5+d*.9,'p')}else{const cx=Math.round(tp[0]),cy=Math.round(tp[1]);cueStar(B,cx,cy,d,c.col);if(d<14&&cuePause(M,c)){const C=FXC[c.col==='r'?'r':'w'];pxRing(B,cx,cy,5+d*1.4,C[d<7?0:1]);if(d<8)pxRing(B,cx,cy,4+d*1.4,C[1])}}}}
 (M.hits||[]).forEach((h,i)=>{const d=tt-h;if(d>=0&&d<8)spark(B,HXX+5,FL-12,d,(Array.isArray(M.hitCol)?M.hitCol[i]:M.hitCol)||'w')})/* hitCol は撃ごとに書ける（剣は赤、触手は白など） */
 strikeTrail(B,M,tt,ox,oy);/* 撃の軌跡（変更 T252）：技ごとに決めず、剣で斬る撃と拳・体当たりにまとめて出す */
 if(M.post)M.post(B,J,tt,S);
 if(M.ykRow)ykRowDraw(B,M.ykRow,tt,ox);
 B.outline();if(S.aura&&!(M.auraOff&&M.auraOff(tt))){if(S.aura.smoke)auraSmoke(B,S.aura,tt,M.auraK?M.auraK(tt):1);else aura(B,S.aura,tt)}return B}

/* 予告の連撃の数の印（変更 T228、2026-12-16。ゲームの T209 に合わせた。2026-12-16 Ibuki「連撃予兆からの本予兆 攻撃 連撃　が全部わかりにくい」）：
   敵の足もとの床（床から8画素下）に、撃の数だけの小さなひし形を7画素おきに並べる。予告が光るたびに同じ順で一つずつ灯り（赤い撃は赤。灯った4Fは一回り大きい）、
   本当の予兆の瞬間にそろって8F白くひらめき、撃が当たるたびに左から白くはじけて消える。消えるのは当たりのあとなので、続きの撃の時刻の合図にはしない */
/* 間の空いた予告の連撃（変更 T239、2026-12-16。ゲームの T235 に合わせた。Ibuki「タタ...ﾀﾝ / やﾀﾝ...タタ / のように間が空くものに関して / 間がとてもわかりづらくいつ来るのかがつかみにくすぎる」）：
   三撃以上の予告の連撃で、前の当たりから YKP_F 以上あき、しかもその連撃のいちばん短い間の YKP_K 倍以上ある撃は、間で区切られた別の攻撃として、ふつうの合図（光と音）を出す。
   そのとき、数の印の残りがそろって一度ひらめく。同じ間で続く連撃（タン・タン・タン）と、間の詰まった続き（タタ）は、いままでどおり合図はみならいだけ */
const YKP_F=30,YKP_K=1.5;
function ykPause(hs,i,pz){if(i>=1&&pz&&pz.includes(i))return true;/* 形で「遅れる」と決まっている撃（ykPz。弐の居合の二撃目・背中の触手の三本目）は、間の長さによらず間の空いた続き（変更 T250、ゲームの T246） */if(hs.length<3||i<1)return false;const gs=hs.slice(1).map((h,j)=>h-hs[j]),g=hs[i]-hs[i-1];return g>=YKP_F&&g>=YKP_K*Math.min(...gs)}
const YKROW_Y=8,YKROW_FL=8,YKROW_GAP=7;
/* 間の空いた続きの待ちの輪と合図の輪（変更 T239、2026-12-16。ゲームの T242・T244 に合わせた。Ibuki「間の空いた連撃：間のあとの一撃にも光と音の合図が出て、連撃の印の残りが光る / もうすこしわかりやすくしよう」「残りの印に輪が出るのいいね / もう少しこれを洗練させよう」）：
   前の撃が当たると、間のあとの撃の印のまわりに暗いふちつきの実線のひし形（半径 4＋YKP_RING）が出て、一定の速さで縮み、当たる前の最後のコマで印のふちに触れるまで縮みきる（変更 T239、ゲームの T245）。輪の縮みで「いつ来るか」を見せる。
   出た瞬間（2F）は一回り大きく（＋2）ひらめき、当たる YKP_HOT F 前から輪も印の中も白く光る。色は白い撃が金（#ffe08a）、赤い撃が赤（#ff7a7a）。
   間のあとの撃の合図には、ふつうの星に加えて広がる輪を重ねる（14F。前の撃のパリィの光とまぎれないように）。音は足さない */
const YKP_RING=12,YKP_HOT=4;
function cuePause(M,c){const src=M.cueOf?MV.find(m=>m.id===M.cueOf):M,c0=c._src||c;if(!src||!src.yokoku||c0.col==='p')return false;const hs=(src.hits||[]).slice().sort((a,b)=>a-b),i=hs.findIndex(h=>Math.abs(h-(c0.t+28))<=3);return i>=1&&ykPause(hs,i,src.ykPz)}
function pxRing(B,cx,cy,r,col){const st=1/Math.max(4,r);for(let a=0;a<=Math.PI*2;a+=st)B.set(cx+Math.cos(a)*r,cy+Math.sin(a)*r,col,4)}
function ykRowDraw(B,R,t,ox){const N=R.hits.length;if(N<2)return;const c0=R.hits[0]-28,y=FL+YKROW_Y,X0=Math.round(ox-(N-1)*YKROW_GAP/2),pg=R.pre.slice().sort((a,b)=>a-b),off=R.back?pg.length-N:Math.max(0,pg.length-N)/* back：予告が撃より少ないときは後ろの撃からそろえ、前の撃の印はその合図で灯す（解錠。変更 T255） */;
 for(let i=0;i<N;i++){const p=pg[i+off],lit=p!=null?t>=p:t>=c0;if(!lit)continue;const age=p!=null?t-p:99,red=R.cols[i]==='r',col=red?'#ff5a5a':'#fff3d0',x=X0+i*YKROW_GAP,h=R.hits[i];let wh=false;
  if(YKP_RING>0&&i>0&&(ykPause(R.hits,i,R.pz)||(R.rg&&R.rg.includes(i)))){/* rg：合図は出さず待ちの輪だけ（解錠のタタの後ろ。変更 T255） */const a=R.hits[i-1];if(t>=a&&t<h){const Rr=4+Math.round(YKP_RING*Math.max(0,(h-1-t)/Math.max(1,h-1-a)))+(t-a<2?2:0),hot=h-t<=YKP_HOT;if(hot)wh=true;const rc=hot?'#ffffff':red?'#ff7a7a':'#ffe08a';for(let dy=-Rr-1;dy<=Rr+1;dy++)for(let dx=-Rr-1;dx<=Rr+1;dx++){const m=Math.abs(dx)+Math.abs(dy);if(m===Rr+1)B.set(x+dx,y+dy,'#120509',4);else if(m===Rr)B.set(x+dx,y+dy,rc,4)}}}/* 待ちの輪（T242・T244） */
  if(t>=h){const d=t-h;if(d<6){const r=1+d;B.set(x-r,y,'#ffffff',4);B.set(x+r,y,'#ffffff',4);B.set(x,y-r,'#ffffff',4);B.set(x,y+r,'#ffffff',4)}continue}
  const pz=R.hits.map((h,j)=>ykPause(R.hits,j,R.pz)?h-28:null).filter(q=>q!=null),fl=(t>=c0&&t<c0+YKROW_FL)||pz.some(q=>t>=q&&t<q+YKROW_FL&&h>q),r=(age<4||fl)?3:2;
  for(let dy=-r-1;dy<=r+1;dy++)for(let dx=-r-1;dx<=r+1;dx++){const m=Math.abs(dx)+Math.abs(dy);if(m===r+1)B.set(x+dx,y+dy,'#120509',4);else if(m<=r)B.set(x+dx,y+dy,(fl||wh)&&m<r?'#ffffff':m===r?(red?'#a8303a':'#b89a5a'):col,4)}}}
/* 合図の光：大きな十字の星＋斜めの光＋まわりのにじみ。画面でいちばん目立つもの */
function cueStar(B,x,y,d,col){const R=[4,7,9,10,10,9,9,8,7,6,5,5,4,3,3,2,2,1][d]||1,[c1,c2]=FXC[col];
 for(let yy=-R-2;yy<=R+2;yy++)for(let xx=-R-2;xx<=R+2;xx++){const r=Math.hypot(xx,yy);if(r<R*.7&&r>1.5&&(xx+yy)%2===0&&B.tag(x+xx,y+yy)!==4)B.set(x+xx,y+yy,mix(c1,'#000000',.35),4)}
 for(let i=-R;i<=R;i++){const a=Math.abs(i)<R*.45?c2:c1;B.set(x+i,y,a,4);B.set(x,y+i,a,4);if(Math.abs(i)<R*.3){B.set(x+i,y-1,c2,4);B.set(x+i,y+1,c2,4);B.set(x-1,y+i,c2,4);B.set(x+1,y+i,c2,4)}}
 const dd=Math.round(R*.5);for(let i=-dd;i<=dd;i++){B.set(x+i,y+i,c1,4);B.set(x+i,y-i,c1,4)}
 B.set(x,y,'#ffffff',4);B.set(x+1,y,'#ffffff',4);B.set(x,y+1,'#ffffff',4);B.set(x-1,y,'#ffffff',4);B.set(x,y-1,'#ffffff',4)}

/* 撃の軌跡（変更 T252、2026-12-16。ゲームの T248 に合わせた。2026-12-16 Ibuki「赤い騎士などの攻撃時の剣の軌跡などエフェクトがゲーム内にはないけど」）。
   技ごとに書かず、撃（hits）ごとにまとめて出す。出すのは当たりの TR_PRE F前から2F後まで。さかのぼるのは TR_N コマで、切っ先が TR_MIN 画素以上動いたコマのあいだだけ引く。
   形は二つ。振る撃は太い三日月の弧（外ほど明るい。二つのコマの剣のあいだを柄のまわりの角度でうめる）。突き・居合・返し斬り（TRK の 'l'）と、刃の向きがほとんど変わらず切っ先が刃の向きへ進む撃は、細い一本線と平行な速さの線。
   剣の軌跡は、ゲームで体の寄せが骨組みの外にある組（門の系統・居合・からくり：TR_SLIDE）は体に対しての刃の動きで引き、体が前へ出る分（x）は入れない（すれちがう居合が画面を横切る線にならない）。
   赤の系統は踏みこみも骨組みの中（ゲームの rdStep）なので、踏みこみの分も入れる。
   居合は鞘から抜いたコマに刃が現れるので、現れてから TR_N コマのあいだ、刃の向きに抜けた一閃の線を引く。
   刃のない撃（岩の巨人の拳・ばくだん岩の体当たり）は、当たる所の通り道に新しいほど太い帯（半径 TR_PTW まで）。TR_PTMIN 画素より遅いコマと、振りかぶり（向きが大きく折れる所より前）には引かない。
   触手・鎖・マント・指・口・魔法の撃には引かない（剣が体といっしょに動いても出ない）。ゆうれいは自分の軌跡（ghTrail）のまま。
   色は FXC：白、赤い撃は赤、斬り合いは金、黒い門番は紫。軌跡は床より下に出さない */
const TR_PRE=5,TR_N=8,TR_MIN=3,TR_PTW=4,TR_PTMIN=6;
const TR_BLADE=new Set(['gate','dgate','lord','lord2','red','red2','fallen','fallen2','samurai','samuraiM','doll','dollM']);
const TR_SLIDE=new Set(['gate','dgate','lord','lord2','samurai','samuraiM','doll','dollM']);
const TR_PT={golem:J=>J.hdF/* 拳 */,bomb:J=>J.c&&J.front?[2*J.c[0]-J.front[0],J.c[1]]:null/* 体のうしろの端：帯は体のうしろにのびる */};
/* 撃ごとの種類（左から撃の順）：a＝剣（形は動きで決める）、l＝剣の一本線（突き・居合・返し斬り）、p＝拳・体当たりの帯、-＝引かない。書いていない札は、剣の組は全部 a、岩の巨人・ばくだん岩は全部 p */
const TRK={
 /* 触手・鎖・マント・指・口・魔法 */
 dg_eyes:'---',dg_sweep:'-',dg_feint:'a'/* 本物の斬り */,dg_beat:'-',l2_back:'---',l2_arm:'-',l2_ext:'-',l2_maw:'-',l2_gate:'---',l2_pool:'-',l2_r_arm:'-',
 l_dmagic:'-',l_dmagic_hit:'-',f_dmagic:'-',f_dmagic_hit:'-',f2_dmagic:'--',f2_dmagic_hit:'--',
 f2_ring:'---',f2_core:'-',f_back:'---',f_arm:'-',f_reach:'-',f_maw:'-',f_cage:'---',f2_close:'-',
 l2_tri:'aa-',f_cutten:'a-',f_sa:'aa-',f2_four:'aa-a',f2_juji:'aa-',f_seefeint:'a-',f2_fingers:'---a',
 bm_boom:'-',
 /* 突き */
 l_thrust:'l',r_thrust:'l',r_delay:'l',r_three:'lll',r_combo4:'aaal',r2_hold:'l',r2_holdfeint:'l',r2_thrust:'l',r2_pierce:'l',l_unlock:'lll',
 l2_r_heavy:'l',r_q_heavy:'l',f_q_heavy:'l',f2_q_heavy:'l',r2_q_heavy:'l',
 l_r_tfeint:'l',l2_r_tfeint:'l',r_q_tfeint:'l',f_q_tfeint:'l',f2_q_tfeint:'l',r2_q_tfeint:'l',r2_q_tsume:'l'/* 詰め＝突き */,
 /* 居合 */
 r2_iai:'l',r2_iai2:'ll',r2_silent:'l',f_iai:'l',f_silent:'l',f2_reflect:'l',f2_silentiai:'l',sm_iai:'l',smM_iai:'l',
 /* 返し斬り */
 r_counter:'l',r2_counter:'l',f_counter:'l',f2_counter:'l',l_counter:'l',l2_counter:'l',sm_counter:'l',smM_counter:'l'};
function trKind(M,i){const k=TRK[M.id]||(M.cueOf&&TRK[M.cueOf]);if(k)return k[i]||'-';return TR_BLADE.has(M.f)?'a':TR_PT[M.f]?'p':'-'}
/* 撃の色：その撃の合図（当たりの28F前、±3F）の色。無ければ当たりより前でいちばん新しい合図。金・赤でなければ白（黒い門番は紫） */
function trCol(M,h){const cs=M.cues||[];let c=cs.find(q=>Math.abs(q.t+28-h)<=3)||null;if(!c)for(const q of cs)if(q.t<=h&&(!c||q.t>=c.t))c=q;const k=c&&c.col;return k==='g'||k==='r'?k:M.f==='dgate'?'p':'w'}
/* そのコマの体（ゲームの blRec と同じく、描いた姿から柄と切っ先・拳を取る） */
function trSample(M,t,ox,oy){if(!M._trJ)M._trJ=new Map();if(M._trJ.has(t))return M._trJ.get(t);let o=null;
 try{const S=SPEC[M.fAt?M.fAt(t):M.f],base=Object.assign({},PDEF,S.pose),P=Object.assign({},base,poseAt0(M,t,base));if(M.pp)M.pp(P,t);fixPose(S,M,P,ox);const W=new Buf(CW,CH),J=(S.draw||knight)(W,ox,oy,S,P,t);
  const q=(h,p)=>h&&p&&Array.isArray(p)?{h:{x:h[0],y:h[1]},p:{x:p[0],y:p[1]}}:null,pf=TR_PT[M.f],pt=pf&&pf(J);o={f:q(J.hdF,J.tip),b:q(J.hdB,J.tip2),pt:Array.isArray(pt)?{x:pt[0],y:pt[1]}:null,dx:(P.x||0)*S.k}}catch(e){o={f:null,b:null,pt:null,dx:0}}
 M._trJ.set(t,o);return o}
/* 軌跡の出自（変更 T258、2026-12-16 済み。Ibuki「おすすめで確定」。ゲームは T260。Ibuki「エフェクトの色や軌跡の形自体にも設定的意味や意義を持たせる、それについて納得感が出るような色、エフェクトにして欲しい」）。
   芯の色は読みのまま（白・赤・金・紫。作風の「光の色の意味は変えない」）。出自は、芯の形か、当たりの2F後から TR_AFT F の「残り方」で見せる。
   残りは光らない色で、合図と火花（タグ4）の上には描かない。打ち合いの金の撃には残さない（次の合の形の読みを邪魔しない）。
   clean＝まだのまれていないもの（門番・赤い騎士・本気）：何も残らない。赤い騎士は細く鋭い弧（鍵が大剣にならず細い剣のまま）。
   ash＝のまれたもの（黒い門番・門のぬし・暗い門のぬし・赤い門のぬし・第二形態）：灰がくらやみの粒として落ちる。赤い門のぬしは剣が赤い騎士の型なので、細い弧に灰。
   crack＝居合（くらやみから力をもらったつもりの者）：斬ったあと、黒いしみが刃を切っ先から柄へ伝い、手にしみこむ（力ではなく浸食）。
   tick＝からくり：弧と突きの線が歯車の歯のように刻まれる（数えて動く人形）。残りはない。
   dust＝岩の巨人（ぬしが作った石の番兵）：拳の帯から石の粉がこぼれ落ちる。
   ember＝ばくだん岩（くらやみがしみてゆっくり燃える封印石）：帯のあとに、くすぶる火の粉と煙が少しのぼる */
const TR_AFT=10,TR_KIN={gate:'clean',dgate:'ash',lord:'ash',lord2:'ash',fallen:'ash',fallen2:'ash',red:'clean',red2:'clean',samurai:'crack',samuraiM:'crack',doll:'tick',dollM:'tick',golem:'dust',bomb:'ember'};
const TR_THIN=new Set(['red','red2','fallen','fallen2']);/* 細い剣のまま（赤い騎士の型） */
const trh=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
function strikeTrail(B,M,tt,ox,oy){const HS=M.trHits||M.hits||[];let i=-1,af=0;for(let k=0;k<HS.length;k++)if(tt>=HS[k]-TR_PRE&&tt<=HS[k]+2){i=k;break}
 if(i<0){for(let k=HS.length-1;k>=0;k--)if(tt>HS[k]+2&&tt<=HS[k]+2+TR_AFT){i=k;af=tt-HS[k]-2;break}if(i<0)return}
 const kd=trKind(M,i);if(kd==='-')return;const c=FXC[trCol(M,HS[i])]||FXC.w,dark=mix(c[0],'#000000',.4),kin=TR_KIN[M.f]||'';
 if(!af){trailCore(M,kd,tt,ox,oy,c,dark,kin,(x,y,col)=>{x=Math.round(x);y=Math.round(y);if(y<FL)B.set(x,y,col,4)});return}
 if(kin==='clean'||kin==='tick'||trCol(M,HS[i])==='g')return;/* 打ち合いの金は、次の合の形の読みを邪魔しないので残さない */
 /* ふさがり方：当たりの2F後の軌跡の点から描く。光らない色。合図と火花（タグ4）の上には描かない */
 const pts=[];trailCore(M,kd,HS[i]+2,ox,oy,c,dark,kin,(x,y,col)=>pts.push([Math.round(x),Math.round(y),col]));
 const u=af/TR_AFT,put=(x,y,col)=>{x=Math.round(x);y=Math.round(y);if(y<FL&&B.tag(x,y)!==4)B.set(x,y,col,3)};
 if(kin==='ash'){for(const[x,y]of pts){const h=trh(x,y);if(h>(1-u)*.25)continue;const g=trh(y,x);put(x+(g-.5)*af*.5,y+af*(.35+g*.4),af<4?'#5a5460':'#3a3440')}}
 else if(kin==='crack'){/* 浸食：斬ったあと、黒いしみが刃を切っ先から柄へ伝って、本人の手にしみこむ（力をもらったつもりの浸食）。いまのコマの刃の上に描く */const T=trSample(M,tt,ox,oy),q=T&&T.f;if(!q)return;const v=1-u,L=Math.hypot(q.p.x-q.h.x,q.p.y-q.h.y)||1;
  for(let k=-3;k<=3;k++){const w=v+k/L;if(w<0||w>1)continue;const x=lerp(q.h.x,q.p.x,w),y=lerp(q.h.y,q.p.y,w);put(x,y,'#0a060c');if(Math.abs(k)<2)put(x,y-1,'#0a060c')}
  if(u>.6)for(let k=0;k<4;k++){const a=trh(k,af)*6.3,r=1+trh(af,k)*2;put(q.h.x+Math.cos(a)*r,q.h.y+Math.sin(a)*r,'#0a060c')}}
 else if(kin==='dust'){for(const[x,y]of pts){const h=trh(x,y);if(h>(1-u)*.3)continue;const g=trh(y,x);put(x+(g-.5)*2,y+af*.5+af*af*.04,af<5?'#9a948a':'#5e5a54')}}
 else if(kin==='ember'){for(const[x,y]of pts){const h=trh(x,y);if(h>(1-u)*.28)continue;const g=trh(y,x);put(x+Math.sin(af*.5+g*6)*1.2,y-af*(.3+g*.3),g<.35&&af<6?'#8a4a2a':'#4a3c3c')}}}
/* 軌跡の芯（変更 T252 の形。T258 で、赤い騎士と同じ人は細く鋭い弧、からくりは刻んだ弧と線） */
function trailCore(M,kd,tt,ox,oy,c,dark,kin,px){
 const pxLine=(x0,y0,x1,y1,col)=>{const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0)))||1;for(let k=0;k<=n;k++)px(lerp(x0,x1,k/n),lerp(y0,y1,k/n),col)};
 const bl=[];for(let t=tt-TR_N;t<=tt;t++)if(t>=0)bl.push(trSample(M,t,ox,oy));
 const dxN=bl[bl.length-1].dx;
 if(kd==='p'){/* 拳・体当たり：新しいほど太い帯。置くのはそのコマの体の場所。速さは、拳は体に対して（踏みこみだけでは引かない）、体当たりは画面で見る */let Q=bl.filter(b=>b.pt).map(b=>({x:b.pt.x,y:b.pt.y,lx:b.pt.x-(M.f==='bomb'?0:b.dx),ly:b.pt.y}));const sp=(a,b)=>Math.hypot(b.lx-a.lx,b.ly-a.ly);
  for(let k=Q.length-2;k>0;k--){const ax=Q[k].x-Q[k-1].x,ay=Q[k].y-Q[k-1].y,bx=Q[k+1].x-Q[k].x,by=Q[k+1].y-Q[k].y;if(sp(Q[k-1],Q[k])>=TR_PTMIN&&sp(Q[k],Q[k+1])>=TR_PTMIN&&Math.abs(Math.atan2(ax*by-ay*bx,ax*bx+ay*by))>1.2){Q=Q.slice(k);break}}
  for(const[f,col]of[[1,dark],[.8,c[0]],[.45,c[1]]])for(let k=1;k<Q.length;k++){const a=Q[k-1],b=Q[k],d=Math.hypot(b.x-a.x,b.y-a.y);if(sp(a,b)<TR_PTMIN)continue;const r0=1+(TR_PTW-1)*(k-1)/(Q.length-1),r1=1+(TR_PTW-1)*k/(Q.length-1),n=Math.ceil(d);
   for(let j=0;j<=n;j++){const v=j/n,cx=lerp(a.x,b.x,v),cy=lerp(a.y,b.y,v),r=lerp(r0,r1,v)*f,R2=Math.ceil(r);for(let yy=-R2;yy<=R2;yy++)for(let xx=-R2;xx<=R2;xx++)if(Math.hypot(xx,yy)<=r)px(cx+xx,cy+yy,col)}}return}
 const isL=kd==='l';
 for(const w of['f','b']){const Q=bl.filter(b=>b[w]).map(b=>{const o=TR_SLIDE.has(M.f)?dxN-b.dx:0,q=b[w];return{h:{x:q.h.x+o,y:q.h.y},p:{x:q.p.x+o,y:q.p.y}}});if(Q.length<2)continue;
  const mvd=[];for(let k=1;k<Q.length;k++){const a=Q[k-1],b=Q[k];if(Math.hypot(b.p.x-a.p.x,b.p.y-a.p.y)>=TR_MIN)mvd.push([a,b])}
  /* 居合：刃が現れたコマから、刃の向きに抜けた一閃 */if(!mvd.length&&isL&&bl.some(b=>!b[w])&&Q.length<=TR_N){const Z=Q[Q.length-1],ux=Z.p.x-Z.h.x,uy=Z.p.y-Z.h.y;mvd.push([{h:Z.h,p:{x:Z.h.x-ux*.8,y:Z.h.y-uy*.8}},Z])}
  if(!mvd.length)continue;
  const A=mvd[0][0],Z=mvd[mvd.length-1][1],dx=Z.p.x-A.p.x,dy=Z.p.y-A.p.y,L=Math.hypot(dx,dy)||1,bx=Z.p.x-Z.h.x,by=Z.p.y-Z.h.y,BL=Math.hypot(bx,by)||1;
  const ax=A.p.x-A.h.x,ay=A.p.y-A.h.y,turn=Math.abs(Math.atan2(ax*by-ay*bx,ax*bx+ay*by));
  if(isL||(turn<.35&&Math.abs(dx*bx+dy*by)/(L*BL)>.75)){/* 直線：細い一本線と平行な速さの線 */const nx=-dy/L,ny=dx/L;
   if(kin==='tick'){/* からくり：突きは歯車の歯のように刻んだ線 */const n=Math.ceil(L);for(let k=0;k<=n;k++)if(k%4<3){const x=lerp(A.p.x,Z.p.x,k/n),y=lerp(A.p.y,Z.p.y,k/n);px(x,y,c[1]);px(x+nx,y+ny,c[0]);px(x+nx*2,y+ny*2,dark)}}else{pxLine(A.p.x,A.p.y,Z.p.x,Z.p.y,c[1]);pxLine(A.p.x+nx,A.p.y+ny,Z.p.x+nx,Z.p.y+ny,c[0])}for(const o of[-3,3,5]){const u=.3+Math.abs(o)*.06;pxLine(lerp(A.p.x,Z.p.x,u)+nx*o,lerp(A.p.y,Z.p.y,u)+ny*o,Z.p.x+nx*o-dx*.1,Z.p.y+ny*o-dy*.1,c[0])}}
  else{const u0=TR_THIN.has(M.f)?.74:.55;for(const[a,b]of mvd){/* 弧：太い三日月。外側ほど明るい。赤い騎士と同じ人は細く鋭い（暗いふちなし） */
   const ang=q=>Math.atan2(q.p.y-q.h.y,q.p.x-q.h.x),len=q=>Math.hypot(q.p.x-q.h.x,q.p.y-q.h.y),a0=ang(a);let d=ang(b)-a0;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
   const l0=len(a),l1=len(b),n=Math.ceil(Math.abs(d)*Math.max(l0,l1)*1.5+Math.hypot(b.h.x-a.h.x,b.h.y-a.h.y))+1;
   for(let k=0;k<=n;k++){const v=k/n,hx=lerp(a.h.x,b.h.x,v),hy=lerp(a.h.y,b.h.y,v),An=a0+d*v,Ln=lerp(l0,l1,v)||1,cx=Math.cos(An),sy=Math.sin(An);
    const tk=kin==='tick'&&Math.floor(Math.abs(An-a0)*Math.max(l0,l1)/2.5)%2===1;/* からくり：弧を歯車の歯のように刻む（外のふちだけ残す） */
    for(let u=u0;u<=1.001;u+=1/Ln){if(tk&&u<.9)continue;px(hx+cx*Ln*u,hy+sy*Ln*u,u>.9?c[1]:u>.7||u0>.7?c[0]:dark)}}}}}}

/* 吐く息：見えにくいくらいの、うすい湯気。口元から前へ細く出て、ゆるく上へ広がりながら、点が抜けて消える（18F） */
function breath(B,p,d,big){if(d<0||d>=18)return;const u=d/18,L=Math.round(2+d*.45*(big?1.4:1));for(let i=0;i<L;i++)for(let j=0;j<=(i>2?1:0);j++){const x=p[0]-1-i-d*.35,y=p[1]-d*.22-i*.18+(j?-1:0)+Math.sin(i*.8+d*.35)*.5;if(hsh(i*7+j,d)>.35+u*.6&&((i+j+d)&1))B.set(x,y,u<.4?'#7c7480':'#5e5864',5)}}

/* 剣先を床に刺さないようにする（騎士の姿の敵すべて）。刺さるぶんだけ、手首を折らずに腕ごと持ち上げる（剣は腕で振る）。
   例外：剣や鍵を床に突き立てる姿と、水の下から出てくる姿（鞘に納めているあいだは剣先がない） */
const PLANT=new Set(['g_kneel','l_kneel','l2_down','f_kneel','f_swallow','f2_end','l_plant','f_rise']);
function liftTip(S,M,P,ox){if(!S||(S.draw&&!S.knightLike)||PLANT.has(M.id)||M.plant)return;const two=CB_TWO.has(M.f);
 for(const w of[1,2]){const k=w===2?'sw2':'sw';if(P[k]==null||(w===2&&!S.w2))continue;
  for(let n=0;n<70;n++){const tp=tipOf(S,P,ox,FL,w);if(!tp||tp[1]<=FL)break;const s=Math.cos(P[k])<0?.04:-.04;
   if(w===1){P.ua+=s;P.fa+=s;P.sw+=s;if(two&&P.ua2!=null){P.ua2+=s;P.fa2+=s}}else{P.ua2+=s;P.fa2+=s;P.sw2+=s}}}}

/* 踏みこんでも、主人公に体を重ねない（手前で止める）。剣は届いてよい。すれちがって後ろへ抜ける居合だけは例外 */
const PASS=new Set(['r2_iai','r2_iai2','r2_silent','f_silent','f_iai']),NEAR=HXX+8;
function fixPose(S,M,P,ox){if(!S||(S.draw&&!S.knightLike))return;if(!M.noHero&&!PASS.has(M.id)){const J=joints(ox,FL,S,Object.assign({},PDEF,S.pose,P)),f=Math.min(J.hip[0],J.sc[0],J.head[0],J.footF[0],J.kneeF[0],J.shF[0]);if(f<NEAR)P.x=(P.x||0)+(NEAR-f)}liftTip(S,M,P,ox)}

/* 合図の光は、剣先についていかず、光った場所に残る（振っている最中に光が動くと読みにくい）。光った瞬間の位置を一度だけ求めて覚えておく */
function cueAnchor(M,S,c,base,ox,oy){if(!M._cueP)M._cueP=new Map();if(M._cueP.has(c))return M._cueP.get(c);let tp=null;
 try{const P=poseAt0(M,c.t,base);if(M.pp)M.pp(P,c.t);fixPose(S,M,P,ox);const W=new Buf(CW,CH),J=(S.draw||knight)(W,ox,oy,S,P,c.t);J.P=P;tp=c.at?c.at(J):(c.w===2?J.tip2:J.tip)||J.hdF;tp=tp?[tp[0],tp[1]]:null}catch(e){tp=null}
 M._cueP.set(c,tp);return tp}
