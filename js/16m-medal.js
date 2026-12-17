/* ===== クリアチェッカー（勲章）の盤（T264） =====
   マスの中身と並びは design/FINISH.md の「クリアチェッカー」が正本。ここはそれを写しただけ。
   取ったかどうかは、いまの記録 REC から毎回読む（新しいセーブのキーは作らない）。
   始めに見えるのはまん中の段（4段目）の7マスだけで、マスをうめると上下左右のとなりが見える（2023-01-09「カービィのエアライド」）。
   残りの25マスは T277 で数え始めた（REC.md・REC.brkN）。
   かなづち（ランクSで1本、1マスを割る）は T278、ごほうびの差分は T279（js/24h-hero.js）。 */
/* 2枚目「けいこ」の並び（T374。design/FINISH.md「2枚目「けいこ」の49マス」と「2枚目の並び」）：
   上からボス（赤い騎士・赤い門のぬし・道場）、ボス、まん中にれんしゅう・ちょうせんのマス、中ボス、モブ（その中ボスの真下）、モブと数のマス */
const MDL_GRID2=['2B8 2B9 2B10 2D5 2B11 2B12 2D6','2D1 2D2 2B5 2B6 2K4 2D3 2D4','2B1 2B2 2B3 2B4 2B7 2M7 2W4','2W1 2K2 2K6 2K1 2K5 2K3 2W6','2M1 2M2 2M3 2M4 2M5 2M6 2W5','2N1 2N2 2N3 2N11 2N5 2N4 2N9','2N7 2N8 2N6 2N12 2N10 2W3 2W2'].join(' ').split(' ');
const MDL_GRID=['B6 B7 K9 K10 K12 B8 B9','B5 K5 W2 W10 W9 M6 M7','B4 B3 K4 W6 K8 N7 N8','K1 M1 N5 K2 N2 W1 K6','N1 B1 M2 M3 N3 N4 W3','K7 B2 K3 W4 W5 N9 O1','W7 M4 M5 N6 W8 K11 O2'].join(' ').split(' ');
/* 3枚目「いっぽん」の並び（T378。design/FINISH.md「3枚目の並び」）：上の2段はボス、3段めは一本の起こり方、まん中の段は覚悟いっぽんのクリアのマス（始めに手がかりの見えるのは 3K2・3K1・3K3）、
   下の3段は中ボスとモブ（モブはその中ボスの真下）と数のマス。隠しマスは 3K8（右上）・3W6（3段めの左）・3W7（まん中の段の右） */
