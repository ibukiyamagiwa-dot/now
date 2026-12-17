/* ===== 演出の部品 ===== */
function shake(a){G.shk=Math.max(G.shk,a*(RM?.3:1)*CFG.shake/100)}
function flash(cols){G.fl=cols.slice()}
/* T347 画面の点滅は、明るいコマが【画面の点滅を数える長さ】のうちに【画面の点滅の上限】を超えないようにする（パリィが続くと1秒に6回以上光っていた）。
   上限を超えたコマは描かない。暗いコマ（明暗の差をつける黒など）はそのまま。桜井 2024-06-07「フラッシング」（大きな面積のビカビカは良くない） */
const flLum=h=>{const m=/^#([0-9a-f]{6})$/i.exec(h||'');if(!m)return 0;const n=parseInt(m[1],16);return(.2126*(n>>16)+.7152*(n>>8&255)+.0722*(n&255))/255};
function flNow(){if(!G.fl.length)return null;if(G.flA!==G.anim){G.flA=G.anim;const c=G.fl[0];if(c&&flLum(c)>P.flashLum){const H=G.flH||(G.flH=[]);while(H.length&&G.anim-H[0]>=P.flashWinF)H.shift();if(H.length>=P.flashCap)G.fl[0]=null;else H.push(G.anim)}}return G.fl[0]}
function text(x,y,s,col,big,life){G.txt.push({x,y,s,col,t:0,big:!!big,l:life})}
/* 勝ちの字（T343）：ランク・ほめ言葉・ごほうびを、まん中の1列に大事な順に上から並べる。行は drawTexts が積む。d は出るまでの間、l は勝ちの画面のあいだ残す長さ */
function winRow(s,col,big,k){const i=G.txt.filter(t=>t.row).length,d=i*P.winTxtStepF;G.txt.push({x:LW/2,y:0,s,col,t:0,big:!!big,l:d+Math.max(P.autoNextF,P.clearPageF),row:1,d,k:k||1})}
function burst(x,y,col,n,sp,sz){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=sp*(.4+Math.random());G.pts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.3,t:0,life:16+Math.random()*14,col,sz:Math.max(1,Math.round(sz*(.6+Math.random()*.8)))})}}
function pose(k,t){G.hpose={k,t,at:G.anim}}/* at：始めた時刻（?new の主人公が資料集の動きを時刻で合わせる。js/24h-hero.js） */

