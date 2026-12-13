# デモ環境ステータス（2026-12-13 更新）

## 所有・サンプル会社
- **所有: Laplus**
- **デモ会社名: 株式会社採用LINEアカウント**
- 用途: その場で友だち追加→アンケート→リッチメニュー→募集要項／エントリーの動線確認
- 本番の株式会社リーフ様構築では、会社名・文言・URLを差し替える

## できたこと
- 採用サイト一式（トップ／会社／募集要項／エントリー／FAQ／SNS／相談）を `liff-site/` に構築
- エントリーを問い合わせフォーム型に変更（必須バッジ・フリガナ・確認メール・個人情報同意・黒丸送信）
- 採用トップ先頭で新卒／中途を選択 → それぞれ専用応募ページ（情報収集フォームは無し）。項目は一般的なWEB応募を参考、最終決定は先方確認後
- LINEログインチャネル「サンプル採用LIFF」（Channel ID `2013153288`）作成
- LIFFアプリ登録
  - LIFF ID: `2013153288-SiAuDa7x`
  - LIFF URL: https://liff.line.me/2013153288-SiAuDa7x
  - サイズ: Tall
- デモOA: @463pryzm（表示名は「採用LINEテスト」→「採用LINEアカウント」へ変更推奨）
- 提案資料に電通参考スクショ＋デモサイトスクショを反映
- OAリッチメニュー「採用デモメニュー」を作成し **現在の表示** に設定済み
  - OAMテンプレに上2下3（5区画）が無いため **大・6分割** で実装
  - 区画: エントリー / 採用情報 / SNS / FAQ / 公式HP / メニュー
  - 各リンクは `https://liff.line.me/2013153288-SiAuDa7x/...`
  - 表示期間: 2026/12/13 00:00 – 2026/12/19 23:59
- **エルメ接続完了**（採用LINEテスト）
  - Messaging API / Webhook / プロバイダーID / LINEログインチャネル設定済み
  - タグフォルダ「採用分類」：`新卒`／`中途`／`情報収集`
  - テンプレート「セグメントアンケート」（採用導線）作成・実機LINEへ送信確認済み
  - **自動応答6件**: 新卒採用を見たい／中途採用を見たい／情報収集のため（各＋タグ）／応募／募集／お問い合わせ
  - 自動タグ確認: タグ「新卒」に1人付与済み（キーワード／ボタン連携で動作確認）
  - 実機スクショ: `提案資料/assets/brief/21_line_recruit_chat*.png` / `23_line_survey_*.png` / `16_elme_auto_reply.png`
  - OAMリッチメニュー: `提案資料/assets/brief/22_oam_richmenu.png`（スマホLINE向け。Mac版LINEにはメニュー非表示）

## 公開URL（仮サイト）
- GitHub Pages: https://laplus7123-byte.github.io/leaf-recruit-liff/
- リポジトリ: https://github.com/laplus7123-byte/leaf-recruit-liff
- LIFFエンドポイントも上記に合わせる

ローカル確認: `python3 -m http.server 8797`（`liff-site/`）

## 残作業（手を動かすところ）
1. ~~GitHub Pages 公開~~ ✅
2. ~~LIFF エンドポイントを Pages URL に固定~~ ✅
3. リッチメニューのリンクを Pages URL に揃え直す
4. アンケート配信（リッチカード）→テキスト返信→タグ付与の実装
5. ~~エルメ分類タグ作成~~ ✅（新卒／中途／情報収集）
6. 実機LINEで Tall 表示・タグ付与の通し確認
7. 自動テキスト（属性別案内）の設定

## 資料
- `提案資料/採用LINE構築_イメージと実施内容.html`（本資料・ライフトランス株式会社）
- `提案資料/電通参考_イメージとやること.html`（旧・参考用）

## 提案用スクショ
- `提案資料/assets/demo/hub_sp.png` ほか
- `提案資料/assets/dentsu_*.jpg`
- `提案資料/assets/richmenu_demo.png`
- `提案資料/assets/brief/10_elme_tags.png`（タグ管理）
- `提案資料/assets/brief/11_elme_chat.png`（1:1チャット）
- `提案資料/assets/brief/12_elme_broadcast.png`（メッセージ配信）
