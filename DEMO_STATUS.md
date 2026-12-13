# デモ環境ステータス（2026-12-13）

## できたこと
- LIFFエンドポイント直下（`index.html`）は「ここにエントリーページを置く」仮ページ
- 簡易採用サイト（エントリー／採用／SNS／FAQ／HP）を `liff-site/` に構築
- LINEログインチャネル「サンプル採用LIFF」（Channel ID `2013153288`）作成
- LIFFアプリ「Leaf採用デモ」登録
  - LIFF ID: `2013153288-SiAuDa7x`
  - LIFF URL: https://liff.line.me/2013153288-SiAuDa7x
  - サイズ: Tall
- テストOA: @463pryzm（採用LINEテスト）
- 提案資料に電通参考スクショ＋デモサイトスクショを反映
- OAリッチメニュー「採用デモメニュー」を作成し **現在の表示** に設定済み
  - OAMテンプレに上2下3（5区画）が無いため **大・6分割** で実装
  - 区画: エントリー / 採用情報 / SNS / FAQ / 公式HP / メニュー
  - 各リンクは `https://liff.line.me/2013153288-SiAuDa7x/...`
  - 表示期間: 2026/12/13 00:00 – 2026/12/19 23:59

## 公開URL（暫定）
GitHub Pages は GitHub ログインの2FAで未完了のため、暫定 localtunnel（再起動で変わる）:
- 現在: https://chatty-seas-turn.loca.lt/
- LIFFエンドポイントも同じURLに合わせて更新すること（コンソールで差し替え）

ローカル確認: `python3 -m http.server 8797`（`liff-site/`）

## 残作業（手を動かすところ）
1. GitHub に `leaf-recruit-liff` を公開 → Pages 有効化（2FA完了後）
2. LIFF エンドポイントを Pages URL に固定（暫定は tunnel URL に更新）
3. ~~OA リッチメニューに LIFF URL を割り当て~~ ✅ 済（6区画）
4. あいさつ・キーワード応答（電通型）の設定
5. 実機LINEで Tall 表示を確認

## 提案用スクショ
- `提案資料/assets/demo/hub_sp.png` ほか
- `提案資料/assets/dentsu_*.jpg`
- `提案資料/assets/richmenu_demo.png`
