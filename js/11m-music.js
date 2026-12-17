/* ===== 音楽（T301）：曲は JS で波形を合成し、少し先まで書いて順に並べて鳴らす =====
   ・いまの WebAudio の音の部品を1音ごとに組む作りは、音が多いと iPhone で重く、ループの継ぎ目も合わせにくかった。
     ここでは、曲の音符を自前のシンセで 0.25 秒ずつ AudioBuffer に書き、時刻をそろえて並べて鳴らす（継ぎ目のない先読み）。
   ・層（stem）は3つ：mel＝旋律と対旋律／acc＝和音・低音・分散和音／perc＝打楽器。層ごとに音量を出し入れする
     （敵の番・拍で読む攻撃・予兆の音の間は旋律を引く。予兆→パリィが核なので、音楽が合図のじゃまをしない）。
   ・スマホのスピーカーは低い音がほとんど出ない（2022-12-28「いろんな環境で聞き比べ」）。低音の楽器はかならず倍音か1オクターブ上を重ねる。
   ・曲のデータは js/11s-songs.js（MZ.song で登録）。曲の一覧と狙いは試聴のページ sound.html（pages/sound.js）。
   ・node でも動く（tests や tools から波形を書き出して、音の大きさ・割れ・継ぎ目を点検する）。 */
