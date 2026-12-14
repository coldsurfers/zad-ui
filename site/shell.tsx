import { Icon, Text, type ThemeChoice, ThemeToggle } from '@coldsurfers/zad-ui'
import { useEffect, useRef, useState } from 'react'
import pkg from '../packages/zad-ui/package.json'
import { type DocPage, pages, repo, sections } from './nav'
import { SearchDialog } from './search'
import * as styles from './site.css'

/** 이 높이보다 위로 올라간 제목이 지금 읽는 마디다. 모바일 머리 줄(56)에 여유를 더했다. */
const readLine = 96

type Heading = { id: string; text: string }

/** 오른쪽 목차 — 본문 마디 제목(`Section` 의 h2)을 읽어 만들고, 스크롤을 따라 지금 마디를 칠한다. */
function Toc() {
  const [headings, setHeadings] = useState<Heading[]>([])
  const [active, setActive] = useState('')

  useEffect(() => {
    const nodes = [...document.querySelectorAll<HTMLElement>('h2[data-toc]')]
    setHeadings(nodes.map((node) => ({ id: node.id, text: node.textContent ?? '' })))
    const onScroll = () => {
      const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2
      const passed = nodes.filter((node) => node.getBoundingClientRect().top < readLine)
      setActive((atBottom ? nodes.at(-1) : (passed.at(-1) ?? nodes[0]))?.id ?? '')
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  if (headings.length === 0) return <div />
  return (
    <nav aria-label="이 페이지" className={styles.toc}>
      <Text variant="label" tone="fg-3">
        ON THIS PAGE
      </Text>
      {headings.map((heading) => (
        <a
          key={heading.id}
          href={`#${heading.id}`}
          aria-current={heading.id === active ? 'location' : undefined}
          className={styles.tocLink}
        >
          {heading.text}
        </a>
      ))}
    </nav>
  )
}

function PagerCard({ page, label }: { page?: DocPage; label: 'PREV' | 'NEXT' }) {
  if (!page) return <span />
  return (
    <a href={page.href} className={styles.pagerCard} data-dir={label}>
      <Text as="span" variant="label" tone="fg-3">
        {label}
      </Text>
      <Text as="span" variant="body-strong" className={styles.pagerTitle}>
        {page.title}
      </Text>
      <Text as="span" variant="meta" tone="fg-3" className={styles.oneLine}>
        {page.description}
      </Text>
    </a>
  )
}

/** 페이지 머리 — 묶음 · 제목 · 한 줄 · 소스 링크. 아래 가는 선으로 본문과 가른다. */
function PageHead({ page }: { page: DocPage }) {
  return (
    <header className={styles.pageHead}>
      {page.section && (
        <Text variant="label" tone="brand">
          {page.section}
        </Text>
      )}
      <Text as="h1" variant="post-title">
        {page.title}
      </Text>
      <Text variant="body-ko" tone="fg-2">
        {page.description}
      </Text>
      {page.source && (
        <a href={page.source} className={styles.action}>
          GITHUB 소스 <Icon name="arrow-up-right" size={16} />
        </a>
      )}
    </header>
  )
}

/** 사이드바가 길어 지금 장이 아래에 있으면 가운데까지 내려 둔다. */
function centerCurrent(nav: HTMLElement | null) {
  const current = nav?.querySelector<HTMLElement>('[aria-current="page"]')
  if (nav && current) nav.scrollTop = current.offsetTop - nav.clientHeight / 2
}

function SearchButton({ onOpen }: { onOpen: () => void }) {
  return (
    <button type="button" className={styles.searchButton} onClick={onOpen}>
      <span>검색</span>
      <kbd className={styles.kbd}>⌘K</kbd>
    </button>
  )
}

/** 모든 페이지의 틀 — 왼쪽 사이드바(모바일은 머리 줄 + MENU) · 본문 · 오른쪽 목차 · 이전/다음. */
export function DocsShell({ at, theme }: { at: number; theme: ThemeChoice }) {
  const page = pages[at]
  const [menuOpen, setMenuOpen] = useState(false)
  const search = useRef<HTMLDialogElement>(null)
  const nav = useRef<HTMLElement>(null)
  const openSearch = () => search.current?.showModal()

  useEffect(() => centerCurrent(nav.current), [])

  return (
    <div className={styles.shell} data-menu={menuOpen ? 'open' : undefined}>
      <header className={styles.topbar}>
        <a href="/" className={styles.brand}>
          ZAD-UI
        </a>
        <button type="button" className={styles.barButton} onClick={openSearch}>
          SEARCH
        </button>
        <button
          type="button"
          className={styles.barButton}
          aria-expanded={menuOpen}
          aria-controls="docs-sidebar"
          onClick={() => {
            setMenuOpen(!menuOpen)
            // 모바일 시트는 열린 뒤에야 높이가 생긴다.
            requestAnimationFrame(() => centerCurrent(nav.current))
          }}
        >
          {menuOpen ? 'CLOSE' : 'MENU'}
        </button>
      </header>
      <aside id="docs-sidebar" className={styles.sidebar}>
        <div className={styles.sidebarHead}>
          <a href="/" className={styles.brand}>
            ZAD-UI
          </a>
          <Text as="span" variant="meta" tone="fg-3">
            v{pkg.version}
          </Text>
        </div>
        <SearchButton onOpen={openSearch} />
        <nav ref={nav} aria-label="문서" className={styles.sidebarNav}>
          {sections.map((section) => (
            <div key={section.title ?? 'guide'} className={styles.navGroup}>
              {section.title && (
                <Text variant="label" tone="fg-3" className={styles.navTitle}>
                  {section.title}
                </Text>
              )}
              {section.pages.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={item === page ? 'page' : undefined}
                  className={styles.navLink}
                >
                  {item.title}
                </a>
              ))}
            </div>
          ))}
        </nav>
        <div className={styles.sidebarFoot}>
          <a href={repo} className={styles.action}>
            GITHUB <Icon name="arrow-up-right" size={16} />
          </a>
          <ThemeToggle value={theme.value} onChange={theme.onChange} />
        </div>
      </aside>
      <div className={styles.main}>
        <article data-doc-body className={styles.article}>
          <PageHead page={page} />
          {page.body}
          <nav aria-label="이전 · 다음" className={styles.pager}>
            <PagerCard page={pages[at - 1]} label="PREV" />
            <PagerCard page={pages[at + 1]} label="NEXT" />
          </nav>
        </article>
        <Toc />
      </div>
      <SearchDialog dialogRef={search} />
    </div>
  )
}
