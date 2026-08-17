# ページ別status台帳

`expected / reviewed / unreviewed` の根拠となる台帳。1行が1つの翻訳対象ページに対応する。

更新規則

- 対象ページを確定した時点で全行を作る。ページ数だけで進捗を判断せず、`構造数` に原文の主要構造の数を記録する。
- statusは実際のファイルとレビュー結果に一致させる。翻訳ファイルを作っただけで `reviewed` にしない。
- AI実行ループの「確定」で更新し、翻訳の変更と同じcommitに含める。
- upstream更新で既存訳に影響が出たページは `needs-update` に戻す。

status の意味

| status | 意味 |
| --- | --- |
| `untranslated` | 原文はあるが日本語訳がない |
| `translating` | 翻訳中。レビュー未完了 |
| `translated` | 翻訳済みだがレビュー未完了 |
| `reviewed` | 6ステップレビュー完了（`unreviewed = 0`） |
| `needs-update` | upstream更新により既存訳の更新が必要 |
| `out-of-scope` | 対象外（理由を備考に書く） |

構造数 は「見出し・コード・リスト・表・blockquote・Callout・リンク」など、レビュー単位の根拠として数えた原文の構造要素数。数え方は `config/project.md` に定める。

## 台帳

| 原文パス | 日本語版パス | status | 構造数 | 最終確認SHA | 備考 |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

## 集計

`確定` のたびに再計算する。

- expected（対象ページ数）: `0`
- reviewed: `0`
- unreviewed: `0`
- out-of-scope: `0`
