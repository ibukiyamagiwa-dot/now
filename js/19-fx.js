/* ===== 演出の部品 ===== */
function shake(a){G.shk=Math.max(G.shk,a*(RM?.3:1)*CFG.shake/100)}
function flash(cols){G.fl=cols.slice()}
function text(x,y,s,col,big,life){G.txt.push({x,y,s,col,t:0,big:!!big,l:life})}
/* 勝ちの字（T343）：ランク・ほめ言葉・ごほうびを、まん中の1列に大事な順に上から並べる。行は drawTexts が積む。d は出るまでの間、l は勝ちの画面のあいだ残す長さ */
function winRow(s,col,big,k){const i=G.txt.filter(t=>t.row).length,d=i*P.winTxtStepF;G.txt.push({x:LW/2,y:0,s,col,t:0,big:!!big,l:d+Math.max(P.autoNextF,P.clearPageF),row:1,d,k:k||1})}
function burst(x,y,col,n,sp,sz){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=sp*(.4+Math.random());G.pts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.3,t:0,life:16+Math.random()*14,col,sz:Math.max(1,Math.round(sz*(.6+Math.random()*.8)))})}}
function pose(k,t){G.hpose={k,t,at:G.anim}}/* at：始めた時刻（?new の主人公が資料集の動きを時刻で合わせる。js/24h-hero.js） */

