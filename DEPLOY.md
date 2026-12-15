# Lextim コーポレートサイト — 公開と確認の手順(Simple / トップページ PC)

Figma「Simple / トップ PC」(53:107)をHTML/CSS/JSにした確認用の実装です。ビルド不要の静的サイトです。

## 構成
- `index.html` … ページ本体(ヒーロー → マーキー → About → Service → News → Contact → Footer と固定ナビ)
- `css/style.css` … 1440px幅のデザイン値そのままのスタイル
- `js/main.js` … オープニング、ロゴのブルルッ、スクロール時のナビ移動、出現アニメーション
- `_headers` / `robots.txt` … 検索に出さない設定(確認用公開向け)

## ローカルで見る
VS Codeなら拡張機能「Live Server」で `index.html` を開くのが簡単です。
または、このフォルダで `npx serve .` / `python3 -m http.server`。

## Cloudflare Pagesで確認用に公開する
1. Cloudflareのダッシュボード → Workers & Pages → Create → Pages → 「Direct Upload」
2. このフォルダ(`index.html` が直下にある状態)をアップロード。Build設定は不要
3. `https://<プロジェクト名>.pages.dev` で見られます。
- 検索に出さない設定は `_headers` と `robots.txt` で入れてあります。
- URLを知っている人だけに見せたい場合は、Zero Trust → Access で `*.pages.dev` にメール認証などを設定してください。
- コマンドで行う場合: `npx wrangler pages deploy . --project-name <名前>`

## 仕様メモ
- 画面幅に合わせて、1440pxのデザインをそのまま拡大縮小して表示します(CSSの`zoom`)。スマホ用レイアウトは未対応です。
- フォントはGoogle Fonts(Noto Sans JP / Outfit / DM Mono / Bebas Neue)を読み込みます。
- ナビ・ロゴ・トップへ戻るボタンは、背景に合わせて白黒が反転します(mix-blend-mode: difference)。
- スクロール60px以上で、ヒーローのボタンが右のナビの下へ移動します。
- 「動きを減らす」設定のブラウザでは、動きを止めます。
