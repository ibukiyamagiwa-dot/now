/* ===== 中ボスとモブの撃破：共通の芯＋短い固有の後味（DECISIONS.md「撃破の手応え」） =====
   芯は全員同じ：とどめのあと、閃光（白に黒のふち→黒紫の暗い衝撃の輪）、その敵の材料のかけら、残煙、画面の揺れ。数値はイノシシと同じ（mobs.js の boarBurst）。
   そのあと、その敵だけの後味（崩れ方）を短く見せる。長さはイノシシと同じ：モブ 96F（約1.5秒）、中ボス 110F（約1.8秒）。
   根拠：2023-01-02「閃光、爆発、残煙」（閃光→爆炎→煙、短いと手応えがない、画面振動）、2023-02-11「遅さは罪」 */
const KOMAT={/* かけらの色：[かけら1, かけら2, ふち, 床に落ちた色]、煙：[煙1, 煙2] */
 sh:{n:'影のしぶき',frag:['#0e0a14','#1c1626','#3a3048','#120e18'],smoke:['#1c1626','#2e2638']},
 sm:{n:'浸食の黒い粒',frag:['#07050a','#16121c','#3a2e4a','#0e0a12'],smoke:['#120e16','#241c2c']},
 im:{n:'石と土ぼこり',frag:['#5a5048','#3e3832','#8a7e70','#4a423a'],smoke:['#4a4038','#5e5248']},
 bm:{n:'封印石のかけらと火の粉',frag:['#746a64','#4e4642','#8a3a1c','#3a3230'],smoke:['#3e3836','#54504c']},
 gl:{n:'門の石と鉄のかけら',frag:['#5a5862','#3e3c46','#7e7c88','#46444e'],smoke:['#4a4650','#5e5a66']},
 th:{n:'布の切れ端と牙のかけら',frag:['#4e3e2a','#2e2418','#a49a7e','#3a2e20'],smoke:['#3e3630','#524a40']},
 sl:{n:'寒天のしずくと、さびた鉄のかけら',frag:['#444f22','#2e381a','#5e5c64','#2a3016'],smoke:['#2a3018','#3a4224']},
 gs:{n:'金茶の寒天のしずく',frag:['#665022','#4a3818','#806a36','#3c2e14'],smoke:['#3a2e16','#4c3e22']},
 gh:{n:'あせた布のきれはし',frag:['#3c4357','#2b3042','#4e566c','#1a1c28'],smoke:['#1a1c28','#2b3042']},
 gm:{n:'あせた布と紺の前垂れのきれはし',frag:['#3c4357','#22305a','#4e566c','#1a1c28'],smoke:['#1a1c28','#2b3042']},
 bt:{n:'灰色の毛と、翼の膜のきれはし',frag:['#444452','#3c3040','#5a5a68','#2a2a34'],smoke:['#2e2e3a','#3c3c48']},
 am:{n:'鉄のかけらと、抜けていくくらやみ',frag:['#424a58','#252a34','#7c8696','#2e323c'],smoke:['#2e2238','#3e3448']},
 mu:{n:'かさのかけらと胞子の灰',frag:['#2c5c68','#1e424c','#3e7684','#3a3a40'],smoke:['#3a3a40','#4e4e54']},
 dl:{n:'木くずと歯車と真鍮の歯',frag:['#6a4a2e','#4a3220','#806428','#3a2818'],smoke:['#5a4630','#6e5a40']}};
