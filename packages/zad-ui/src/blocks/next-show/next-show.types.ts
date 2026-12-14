import type { ComponentProps, ReactNode } from 'react'

export type NextShowEvent = {
  month: string
  day: string
  headline: string
  detail: string
  ticketsHref: string
}

export type NextShowProps = ComponentProps<'div'> & {
  /** 다음 공연. 없으면 따라가기와 안내만 남습니다. */
  show?: NextShowEvent
  following: boolean
  onFollowChange: (following: boolean) => void
  note: ReactNode
}
