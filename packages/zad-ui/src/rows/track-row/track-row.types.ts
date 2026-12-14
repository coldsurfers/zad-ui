import type { ComponentProps } from 'react'

export type TrackRowProps = ComponentProps<'div'> & {
  /** 번호 글자 그대로(`01`). */
  no: string
  title: string
  /** 길이 글자 그대로(`3:12`). 비우면 그 칸을 그리지 않습니다(나오기 전 곡). */
  duration?: string
  /** 듣는 중이면 바탕을 깔고 번호 · 제목을 분홍으로. */
  playing?: boolean
}
