# oss-docs-ja-template

任意のOSS公式ドキュメントを日本語化するプロジェクトのテンプレートリポジトリ。1つのOSSにつき1リポジトリを作る。

`livewire4-docs-ja` と `alpinejs-docs-ja` の実証結果を、次のOSSへ再利用できる形にまとめている。数十ページ規模でもAIが最後まで自走して翻訳を進められるように、実行ループ・レビュー・作業状態の永続化を組み合わせている。

## 使い方

1. このリポジトリをテンプレートとして新しいリポジトリを作る。
2. `SETUP.md` の手順を実行する（プレースホルダの置換と `config/project.md` の確定）。
3. `SETUP.md` を削除する。
4. 以降は `AGENTS.md` に従って作業する。

## 構成

| パス | 役割 |
| --- | --- |
| `AGENTS.md` | エージェントの入口。実行ループ、継続・停止条件、6ステップレビュー |
| `SETUP.md` | 立ち上げ手順。完了したら削除する |
| `config/project.md` | Project Adapter。このOSS固有の仕様のSSOT |
| `config/translation-rules.md` | 翻訳方針のSSOT |
| `config/glossary.yml` | 用語のSSOT |
| `state/progress.md` | 作業状態。現在位置、次バッチ、検証結果、停止理由 |
| `state/pages.md` | ページ別status台帳。`expected / reviewed / unreviewed` の根拠 |
| `state/decisions.md` | 判断ログ（追記のみ） |
| `notes/oss-docs-ja-workflow.md` | OSS横断の標準ワークフロー（Common Core） |
| `docs/` | 公開する日本語ドキュメントとVitePress設定 |
| `upstream/` | upstream原文スナップショット。日本語化しない |
| `.upstream-version` | 原文スナップショットのupstream commit SHA |
| `.github/workflows/` | upstream同期とdeploy（`.template` を外して有効化） |

## 設計の要点

### 3層に分ける

- **Common Core**: OSSが変わっても共通する責務 → `notes/oss-docs-ja-workflow.md`
- **Project Adapter**: 対象OSSごとに決める具体仕様 → `config/project.md`
- **保留**: 必要性・安全性が実証されていないもの → 導入しない

### AI実行ループ

```text
選択 → 実行 → 検証 → 確定 → 次へ
```

停止条件を列挙するだけではAIが過度に保守的に停止する。そのため `AGENTS.md` では「停止理由にしないもの」を明示している。バッチ完了、数ページ・数コミットの進捗、カテゴリ完了、区切りのよさは停止理由にならない。

ループの記述は `AGENTS.md` が運用上の正本、`notes/oss-docs-ja-workflow.md` がその根拠。ワークフロー文書を改訂したときは `AGENTS.md` も合わせて更新する。

### 状態の永続化

チャット履歴に依存せず、`state/` と `config/` だけから次のセッションが作業を再開できる状態を保つ。コンテキスト限界で停止しても、cleanに確定していれば新しいセッションが続きを進められる。

### レビューは省略検出のため

AIはボリュームの大きいページで途中の節・説明・表・コード例を落とすことがある。原文の構造を列挙してからレビュー単位を決め、`expected / reviewed / unreviewed` を照合するのは、この省略を検出して補完するため。

`unreviewed = 0` はCoverage完了条件であり、翻訳の正しさの証明ではない。

```text
Review Coverage complete ≠ Translation correctness/completeness guaranteed
```

そのため全ページが揃った時点で、ページ単位レビューとは別に最終全体監査（Completion Gate）を行う。

### バッチ単位

1バッチ = 1チェックポイント = 1commit。粒度の既定値と自律的な縮小規則は `config/project.md` の「バッチ単位」にある。

## 意図的に含めていないもの

`notes/oss-docs-ja-workflow.md` の12章で保留としているもの。実証されるまでテンプレートには入れない。

- 共通翻訳Skill / 共通Review Skill
- AST、coverage unit、Coverage DB、翻訳管理DB
- 全OSS共通CI、自動意味完全性判定、全自動翻訳
- 各プロジェクト固有のVitePressテーマ（テンプレートは素のVitePressに留める）
