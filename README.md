# サンプル採用 LIFFサイト（株式会社リーフデモ）

電通新卒採用LINEのような「トーク上にページが重なる」体験用の簡易サイト。

## ページ
- `/` ハブ（メニュー）
- `/entry.html` エントリー（新卒／中途／どちらでもない）
- `/recruit.html` 採用サイト相当
- `/sns.html` SNS
- `/faq.html` よくある質問
- `/about.html` HP誘導
- `/thanks.html` 送信完了

## 公開
GitHub Pages で公開し、LINE Developers の LIFF（Tall）エンドポイントに設定する。

## LIFF ID
`js/liff-init.js` の `LEAF_LIFF_ID` または各ページで上書き。