const MDL_GRID3=['3B6 3B7 3W3 3B8 3B9 3W13 3K8','3B1 3B2 3B3 3B4 3B5 3W1 3K7','3W6 3W8 3W4 3W5 3W12 3W2 3W9','3K4 3K5 3K2 3K1 3K3 3K6 3W7','3M1 3M2 3M3 3M4 3M5 3M6 3W10','3N9 3N10 3N11 3N5 3N13 3N12 3W11','3N1 3N2 3N3 3N4 3N6 3N7 3N8'].join(' ').split(' ');
/* ごほうびの差分の名と、すがたの画面で使う鍵（T281） */
const MDL_LOOK=[['W3','scar'],['K5','gate'],['B8','plume'],['B9','ink'],['K10','gold']];
const MDL_REW={W3:'傷だらけの盾',K5:'開いた門',B8:'白い大羽根',B9:'くらやみのマント',K10:'金の縁どり'};
const mdK=(k,rs)=>{const r=(REC.k||{})[k];return!!r&&(!rs||rs.includes(r.rank))};
const mdN=k=>(REC.cnt||{})[k]||0;
/* T277 で数え始めたマス（REC.md） */
const mdM=c=>!!(REC.md||{})[c];
/* 覚悟4の名は、選べるようになるまで伏せる（覚悟をえらぶ画面と同じ） */
const mdKn=k=>kOpen(k)?KAKU[k].n:'？？？';
const mdRed=()=>isSeen('red'),mdFal=()=>isSeen('fallen');
const mdAll=()=>Object.keys(EN).filter(k=>!isSeen(k));
/* 2枚目の数（T374）：れんしゅうで倒した強さ（REC.pv2 は敵ごとのいちばん上の強さ 0〜3）、ちょうせんで取ったマス（REC.chW）、一度も当たらずに倒した敵（REC.nh2） */
const mdPv=v=>Object.values(REC.pv2||{}).filter(x=>x>=v).length;
const md2Ch=()=>Object.keys(REC.chW||{}).length;
const md2Left=()=>PRAC.filter(k=>isSeen(k)&&!((REC.pv2||{})[k]>=0));
const md2Nh=k=>!!(REC.nh2||{})[k];
const MDL_MID2=['boarM','shadeM','samuraiM','impM','dollM','ghostM','gateK'];
const md2NhM=()=>MDL_MID2.filter(k=>!md2Nh(k));
const mdFN=()=>mdFal()?'赤い門のぬし':'？？？';
/* 3枚目の数（T378）：一本の合わせた数 REC.ip3 = {n, h 重い一撃で, c 追撃で} */
const md3N=k=>(REC.ip3||{})[k]||0;
/* 3枚目の中ボスとモブ（一本で倒す）：印と敵。おはなしの並び（OHANASHI.md）と同じ */
const MDL3_MN=[['3M1','boarM'],['3M2','shadeM'],['3M3','samuraiM'],['3M4','impM'],['3M5','dollM'],['3M6','ghostM'],['3N1','armor'],['3N2','slime'],['3N3','bat'],['3N4','shroom'],['3N5','imp'],['3N6','beast'],['3N7','golem'],['3N8','bomb'],['3N9','boar'],['3N10','shade'],['3N11','samurai'],['3N12','ghost'],['3N13','doll']];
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
 K11:['やり直しなし',()=>`${KAKU[2].n}を、その場のやり直しなしでクリア`,()=>mdM('K11')],
 K12:['薬なし',()=>`${KAKU[3].n}を、薬を使わずにクリア`,()=>mdM('K12')],
 B1:['門番の二連',()=>'門番の二連撃を、二撃ともジャスト回避でよける',()=>mdM('B1')],
 B2:['赤い炎',()=>'くらやみの竜の赤い炎を弾いて、大きく反撃する',()=>mdM('B2')],
 B3:['三つ首',()=>'三つ首の竜を倒す',()=>!!REC.hydra],
 B4:['怒る前',()=>'三つ首の竜を、怒らせる前に倒す（首を生え直させない）',()=>mdM('B4')],
 B5:['くらやみのまほう',()=>'門のぬしの「くらやみのまほう」を弾く',()=>mdM('B5')],
 /* 赤い騎士の名は、会うまでは「？？？」（FINISH の B6。B7・B8・B9 も同じく伏せる） */
 B6:[()=>mdRed()?'赤い騎士':'？？？',()=>(mdRed()?'赤い騎士':'？？？')+'に会う',()=>mdRed()],
 B7:['打ち合い',()=>(mdRed()?'赤い騎士':'？？？')+'の打ち合いに、一度も当たらずに勝つ',()=>mdM('B7')],
 B8:[()=>mdRed()?'赤い騎士':'？？？',()=>(mdRed()?'赤い騎士':'？？？')+'を倒す',()=>mdFal()],
 B9:['第二形態',()=>(mdFal()?'赤い門のぬし':'？？？')+'（第二形態）を倒す',()=>!!REC.beatFallen],
 M1:['溜め突進',()=>'暴れ大イノシシの溜め突進を弾いて、壁に激突させる',()=>mdM('M1')],
 M2:['フェイント',()=>'うそつきの影を、フェイント（紫の輪）に一度も押さずに倒す',()=>mdM('M2')],
 M3:['居合返し',()=>'居合のおかしらの返し斬りを弾いて、居合返しを決める',()=>mdM('M3')],
 M4:['赤い大岩',()=>'小鬼のおかしらの、赤く光る大きな岩を弾く',()=>mdM('M4')],
 M5:['ゼンマイ',()=>'大からくり人形をブレイクして、ゼンマイをほどく',()=>mdM('M5')],
 M6:['踏みこみ',()=>'鉄ぐつの大ゆうれいの重い踏みこみ（光らない）を弾く',()=>mdM('M6')],
 M7:['黒い門番',()=>'黒い門番を、れんしゅうかちょうせんで倒す',()=>mdM('M7')],
 N1:['盾くずし',()=>'鉄の守り手の盾を、パリィで崩す',()=>mdM('N1')],
 N2:['金スライム',()=>'金色のスライムを、逃がさずに倒す',()=>!!(REC.noFlee||{}).gslime],
 N3:['群れ',()=>'スライムの群れを、まほう一度でまとめて倒す',()=>mdM('N3')],
 N4:['コウモリ',()=>'夜のコウモリに、ひかりでとどめを刺す',()=>mdM('N4')],
 N5:['毒なし',()=>'毒キノコを、一度も毒を受けずに倒す',()=>mdM('N5')],
 N6:['投げ返し',()=>'石なげ小鬼に、弾いて投げ返した岩でとどめを刺す',()=>mdM('N6')],
 N7:['盗まれず',()=>'牙の盗賊を、見切りを一度も盗まれずに倒す',()=>mdM('N7')],
 N8:['巨人の拳',()=>'岩の巨人の拳を、ジャスト回避でよける',()=>mdM('N8')],
 N9:['不発',()=>'ばくだん岩を、爆発させずに倒す（かみなりの誘爆も爆発に数える）',()=>mdM('N9')],
 W1:[()=>'連続'+P.mdlChain1,()=>`連続パリィ ${P.mdlChain1}`,()=>REC.bestChain>=P.mdlChain1,()=>`いちばん長い連続 ${REC.bestChain||0}`],
 W2:[()=>'連続'+P.mdlChain2,()=>`連続パリィ ${P.mdlChain2}`,()=>REC.bestChain>=P.mdlChain2,()=>`いちばん長い連続 ${REC.bestChain||0}`],
 W3:[()=>'パリィ'+P.mdlParry,()=>`パリィを合わせて${P.mdlParry}回`,()=>mdN('parry')>=P.mdlParry,()=>`いま ${mdN('parry')}回`],
 W4:[()=>'ジャスト'+P.mdlJust,()=>`ジャスト回避を合わせて${P.mdlJust}回`,()=>mdN('just')>=P.mdlJust,()=>`いま ${mdN('just')}回`],
 W5:[()=>'追撃'+P.mdlChase,()=>`追撃を合わせて${P.mdlChase}回`,()=>mdN('chase')>=P.mdlChase,()=>`いま ${mdN('chase')}回`],
 W6:[()=>'重い一撃'+P.mdlHeavy,()=>`1戦で重い一撃を${P.mdlHeavy}回`,()=>(REC.heavy1||0)>=P.mdlHeavy,()=>`いちばん多い戦い ${REC.heavy1||0}回`],
 W7:[()=>'ブレイク'+P.mdlBreak,()=>`ブレイクを合わせて${P.mdlBreak}回`,()=>(REC.brkN||0)>=P.mdlBreak,()=>`いま ${REC.brkN||0}回`],
 W8:['かみなり',()=>'かみなりでとどめを刺す',()=>mdM('W8')],
 W9:['ほのお',()=>'ほのおでとどめを刺す',()=>mdM('W9')],
 W10:['ガードなし',()=>`${KAKU[1].n}以上を、一度もガードせずにクリア`,()=>Object.keys(REC.noGuard||{}).some(k=>+k>=1)],
 O1:[()=>'クリア'+P.mdlClears,()=>`クリア ${P.mdlClears}回`,()=>(REC.clears||0)>=P.mdlClears,()=>`いま ${REC.clears||0}回`],
 O2:['みんなに会う',()=>'すべての敵に会う',()=>!mdAll().length,()=>`あと ${mdAll().length}体`],
 /* ===== 2枚目「けいこ」（T374）。数えるのは たび・ちょうせん・れんしゅう（技えらびの1技は除く）・道場。しかけは js/16-tips-records.js の md2〜 ===== */
 '2K1':['赤いけいこ',()=>'れんしゅうで、強さ「赤い」以上の敵を倒す（どれでも）',()=>mdPv(1)>=1],
 '2K2':['黒いけいこ',()=>`れんしゅうで、強さ「黒い」以上の敵を${P.mdl2Black}種類倒す`,()=>mdPv(2)>=P.mdl2Black,()=>`いま ${mdPv(2)}種類`],
 '2K3':['紫のけいこ',()=>`れんしゅうで、強さ「紫の」敵を${P.mdl2Violet}種類倒す`,()=>mdPv(3)>=P.mdl2Violet,()=>`いま ${mdPv(3)}種類`],
 '2K4':['紫のぬし',()=>'れんしゅうで、強さ「紫の」門のぬしを倒す',()=>((REC.pv2||{}).lord||0)>=3],
 '2K5':[()=>'ちょうせん'+P.mdl2Chal,()=>`マスから挑んで、マスを${P.mdl2Chal}取る（どの盤でも）`,()=>md2Ch()>=P.mdl2Chal,()=>`いま ${md2Ch()}マス`],
 '2K6':['みんなとけいこ',()=>'れんしゅうで、会った敵をみんな一度ずつ倒す',()=>!md2Left().length,()=>`あと ${md2Left().length}体`],
 '2D1':['等間隔',()=>'打ち合い道場「等間隔」で、門のぬしの打ち合いを最後まで弾く',()=>mdM('2D1')],
 '2D2':['本番の門',()=>'打ち合い道場「本番どおり」で、門のぬしの打ち合いを最後まで弾く',()=>mdM('2D2')],
 '2D3':['詰め',()=>`打ち合い道場「詰め」で、${mdRN()}の打ち合いを最後まで弾く`,()=>mdM('2D3')],
 '2D4':['溜め',()=>`打ち合い道場「溜め」で、${mdRN()}の打ち合いを最後まで弾く`,()=>mdM('2D4')],
 '2D5':['本番の赤',()=>`打ち合い道場「本番どおり」で、${mdFN()}の打ち合いを最後まで弾く`,()=>mdM('2D5')],
 '2D6':[()=>'道場'+P.mdl2Dojo,()=>`打ち合い道場で、ひとつも落とさずに打ち合いを${P.mdl2Dojo}回つづける`,()=>mdM('2D6'),()=>`いちばん長い ${REC.dojoRun||0}回`],
 '2B1':['門番の拍',()=>`門番の二連撃を、${P.mdl2GateRow}番つづけて二撃とも弾く`,()=>mdM('2B1')],
 '2B2':['しずかな竜',()=>'くらやみの竜を、吠える（怒る）前に倒す',()=>mdM('2B2')],
 '2B3':['三本同時',()=>'三つ首の竜の、三本がいっしょに来る噛みつきを弾く',()=>mdM('2B3')],
 '2B4':['鳴いた数',()=>'三つ首の竜が鳴いた三本の噛みつきを、三つとも弾く',()=>mdM('2B4')],
 '2B5':['解錠',()=>'門のぬしの「解錠」の、最後の赤い一撃を弾く',()=>mdM('2B5')],
 '2B6':['打ち返す',()=>'門のぬしの打ち合いを最後まで弾いて、打ち返す',()=>mdM('2B6')],
 '2B7':['目の順',()=>'黒い門番の触手を、目が開いた順に3本とも弾く',()=>mdM('2B7')],
 '2B8':['残心',()=>`${mdRN()}の残心に手を出さず、構えを解くまで待つ`,()=>mdM('2B8')],
 '2B9':['無音の居合',()=>`${mdRN()}の、光らない居合を弾く`,()=>mdM('2B9')],
 '2B10':['二重フェイント',()=>`${mdRN()}の二重フェイントを、輪に押さずに本物だけ弾く`,()=>mdM('2B10')],
 '2B11':['水の居合',()=>`${mdFN()}の、水の中の光らない居合を弾く`,()=>mdM('2B11')],
 '2B12':['核の拍',()=>`${mdFN()}の、光らない核の拍を弾く`,()=>mdM('2B12')],
 '2M1':['三度のジャスト',()=>`暴れ大イノシシの突進を、ジャスト回避で${P.mdl2BoarJust}回つづけてよける`,()=>mdM('2M1')],
 '2M2':['本物つづき',()=>'うそつきの影の、本物が2回つづく番を、両方弾く',()=>mdM('2M2')],
 '2M3':['構えくずし',()=>'居合のおかしらの構えを、まほうで崩す',()=>mdM('2M3')],
 '2M4':['投げ返す',()=>'小鬼のおかしらに、岩を投げ返して当てる',()=>mdM('2M4')],
 '2M5':['数え直し',()=>'大からくり人形の、途中で消えたランプを数え直して弾く',()=>mdM('2M5')],
 '2M6':['当たらず',()=>'鉄ぐつの大ゆうれいを、一度も当たらずに倒す',()=>md2Nh('ghostM')],
 '2M7':['中ボス七番',()=>'中ボス7体（黒い門番も）を、どれも一度も当たらずに倒す',()=>!md2NhM().length,()=>`あと ${md2NhM().length}体`],
 '2N1':['壁へ',()=>'突進イノシシの突進を弾いて、壁に激突させる',()=>mdM('2N1')],
 '2N2':['紫を見る',()=>'影の剣士を、紫の輪に一度も押さずに倒す',()=>mdM('2N2')],
 '2N3':['構えを待つ',()=>'居合の剣士が構えても、一度も斬りかからずに倒す',()=>mdM('2N3')],
 '2N4':['足音',()=>'足音のゆうれいを、一度も当たらずに倒す',()=>md2Nh('ghost')],
 '2N5':['人形くずし',()=>'からくり人形をブレイクしてから倒す',()=>mdM('2N5')],
 '2N6':['短剣返し',()=>'牙の盗賊に、投げ返した短剣でとどめを刺す',()=>mdM('2N6')],
 '2N7':['毒けし',()=>'毒キノコの毒を、かいふくで消してから倒す',()=>mdM('2N7')],
 '2N8':['剣なし',()=>'鉄の守り手を、剣で斬らずに、まほうでとどめを刺す（パリィの反撃は数えない）',()=>mdM('2N8')],
 '2N9':['吸わせず',()=>'夜のコウモリを、一度も血を吸われずに倒す',()=>mdM('2N9')],
 '2N10':['誘爆',()=>'ばくだん岩を、かみなりで誘爆させる',()=>mdM('2N10')],
 '2N11':['岩みっつ',()=>`石なげ小鬼の岩を、1戦で${P.mdl2Rock}つつづけて弾く`,()=>mdM('2N11')],
 '2N12':['横払い',()=>'岩の巨人の横払い（腕をひねったとき）を弾く',()=>mdM('2N12')],
 '2W1':[()=>'連続'+P.mdl2Chain,()=>`連続パリィ ${P.mdl2Chain}`,()=>REC.bestChain>=P.mdl2Chain,()=>`いちばん長い連続 ${REC.bestChain||0}`],
 '2W2':[()=>'パリィ'+P.mdl2Parry,()=>`パリィを合わせて${P.mdl2Parry}回`,()=>mdN('parry')>=P.mdl2Parry,()=>`いま ${mdN('parry')}回`],
 '2W3':[()=>'ジャスト'+P.mdl2Just,()=>`ジャスト回避を合わせて${P.mdl2Just}回`,()=>mdN('just')>=P.mdl2Just,()=>`いま ${mdN('just')}回`],
 '2W4':['無傷のボス',()=>'ボスを、一度もガードせず、一度も当たらずに倒す',()=>mdM('2W4')],
 '2W5':[()=>'ブレイク'+P.mdl2Brk,()=>`1戦でブレイクを${P.mdl2Brk}回`,()=>mdM('2W5')],
 '2W6':['ガイドなし',()=>`タイミングガイドを出さずに、${KAKU[1].n}以上のたびをクリア`,()=>mdM('2W6')],
 /* ===== 3枚目「いっぽん」（T378）。数えるのは いっぽんの周と、いっぽんの強さのちょうせん（ipOn）。しかけは js/16-tips-records.js の md3〜 ===== */
 '3K1':['いっぽん',()=>`覚悟5「${mdKn(5)}」でクリア`,()=>mdK(5)],
 '3K2':['いっぽんA',()=>`${mdKn(5)}でランクA`,()=>mdK(5,'SA')],
 '3K3':['いっぽんS',()=>`${mdKn(5)}でランクS`,()=>mdK(5,'S')],
 '3K4':['負けなし',()=>`${mdKn(5)}を、一度も負けずにクリア`,()=>!!(REC.noLose||{})[5]],
 '3K5':['ガードなし',()=>`${mdKn(5)}を、一度もガードせずにクリア`,()=>!!(REC.noGuard||{})[5]],
 '3K6':['薬なし',()=>`${mdKn(5)}を、薬を使わずにクリア`,()=>mdM('3K6')],
 '3K7':['赤の前',()=>`${mdKn(5)}で、${mdRN()}の前まで進む`,()=>mdM('3K7')],
 '3K8':['最初の隙',()=>`${mdKn(5)}の9戦を、どれも最初の隙で一本にしてクリア（形態ごとに、はじめて出た隙ありで）`,()=>mdM('3K8')],
 '3B1':['門番の一本',()=>'門番を一本で倒す',()=>mdM('3B1')],
 '3B2':['竜の一本',()=>'くらやみの竜を一本で倒す',()=>mdM('3B2')],
 '3B3':['三つ首の一本',()=>'三つ首の竜を一本で倒す',()=>mdM('3B3')],
 '3B4':['ぬしの一本',()=>'門のぬしを一本で倒す',()=>mdM('3B4')],
 '3B5':['黒い門番の一本',()=>'黒い門番を一本で倒す',()=>mdM('3B5')],
 '3B6':[()=>mdRN()+'の一本',()=>`${mdRN()}を一本で倒す（はじめの形態）`,()=>mdM('3B6')],
 '3B7':['本気の一本',()=>`${mdRN()}（本気）を一本で倒す`,()=>mdM('3B7')],
 '3B8':[()=>mdFN()+'の一本',()=>`${mdFN()}を一本で倒す（はじめの形態）`,()=>mdM('3B8')],
 '3B9':['第二形態の一本',()=>`${mdFN()}（第二形態）を一本で倒す`,()=>mdM('3B9')],
 '3W1':['居合返し',()=>'居合返しを決めた隙から一本',()=>mdM('3W1')],
 '3W2':['投げ物',()=>'投げ物を弾いた隙から一本',()=>mdM('3W2')],
 '3W3':['打ち合い',()=>'打ち合いを弾ききった隙から一本',()=>mdM('3W3')],
 '3W4':[()=>'重い一本'+P.mdl3Heavy,()=>`重い一撃で一本を合わせて${P.mdl3Heavy}回`,()=>md3N('h')>=P.mdl3Heavy,()=>`いま ${md3N('h')}回`],
 '3W5':[()=>'追撃の一本'+P.mdl3Chase,()=>`追撃で一本を合わせて${P.mdl3Chase}回`,()=>md3N('c')>=P.mdl3Chase,()=>`いま ${md3N('c')}回`],
 '3W6':['みっつの受け',()=>'同じ戦で、パリィ・ジャスト回避・ガードをどれも使ってから一本',()=>mdM('3W6')],
 '3W7':['よけてから',()=>'ジャスト回避だけで敵の番をしのいでから、次の敵の番で弾いて一本',()=>mdM('3W7')],
 '3W8':['ふりを見る',()=>'フェイントを見せる敵を、フェイントに一度も押さずに一本で倒す',()=>mdM('3W8')],
 '3W9':['光らない技',()=>'光らない技を弾いた隙から一本',()=>mdM('3W9')],
 '3W10':[()=>'一本'+P.mdl3Ip1,()=>`一本を合わせて${P.mdl3Ip1}回`,()=>md3N('n')>=P.mdl3Ip1,()=>`いま ${md3N('n')}回`],
 '3W11':[()=>'一本'+P.mdl3Ip2,()=>`一本を合わせて${P.mdl3Ip2}回`,()=>md3N('n')>=P.mdl3Ip2,()=>`いま ${md3N('n')}回`],
 '3W12':['はじめの三戦',()=>`${mdKn(5)}のたびで、1〜3戦めを、どれも敵の最初の番のあとの一本で倒す`,()=>mdM('3W12')],
 '3W13':['一度の隙',()=>'ボスを、隙ありの字を一度だけ出して一本で倒す（形態のあるボスは形態ごとに一度）',()=>mdM('3W13')]};
