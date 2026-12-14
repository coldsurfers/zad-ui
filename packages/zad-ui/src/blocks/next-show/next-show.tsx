import { ButtonLink } from '../../atoms/button'
import { FollowButton } from '../../atoms/follow-button'
import { cx } from '../../cx'
import { ShowRow } from '../../rows/show-row'
import * as styles from './next-show.css'
import type { NextShowProps } from './next-show.types'

/** 팀의 다음 공연 한 건과 따라가기. 자기 폭으로 Wide · Narrow 가 갈린다. */
export function NextShow({
  show,
  following,
  onFollowChange,
  note,
  className,
  ...rest
}: NextShowProps) {
  const tickets = (place: 'row' | 'actions') =>
    show && (
      <ButtonLink
        variant="outline"
        href={show.ticketsHref}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.tickets[place]}
      >
        TICKETS
      </ButtonLink>
    )
  return (
    <div className={cx(styles.container, className)} {...rest}>
      <div className={styles.layout[show ? 'show' : 'none']}>
        {show && (
          <ShowRow
            className={styles.show}
            status="on-sale"
            month={show.month}
            day={show.day}
            headline={show.headline}
            detail={show.detail}
            action={tickets('row')}
          />
        )}
        <FollowButton
          className={styles.follow}
          following={following}
          onClick={() => onFollowChange(!following)}
        />
        {tickets('actions')}
        <p className={styles.note}>{note}</p>
      </div>
    </div>
  )
}
