import { ButtonLink } from '../../atoms/button'
import { cx } from '../../cx'
import * as styles from './section-head.css'
import type { SectionHeadProps } from './section-head.types'

/** 섹션 머리. 위 굵은 선 + 영문 제목 + 한 줄 메모 + ALL 링크. */
export function SectionHead({ title, note, link, className, ...rest }: SectionHeadProps) {
  return (
    <div className={cx(styles.root, className)} {...rest}>
      <div className={styles.heading}>
        <h2 className={styles.title}>{title}</h2>
        {note != null && <p className={styles.note}>{note}</p>}
      </div>
      {link && (
        <ButtonLink variant="text" href={link.href}>
          {link.label ?? 'ALL'}
        </ButtonLink>
      )}
    </div>
  )
}
