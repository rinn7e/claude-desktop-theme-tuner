/*
 * Copyright (C) 2026 Moremi Vannak
 * SPDX-License-Identifier: MIT
 */
import { describe, expect, it } from 'vitest'

import {
  type Screen,
  homeScreen,
  legacyScreen,
  urlOf,
} from '../src/common/destination'
import {
  SITE_URL,
  htmlOfPage,
  seoPageList,
  sitemapXml,
} from '../src/common/seo'

const template =
  '<html><head><title>%SEO_TITLE%</title><meta name="description" content="%SEO_DESCRIPTION%" /><link rel="canonical" href="%SEO_URL%" /></head><body></body></html>'

// Every screen of the app that is a page of its own. A new screen fails the
// type check here until it is added, and then the test below until it has
// its entry in `seoPageList`, which gives it a copy of the app at its path
// and puts it in the sitemap. The page not found is left out of search.
const pageOfScreen: Record<
  Exclude<Screen['_tag'], 'NotFoundScreen'>,
  Screen
> = {
  HomeScreen: homeScreen,
  LegacyScreen: legacyScreen,
}

const withTrailingSlash = (path: string): string =>
  path.endsWith('/') ? path : `${path}/`

describe('search data', () => {
  it('has an entry for every page of the app, for search engines and the sitemap', () => {
    const seoPathList = seoPageList.map((page) => page.path)
    Object.values(pageOfScreen).forEach((screen) => {
      expect(seoPathList).toContain(withTrailingSlash(urlOf(screen) ?? ''))
    })
  })

  it('fills in the head of each page with its own title and address', () => {
    seoPageList.forEach((page) => {
      const html = htmlOfPage(template, page)
      expect(html).toContain(`<title>${page.title}</title>`)
      expect(html).toContain(`href="${SITE_URL}${page.path}"`)
      expect(html).not.toContain('%SEO_')
      expect(html).not.toContain('noindex')
    })
  })

  it('leaves the not found copy out of search', () => {
    const [firstPage] = seoPageList
    expect(firstPage).toBeDefined()
    if (firstPage !== undefined) {
      expect(htmlOfPage(template, firstPage, false)).toContain(
        '<meta name="robots" content="noindex" />',
      )
    }
  })

  it('lists every page in the sitemap', () => {
    const xml = sitemapXml(seoPageList)
    seoPageList.forEach((page) => {
      expect(xml).toContain(`<loc>${SITE_URL}${page.path}</loc>`)
    })
  })
})
