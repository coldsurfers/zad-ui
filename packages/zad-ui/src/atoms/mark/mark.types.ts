import type { ComponentProps } from 'react'
import type { markPaths } from './mark.constants'

export type MarkName = keyof typeof markPaths

export type MarkProps = ComponentProps<'svg'> & {
  name: MarkName
  /** 가로세로 px. 버튼 앞 자리가 16 입니다. */
  size?: number
}
