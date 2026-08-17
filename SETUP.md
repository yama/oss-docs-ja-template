# 新しいOSS用リポジトリの立ち上げ手順

このテンプレートから作ったリポジトリを、対象OSS用に確定するための手順。AIに実行させる場合は、この文書をそのまま指示として渡してよい。

完了したらこのファイルは削除する。以降の作業手順は `AGENTS.md` に従う。

## 0. 前提

- 1つのOSSにつき1リポジトリ。
- リポジトリ名は `<oss>-docs-ja` を基本にする（例: `alpinejs-docs-ja`、`livewire4-docs-ja`）。
- 判断した内容は `state/decisions.md` に記録する。

## 1. プレースホルダを置換する

次のプレースホルダを全ファイルで置換する。

| プレースホルダ | 意味 | 例 |
| --- | --- | --- |
| `{{OSS_NAME}}` | 表示に使うOSS名 | `Alpine.js` |
| `{{REPO_NAME}}` | リポジトリ名 / npmパッケージ名 | `alpinejs-docs-ja` |
| `{{UPSTREAM_REPO}}` | upstreamリポジトリ | `alpinejs/alpine` |
| `{{UPSTREAM_BRANCH}}` | upstreamブランチ | `main` |
| `{{UPSTREAM_DOCS_ROOT}}` | 原文ルート | `packages/docs/src/en` |
| `{{OFFICIAL_DOCS_URL}}` | 公式ドキュメントURL | `https://alpinejs.dev` |
| `{{SITE_URL}}` | 日本語版の公開URL | `https://alpinejs-docs-ja.kyms.jp` |
| `{{DEPLOY_PATH}}` | deploy先の絶対パス | `/home/user/www/alpinejs-docs-ja` |
| `{{UPSTREAM_LICENSE}}` | 原文のライセンス | `MIT License` |

置換対象の確認と実行。

```shell
grep -rn '{{' --exclude-dir=.git --exclude-dir=node_modules .
```

置換後に同じコマンドで残りがないことを確認する。

## 2. 原文と公開構造を調査する

`config/project.md` の `未決定` を埋める。埋める前に翻訳を始めない。

- [ ] upstreamの正本、branch、原文ルートを特定した。
- [ ] 対象ページの発見方法と対象範囲を決めた（navigationファイルが正本か、全走査か）。
- [ ] 対象外にするページとその理由を決めた。
- [ ] 独自Markdown、Callout、表、コードフェンス、HTMLアンカー、frontmatterの仕様を調査した。
- [ ] 実行デモ・インタラクティブ例を再現するかを決めた。
- [ ] 未翻訳ページへのリンク方針を決めた。
- [ ] nav / sidebarとURLの対応を決めた。
- [ ] 翻訳しない識別子を `config/translation-rules.md` に追記した。
- [ ] 用語の最小版を `config/glossary.yml` に用意した。

## 3. 原文を取得する

- [ ] `upstream/docs/` に原文スナップショットを取得した（原文ルートからの相対パスを維持）。
- [ ] `.upstream-version` を取得元のcommit SHAに更新した。
- [ ] `.github/workflows/sync-upstream.yml.template` を `sync-upstream.yml` にリネームし、取得対象の指定をこのOSS用に修正した。
- [ ] リポジトリ設定の Settings → Actions → General で「Allow GitHub Actions to create and approve pull requests」を有効にした（無効だと同期PRの作成に失敗する）。
- [ ] upstream原文だけのcommitとして確定した。

## 4. ページ台帳を作る

- [ ] `state/pages.md` に対象ページの全行を作った（status は `untranslated`）。
- [ ] 各行の `構造数` を記録した。
- [ ] `expected` を集計した。

## 5. 公開基盤を用意する

- [ ] `package.json` の `name` を修正した。
- [ ] `npm install` が成功した。
- [ ] `docs/.vitepress/config.ts` の nav / sidebar を対象OSSの構成で埋めた。
- [ ] `docs/index.md` をこのプロジェクト向けに書き換えた。
- [ ] `npm run docs:build` が成功した。
- [ ] `.github/workflows/deploy.yml.template` を `deploy.yml` にリネームし、`DEPLOY_PATH` を確認した。
- [ ] GitHub Secrets（`DEPLOY_HOST`、`DEPLOY_USER`、`DEPLOY_SSH_KEY`、必要なら `DEPLOY_PORT`）を設定した。
- [ ] deploy先ディレクトリがこのサイト専用であることを確認した（`rsync --delete` を使うため）。

## 6. ライセンスと公開案内

- [ ] 原文のライセンスを確認し、`LICENSE`（または `LICENSE.md`）を用意した。
- [ ] `README.md` を、テンプレートの説明からこのプロジェクトの説明へ書き換えた。
- [ ] 非公式プロジェクトであることと公式サイトへの案内を明記した。

## 7. 最初のループを検証する

- [ ] 代表的な1ページでAI実行ループ（選択 → 実行 → 検証 → 確定 → 次へ）を一周した。
- [ ] 長く複雑なページでも6ステップを確認した。
- [ ] 新規翻訳と差分更新を少なくとも1件ずつ検証した。
- [ ] `expected / reviewed / unreviewed` を照合し、`unreviewed = 0` を確認した。
- [ ] `state/progress.md` と `state/pages.md` が実態と一致している。
- [ ] 新しいセッションが `state/` だけを読んで作業を再開できることを確認した。

小さいページだけで検証完了としない。短いページと複雑なページ、新規ページと差分更新、buildと公開確認の両方を確認する。

## 8. 立ち上げ完了

- [ ] `SETUP.md` を削除した。
- [ ] `state/progress.md` のフェーズを `新規翻訳` に更新した。
- [ ] `state/decisions.md` に初期化時の判断を記録した。
