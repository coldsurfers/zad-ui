import type { ComponentProps } from 'react'

export type InputProps = ComponentProps<'input'> & {
  /** 영문 라벨. */
  label: string
  /** 있으면 오류 상태가 되고 아래에 이 문구를 보입니다. */
  error?: string
}
