import { cx } from '../../cx'
import { tag } from './tag.css'
import type { TagProps } from './tag.types'

/** 발매 상태 꼬리표(OUT NOW · SINGLE · LIVE). Solid 는 화면당 한 번. */
export function Tag({ variant, className, ...rest }: TagProps) {
  return <span className={cx(tag[variant], className)} {...rest} />
}
