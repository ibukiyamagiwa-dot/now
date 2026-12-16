# T266 iPhone で効かない振動の設定を直す
- 節：なし
- 種類：バグ
- ランク：C
- 状態：進行中
- 持ち場：game
- 前：なし
- 重さ：小
- 始めた日：2026-12-16
- 済んだ日：
- 決めること：iPhone での振動の行をどうするか。案：A iPhone では振動の行を出さない／B iOS 18 の切り替えスイッチを押すと軽く揺れる仕組みで揺らす（確かでなく、将来効かなくなるかもしれない）（おすすめ：A）

## すること
- 桜井流 総点検 9-1（https://claude.ai/artifact/Y9zjaRm899oXcuziYsgNGp）。`01-params.js` の buzz() は navigator.vibrate を使うが、iPhone の Safari にはこの機能が無く、設定を入れても揺れない。
- 再現：iPhone の Safari で開き、設定の「振動」を入れて戦う。揺れない。
- navigator.vibrate が無い機械では、設定画面に振動の行を出さない（案A のとき）。

## 済みの条件
- iPhone で、効かない設定が出ない（または揺れる）。
- Android では今と同じに揺れる。
- テストが通る。
