import type { ComponentProps, ReactNode } from 'react'
import type { ThemeChoice } from '../../atoms/theme-toggle'
import type { NavAccount, NavLink } from '../menu-sheet'

export type SiteNavProps = ComponentProps<'header'> & {
  brand: string
  /** 없으면 브랜드는 글자로만 남습니다. */
  brandHref?: string
  links: NavLink[]
  /** 모바일 메뉴 시트의 링크. 비우면 `links` 를 그대로 씁니다. */
  sheetLinks?: NavLink[]
  account: NavAccount
  /** 없으면 SEARCH 를 그리지 않습니다(데스크톱 · 모바일 둘 다). */
  onSearch?: () => void
  /** 메뉴 시트 맨 아래 한 줄. */
  note: ReactNode
  /** 넘기면 데스크톱은 SEARCH 앞, 모바일은 메뉴 시트에 테마 토글을 놓습니다. */
  theme?: ThemeChoice
}
