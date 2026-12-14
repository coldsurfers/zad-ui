import type { ComponentProps } from 'react'

export type TicketLinkProps = Omit<ComponentProps<'a'>, 'target' | 'rel'> & {
  seller: string
  /** DB 가격표 그대로(`전석 44,000원`). */
  price: string
  href: string
}
