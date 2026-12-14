import type { ComponentProps } from 'react'

export type SectionHeadLink = {
  href: string
  /** 기본 `ALL`. */
  label?: string
}

export type SectionHeadProps = ComponentProps<'div'> & {
  /** 영문 제목. */
  title: string
  /** 제목 옆 한 줄 메모. */
  note?: string
  /** 없으면 오른쪽 링크를 숨깁니다. */
  link?: SectionHeadLink
}
