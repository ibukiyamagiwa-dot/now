// 曲の点検（T301〜T310）：本編が選ぶ曲と、その編曲をすべて組み立て、少し書き出して、音が出る・こわれていない・同じ曲の編曲どうしの小節数がそろっているかを見る
// node tests/music.mjs .
import { createRequire } from 'node:module';import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';
const dir=process.argv[2]||'.';const ctx={console,Math,Float32Array,module:{exports:{}}};vm.createContext(ctx);
for(const f of ['js/11m-music.js','js/11s-songs.js'])vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8').replace(/^\/\* ===== 曲を選んで鳴らす[\s\S]*?(?=if\(typeof module)/m,''),ctx,{filename:f});
const MZ=vm.runInContext('MZ',ctx);MZ.setRate(16000);
// 本編の musWant が返しうる曲と編曲（js/11m-music.js の musWant と合わせる）
const LIST=[['title',{}],...[0,1,2,3,4].map(K=>['field',{K}]),...[0,1,2,3,4].map(K=>['mid',{K}]),['gate',{k:0}],['gate',{k:1}],['dragon',{h:0}],['dragon',{h:1}],
 ['lord',{B:0}],['lord',{B:1}],['red',{p2:0}],['red',{p2:1}],['fallen',{p2:0}],['fallen',{p2:1}],['win',{b:0}],['win',{b:1}],['clear',{}],['lose',{}],['hole',{}]];
let bad=0;const say=(...a)=>console.log(...a);const loops={};
for(const [n,o] of LIST){let C,r;try{C=MZ.compile(n,o);r=MZ.renderSong(n,o,Math.min(12,(C.intro.len+C.loop.len)*C.tick+1))}catch(e){say('NG',n,JSON.stringify(o),e.message);bad++;continue}
 let pk=0,ss=0,nan=0;for(const ch of [r.L,r.R])for(let i=0;i<ch.length;i++){const v=ch[i];if(!isFinite(v))nan++;else{pk=Math.max(pk,Math.abs(v));ss+=v*v}}
 const rms=Math.sqrt(ss/(r.L.length*2));const ok=!nan&&pk<1.6&&rms>.01;if(!ok)bad++;
 if(C.meta.live){loops[n]=loops[n]||[];loops[n].push(C.loop.len/C.bar)}
 say(ok?'OK':'NG',n,JSON.stringify(o),C.meta.title,'bpm',Math.round(C.bpm),'小節',C.intro.len/C.bar,'+',C.loop.len/C.bar,'peak',pk.toFixed(2),'rms',rms.toFixed(3),nan?'NaN '+nan:'')}
for(const [n,a] of Object.entries(loops))if(new Set(a).size>1){say('NG',n,'編曲どうしでループの小節数がちがう',a.join('/'));bad++}
// 本編の曲の名前が、どれも作ってあること
const src=fs.readFileSync(path.join(dir,'js/11m-music.js'),'utf8');for(const m of src.matchAll(/n:'([a-z]+)'/g))if(!MZ.SONG[m[1]]){say('NG','曲がない',m[1]);bad++}
// 試聴のページの「前の版」（pages/songs-prev.js）が組み立てられ、pv のある曲にはどれも前の版があること（T342）
{const pv=path.join(dir,'pages/songs-prev.js');if(fs.existsSync(pv)){vm.runInContext(fs.readFileSync(pv,'utf8'),ctx,{filename:'pages/songs-prev.js'});
 const snd=fs.readFileSync(path.join(dir,'pages/sound.js'),'utf8');for(const m of snd.matchAll(/\{n:'([a-z]+)'[^\n]*?,pv:'/g)){const n=m[1];if(!MZ.SONG['前:'+n]){say('NG','試聴ページに前の版がない',n);bad++;continue}
  for(const [k,o] of LIST.filter(x=>x[0]===n))try{MZ.renderSong('前:'+n,o,1)}catch(e){say('NG','前の版が組み立てられない',n,e.message);bad++}}
 for(const k of Object.keys(MZ.SONG))if(k.startsWith('前:')&&!new RegExp("\\{n:'"+k.slice(2)+"'[^\\n]*?,pv:'").test(snd)){say('NG','前の版はあるのに、試聴ページで聞けない',k);bad++}}}
say(bad?'NG '+bad:'曲 OK '+LIST.length);process.exit(bad?1:0);
