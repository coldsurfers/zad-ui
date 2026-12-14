import type { ComponentProps, ReactNode } from 'react'
import type { ThemeChoice } from '../../atoms/theme-toggle'

export type NavLink = {
  href: string
  label: string
}

/** 계정 자리 — 로그인 전엔 누르면 로그인 창을 여는 버튼(LOG IN), 뒤엔 계정 화면으로 가는 링크(ME). */
export type NavAccount = NavLink | { label: string; onClick: () => void }

export type MenuSheetProps = Omit<ComponentProps<'dialog'>, 'open' | 'onClose' | 'ref'> & {
  open: boolean
  /** CLOSE · Esc · 링크 누름에서 부릅니다. */
  onClose: () => void
  brand: string
  links: NavLink[]
  account: NavAccount
  note: ReactNode
  /** 넘기면 아래 칸 맨 위에 테마 토글을 놓습니다. */
  theme?: ThemeChoice
}
