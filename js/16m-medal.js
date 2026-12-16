/* ===== クリアチェッカー（勲章）の盤（T264） =====
   マスの中身と並びは design/FINISH.md の「クリアチェッカー」が正本。ここはそれを写しただけ。
   取ったかどうかは、いまの記録 REC から毎回読む（新しいセーブのキーは作らない）。
   始めに見えるのはまん中の段（4段目）の7マスだけで、マスをうめると上下左右のとなりが見える（2023-01-09「カービィのエアライド」）。
   記録がまだ無いマス（MDL の3つ目が null）は、条件は見えるが、まだ取れない。記録のチケットは盤のあとで切る。
   かなづち（ランクSで1本、1マスを割る）と、ごほうびの盾の差分は、盤のあと。 */
const MDL_GRID=['B6 B7 K9 K10 K12 B8 B9','B5 K5 W2 W10 W9 M6 M7','B4 B3 K4 W6 K8 N7 N8','K1 M1 N5 K2 N2 W1 K6','N1 B1 M2 M3 N3 N4 W3','K7 B2 K3 W4 W5 N9 O1','W7 M4 M5 N6 W8 K11 O2'].join(' ').split(' ');
const MDL_REW={W3:'傷だらけの盾',K5:'開いた門',B8:'白い大羽根',B9:'くらやみのマント',K10:'金の縁どり'};
const mdK=(k,rs)=>{const r=(REC.k||{})[k];return!!r&&(!rs||rs.includes(r.rank))};
const mdN=k=>(REC.cnt||{})[k]||0;
/* 覚悟4の名は、選べるようになるまで伏せる（覚悟をえらぶ画面と同じ） */
const mdKn=k=>kOpen(k)?KAKU[k].n:'？？？';
const mdRed=()=>isSeen('red'),mdFal=()=>isSeen('fallen');
const mdAll=()=>Object.keys(EN).filter(k=>!isSeen(k));
/* 印：[マスの短い名, 条件の文, 取ったか（記録がまだ無いマスは null）, 進み（数えるマスだけ）] */
const MDL={
 K1:['みならい',()=>`覚悟0「${KAKU[0].n}」でクリア`,()=>mdK(0)],
 K2:['ふつう',()=>`覚悟1「${KAKU[1].n}」でクリア`,()=>mdK(1)],
 K3:['つよき',()=>`覚悟2「${KAKU[2].n}」でクリア`,()=>mdK(2)],
 K4:['しにもの',()=>`覚悟3「${KAKU[3].n}」でクリア`,()=>mdK(3)],
 K5:[()=>kOpen(4)?KAKU[4].n:'覚悟4',()=>`覚悟4「${mdKn(4)}」でクリア`+(kOpen(4)?'（門のぬしを倒す）':''),()=>mdK(4)],
 K6:['みならいA',()=>`${KAKU[0].n}でランクA`,()=>mdK(0,'SA')],
 K7:['ふつうS',()=>`${KAKU[1].n}でランクS`,()=>mdK(1,'S')],
 K8:['つよきS',()=>`${KAKU[2].n}でランクS`,()=>mdK(2,'S')],
 K9:['しにものS',()=>`${KAKU[3].n}でランクS`,()=>mdK(3,'S')],
 K10:[()=>(kOpen(4)?KAKU[4].n:'覚悟4')+'S',()=>`覚悟4「${mdKn(4)}」でランクS`,()=>mdK(4,'S')],
 K11:['やり直しなし',()=>`${KAKU[2].n}を、その場のやり直しなしでクリア`,null],
 K12:['薬なし',()=>`${KAKU[3].n}を、薬を使わずにクリア`,null],
 B1:['門番の二連',()=>'門番の二連撃を、二撃ともジャスト回避でよける',null],
 B2:['赤い炎',()=>'くらやみの竜の赤い炎を弾いて、大きく反撃する',null],
 B3:['三つ首',()=>'三つ首の竜を倒す',()=>!!REC.hydra],
 B4:['怒る前',()=>'三つ首の竜を、怒らせる前に倒す（首を生え直させない）',null],
 B5:['くらやみのまほう',()=>'門のぬしの「くらやみのまほう」を弾く',null],
 /* 赤い騎士の名は、会うまでは「？？？」（FINISH の B6。B7・B8・B9 も同じく伏せる） */
 B6:[()=>mdRed()?'赤い騎士':'？？？',()=>(mdRed()?'赤い騎士':'？？？')+'に会う',()=>mdRed()],
 B7:['打ち合い',()=>(mdRed()?'赤い騎士':'？？？')+'の打ち合いに、一度も当たらずに勝つ',null],
 B8:[()=>mdRed()?'赤い騎士':'？？？',()=>(mdRed()?'赤い騎士':'？？？')+'を倒す',()=>mdFal()],
 B9:['第二形態',()=>(mdFal()?'赤い門のぬし':'？？？')+'（第二形態）を倒す',()=>!!REC.beatFallen],
 M1:['溜め突進',()=>'暴れ大イノシシの溜め突進を弾いて、壁に激突させる',null],
 M2:['フェイント',()=>'うそつきの影を、フェイント（紫の輪）に一度も押さずに倒す',null],
 M3:['居合返し',()=>'居合のおかしらの返し斬りを弾いて、居合返しを決める',null],
 M4:['赤い大岩',()=>'小鬼のおかしらの、赤く光る大きな岩を弾く',null],
 M5:['ゼンマイ',()=>'大からくり人形をブレイクして、ゼンマイをほどく',null],
 M6:['踏みこみ',()=>'鉄ぐつの大ゆうれいの重い踏みこみ（光らない）を弾く',null],
 M7:['黒い門番',()=>'黒い門番を、れんしゅうで倒す',null],
 N1:['盾くずし',()=>'鉄の守り手の盾を、パリィで崩す',null],
 N2:['金スライム',()=>'金色のスライムを、逃がさずに倒す',()=>!!(REC.noFlee||{}).gslime],
 N3:['群れ',()=>'スライムの群れを、まほう一度でまとめて倒す',null],
 N4:['コウモリ',()=>'夜のコウモリに、ひかりでとどめを刺す',null],
 N5:['毒なし',()=>'毒キノコを、一度も毒を受けずに倒す',null],
 N6:['投げ返し',()=>'石なげ小鬼に、弾いて投げ返した岩でとどめを刺す',null],
 N7:['盗まれず',()=>'牙の盗賊を、見切りを一度も盗まれずに倒す',null],
 N8:['巨人の拳',()=>'岩の巨人の拳を、ジャスト回避でよける',null],
 N9:['不発',()=>'ばくだん岩を、爆発させずに倒す（かみなりの誘爆も爆発に数える）',null],
 W1:[()=>'連続'+P.mdlChain1,()=>`連続パリィ ${P.mdlChain1}`,()=>REC.bestChain>=P.mdlChain1,()=>`いちばん長い連続 ${REC.bestChain||0}`],
 W2:[()=>'連続'+P.mdlChain2,()=>`連続パリィ ${P.mdlChain2}`,()=>REC.bestChain>=P.mdlChain2,()=>`いちばん長い連続 ${REC.bestChain||0}`],
 W3:[()=>'パリィ'+P.mdlParry,()=>`パリィを合わせて${P.mdlParry}回`,()=>mdN('parry')>=P.mdlParry,()=>`いま ${mdN('parry')}回`],
 W4:[()=>'ジャスト'+P.mdlJust,()=>`ジャスト回避を合わせて${P.mdlJust}回`,()=>mdN('just')>=P.mdlJust,()=>`いま ${mdN('just')}回`],
 W5:[()=>'追撃'+P.mdlChase,()=>`追撃を合わせて${P.mdlChase}回`,()=>mdN('chase')>=P.mdlChase,()=>`いま ${mdN('chase')}回`],
 W6:[()=>'重い一撃'+P.mdlHeavy,()=>`1戦で重い一撃を${P.mdlHeavy}回`,()=>(REC.heavy1||0)>=P.mdlHeavy,()=>`いちばん多い戦い ${REC.heavy1||0}回`],
 W7:['ブレイク',()=>'ブレイクを合わせて20回',null],
 W8:['かみなり',()=>'かみなりでとどめを刺す',null],
 W9:['ほのお',()=>'ほのおでとどめを刺す',null],
 W10:['ガードなし',()=>`${KAKU[1].n}以上を、一度もガードせずにクリア`,()=>Object.keys(REC.noGuard||{}).some(k=>+k>=1)],
 O1:[()=>'クリア'+P.mdlClears,()=>`クリア ${P.mdlClears}回`,()=>(REC.clears||0)>=P.mdlClears,()=>`いま ${REC.clears||0}回`],
 O2:['みんなに会う',()=>'すべての敵に会う',()=>!mdAll().length,()=>`あと ${mdAll().length}体`]};
