# Lextim コーポレートサイト — 公開と確認の手順(Simple / トップページ PC)

Figma「Simple / トップ PC」(53:107)をHTML/CSS/JSにした確認用の実装です。ビルド不要の静的サイトを、Cloudflare PagesでBasic認証つきで公開します。

## 構成
- `public/` … 公開するファイル。ここに置いたものだけが配信されます
  - `index.html` … ページ本体(固定ナビ → ヒーロー → マーキー → About → Service → News → Contact → Footer)
  - `css/style.css` … 1440px幅のデザイン値そのままのスタイル
  - `css/fallback.css` … JavaScriptが無効、または `main.js` が失敗したときだけ読み込む表示用スタイル
  - `js/main.js` … オープニング、ロゴのブルルッ、スクロール時のナビ移動、出現アニメーション
  - `_headers` / `robots.txt` … 検索に出さない設定(確認用公開向け)
- `functions/_middleware.js` … Basic認証。HTML・CSS・JSを含む全アクセスに適用されます
- `.dev.vars` … ローカル確認用のID・パスワード。各自で作成し、コミットしません

## 認証の動き
| 状態 | 応答 |
|---|---|
| `BASIC_USER` / `BASIC_PASS` のどちらかが未設定 | 503(全アクセスを拒否) |
| ID・パスワードがない、または違う | 401 |
| ID・パスワードが正しい | ページを表示 |

ID・パスワードはCloudflareの環境変数だけに登録し、コードやこの文書には書かないでください。

## ローカルで見る
見た目だけなら、`public/` をLive Serverなどで開きます(`cd public && python3 -m http.server`)。

認証つきで確認する場合は、リポジトリ直下に `.dev.vars` を作ります。

```
BASIC_USER=任意のID
BASIC_PASS=任意のパスワード
```

```bash
npx wrangler pages dev public

# 別のターミナルで
curl -i http://localhost:8788/                        # 401
curl -i http://localhost:8788/css/style.css           # 401
curl -i -u 'ID:パスワード' http://localhost:8788/       # 200、X-Robots-Tag: noindex, nofollow
```

`.dev.vars` を別名にして起動し直すと、503になることを確認できます。

## Cloudflare Pagesで公開する(GitHub連携)
1. 公開する内容をGitHubの `main` に反映します。
2. Cloudflareのダッシュボード → Workers & Pages → Create → Pages → GitHubと連携し、`lextim` リポジトリを選びます。
3. 次のとおり設定します。

   | 項目 | 値 |
   |---|---|
   | Project name | `lextim-preview` |
   | Production branch | `main` |
   | Framework preset | None |
   | Build command | `exit 0` |
   | Build output directory | `public` |

4. Settingsの環境変数に `BASIC_USER` と `BASIC_PASS` を、Secretとして登録します。**ProductionとPreviewの両方**に必要です。
5. **Settings → Runtime → Fail open / closed を「Fail closed」にします**(次の項を参照)。
6. 再デプロイします。4より前のデプロイは503になり、中身は表示されません。
7. `https://lextim-preview.pages.dev` を開き、認証なしで401、認証後にページが表示されることを確認します。名前が使用済みの場合、URLは変わることがあります。

以降は、`main` への反映で本番URLが、その他のブランチへのpushでプレビューURLが自動で更新されます。どちらにも認証がかかります。

### Fail closed が必須の理由
無料プランのFunctionsには1日の利用上限(10万リクエスト)があります。上限を超えたとき、「Fail open」では認証の処理を通さずにファイルが配信され、**認証なしでページが見えてしまいます**。「Fail closed」ならエラー画面になります。

### コマンドで公開する場合(wrangler)
GitHub連携で作ったプロジェクトにも使えます。リポジトリ直下で実行してください。

```bash
npx wrangler login
npx wrangler pages deploy public --project-name lextim-preview --branch main
```

ダッシュボードへのドラッグ&ドロップは使わないでください。`functions/` に対応していないため、認証が付きません。

## 検索に出さない設定
`_headers`、`robots.txt`、`index.html` のmetaタグ、`functions/_middleware.js` の4か所に入れています。正式公開のときは、認証とあわせて4か所とも外します。

## 仕様メモ
- 画面幅に合わせて、1440pxのデザインをそのまま拡大縮小して表示します(CSSの`zoom`)。スマホ用レイアウトは未対応です。
- ヒーローのボタンとナビは、画面の下端を基準に配置します。JSが `--dy`(画面の高さ ÷ 倍率 − 900px)を計算します。1440×900のとき `--dy` は0です。
- フォントはGoogle Fonts(Noto Sans JP / Outfit / DM Mono / Bebas Neue)を読み込みます。2.5秒以内にそろわないときは、待たずにオープニングを始めます。
- ナビ・ロゴ・トップへ戻るボタンは、背景に合わせて白黒が反転します(mix-blend-mode: difference)。
- スクロール60px以上で、ヒーローのボタンが右のナビの下へ移動します。
- `/#contact` のようなURLで開くと、オープニングを省略してそのセクションを表示します。
- 「動きを減らす」設定のブラウザでは、動きを止めます。
