import { cx } from '../../cx'
import * as styles from './pick-note.css'
import type { PickNoteProps } from './pick-note.types'

/** 고른 사람의 한마디와 서명. 왼쪽 분홍 선이 깃발이다. */
export function PickNote({
  quote,
  byLabel = 'PICKED BY',
  picker,
  date,
  className,
  ...rest
}: PickNoteProps) {
  return (
    <figure className={cx(styles.root, className)} {...rest}>
      <blockquote className={styles.quote}>{quote}</blockquote>
      <figcaption className={styles.by}>
        <span className={styles.byLabel}>{byLabel}</span>
        <span className={styles.picker}>{picker}</span>
        <span className={styles.date}>{date}</span>
      </figcaption>
    </figure>
  )
}
