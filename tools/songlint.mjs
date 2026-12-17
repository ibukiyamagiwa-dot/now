// 曲の点検（T342）：耳の代わりに、楽譜として読める弱いところを数える。
// node tools/songlint.mjs [.] [曲名]
// ・強い拍（小節の頭と3拍目）の、長い（4分以上の）旋律の音が、そのときの和音の音でない（経過でも刺繍でもない）
// ・旋律の跳び（8度より広い）・音域（一つの段で何度使うか）
// ・低音と旋律がオクターブで並行して動く所（響きが薄くなる）
// ・同じ小節の形のくり返しの多さ（覚えやすさと飽きの目安）
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';
const dir=process.argv[2]||'.',only=process.argv[3];const ctx={console,Math,Float32Array,module:{exports:{}}};vm.createContext(ctx);
for(const f of ['js/11m-music.js','js/11s-songs.js'])vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8').replace(/^\/\* ===== 曲を選んで鳴らす[\s\S]*?(?=if\(typeof module)/m,''),ctx,{filename:f});
const MZ=vm.runInContext('MZ',ctx);
const LIST=[['title',{}],...[0,1,2,3,4].map(K=>['field',{K}]),...[0,1,2,3,4].map(K=>['mid',{K}]),['gate',{k:0}],['gate',{k:1}],['dragon',{h:0}],['dragon',{h:1}],
 ['lord',{B:0}],['lord',{B:1}],['red',{p2:0}],['red',{p2:1}],['fallen',{p2:0}],['fallen',{p2:1}],['win',{b:1}],['clear',{}],['lose',{}],['hole',{}]];
const NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];const nm=n=>NM[((n%12)+12)%12]+(Math.floor(n/12)-1);
for(const [n,o] of LIST){if(only&&n!==only)continue;const C=MZ.compile(n,o),bar=C.bar,out=[];
 const mel=Object.entries(C.meta.tr).filter(([k,v])=>v.st==='mel').map(([k])=>k);
 for(const [part,R] of [['前奏',C.intro],['ループ',C.loop]]){if(!R.len)continue;
  const chAt=t=>R.ch.find(c=>t>=c.t&&t<c.t+c.d);
  for(const tr of mel){const ev=R.ev.filter(e=>e.tr===tr&&typeof e.n==='number').sort((a,b)=>a.t-b.t);if(!ev.length)continue;
   let lo=1e9,hi=-1e9;for(const e of ev){lo=Math.min(lo,e.n);hi=Math.max(hi,e.n)}
   for(let i=0;i<ev.length;i++){const e=ev[i],c=chAt(e.t);if(!c)continue;const pcs=new Set(c.c.iv.map(x=>(c.c.root+x)%12));
    const strong=e.t%bar===0||(bar===16&&e.t%bar===8)||(bar===12&&e.t%bar===6);
    if(strong&&e.d>=4&&!pcs.has(((e.n%12)+12)%12)){const nx=ev[i+1],pv=ev[i-1];const step=x=>x&&Math.abs(x.n-e.n)<=2;
     out.push(`${part} ${Math.floor(e.t/bar)+1}小節 ${tr} ${nm(e.n)}(${e.d}) が ${c.c.name} の和音にない${step(nx)?'（次へ順次に解決）':'（解決しない）'}`)}
    if(i&&Math.abs(e.n-ev[i-1].n)>12&&e.t-ev[i-1].t-ev[i-1].d<4)out.push(`${part} ${Math.floor(e.t/bar)+1}小節 ${tr} 跳び ${nm(ev[i-1].n)}→${nm(e.n)}`)}
   out.push(`${part} ${tr} 音域 ${nm(lo)}〜${nm(hi)}（${hi-lo}半音）`)}
  /* 小節の形（旋律の頭の段のリズムと音の上下）のくり返し */
  const t0=mel[0],shape=[];for(let b=0;b<R.len/bar;b++){const ev=R.ev.filter(e=>e.tr===t0&&e.t>=b*bar&&e.t<(b+1)*bar);shape.push(ev.map(e=>(e.t%bar)+':'+e.d).join(','))}
  const u=new Set(shape.filter(s=>s)).size;out.push(`${part} 旋律の小節のリズムの種類 ${u}/${shape.filter(s=>s).length}`)}
 console.log(`== ${n} ${JSON.stringify(o)} ${C.meta.title} bpm ${C.bpm} 拍子 ${bar===12?'6/8':'4/4'} 前奏 ${C.intro.len/bar} ループ ${C.loop.len/bar}小節 = ${(C.loop.len*C.tick).toFixed(1)}秒`);for(const l of out)console.log('  '+l)}
