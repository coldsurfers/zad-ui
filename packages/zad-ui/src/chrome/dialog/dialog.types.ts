import type { ComponentProps, ReactNode } from 'react'

/** 부르는 쪽은 `ref` 로 `showModal()` 을 부르고 `onClose` 만 듣는다. */
export type DialogProps = Omit<ComponentProps<'dialog'>, 'title'> & {
  /** 모바일 머리 줄의 브랜드(Menu sheet 와 같은 자리). */
  brand: ReactNode
  /** 맨 위 분홍 한 단어(FOLLOW). label 스타일이라 영문. */
  kicker: string
  title: ReactNode
  lead?: ReactNode
  /** 맨 아래 fg-3 글. */
  footnote?: ReactNode
  /** 단계마다 바뀌는 칸. 항목 사이 24. */
  children: ReactNode
}