const mdV=v=>typeof v==='function'?v():v;
const mdGot=c=>!!(MDL[c][2]&&MDL[c][2]());
function mdOpen(i){if(mdGot(MDL_GRID[i])||(i/7|0)===3)return true;const r=i/7|0,q=i%7;return[[r-1,q],[r+1,q],[r,q-1],[r,q+1]].some(([a,b])=>a>=0&&a<7&&b>=0&&b<7&&mdGot(MDL_GRID[a*7+b]))}
const mdCount=()=>MDL_GRID.filter(mdGot).length;
function mdHint(i){const c=MDL_GRID[i],m=MDL[c],rw=MDL_REW[c];if(!mdOpen(i))return'まだ見えない　となりのマスをうめると、条件が見える';
 if(mdGot(c))return'取った！　'+m[1]()+(rw?`　★ごほうび：${rw}（盾の絵はこれから）`:'');
 return m[1]()+(m[3]?`（${m[3]()}）`:'')+(rw?`　★ごほうび：${rw}`:'')+(m[2]?'':'　※このマスは、まだ数えていない（次の版から）')}
function medalItems(){return[...MDL_GRID.map((c,i)=>({sq:c,i,h:mdHint(i),a:()=>tone(mdGot(c)?1400:mdOpen(i)?1000:300,.04,'square',.04)})),{l:'もどる',h:'ひとつ前の画面へ',a:()=>menuBack()}]}
/* 盤の中の動き：←→で1マス（段の中で回る）、↑↓で1段。いちばん上の上・いちばん下の下は「もどる」 */
function medalMove(d){const s=MENU.sel;let n;if(s>=49)n=d===7?3:45;else if(Math.abs(d)===1)n=(s/7|0)*7+((s%7)+d+7)%7;else{n=s+d;if(n<0||n>=49)n=49}MENU.sel=n;tone(1200,.03,'square',.04)}
/* 取ったマスの絵：組ごとの小さな紋（8×8）。覚悟＝盾、ボス＝冠、中ボス＝角、モブ＝スライム、技＝剣、そのほか＝星 */
const MD_ICON={K:['.######.','#......#','#..##..#','#.####.#','#..##..#','.#....#.','..#..#..','...##...','#e8c040'],
 B:['........','#..##..#','#..##..#','##.##.##','########','########','.######.','........','#ff8a6a'],
 M:['#......#','##....##','.######.','.#.##.#.','.######.','..####..','..#..#..','........','#c89aff'],
 N:['........','...##...','..####..','.##..##.','.######.','########','########','........','#8fe07a'],
 W:['.......#','......#.','.....#..','....#...','#..#....','.##.....','.##.....','#..#....','#9fe8ff'],
 O:['...##...','...##...','########','.######.','..####..','..#..#..','.#....#.','........','#fff3b0']};
const MD_URL={};
function mdIcon(c){const g=c[0];if(MD_URL[g])return MD_URL[g];const b=MD_ICON[g],cv2=document.createElement('canvas');cv2.width=cv2.height=10;const x=cv2.getContext('2d');
 for(let y=0;y<8;y++)for(let q=0;q<8;q++)if(b[y][q]==='#'){x.fillStyle='#1a0e12';x.fillRect(q+2,y+2,1,1)}
 for(let y=0;y<8;y++)for(let q=0;q<8;q++)if(b[y][q]==='#'){x.fillStyle=b[8];x.fillRect(q+1,y+1,1,1)}
 return MD_URL[g]=cv2.toDataURL()}
function medalGrid(items,sel){return'<div class="mgrid">'+items.slice(0,49).map((it,i)=>{const c=it.sq,got=mdGot(c),op=mdOpen(i),on=i===sel?' on':'';
 return`<button class="mc${got?' got':op?' open':' hid'}${MDL_REW[c]?' rw':''}${on}" data-i="${i}" aria-label="${esc(op?MDL[c][1]():'まだ見えないマス')}">${got?`<img src="${mdIcon(c)}" alt="">`:op?esc(mdV(MDL[c][0])):'？'}</button>`}).join('')+'</div>'}
