import { Icon } from '../../atoms/icon'
import { cx } from '../../cx'
import * as styles from './ticket-link.css'
import type { TicketLinkProps } from './ticket-link.types'

/** 예매처 한 곳 = 한 줄. 줄 전체가 새 탭 링크다. */
export function TicketLink({ seller, price, href, className, ...rest }: TicketLinkProps) {
  return (
    <a
      {...rest}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cx(styles.root, className)}
    >
      <span className={styles.who}>
        <span className={styles.seller}>{seller}</span>
        <span className={styles.price}>{price}</span>
      </span>
      <Icon name="arrow-up-right" />
    </a>
  )
}