const MZ=(()=>{
 let SR=32000;const TAU=Math.PI*2;
 const m2f=m=>440*Math.pow(2,(m-69)/12);
 /* 決まった乱数（毎回同じ音になるように） */
 let seed=12345;const rnd=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
 /* ---- 音名 ---- */
 const PC={c:0,d:2,e:4,f:5,g:7,a:9,b:11};
 function nn(s){const m=/^([a-g])(#|b)?(-?\d)$/.exec(s);if(!m)throw new Error('音名が読めない：'+s);return PC[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(+m[3]+1)}
 /* ---- 和音名（Dm・Bbmaj7・A7・Gm/Bb・C#dim・Fsus4・Eb+ など） ---- */
 const QUAL={'':[0,4,7],m:[0,3,7],'7':[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11],dim:[0,3,6],dim7:[0,3,6,9],m7b5:[0,3,6,10],aug:[0,4,8],'+':[0,4,8],sus4:[0,5,7],sus2:[0,2,7],add9:[0,4,7,14],madd9:[0,3,7,14],m9:[0,3,7,10,14],'6':[0,4,7,9],m6:[0,3,7,9],'5':[0,7],mmaj7:[0,3,7,11],'7sus4':[0,5,7,10],'7b9':[0,4,7,10,13],maj7s11:[0,4,7,11,18]};
 function chord(s){const m=/^([A-G])(#|b)?([a-z0-9+]*)(?:\/([A-G])(#|b)?)?$/.exec(s);if(!m||!QUAL.hasOwnProperty(m[3]))throw new Error('和音が読めない：'+s);
  const r=PC[m[1].toLowerCase()]+(m[2]==='#'?1:m[2]==='b'?-1:0),iv=QUAL[m[3]],b=m[4]?PC[m[4].toLowerCase()]+(m[5]==='#'?1:m[5]==='b'?-1:0):r;return{root:(r+12)%12,iv,bass:(b+12)%12,name:s}}
 /* ---- 楽器 ----
   w：波形 pulse（duty）・saw・tri・sine・fm（r＝倍率、ix＝深さ、ixd＝深さの減り）・add（h＝倍音の重さの列）・noise・drum（kind）
   a,d,s,r：音量の包絡（秒・0〜1・秒）。r は離したあと約30dB下がるまで
   lp：低域通過の周波数、le：打鍵で開く量、ld：その閉じる時間、q：くせ。det：2つめの発振のずれ（cent）。o2：1オクターブ上の重さ
   vib：[速さ,深さ(半音),遅れ秒]。drv：歪み。v：音量。br：息の雑音 */
 const INS={};
 function ins(name,o){INS[name]=Object.assign({w:'pulse',duty:.5,a:.005,d:.2,s:.7,r:.15,v:.2},o)}
 /* ---- 曲の登録 ---- */
 const SONG={},CACHE={};
 function song(name,meta,build){SONG[name]={name,meta,build}}
 function compile(name,opt){const key=name+'|'+JSON.stringify(opt||{});if(CACHE[key])return CACHE[key];const S=SONG[name];if(!S)return null;
  const meta=typeof S.meta==='function'?S.meta(opt||{}):S.meta,B=builder(meta,opt||{});S.build(B,opt||{});const r=B.done();r.name=name;r.opt=opt||{};CACHE[key]=r;return r}
 /* 曲を組む道具。拍は16分＝1。sec(小節数) で区切りを作り、そこへ旋律・和音・低音・打楽器を書く */
 function builder(meta,opt){const bar=meta.bar||16,bpm=(meta.bpm||100)*(opt.tempo||1),secs=[];let intro=[],loop=[];
  const tick=60/bpm/4;
  function sec(bars,nm){const S={bars,len:bars*bar,ev:[],nm:nm||'',chords:[]};
   /* 旋律：'a4:2 d5 e5 f5:4 r:2 c5!:4 _:4' （:長さ＝16分いくつ、続く音は同じ長さ。! 強く ~ 弱く、_ は前の音をのばす、/ は前の音からすべって入る、+ で和音） */
   S.notes=function(tr,str,o){o=o||{};let t=o.at||0,len=4,last=null;const tp=o.tp||0;
    for(const tk of str.split(/[\s|]+/).filter(Boolean)){const m=/^([^:!~\/]+)(\/)?(?::(\d+(?:\.\d+)?))?([!~]*)$/.exec(tk);if(!m)throw new Error('音符が読めない：'+tk);if(m[3])len=+m[3];
     const nm=m[1];let v=(o.v||1)*(m[4].includes('!')?1.25:1)*(m[4].includes('~')?.62:1);
     if(nm==='r'){t+=len;last=null;continue}
     if(nm==='_'){if(last)for(const e of last)e.d+=len;t+=len;continue}
     const ns=nm.split('+'),grp=[];for(const x of ns){const drum=/^[A-Z]/.test(x)||/^[a-z]+$/.test(x)&&!/^[a-g](#|b)?-?\d$/.test(x);
      const e={t,d:len,n:drum?x:nn(x)+tp,tr,v};if(m[2]&&last&&!drum)e.from=last[0].n;S.ev.push(e);grp.push(e)}
     last=grp;t+=len}
    if(o.check!==false&&t!==S.len&&!o.at&&!o.free)throw new Error(`${meta.title||''} ${S.nm} ${tr}：長さが合わない ${t}/${S.len}`);return S};
   /* 和音の並び：'Dm Dm:8 A7:8 …'（長さ省略は1小節） */
   S.ch=function(str){let t=0;for(const tk of str.split(/\s+/).filter(Boolean)){const[c,l]=tk.split(':');const d=l?+l:bar;S.chords.push({t,d,c:chord(c)});t+=d}
    if(t!==S.len)throw new Error(`${S.nm} 和音の長さが合わない ${t}/${S.len}`);return S};
   /* 和音の持続（声部の動きを小さくつなぐ）。lo＝いちばん下の音の目安、n＝声の数 */
   S.pad=function(tr,o){o=o||{};const lo=o.lo!=null?o.lo:55,n=o.n||3;let prev=null;
    for(const{t,d,c}of S.chords){const pcs=c.iv.map(x=>(c.root+x)%12);const want=[];const base=[];for(let k=0;k<n;k++)base.push(pcs[k%pcs.length]);
     let best=null,bs=1e9;for(let inv=0;inv<pcs.length;inv++){const v=[];let m=lo-1;for(let k=0;k<n;k++){const pc=pcs[(k+inv)%pcs.length];let x=m+1;while(((x%12)+12)%12!==pc)x++;v.push(x);m=x}
      const sc=prev?v.reduce((s,x,i)=>s+Math.abs(x-(prev[i]||x)),0):Math.abs(v[0]-lo);if(sc<bs){bs=sc;best=v}}
     prev=best;for(const x of best)S.ev.push({t:t+(o.off||0),d:d-(o.gap||0)-(o.off||0),n:x,tr,v:o.v||1});if(o.re)for(let k=o.re;k<d;k+=o.re)for(const x of best)S.ev.push({t:t+k,d:Math.min(o.re,d-k)-(o.gap||0),n:x,tr,v:(o.v||1)*.8})}return S};
   /* 分散和音。pat＝和音の何番目か（0,1,2…、8で1オクターブ上）を並べた列、st＝1音の長さ */
   S.arp=function(tr,pat,o){o=o||{};const st=o.st||2,lo=o.lo||62;for(const{t,d,c}of S.chords){const pcs=c.iv.map(x=>(c.root+x)%12);const tones=[];let x=lo;while(tones.length<pcs.length){if(pcs.includes(((x%12)+12)%12))tones.push(x);x++}
     for(let k=0,i=0;k<d;k+=st,i++){const p=pat[i%pat.length];if(p==null||p<0)continue;const o8=Math.floor(p/tones.length),q=p%tones.length;S.ev.push({t:t+k,d:o.dur||st,n:tones[q]+12*o8,tr,v:(o.v||1)*(i%(o.acc||4)===0?1:.78)})}}return S};
   /* 低音。rh＝'R:4 5:2 8:2 r:2 R:2 >:4'（R＝根音、3・5・7・8＝その度、> ＝次の根音へ半音で寄る、b＝和音の低音（転回）） */
   S.bass=function(tr,rh,o){o=o||{};const lo=o.lo||38;for(const{t,d,c}of S.chords){let k=0,i=0;const toks=rh.split(/\s+/).filter(Boolean);
     const nx=S.chords.find(x=>x.t===t+d)||S.chords[0];
     while(k<d){const tk=toks[i%toks.length];i++;const[w,l]=tk.split(':');const L=Math.min(+(l||4),d-k);if(w!=='r'){let pc,oc=0;
       if(w==='R'||w==='8')pc=c.root,oc=w==='8'?12:0;else if(w==='b')pc=c.bass;else if(w==='>')pc=(nx.c.bass+1)%12;else if(w==='<')pc=(nx.c.bass+11)%12;else{const dg=+w,ix={3:1,5:2,7:3}[dg];pc=(c.root+(c.iv[ix]!=null?c.iv[ix]:7))%12}
       let x=lo;while(((x%12)+12)%12!==pc)x++;S.ev.push({t:t+k,d:L,n:x+oc,tr,v:(o.v||1)*(k===0?1:.85)})}k+=L}}return S};
   /* 打楽器：1小節を何度もくり返す。'K:4 H:2 H:2 S:4 H:2 H:2' */
   S.drum=function(tr,str,o){o=o||{};const one=sec(1);one.notes(tr,str,{v:o.v});for(let b=0;b<bars;b++){if(o.skip&&o.skip.includes(b))continue;for(const e of one.ev)S.ev.push(Object.assign({},e,{t:e.t+b*bar}))}
    if(o.fill){const f=sec(1);f.notes(tr,o.fill,{v:o.v});S.ev=S.ev.filter(e=>!(e.tr===tr&&e.t>=(bars-1)*bar));for(const e of f.ev)S.ev.push(Object.assign({},e,{t:e.t+(bars-1)*bar}))}return S};
   /* 和声の声部：src の旋律の下（または上）に、和音の音で寄りそう声を作る。短い経過音は前の音程のまま平行に動く */
   S.harm=function(src,dst,o){o=o||{};const up=!!o.up,mn=o.min||3;let last=null;for(const e of S.ev.filter(x=>x.tr===src&&typeof x.n==='number')){
     const c=S.chords.find(x=>x.t<=e.t&&e.t<x.t+x.d);let n;
     if(c&&(e.d>2||last==null)){const pcs=c.c.iv.map(x=>(c.c.root+x)%12);n=e.n+(up?mn:-mn);while(!pcs.includes(((n%12)+12)%12))n+=up?1:-1}else{n=e.n+(last==null?(up?4:-4):last);const K=new Set();for(const x of S.chords)for(const v of x.c.iv)K.add((x.c.root+v)%12);let d=0;while(d<3&&!K.has(((n+d)%12+12)%12)&&!K.has(((n-d)%12+12)%12))d++;n=K.has(((n-d)%12+12)%12)?n-d:n+d}
     last=n-e.n;S.ev.push({t:e.t,d:e.d,n,tr:dst,v:(o.v||1)*e.v})}return S};
   S.copy=function(other,trs,o){o=o||{};for(const e of other.ev)if(!trs||trs.includes(e.tr)){const c=Object.assign({},e,{t:e.t+(o.at||0)});if(o.tp&&typeof c.n==='number')c.n+=o.tp;if(o.as)c.tr=o.as[e.tr]||e.tr;if(o.v)c.v*=o.v;S.ev.push(c)}if(!S.chords.length&&other.chords.length&&!o.at)S.chords=other.chords.slice();return S};
   secs.push(S);return S}
  return{sec,bar,bpm,tick,opt,intro:a=>{intro=a},loop:a=>{loop=a},
   done(){const cat=arr=>{const ev=[],ch=[];let t=0;for(const S of arr){for(const e of S.ev)ev.push(Object.assign({},e,{t:e.t+t}));for(const c of S.chords)ch.push({t:c.t+t,d:c.d,c:c.c});t+=S.len}ev.sort((a,b)=>a.t-b.t);return{ev,len:t,ch}};
    const I=cat(intro),L=cat(loop);const tr=meta.tr;for(const e of I.ev.concat(L.ev))if(!tr[e.tr])throw new Error('楽器の決まっていない段：'+e.tr);
    return{bpm,bar,tick,tr,intro:I,loop:L,secs:loop.map(s=>({nm:s.nm,len:s.len})),meta}}}}
 /* ---- 声（1音を書く） ---- */
 function voice(e,T,tick,t0){const tr=T,I=INS[tr.i];if(!I)throw new Error('楽器がない：'+tr.i);
  const vel=e.v*(tr.v!=null?tr.v:1)*I.v,dur=Math.max(1,e.d*tick*(tr.gate||I.gate||.92)*SR);
  const V={I,vel,on:dur,pos:-t0,stem:tr.st||'acc',pan:tr.p||0,done:false,lvl:0,ph:0,ph2:0,ph3:0,lf:0,b1:0,b2:0,nz:rnd()*1e9|0,age:0};
  if(I.w==='drum'){V.kind=typeof e.n==='string'?(tr.kit&&tr.kit[e.n]||e.n):I.kind;V.f=typeof e.n==='number'?m2f(e.n):0;V.dk=DR[V.kind];if(!V.dk)throw new Error('打楽器がない：'+V.kind)}
  else{V.f=m2f(e.n+(tr.tp||0));if(e.from!=null)V.f0=m2f(e.from+(tr.tp||0)),V.gl=(tr.glide||.05)*SR}
  const pl=Math.cos((V.pan+1)*Math.PI/4),pr=Math.sin((V.pan+1)*Math.PI/4);V.gL=pl*1.414;V.gR=pr*1.414;
  V.cd=Math.exp(-1/(Math.max(.001,I.d)*SR/3));V.cr=Math.exp(-1/(Math.max(.001,I.r)*SR/3.5));V.ca=1/(Math.max(.0005,I.a)*SR);
  return V}
 const blep=(t,dt)=>{if(t<dt){t/=dt;return t+t-t*t-1}if(t>1-dt){t=(t-1)/dt;return t*t+t+t+1}return 0};
 /* 打楽器の作り（すべて短い。スマホでも聞こえるよう、低い太鼓にも上の成分を足す） */
 const DR={
  K:{len:.32,f(V,t){const f=48+130*Math.exp(-t/.028);V.ph+=f/SR;const b=Math.sin(TAU*V.ph)*Math.exp(-t/.16),c=t<.004?(nzv(V)*.6):0,h=Math.sin(TAU*V.ph*2.02)*.28*Math.exp(-t/.05);return(b+c+h)*1.1}},
  S:{len:.25,f(V,t){V.ph+=190/SR;const n=hp(V,nzv(V),.35)*Math.exp(-t/.07),b=Math.sin(TAU*V.ph)*Math.exp(-t/.035);return n*.9+b*.55}},
  R:{len:.12,f(V,t){return hp(V,nzv(V),.35)*Math.exp(-t/.03)*.6}},/* 小太鼓のかすり（ロールの粒） */
  H:{len:.06,f(V,t){return hp(V,nzv(V),.08)*Math.exp(-t/.012)*.5}},
  O:{len:.35,f(V,t){return hp(V,nzv(V),.08)*Math.exp(-t/.09)*.42}},
  Z:{len:.09,f(V,t){const a=Math.min(1,t/.012);return hp(V,nzv(V),.12)*a*Math.exp(-t/.03)*.42}},/* シェイカー */
  C:{len:1.8,f(V,t){return hp(V,nzv(V),.06)*Math.exp(-t/.5)*.45*(1+.4*Math.sin(t*90))}},
  T:{len:.6,f(V,t){const f0=V.f||95,f=f0*(1+.5*Math.exp(-t/.02));V.ph+=f/SR;V.ph2+=f*1.5/SR;return(Math.sin(TAU*V.ph)+.3*Math.sin(TAU*V.ph2)*Math.exp(-t/.06)+lp(V,nzv(V),.08)*1.4*Math.exp(-t/.03))*Math.exp(-t/.22)}},/* 太鼓（和太鼓・タム）。音の高さを持てる */
  P:{len:1.4,f(V,t){const f=(V.f||73)*(1+.06*Math.exp(-t/.05));V.ph+=f/SR;V.ph2+=f*1.51/SR;V.ph3+=f*2.01/SR;return(Math.sin(TAU*V.ph)+.45*Math.sin(TAU*V.ph2)*Math.exp(-t/.4)+.4*Math.sin(TAU*V.ph3)*Math.exp(-t/.3)+lp(V,nzv(V),.1)*.8*Math.exp(-t/.04))*Math.exp(-t/.45)*.9}},/* ティンパニ */
  A:{len:1.2,f(V,t){const f=V.f||880;let s=0;const P=[[1,1,.5],[2.76,.6,.25],[5.4,.4,.12],[8.93,.25,.06]];V.ph+=f/SR;for(const[r,g,d]of P)s+=g*Math.sin(TAU*V.ph*r)*Math.exp(-t/d);return s*.55}},/* 金床・鐘のような金属 */
  W:{len:.5,f(V,t){const a=Math.min(1,t/.08);return bp(V,nzv(V),.25+.2*Math.min(1,t/.4),.5)*a*Math.exp(-t/.18)*.6}},/* 風・息のすべり */
  X:{len:.05,f(V,t){V.ph+=2400/SR;return(Math.sin(TAU*V.ph)*.5+nzv(V)*.4)*Math.exp(-t/.008)}}/* 拍子木のような小さな打ち */
 };
 function nzv(V){V.nz=(V.nz*1103515245+12345)>>>0;return(V.nz/2147483648)-1}
 function lp(V,x,k){V.b1+=k*(x-V.b1);return V.b1}
 function hp(V,x,k){V.b2+=k*(x-V.b2);return x-V.b2}
 function bp(V,x,k,q){V.b1+=k*(x-V.b1-q*V.b2);V.b2+=k*V.b1;return V.b1}
 /* 1つの声を、書きこみ先の [L,R] へ n サンプルぶん足す。終わったら done */
 function render(V,L,R,n){const I=V.I;let i=0;if(V.pos<0){i=-V.pos;V.pos=0;if(i>=n){V.pos-=0;V.pos=-(i-n);return}}
  if(I.w==='drum'){const D=V.dk,end=D.len*SR*(V.I.lenMul||1);for(;i<n;i++){if(V.age>=end){V.done=true;return}const t=V.age/SR;const y=D.f(V,t)*V.vel;L[i]+=y*V.gL;R[i]+=y*V.gR;V.age++}return}
  const vib=I.vib,lpF=I.lp,le=I.le||0,ldc=I.ld?Math.exp(-1/(I.ld*SR)):0,q=I.q!=null?I.q:.7,drv=I.drv||0,det=I.det?Math.pow(2,I.det/1200):0,o2=I.o2||0,br=I.br||0;
  const W=I.w;
  for(;i<n;i++){const a=V.age;
   /* 包絡 */
   if(a<V.on){if(V.lvl<1&&!V.dec){V.lvl+=V.ca;if(V.lvl>=1){V.lvl=1;V.dec=1}}else V.lvl=I.s+(V.lvl-I.s)*V.cd}
   else{V.lvl*=V.cr;if(V.lvl<.0004){V.done=true;return}}
   /* 音の高さ（すべり・ゆれ） */
   let f=V.f;if(V.f0){if(a<V.gl)f=V.f0*Math.pow(V.f/V.f0,a/V.gl);else V.f0=0}
   if(vib&&a>vib[2]*SR){V.lf+=vib[0]/SR;const dep=vib[1]*Math.min(1,(a-vib[2]*SR)/(.25*SR));f*=1+.0578*dep*Math.sin(TAU*V.lf)}
   const dt=f/SR;let y=0;
   if(W==='pulse'){V.ph+=dt;if(V.ph>=1)V.ph-=1;let t2=V.ph-I.duty;if(t2<0)t2+=1;y=(V.ph<I.duty?1:-1)+blep(V.ph,dt)-blep(t2,dt);if(det){V.ph2+=dt*det;if(V.ph2>=1)V.ph2-=1;let u=V.ph2-I.duty;if(u<0)u+=1;y=.6*y+.6*((V.ph2<I.duty?1:-1)+blep(V.ph2,dt*det)-blep(u,dt*det))}}
   else if(W==='saw'){V.ph+=dt;if(V.ph>=1)V.ph-=1;y=2*V.ph-1-blep(V.ph,dt);if(det){const d2=dt*det;V.ph2+=d2;if(V.ph2>=1)V.ph2-=1;y=.62*y+.62*(2*V.ph2-1-blep(V.ph2,d2))}}
   else if(W==='tri'){V.ph+=dt;if(V.ph>=1)V.ph-=1;y=V.ph<.5?4*V.ph-1:3-4*V.ph;if(I.step)y=Math.round(y*I.step)/I.step}
   else if(W==='sine'){V.ph+=dt;if(V.ph>=1)V.ph-=1;y=Math.sin(TAU*V.ph)}
   else if(W==='fm'){V.ph+=dt;if(V.ph>=1)V.ph-=1;V.ph2+=dt*I.r;if(V.ph2>=1)V.ph2-=1;const ix=I.ix*(I.ixd?Math.exp(-a/(I.ixd*SR)):1);y=Math.sin(TAU*V.ph+ix*Math.sin(TAU*V.ph2))}
   else if(W==='add'){V.ph+=dt;if(V.ph>=1)V.ph-=1;const h=I.h;for(let k=0;k<h.length;k++)if(h[k])y+=h[k]*Math.sin(TAU*V.ph*(k+1))}
   else if(W==='noise'){y=nzv(V)}
   if(o2){V.ph3+=dt*2;if(V.ph3>=1)V.ph3-=1;y+=o2*(V.ph3<.5?4*V.ph3-1:3-4*V.ph3)}
   if(br&&a<.12*SR)y+=br*nzv(V)*(1-a/(.12*SR));
   if(drv)y=Math.tanh(y*drv)/Math.tanh(drv);
   if(lpF){/* 2極の状態変数フィルタ */let fc=lpF+(le?le*(ldc?Math.pow(ldc,a):1):0);if(fc>SR/6)fc=SR/6;/* これより上は2極のフィルタがこわれる（低い標本化の速さのとき） */const F=2*Math.sin(Math.PI*fc/SR);V.b1+=F*V.b2;const hpv=y-V.b1-q*V.b2;V.b2+=F*hpv;y=V.b1}
   y*=V.lvl*V.vel;L[i]+=y*V.gL;R[i]+=y*V.gR;V.age++}}
 /* ---- 鳴らす人（ひとつの曲の流れ）。node でも使う ---- */
 const STEMS=['mel','acc','perc'];
 function Player(C){const Q={C,sec:0,inLoop:!C.intro.len,idx:0,base:0,voices:[],samp:0,stopAt:Infinity,spb:C.tick*SR};
  /* いまの拍（16分）の位置 */
  Q.pos=()=>{const R=Q.inLoop?C.loop:C.intro;return{loop:Q.inLoop,tick:(Q.samp-Q.base)/Q.spb,len:R.len}};
  Q.chunk=function(n){const out={};for(const s of STEMS)out[s]=[new Float32Array(n),new Float32Array(n)];
   const end=Q.samp+n;
   for(;;){const R=Q.inLoop?C.loop:C.intro;if(!R.len)break;if(Q.idx>=R.ev.length){const nb=Q.base+R.len*Q.spb;if(nb>=end)break;Q.base=nb;Q.idx=0;if(!Q.inLoop){Q.inLoop=true}continue}
    const e=R.ev[Q.idx],st=Q.base+e.t*Q.spb;if(st>=end)break;Q.idx++;if(st>=Q.stopAt)continue;
    Q.voices.push(voice(e,C.tr[e.tr],C.tick,Math.round(st-Q.samp)))}
   if(Q.stopAt<end){const rel=Q.stopAt-Q.samp;for(const V of Q.voices){const a=V.pos<0?rel+V.pos:V.age+rel;if(a<=0)V.done=true;else if(a<V.on)V.on=a}}
   for(const V of Q.voices){if(V.done)continue;const o=out[V.stem];render(V,o[0],o[1],n)}
   Q.voices=Q.voices.filter(V=>!V.done);Q.samp=end;return out};
  /* 次の小節の頭の、この流れの中の位置（サンプル） */
  Q.nextBar=()=>{const R=Q.inLoop?C.loop:C.intro,bt=C.bar*Q.spb,k=Math.ceil((Q.samp-Q.base)/bt-1e-6);return Q.base+k*bt};
  Q.seekBar=function(b,at){/* 小節 b（ループの中）から、この流れのサンプル at で始める */Q.inLoop=true;Q.base=at-b*C.bar*Q.spb;Q.samp=at;const t=b*C.bar;Q.idx=C.loop.ev.findIndex(e=>e.t>=t);if(Q.idx<0)Q.idx=C.loop.ev.length};
  return Q}
 /* node の点検用：曲を秒数ぶん書き出す（層を混ぜた [L,R]） */
 function renderSong(name,opt,sec){const C=compile(name,opt);const Q=Player(C),n=Math.round(sec*SR),L=new Float32Array(n),R=new Float32Array(n);const B=4096;
  for(let i=0;i<n;i+=B){const k=Math.min(B,n-i),o=Q.chunk(k);for(const s of STEMS){const g=(C.meta.mix&&C.meta.mix[s])||1;for(let j=0;j<k;j++){L[i+j]+=o[s][0][j]*g;R[i+j]+=o[s][1][j]*g}}}return{L,R,C}}
 return{get SR(){return SR},setRate(r){SR=r},ins,INS,song,SONG,compile,Player,renderSong,nn,chord,m2f,STEMS,voice,render,DR}})();

/* ===== 曲を選んで鳴らす（ブラウザだけ）。名前は前の作りと同じ bgmTick・bgmMute（js/29-boot.js・js/27-input.js が呼ぶ） =====
   場面と曲（2023-02-01「環境音楽としてのゲーム音楽」：メインテーマを場面ごとに編曲して世界をつなぐ。曲は増やしすぎない）
   ・タイトル＝title（メインテーマ）　・ザコ＝field（覚悟の階ごとに遅く暗く。2022-10-14「ゲームに合ったテンポ感」）　・中ボス＝mid
   ・門番／黒い門番＝gate　・くらやみの竜／三つ首＝dragon　・門のぬし＝lord（暗い門のぬしは同じ曲の別の編曲。小節を保って切りかえる）
   ・赤い騎士＝red（本気で同じ曲の別の編曲）　・赤い門のぬし＝fallen（第二形態で別の編曲）
   ・短い曲：win（ザコ・ボスに勝った）　clear（クリア）　lose（負け）　hole（暗い穴）
   音量の出し入れ（予兆→パリィが核なので、合図の音と拍で読む攻撃のじゃまをしない）：
   ・敵の番：旋律の層を引く（曲ごとの深さ meta.duck）　・打ち合い：旋律を消して、16分の刻み（合を重ねるごとに全音ずつ上がる）
   ・拍で読む攻撃の間・予兆の音の直後・メニュー・くらやみのまほう：全体を引く
   曲をつなぐ（bgm タスク。Ibuki「一戦一戦のテンポ感がすごくいいから何度もbgmを最初から聞き直したり、bgmの切り替えが激しすぎる」）：
   ・ザコ戦どうしは曲を止めない。倒す・勝つ・選ぶ・次のザコが出てくる間も、同じ曲がそのまま流れる（勝ちは短い効果音 SFX.win だけ）
   ・中ボス・ボスのあとにザコ戦へ戻ったら、曲を頭からではなく、前に離れた所（4小節の区切り）から、ゆっくり大きくして続ける
     （2023-02-01「環境音楽としてのゲーム音楽」：曲は場面の空気。2023-07-10「アレンジの手法」：ループの中のどこからでも続けられる）
   ・切りかわるのは、場面が本当に変わるとき（タイトル→たび・中ボス・ボス・クリア・負け・暗い穴）だけ
   合図を前に（同じく「予兆や足音など パリィタイミングに関わるような音が埋もれてはいけない」。2022-11-02「重要度で効果音のバランスを取る」）：
   ・予兆の少し前（【予兆の何F前からBGMを下げるか】）から当たりまで、曲全体を【予兆の間のBGM】まで下げる。合図が鳴る前に場所を空けておく
   ・合図の音（予兆・足音・拍・刻み・予告の連撃の予告。js/02-sfx.js の SFX_TIMING）が鳴ったら、0.35秒さらに下げる（下げ始めは速く） */
const MUS={decks:[],want:null,key:'',force:null,LA:.45,N:2048,hbNext:0,ralNext:0,ri:0,mem:{},ralWas:false,ralEnd:0};
function musRate(){if(MUS.rate)return;MUS.rate=AC.sampleRate;MZ.setRate(AC.sampleRate)}
function musBus(){if(MUS.bus)return MUS.bus;const a=AC,c=a.createDynamicsCompressor();c.threshold.value=-14;c.knee.value=8;c.ratio.value=4;c.attack.value=.004;c.release.value=.2;c.connect(a.destination);
 /* 残響（2023-11-24「アタック強め、残響ほどほど」：残響は薄く、音の頭をぼかさない） */
 const cv=a.createConvolver(),L=Math.round(a.sampleRate*1.8),ir=a.createBuffer(2,L,a.sampleRate);let s=7;const r=()=>((s=(s*16807)%2147483647)/1073741823.5-1);
 for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<L;i++){const t=i/L;d[i]=r()*Math.pow(1-t,3)*(i<a.sampleRate*.012?i/(a.sampleRate*.012):1)}}cv.buffer=ir;
 const rg=a.createGain();rg.gain.value=.22;cv.connect(rg).connect(c);MUS.rev=cv;return MUS.bus=c}
/* 曲の選び方 */
function musBattle(e){const k=e.key;
 if(k==='lord')return{n:'lord',o:{B:e.form==='B'?1:0}};if(k==='red')return{n:'red',o:{p2:e.p2?1:0}};if(k==='fallen')return{n:'fallen',o:{p2:e.p2?1:0}};
 if(k==='dragon'||k==='hydra')return{n:'dragon',o:{h:k==='hydra'?1:0}};if(k==='gateK')return{n:'gate',o:{k:1}};if(e.boss)return{n:'gate',o:{k:0}};
 const K=typeof STAGE==='object'&&STAGE.nowK?STAGE.nowK():1;if(e.mid)return{n:'mid',o:{K}};/* 中ボスもザコ戦と同じ5つの階で編曲を分ける（12/17 Ibuki） */return{n:'field',o:{K}}}
function musWant(){if(typeof window!=='undefined'&&window.PAGE==='sound')return MUS.force;
 if(typeof G!=='object'||!G)return null;if(G.mode==='title')return{n:'title'};const e=G.en;if(!e)return null;const s=G.state;
 if(s==='clear'||(s==='result'&&G.won))return{n:'clear'};if(s==='lose'||s==='result')return{n:'lose'};if(s==='hole')return{n:'hole'};
 const b=musBattle(e),zako=b.n==='field',keep=zako&&MUS.key===musKey(b);
 /* ザコ戦どうしは止めない（倒れる・勝ち・選ぶ・次のザコの出てくる間も同じ曲のまま） */
 if(s==='dying')return zako?b:null;
 if(s==='win'||s==='pick')return zako?b:{n:'win',o:{b:1}};
 if(s==='enter'&&G.enter&&G.enter.t<106)return keep?b:null;if(s==='bintro'&&G.t<66)return keep?b:null;
 return b}
const musKey=w=>w?w.n+JSON.stringify(w.o||{}):'';
/* ひとつの曲の流れ（デッキ）。層ごとの音量の口と、打ち合いの刻み・鼓動の口を持つ */
function musDeck(w,at){const C=MZ.compile(w.n,w.o||{});if(!C)return null;const a=AC,o=a.createGain();o.gain.value=0;o.connect(musBus());const send=a.createGain();send.gain.value=C.meta.rev!=null?C.meta.rev:1;o.connect(send);send.connect(MUS.rev);
 const st={};for(const k of MZ.STEMS.concat(['ral','hb'])){const g=a.createGain();g.gain.value=k==='ral'||k==='hb'?0:1;g.connect(o);st[k]=g}
 return{w,key:musKey(w),C,pl:MZ.Player(C),old:[],o,st,t0:at,die:Infinity}}
/* いまループの何小節目を鳴らしているか（曲を離れるときに覚え、戻ってきたら続きから鳴らす）。前奏の中なら 0 */
function musBarNow(D,now){const Q=D.pl,C=D.C;if(!Q.inLoop||!C.loop.len)return 0;const L=C.loop.len/C.bar,b=Math.floor(((now-D.t0)*MUS.rate-Q.base)/(C.bar*Q.spb));return((b%L)+L)%L}
/* 前もって書く。1フレームに書くのは少しずつ（重い1フレームを作らない） */
function musFill(D,now){const SR=MUS.rate,N=MUS.N;let k=0;
 if(D.t0+D.pl.samp/SR<now+.02)D.t0=now+.06-D.pl.samp/SR;/* 止まっていた（画面を伏せた等）→ 今から続ける */
 while(D.t0+D.pl.samp/SR<now+MUS.LA&&k<3){k++;const t=D.t0+D.pl.samp/SR,out=D.pl.chunk(N);
  for(const p of D.old){const o2=p.chunk(N);for(const s of MZ.STEMS)for(let c=0;c<2;c++){const A=out[s][c],B=o2[s][c];for(let i=0;i<N;i++)A[i]+=B[i]}}
  D.old=D.old.filter(p=>p.voices.length||p.samp<p.stopAt);
  for(const s of MZ.STEMS){const A=out[s];let any=false;for(let i=0;i<N;i+=16)if(A[0][i]||A[1][i]){any=true;break}if(!any)continue;
   const b=AC.createBuffer(2,N,SR);b.copyToChannel?(b.copyToChannel(A[0],0),b.copyToChannel(A[1],1)):(b.getChannelData(0).set(A[0]),b.getChannelData(1).set(A[1]));
   const src=AC.createBufferSource();src.buffer=b;src.connect(D.st[s]);src.start(t)}}}
/* 編曲を変える：次の小節の頭で、同じ小節の位置から新しい編曲へ */
function musSwap(D,w){const C=MZ.compile(w.n,w.o||{});if(!C)return;const P0=D.pl,at=P0.nextBar(),P1=MZ.Player(C);
 const pos=P0.inLoop?Math.round((at-P0.base)/P0.spb/C.bar)%Math.max(1,C.loop.len/C.bar):0;
 /* 前の流れの「次の小節」までの音は、もう書いた分と同じなので、そこまでは前の流れのまま書き、そこから先は新しい流れが書く */
 P1.samp=P0.samp;P1.seekBar(pos,at);P1.samp=P0.samp;P0.stopAt=at;D.old.push(P0);D.pl=P1;D.C=C;D.w=w;D.key=musKey(w)}
/* 小さな音を、その場で WebAudio の部品で鳴らす（打ち合いの刻み・鼓動）。曲の拍の格子にそろえる */
function musBlip(m,t,d,v,dest,type){const a=AC,o=a.createOscillator(),g=a.createGain(),f=a.createBiquadFilter();o.type=type||'square';o.frequency.value=MZ.m2f(m);f.type='lowpass';f.frequency.value=2600;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.setTargetAtTime(0,t+d*.5,d*.35);o.connect(f).connect(g).connect(dest);o.start(t);o.stop(t+d*2.5+.05)}
function musThump(t,v,dest){const a=AC,o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.setValueAtTime(92,t);o.frequency.exponentialRampToValueAtTime(48,t+.12);
 /* スマホでも聞こえるよう、上に短い倍音を足す */const o2=a.createOscillator(),g2=a.createGain();o2.type='triangle';o2.frequency.setValueAtTime(184,t);o2.frequency.exponentialRampToValueAtTime(96,t+.08);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.setTargetAtTime(0,t+.02,.07);g2.gain.setValueAtTime(0,t);g2.gain.linearRampToValueAtTime(v*.35,t+.004);g2.gain.setTargetAtTime(0,t+.01,.03);
 o.connect(g).connect(dest);o2.connect(g2).connect(dest);o.start(t);o.stop(t+.6);o2.start(t);o2.stop(t+.3)}
function bgmMute(){if(AC)for(const D of MUS.decks)D.o.gain.setTargetAtTime(0,AC.currentTime,.05)}
function bgmTick(){if(!AC||AC.state!=='running')return;try{ambTick()}catch(_){}/* 環境音（T311。js/11a-amb.js） */musRate();musBus();const now=AC.currentTime;
 let w=CFG.bgm?musWant():null;const key=musKey(w);let D=MUS.decks[MUS.decks.length-1];
 if(D&&D.die<Infinity)D=null;
 if(w&&w.n==='title')MUS.mem={};/* たびを始め直したら、続きの覚えは捨てる */
 if(key!==MUS.key){const prev=MUS.key;MUS.key=key;
  if(D&&w&&D.w.n===w.n&&D.C.meta.live){musSwap(D,w)}/* 同じ曲の別の編曲（怒り・変身）：止めずに次の小節から */
  else{for(const O of MUS.decks)if(O.die===Infinity){O.die=now+2.5;O.o.gain.setTargetAtTime(0,now,prev&&w?.45:.25);if(O.w.n==='field'&&O.C.loop.len)MUS.mem[O.key]=musBarNow(O,now)}/* 続きを覚えるのはザコ戦の曲だけ（ボス・勝ち・クリアは毎回頭から） */
   D=w?musDeck(w,now+(prev&&w?.5:.08)):null;
   if(D&&MUS.mem[D.key]!=null&&D.C.loop.len){/* 前に離れた所の、4小節の区切りから続ける（頭から鳴り直さない） */const L=D.C.loop.len/D.C.bar,b=MUS.mem[D.key],u=L%4===0?4:L%2===0?2:1;D.pl.seekBar(b-b%u,0);D.back=now+P.bgmBack}
   if(D)MUS.decks.push(D)}}
 /* 書く・片づける */
 for(const O of MUS.decks)if(now<O.die)musFill(O,now);
 MUS.decks=MUS.decks.filter(O=>{if(now<O.die+.5)return true;try{O.o.disconnect()}catch(_){}return false});
 if(!D)return;const M=D.C.meta,R=M.duck;
 /* 層の出し入れ */
 const SM=typeof window!=='undefined'&&window.PAGE==='sound'?MUS.sim||{}:null;/* 試聴のページ：敵の番・打ち合い・HPが少ないを、ボタンでまねる */
 const ral=SM?!!SM.ral:!!(G&&G.rally&&G.rally.on),tense=SM?!!SM.tense&&!ral:!!(G&&G.state==='enemy'&&!ral),low=SM?!!SM.low:!!(G&&G.hero&&G.hero.hp>0&&G.hero.hp/G.hero.max<.3&&G.mode!=='title');
 const rn=SM?SM.n||1:(G&&G.rally&&G.rally.n)||1;
 const set=(k,v,tc)=>D.st[k].gain.setTargetAtTime(v*((M.mix&&M.mix[k])||1),now,tc||.12);
 /* 打ち合いの間は曲を引いて、ほぼ無音にする（2026-12-17 Ibuki「打ち合いに集中するため、逆に無音 もしくはそれに近い集中できる音を流す くらいにしたい」）。
    残すのは環境音の床（風・うなり）だけ（2024-04-02「環境音のバランス」：ふと手を止めたとき真っ無音では雰囲気が出ない）。
    曲は裏で進めたままにして、打ち合いが終わったら続きから戻す */
 const rq=P.bgmRal,rtc=ral?P.bgmRalIn/3:MUS.ralWas?P.bgmRalOut/3:0;MUS.ralWas=ral||(MUS.ralWas&&now<(MUS.ralEnd||0));if(ral)MUS.ralEnd=now+P.bgmRalOut;
 if(R){set('mel',ral?R.mel[1]*rq:tense?R.mel[0]:1,rtc);set('acc',ral?R.acc[1]*rq:tense?R.acc[0]:1,rtc);set('perc',ral?R.perc[1]*rq:tense?R.perc[0]:1,rtc);
  set('ral',ral?P.bgmRalTick:0,.05);set('hb',ral?P.bgmRalHb:Math.max(tense&&M.hb?.8:0,low?.85:0),.2)}
 else for(const k of MZ.STEMS)set(k,ral?rq:1,rtc);
 /* 拍の格子（ストリームの頭から16分ずつ）。打ち合いの刻みと鼓動はここにそろえる */
 const spb=D.pl.spb/MUS.rate,g16=t=>D.t0+Math.ceil((t-D.t0)/spb-1e-6)*spb;
 if(R&&ral&&M.ral&&P.bgmRalTick>0){if(!MUS.ralNext||MUS.ralNext<now)MUS.ralNext=g16(now+.03);const up=Math.min(14,2*(rn-1));
  while(MUS.ralNext<now+.15){const i=Math.round((MUS.ralNext-D.t0)/spb);const acc=i%4===0;musBlip(M.ral+up+(i%8===6?7:i%4===2?12:0),MUS.ralNext,spb*.8,acc?.09:.055,D.st.ral);if(acc)musThump(MUS.ralNext,.16,D.st.ral);MUS.ralNext+=spb}}else MUS.ralNext=0;
 /* 鼓動は曲の拍の格子にのるので、曲の速さで間が変わる。合図から当たりまでと、拍を数える攻撃の間は鳴らさない
    （拍を数える攻撃の拍と、曲の鼓動の拍がずれて重なると数えられない。T342。2026-12-16 Ibuki「光らない核の拍　分かりにくすぎる」）。
    鼓動は0.2秒先まで書くので、攻撃の構えの24F前から止める */
 if(R&&(ral?P.bgmRalHb>0:low||(tense&&M.hb))&&(SM||!(musArmed()||musBeatAtk()))){const beat=spb*4;if(!MUS.hbNext||MUS.hbNext<now)MUS.hbNext=D.t0+Math.ceil((now+.03-D.t0)/(beat*2)-1e-6)*beat*2;
  while(MUS.hbNext<now+.2){musThump(MUS.hbNext,.32,D.st.hb);musThump(MUS.hbNext+spb*1.5,.2,D.st.hb);MUS.hbNext+=beat*(low?2:4)}}else MUS.hbNext=0;
 /* 全体の大きさ
    パリィの拍を乱さない決まり（2026-12-17 Ibuki「明らかにパリィしにくくなった」）：曲が「急に」変わるのは、合図の音が鳴るその瞬間に下がるときだけ。
    それ以外（敵の番・たたかうに入るとき、当たりのあとに戻すとき）は、なだらかに動かす。予兆の16F前や当たりの直前に曲がぱっと下がる・ぱっと戻ると、
    それが合図に聞こえて押すのが早まる。合図から当たり（＋6F）までは下げたまま保ち、当たりの手前で戻さない */
 const beatAtk=musBeatAtk(),cue=now<DUCK,page=typeof window!=='undefined'&&window.PAGE==='sound';
 const tel=page?!!(SM&&SM.tense):musTel(),hold=!page&&musHold();
 const duck=page?(tel?P.bgmTel:1)*(cue||SM&&SM.holdT>now?P.bgmCue:1)*(SM&&SM.winT>now?P.bgmWin:1):(G&&G.uk&&typeof UK==='object'&&G.uk.t<UK.HIT?.06:1)*(ral?.8:G.state==='ko'?(G.ko&&G.ko.kime&&G.stop>0?.12:.4)/* T320 決めの一拍は曲をさらに下げて、響きを聞かせる */:G.state==='roar'?.6:G.state==='win'&&D.w.n==='field'?P.bgmWin:1)*(tel?P.bgmTel:1)*Math.min(beatAtk?P.bgmBeat:1,cue||hold?P.bgmCue:1)*(MENU&&G.mode!=='title'?.35:1)*(typeof dmDuck==='function'?dmDuck():1);
 const tgt=(CFG.bgm/10)*P.bgmBase*(M.gain||1)*duck,up=D.tgt!=null&&tgt>D.tgt+1e-9;
 /* 合図の音の頭で下げるときだけ速く（音の頭を曲に食わせない）。下げるのはなだらかに、戻すのはゆっくり。続きから戻ってきた曲は、少しずつ大きくする */
 D.o.gain.setTargetAtTime(tgt,now,D.back&&now<D.back?P.bgmBack/3:up?P.bgmFadeUp/3:cue&&!D.cueOn?.012:P.bgmFadeDn/3);D.cueOn=cue;D.tgt=tgt;D.cueMul=cue||hold?1:beatAtk?Math.min(1,P.bgmCue/P.bgmBeat):P.bgmCue}
/* 合図の音が鳴ったその場で曲を下げる（次のフレームの bgmTick を待つと、音の頭の 16ms が曲に食われる）。js/02-sfx.js の SFX_TIMING から呼ぶ */
function musCueNow(){if(!AC)return;for(const D of MUS.decks)if(D.die===Infinity&&D.tgt!=null&&D.cueMul<1)D.o.gain.setTargetAtTime(D.tgt*D.cueMul,AC.currentTime,.008)}
/* 敵の番と、たたかう（自分の技）の間は、曲をひと段下げておく（2026-12-17 Ibuki「たたかう や 相手の攻撃が始まるもう少し前から音を小さくする」）。
   番に入った所から【曲を下げるときの速さ】でなだらかに下げるので、最初の攻撃の構えより前に下がりきる */
function musTel(){if(typeof G!=='object'||!G)return false;return G.state==='enemy'||G.state==='hero'}
/* 拍を数える攻撃（拍の灯・タタタン・核のドクン）の最中か。曲をさらに引き、鼓動を止める */
function musBeatAtk(){return !!(typeof G==='object'&&G&&G.state==='enemy'&&G.strikes&&G.strikes.some(s=>!s.done&&!s.cx&&(s.beats||s.beat||s.rhythm||s.mv==='pulse')))}
/* 攻撃の構えの少し前（24F）から当たり（＋6F）までか。曲の鼓動をここに入れない */
function musArmed(){if(typeof G!=='object'||!G||G.state!=='enemy'||!G.strikes)return false;const et=G.et;
 for(const s of G.strikes){if(s.cx||s.done)continue;const a=(s.start!=null?s.start:s.cue)-24,z=(s.impact<Infinity?s.impact:s.end!=null?s.end:s.cue+28)+6;if(et>=a&&et<=z)return true}return false}
/* 合図から当たり（＋6F）までか。この間は曲を下げたまま保つ（当たりの直前に戻すと、それが合図に聞こえる） */
function musHold(){if(typeof G!=='object'||!G||G.state!=='enemy'||!G.strikes)return false;const et=G.et;
 for(const s of G.strikes){if(s.cx)continue;const z=(s.impact<Infinity?s.impact:s.end!=null?s.end:s.cue+28)+6;if(et>=s.cue&&et<=z)return true}return false}
if(typeof module!=='undefined')module.exports=MZ;
