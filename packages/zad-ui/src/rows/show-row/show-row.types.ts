import type { ComponentProps, ReactNode } from 'react'

export type ShowStatus = 'on-sale' | 'sold-out' | 'past'

/** 날짜 칸 — 날(월 · 일) 또는 같은 날 목록의 시작 시각 하나. 둘을 같이 줄 수 없다. */
export type ShowRowWhen =
  | {
      /** 영문 세 글자(`JAN`). */
      month: string
      day: string
      time?: never
    }
  | {
      /** `20:00` · `TBA`. 날짜 칸에 혼자 섭니다. */
      time: string
      month?: never
      day?: never
    }

export type ShowRowProps = ComponentProps<'div'> &
  ShowRowWhen & {
    /** 도시나 공연 이름. */
    headline: ReactNode
    /** 공연장. */
    detail: ReactNode
    /** 글자 색만 바꿉니다. 버튼은 `action` 으로 따로 넣습니다. */
    status: ShowStatus
    action?: ReactNode
  }
