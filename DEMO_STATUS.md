# デモ環境ステータス（2026-12-14 更新）

## 所有・サンプル会社
- **所有: Laplus**
- **デモ会社名: 株式会社採用LINEアカウント**
- 用途: LINE内（LIFF）で FAQ・応募要項を見せる試しサイト
- 本番の株式会社リーフ様構築では、会社名・文言・URLを差し替える

## セグメント分岐（正）
| 答え | タグ | その後 |
|---|---|---|
| 新卒採用を見たい | 新卒 | 新卒案内＋新卒エントリー |
| 中途採用を見たい | 中途 | 中途案内＋中途エントリー |
| 情報収集のため | 情報収集 | 情報案内＋応募要項LIFF |

## できたこと
- 試しサイトを明色デザインに刷新（FAQ／応募要項を中心）
- LIFF Tall `2013153288-SiAuDa7x`／Pages公開
- デモOA @463pryzm／エルメ接続／タグ「採用分類」

## 公開URL
- GitHub Pages: https://laplus7123-byte.github.io/leaf-recruit-liff/
- LIFFトップ: https://liff.line.me/2013153288-SiAuDa7x
- FAQ: https://liff.line.me/2013153288-SiAuDa7x/faq.html
- 応募要項: https://liff.line.me/2013153288-SiAuDa7x/recruit.html
- リポジトリ: https://github.com/laplus7123-byte/leaf-recruit-liff

ローカル確認: `python3 -m http.server 8797`（`liff-site/`）