for(const[c,k]of MDL3_MN)MDL[c]=[EN[k].name,()=>`${EN[k].name}を一本で倒す`,()=>mdM(c)];
const mdV=v=>typeof v==='function'?v():v;
/* 手がかり（T372）：[だれ・なにの, ひとこと]。条件はまだ見せず、何を狙うマスかだけ。2・3枚目の分は T374・T378 で足す */
const mdRN=()=>mdRed()?'赤い騎士':'？？？';
const MDL_HT={K1:()=>[KAKU[0].n,'クリア'],K2:()=>[KAKU[1].n,'クリア'],K3:()=>[KAKU[2].n,'クリア'],K4:()=>[KAKU[3].n,'クリア'],K5:()=>[mdKn(4),'クリア'],
 K6:()=>[KAKU[0].n,'ランク'],K7:()=>[KAKU[1].n,'ランク'],K8:()=>[KAKU[2].n,'ランク'],K9:()=>[KAKU[3].n,'ランク'],K10:()=>[mdKn(4),'ランク'],K11:()=>[KAKU[2].n,'やり直し'],K12:()=>[KAKU[3].n,'薬'],
 B1:['門番','二連'],B2:['くらやみの竜','炎'],B3:['竜','首'],B4:['三つ首の竜','怒り'],B5:['門のぬし','まほう'],B6:()=>[mdRN(),'会う'],B7:()=>[mdRN(),'打ち合い'],B8:()=>[mdRN(),'倒す'],B9:()=>[mdFal()?'赤い門のぬし':'？？？','形'],
 M1:['暴れ大イノシシ','壁'],M2:['うそつきの影','紫'],M3:['居合のおかしら','返し'],M4:['小鬼のおかしら','赤'],M5:['大からくり人形','ゼンマイ'],M6:['鉄ぐつの大ゆうれい','光らない'],M7:['黒い門番','れんしゅう'],
 N1:['鉄の守り手','盾'],N2:['金色のスライム','逃がさない'],N3:['スライムの群れ','まほう'],N4:['夜のコウモリ','ひかり'],N5:['毒キノコ','毒'],N6:['石なげ小鬼','岩'],N7:['牙の盗賊','見切り'],N8:['岩の巨人','拳'],N9:['ばくだん岩','爆発'],
 W1:['パリィ','連続'],W2:['パリィ','もっと連続'],W3:['パリィ','数'],W4:['ジャスト回避','数'],W5:['追撃','数'],W6:['重い一撃','1戦'],W7:['ブレイク','数'],W8:['とどめ','かみなり'],W9:['とどめ','ほのお'],W10:['ガード','しない'],
 O1:['クリア','回数'],O2:['敵','みんな'],
 '2K1':['れんしゅう','赤い'],'2K2':['れんしゅう','黒い'],'2K3':['れんしゅう','紫の'],'2K4':['門のぬし','紫の'],'2K5':['ちょうせん','数'],'2K6':['れんしゅう','みんな'],
 '2D1':['道場','等間隔'],'2D2':['道場','本番の門'],'2D3':()=>['道場',mdRN()],'2D4':['道場','溜め'],'2D5':()=>['道場',mdFN()],'2D6':['道場','つづける'],
 '2B1':['門番','拍'],'2B2':['くらやみの竜','吠える前'],'2B3':['三つ首の竜','三本'],'2B4':['三つ首の竜','鳴いた数'],'2B5':['門のぬし','解錠'],'2B6':['門のぬし','打ち返す'],'2B7':['黒い門番','目'],
 '2B8':()=>[mdRN(),'待つ'],'2B9':()=>[mdRN(),'音'],'2B10':()=>[mdRN(),'紫'],'2B11':()=>[mdFN(),'水'],'2B12':()=>[mdFN(),'核'],
 '2M1':['暴れ大イノシシ','ジャスト'],'2M2':['うそつきの影','本物'],'2M3':['居合のおかしら','まほう'],'2M4':['小鬼のおかしら','投げ返す'],'2M5':['大からくり人形','ランプ'],'2M6':['鉄ぐつの大ゆうれい','当たらない'],'2M7':['中ボス','当たらない'],
 '2N1':['突進イノシシ','壁'],'2N2':['影の剣士','紫'],'2N3':['居合の剣士','待つ'],'2N4':['足音のゆうれい','当たらない'],'2N5':['からくり人形','ブレイク'],'2N6':['牙の盗賊','短剣'],
 '2N7':['毒キノコ','かいふく'],'2N8':['鉄の守り手','まほう'],'2N9':['夜のコウモリ','血'],'2N10':['ばくだん岩','かみなり'],'2N11':['石なげ小鬼','三つ'],'2N12':['岩の巨人','ひねり'],
 '2W1':['パリィ','連続'],'2W2':['パリィ','数'],'2W3':['ジャスト回避','数'],'2W4':['ボス','無傷'],'2W5':['ブレイク','1戦'],'2W6':['ガイド','なし'],
 '3K1':()=>[mdKn(5),'クリア'],'3K2':()=>[mdKn(5),'ランク'],'3K3':()=>[mdKn(5),'ランク'],'3K4':()=>[mdKn(5),'負けない'],'3K5':()=>[mdKn(5),'ガード'],'3K6':()=>[mdKn(5),'薬'],'3K7':()=>[mdKn(5),'進む'],'3K8':()=>[mdKn(5),'隙'],
 '3B1':['門番','一本'],'3B2':['くらやみの竜','一本'],'3B3':['三つ首の竜','一本'],'3B4':['門のぬし','一本'],'3B5':['黒い門番','一本'],'3B6':()=>[mdRN(),'一本'],'3B7':()=>[mdRN(),'本気'],'3B8':()=>[mdFN(),'一本'],'3B9':()=>[mdFN(),'形'],
 '3W1':['居合返し','一本'],'3W2':['投げ物','一本'],'3W3':['打ち合い','一本'],'3W4':['重い一撃','一本の数'],'3W5':['追撃','一本の数'],'3W6':['受け','みっつ'],'3W7':['ジャスト回避','次の番'],
 '3W8':['フェイント','一本'],'3W9':['光らない技','一本'],'3W10':['一本','数'],'3W11':['一本','もっと数'],'3W12':()=>[mdKn(5),'はじめの三戦'],'3W13':['ボス','一度の隙']};
for(const[c,k]of MDL3_MN)MDL_HT[c]=[EN[k].name,'一本'];
const mdHt=c=>mdV(MDL_HT[c]||['？','？']);
/* 盤3枚（T371。2026-12-17 Ibuki「案Bで入れる」。中身は design/FINISH.md の「広げ方とごほうびの作り直し」）：
   1「たび」＝いまの49マス、2「けいこ」＝たびを一度クリアで開く、3「いっぽん」＝覚悟「いっぽん」が開くと開く。どの盤も7×7で、列の並び（MDL_LN）は同じ。
   マスのコードは盤をまたいで重ならない（2枚目は 2K1、3枚目は 3K1）ので、REC.md・REC.hamd・REC.mdSn はそのまま使う。2・3枚目のそろった列は REC.lnG に「2:列」で持つ。
   g：マスの並び（空なら、まだ中身がない盤）、st：始めに見えるマス、ham：かなづちが使えて、列がそろうと1本、open：開いているか、how：開き方 */
const MDB=[
 {n:'たび',pic:{id:'mon',K:1,x:104,t:'門までの道'},g:MDL_GRID,st:[21,22,23,24,25,26,27],hd:['N6','B4','M5'],ham:1,open:()=>true,how:''},
 {n:'けいこ',pic:{id:'red',K:4,x:100,t:'誓いの間の天窓'},g:MDL_GRID2,st:[23,24,25],hd:['2B8','2N6','2N10'],ham:1,open:()=>(REC.clears||0)>0,how:'たびを一度クリアすると開く（覚悟はどれでも）'},
 {n:'いっぽん',pic:{id:'hole',K:4,x:95,t:'穴の底の水面'},g:MDL_GRID3,st:[23,24,25],hd:['3K8','3W6','3W7'],ham:0,open:()=>kOpen(5),how:'覚悟「いっぽん」が開くと開く（一の盤の49マスをうめる）'}];
/* 2・3枚目のごほうびのマス（★。差分ではないごほうび）は MDL_RW2 に、名をここに持つ */
const MDL_RW2={'2N4':'光なしのけいこ'};
/* 盤の絵（T375。design/FINISH.md「新しいごほうび」1）：盤ごとに、たびで戦った場所の絵が1枚かくれていて、取ったマスの場所だけが見える。
   絵はステージの止めた絵（25s-stage.js の STAGE2.pic。合図のための明るさの上限はかけない）から 133×133 を切り出し、少し明るくする。
   1「門までの道」＝門前、2「誓いの間の天窓」＝誓いの間（ひかりのまほうの光の元）、3「穴の底の水面」＝穴の底（目は描かない）。
   かなづちで割ったマスは薄く見える（自分の手で取ったしるし）。49マスそろうと題が出て、種類の紋が消えて絵だけになる */
const MD_PIC={};
function mdPic(b=mdBi()){const o=MDB[b].pic;if(!o||typeof STAGE2!=='object')return null;if(MD_PIC[b]!==undefined)return MD_PIC[b];
 try{const src=STAGE2.pic(o.id,o.K).cv,cv=document.createElement('canvas');cv.width=cv.height=133;const g=cv.getContext('2d');g.drawImage(src,o.x,1,133,133,0,0,133,133);
  const im=g.getImageData(0,0,133,133),d=im.data;for(let i=0;i<d.length;i+=4)for(let k=0;k<3;k++)d[i+k]=Math.min(255,Math.round(d[i+k]*P.mdPicLift));g.putImageData(im,0,0);MD_PIC[b]=cv.toDataURL()}catch(e){MD_PIC[b]=null}
 return MD_PIC[b]}
const mdDone=(b=mdBi())=>MDB[b].g.length>0&&mdCount(b)===49;
/* 取ったマスの絵のかけら（style に足す文） */
const mdPcSt=(i,c)=>{const u=mdPic();if(!u)return'';const q=i%7,r=i/7|0;return`;background-image:${mdHam(c)?'linear-gradient(rgba(26,14,22,.66),rgba(26,14,22,.66)),':''}url(${u});background-size:700% 700%;background-position:${(q*100/6).toFixed(3)}% ${(r*100/6).toFixed(3)}%`};
/* 敵のおはなし（T377。文と開き方は design/OHANASHI.md が正本）。その敵のマス（1〜3枚目）を取るたびに上の行から1行開く。かなづちで割ったマスは数えない。
   REC.ohX[敵] は3枚目の列で取り戻した行の数（ohRow。3枚目は T378）。3枚目のモブの印 3N1〜3N13 は OHANASHI.md の並び */
