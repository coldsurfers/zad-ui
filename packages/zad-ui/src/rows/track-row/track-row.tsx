import { cx } from '../../cx'
import * as styles from './track-row.css'
import type { TrackRowProps } from './track-row.types'

/** 앨범 수록곡 한 줄. */
export function TrackRow({ no, title, duration, playing, className, ...rest }: TrackRowProps) {
  const state = playing ? 'playing' : 'idle'
  return (
    <div className={cx(styles.root[state], className)} {...rest}>
      <span className={styles.no[state]}>{no}</span>
      <span className={styles.title[state]}>{title}</span>
      {duration != null && <span className={styles.duration}>{duration}</span>}
    </div>
  )
}
