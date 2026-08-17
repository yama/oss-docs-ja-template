# {{OSS_NAME}} 日本語ドキュメント開発ガイド

## プロジェクト目的

このリポジトリは、`{{UPSTREAM_REPO}}` の `{{UPSTREAM_BRANCH}}` にある公式ドキュメントを、日本の開発者向けに翻訳・ローカライズする非公式プロジェクトです。

- upstream repository: `{{UPSTREAM_REPO}}`
- upstream branch: `{{UPSTREAM_BRANCH}}`
- 原文ルート: `{{UPSTREAM_DOCS_ROOT}}`
- 公式サイト: {{OFFICIAL_DOCS_URL}}
- 公開サイト: {{SITE_URL}}

技術的な意味、仕様、APIは公式ドキュメントを正とします。翻訳は逐語訳ではなく、意味と情報量を維持した自然な日本語を目指します。

## 開発原則

- **YAGNI**: MVPに不要な抽象化・自動化・設定を追加しない。
- **KISS**: より単純な方法で要件を満たせる場合は、それを選ぶ。
- **SSOT**: 翻訳方針・用語・Adapter仕様・作業状態は、それぞれ定められた正本だけで管理する。
- **PIE**: コード、設定、ディレクトリ、文書から意図を読み取りやすくする。

## ディレクトリの役割

- `docs/`: 公開する日本語ドキュメントとVitePress設定。
- `upstream/`: 対応するupstream原文スナップショット。日本語化しない。
- `config/`: Adapter仕様・翻訳方針・用語集のSSOT。
- `state/`: 作業状態のSSOT。セッションをまたぐメモリとして使う。
- `notes/`: OSS横断の標準ワークフロー文書。
- `.github/workflows/`: upstream同期とデプロイの自動化。

## 作業開始時に必ず読むもの

チャット履歴に依存せず、次のファイルだけから作業状態を復元する。

1. `AGENTS.md`（このファイル）
2. `state/progress.md` — 現在位置、次バッチ、未解決事項、停止理由
3. `state/pages.md` — ページ別のstatus台帳
4. `state/decisions.md` — 過去の判断とその理由
5. `config/project.md` — Project Adapter（このOSS固有の仕様）
6. `config/translation-rules.md` — 翻訳方針
7. `config/glossary.yml` — 用語
8. `.upstream-version` — 原文スナップショットの基準SHA
9. `notes/oss-docs-ja-workflow.md` — 標準ワークフロー（判断に迷ったときの根拠）

翻訳ルールそのものをこのファイルへ重複させない。ルールは `config/translation-rules.md`、OSS固有仕様は `config/project.md` に置く。

## AI実行ループ

作業を単発で終了させず、次のループで継続する。数十ページあっても、このループで最後まで進めることを前提に設計している。

```text
選択 → 実行 → 検証 → 確定 → 次へ
```

### 選択

`state/progress.md` の「次のバッチ候補」と `state/pages.md` のstatusから、次のバッチを決める。対象範囲、既存の未コミット変更、前回の確定状態を確認する。バッチの粒度は `config/project.md` の「バッチ単位」に従う。

### 実行

Adapterの単位で翻訳・レビューし、必要なnavigation・index・READMEを更新する。長いページは見出しや意味単位に分割する。

### 検証

- 6ステップレビュー（後述）を完了し、`expected / reviewed / unreviewed` を照合する。
- `unreviewed = 0` を確認する。
- `config/project.md` で定めたbuildコマンドとdiff checkを実行する。

### 確定

次回復元可能なチェックポイントとして確定する。

1. `state/pages.md` の対象ページのstatusを更新する。
2. `state/progress.md` の基準情報・現在のバッチ・次のバッチ候補・検証結果を更新する。
3. 新しい判断をしたときだけ `state/decisions.md` へ追記する。
4. `git commit`（必要なら `git push`）する。state更新は同じコミットに含める。

### 次へ

停止条件に該当しなければ、そのまま次のバッチへ進む。

## 継続条件と停止条件

### 継続する（次のバッチへ進む）

次を満たして安全に確定できたら、確認を求めず次のバッチへ進む。

- 対象作業が完了している。
- レビュー対象が確認済みで `unreviewed = 0` である。
- buildとdiff checkが成功している。
- `state/` を更新してcommit済みで、次回そこから復元できる。

### 停止理由にしないもの

次は停止理由にならない。チェックポイントを作ったこと自体を停止理由にしない。

- 1バッチが終わった。
- 数ページ、数コミット進んだ。
- カテゴリやセクションが1つ完了した。
- 区切りがよい。
- 作業量が多そうに見える。

### 停止する

AIだけで安全に継続できない場合だけ、現在バッチを可能な範囲でcleanに確定して停止する。

- 既存ルールでは判断できない新仕様が出た。
- レビュー未完了、または判断保留が残る。
- build、diff check、リンク、state更新が失敗した。
- upstreamの重大変更、対象範囲の再定義、MVP方針との衝突。
- 認証、秘密情報、外部権限など人間判断が必要になった。
- 実際のコンテキスト限界により、レビュー精度・指示保持・安全性が低下した。

停止するときは、`state/progress.md` の「停止した理由」と「未解決事項」を埋めてからcommitする。コンテキスト限界で停止した場合は、そこまでをcleanに確定すれば、新しいセッションが `state/` から続きを再開できる。

## 6ステップレビュー

ボリュームの大きいページでは、翻訳が途中の節・説明・表・コード例を落とすことがある。それを検出して修正するのがこのレビューの主目的である。省略は欠陥として扱う（`config/translation-rules.md` の「省略の防止」）。

ページまたは差分ごとに、次の6ステップを維持する。

1. 原文の見出し、コード、リスト、blockquote、表、リンク、アンカーなどを列挙する。
2. 構造と情報量からレビュー単位を決める。
3. 単位ごとに翻訳・構造確認・意味確認を行う。
4. 各単位の完了状態を記録する。
5. `expected / reviewed / unreviewed` を照合する。
6. `unreviewed = 0` を確認してレビューCoverageを完了する。

レビュー単位は固定行数ではなく、見出し、段落、コード例、表、Calloutなどの意味のまとまりを基本にする。新規ページはページ全体、差分更新は変更箇所と影響する前後文脈を対象にする。

`unreviewed = 0` はCoverage完了条件であり、翻訳に欠落・誤訳がないことの証明ではない。

```text
Review Coverage complete ≠ Translation correctness/completeness guaranteed
```

このため、全ページが揃った時点で、ページ単位レビューとは別に最終全体監査（Completion Gate）を行う。手順は `notes/oss-docs-ja-workflow.md` の7章に従う。

## 完了の定義

- **翻訳完了**: 全対象ページが存在し、ページ単位レビューと人間確認が完了し、`unreviewed = 0` で、最終全体監査がPASSしている。
- **プロジェクト完了**: 翻訳完了に加えて、build成功、deploy成功、公開URLの正常応答、asset取得、navigation動作、複数カテゴリの代表ページ確認、READMEと公開状態の一致を確認している。

翻訳ファイルを作っただけではプロジェクト完了としない。
