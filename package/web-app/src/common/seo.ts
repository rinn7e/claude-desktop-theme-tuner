/*
 * Copyright (C) 2026 Moremi Vannak
 * SPDX-License-Identifier: MIT
 */

// What search engines read about the site: the title and the description of
// each page, and its canonical address. The build writes them into the HTML
// of each page (`vite.config.ts`) and lists every page in `sitemap.xml`.

export const SITE_URL = 'https://rinn7e.com/claude-desktop-theme-tuner'

// A page the build writes. `path` is where GitHub Pages serves it, below the
// base: each page but the first is a copy of the app at `<path>index.html`,
// so it answers 200 and not 404. Its canonical address is itself.
export type SeoPage = {
  readonly path: string
  readonly title: string
  readonly description: string
}

export const seoPageList: readonly SeoPage[] = [
  {
    path: '/',
    title: 'Claude Desktop Theme Tuner: custom color themes for the Claude app',
    description:
      'Design a custom color theme for the Claude desktop app (Claude Code included), light and dark: pick a preset like Dracula or Rose Pine, tune surfaces, text and code colors, and apply it with a Claude Code mod.',
  },
  {
    path: '/legacy/',
    title: 'Claude Desktop Theme Tuner (legacy): a DevTools theme snippet',
    description:
      'The first Claude Desktop Theme Tuner: pick 13 colors per mode with a live preview of the Claude desktop app, then copy the theme as a DevTools snippet, or share it as a link.',
  },
]

const escapeHtml = (text: string): string =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')

// The HTML of `page`: the placeholders of `index.html` filled in.
// `isIndexed: false` asks search engines to leave the page out (the copy
// GitHub Pages serves for a path it does not know).
export const htmlOfPage = (
  template: string,
  page: SeoPage,
  isIndexed: boolean = true,
): string => {
  const filled = template
    .replaceAll('%SEO_TITLE%', escapeHtml(page.title))
    .replaceAll('%SEO_DESCRIPTION%', escapeHtml(page.description))
    .replaceAll('%SEO_URL%', `${SITE_URL}${page.path}`)
  return isIndexed
    ? filled
    : filled.replace(
        '</head>',
        '  <meta name="robots" content="noindex" />\n  </head>',
      )
}

// The sitemap of every page of the build, for search engines (`sitemap.xml`)
export const sitemapXml = (pageList: readonly SeoPage[]): string =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pageList.map(
      (page) => `  <url><loc>${SITE_URL}${page.path}</loc></url>`,
    ),
    '</urlset>',
    '',
  ].join('\n')
