# Lextim コーポレートサイト 作業ルール

このリポジトリは、制作担当(VS Code の Claude)だけが触る。仕様、Figma、レビュー、プロンプトはマスター側(別チャット)で管理する。
値と仕様は docs/SPEC.md、進め方は docs/WORKFLOW.md を読むこと。仕様にない判断が必要なときは、実装せずに報告して確認を待つ。

## 守ること
- Lextimロゴの形を変えない。LとTを組み合わせた形で、左上と右下に隙間がある構成を崩さない。
- 採用するデザインは Simple だけ。Concept / Color はアーカイブ済みで使わない。
- Figma は見た目の確認用。動きの正解はコード側。Figma Make は使わない。
- 「AIが作った感じ」にしない。装飾や動きを、指示にないまま足さない。
- 指示にない変更をしない。特に、指示対象外のページ、セクションの見た目を変えない(差分0を確認する)。
- コミットメッセージに Co-Authored-By の行を付けない。
- push は、マスターの許可があるときだけ。main へのマージも同じ。
- Basic認証のID/パスワードを、コード、ログ、会話、スクリーンショットに出さない。値は Cloudflare の Secret(BASIC_USER / BASIC_PASS)だけで管理する。

## 技術メモ
- 静的サイト。公開物は public/ 配下。ビルドなし。
- フォント: Noto Sans JP、Outfit、DM Mono、Bebas Neue(トップへ戻るリングのみ)。
- 1440px幅で組み、CSS zoom(--z)で拡大縮小する。
- 固定レイヤー(.tl .gn .btt)は mix-blend-mode: difference。.hb(カジュアル面談・エントリーのボタン)は白地に黒枠の通常表示で、blendしない。.btt はホバー中だけ normal に戻る。
- 状態は #site のクラスで管理する(noanim, s3, s4, s5, s6)。
- JS が止まっても表示が壊れないこと(public/css/fallback.css)。
