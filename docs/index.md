---
layout: home
title: '{{OSS_NAME}} 日本語ドキュメント'
description: '{{OSS_NAME}}公式ドキュメントの非公式日本語版'
hero:
  name: '{{OSS_NAME}}'
  text: 日本語ドキュメント
  tagline: '{{OSS_NAME}}公式ドキュメントの非公式日本語版'
  actions:
    # 入口ページが決まったら brand ボタンを追加する。
    # - theme: brand
    #   text: はじめる
    #   link: /essentials/installation
    - theme: alt
      text: 公式ドキュメント
      link: '{{OFFICIAL_DOCS_URL}}'
features:
  - title: 原文に忠実
    details: 見出し、説明、コード例、表、注記を省略せずに翻訳しています。
  - title: upstreamに追従
    details: 公式ドキュメントの更新を検出し、影響範囲だけを日本語版へ反映します。
  - title: 用語を統一
    details: 訳語と表記を用語集で統一し、ページをまたいでも読み方が変わらないようにしています。
---

このページはテンプレートの初期状態です。`config/project.md` で決めた公開構造に合わせて、次を書き換えてください。

- hero の brand ボタン（入口ページへのリンク）を有効にする
- features をこのプロジェクトの実態に合わせる
- この段落を削除する
