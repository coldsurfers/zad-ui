import type { ComponentProps } from 'react'

export type PickNoteProps = ComponentProps<'figure'> & {
  quote: string
  /** 서명 앞 라벨. 기본 `PICKED BY`. */
  byLabel?: string
  /** 고른 사람(`@zad`). */
  picker: string
  /** 고른 날(`12.08`). */
  date: string
}