const OHA={
 samuraiB:{q:['B1','2B1','3B1'],t:['門番は、門を背にして立つ。門を守るとは、そういうこと。','門番は、交代の者が来るのを待っている。来たことは、まだ一度もない。','門番の手首には、かせがある。だれがはめたのかは、だれも知らない。']},
 dragon:{q:['B2','2B2','3B2'],t:['門のすき間から、さいしょにこぼれたものは、竜の形をしていた。','竜の首には、ちぎれた金のかせがある。むかし、だれかがつないでいた。','竜は、竜を見たことがない。だから、どこか少しだけ、まちがえている。']},
 hydra:{q:['B3','B4','2B3','2B4','3B3'],t:['くらやみの竜をたおすと、ときどき、もっと大きなものが来る。','竜のなきがらは、もう動かない。動いているのは、なきがらではない。','三つ首がひっこむと、裂け目はとじて、なきがらはちりになる。通り道は、もういらないから。']},
 lord:{q:['B5','2B5','2B6','3B4'],t:['門のぬしは、門の鍵を持っている。鍵は、ぬしの背よりも大きくなった。','ぬしの胸の封印には、ひびがある。ひびのおくに、赤いものがのこっている。','ぬしをたおすと、門は開く。門の下にも、まだ道がある。']},
 gateK:{q:['M7','2B7','3B5'],t:['門番が帰ってこなかった夜から、門の前には黒い門番が立っている。','黒い門番の鎖は長い。どこまで続いているかは、たどった者しか知らない。','黒い門番は、もう交代を待っていない。']},
 red:{q:['B6','B7','B8','2B8','2B9','2B10','3B6','3B7'],t:['誓いの間には、赤い騎士がいる。門を開けた者を、止めに来る。','赤い騎士の剣の柄頭は、鍵の輪の形をしている。','赤い騎士の手首には、かせがない。']},
 fallen:{q:['B9','2B11','2B12','3B8','3B9'],t:['赤い騎士がたおれると、床に穴があく。','赤い門のぬしは、門のぬしと同じ形をしている。はじめは、角が一本たりないだけ。','どちらの道を歩いても、行きつく先は同じだった。']},
 boarM:{q:['M1','2M1','3M1'],t:['大イノシシは、群れのしんがりを守ってきた年寄り。','手前の牙は折れていて、額は割れている。何度も、壁にぶつかってきた。','下の階で何を見たのか、大イノシシは、床のにおいをかぐたびに思い出す。']},
 shadeM:{q:['M2','2M2','3M2'],t:['うそつきの影は、腕の立つ剣士の影だった。','影は、まねることしかできない。中身は、持ち主といっしょに置いてきた。','このごろは、目の前の者のまねをはじめた。いま、だれの形をしているだろう。']},
 samuraiM:{q:['M3','2M3','3M3'],t:['居合の剣士たちは、人を斬るために、自分の足でおりてきた。おかしらは、そのいちばん前を歩く。','斬った者をくらやみにさし出せば、力がもらえると思っている。おかしらの右腕は、もうひじまで黒い。','おかしらがたおれても、くらやみは迎えに来ない。床には笠だけがのこる。']},
 impM:{q:['M4','2M4','3M4'],t:['おかしらは、いつも同じ石を持ち歩いている。門の模様がほってある石だ。','模様をつめでけずるのが、おかしらのいちばんの楽しみ。','門の封印は、少しずつゆるんでいる。わけは、ひとつではない。']},
 dollM:{q:['M5','2M5','3M5'],t:['門番がいなくなったあと、ぬしは代わりの番を作らせた。','中は空っぽで、歯車しかない。それでも背中の鍵は、ひとりでに回る。','空っぽのはずの中に、いつのまにか黒い泥がたまっている。']},
 ghostM:{q:['M6','2M6','3M6'],t:['大ゆうれいの鉄ぐつだけは、ほんものの鉄だ。だから、足音だけが重い。','布の下には、筒の形の兜がある。胸には、紺の前垂れの切れはし。','足は、もうない。たおしても、空の鉄ぐつが二つ、持ち場に立ったままのこる。']},
 armor:{q:['N1','2N8','3N1'],t:['鉄の守り手は、だれかの前に立って守った者の鎧。','中の人は、もういない。のこったのは、盾をかかげることだけ。','盾のまん中には、穴があいている。銀だけは、くらやみに拾われなかった。']},
 gslime:{q:['N2'],t:['金のかけらをだいた一匹だけは、まばたきをする。この階で、自分のままでいるのは、この子だけ。']},
 slime:{q:['N3','3N2'],t:['スライムは何匹もいるように見える。けれど、床の膜でつながった、ひとつの体だ。','いちばん前の一匹の目は、目ではない。中にうかぶ、兜の面の穴だ。']},
 bat:{q:['N4','2N9','3N3'],t:['下から何かがのぼってくると、生きものはみな上へにげる。コウモリだけは、くらやみのほうへ集まる。','つばさの内側の点のもようは、星。ほんとうの夜空の下で、身をかくすためのもの。','くらやみは、星から先に食べる。']},
 shroom:{q:['N5','2N7','3N4'],t:['見切れないまま、盾で受けつづけた者がいた。','こぼれた光は、受ける銀がないと、足もとで死ぬ。死んだ光には、胞子が生える。','キノコのかさには、盾のあとがある。はじまりの盾と、同じ形の。']},
 imp:{q:['N6','2N11','3N5'],t:['小鬼たちは、歌に合わせて石を投げる。悪気はない。遊んでいるだけ。','小鬼は、生きている。この迷宮に、住みついている。','小鬼がたおれると、石だけがのこる。小鬼のほうは、足もとの暗がりにしずむ。']},
 beast:{q:['N7','2N6','3N6'],t:['盗賊は、見切りの光をぬすむ。光は銀にしかたまらないので、袋の口金は銀。','見切りそこねると、光は相手の側へこぼれる。盗賊は、それを待っている。','袋がさけると、光は持ち主の剣へかえっていく。光は、帰り道を覚えている。']},
 golem:{q:['N8','2N12','3N7'],t:['岩の巨人は、門のアーチの石でできている。','こぼれた石をひろっては、ひざの継ぎ目におしこむ。いまも、門の石で体を直している。','かなめ石には、けずったあとがある。むかしは、そこに門の封印がほってあった。']},
 bomb:{q:['N9','2N10','3N8'],t:['ばくだん岩は、くずれた封印の石のかけら。','くらやみがしみると、石はゆっくり燃える。三つ数えるまで。','門を守るはずだった石が、いまは燃えて落ちてくる。']},
 boar:{q:['2N1','3N9'],t:['イノシシは、下から何かがのぼってくるので、上へにげてきた。','下へおりる者は、ちょうど、にげ道をふさいでいる。']},
 shade:{q:['2N2','3N10'],t:['影の剣士のかかとから、細い影の尾がのびている。尾の先には、持ち主がねている。','たおすと、影は尾をたどって帰っていく。何ものこらない。']},
 samurai:{q:['2N3','3N11'],t:['居合の剣士は、笠のふちを上げて、相手を値ぶみする。','力をもらっているつもりでいる。くらやみのほうは、気にもとめていない。']},
 ghost:{q:['2N4','3N12'],t:['夜の見回りの足音がする。だれも歩いていないのに。','ゆうれいは、門の家の者だった。光をとられて、見回りのくせだけがのこった。']},
 doll:{q:['2N5','3N13'],t:['からくり人形は、門番のまねをする。ときどき首が、くるりと後ろの門をふりかえる。','人形には、首のすじがない。だから、人にはできないところまで回る。']}};
const OHQ={};for(const k in OHA)for(const c of OHA[k].q)OHQ[c]=k;
const ohTk=c=>!!MDL[c]&&!mdHam(c)&&mdGot(c);
function ohN(k){const o=OHA[k];return o?Math.min(o.t.length,o.q.filter(ohTk).length+((REC.ohX||{})[k]||0)):0}
/* 3枚目の列のごほうび：かなづちで割って読みそこねた行を1つ開ける。敵えらびの並び（PRAC）で先の敵から。開けた敵の key か null */
function ohRow(){for(const k of PRAC){const o=OHA[k];if(!o)continue;const lost=o.q.filter(c=>MDL[c]&&mdHam(c)).length,x=(REC.ohX=REC.ohX||{})[k]||0;if(x<lost&&ohN(k)<o.t.length){REC.ohX[k]=x+1;return k}}return null}
/* 3枚目の列（T378）：列ごとに「とっておき」（REC.ohP）を1つ足し、かなづちで読みそこねた行があれば開く。なければとっておいて、あとで割ったときに開く。開けた敵の key の並び */
function ohPay(){const o=[];while((REC.ohP||0)>0){const k=ohRow();if(!k)break;REC.ohP--;o.push(k)}return o}
/* れんしゅうの敵えらびの説明に足す行。どの敵も1行も開いていなければ何も足さない（はじめての人の説明を長くしない） */
function ohTxt(k){const o=OHA[k];if(!o||!PRAC.some(j=>ohN(j)>0))return'';const n=ohN(k);return`\nおはなし（${n}/${o.t.length}）　`+o.t.map((t,i)=>i<n?t:'……').join('　')}
const mdRw=c=>MDL_REW[c]||MDL_RW2[c];
/* いま見ている盤（MENU.mdb）。盤の画面の外では1枚目 */
const mdBi=()=>MENU&&MENU.mdb||0;
const mdG=(b=mdBi())=>MDB[b].g;
const mdBds=()=>MDB.map((x,b)=>b).filter(b=>MDB[b].g.length);
const MDB_K='一二三';
/* かなづち（T278）：ランクSでクリアするたびに1本（REC.ham）。割ったマス（REC.hamd）は取ったことになる。ごほうびの5マスは割れない（差分は自分の手で取ったしるし） */
const mdHam=c=>!!(REC.hamd||{})[c];
/* 演出の試し（T324。開発者ページ）：MDPV のマスを、盤の画面のあいだだけ取ったことにする。記録にも前に見た盤の写しにも書かない */
let MDPV=null;
const mdGot=c=>!!(MDPV&&MDPV.has(c)||mdHam(c)||(MDL[c][2]&&MDL[c][2]()));
/* マスから挑む（ちょうせん。T373。2026-12-17 Ibuki「直接マス目からそのチェッカーに挑めるような構成は？」、design/FINISH.md「マスから挑む」。2023-06-12「リトライは迅速に」）：
   敵のマスは [敵, 覚悟, たびで何戦目か(0から), 会ったかを見る敵]。強さは、そのマスを取れるいちばん低い覚悟で、その敵がたびで出る順番の強さ（体力の増え方・色も同じ）。
   たびの並びは周ごとに変わるので、ここに表で持つ。覚悟とランクのマス（MDL_CHK）は、その覚悟のたびを始める。数を重ねるマス（MDL_CNT）は挑むものがない */
