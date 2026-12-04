/* ===== パラメーター表（仕様書の【】名＝そのままキー） ===== */
const DEF=[
 {k:'parryF',n:'【パリィの受付フレーム】',v:6,min:1,max:20,step:1,u:'F',g:'main'},
 {k:'justMul',n:'【ジャスト回避の受付倍率】',v:2,min:1,max:4,step:.5,u:'×',g:'main'},
 {k:'guardF',n:'【ガードの受付フレーム】',v:30,min:8,max:60,step:1,u:'F',g:'main'},
 {k:'cueF',n:'【予兆から着弾までのフレーム】',v:28,min:10,max:60,step:1,u:'F',g:'main'},
 {k:'stopParryF',n:'【パリィ時のヒットストップフレーム】',v:12,min:0,max:30,step:1,u:'F',g:'main'},
 {k:'shake',n:'【画面振動の強さ】',v:10,min:0,max:30,step:1,u:'',g:'main'},
 {k:'counterMul',n:'【反撃の倍率】',v:1.5,min:0,max:4,step:.1,u:'×',g:'main'},
 {k:'golemBeatF',n:'【岩の巨人：ゴンの間隔フレーム】',v:13,min:4,max:16,step:1,u:'F',g:'adv'},
 {k:'earlyLockF',n:'【早押しの硬直フレーム】',v:24,min:0,max:60,step:1,u:'F',g:'adv'},
 {k:'stopHitF',n:'【被弾時のヒットストップフレーム】',v:6,min:0,max:30,step:1,u:'F',g:'adv'},
 /* 画面振動（名前の頭は shake…）：どの敵とも毎回起きる手応えだけ外に出す。【画面振動の強さ】に対する倍率なので、全体を変えても出来事どうしの強さの関係は変わらない。ボスごとの演出の揺れは、それぞれのファイルに置く */
 {k:'shakeParryMul',n:'【パリィの画面振動】（画面振動の強さに対する倍率）',v:1.6,min:0,max:4,step:.1,u:'×',g:'adv'},
 {k:'shakeCounterMul',n:'【居合返し・見切り返しの画面振動】（画面振動の強さに対する倍率）',v:2.2,min:0,max:4,step:.1,u:'×',g:'adv'},
 {k:'shakeHitMul',n:'【被弾の画面振動】（画面振動の強さに対する倍率）',v:1,min:0,max:4,step:.1,u:'×',g:'adv'},
 {k:'shakeGuardMul',n:'【ガードの画面振動】（画面振動の強さに対する倍率）',v:0.5,min:0,max:4,step:.1,u:'×',g:'adv'},
 {k:'shakeHit1Mul',n:'【通常の一撃の画面振動】（画面振動の強さに対する倍率）',v:0.4,min:0,max:4,step:.1,u:'×',g:'adv'},
 {k:'shakeChaseMul',n:'【追撃の画面振動】（画面振動の強さに対する倍率）',v:0.9,min:0,max:4,step:.1,u:'×',g:'adv'},
 {k:'shakeCritMul',n:'【重い一撃の画面振動】（画面振動の強さに対する倍率）',v:1.6,min:0,max:4,step:.1,u:'×',g:'adv'},
 {k:'shakeMag1Mul',n:'【まほう ほのお（1段）の画面振動】（画面振動の強さに対する倍率）',v:0.7,min:0,max:4,step:.1,u:'×',g:'adv'},
 {k:'shakeMag2Mul',n:'【まほう かみなり（2段）の画面振動】（画面振動の強さに対する倍率）',v:1.1,min:0,max:4,step:.1,u:'×',g:'adv'},
 {k:'shakeMag3Mul',n:'【まほう ひかり（3段）の画面振動】（画面振動の強さに対する倍率）',v:1.8,min:0,max:4,step:.1,u:'×',g:'adv'},
 {k:'shakeDeflectMul',n:'【受け流されたときの画面振動】（画面振動の強さに対する倍率）',v:0.6,min:0,max:4,step:.1,u:'×',g:'adv'},
 /* 見た目（敵ごと）：幽霊は「見えにくい敵」。待機中は半透明で、ゆっくり濃くなったり薄くなったりする（光る動きにしない） */
 {k:'ghostIdleA',n:'【幽霊の待機中の不透明度】',v:.32,min:0,max:1,step:.02,u:'',g:'adv'},
 {k:'ghostIdleSwayA',n:'【幽霊の待機中の不透明度のゆれ幅】',v:.08,min:0,max:.3,step:.01,u:'',g:'adv'},
 {k:'ghostHurtA',n:'【幽霊がやられたときの不透明度】',v:.9,min:0,max:1,step:.05,u:'',g:'adv'},
 /* ヒットストップ（名前の頭は stop…）。ここより下は、コードに直書きだったものを外へ出した。初期値は前と同じ */
 {k:'stopMag1F',n:'【まほうのヒットストップフレーム】ほのお（1段）',v:6,min:0,max:40,step:1,u:'F',g:'adv'},
 {k:'stopMag2F',n:'【まほうのヒットストップフレーム】かみなり（2段）',v:10,min:0,max:40,step:1,u:'F',g:'adv'},
 {k:'stopMag3F',n:'【まほうのヒットストップフレーム】ひかり（3段）',v:18,min:0,max:40,step:1,u:'F',g:'adv'},
 {k:'stopThrowF',n:'【投げ返しのヒットストップフレーム】（1個ごと）',v:3,min:0,max:20,step:1,u:'F',g:'adv'},
 {k:'stopDeflectF',n:'【受け流されたときのヒットストップフレーム】',v:8,min:0,max:30,step:1,u:'F',g:'adv'},
 {k:'stopCounterAddF',n:'【居合返し・見切り返しで足すヒットストップフレーム】（パリィ時に足す）',v:18,min:0,max:60,step:1,u:'F',g:'adv'},
 {k:'stopRedAddF',n:'【赤い一撃をパリィしたときに足すヒットストップフレーム】',v:6,min:0,max:30,step:1,u:'F',g:'adv'},
 {k:'stopJustMul',n:'【ジャスト回避のヒットストップ倍率】（パリィ時に対して）',v:.33,min:0,max:1,step:.01,u:'×',g:'adv'},
 {k:'stopGuardF',n:'【ガードのヒットストップフレーム】',v:3,min:0,max:20,step:1,u:'F',g:'adv'},
 {k:'stopRhythmMaxF',n:'【拍の連撃の途中のヒットストップの上限フレーム】',v:6,min:0,max:20,step:1,u:'F',g:'adv'},
 {k:'stopKoQuietF',n:'【打ち返しで倒したときのヒットストップフレーム】',v:14,min:0,max:60,step:1,u:'F',g:'adv'},
 {k:'stopKoMidMul',n:'【中ボスのとどめのヒットストップ倍率】（とどめに対して）',v:1.3,min:.5,max:3,step:.1,u:'×',g:'adv'},
 {k:'stopKoParryMul',n:'【返し斬りのとどめのヒットストップ倍率】（とどめに対して）',v:.6,min:.1,max:2,step:.1,u:'×',g:'adv'},
 {k:'guardDmgMul',n:'【ガード時の被ダメージ倍率】',v:.5,min:0,max:1,step:.05,u:'×',g:'adv'},
 {k:'potCap',n:'【薬の所持上限】',v:3,min:1,max:9,step:1,u:'',g:'adv'},
 {k:'winHeal',n:'【勝利後のHP回復量】',v:0,old:[30],min:0,max:100,step:5,u:'',g:'adv'},
 {k:'retryHp',n:'【やり直し時の最低HP】',v:40,min:1,max:100,step:5,u:'',g:'adv'},
 {k:'breakNeed',n:'【ブレイクに必要なパリィ回数】',v:4,old:[3],min:1,max:10,step:1,u:'回',g:'adv'},
 {k:'breakMul',n:'【ブレイク中の与ダメージ倍率】',v:1.5,old:[2],min:1,max:4,step:.1,u:'×',g:'adv'},
 {k:'enemyAtkMul',n:'【敵の攻撃力倍率】',v:1,min:.2,max:3,step:.1,u:'×',g:'adv'},
 {k:'heroAtk',n:'【たたかうの攻撃力】',v:12,min:1,max:60,step:1,u:'',g:'adv'},
 {k:'mkParry',n:'【パリィの見切り獲得量】',v:50,min:0,max:100,step:5,u:'',g:'gauge'},
 {k:'mkJust',n:'【ジャストの見切り獲得量】',v:25,min:0,max:100,step:5,u:'',g:'gauge'},
 {k:'mkHit',n:'【被弾時の見切り減少量】',v:50,min:0,max:100,step:5,u:'',g:'gauge'},
 {k:'magBase',n:'【まほう1段の威力】',v:26,min:1,max:100,step:1,u:'',g:'gauge'},
 {k:'tutSlow',n:'【チュートリアルのスロー倍率】',v:1,min:1,max:3,step:.1,u:'×',g:'adv'},
 {k:'mkCarry',n:'【勝利後の見切り持ち越し率】',v:80,min:0,max:100,step:10,u:'%',g:'gauge'},
 {k:'atkHoldF',n:'【たたかうの振りかぶりフレーム】',v:8,min:0,max:60,step:1,u:'F',g:'gauge'},
 {k:'heroCueF',n:'【こうげきの光から当たりまでのフレーム】',v:20,min:8,max:40,step:1,u:'F',g:'gauge'},
 {k:'heroSwingF',n:'【こうげきの斬り下ろしフレーム】',v:6,min:2,max:12,step:1,u:'F',g:'gauge'},
 {k:'magBonus',n:'【段ごとの威力ボーナス】',v:.3,min:0,max:1.5,step:.1,u:'×',g:'gauge'},
 {k:'mkMiss',n:'【追撃失敗の見切り減少量】',v:25,min:0,max:100,step:5,u:'',g:'gauge'},
 {k:'missMul',n:'【早押し時の一撃目の倍率】',v:.5,min:0,max:1,step:.1,u:'×',g:'gauge'},
 {k:'chaseF',n:'【追撃の受付フレーム】',v:8,old:[5,6],min:1,max:14,step:1,u:'F',g:'gauge'},
 {k:'critF',n:'【重い一撃の受付フレーム】',v:3,old:[2],min:0,max:8,step:1,u:'F',g:'gauge'},
 {k:'lateF',n:'【追撃・重い一撃の遅れの許容フレーム】',v:2,min:0,max:6,step:1,u:'F',g:'gauge'},
 {k:'chaseMul',n:'【追撃の倍率】',v:.5,min:0,max:2,step:.1,u:'×',g:'gauge'},
 {k:'critMul',n:'【重い一撃の倍率】',v:2,min:0,max:3,step:.1,u:'×',g:'gauge'},
 {k:'stopHit1F',n:'【通常の一撃のヒットストップフレーム】',v:4,min:0,max:20,step:1,u:'F',g:'gauge'},
 {k:'stopChaseF',n:'【追撃のヒットストップフレーム】',v:8,min:0,max:30,step:1,u:'F',g:'gauge'},
 {k:'bite',n:'【ヒットストップ中の刃の食い込み】',v:.03,min:0,max:.1,step:.01,u:'',g:'gauge'},
 {k:'stopCritF',n:'【重い一撃のヒットストップフレーム】',v:16,min:0,max:40,step:1,u:'F',g:'gauge'},
 {k:'mkCrit',n:'【重い一撃の見切り獲得量】',v:15,min:0,max:100,step:5,u:'',g:'gauge'},
 {k:'mkStreak',n:'【連続パリィ（3回以上）のボーナス見切り】',v:15,min:0,max:100,step:5,u:'',g:'adv'},
 {k:'koFragMid',n:'【撃破のかけらの数（中ボス）】',v:28,min:0,max:60,step:1,u:'',g:'ko'},
 {k:'koFragMob',n:'【撃破のかけらの数（モブ）】',v:18,min:0,max:60,step:1,u:'',g:'ko'},
 {k:'koLenMid',n:'【撃破の長さ（中ボス）】',v:110,min:40,max:200,step:2,u:'F',g:'ko'},
 {k:'koLenMob',n:'【撃破の長さ（モブ）】',v:96,min:40,max:200,step:2,u:'F',g:'ko'},
 {k:'boredS',n:'【ひまなときまでの秒】',v:8,min:3,max:30,step:1,u:'秒',g:'adv'},
 {k:'autoNextF',n:'【勝利後に自動で次へ進むまでのフレーム】',v:80,min:20,max:240,step:10,u:'F',g:'adv'},
 {k:'stopKoF',n:'【とどめのヒットストップフレーム】',v:26,old:[40],min:0,max:120,step:2,u:'F',g:'ko'},
 {k:'stopBossF',n:'【ボス撃破のヒットストップフレーム】',v:72,min:0,max:180,step:2,u:'F',g:'ko'},
 {k:'koSlowF',n:'【とどめ後のスローフレーム】',v:27,old:[45],min:0,max:120,step:5,u:'F',g:'ko'},
 {k:'koZoom',n:'【とどめのカメラ寄り】',v:2,min:0,max:2,step:1,u:'段',g:'ko'},
 {k:'koShake',n:'【とどめの画面振動】',v:24,min:0,max:40,step:1,u:'',g:'ko'},
 /* 合図・やられ・パリィされ（design/GAME_REQUESTS.md の「合図・軌跡」「やられ」「パリィされとブレイク」） */
 {k:'cue2K',n:'【速い連撃の二撃目以降の合図】（間が予兆→着弾より短い撃。この覚悟まで出す　0＝みならいだけ、4＝全部、-1＝出さない）',v:0,min:-1,max:4,step:1,u:'',g:'adv'},
 {k:'cueShowF',n:'【合図の表示フレーム】',v:18,min:6,max:30,step:1,u:'F',g:'adv'},
 {k:'hitFlashF',n:'【ヒットフラッシュ】',v:2,min:0,max:12,step:1,u:'F',g:'adv'},
 {k:'hurtShake',n:'【震えの大きさ】（やられ）',v:1.6,min:0,max:4,step:.1,u:'画素',g:'adv'},
 {k:'hurtShakeF',n:'【やられの震えの長さ】',v:8,min:1,max:30,step:1,u:'F',g:'adv'},
 {k:'hurtPush',n:'【やられの押され幅】',v:2,min:0,max:8,step:1,u:'画素',g:'adv'},
 {k:'pryShakeS',n:'【パリィされの震え幅】（小：連撃の途中）',v:1.4,min:0,max:4,step:.1,u:'画素',g:'adv'},
 {k:'pryShakeB',n:'【パリィされの震え幅】（大：最後の一撃・赤）',v:2,min:0,max:4,step:.1,u:'画素',g:'adv'},
 /* 【連撃の間】：パリィのタイミング同士の間（ヒットストップは数えない）。同じ技なら固定 */
 {k:'ivGate2',n:'【連撃の間】門番：二連撃',v:44,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivGateK2',n:'【連撃の間】黒い門番：二連撃',v:44,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivLord2',n:'【連撃の間】門のぬし：二連撃',v:44,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivLordUnl',n:'【連撃の間】門のぬし：解錠（タン）',v:44,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivLordUnlZ',n:'【連撃の間】門のぬし：解錠（タタ）',v:14,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivLord2Bk',n:'【連撃の間】暗い門のぬし：背中の触手（二本目・三本目。予告の連撃）',v:28,min:6,max:90,step:1,u:'F',g:'adv'},
 {k:'ivLordS',n:'【連撃の間】門のぬし：剣二つと触腕（剣）',v:44,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivLordSz',n:'【連撃の間】門のぬし：剣二つと触腕（触腕）',v:46,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivLord4',n:'【連撃の間】門のぬし：四連撃（二・三撃目）',v:42,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivLord4z',n:'【連撃の間】門のぬし：四連撃（最後の突き）',v:50,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivRed2',n:'【連撃の間】赤い騎士：V字（勢いあまりの二連撃。ふつうの覚悟できつければ34まで）',v:30,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivRedSwap',n:'【連撃の間】赤い騎士：逆の二連撃',v:42,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivRed4',n:'【連撃の間】赤い騎士：四連撃（二・三撃目）',v:42,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivRed4z',n:'【連撃の間】赤い騎士：四連撃（最後の突き）',v:50,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivRedT',n:'【連撃の間】赤い騎士：三段突き',v:36,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivRedZan',n:'【連撃の間】赤い騎士・本気：残心に手を出す（二撃目は手を出したときだけ）',v:54,min:34,max:90,step:1,u:'F',g:'adv'},
 {k:'afSeeRed',n:'【見抜いてから赤い光まで】赤い騎士・本気（紫の輪でまもるを押したとき）',v:6,min:0,max:30,step:1,u:'F',g:'adv'},
 {k:'ivRed2Iai2',n:'【連撃の間】本気：弐の居合',v:62,min:28,max:90,step:1,u:'F',g:'adv'},
 {k:'ivRed2Juji',n:'【連撃の間】本気：十文字（タタン。二回当たる一回の攻撃）',v:14,min:6,max:27,step:1,u:'F',g:'adv'},
 {k:'ivRed2Tsu',n:'【連撃の間】本気：つばめ返し',v:50,min:6,max:90,step:1,u:'F',g:'adv'},
 {k:'preRedDelay',n:'【赤い騎士の構えから合図まで】遅らせ突き',v:52,min:6,max:90,step:1,u:'F',g:'adv'},
 {k:'preRedFeint',n:'【赤い騎士の構えから合図まで】踏みこみのフェイント（紫の輪）',v:20,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preRedThr',n:'【赤い騎士の構えから合図まで】突き',v:18,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preRedZan',n:'【赤い騎士の構えから合図まで】残心（一撃目）',v:12,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preRedYk',n:'【赤い騎士・本気の構えから一つ目の予告まで】予告の連撃（V字・逆の二連撃・三段突き・つばめ返し・十文字。予告の始まり8F＋14F）',v:22,min:8,max:60,step:1,u:'F',g:'adv'},
 {k:'preRedYk4',n:'【赤い騎士の構えから一つ目の予告まで】四連撃',v:20,min:8,max:60,step:1,u:'F',g:'adv'},
 {k:'preRedYkCue',n:'【赤い騎士・本気の最後の予告から予兆まで】予告の連撃',v:18,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preRed2Dbl',n:'【本気の構えから合図まで】二重フェイント（一つ目の紫の輪）',v:16,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preRed2Hold',n:'【本気の構えから合図まで】溜め',v:78,min:6,max:120,step:1,u:'F',g:'adv'},
 {k:'preRed2HoldFk',n:'【本気の構えから合図まで】溜めの中のふり（紫の輪）',v:48,min:6,max:120,step:1,u:'F',g:'adv'},
 {k:'preRed2Iai',n:'【本気の構えから合図まで】居合・無音の居合（チンから目の光／チャキまで）',v:34,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preRed2Iai2',n:'【本気の構えから合図まで】弐の居合（チンから目の一つ目の予告まで）',v:42,min:8,max:90,step:1,u:'F',g:'adv'},
 {k:'preRed2Moon',n:'【本気の構えから合図まで】満月',v:14,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preRed2Thr',n:'【本気の構えから合図まで】伸び突き',v:14,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'gapRed2Dbl',n:'【本気の二重フェイントの間】紫の輪・紫の輪・赤い光の間（30F未満）',v:26,min:6,max:29,step:1,u:'F',g:'adv'},
 {k:'gapRed2HoldFk',n:'【本気の溜めの中のふりの間】紫の輪から白い光まで',v:46,min:31,max:90,step:1,u:'F',g:'adv'},
 {k:'ivFalCt',n:'【連撃の間】赤い門のぬし：剣と触手',v:44,min:6,max:90,step:1,u:'F',g:'adv'},
 {k:'ivFalTwin',n:'【連撃の間】赤い門のぬし：二つの高さ',v:42,min:6,max:90,step:1,u:'F',g:'adv'},
 {k:'ivFalZan',n:'【連撃の間】赤い門のぬし：残心に手を出す（二撃目は手を出したときだけ）',v:54,min:34,max:90,step:1,u:'F',g:'adv'},
 {k:'preFalArm',n:'【赤い門のぬしの構えから合図まで】腕の触手',v:16,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preFalCut',n:'【赤い門のぬしの構えから合図まで】剣の技（剣と触手・三連・二つの高さ・ずれた斬撃・くらやみの居合）',v:14,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preFalDark',n:'【赤い門のぬしの構えから合図まで】ささやき（光らない。切っ先が沈むまで）',v:42,min:6,max:90,step:1,u:'F',g:'adv'},
 {k:'preFalDbl',n:'【赤い門のぬしの構えから合図まで】二重フェイント（一つ目の紫の輪）',v:16,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preFalMaw',n:'【赤い門のぬしの構えから合図まで】胸の口',v:20,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preFalReach',n:'【赤い門のぬしの構えから合図まで】伸びる刃',v:18,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preFalSilent',n:'【赤い門のぬしの構えから合図まで】無音の居合（チャキまで）',v:34,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preFalZan',n:'【赤い門のぬしの構えから合図まで】残心（一撃目）',v:12,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'gapFalDbl',n:'【赤い門のぬしの二重フェイントの間】紫の輪から紫の輪まで（30F未満）',v:26,min:6,max:29,step:1,u:'F',g:'adv'},
 {k:'gapFalDblR',n:'【赤い門のぬしの二重フェイントの間】二つ目の紫の輪から赤い光まで',v:28,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivFal2Four',n:'【連撃の間】第二形態：四連撃（二・三撃目）',v:42,min:6,max:90,step:1,u:'F',g:'adv'},
 {k:'ivFal2FourZ',n:'【連撃の間】第二形態：四連撃（最後の打ち下ろし）',v:50,min:6,max:90,step:1,u:'F',g:'adv'},
 {k:'ivFal2Juji',n:'【連撃の間】第二形態：十文字と触手（タタン。二回当たる一回の攻撃）',v:14,min:6,max:27,step:1,u:'F',g:'adv'},
 {k:'ivFal2JujiT',n:'【連撃の間】第二形態：十文字と触手（触手のタン）',v:44,min:28,max:90,step:1,u:'F',g:'adv'},
 {k:'ivFal2Tsu',n:'【連撃の間】第二形態：つばめ返し',v:50,min:6,max:90,step:1,u:'F',g:'adv'},
 {k:'ivFal2Zan',n:'【連撃の間】第二形態：残心に手を出す（二撃目は手を出したときだけ）',v:54,min:34,max:90,step:1,u:'F',g:'adv'},
 {k:'preFal2Cut',n:'【第二形態の構えから合図まで】剣の技（つばめ返し・十文字と触手・水面の先読み・映り姿の居合）',v:14,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preFal2Dbl',n:'【第二形態の構えから合図まで】水面の二重フェイント（一つ目の紫の輪）',v:16,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preFal2Four',n:'【第二形態の構えから合図まで】四連撃',v:12,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preFal2Heavy',n:'【第二形態の構えから合図まで】胸の核・アーチが閉じる（赤）',v:20,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preFal2Pulse',n:'【第二形態の構えから合図まで】光らない核の拍（一拍目のドクンまで）',v:20,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preFal2Silent',n:'【第二形態の構えから合図まで】水の中の無音の居合（映り姿のチャキまで）',v:14,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preFal2Zan',n:'【第二形態の構えから合図まで】残心（一撃目）',v:12,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'gapFal2Dbl',n:'【第二形態の二重フェイントの間】紫の輪から紫の輪まで（30F未満）',v:26,min:6,max:29,step:1,u:'F',g:'adv'},
 {k:'gapFal2DblR',n:'【第二形態の二重フェイントの間】二つ目の紫の輪から赤い光まで',v:28,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivFalBk',n:'【連撃の間】赤い門のぬし：背中の触手（二本目。予告の連撃）',v:28,min:6,max:90,step:1,u:'F',g:'adv'},
 {k:'ivFalBkZ',n:'【連撃の間】赤い門のぬし：背中の触手（三本目は遅れる）',v:40,min:6,max:90,step:1,u:'F',g:'adv'},
 {k:'ivFalCage',n:'【連撃の間】赤い門のぬし：マントの触手の檻（予告の連撃）',v:20,min:6,max:90,step:1,u:'F',g:'adv'},
 {k:'ivFalSee',n:'【連撃の間】赤い門のぬし：見抜いたあとの触手（剣→触手。予告の連撃）',v:22,min:6,max:90,step:1,u:'F',g:'adv'},
 {k:'ivFal2Ring',n:'【連撃の間】第二形態：門の輪の触手（二本目。予告の連撃）',v:36,min:6,max:90,step:1,u:'F',g:'adv'},
 {k:'ivFal2RingZ',n:'【連撃の間】第二形態：門の輪の触手（三本目）',v:20,min:6,max:90,step:1,u:'F',g:'adv'},
 {k:'ivFal2Fing',n:'【連撃の間】第二形態：アーチの奥の指（指どうし。予告の連撃）',v:14,min:6,max:90,step:1,u:'F',g:'adv'},
 {k:'ivFal2FingZ',n:'【連撃の間】第二形態：アーチの奥の指（最後の剣）',v:44,min:6,max:90,step:1,u:'F',g:'adv'},
 {k:'preFalYkBk',n:'【赤い門のぬしの構えから一つ目の予告まで】背中の触手',v:12,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preFalYkCage',n:'【赤い門のぬしの構えから一つ目の予告まで】マントの触手の檻（触手が水面から立ち上がるのを含む）',v:26,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preFal2YkRing',n:'【第二形態の構えから一つ目の予告まで】門の輪の触手',v:18,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preFal2YkFing',n:'【第二形態の構えから一つ目の予告まで】アーチの奥の指',v:22,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preFalYkCue',n:'【赤い門のぬし・第二形態の最後の予告から予兆まで】予告の連撃（背中の触手のほか）',v:18,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preFalYkCueBk',n:'【赤い門のぬし・第二形態の最後の予告から予兆まで】背中の触手',v:22,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'afFalSee',n:'【見抜いてから一つ目の予告まで】赤い門のぬし（紫の輪でまもるを押したとき。切っ先の赤い予告）',v:14,min:0,max:40,step:1,u:'F',g:'adv'},
 {k:'gapFal2Pulse',n:'【第二形態の光らない核の拍の間】ドクンの間（3回。4拍目で剣）',v:12,min:6,max:30,step:1,u:'F',g:'adv'},
 {k:'backBoar0',n:'【イノシシの後ずさる時間（近い）】',v:0,min:0,max:40,step:1,u:'F',g:'adv'},
 {k:'backBoar1',n:'【イノシシの後ずさる時間（中くらい）】',v:14,min:0,max:40,step:1,u:'F',g:'adv'},
 {k:'backBoar2',n:'【イノシシの後ずさる時間（遠い）】',v:22,min:0,max:40,step:1,u:'F',g:'adv'},
 {k:'holdBoar',n:'【イノシシの構えで止まる時間】後ずさりのあと、止まってから光る',v:16,min:4,max:40,step:1,u:'F',g:'adv'},
 {k:'pawBoarM',n:'【溜め突進の地をかく時間】暴れ大イノシシ（10Fおきにザッ）',v:30,min:10,max:60,step:1,u:'F',g:'adv'},
 {k:'rateBoarMPaw',n:'【暴れ大イノシシが溜め突進を選ぶ割合】',v:.33,min:0,max:1,step:.01,u:'',g:'adv'},
 {k:'stanceRed2',n:'【本気の返しの構えの割合】（番のあと構える確率。資料集の「16技中4」の1つ＝1/16、Ibuki 2026-12-04）',v:.0625,min:0,max:1,step:.0125,u:'',g:'adv'},
 {k:'iaiRed2',n:'【本気が居合の技を選ぶ割合】（居合・無音の居合・弐の居合。資料集の「16技中4」から返しの構え1/16を除いた3/16）',v:.1875,min:0,max:1,step:.0125,u:'',g:'adv'},
 {k:'ivDrS',n:'【連撃の間】くらやみの竜：三度の噛みつき（二撃目）',v:38,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivDrSz',n:'【連撃の間】くらやみの竜：三度の噛みつき（三撃目）',v:44,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivDrT',n:'【連撃の間】くらやみの竜：尾から噛みつき',v:40,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivBat',n:'【連撃の間】夜のコウモリ：二連撃',v:42,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivBeast',n:'【連撃の間】牙の盗賊：短剣の投げ',v:40,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivShade',n:'【連撃の間】影の剣士：本物が2回続く',v:44,min:6,max:60,step:1,u:'F',g:'adv'},
 /* 【居合の待つ長さ】：構えてから目が光るまで。揺らすのは居合だけ（DECISIONS.md の例外「居合の待つ長さ」）。二の太刀は揺らさない（chars/iai.md の「数値」） */
 {k:'preIai1',n:'【居合の待つ長さ（短い）】',v:12,min:0,max:60,step:1,u:'F',g:'adv'},
 {k:'preIai2',n:'【居合の待つ長さ（長い）】',v:30,min:0,max:60,step:1,u:'F',g:'adv'},
 {k:'preIaiNi',n:'【二の太刀の待つ長さ】',v:18,min:0,max:60,step:1,u:'F',g:'adv'},
 {k:'preDoll2',n:'【2回続けるの二本目のキリッまで】',v:24,min:0,max:60,step:1,u:'F',g:'adv'},
 /* 大からくり人形の数え直し：キリッからこの拍でギギッとランプが全部消え、一から数え直す。四つ灯った次の拍で斬る（chars/karakuri.md の「数値」） */
 {k:'beatDollRc',n:'【数え直しで消える拍】',v:3,min:1,max:4,step:1,u:'拍',g:'adv'},
 {k:'ivIaiNi',n:'【連撃の間】居合のおかしら：二の太刀',v:44,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivShadeM',n:'【連撃の間】うそつきの影：本物が2回続く',v:44,min:6,max:60,step:1,u:'F',g:'adv'},
 /* 【ふりのあとの間】：ふり（紫の輪から【予兆から着弾までのフレーム】後）から、次の合図まで。影の剣士は振りかぶりへ戻って止まってから、うそつきの影は戻らずに続ける（design/chars/shade.md の「数値」） */
 {k:'reachShade',n:'【影の剣先が届く位置】（?new：のびる斬りの剣先が、主人公の前の何画素に届くか）',v:8,min:0,max:30,step:1,u:'px',g:'adv'},
 {k:'afShade',n:'【ふりのあとの間】影の剣士',v:22,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'afShadeM',n:'【ふりのあとの間】うそつきの影',v:10,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'afGateK',n:'【ふりのあとの間】黒い門番：手元の触手（ふりから本物の合図まで）',v:4,min:0,max:60,step:1,u:'F',g:'adv'},
 {k:'preGateK2',n:'【黒い門番の構えから合図まで】くさった二連撃',v:14,min:6,max:40,step:1,u:'F',g:'adv'},
 {k:'preGateKCape',n:'【黒い門番の構えから合図まで】マントの触手払い',v:16,min:6,max:40,step:1,u:'F',g:'adv'},
 {k:'preGateKYank',n:'【黒い門番の構えから合図まで】手元の触手（紫の輪）',v:16,min:6,max:40,step:1,u:'F',g:'adv'},
 {k:'preGateKEye',n:'【黒い門番の構えから合図まで】兜の目（一つ目の予告）',v:14,min:6,max:40,step:1,u:'F',g:'adv'},
 {k:'preGateKEyeCue',n:'【兜の目の最後の予告から予兆まで】',v:18,min:6,max:40,step:1,u:'F',g:'adv'},
 {k:'gapLordUnl',n:'【門のぬしの解錠】カチとカチの間',v:8,min:4,max:30,step:1,u:'F',g:'adv'},
 {k:'preLordThr',n:'【門のぬしの構えから合図まで】赤い突き（深く引いて止まるまで）',v:18,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preLordUnl',n:'【門のぬしの構えから一つ目の予告まで】解錠（一つ目のカチ）',v:26,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preLordUnlCue',n:'【門のぬしの解錠】二つ目のカチから予兆まで（鍵を引き終わるまで）',v:6,min:2,max:30,step:1,u:'F',g:'adv'},
 {k:'preLordFeint',n:'【門のぬしの構えから合図まで】突きのフェイント（紫の輪）',v:18,min:6,max:40,step:1,u:'F',g:'adv'},
 {k:'preLord2Arm',n:'【暗い門のぬしの構えから合図まで】腕の触手',v:16,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preLord2Dark',n:'【暗い門のぬしの構えから合図まで】ささやき（光らない。鍵を振り上げるまで）',v:42,min:6,max:90,step:1,u:'F',g:'adv'},
 {k:'preLord2Maw',n:'【暗い門のぬしの構えから合図まで】胸の口',v:20,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preLord2Reach',n:'【暗い門のぬしの構えから合図まで】伸びる刃（本物の赤・ふりの紫の輪）',v:18,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preLord2YkBk',n:'【暗い門のぬしの構えから一つ目の予告まで】背中の触手',v:12,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preLord2YkCue',n:'【暗い門のぬしの最後の予告から予兆まで】背中の触手',v:22,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'ivImp',n:'【連撃の間】石なげ小鬼：拍（4拍目で石が落ちる）',v:16,min:8,max:30,step:1,u:'F',g:'adv'},
 {k:'preImp',n:'【小鬼の構えから最初のポイまで】',v:30,min:12,max:60,step:1,u:'F',g:'adv'},
 {k:'preImpBig',n:'【大きな岩の構えから赤い光まで】',v:40,min:20,max:80,step:1,u:'F',g:'adv'},
 {k:'preDr',n:'【竜の構えの長さ】（あごの触手・影もぐりのほか）',v:14,min:6,max:40,step:1,u:'F',g:'adv'},
 {k:'preDrDive',n:'【影もぐりの構えの長さ】',v:20,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'preDrFeel',n:'【あごの触手の構えの長さ】',v:30,min:6,max:60,step:1,u:'F',g:'adv'},
 {k:'posDr',n:'【竜の立つ位置】（?new：絵の足元を、ふつうの敵の位置から何画素うしろへ下げるか。尾と扇が画面で切れず、主人公から少し離れる）',v:8,min:0,max:24,step:1,u:'px',g:'adv'},
 {k:'posLordNear',n:'【門のぬしが踏みこんで止まる位置】（?new：当たりで、ぬしの体のいちばん前を主人公の何画素前で止めるか。鍵は届いてよい）',v:10,min:0,max:40,step:1,u:'px',g:'adv'},
 {k:'posLordThrY',n:'【門のぬしの突きの高さ】鍵の先を向ける高さ（足元から。主人公の胸）',v:14,min:4,max:40,step:1,u:'px',g:'adv'},
 {k:'ivImpM',n:'【連撃の間】小鬼のおかしら：拍（4拍目で石が落ちる）',v:13,min:8,max:30,step:1,u:'F',g:'adv'},
 /* ステージ（design/stages.md）：覚悟ごとの5段。場所の作りは同じで、光の色・強さだけ変える。色は【数値をコピー／読み込む】で変える */
 {k:'stgGlow0',n:'【通路の光の色】覚悟0 みならい（上の階）',v:'#6e523e',t:'col',g:'stg'},
 {k:'stgGlow1',n:'【通路の光の色】覚悟1 ふつう（迷宮の階）',v:'#6c4650',t:'col',g:'stg'},
 {k:'stgGlow2',n:'【通路の光の色】覚悟2 つよき（赤い階）',v:'#7a3e2e',t:'col',g:'stg'},
 {k:'stgGlow3',n:'【通路の光の色】覚悟3 しにものぐるい（黒い階）',v:'#5a5862',t:'col',g:'stg'},
 {k:'stgGlow4',n:'【通路の光の色】覚悟4 ならく（紫の階）',v:'#5a4678',t:'col',g:'stg'},
 {k:'stgGk0',n:'【通路の光の強さ】覚悟0 みならい',v:0.85,min:0,max:1.2,step:.05,u:'',g:'adv'},
 {k:'stgGk1',n:'【通路の光の強さ】覚悟1 ふつう',v:0.85,min:0,max:1.2,step:.05,u:'',g:'adv'},
 {k:'stgGk2',n:'【通路の光の強さ】覚悟2 つよき',v:0.9,min:0,max:1.2,step:.05,u:'',g:'adv'},
 {k:'stgGk3',n:'【通路の光の強さ】覚悟3 しにものぐるい',v:0.85,min:0,max:1.2,step:.05,u:'',g:'adv'},
 {k:'stgGk4',n:'【通路の光の強さ】覚悟4 ならく',v:0.95,min:0,max:1.2,step:.05,u:'',g:'adv'},
 {k:'stgLmax',n:'【背景の明るさの上限】（画面の真ん中 x 70〜215・y 12〜105 の L*。合図の赤 L* 57 より14暗く）',v:43,min:20,max:70,step:1,u:'',g:'adv'},
 {k:'stgFire01a',n:'【たいまつの火】覚悟0・1（暗い色）',v:'#a85a2a',t:'col',g:'stg'},
 {k:'stgFire01b',n:'【たいまつの火】覚悟0・1（明るい色）',v:'#c8703a',t:'col',g:'stg'},
 {k:'stgFire2a',n:'【たいまつの火】覚悟2（暗い色）',v:'#8a3020',t:'col',g:'stg'},
 {k:'stgFire2b',n:'【たいまつの火】覚悟2（明るい色）',v:'#b8482a',t:'col',g:'stg'},
];
const P={};DEF.forEach(d=>P[d.k]=d.v);
const justF=()=>Math.round((P.parryF+(typeof RM2==='object'&&RM2?RM2.parryW:0))*P.justMul);
const magDmg=lv=>P.magBase*lv*(1+P.magBonus*(lv-1))*(1+(typeof RM2==='object'&&RM2?RM2.magic:0));
const toJ=()=>{const o={};DEF.forEach(d=>o[d.n]=P[d.k]);return o};
const fmt=v=>Number.isInteger(v)?String(v):(+v.toFixed(2)).toString();
function applyJ(o){let n=0;for(const d of DEF){if(d.t==='col'){if(typeof o[d.n]==='string'&&/^#[0-9a-f]{6}$/i.test(o[d.n])){P[d.k]=o[d.n].toLowerCase();n++}continue}if(typeof o[d.n]==='number'){P[d.k]=Math.min(d.max,Math.max(d.min,o[d.n]));n++}}return n}
try{const s=JSON.parse(localStorage.getItem('parryRPG.P')||'null');if(s){for(const d of DEF)if(d.old&&d.old.includes(s[d.n]))delete s[d.n];applyJ(s)}}catch(e){}
function save(){try{const o={};DEF.forEach(d=>{if(P[d.k]!==d.v)o[d.n]=P[d.k]});localStorage.setItem('parryRPG.P',JSON.stringify(o))}catch(e){}}

/* 細かい項目は種類ごとの見出しに分け、ふだんは閉じておく（2022-12-06「調整をしやすくする仕組み」：めったに使わない数値は隠し、要点を見やすくする）。
   どの見出しに入るかは名前の頭で決まる（名前は種類→対象→強さの順。iv…＝連撃の間、stg…＝ステージ）。どれにも当たらないものは「戦いの決まり」 */
const ADV_SUB=[['戦いの決まり',null],['ヒットストップ',/^stop/],['画面振動',/^shake[A-Z]/],['合図・やられ・パリィされ',/^(cue|hitFlash|hurt|pry)/],['連撃の間',/^iv/],['敵ごと（拍・見え方）',/^(golem|ghost)/],['ステージ（背景）　色は「数値をコピー／読み込む」で変える',/^stg/]];
const advSub=d=>{const i=ADV_SUB.findIndex(([,re])=>re&&re.test(d.k));return i<0?0:i};
/* g の項目を、行を作る関数 row で並べる。細かい項目だけは、見出しごとに閉じた入れもの（sub）に入れる */
function defRows(g,row,sub){const L=DEF.filter(d=>d.g===g&&d.t!=='col');if(g!=='adv')return L.map(row).join('');
 return ADV_SUB.map(([nm],i)=>{const M=L.filter(d=>advSub(d)===i);return M.length?sub(nm,M.map(row).join('')):''}).join('')}
function buildPanel(){
 for(const g of ['main','gauge','ko','adv']){
  $(g).innerHTML=defRows(g,d=>`<div class="row"><label for="p_${d.k}">${d.n}</label><output id="o_${d.k}"></output><input type="range" id="p_${d.k}" min="${d.min}" max="${d.max}" step="${d.step}"></div>`,(nm,h)=>`<details><summary>${nm}</summary>${h}</details>`);
 }
 DEF.forEach(d=>{if(d.t==='col')return;const i=$('p_'+d.k);i.value=P[d.k];i.addEventListener('input',()=>{P[d.k]=+i.value;syncOut();save()})});
 syncOut();
}
function syncOut(){
 DEF.forEach(d=>{if(d.t==='col')return;$('o_'+d.k).textContent=fmt(P[d.k])+d.u;$('p_'+d.k).value=P[d.k]});
 $('der').textContent=`→ ジャスト回避の受付：${justF()}F（パリィ×倍率）`;
 $('der2').textContent=`→ まほうの威力：ほのお ${Math.round(magDmg(1))}／かみなり ${Math.round(magDmg(2))}／ひかり ${Math.round(magDmg(3))}　追撃：剣が光ってから${P.heroCueF}F後に着弾（最後の${P.heroSwingF}Fで斬り下ろす）　着弾の${P.chaseF}F前から押すと追撃、${P.critF}F前から（剣が触れる瞬間）なら重い一撃`;
 $('json').value=JSON.stringify(toJ(),null,1);
}
const dbg={bar:false,slow:false,stop:false,god:false,fix:false,all:false,/* 見え方（開発者ページ） */bgOff:false,heroSee:false,foeSee:false,fxOff:false,uiOff:false};
let CFG={guide:false,vol:7,bgm:5,shake:100,flash:100,dev:false,vib:true};
/* ?new：資料集の骨組みの描き方（js/24r-rig.js）で描く。いまは門番だけ。保存はしない */
const NEWDRAW=/[?&]new(?:[&=]|$)/.test(location.search);
const MOB=matchMedia('(hover:none) and (pointer:coarse)').matches||/[?&]mob/.test(location.search);
let PORTV=false,UIS=1;
function layout(){PORTV=MOB&&innerHeight>innerWidth;UIS=PORTV?1.9:MOB?1.3:1;document.body.classList.toggle('mob',MOB);document.body.classList.toggle('port',PORTV)}
function aW(s){if(!MOB||!s)return s;return s.replace(/を選んで A/,'をタップ').replace(/A を押す/g,'タップする').replace(/A を押して/g,'タップして').replace(/A ?で ?/g,'タップで ').replace(/ ?A(?=[ →！　、「]|$)/g,'タップ').replace(/（↑↓[^）]*）/g,'')}
function buzz(ms){if(MOB&&CFG.vib&&navigator.vibrate)try{navigator.vibrate(ms)}catch(e){}}
try{Object.assign(CFG,JSON.parse(localStorage.getItem('parryRPG.cfg')||'{}'))}catch(e){}
function saveCfg(){try{localStorage.setItem('parryRPG.cfg',JSON.stringify(CFG))}catch(e){}}
function applyDev(){document.body.classList.toggle('nodev',!CFG.dev)}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const guideOn=()=>{if(dbg.bar)return true;if(G&&G.mode==='run'&&kNow().noGuide)return false;return CFG.guide||(G&&G.mode==='tut')||(G&&G.mode==='run'&&kNow().guide)};
const heroGuide=()=>{if(dbg.bar)return true;if(G.mode==='tut')return['chase','heavy'].includes(TUT[G.tut.i].key);if(G.mode==='run'&&kNow().noGuide)return false;return CFG.guide||(G.mode==='run'&&kNow().guide)};
[['dBar','bar'],['dSlow','slow'],['dGod','god'],['dFix','fix'],['dAll','all']].forEach(([id,k])=>$(id).addEventListener('change',e=>dbg[k]=e.target.checked));

