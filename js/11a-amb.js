/* ===== 環境音（T311） =====
   手を止めても無音にならないよう、場所ごとの空気をいちばん小さく鳴らす（2024-04-02「環境音のバランス」：
   環境音は優先度がいちばん低いが、まったく聞こえないのも困る。2022-11-02：とどめ＞手応え＞技＞……＞環境音）。
   床（のびる音）：風・地鳴り・門のうなり。粒（ときどきの音）：たいまつのはぜ・しずく・遠い鐘・ささやき。
   予兆の直後（DUCK）は下げる。音量は効果音の大きさ（CFG.vol）に従い、【環境音の大きさ】で全体を決める */
const AMB={key:'',force:null,bed:null,nx:0};
/* 場所ごとの中身：wind 風の強さ・wf 風の高さ・rum 地鳴り・hum 門のうなり（高さ）・粒の種類と間（秒） */
const AMB_SET={
 k0:{wind:.5,wf:700,ev:[['torch',2.2]]},                       /* 上の階：たいまつと、かすかな風 */
 k1:{wind:.7,wf:520,ev:[['drip',3.2],['torch',6]]},              /* 迷宮の階：しずくと風 */
 k2:{wind:.5,wf:460,rum:.5,ev:[['torch',1.4]]},                  /* 赤い階：はぜる火が多い・低い地鳴り */
 k3:{wind:.9,wf:340,ev:[['drip',5.5]]},                          /* 黒い階：深い風と、まばらなしずく */
 k4:{wind:.6,wf:420,hum:73,ev:[['whis',7],['drip',6]]},          /* 紫の階：門のうなりと、ささやき */
 gate:{wind:.6,wf:480,hum:73,ev:[['torch',2.6]]},                /* 門の前：たいまつと門のうなり */
 dragon:{wind:.5,wf:300,rum:1,ev:[['drip',4.5]]},                /* 竜の巣：地鳴り */
 lord:{wind:.4,wf:380,hum:73,ev:[['bell',9],['whis',8]]},        /* 門のぬし：門のうなりと遠い鐘 */
 red:{wind:.9,wf:900,ev:[['bell',11]]},                          /* 誓いの間：高い天窓の風と、遠い鐘 */
 fallen:{wind:.4,wf:300,hum:69,ev:[['drip',2.6],['whis',6]]},    /* 穴の底：水面のしずくと、ささやき */
 hole:{wind:.3,wf:300,ev:[['drip',2.2],['whis',5]]}};
function ambWant(){if(typeof window!=='undefined'&&window.PAGE==='sound')return AMB.force;
 if(typeof G!=='object'||!G||G.mode==='title'||!G.en)return null;const s=G.state;if(s==='clear'||s==='lose'||s==='result')return null;if(s==='hole')return'hole';
 const k=G.en.key;if(k==='gateK')return'gate';if(k==='red')return'red';if(k==='fallen')return'fallen';if(k==='lord')return'lord';if(k==='dragon'||k==='hydra')return'dragon';if(G.en.boss)return'gate';
 return'k'+(typeof STAGE==='object'&&STAGE.nowK?STAGE.nowK():1)}
function ambNoise(sec){const a=AC,n=a.sampleRate*sec|0,b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);let y=0;for(let i=0;i<n;i++){y=y*.97+(Math.random()*2-1)*.03;c[i]=y*6}
 /* つなぎ目をなめらかに（頭と尻を重ねる） */const f=a.sampleRate*.2|0;for(let i=0;i<f;i++){const w=i/f;c[n-f+i]=c[n-f+i]*(1-w)+c[i]*w}return b}
