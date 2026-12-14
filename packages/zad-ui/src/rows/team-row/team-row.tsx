import { cx } from '../../cx'
import * as styles from './team-row.css'
import type { TeamRowProps } from './team-row.types'

/** 팀 한 줄. 그림 · 이름 · 고른 이유 · 다음 공연. */
export function TeamRow({ art, name, meta, reason, next, className, ...rest }: TeamRowProps) {
  return (
    <div className={cx(styles.root, className)} {...rest}>
      <div className={styles.art}>{art}</div>
      <div className={styles.info}>
        <span className={styles.name}>{name}</span>
        {meta != null && <span className={styles.meta}>{meta}</span>}
        {reason != null && <p className={styles.reason}>{reason}</p>}
      </div>
      {next != null && (
        <div className={styles.next}>
          <span className={styles.nextLabel}>NEXT</span>
          <span className={styles.nextDate}>{next}</span>
        </div>
      )}
    </div>
  )
}
