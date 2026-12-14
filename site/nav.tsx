import { Text } from '@coldsurfers/zad-ui'
import type { ReactNode } from 'react'
import { atoms } from './atoms'
import { blocks } from './blocks'
import { chrome } from './chrome'
import { ComponentPage } from './components'
import { CssOnly, Foundations, Intro, TypeScale } from './docs'
import { rows } from './rows'
import { slugOf } from './sheet'
import * as styles from './site.css'

type DocPage = { href: string; label: string; page: ReactNode }

type NavSection = { title: string; pages: DocPage[] }

/** 사이드바 한 줄 = 페이지 한 장. 안내 넷 다음에 부품 묶음 넷이 시트 순서대로 온다. */
const sections: NavSection[] = [
  {
    title: 'GUIDE',
    pages: [
      { href: '/', label: 'INSTALL', page: <Intro /> },
      { href: '/tokens', label: 'TOKENS', page: <Foundations /> },
      { href: '/type', label: 'TYPE', page: <TypeScale /> },
      { href: '/css', label: 'CSS ONLY', page: <CssOnly /> },
    ],
  },
  ...[atoms, rows, blocks, chrome].map((group) => ({
    title: group.title,
    pages: group.docs.map((doc) => ({
      href: `/components/${slugOf(doc)}`,
      label: doc.title,
      page: <ComponentPage doc={doc} group={group.title} />,
    })),
  })),
]

/** 이전 · 다음은 묶음 경계를 넘어 사이드바 순서대로 잇는다. */
const pages = sections.flatMap((section) => section.pages)

/** 머리 · 모바일 메뉴에 거는 큰 갈래. 부품은 첫 장으로 간다. */
export const links = [
  { href: '/tokens', label: 'TOKENS' },
  { href: '/type', label: 'TYPE' },
  { href: '/components/button', label: 'COMPONENTS' },
  { href: '/css', label: 'CSS' },
]

/** 주소에 맞는 페이지 순번. 모르는 주소는 첫 장(설치). */
export const pageIndex = (path: string) =>
  Math.max(
    0,
    pages.findIndex((page) => page.href === path),
  )

export const pageAt = (at: number) => pages[at]

function NavList({ current }: { current: DocPage }) {
  return (
    <>
      {sections.map((section) => (
        <div key={section.title} className={styles.tocGroup}>
          <Text variant="meta" tone="fg-3">
            {section.title}
          </Text>
          {section.pages.map((page) => (
            <a
              key={page.href}
              href={page.href}
              aria-current={page === current ? 'page' : undefined}
              className={styles.tocLink}
            >
              {page.label}
            </a>
          ))}
        </div>
      ))}
    </>
  )
}

function PagerLink({ page, label }: { page?: DocPage; label: string }) {
  if (!page) return <span />
  return (
    <a href={page.href} className={styles.pagerLink}>
      <Text as="span" variant="meta" tone="fg-3">
        {label}
      </Text>
      <Text as="span" variant="label">
        {page.label}
      </Text>
    </a>
  )
}

/** 모든 페이지의 틀 — 사이드바(데스크톱) · 목차 접기(모바일) · 본문 · 이전/다음. */
export function DocsLayout({ at }: { at: number }) {
  const current = pages[at]
  return (
    <div className={styles.docs}>
      <nav aria-label="문서" className={styles.toc}>
        <NavList current={current} />
      </nav>
      <div className={styles.article}>
        <details className={styles.mobileToc}>
          <summary className={styles.mobileTocSummary}>INDEX · {current.label}</summary>
          <nav aria-label="문서" className={styles.mobileTocList}>
            <NavList current={current} />
          </nav>
        </details>
        {current.page}
        <nav aria-label="이전 · 다음" className={styles.pager}>
          <PagerLink page={pages[at - 1]} label="PREV" />
          <PagerLink page={pages[at + 1]} label="NEXT" />
        </nav>
      </div>
    </div>
  )
}
