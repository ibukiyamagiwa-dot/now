// 試聴のページだけで読む、前の版の曲（T342 の前）。直した曲を「前」と「後」で聞き比べるため。本編は読まない。
// 曲の名前の頭に「前:」をつけて登録する。次に曲を直すときは、その直す前の版でここを書きかえる（古い版はためない）。
(function(){
MZ.song('前:gate',o=>({title:o.k?'黒い門番':'関所の門番',bpm:o.k?110:120,tr:{ld:{i:o.k?'saw':'shaku',st:'mel',p:0,v:o.k?.9:.85},ct:{i:'strL',st:'mel',p:-.3,v:.6},
 kt:{i:'koto',st:'acc',p:.35},pd:{i:o.k?'choir':'pad',st:'acc'},bs:{i:o.k?'bassS':'bass',st:'acc'},tb:{i:'tbell',st:'acc',p:-.1},tk:{i:'taiko',st:'perc'},dr:{i:'drums',st:'perc',v:2.5}},
 duck:{mel:[.2,0],acc:[.65,.3],perc:[.6,.35]},hb:1,ral:62,gain:.95,rev:o.k?1.4:1.1}),(B,o)=>{const k=o.k?1:0,lo=k?-12:0;
 const I=B.sec(2,'名のり').ch('D5 D5');I.notes('tb','d3:16 | r:16');I.notes('dr','X:4 r:8 X:2 X:2 | X:16');I.notes('tk','r:16 | d2:4 r:4 d2:2 d2:2 d2:4');I.pad('pd',{lo:50,n:2,v:.8});
 const CA='D5 Gm:8 Dsus4:8 Ebmaj7 D5 Dsus4 Gm Ebmaj7:8 Gm:4 D5:4 D5';
 const MA='d5:6 eb5:2 d5:4 a4:4 | bb4:4 a4:2 g4:2 a4:8 | g4:4 bb4:4 eb5:4 d5:4 | d5:16 | a5:6 bb5:2 a5:4 g5:4 | bb5:4 a5:2 g5:2 d5:8 | eb5:6 d5:2 bb4:4 a4:4 | d5:12 r:4';
 const tkA=k?'d2:4 r:2 d2:2 a2:4 d2:4':'d2:4 r:4 d2:2 r:2 d2:4';
 const A=B.sec(8,'A').ch(CA).notes('ld',MA,{tp:lo});A.arp('kt',[0,1,2,3,2,1,0,1],{st:2,lo:62,v:.8});A.pad('pd',{lo:50,v:.7});A.bass('bs','R:6 R:2 r:4 R:4');
 A.drum('tk',tkA,{v:.9});A.drum('dr','X:4 r:12',{v:.6});if(k)A.notes('tb','d3:16 | r:16 | r:16 | r:16 | d3:16 | r:16 | r:16 | r:16');
 const CB='Gm:8 Dsus4:8 Eb Gm Ebmaj7 Bb Eb Dsus4 D5';
 const MB='g5:8 a5:8 | bb5:12 a5:4 | g5:4 a5:4 bb5:4 d6:4 | eb6:12 d6:4 | d6:8 bb5:8 | g5:8 eb5:8 | a5:8 g5:8 | a5:16';
 const Bs=B.sec(8,'B').ch(CB).notes('ld',MB,{tp:lo}).notes('ct','d5:16 | g4:16 | d5:16 | bb4:16 | f4:16 | g4:16 | d4:16 | d4:16',{tp:k?-12:0});
 Bs.arp('kt',[0,1,2,4,2,1],{st:1,lo:62,v:.6});Bs.pad('pd',{lo:50,v:.8});Bs.bass('bs','R:2 R:2 r:2 R:2 8:2 R:2 r:2 R:2');
 Bs.drum('tk','d2:2 d2:2 r:2 a2:2 d2:4 a2:2 a2:2',{v:.9,fill:'d2:2 d2:2 d2:2 d2:2 a2:1 a2:1 a2:1 a2:1 d2:2 d2:2'});Bs.drum('dr','X:4 r:4 X:2 r:6',{v:.5});
 /* 構え：旋律を止め、鐘と太鼓の間だけになる。門の動機を琴が低く2回。そこから頭へ斬りこむ */
 const C=B.sec(4,'構え').ch('D5 Eb D5 Eb');C.notes('tb','d3:16 | eb3:16 | d3:16 | r:16');C.pad('pd',{lo:50,n:2,v:.9});
 C.notes('kt','d4:4 eb4:4 d4:8 | r:16 | d4:4 eb4:4 d4:8 | r:8 a4:2 bb4:2 a4:2 eb5:2',{v:1.1});
 C.drum('tk','d2:4 r:12',{v:1,fill:'d2:2 r:2 d2:2 r:2 d2:1 d2:1 d2:1 d2:1 a2:2 a2:2'});C.drum('dr','r:16',{fill:'r:12 X:2 X:2'});
 B.intro([I]);B.loop([A,Bs,A,C])});
MZ.song('前:dragon',o=>({title:o.h?'三つ首の竜':'くらやみの竜',bpm:o.h?98:90,bar:12,tr:{ld:{i:'brass',st:'mel',p:0,v:2.4},l2:{i:'brass',st:'mel',p:-.35,v:1.5},l3:{i:'saw',st:'mel',p:.35,v:.75},
 ch:{i:'choir',st:'acc'},tr:{i:'trem',st:'acc',p:.25,v:1.6},bs:{i:'bassS',st:'acc'},bl:{i:'bassL',st:'acc'},tp:{i:'timp',st:'perc',v:.6},tk:{i:'taiko',st:'perc',v:.75},dr:{i:'drums',st:'perc',v:.45}},
 duck:{mel:[.2,0],acc:[.65,.3],perc:[.6,.35]},hb:1,ral:60,gain:1,rev:1.3}),(B,o)=>{const h=o.h?1:0;
 const I=B.sec(2,'目ざめ').ch('Cm Cm');I.notes('tp','c2:12 | c2:2 c2:2 c2:2 c2:1 c2:1 c2:1 c2:1 c2:2');I.pad('ch',{lo:48,v:.9});I.bass('bl','R:12');
 const CA='Cm Cm Ab Ab Fm Fm G G Cm Cm Ab Bb Eb G/B Cm:6 G:6 Cm';
 const MA='c5:6 g5:6 | f5:2 eb5:2 d5:2 eb5:6 | ab4:6 c5:4 eb5:2 | eb5:12 | f5:6 ab5:6 | g5:2 f5:2 eb5:2 f5:6 | d5:6 b4:6 | g4:12 | c5:6 g5:6 | ab5:2 g5:2 f5:2 g5:6 | c6:6 ab5:6 | bb5:6 d6:6 | eb6:12 | d6:6 b5:6 | c6:6 b5:6 | c6:12';
 const tkA=h?'c2:2 c2:2 c2:2 c2:4 g2:2':'c2:6 c2:4 c2:2';
 const A=B.sec(16,'A').ch(CA).notes('ld',MA,{tp:-12});A.pad('ch',{lo:48,v:.8});A.pad('tr',{lo:55,v:.6,re:2});A.bass('bs',h?'R:2 R:2 R:2 R:2 8:2 R:2':'R:6 R:4 8:2');
 A.drum('tk',tkA,{v:1});A.drum('dr',h?'K:2 K:2 K:2 S:4 K:2':'K:6 S:6',{v:.7});A.notes('tp','c2:12 | r:12 | r:12 | r:12 | f2:12 | r:12 | g2:12 | g2:2 g2:2 g2:2 g2:2 g2:2 g2:2 | c2:12 | r:12 | r:12 | r:12 | eb2:12 | r:12 | g2:12 | c2:12');
 if(h){A.harm('ld','l2',{v:.9});A.notes('l3','r:12 | f5:2 eb5:2 d5:2 eb5:6 | r:12 | eb5:12 | r:12 | g5:2 f5:2 eb5:2 f5:6 | r:12 | g5:12 | r:12 | ab5:2 g5:2 f5:2 g5:6 | r:12 | bb5:6 d6:6 | r:12 | d6:6 b5:6 | r:12 | c6:12')}
 /* 闇へ沈む8小節：チェロのような低い弦が歌い、和音がレ♭へ落ちる。太鼓は休む */
 const Bs=B.sec(8,'B').ch('Ab Ab Fm Fm Dbmaj7 Dbmaj7 G7 G7').notes('ld','ab3:6 c4:6 | eb4:12 | f4:6 ab4:6 | c5:12 | db5:6 c5:6 | ab4:12 | g4:6 b4:6 | d5:6 f5:6',{v:.8});
 Bs.pad('ch',{lo:48,v:1.1});Bs.bass('bl','R:12');Bs.drum('tk','c2:12',{v:.6,skip:[1,3,5]});Bs.notes('tp','r:12 | r:12 | r:12 | r:12 | r:12 | r:12 | g2:12 | g2:1 g2:1 g2:1 g2:1 g2:1 g2:1 g2:1 g2:1 g2:1 g2:1 g2:1 g2:1');
 if(h)Bs.harm('ld','l3',{up:1,v:.7});
 /* 咆える前：低音と太鼓が詰めていき、頭のハ短調へ */
 const C=B.sec(4,'咆える前').ch('Cm Cm Ab G');C.pad('ch',{lo:48,v:1});C.pad('tr',{lo:55,v:.8,re:1});C.bass('bs','R:2 R:2 R:2 R:2 R:2 R:2');
 C.drum('tk','c2:6 c2:6',{v:1,fill:'c2:2 c2:2 c2:2 g2:1 g2:1 g2:1 g2:1 g2:1 g2:1'});C.drum('dr','K:6 S:6',{v:.7,fill:'S:2 S:2 S:2 S:1 S:1 S:1 S:1 C:2'});
 B.intro([I]);B.loop([A,Bs,C])});
})();
