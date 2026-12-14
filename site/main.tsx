import '@coldsurfers/zad-ui/fonts'
import { Footer, SiteNav, useThemeMode } from '@coldsurfers/zad-ui'
import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { DocsLayout, links, pageAt, pageIndex } from './nav'
import * as styles from './site.css'

const note = 'Figma yungzad-ui 시트와 같은 이름 · 같은 예시'

/** 링크는 평범한 `<a>` 이고, 없는 파일 주소는 SPA 폴백이 index.html 을 준다. 옛 `/components` 는 첫 부품으로 바꿔 단다. */
const asked = location.pathname.replace(/\/+$/, '') || '/'
const path = asked === '/components' ? '/components/button' : asked
if (path !== asked) history.replaceState(null, '', path)
const at = pageIndex(path)
if (at > 0) document.title = `${pageAt(at).label} — zad-ui`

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
      <main className={styles.page}>
        <DocsLayout at={at} />
      </main>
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
