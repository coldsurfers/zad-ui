import type { ComponentProps, ReactNode } from 'react'
import type { NavLink } from '../menu-sheet'

/** 링크 열 하나 — 머리말(「BROWSE」)과 그 아래 링크. */
export type FooterColumn = {
  title: string
  links: readonly NavLink[]
}

/**
 * 아래 줄 왼쪽 — 법무 둘 또는 링크 몇 개.
 * @remarks 법무는 처리방침이 밝은 글자(fg), 약관은 fg-2 — 처리방침을 다른 고지와 구분되게 두라는 개인정보 보호법 시행령 §31 을 모양이 박는다. 링크는 모두 fg-2.
 */
export type FooterBottom =
  | { legal: { terms: NavLink; privacy: NavLink }; links?: never }
  | { links: readonly NavLink[]; legal?: never }

export type FooterProps = ComponentProps<'footer'> &
  FooterBottom & {
    brand: string
    /** 브랜드 아래 한 줄. */
    tagline: string
    /** 문의 — 보통 `mailto:`. */
    contact: NavLink
    columns: readonly FooterColumn[]
    /** 출처 한 줄. */
    note: ReactNode
    copyright: string
  }
