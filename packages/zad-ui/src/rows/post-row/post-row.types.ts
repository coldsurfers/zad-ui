import type { ComponentProps } from 'react'

export type PostRowProps = ComponentProps<'a'> & {
  /** 영문 세 글자(`SEP`). */
  month: string
  /** 두 자리(`26`). */
  day: string
  title: string
  /** 한 줄 요약. 넘치면 말줄임, 모바일에선 숨깁니다. 비우면 그 줄을 그리지 않습니다. */
  excerpt?: string
  /** 태그 줄 글자 그대로(`LORA · LOCAL MODEL`). 비우면 그 줄을 그리지 않습니다. */
  tags?: string
}
