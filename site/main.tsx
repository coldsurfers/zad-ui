import '@coldsurfers/zad-ui/fonts'
import { Footer, SiteNav, useThemeMode } from '@coldsurfers/zad-ui'
import { type ComponentType, type ReactNode, StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { ComponentIndex, ComponentPage, findDoc } from './components'
import { CssOnly, Foundations, Intro, TypeScale } from './docs'
import * as styles from './site.css'

/** 주소 하나에 페이지 하나. 링크는 평범한 `<a>` 이고, 없는 파일 주소는 SPA 폴백이 index.html 을 준다. */
const pages: Record<string, { label: string; Page: ComponentType }> = {
  '/tokens': { label: 'TOKENS', Page: Foundations },
  '/type': { label: 'TYPE', Page: TypeScale },
  '/components': { label: 'COMPONENTS', Page: ComponentIndex },
  '/css': { label: 'CSS', Page: CssOnly },
}

const links = Object.entries(pages).map(([href, { label }]) => ({ href, label }))

const note = 'Figma yungzad-ui 시트와 같은 이름 · 같은 예시'

/** 주소 → 탭 제목 · 페이지. 부품은 `/components/:slug`, 모르는 주소는 첫 화면(설치). */
function route(path: string): { title?: string; page: ReactNode } {
  const known = pages[path]
  if (known) return { title: known.label, page: <known.Page /> }
  const doc = findDoc(path.match(/^\/components\/([\w-]+)$/)?.[1] ?? '')
  if (doc) return { title: doc.title, page: <ComponentPage doc={doc} /> }
  return { page: <Intro /> }
}

const { title, page } = route(location.pathname.replace(/\/+$/, ''))
if (title) document.title = `${title} — zad-ui`

function Site() {
  const [mode, setMode] = useThemeMode()
  // `<html>` 의 변수는 index.html 이 박은 tokens.css 가 낸다. 고르면 속성만 바꾼다.
  useEffect(() => {
    document.documentElement.dataset.zadTheme = mode
  }, [mode])
  return (
    <>
      <SiteNav
        brand="ZAD-UI"
        brandHref="/"
        links={links}
        account={{ href: '/', label: 'INSTALL' }}
        note={note}
        theme={{ value: mode, onChange: setMode }}
      />
      <main className={styles.page}>{page}</main>
      <Footer
        brand="ZAD-UI"
        tagline="yung zad 디자인 시스템"
        contact={{ href: 'mailto:imcoldsurf@gmail.com', label: '문의 imcoldsurf@gmail.com' }}
        columns={[{ title: 'DOCS', links }]}
        links={[{ href: 'https://coldsurf.io', label: 'coldsurf.io' }]}
        note={note}
        copyright="© COLDSURF"
      />
    </>
  )
}

const root = document.getElementById('root')
if (root) {
  createRoot(root).render(
    <StrictMode>
      <Site />
    </StrictMode>,
  )
}
