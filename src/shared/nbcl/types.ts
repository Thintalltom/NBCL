import type { Lang } from './i18n'

export type Page = 'home' | 'about' | 'game' | 'news' | 'article' | 'media' | 'contact'

/** Props every NBCL screen accepts so the prototype can drive it. */
export type SiteProps = {
  lang?: Lang
  onLangChange?: (lang: Lang) => void
  onNavigate?: (page: Page, articleId?: string) => void
}
