import type { ComponentProps } from 'react'
import type { TextVariant } from '../../tokens/text'

export type SkeletonProps = Omit<ComponentProps<'span'>, 'children'> & {
  /** 자리를 맡을 글자 스타일. 상자 높이가 그 스타일의 한 줄입니다. */
  variant: TextVariant
  /** 막대 폭(px). 칸보다 넓으면 칸에 맞춥니다. */
  width: number
}