function koBurst(B,c,d,n,k,mid,m){/* boarBurst と同じ芯。かけらと煙の色だけ材料にする */
 flashCore(B,c,d,k);
 for(let i=0;i<n;i++){const a=-Math.PI*(.08+.84*hsh(i,1)),v=(1.4+hsh(i,2)*2.6)*k,s=hsh(i,3)>.45?3:2,tl=d-1;if(tl<0)continue;let x=c[0]+Math.cos(a)*v*tl,y=c[1]+Math.sin(a)*v*tl+.11*tl*tl;const land=y>=FL;if(land){y=FL;x=c[0]+Math.cos(a)*v*Math.min(tl,(Math.sqrt(Math.max(0,(Math.sin(a)*v)**2+.44*(FL-c[1])))-Math.sin(a)*v)/.22)}
  const life=34+hsh(i,4)*14;if(d<1||tl>life)continue;const fade=land?Math.max(0,1-(tl-life*.55)/(life*.45)):1;if(fade<=0||(land&&hsh(i,tl)>fade))continue;
  /* からくりの歯車：かけらの3つに1つは、歯のある真鍮の輪 */if(m===KOMAT.dl&&i%3===0&&!land){for(const[dx,dy]of[[0,-1],[1,0],[0,1],[-1,0],[-1,-1],[1,1]])B.set(x+dx+1,y+dy-1,dx===0&&dy===0?'#2a1e10':m.frag[2],4);continue}
  for(let yy=0;yy<s;yy++)for(let xx=0;xx<s+(land?1:0);xx++)B.set(x+xx,y-yy,(yy===s-1||xx===0)&&!land?m.frag[2]:land?m.frag[3]:(i+xx)%2?m.frag[0]:m.frag[1],4)}
 if(d>=4&&d<44)for(let i=0;i<(mid?7:5);i++){const u=(d-4)/40,x=c[0]+(hsh(i,5)-.5)*16*k+Math.sin(d*.15+i)*2,y=c[1]-u*18*k-hsh(i,6)*4,r=(1.5+u*3)*k;for(let yy=-r;yy<=r;yy++)for(let xx=-r;xx<=r;xx++){if(xx*xx+yy*yy>r*r)continue;if(hsh(Math.round(x+xx),Math.round(y+yy)+d)<.5-u*.45)B.set(x+xx,y+yy,(xx+yy)&1?m.smoke[0]:m.smoke[1],5)}}}
/* 今ある撃破のモーションを、時間を縮めて（長さ len2 へ）、閃光（flashAt）とかけらを足す */
function koCore(id,mat,len2,flashAt,cy,n,k,mid){const M=MV.find(m=>m.id===id);if(!M||M.koCore)return;const s=M.len/len2,pp=M.pp,fx=M.fx;M.koCore=1;
 M.keys=M.keys.map(q=>({t:Math.round(q.t/s),p:q.p,e:q.e}));for(let i=1;i<M.keys.length;i++)if(M.keys[i].t<=M.keys[i-1].t)M.keys[i].t=M.keys[i-1].t+1;
 M.len=len2;M.gifEnd=len2-1;M.pp=pp?(P,t)=>pp(P,Math.round(t*s)):null;
 M.fx=(B,J,t,S,MM)=>{if(fx)fx(B,J,Math.round(t*s),S,MM);koBurst(B,[EXX+(M.ox||0)+(typeof M.koDx==='function'?M.koDx():M.koDx||0)/* 芯の横のずれ（スライムの群れは最後に倒した一匹の所。T204） */,FL-cy],t-flashAt,n,k,mid,KOMAT[mat])};
 M.cap=M.cap+`最後の一撃の${flashAt}F後に、閃光と、${KOMAT[mat].n}のかけらと、残煙（全員共通の撃破の芯）。`;}
for(const[pre,mat,mid]of[['sh','sh',0],['shM','sh',1],['sm','sm',0],['smM','sm',1],['im','im',0],['imM','im',1],['dl','dl',0],['dlM','dl',1],['gl','gl',0],['bm','bm',0],['th','th',0],['mu','mu',0],['am','am',0],['bt','bt',0],['sl','sl',0],['gs','gs',0],['gh','gh',0],['gm','gm',1]]){
 const k=mid?1.25:1,F={sh:[10,16],sm:[14,16],im:[10,12],dl:[8,18],gl:[6,30],bm:[8,12],th:[8,12],mu:[10,14],am:[14,20],bt:[10,10],sl:[8,9],gs:[8,9],gh:[10,16],gm:[10,16]}[mat];koCore(pre+'_down',mat,mid?110:96,F[0],F[1]*k,mid?28:18,k,mid)}
