import props from 'virtual:zad-props'
import type { ReactNode } from 'react'
import { atoms } from './atoms'
import { blocks } from './blocks'
import { chrome } from './chrome'
import { ComponentPage } from './components'
import { CssOnly, Foundations, Intro, TypeScale } from './docs'
import { rows } from './rows'
import { slugOf } from './sheet'

export const repo = 'https://github.com/coldsurfers/zad-ui'

/** 문서 한 장. 사이드바 · 머리 · 검색 · 이전/다음이 모두 이 모양 하나를 읽는다. */
export type DocPage = {
  href: string
  title: string
  /** 제목 아래 한 줄. 검색 · 이전/다음 카드에도 쓴다. */
  description: string
  /** 사이드바 묶음 이름. 머리 맨 위 빵부스러기가 된다. */
  section?: string
  /** GitHub 의 부품 폴더. */
  source?: string
  body: ReactNode
}

type NavSection = { title?: string; pages: Omit<DocPage, 'section'>[] }

const guide: NavSection = {
  pages: [
    {
      href: '/',
      title: '시작하기',
      description:
        'yung zad 의 디자인 시스템입니다. night · bone 두 테마, 글자 10종, 부품 24종을 React 부품과 CSS 변수 한 장으로 냅니다.',
      body: <Intro />,
    },
    {
      href: '/css',
      title: 'CSS 변수만 쓰기',
      description:
        '정적 HTML · PDF 처럼 React 가 없는 곳은 tokens.css 한 장을 불러옵니다. 글꼴은 Google Fonts 의 Montserrat · Noto Sans KR 로 받습니다.',
      body: <CssOnly />,
    },
  ],
}

const foundations: NavSection = {
  title: 'FOUNDATIONS',
  pages: [
    {
      href: '/tokens',
      title: '토큰',
      description: '부품은 역할 색만 씁니다. 테마를 바꾸면 같은 이름에 다른 값이 들어갑니다.',
      body: <Foundations />,
    },
    {
      href: '/type',
      title: '글자',
      description:
        'Montserrat 와 Noto Sans KR. 대문자 스타일은 글자 상자를 대문자 높이로 자릅니다.',
      body: <TypeScale />,
    },
  ],
}

/** 부품 묶음 넷 — 시트 순서 그대로. 소스 폴더는 Props 타입이 선언된 곳이다. */
const components: NavSection[] = [atoms, rows, blocks, chrome].map((group) => ({
  title: group.title,
  pages: group.docs.map((doc) => {
    const table = props[doc.component]
    return {
      href: `/components/${slugOf(doc)}`,
      title: doc.component,
      description: doc.note,
      source: table && `${repo}/tree/main/${table.source}`,
      body: <ComponentPage doc={doc} />,
    }
  }),
}))

export const sections = [guide, foundations, ...components].map((section) => ({
  title: section.title,
  pages: section.pages.map((page): DocPage => ({ ...page, section: section.title })),
}))

/** 이전 · 다음 · 검색이 도는 순서. 사이드바 순서와 같다. */
export const pages = sections.flatMap((section) => section.pages)

/** 옮긴 주소. 옛 목록은 첫 부품으로, 제목에서 만들던 `follow` 는 export 이름으로. */
export const moved: Record<string, string> = {
  '/components': '/components/button',
  '/components/follow': '/components/follow-button',
}

/** 주소에 맞는 페이지 순번. 모르는 주소는 첫 장(시작하기). */
export const pageIndex = (path: string) =>
  Math.max(
    0,
    pages.findIndex((page) => page.href === path),
  )
