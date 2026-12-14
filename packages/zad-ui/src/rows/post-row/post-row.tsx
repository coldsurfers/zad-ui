import { cx } from '../../cx'
import * as styles from './post-row.css'
import type { PostRowProps } from './post-row.types'

/** 글 한 줄. 줄 전체가 그 글로 가는 링크다. */
export function PostRow({ month, day, title, excerpt, tags, className, ...rest }: PostRowProps) {
  return (
    <a className={cx(styles.root, className)} {...rest}>
      <span className={styles.date}>
        <span className={styles.month}>{month}</span>
        <span className={styles.day}>{day}</span>
      </span>
      <span className={styles.body}>
        <span className={styles.title}>{title}</span>
        {excerpt && <span className={styles.excerpt}>{excerpt}</span>}
        {tags && <span className={styles.tags}>{tags}</span>}
      </span>
    </a>
  )
}
