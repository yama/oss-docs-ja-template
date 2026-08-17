# Project Adapter

このOSS固有の仕様と作業単位のSSOT。OSSが変わっても共通する責務は `notes/oss-docs-ja-workflow.md`（Common Core）に置き、ここには「このOSSではどうするか」だけを書く。

未決定の項目は `未決定` と書き、決めた時点で `state/decisions.md` に経緯を残してから更新する。

## 1. upstream

- repository: `{{UPSTREAM_REPO}}`
- branch: `{{UPSTREAM_BRANCH}}`
- 原文ルート: `{{UPSTREAM_DOCS_ROOT}}`
- 公式サイト: {{OFFICIAL_DOCS_URL}}
- 原文の保存先: `upstream/docs/`（原文ルートからの相対パスを維持する）
- 日本語訳の保存先: `docs/`（`upstream/docs/` と同じ相対パス）
- 原文ライセンス: {{UPSTREAM_LICENSE}}

## 2. 対象ページの発見方法

- 発見方法: 未決定（例: navigationファイルを正本にする / 原文ルートのMarkdownを全走査する）
- 対象範囲: 未決定
- 対象外とするもの: 未決定（例: CHANGELOG、コントリビューター向け文書、実行デモ専用ページ）

対象ページを確定したら `state/pages.md` に全行を作る。

## 3. 原文取得と同期

- 取得方法: 未決定（例: `.github/workflows/sync-upstream.yml` の日次実行）
- `.upstream-version` の意味: `upstream/docs/` に保存した原文スナップショットのupstream commit SHA。全ページの翻訳完了を示さない。
- `.upstream-version` の更新条件: upstream差分の日本語訳への反映が完了した時点で更新する。未翻訳の変更が残る場合は更新しない。
- upstream原文だけの更新と日本語訳の更新は別commitにする。
- 削除・改名・移動の扱い: 未決定

## 4. バッチ単位

1バッチ = 1チェックポイント = 1commit を基本にする。

既定の粒度

| 原文の規模 | バッチ単位 |
| --- | --- |
| 短いページ（構造要素が少なく、コード例も数個） | 2〜4ページ |
| 標準的なページ | 1〜2ページ |
| 長いページ（節が多い、表やコード例が多い） | 1ページ |
| 特に長いページ | 1ページを見出し・節単位に分割し、節ごとにレビューして1ページ全体で確定する |

ページ数ではなく、レビューを維持できる情報量でバッチを決める。判断基準は `state/pages.md` の `構造数`。

自律的な縮小

作業単位が大きすぎると判断したときは、停止せずに次の順で縮小して続行する。

```text
複数ページ → 1ページ → 見出し・節単位
```

見出し・節単位でもレビュー精度を維持できない場合だけ、現在バッチをcleanに確定して停止する。

セッションの目安

- 1セッションで複数バッチを継続する。バッチ完了は停止理由ではない。
- コンテキスト限界が近づいたら、現在バッチを確定して `state/` を更新し、新しいセッションで再開する。

## 5. 構造数の数え方

`state/pages.md` の `構造数` は、次を数える。数え方を途中で変えない。

- 見出し（H2以上）
- コードブロック
- リスト（連続する1つのリストを1つと数える）
- 表
- blockquote / Callout / admonition
- 画像
- 外部リンクと内部リンク（本文リンクのみ。navigationは含めない）

## 6. 原文の構造仕様

調査して記入する。未調査の項目を空欄のまま翻訳を始めない。

- 独自Markdown拡張: 未決定
- Callout / admonition の記法: 未決定
- コードフェンスの言語名（VitePressが解釈できない言語の扱い）: 未決定
- 裸のHTMLを含むコード例の扱い: 未決定
- HTMLアンカーの扱い: 未決定
- frontmatterの扱い: 未決定
- 実行デモ・インタラクティブ例の扱い: 未決定（再現するか、説明用コード例だけ残すか）

## 7. 公開構造

- 公開基盤: VitePress
- URL方針: `cleanUrls: true`
- nav / sidebar の正本: `docs/.vitepress/config.ts`
- navigationの更新責任: ページ追加時に同じバッチで更新する
- 未翻訳ページへのリンク方針: 未決定（推奨: 日本語版に未翻訳ページへの相対リンクを残さず、公式サイトの対応URLへ向ける）
- index / トップページの扱い: 未決定

## 8. build・deploy・公開確認

- build: `npm run docs:build`
- diff check: `git diff --check`
- 出力パス: `docs/.vitepress/dist/`
- deploy: `.github/workflows/deploy.yml`（rsync over SSH）
- deploy先パス: `{{DEPLOY_PATH}}`
- 必要なSecrets: `DEPLOY_HOST`、`DEPLOY_USER`、`DEPLOY_SSH_KEY`、`DEPLOY_PORT`（任意）
- 公開URL: {{SITE_URL}}
- 公開確認ページ: 未決定（異なるカテゴリの代表ページを3つ以上決める）

`rsync --delete` は、deploy先ディレクトリがこのサイト専用であることを確認した場合だけ使う。

## 9. 人間レビューの範囲

- 公開前に人間が確認する範囲: 未決定
- 公開停止基準: 未決定

全ページの全文再レビューを一律の条件にはしない。判断保留を完了扱いにしない。