const MDL_CH={B1:['samuraiB',0,5],B2:['dragon',1,7],B3:['hydra',2,8],B4:['hydra',2,8],B5:['lord',4,8],B7:['red',4,9],
 M1:['boarM',0,2],M2:['shadeM',1,2],M3:['samuraiM',1,5],M4:['impM',2,2],M5:['dollM',2,5],M6:['ghostM',3,2],M7:['samuraiB',3,5,'gateK'],
 N1:['armor',0,0],N2:['gslime',0,3],N3:['slime',1,0],N4:['bat',1,0],N5:['shroom',0,0],N6:['imp',2,3],N7:['beast',2,3],N8:['golem',2,3],N9:['bomb',0,1],
 /* 2枚目（T374）。赤い騎士・赤い門のぬしは覚悟4の地下9・10階 */
 '2B1':['samuraiB',0,5],'2B2':['dragon',1,7],'2B3':['hydra',2,8],'2B4':['hydra',2,8],'2B5':['lord',4,8],'2B6':['lord',4,8],'2B7':['samuraiB',3,5,'gateK'],
 '2B8':['red',4,9],'2B9':['red',4,9],'2B10':['red',4,9],'2B11':['fallen',4,10],'2B12':['fallen',4,10],
 '2M1':['boarM',0,2],'2M2':['shadeM',1,2],'2M3':['samuraiM',1,5],'2M4':['impM',2,2],'2M5':['dollM',2,5],'2M6':['ghostM',3,2],
 '2N1':['boar',0,4],'2N2':['shade',1,3],'2N3':['samurai',1,6],'2N4':['ghost',3,3],'2N5':['doll',2,6],'2N6':['beast',2,3],'2N7':['shroom',0,0],'2N8':['armor',0,0],
 '2N9':['bat',1,0],'2N10':['bomb',0,1],'2N11':['imp',2,3],'2N12':['golem',2,3],
 /* 3枚目（T378）：どれも覚悟5「いっぽん」の強さ。5つめの 1 は色ちがい（黒い門番）にしない */
 '3B1':['samuraiB',5,5,null,1],'3B2':['dragon',5,7],'3B3':['hydra',5,8],'3B4':['lord',5,8],'3B5':['samuraiB',5,5,'gateK'],'3B6':['red',5,9],'3B7':['red',5,9],'3B8':['fallen',5,10],'3B9':['fallen',5,10],
 '3M1':['boarM',5,2],'3M2':['shadeM',5,2],'3M3':['samuraiM',5,5],'3M4':['impM',5,2],'3M5':['dollM',5,5],'3M6':['ghostM',5,2],
 '3N1':['armor',5,0],'3N2':['slime',5,0],'3N3':['bat',5,0],'3N4':['shroom',5,0],'3N5':['imp',5,3],'3N6':['beast',5,3],'3N7':['golem',5,3],'3N8':['bomb',5,1],'3N9':['boar',5,4],'3N10':['shade',5,3],'3N11':['samurai',5,6],'3N12':['ghost',5,3],'3N13':['doll',5,6]};
const MDL_CHK={K1:0,K2:1,K3:2,K4:3,K5:4,K6:0,K7:1,K8:2,K9:3,K10:4,K11:2,K12:3,W10:1,'3K1':5,'3K2':5,'3K3':5,'3K4':5,'3K5':5,'3K6':5,'3K7':5,'3K8':5,'3W12':5};
const MDL_CNT={W1:1,W2:1,W3:1,W4:1,W5:1,W6:1,W7:1,W8:1,W9:1,O1:0,
 /* 2枚目（T374）：数が 1・0 のほかは、そのまま出す文 */
 '2W1':1,'2W2':1,'2W3':1,'2W4':'ボスならどれでもよい　たび・ちょうせん・れんしゅうで数える','2W5':'たび・ちょうせん・れんしゅうで数える（どの敵でもよい）','2W6':0,
 '2M7':'中ボスは、それぞれのマスから挑める','2K1':'れんしゅうで数える','2K2':'れんしゅうで数える','2K3':'れんしゅうで数える','2K4':'れんしゅうで数える','2K6':'れんしゅうで数える',
 '2K5':'ほかのマスから挑んで取る',
 /* 3枚目（T378） */...Object.fromEntries(['3W1','3W2','3W3','3W4','3W5','3W6','3W7','3W8','3W9','3W10','3W11'].map(c=>[c,'いっぽんのたびでも、いっぽんの強さのちょうせんでも数える（どの敵でもよい）'])),
 '3W13':'ボスならどれでもよい　いっぽんのたびか、ボスのマスからのちょうせんで数える',...Object.fromEntries(['2D1','2D2','2D3','2D4','2D5','2D6'].map(c=>[c,()=>REC.beatFallen?'打ち合い道場で数える':'打ち合い道場で数える（道場は、まだ開いていない）']))};
/* ちょうせんの敵の名（色つきの覚悟では「赤い」などがつく。startBattle と同じ決まり） */
function mdChName(k,K,nd){if(nd)return EN[nd].name;const d=EN[k],t=K>=2&&!d.gold&&!d.noTint?tintOf(K):null;return(t==='r'?'赤い':t==='k'?'黒い':t==='v'?'紫の':'')+d.name}
/* そのマスで挑めるか：{ok, s 説明, …}。取ったマス・見えないマス・会うマス・★のマスは null */
function mdChOf(i,bi=mdBi()){const c=MDB[bi].g[i];if(MDPV||!c||mdGot(c)||!(mdLv(i,bi)>0)||mdRw(c))return null;
 const t=MDL_CH[c];if(t){const[k,K,ix,nd,nv]=t,ok=isSeen(nd||k);return{ok,c,k,K,ix,nv:!!nv,s:ok?`${mdChName(k,K,nd)}と1戦（覚悟${K}「${KAKU[K].n}」の地下${ix+1}階の強さ）`:'まだ会っていない敵とは戦えない'}}
 const K=MDL_CHK[c];if(K!=null){const ok=kOpen(K);return{ok,c,K,run:1,s:ok?`覚悟${K}「${KAKU[K].n}」のたびを始める`:`覚悟${K}が開くと挑める`}}
 if(c in MDL_CNT){const v=MDL_CNT[c];return{ok:false,c,s:'挑むものはない　'+(v===1?'たびでもちょうせんでも数える（どの敵でもよい）':v===0?'たびのクリアで数える':mdV(v))}}return null}
/* マスの札（T373）：A で開く。挑む・かなづちで割る・やめる。↑↓←→で選び、A で決める、もどるで閉じる */
function mdActs(i){const ch=mdChOf(i),o=[];if(ch&&ch.ok)o.push({l:'挑む',s:ch.s,a:()=>mdChStart(i)});if(mdCanHam(i))o.push({l:'かなづちで割る',s:`残り${REC.ham}本　条件を満たさずに取る`,a:()=>{MENU.sqa=null;mdHamUse(i)}});
 if(o.length)o.push({l:'やめる',s:'盤にもどる',a:()=>mdSqaClose()});return o}
function mdSqaOpen(i){const o=mdActs(i);if(!o.length)return false;MENU.sqa={i,s:0};tone(900,.05,'square',.05);return true}
function mdSqaClose(){if(MENU)MENU.sqa=null;tone(700,.04,'square',.05)}
function mdSqaMove(d){const q=MENU.sqa,n=mdActs(q.i).length;q.s=(q.s+(d>0?1:-1)+n)%n;tone(1200,.03,'square',.04)}
function mdSqaAct(k){const q=MENU&&MENU.sqa;if(!q)return;const o=mdActs(q.i)[k==null?q.s:k];if(o)o.a();else mdSqaClose()}
function mdSqaHtml(){const q=MENU&&MENU.sqa;if(!q)return'';const o=mdActs(q.i),c=mdG()[q.i],lv=mdLv(q.i),t=lv>=1?MDL[c][1]():(x=>`手がかり：${x[0]}　${x[1]}`)(mdHt(c));
 return`<div class="mdsq" role="dialog" aria-label="${esc(t)}"><p class="mdsqt">${esc(t)}</p>`+o.map((x,k)=>`<button class="mdsqb${k===q.s?' on':''}" data-sqa="${k}"><b>${esc(x.l)}</b><span>${esc(x.s)}</span></button>`).join('')+'</div>'}
/* 挑む：挑んだマスは条件が見える（REC.mdCh）。盤の写し（REC.mdSn）はそのままにして、盤へもどったときに裏返しを見せる */
function mdChStart(i){const b=mdBi(),ch=mdChOf(i,b);if(!ch||!ch.ok)return;(REC.mdCh=REC.mdCh||{})[ch.c]=1;REC.mdB=b;saveRec();closeMenu();SFX.full();
 if(ch.run)return newRun(ch.K);startChal({c:ch.c,b,i,k:ch.k,K:ch.K,ix:ch.ix,nv:ch.nv})}
/* ちょうせんの1戦：れんしゅうの形（G.mode='prac'）に G.chal を持たせる。たびと同じに数え（recRun）、倒されもする。クリアの記録とランクSのかなづちは出ない（bookClear を通らない） */
function startChal(o){PMV=null;RM2=freshMods();G=baseG();G.mode='prac';G.chal=o;G.K=o.K;G.pkey=o.k;G.order=Array(o.ix+1).fill(o.k);G.hero.pot=KAKU[o.K].pot;startBattle(o.ix,false);G.card=null;G.cards=[];
 msg(`ちょうせん：${MDL[o.c][1]()}`)}
/* 勝っても、やめても、同じマスの前の盤へもどる。取れたマスは、盤を開いたときと同じく はんこで見せる */
function mdChBack(){const o=G.chal;/* 2K5（T374）：挑んで取ったマス */if(mdGot(o.c)&&!mdHam(o.c)){(REC.chW=REC.chW||{})[o.c]=1;saveRec()}toTitle();openMenu('medal');REC.mdB=o.b;mdOpenPage();MENU.sel=o.i;MENU.mdCas=1}
const mdCanHam=i=>{const c=mdG()[i];return!MDPV&&!!MDB[mdBi()].ham&&(REC.ham||0)>0&&!mdRw(c)&&!mdGot(c)&&mdOpen(i)};
/* 見え方の3段（T372。2026-12-17 Ibuki「隣り合う条件などを発見できる楽しみなどほぼないかも」への答え。2023-01-09「カービィのエアライド」）：
   2 取った／1 条件が見える（となりを2つ取った・一度挑んだ・前に条件を見た）／.5 手がかり（となりを1つ取った・始めに見えるマス）／0「？」。
   隠しマス（MDB[].hd）は、取るまで「？」のまま（前に条件を見ていたら、そのまま）。前に見た盤の写し REC.mdSn の 1 は「条件を見た」なので、いま遊んでいる人の盤は戻らない */
const mdNb=(i,g)=>{const r=i/7|0,q=i%7;return[[r-1,q],[r+1,q],[r,q-1],[r,q+1]].filter(([a,b])=>a>=0&&a<7&&b>=0&&b<7&&mdGot(g[a*7+b])).length};
function mdLv(i,bi=mdBi()){const B=MDB[bi],c=B.g[i];if(mdGot(c))return 2;if(((REC.mdSn||{})[c]||0)>=1||(REC.mdCh||{})[c])return 1;if(B.hd.includes(c))return 0;const n=mdNb(i,B.g);return n>=2?1:n||B.st.includes(i)?.5:0}
const mdOpen=(i,bi)=>mdLv(i,bi)>0;
/* マスの種類（K 覚悟・B ボス・M 中ボス・N モブ・W 技・O そのほか・D 道場）。2・3枚目のコードは頭の数字を除く */
const mdKd=c=>c.replace(/^\d/,'')[0];
/* 取ったマスの数。b を渡さなければ1枚目（いっぽんが開くのは1枚目の49マス） */
const mdCount=(b=0)=>MDB[b].g.filter(mdGot).length;
/* T325 そろった列のごほうび（2026-12-17 Ibuki「ラインが揃っても何もないよね」「君の本気を見せてよクリアチェッカー」）：
   縦7・横7・斜め2の16列。列がそろうたびに かなづち1本（列ごとに一度だけ。受け取った列は REC.lnG）。受け取るのは盤を開いたときと、かなづちで割ったとき。
   受け取った列の数が 1・3・6・10・16 になると、とどめの一閃の色（とどめの色）が増え、すがたでえらべる（REC.kc。見た目だけで、強さは変わらない）。
   桜井 2022-10-10「目の前に吊られたごほうび」：次のごほうびまでの数を見せ（あと○列で…）、あと1マスでそろうマス（リーチ）を光らせる */
