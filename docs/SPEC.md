# 仕様メモ(Figma 確定値)

Figma ファイル: bLDX7KFNU4IUVoGra6GfU7 ページ「10 Simple / PC」
フレーム: トップ 53:107 / サービス 65:747 / 採用 12:14 / お知らせ 12:337 / 職種詳細 12:203, 23:199, 23:390, 23:581, 23:772, 23:963, 23:1154

## カラー
--ink #0b0c0e / --bg #f4f5f5 / --mute #7a808a / --line #d5d8dc / --acc #FF5B14

## トップのヒーロー(1440幅)
- 見出し .big: 152px / Black(900) / line-height 1.10 / letter-spacing -.035em
- ロゴ: 308×308px(= 275 × 1.12)。最終位置 translate(820px,177px) scale(1.12)。中心 x=974。縦は見出しブロックの中央に合わせる。
- 見出しブロックの上端 y=99。見出し y=164。ローテーション行 y=546、リード文 y=654。
- 採用ページのヒーロー見出しは 148px(比率は同じ)。

## 縦が短い画面での縮小(--hk)
- --hk = clamp(0.6, (vh/z − 251) / 609, 1)(vh は innerHeight、z は --z)
- .herob に transform: scale(var(--hk)); transform-origin: 0 0
- ロゴ最終位置: translate(calc(974px − 154px × var(--hk)), calc(99px + 78px × var(--hk))) scale(calc(1.12 × var(--hk)))
- 目的: 文章とボタンを重ねない。高さ約584px未満は対象外(レスポンシブ段階で再検討)。

## 背景 TR(連続用紙の穴)= クラス .pf
- 穴: 中心 x=24 と x=1416、36px ピッチ、最初の穴の中心 y=18、直径10px、色 rgba(11,12,14,.16)
- 罫線: x=47 と x=1391 に 1px、色 rgba(11,12,14,.10)
- 使う場所: トップのヒーロー、下層ページのヒーロー/タイトル領域だけ。本文、FAQ、フォーム、問い合わせ、フッターには使わない。
- 使うときは、1440幅で組む領域に付ける。中の要素には position と z-index:1 を指定する。
- 768px未満では非表示にする予定(レスポンシブ対応時)。

## 下層ページ
- 実装済み: サービス(public/service/index.html)。共通部品は public/css/lower.css と public/js/lower.js。
- 下層ページのセクション見出し(Process、Contact など)は 40px。トップのセクション見出しは 28px(Figmaの仕様どおり。統一するかは未決)。
- 固定位置のブランド426 / ナビ469 は、1440×900のときの値。ほかの高さでは、トップと同じく画面の下端を基準に動く。
- ナビの初期位置は、ヒーロー下端を --nav0 で測って決める。
- グローバルナビの初期位置(確定): スクロール0のとき、ナビの積み(エントリーボタンの下端)を、ヒーロー下端の罫線に合わせる。スクロール60px超で、トップと同じ固定位置(ブランド y=426 / ナビ y=469)へ動く。
- サービスページの区切り罫線は、本文幅(x=88〜1112、幅1024)。全幅にしない。ナビのボタンと重なるため。
- 職種詳細のタイトルは必ず1行。font-size = min(120px, 1024 ÷ 120px時の自然幅)、下限は PC 56px / SP 約28px。職種が増えても同じ規則で収める(小さなJSか、タイトルごとの幅変数)。

## 公開環境
- Cloudflare Pages プロジェクト lextim-preview(https://lextim-preview.pages.dev)
- Production ブランチ: main。Preview: main 以外のすべてのブランチ。ビルド出力: public。
- Basic認証: functions/_middleware.js。BASIC_USER / BASIC_PASS が未設定なら 503 で閉じる。
- noindex: 4か所(_headers、robots.txt、index.html の meta、functions/_middleware.js)。正式公開のときは、4か所とも外す。

## 未確定
- 会社名の表記(合同会社 / 株式会社)
- 「(仮コピー)」とお知らせのサンプル文
- favicon / OGP
- マーキーの一時停止
- LEXTIMのワードマークの字形(Figmaは専用の字形。実装は Outfit)と、ブランドの縦位置(約4pxのずれ)。トップと下層をまとめて仕上げで合わせる。
- 「できること」の罫線の長さ(現状は、Figmaどおり文字幅まで)。
