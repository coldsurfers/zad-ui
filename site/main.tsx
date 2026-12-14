import '@coldsurfers/zad-ui/fonts'
import { useThemeMode } from '@coldsurfers/zad-ui'
import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { moved, pageIndex, pages } from './nav'
import { DocsShell } from './shell'

/** 링크는 평범한 `<a>` 이고, 없는 파일 주소는 SPA 폴백이 index.html 을 준다. 옮긴 주소는 새 주소로 바꿔 단다. */
const asked = location.pathname.replace(/\/+$/, '') || '/'
const path = moved[asked] ?? asked
if (path !== asked) history.replaceState(null, '', path)
const at = pageIndex(path)
if (at > 0) document.title = `${pages[at].title} — zad-ui`

function Site() {
  const [mode, setMode] = useThemeMode()
  // `<html>` 의 변수는 index.html 이 박은 tokens.css 가 낸다. 고르면 속성만 바꾼다.
  useEffect(() => {
    document.documentElement.dataset.zadTheme = mode
  }, [mode])
  return <DocsShell at={at} theme={{ value: mode, onChange: setMode }} />
}

const root = document.getElementById('root')
if (root) {
  createRoot(root).render(
    <StrictMode>
      <Site />
    </StrictMode>,
  )
}