const MDL_LN=(()=>{const L=[],a=[0,1,2,3,4,5,6];for(let r=0;r<7;r++){L.push(a.map(q=>r*7+q));L.push(a.map(q=>q*7+r))}L.push(a.map(q=>q*8),a.map(q=>6+q*6));return L})();
const mdLnDone=(b=mdBi())=>MDB[b].g.length?MDL_LN.map((l,j)=>j).filter(j=>MDL_LN[j].every(i=>mdGot(MDB[b].g[i]))):[];
/* REC.lnG の鍵：1枚目は列の番号のまま（前からの記録）、2・3枚目は「2:列」 */
const mdLnK=(b,j)=>b?`${b+1}:${j}`:''+j;
const mdLnG=()=>Object.keys(REC.lnG||{}).filter(k=>/^\d+$/.test(k)).length;/* とどめの色は1枚目の列で数える */
const mdLnPend=(b=mdBi())=>MDPV?[]:mdLnDone(b).filter(j=>!(REC.lnG||{})[mdLnK(b,j)]);
/* どの盤でも、受け取れるかなづちの数（タイトルの★とクリアの画面） */
const mdHamPend=()=>MDB.reduce((a,B,b)=>a+(B.ham&&B.open()?mdLnPend(b).length:0),0);
const mdRch=i=>{const g=mdG();return!mdGot(g[i])&&MDL_LN.some(l=>l.includes(i)&&l.every(k=>k===i||mdGot(g[k])))};
/* とどめの色：[REC.kc の名, 見せる名, 要る列の数, 字の色]。一閃の色そのものは 22-ko.js の KC_PAL */
const MD_KC=[['gold','金',0,'#ffd86a'],['red','紅',1,'#ff7a66'],['blue','蒼',3,'#7cc0ff'],['green','翠',6,'#7ee89a'],['violet','紫',10,'#c89aff'],['rainbow','虹',16,'#ff8a8a']];
const mdKcHave=()=>{const n=mdLnG();return MD_KC.filter(x=>n>=x[2])};
const mdKcNext=()=>{const n=mdLnG();return MD_KC.find(x=>n<x[2])};
const mdKcCur=()=>mdKcHave().find(x=>x[0]===REC.kc)||MD_KC[0];
function mdLnSync(b=mdBi()){if(MDPV)return[];const nw=mdLnPend(b);if(!nw.length)return[];const k0=mdKcHave().length,g=REC.lnG=REC.lnG||{};nw.forEach(j=>{g[mdLnK(b,j)]=1});let oh=null;if(MDB[b].ham)REC.ham=(REC.ham||0)+nw.length;else{REC.ohP=(REC.ohP||0)+nw.length;oh=ohPay()}
 const kc=mdKcHave().slice(k0).map(x=>x[0]);saveRec();if(MENU&&b===mdBi()){MENU.mdLnNew=nw;MENU.mdKcNew=kc;MENU.mdOhNew=oh}return nw}
/* タイトルのクリアチェッカーの★と説明：新しい差分・受け取れるかなづち */
function mdNews(){const a=[],p=mdHamPend();if(lookNew().length)a.push('新しいごほうびがある');if(p)a.push(`そろった列のかなづち${p}本を受け取れる`);return a}
/* 盤の上の2行：取ったマス・かなづち／そろった列・次のとどめの色・リーチ。数は mdFx が演出に合わせて数え上げる */
function mdHead(){const b=mdBi(),h=(REC.ham||0)+(MDPV&&MENU&&MENU.mdPvH||0)/* 試しでは、そろって見せた列の分を足して見せる */,nx=b?null:mdKcNext(),rc=mdG().filter((c,i)=>mdOpen(i)&&mdRch(i)).length;
 return mdTabs()+`<p class="goal">取ったマス <b class="mdn">${mdCount(b)}</b> / 49　${MDB[b].ham?`かなづち <b class="mdh">${h}</b>本`:'かなづちは使えない'}<span class="mdcb" hidden></span>${mdDone(b)&&MDB[b].pic?`　<span class="mdpt">絵「${MDB[b].pic.t}」</span>`:''}${MDPV?'　<span class="mdpv">演出の試し（記録は変わらない）</span>':''}</p>`+
 `<p class="mdln">そろった列 <b class="mdl">${mdLnDone().length}</b> / 16${b?(MDB[b].ham?'　列がそろうと かなづち+1':`　列がそろうと、かなづちで読みそこねたおはなしが1行開く${REC.ohP?`（とっておき ${REC.ohP}）`:''}`):nx?`　あと${nx[2]-mdLnG()}列で とどめの色「${nx[1]}」`:'　とどめの色をぜんぶ取った'}${rc?`　<span class="mdrc">リーチ ${rc}</span>`:''}</p>`}
/* マスでできることの1行（T373） */
function mdAx(i){const ch=mdChOf(i),h=mdCanHam(i),ok=ch&&ch.ok;if(ok||h)return`　A で${ok?'挑む：'+ch.s:''}${ok&&h?'・':''}${h?`かなづち（残り${REC.ham}本）`:''}`;return ch?'　'+ch.s:''}
function mdHint(i){const c=mdG()[i],m=MDL[c],rw=mdRw(c),lv=mdLv(i);if(!lv)return MDB[mdBi()].hd.includes(c)&&mdNb(i,mdG())?'かくれたマス　となりをうめても見えない。取ったときに条件が出る':'まだ見えない　となりのマスをうめると、手がかりが見える';
 if(lv<1&&!mdGot(c)){const t=mdHt(c);return`手がかり：${t[0]}　${t[1]}　となりをもう1つうめると、条件が見える`+(rw?'　★ごほうびのマス':'')+mdAx(i)}
 if(mdGot(c))return(mdHam(c)?'かなづちで割った　':'取った！　')+m[1]()+(rw?`　★ごほうび：${rw}${MDL_REW[c]?'（下の「すがた」で着られる）':MDL_RW2[c]?'（れんしゅうで選べる）':''}`:'')+(OHQ[c]&&!mdHam(c)?'　おはなしが1行開いた（れんしゅうの敵えらびで読める）':'');
 const hm=rw&&(REC.ham||0)>0?'　ごほうびのマスは、かなづちで割れない':mdAx(i);
 return m[1]()+(m[3]?`（${m[3]()}）`:'')+(rw?`　★ごほうび：${rw}`:'')+(mdRch(i)?'　あと1マスで列がそろう（かなづち+1）':'')+hm}
function mdHamUse(i){const c=mdG()[i];MENU.ham=null;REC.ham--;(REC.hamd=REC.hamd||{})[c]=1;mdLnSync(mdBi())/* T325：割ってそろった列のかなづちも、ここで受け取る */;ohPay()/* 3枚目のとっておき（T378） */;REC.mdSn=mdState();saveRec();MENU.mdHam=i/* T323：割るときは mdFx がゆれ・かけら・はんこを出す */}
function medalItems(){return[...mdG().map((c,i)=>({sq:c,i,h:mdHint(i),a:()=>mdSqaOpen(i)||tone(mdGot(c)?1400:mdLv(i)>=1?1000:mdLv(i)?800:300,.04,'square',.04)})),/* すがた（T315）：着るものはどれもこの盤のごほうびなので、入口をタイトルからここへ移した。もどるとこの盤へ帰る */
 ...(lookAny()||mdKcHave().length>1?[{l:lookNew().length||mdKcHave().length>(REC.kcSeen||1)?'すがた（新しいごほうび）':'すがた',h:'取った盾・羽根・マントを着るか外すか、とどめの色をえらぶ',a:()=>{openPage('look');lookSeenAll()}}]:[]),
 {l:'もどる',h:'ひとつ前の画面へ',a:()=>menuBack()},
 /* 盤の切りかえ（T371）：盤の上の「一・二・三」。中身のある盤が2枚になるまで出さない。開いていない盤は、押すと開き方を出す */
 ...(mdBds().length>1?mdBds().map(b=>({bd:b,l:`${MDB_K[b]} ${MDB[b].n}`,h:MDB[b].open()?`${MDB_K[b]}の盤「${MDB[b].n}」　取ったマス ${mdCount(b)} / 49`:`${MDB_K[b]}の盤はまだ開いていない　${MDB[b].how}`,a:()=>mdSwitch(b)})):[])]}
function mdSwitch(b){if(!MDB[b].open()){tone(300,.05,'square',.05);return}if(b===mdBi()){tone(1000,.04,'square',.04);return}
 MENU.mdb=b;REC.mdB=b;MENU.mdCas=0;MENU.ham=null;MENU.sqa=null;MENU.mdQ=null;mdFxStop();mdLnSync(b);REC.mdSn=Object.assign(REC.mdSn||{},mdState());saveRec();SFX.full()}
/* 盤の上の「一・二・三」の札。押すと切りかえる（data-i は medalItems の並びの番号） */
function mdTabs(){const it=MENU?medalItems():[],t=it.map((x,i)=>[x,i]).filter(([x])=>x.bd!=null);if(!t.length)return'';
 return'<div class="mdtabs" role="tablist">'+t.map(([x,i])=>`<button class="mdtab${x.bd===mdBi()?' cur':''}${MDB[x.bd].open()?'':' lock'}${MENU.sel===i?' on':''}" data-i="${i}" role="tab" aria-selected="${x.bd===mdBi()}">${esc(MDB[x.bd].open()?x.l:MDB_K[x.bd]+' ？？？')}${MDB[x.bd].open()&&mdLnPend(x.bd).length?'★':''}</button>`).join('')+'</div>'}
/* 盤の中の動き：←→で1マス（段の中で回る）、↑↓で1段。いちばん下の下は盤の下の行（すがた・もどる）、いちばん上の上は「もどる」 */
function medalMove(d){if(MENU.sqa)return mdSqaMove(d);MENU.ham=null;const s=MENU.sel,it=medalItems(),L=it.length,T0=it.findIndex(x=>x.bd!=null),E=T0<0?L:T0/* 盤の下の行の終わり（そのあとは盤の札） */,cur=T0<0?-1:T0+it.slice(T0).findIndex(x=>x.bd===mdBi());let n;
 if(T0>=0&&s>=T0)n=Math.abs(d)===1?T0+((s-T0)+d+(L-T0))%(L-T0)/* 札の行：←→で札を移る */:d>0?3:E-1;
 else if(s>=49){const u=d<0;n=u?(s>49?s-1:45):(s<E-1?s+1:cur>=0?cur:3)}/* 盤の下の行（すがた・もどる）は上下にたどる（T315）。いちばん下の下は盤の札（T371） */else if(Math.abs(d)===1)n=(s/7|0)*7+((s%7)+d+7)%7;else{n=s+d;if(n<0)n=cur>=0?cur:49;else if(n>=49)n=49}MENU.sel=n;tone(1200,.03,'square',.04)}
/* 取ったマスの絵：組ごとの小さな紋（8×8）。覚悟＝盾、ボス＝冠、中ボス＝角、モブ＝スライム、技＝剣、そのほか＝星 */
const MD_ICON={K:['.######.','#......#','#..##..#','#.####.#','#..##..#','.#....#.','..#..#..','...##...','#e8c040'],
 B:['........','#..##..#','#..##..#','##.##.##','########','########','.######.','........','#ff8a6a'],
 M:['#......#','##....##','.######.','.#.##.#.','.######.','..####..','..#..#..','........','#c89aff'],
 N:['........','...##...','..####..','.##..##.','.######.','########','########','........','#8fe07a'],
 W:['.......#','......#.','.....#..','....#...','#..#....','.##.....','.##.....','#..#....','#9fe8ff'],
 /* 道場（2枚目の 2D。T374）＝交えた二本の剣 */
 D:['#......#','.#....#.','..#..#..','...##...','...##...','..#..#..','##....##','##....##','#ffb36a'],
 O:['...##...','...##...','########','.######.','..####..','..#..#..','.#....#.','........','#fff3b0']};
