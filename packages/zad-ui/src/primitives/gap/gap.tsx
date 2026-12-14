import { gap } from './gap.css'
import type { GapProps } from './gap.types'

/** 여백 한 칸. 여백은 margin 이 아니라 이 부품으로 낸다. */
export function Gap({ size }: GapProps) {
  return <div aria-hidden className={gap[size]} />
}
