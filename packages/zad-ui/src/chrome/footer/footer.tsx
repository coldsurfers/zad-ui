import { cx } from '../../cx'
import * as styles from './footer.css'
import type { FooterProps } from './footer.types'

/** 맨 아래. 위에 브랜드 · 문의와 링크 열, 아래 줄에 법무 둘(또는 링크)과 출처 · 저작권. */
export function Footer({
  brand,
  tagline,
  contact,
  columns,
  legal,
  links,
  note,
  copyright,
  className,
  ...rest
}: FooterProps) {
  return (
    <footer className={cx(styles.root, className)} {...rest}>
      <div className={styles.top}>
        <div className={styles.info}>
          <span className={styles.brand}>{brand}</span>
          <p className={styles.tagline}>{tagline}</p>
          <a className={styles.link} href={contact.href}>
            {contact.label}
          </a>
        </div>
        <nav className={styles.columns}>
          {columns.map((column) => (
            <div key={column.title} className={styles.column}>
              <p className={styles.columnTitle}>{column.title}</p>
              <div className={styles.columnLinks}>
                {column.links.map((link) => (
                  <a key={link.href} className={styles.link} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </div>
      <div className={styles.bottom}>
        <div className={styles.legal}>
          {legal ? (
            <>
              <a className={styles.link} href={legal.terms.href}>
                {legal.terms.label}
              </a>
              <a className={styles.privacy} href={legal.privacy.href}>
                {legal.privacy.label}
              </a>
            </>
          ) : (
            links?.map((link) => (
              <a key={link.href} className={styles.link} href={link.href}>
                {link.label}
              </a>
            ))
          )}
        </div>
        <div className={styles.source}>
          <p className={styles.note}>{note}</p>
          <p className={styles.note}>{copyright}</p>
        </div>
      </div>
    </footer>
  )
}
