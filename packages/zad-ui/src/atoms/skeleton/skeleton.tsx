import { cx } from '../../cx'
import * as styles from './skeleton.css'
import type { SkeletonProps } from './skeleton.types'

/**
 * 불러오는 동안 글자 한 줄 자리. 상자는 그 글자 스타일의 한 줄, 막대는 대문자 높이라 다 읽은 뒤에도 줄이 안
 * 밀린다. 화면 낭독기에는 안 읽히니 부르는 쪽이 「불러오는 중」 한 줄을 따로 둔다.
 */
export function Skeleton({ variant, width, className, ...rest }: SkeletonProps) {
  return (
    <span aria-hidden className={cx(styles.line[variant], className)} {...rest}>
      <span className={styles.bar} style={{ inlineSize: width }} />
    </span>
  )
}
