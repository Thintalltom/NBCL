import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useNavigate, useParams } from 'react-router-dom'

import Home from '../fXkFQ6cooktnDccSNoyTVY.frame'
import About from '../rJJactBkvW4ZDHCdhqyk2w.frame'
import TheGame from '../xsMksJHwja6CQoCaxAX8F5.frame'
import News from '../csDFsVrV5gkaxySWdRXn3x.frame'
import Article from '../s8yxJ8zK1tMrE7Gvy7oWoZ.frame'
import Media from '../sRx17JRYP4goeqoyfbSrZp.frame'
import Contact from '../uSdhd51k9sAqnbrfh541Bm.frame'
import type { Lang } from '../shared/nbcl/i18n'
import type { Page } from '../shared/nbcl/types'

export const viewport = 'web'
export const args = { language: 'en' }
export const argTypes = { language: { control: 'select', options: ['en', 'pcm', 'yo', 'ha', 'ig'] } }

const PAGE_TO_PATH: Record<Page, string> = {
  home: '/',
  about: '/about',
  game: '/game',
  news: '/news',
  article: '/article',
  media: '/media',
  contact: '/contact',
}

type Props = Partial<typeof args> & { start?: string }

function useShared(language: string) {
  const navigate = useNavigate()
  const [lang, setLang] = useState<Lang>(language as Lang)
  useEffect(() => setLang(language as Lang), [language])
  const onNavigate = (p: Page, id?: string) => {
    navigate(p === 'article' && id ? `/article/${id}` : PAGE_TO_PATH[p])
    window.scrollTo({ top: 0 })
  }
  return { lang, onLangChange: setLang, onNavigate }
}

function AppRoutes({ language }: { language: string }) {
  const shared = useShared(language)
  return (
    <Routes>
      <Route path="/" element={<Home {...shared} />} />
      <Route path="/about" element={<About {...shared} />} />
      <Route path="/game" element={<TheGame {...shared} />} />
      <Route path="/news" element={<News {...shared} />} />
      <Route path="/article/:id" element={<ArticleWrapper {...shared} />} />
      <Route path="/media" element={<Media {...shared} />} />
      <Route path="/contact" element={<Contact {...shared} />} />
      <Route path="*" element={<Home {...shared} />} />
    </Routes>
  )
}

function ArticleWrapper({ lang, onLangChange, onNavigate }: ReturnType<typeof useShared>) {
  const { id } = useParams<{ id: string }>()
  return <Article lang={lang} onLangChange={onLangChange} onNavigate={onNavigate} articleId={id ?? 'season-launch'} />
}

export default function Prototype(props: Props) {
  const { language } = { ...args, ...props }
  return (
    <BrowserRouter>
      <AppRoutes language={language} />
    </BrowserRouter>
  )
}
