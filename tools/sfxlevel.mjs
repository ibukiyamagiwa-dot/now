// 効果音の大きさを数える（T313）。js/02-sfx.js の tone・noise・sweep を node の中で書き出し、
// 50ms ごとの大きさの最大（全体）と、スマホのスピーカーで出る帯域（400Hz より上）の最大を dB で出す。
// 使い方: node tools/sfxlevel.mjs [.]   （耳で聞く代わりではなく、重要度の順からはずれたものを見つける物差し）
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';
const dir=process.argv[2]||'.';const SR=24000;let BUF=new Float32Array(SR*3),OFF=0;
function biq(type,f,q){const w=2*Math.PI*Math.min(f,SR*.45)/SR,a=Math.sin(w)/(2*(q||1)),c=Math.cos(w);let b0,b1,b2,a0=1+a,a1=-2*c,a2=1-a;
 if(type==='lowpass'){b0=(1-c)/2;b1=1-c;b2=b0}else if(type==='highpass'){b0=(1+c)/2;b1=-(1+c);b2=b0}else{b0=a;b1=0;b2=-a}
 let x1=0,x2=0,y1=0,y2=0;return x=>{const y=(b0*x+b1*x1+b2*x2-a1*y1-a2*y2)/a0;x2=x1;x1=x;y2=y1;y1=y;return y}}
const add=(i,v)=>{const k=OFF+i;if(k>=0&&k<BUF.length)BUF[k]+=v};
const osc=(type,ph)=>type==='square'?(ph%1<.5?1:-1):type==='sawtooth'?2*(ph%1)-1:type==='triangle'?1-4*Math.abs((ph%1)-.5):Math.sin(2*Math.PI*ph);
function tone(f,d,type,v,f2){const n=d*SR|0;let ph=0;v=v||.1;for(let i=0;i<n;i++){const u=i/n,fr=f2?f*Math.pow(f2/f,u):f;ph+=fr/SR;add(i,osc(type||'square',ph)*v*Math.pow(.001/v,u))}}
function noise(d,v,fq,type){const n=Math.max(1,SR*d|0),F=biq(type||'bandpass',fq||2000,1);for(let i=0;i<n;i++)add(i,F((Math.random()*2-1)*(1-i/n)**2)*(v||.2))}
function sweep(d,v,f0,f1,q){const n=Math.max(1,SR*d|0);let F=null;for(let i=0;i<n;i++){if(i%64===0)F=((f)=>{const g=biq('bandpass',f,q||1);return g})(f0*Math.pow(f1/f0,i/n));add(i,F((Math.random()*2-1)*(1-i/n)**1.5)*v)}}
const P={};for(const m of fs.readFileSync(path.join(dir,'js/01-params.js'),'utf8').matchAll(/\{k:'(\w+)',n:'[^']*',v:(-?[\d.]+)/g))P[m[1]]=+m[2];/* 台帳の初期値（パリィが続く音の上がり幅など。T349） */
const ctx={tone,noise,sweep,Math,console,P,AC:{currentTime:0},window:{},document:{},CFG:{vol:10},setTimeout:(fn,ms)=>{const o=OFF;OFF=o+Math.round(ms/1000*SR);fn();OFF=o}};
vm.createContext(ctx);let src=fs.readFileSync(path.join(dir,'js/02-sfx.js'),'utf8').replace(/^function (tone|noise|sweep)\b.*$/mg,'').replace(/^const SFX=/m,'var SFX=').replace(/^let DUCK=/m,'var DUCK=');
vm.runInContext(src,ctx);vm.runInContext('function dk(){return 1}',ctx);const SFX=ctx.SFX;
function meas(fn){BUF.fill(0);OFF=0;fn();const W=SR*.05|0;let mx=0,mp=0;const H=biq('highpass',400,.7),H2=biq('highpass',400,.7);const hp=new Float32Array(BUF.length);for(let i=0;i<BUF.length;i++)hp[i]=H2(H(BUF[i]));
 for(let s=0;s+W<=BUF.length;s+=W/2){let a=0,b=0;for(let i=s;i<s+W;i++){a+=BUF[i]*BUF[i];b+=hp[i]*hp[i]}mx=Math.max(mx,a/W);mp=Math.max(mp,b/W)}
 return[10*Math.log10(mx+1e-12),10*Math.log10(mp+1e-12)]}
// 重要度（2022-11-02）：1 とどめ　2 手応え（当てた・当たった・パリィ・ジャスト）　3 技　4 ガード・回避　5 空振り　6 小さな動き（予兆は別：大きさを変えない）
export const RANK={ko:1,shatter:1,kengeki:1,
 parry:2,just:2,hit:2,slash:2,crit:2,brk:2,chase:2,
 magic:3,fire:3,light:3,thunder:3,blaze:3,holy:3,roar:3,rage:3,stab:3,iai:3,whoosh:3,slice:3,boom:3,charge:3,breath:3,maw:3,wet:3,grind:3,crack:3,thud:3,gong:3,toss:3,fall:3,rock:3,goo:3,poison:3,
 guard:4,block:4,clang:4,
 miss:5,early:5,
 step:6,paw:6,snort:6,gallop:6,iron:6,creak:6,kotsu:6,rattle:6,tick:6,holdTick:6,ping:6,eye:6,whistle:6,gigi:6,metal:6,kiri:6,whisper:6,glint:6,dmSuck:6,dmCrack:6,dmOpen:6,dmPillar:6,dmKin:6,dmBack:6,gateHum:6,heart:6,dokun:6,gyu:6,chiri:6,pyoko:6,gsDrop:6,gsGet:6};
const rows=[];for(const [k,r] of Object.entries(RANK)){const f=SFX[k];if(!f){rows.push([k,r,'なし']);continue}const m=meas(()=>f.call(SFX,1,4));rows.push([k,r,m[0].toFixed(1),m[1].toFixed(1)])}
rows.sort((a,b)=>a[1]-b[1]||b[3]-a[3]);console.log('名前\t重要度\t全体dB\tスマホ帯dB');for(const r of rows)console.log(r.join('\t'));