function ambBed(S){const a=AC,t=a.currentTime,out=a.createGain();out.gain.value=0;out.connect(master());const B={out,nodes:[]};
 if(S.wind){const s=a.createBufferSource();s.buffer=AMB.buf||(AMB.buf=ambNoise(4));s.loop=true;const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=S.wf;f.Q.value=.8;
  const g=a.createGain();g.gain.value=.05*S.wind;const l=a.createOscillator(),lg=a.createGain();l.frequency.value=.07+Math.random()*.05;lg.gain.value=S.wf*.35;l.connect(lg).connect(f.frequency);
  const l2=a.createOscillator(),l2g=a.createGain();l2.frequency.value=.11;l2g.gain.value=.02*S.wind;l2.connect(l2g).connect(g.gain);s.connect(f).connect(g).connect(out);s.start(t,Math.random()*3);l.start(t);l2.start(t);B.nodes.push(s,l,l2)}
 if(S.rum){const s=a.createBufferSource();s.buffer=AMB.buf||(AMB.buf=ambNoise(4));s.loop=true;const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=110;const g=a.createGain();g.gain.value=.09*S.rum;
  /* スマホでも分かるよう、低い揺れの上に少し高い成分（2023-12-28 の聞き比べ） */const f2=a.createBiquadFilter();f2.type='bandpass';f2.frequency.value=240;f2.Q.value=1.2;const g2=a.createGain();g2.gain.value=.025*S.rum;
  s.connect(f).connect(g).connect(out);s.connect(f2).connect(g2).connect(out);s.start(t,Math.random()*3);B.nodes.push(s)}
 if(S.hum){const o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain(),f=a.createBiquadFilter();o.type='sawtooth';o.frequency.value=S.hum;o2.type='sawtooth';o2.frequency.value=S.hum*1.5+.4;f.type='lowpass';f.frequency.value=420;
  g.gain.value=.012;o.connect(f);o2.connect(f);f.connect(g).connect(out);o.start(t);o2.start(t);B.nodes.push(o,o2)}
 out.gain.setTargetAtTime(1,t,.8);return B}
function ambKill(B){if(!B)return;const t=AC.currentTime;B.out.gain.setTargetAtTime(0,t,.4);for(const n of B.nodes)try{n.stop(t+2)}catch(_){}setTimeout(()=>{try{B.out.disconnect()}catch(_){}},2600)}
/* 粒：どれも小さく、アタックを立てて尾を短く（2023-11-24） */
const AMB_EV={
 torch(v){const n=1+(Math.random()*3|0);for(let i=0;i<n;i++)setTimeout(()=>noise(.02+Math.random()*.03,.05*v,2200+Math.random()*2500,'bandpass'),i*(40+Math.random()*70))},
 drip(v){const f=1400+Math.random()*900;tone(f,.09,'sine',.035*v,f*.55);setTimeout(()=>tone(f*.8,.12,'sine',.012*v,f*.5),170)},
 bell(v){tone(196,2.2,'triangle',.02*v,194);tone(392*1.41,1.4,'sine',.008*v)},
 whis(v){noise(.6,.035*v,3600,'highpass');tone(240+Math.random()*80,.5,'sine',.008*v,200)}};
function ambTick(){const a=AC;if(!a||a.state!=='running')return;const k=ambWant()||'',S=AMB_SET[k];
 if(k!==AMB.key){AMB.key=k;ambKill(AMB.bed);AMB.bed=S?ambBed(S):null;AMB.nx=a.currentTime+1}
 if(!AMB.bed||!S)return;const now=a.currentTime,lv=(typeof P==='object'&&P.ambVol!=null?P.ambVol:1)*(now<DUCK?.35:1);
 AMB.bed.out.gain.setTargetAtTime(lv,now,.15);
 if(now>=AMB.nx){const ev=S.ev[Math.random()*S.ev.length|0];AMB.nx=now+ev[1]*(.5+Math.random());if(lv>.5&&!ambQuiet())AMB_EV[ev[0]](lv)}}
/* 打ち合いの間は、ときどきの音（はぜ・しずく・鐘・ささやき）を鳴らさない。しずくは合図の音と同じ高さで、打ち合いの拍とまぎれる。床の風だけを残す（2026-12-17 Ibuki「打ち合い」） */
function ambQuiet(){if(typeof window!=='undefined'&&window.PAGE==='sound')return !!(typeof MUS==='object'&&MUS.sim&&MUS.sim.ral);return !!(typeof G==='object'&&G&&G.rally&&G.rally.on)}