const MD_URL={};
function mdIcon(c){const g=mdKd(c);if(MD_URL[g])return MD_URL[g];const b=MD_ICON[g],cv2=document.createElement('canvas');cv2.width=cv2.height=10;const x=cv2.getContext('2d');
 for(let y=0;y<8;y++)for(let q=0;q<8;q++)if(b[y][q]==='#'){x.fillStyle='#1a0e12';x.fillRect(q+2,y+2,1,1)}
 for(let y=0;y<8;y++)for(let q=0;q<8;q++)if(b[y][q]==='#'){x.fillStyle=b[8];x.fillRect(q+1,y+1,1,1)}
 return MD_URL[g]=cv2.toDataURL()}
function medalGrid(items,sel){const sn=MENU&&MENU.mdSnap,an=MENU&&MENU.mdAn;
 /* T323：取ったマス・見えたマスの演出の順と時刻（ms）をここで決め、MENU.mdQ に積む（mdFx が音・数・粒を合わせて出す）。最初に開いたときだけ、49マスが斜めの波で並ぶ（cas） */
 const cas=!!MENU&&!MENU.mdCas;if(MENU)MENU.mdCas=1;const F=f=>Math.round(f*1000/60),Q=[],ng=[],nf=[];
 if(sn&&an)items.slice(0,49).forEach((it,i)=>{const c=it.sq,got=mdGot(c),lv=mdLv(i);if(lv>(sn[c]||0)&&!an.has(c)){an.add(c);(got?ng:nf).push(i)}});/* an はマスのコードで持つ（盤をまたいでも番号が重ならない。T371） */
 let t=cas?F(P.mdCasStepF*12+P.mdCasF)+220:F(4);ng.forEach((i,n)=>{const c=mdG()[i];Q.push({i,k:'a',t,n,rw:!!mdRw(c),hd:MDB[mdBi()].hd.includes(c)&&!(sn[c]>=1)/* かくれたマスを見つけた（T372） */});t+=Math.max(F(P.mdStampMinF),F(P.mdStampF)*Math.pow(.82,n))+(mdRw(mdG()[i])?F(24):0)});
 if(ng.length)t+=F(14);
 /* 今回そろった縦・横・斜めの列は、はんこのすぐあとに光らせる（山場）。見えたマスの裏返しは最後（次に取れそうなマスを見せて終わる） */
 /* T325：光らせる列は、いま受け取った列（mdLnSync が MENU.mdLnNew に置く）だけ。一度出したら消すので、同じ画面でかなづちを使っても前の列はもう光らない。
    e＝最後の列が光りきる時、かなづちは e のあと1本ずつ数へ飛ぶ。とどめの色が増えたら、そのあと「とどめの色「○」」を出す（kt） */
 const nl=MENU&&MENU.mdLnNew||[],kc=MENU&&MENU.mdKcNew||[];if(MENU){MENU.mdLnNew=null;MENU.mdKcNew=null}const ln=nl.map(j=>MDL_LN[j]);
 if(ln.length){const e=t+(ln.length-1)*F(26)+330,he=e+200+(ln.length-1)*120+520,kt=kc.length?Math.max(e+1450,he+100):0;Q.push({k:'l',t,ln,e,kc,kt});t=kc.length?kt+(kc.length-1)*1150+700:Math.max(he+F(10),t+(ln.length-1)*F(26)+F(56))}
 const fs=nf.length?Math.min(F(P.mdFlipF),Math.round(F(40)/nf.length)):0;nf.forEach((i,n)=>{Q.push({i,k:'f',t:t+n*fs})});if(nf.length)t+=nf.length*fs+F(22);
 if(MENU&&Q.length)MENU.mdQ={q:Q,ng:ng.length,nl:ln.length,end:t};
 const rc=new Set(mdG().map((c,i)=>i).filter(i=>mdOpen(i)&&mdRch(i)));
 const D={};Q.forEach(x=>{if(x.k!=='l')D[x.i]=x});
 return'<div class="mgrid'+(cas?' cas':'')+(mdDone()&&mdPic()?' done':'')+'">'+items.slice(0,49).map((it,i)=>{const c=it.sq,got=mdGot(c),lv=mdLv(i),op=lv>=1,ht=lv===.5,on=i===sel?' on':'',d=D[i];
 /* 前に盤を見たあとで取ったマス・見えたマス（T297）：しるし（nw）をつけ、この画面で一度だけ はんこ（nwa）・裏返し（nwf）の演出を順に出す */
 let nw='';if(sn&&an&&lv>(sn[c]||0)){nw=' nw';if(d)nw+=d.k==='a'?' nwa':' nwf'}
 const st=` style="--cd:${((i%7)+(i/7|0))*F(P.mdCasStepF)}ms${d?`;animation-delay:${d.t}ms`:''}${got?mdPcSt(i,c):''}"`,pc=got&&mdPic()?' pc':'';
 const t=ht?mdHt(c):null;
 return`<button class="mc${got?' got'+pc:op?' open':ht?' hint':' hid'}${rc.has(i)?' rch':''}${mdRw(c)?' rw':''}${got&&mdHam(c)?' hm':''}${nw}${on}"${st} data-i="${i}" aria-label="${esc(op?MDL[c][1]():ht?`手がかり ${t[0]} ${t[1]}`:'まだ見えないマス')}">${got?`<img src="${mdIcon(c)}" alt="">`:op?mdLabel(mdV(MDL[c][0])):ht?`<img class="hk" src="${mdIcon(c)}" alt="">`+mdLabel(t[1]):'？'}</button>`}).join('')+mdSqaHtml()+'</div>'}
/* T323 クリアチェッカーの演出（2026-12-17 Ibuki「もっとドパガキ仕様に」）：はんこが落ちるたびに音を一段上げ、数を一つ増やし、+1 と粒を出し、盤をゆらす。
   そろった列は端から光らせ「ライン！」。押せば飛ばす（mdFxSkip）。音は 02-sfx.js に足さず、tone と今ある SFX だけで鳴らす（BGM の作業とファイルを分ける） */
const MD_HIT=290;/* はんこが盤に当たる時（.mc.nwa の 420ms の 69%） */
const MD_SC=[523,587,659,698,784,880,988,1047,1175,1319,1397,1568];
function mdFx(ov){const Q=MENU&&MENU.mdQ;if(!Q)return;MENU.mdQ=null;mdFxStop();const g=ov.querySelector('.mgrid'),cn=ov.querySelector('.mdn');if(!g)return;
 const T=MENU.mdT=[],at=(ms,f)=>T.push(setTimeout(()=>{if(MENU&&MENU.mdT===T)f()},ms)),sq=i=>g.querySelector(`.mc[data-i="${i}"]`);let n0=mdCount(mdBi())-Q.ng;if(cn&&Q.ng)cn.textContent=n0;
 const hn=ov.querySelector('.mdh'),le=ov.querySelector('.mdl'),h1=hn?+hn.textContent:0,l1=le?+le.textContent:0;let h0=h1-Q.nl,l0=l1-Q.nl;MENU.mdFin=[h1,l1];if(Q.nl){if(hn)hn.textContent=h0;if(le)le.textContent=l0}
 const hit=MENU.mdHam;MENU.mdHam=null;const oh=MENU.mdOhNew;MENU.mdOhNew=null;
 for(const x of Q.q){
  if(x.k==='a')at(x.t+MD_HIT,()=>{const e=sq(x.i);n0++;if(cn){cn.textContent=n0;mdBump(cn)}
   tone(MD_SC[Math.min(MD_SC.length-1,x.n)],.09,'square',.07);tone(170,.09,'triangle',.1,60);if(x.rw||x.hd){SFX.gong(3);SFX.praise(4)}if(x.hd)mdBanner(g,'かくれたマス！','#c9a8ff',mdV(MDL[mdG()[x.i]][0]));if(hit===x.i)SFX.rock();
   if(!RM){mdShake(g,x.rw||hit===x.i?2:1);if(e){mdBurst(g,e,x.rw?18:10,x.rw);mdPop(g,e,x.rw?'ごほうび！':'+1',x.rw)}if(hit===x.i&&e)mdBurst(g,e,12,false,1)}
   if(x.n>=1){const cb=ov.querySelector('.mdcb');if(cb){cb.textContent=`×${x.n+1} 連続！`;cb.hidden=false;mdBump(cb)}}});
  else if(x.k==='f'){const fi=Q.q.filter(y=>y.k==='f').indexOf(x);if(fi<10)at(x.t+90,()=>tone(1500+fi*60,.035,'square',.035))}
  else if(x.k==='l')x.ln.forEach((l,j)=>{l.forEach((i,m)=>at(x.t+j*F_(26)+m*45,()=>{const e=sq(i);if(e){e.classList.remove('ln');void e.offsetWidth;e.classList.add('ln')}tone(880+m*90+j*40,.05,'square',.05);if(m===6&&le){le.textContent=++l0;mdBump(le)}}));
   /* T325：列ごとに、端のマスから「かなづち+1」とかなづちが上の数へ飛び、着いたら数が一つ増える */
   at(x.e+200+j*120,()=>{const e=sq(l[6]);tone(1175+j*60,.05,'square',.05);if(e){if(oh){mdPop(g,e,j<oh.length?'おはなし+1':'とっておき+1',1)}else{mdPop(g,e,'かなづち+1',1);if(!RM)mdFly(g,e,hn)}}});
   at(x.e+200+j*120+520,()=>{if(hn&&!oh){hn.textContent=++h0;mdBump(hn)}tone(1568,.06,'square',.06);tone(2093,.09,'triangle',.04)});
   if(j===x.ln.length-1)at(x.t+j*F_(26)+330,()=>{SFX.praise(4);SFX.gong(2);if(!RM){mdShake(g,2);for(const i of l.filter((_,m)=>m%2===0)){const e=sq(i);if(e)mdBurst(g,e,8,true)}}mdBanner(g,x.ln.length>2?`${x.ln.length}ライン！`:x.ln.length>1?'ダブルライン！':'ライン！')})});
  if(x.k==='l')x.kc.forEach((k,m)=>at(x.kt+m*1150,()=>{const c=MD_KC.find(y=>y[0]===k);SFX.gong(4);SFX.praise(4);if(!RM)mdShake(g,2);mdBanner(g,`とどめの色「${c[1]}」`,c[3],'すがたで えらべる',k==='rainbow')}))}
 at(Q.end+F_(40),()=>mdFxStop())}
const F_=f=>Math.round(f*1000/60);
function mdFxStop(){if(!MENU||!MENU.mdT)return false;MENU.mdT.forEach(clearTimeout);MENU.mdT=null;return true}
/* 押したら演出を飛ばして、いまの盤にする（はんこ・裏返しは止め、数は今の数へ） */
function mdFxSkip(){if(!MENU||!MENU.mdT)return false;mdFxStop();const ov=$('ov'),g=ov&&ov.querySelector('.mgrid');if(g){g.classList.add('fxskip');g.querySelectorAll('.mdfx').forEach(e=>e.remove())}const cn=ov&&ov.querySelector('.mdn');if(cn)cn.textContent=mdCount(mdBi());
 const f=MENU.mdFin,hn=ov&&ov.querySelector('.mdh'),le=ov&&ov.querySelector('.mdl');if(f){if(hn)hn.textContent=f[0];if(le)le.textContent=f[1]}return true}
