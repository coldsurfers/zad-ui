import type { ComponentProps, ReactNode } from 'react'

export type TeamRowProps = ComponentProps<'div'> & {
  /** 56×80 그림 칸. 보통 `<Art size="thumb" />`. */
  art: ReactNode
  /** 이름. 옆에 꼬리표(`<Tag>`)를 붙일 때는 이름과 꼬리표를 함께 넘깁니다. */
  name: ReactNode
  /** 장르 · 도시(`SLUDGE · SEOUL`). 비우면 그 칸을 그리지 않습니다. */
  meta?: string
  /** 고른 이유 한 줄. 두 줄에서 자릅니다. 비우면 그 칸을 그리지 않습니다. */
  reason?: string
  /** 다음 공연 날짜(`01.17 SAT`). 없으면 NEXT 칸을 숨깁니다. */
  next?: string
}
