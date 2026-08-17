import { defineConfig } from 'vitepress'

const siteUrl = '{{SITE_URL}}'
const siteTitle = '{{OSS_NAME}} 日本語ドキュメント'
const siteDescription = '{{OSS_NAME}}公式ドキュメントの非公式日本語版'

export default defineConfig({
  lang: 'ja',
  title: siteTitle,
  description: siteDescription,
  cleanUrls: true,
  appearance: true,
  transformHead({ pageData }) {
    const pagePath = pageData.relativePath === 'index.md'
      ? '/'
      : `/${pageData.relativePath.replace(/\.md$/, '')}`
    const pageUrl = new URL(pagePath, siteUrl).toString()
    const pageTitle = pageData.relativePath === 'index.md'
      ? siteTitle
      : `${pageData.title || siteTitle} | ${siteTitle}`

    return [
      ['link', { rel: 'canonical', href: pageUrl }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:type', content: pageData.relativePath === 'index.md' ? 'website' : 'article' }],
      ['meta', { property: 'og:url', content: pageUrl }],
      ['meta', { property: 'og:description', content: pageData.description || siteDescription }],
    ]
  },
  themeConfig: {
    // nav と sidebar は Project Adapter。config/project.md の「公開構造」の決定に従って埋める。
    // ページを追加したバッチと同じcommitで更新する。
    nav: [],
    sidebar: [],
    outline: { level: [2, 3], label: '目次' },
    docFooter: { prev: '前のページ', next: '次のページ' },
    darkModeSwitchLabel: 'テーマ',
    lightModeSwitchTitle: 'ライトテーマに切り替え',
    darkModeSwitchTitle: 'ダークテーマに切り替え',
    sidebarMenuLabel: 'メニュー',
    returnToTopLabel: 'ページの先頭へ',
    externalLinkIcon: true,
    socialLinks: [
      { icon: 'github', link: 'https://github.com/{{UPSTREAM_REPO}}' },
    ],
    footer: {
      message: '{{OSS_NAME}}公式ドキュメントの非公式日本語版です。',
      copyright: '原文の著作権は{{OSS_NAME}}のコントリビューターに帰属します。',
    },
  },
})