function mdBump(e){e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}
function mdShake(g,k){g.classList.remove('sh1','sh2');void g.offsetWidth;g.classList.add('sh'+k)}
function mdAt(g,e,cls){const d=document.createElement('i');d.className='mdfx '+cls;d.style.left=(e.offsetLeft+e.offsetWidth/2)+'px';d.style.top=(e.offsetTop+e.offsetHeight/2)+'px';g.appendChild(d);setTimeout(()=>d.remove(),1100);return d}
function mdBurst(g,e,n,gold,rock){const d=mdAt(g,e,'mdb'+(gold?' gd':'')+(rock?' rk':''));d.style.setProperty('--s',e.offsetWidth+'px');for(let k=0;k<n;k++){const p=document.createElement('b'),a=k/n*Math.PI*2+Math.random()*.4,r=.9+Math.random()*.9;p.style.setProperty('--x',(Math.cos(a)*r).toFixed(2));p.style.setProperty('--y',(Math.sin(a)*r).toFixed(2));d.appendChild(p)}}
function mdPop(g,e,s,big){const d=mdAt(g,e,'mdp'+(big?' big':''));d.textContent=s}
function mdBanner(g,s,col,sub,rb){const d=document.createElement('i');d.className='mdfx mdbn'+(sub?' kc':'')+(rb?' rb':'');d.textContent=s;if(col)d.style.color=col;if(sub){const b=document.createElement('small');b.textContent=sub;d.appendChild(b)}g.appendChild(d);setTimeout(()=>d.remove(),1500)}
/* T325 かなづちが列の端から上の数へ飛ぶ（行き先は画面の上での差。測れないときは上へ飛ぶだけ） */
function mdFly(g,e,to){const d=mdAt(g,e,'mdhf'),u=mdHamIcon();if(u){const m=document.createElement('img');m.src=u;m.alt='';d.appendChild(m)}
 if(to&&to.getBoundingClientRect&&e.getBoundingClientRect){const a=e.getBoundingClientRect(),b=to.getBoundingClientRect();d.style.setProperty('--tx',Math.round(b.left+b.width/2-a.left-a.width/2)+'px');d.style.setProperty('--ty',Math.round(b.top+b.height/2-a.top-a.height/2)+'px')}}
let MD_HAMU=null;
function mdHamIcon(){if(MD_HAMU!==null)return MD_HAMU;const cv=document.createElement('canvas');cv.width=cv.height=10;const x=cv.getContext&&cv.getContext('2d');if(!x)return MD_HAMU='';
 ['........','######..','######..','..#.....','..#.....','..#.....','..#.....','........'].forEach((r,y)=>[...r].forEach((ch,q)=>{if(ch==='#'){x.fillStyle=y<3?'#d8d8e4':'#a8703a';x.fillRect(q+1,y+1,1,1)}}));return MD_HAMU=cv.toDataURL()}

/* すがた（T281。2026-12-16 Ibuki「主人公の姿は自由に変えられるようにしよう」「差分を入手すると強制的にその姿になる」）：
   取ったごほうびの差分は、取っただけでは着ない。タイトルのクリアチェッカーのボタンの★で知らせ（T315。前はタイトルに「手に入れた」の行）、すがたの画面で一つずつ着る・外す（REC.lookOn）。
   知らせたものは REC.lookSeen に持ち、すがたの画面を開いたら知らせを消す。まだのものは「？？？」と取り方 */
function mdc0(c){return!!(MDL[c]&&MDL[c][2]&&MDL[c][2]())}
const lookAny=()=>MDL_LOOK.some(([c])=>mdc0(c));
const lookNew=()=>MDL_LOOK.filter(([c,k])=>mdc0(c)&&!(REC.lookSeen||{})[k]).map(([c])=>MDL_REW[c]);
function lookSeenAll(){const s=REC.lookSeen=REC.lookSeen||{};MDL_LOOK.forEach(([c,k])=>{if(mdc0(c))s[k]=1});REC.kcSeen=mdKcHave().length;saveRec()}
function lookItems(){return[...MDL_LOOK.map(([c,k])=>mdc0(c)?{l:MDL_REW[c],h:'押すか ◀▶ で着る・外す　外しても、取ったごほうびは消えない',tg:1,v:()=>(REC.lookOn||{})[k]?'着ている':'着ていない',adj:()=>{const o=REC.lookOn=REC.lookOn||{};if(o[k])delete o[k];else o[k]=1;saveRec()}}:{l:'？？？',h:'クリアチェッカーのごほうび：'+MDL[c][1]()}),
 {l:'ぜんぶ着る',h:'取ったごほうびを全部着る',a:()=>{REC.lookOn={};MDL_LOOK.forEach(([c,k])=>{if(mdc0(c))REC.lookOn[k]=1});saveRec();tone(1300,.04,'square',.05)}},
 {l:'ぜんぶ外す',h:'ふだんの姿にもどす',a:()=>{REC.lookOn={};saveRec();tone(1100,.04,'square',.05)}},
 /* T325 とどめの色：クリアチェッカーでそろえた列の数で増える。押すか ◀▶ で、取った色を順に */
 mdKcHave().length>1?{l:'とどめの色',h:'ボスにとどめを刺したときの一閃の色　押すか ◀▶ でえらぶ（見た目だけ）',tg:1,v:()=>mdKcCur()[1],adj:d=>{const a=mdKcHave(),i=a.indexOf(mdKcCur());REC.kc=a[(i+(d<0?a.length-1:1))%a.length][0];saveRec()}}:{l:'？？？',h:'とどめの色：クリアチェッカーで縦・横・斜めの列を1つそろえると、ボスへのとどめの一閃の色が変えられる'},
 {l:'もどる',h:'ひとつ前の画面へ',a:()=>menuBack()}]}
/* すがたの見本（T287。2026-12-16 Ibuki「着るはずすを選ぶ時に　その画面の中でどのように変化するか見えた方がいい」）：
   左は「いまの姿」、右はえらんでいる行を押したときの姿（着ると・外すと・ぜんぶ着ると・ぜんぶ外すと）。まだの差分は見せない */
function lookWorn(){const on=REC.lookOn||{},o={};MDL_LOOK.forEach(([c,k])=>{o[k]=mdc0(c)&&!!on[k]?1:0});return o}
function lookPv(sel){const now=lookWorn(),it=MDL_LOOK[sel];let nx=null,cap='';
 if(it&&mdc0(it[0])){nx=Object.assign({},now);nx[it[1]]=now[it[1]]?0:1;cap=now[it[1]]?'外すと':'着ると'}
 else if(sel===MDL_LOOK.length){nx={};MDL_LOOK.forEach(([c,k])=>{nx[k]=mdc0(c)?1:0});cap='ぜんぶ着ると'}
 else if(sel===MDL_LOOK.length+1){nx={};cap='ぜんぶ外すと'}
 return{now,nx,cap}}
function lookHtml(sel){if(sel===MDL_LOOK.length+2&&mdKcHave().length>1)return`<div class="lookpv"><figure><canvas data-kc="1" width="64" height="60"></canvas><figcaption>とどめの一閃「${mdKcCur()[1]}」</figcaption></figure></div>`;const v=lookPv(sel);return`<div class="lookpv"><figure><canvas data-lk="now" width="64" height="60"></canvas><figcaption>いまの姿</figcaption></figure>${v.nx?`<span class="lkar" aria-hidden="true">▶</span><figure><canvas data-lk="nx" width="64" height="60"></canvas><figcaption>${v.cap}</figcaption></figure>`:''}</div>`}
function lookPaint(root,sel){const kv=root.querySelector('canvas[data-kc]');if(kv&&typeof kcSwatch==='function')kcSwatch(kv.getContext('2d'),mdKcCur()[0]);if(typeof HERO==='undefined'||!HERO.look)return;const v=lookPv(sel);for(const c of root.querySelectorAll('canvas[data-lk]')){const hv=c.dataset.lk==='now'?v.now:v.nx;if(!hv)continue;const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.drawImage(HERO.look(hv),0,0)}}

/* マスの短い名の折り方（T293。2026-12-16 画面まわりの点検）：言葉の切れ目で行を分け、いちばん長い行と行の数から字の大きさを決める。
   幅390pxのスマホではマスの中が約42px・12pxの字で1行3字ほどなので、word-break:break-all だと「くらや／みのま／ほう」のように言葉の途中で折れていた */
const MDL_BR={'やり直しなし':['やり直し','なし'],'くらやみのまほう':['くらやみ','の','まほう'],'打ち合い':['打ち','合い'],'第二形態':['第二','形態'],'溜め突進':['溜め','突進'],'居合返し':['居合','返し'],
 '赤い大岩':['赤い','大岩'],'黒い門番':['黒い','門番'],'盾くずし':['盾','くずし'],'金スライム':['金','スライム'],'毒なし':['毒','なし'],'投げ返し':['投げ','返し'],'ガードなし':['ガード','なし'],
 'みんなに会う':['みんなに','会う'],'赤い騎士':['赤い','騎士'],'重い一撃':['重い','一撃'],'門番の二連':['門番の','二連'],'巨人の拳':['巨人の','拳']};
function mdLines(s){s=String(s);if(MDL_BR[s])return MDL_BR[s];if([...s].length<=3)return[s];
 const m=s.match(/^(.+?)(\d+S?|[SA])$/);if(m)return[...mdLines(m[1]),m[2]];
 const k=s.indexOf('の');if(k>0&&k<s.length-1)return[s.slice(0,k+1),s.slice(k+1)];return[s]}
const mdW=t=>[...t].reduce((a,ch)=>a+(ch.charCodeAt(0)<128?.6:1),0);
function mdLabel(s){const ls=mdLines(s),L=Math.max(1,...ls.map(mdW));return`<span class="mt" style="--l:${+L.toFixed(1)};--n:${ls.length}">${ls.map(esc).join('<br>')}</span>`}

/* 新しく取ったマスを見せる（T297）：REC.mdSn に、前に盤を見たときのマスの様子（2 取った・1 見えた）を持つ。盤を開いたときに写しをとって MENU.mdSnap にし、すぐ今の様子に書きかえる */
function mdState(){const o={};MDB.forEach((B,b)=>B.g.forEach((c,i)=>{const s=mdLv(i,b);if(s)o[c]=s}));return o}/* どの盤のマスも（T371） */
/* T324：開発者ページの「クリアチェッカーの演出を試す」。k：'3' 3マス／'line' 1列そろう（ごほうびのマス入り）／'two' 2列そろう。
   選んだマスは、前に見た盤では「見えた」、いまは「取った」として盤を開く。もう取ってあるマスも、もう一度はんこを押して見せる */
function mdPreview(k){MDPV=null;const snap=mdState(),pv=new Set(),rw=MDL_GRID.findIndex(c=>MDL_REW[c]);
 const pick=k==='3'?[16,17,18]:k==='two'?[21,22,23,24,25,26,27,3,10,17,31,38,45,rw]:[21,22,23,24,25,26,27,rw];
 pick.forEach(i=>{const c=MDL_GRID[i];if(!mdGot(c))pv.add(c);snap[c]=1});
 MDPV=pv;openMenu('medal');MENU.mdb=0;MENU.sel=21;MENU.mdSnap=snap;MENU.mdAn=new Set();MENU.mdPv=1;
 /* T325：選んだマスでそろう列を「受け取った」ように見せ、次のとどめの色（ぜんぶ取っていれば虹）も出す。記録には書かない */
 MENU.mdLnNew=mdLnDone().filter(j=>MDL_LN[j].some(i=>pv.has(MDL_GRID[i])||snap[MDL_GRID[i]]<2));MENU.mdKcNew=MENU.mdLnNew.length?[(mdKcNext()||MD_KC[MD_KC.length-1])[0]]:[];MENU.mdPvH=MENU.mdLnNew.length}
/* 盤を開く：前に見た盤（REC.mdB）から。その盤が開いていない・中身がないときは1枚目 */
function mdOpenPage(){const b=REC.mdB|0;MENU.mdb=MDB[b]&&MDB[b].g.length&&MDB[b].open()?b:0;MENU.mdSnap=REC.mdSn||mdState();MENU.mdAn=new Set();mdLnSync(MENU.mdb);REC.mdSn=mdState();saveRec()}
