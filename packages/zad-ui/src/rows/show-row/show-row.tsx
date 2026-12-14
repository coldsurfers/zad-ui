import { cx } from '../../cx'
import * as styles from './show-row.css'
import type { ShowRowProps } from './show-row.types'

/** 공연 한 건. 날짜 칸에는 날(월 · 일)이나 시작 시각 하나가 선다. */
export function ShowRow({
  month,
  day,
  time,
  headline,
  detail,
  status,
  action,
  className,
  ...rest
}: ShowRowProps) {
  return (
    <div className={cx(styles.root, className)} {...rest}>
      <div className={styles.date}>
        {time == null ? (
          <>
            <span className={styles.month[status]}>{month}</span>
            <span className={styles.day[status]}>{day}</span>
          </>
        ) : (
          <span className={styles.time[status]}>{time}</span>
        )}
      </div>
      <div className={styles.where}>
        <span className={styles.headline[status]}>{headline}</span>
        <span className={styles.detail[status]}>{detail}</span>
      </div>
      {action}
    </div>
  )
}
