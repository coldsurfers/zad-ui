import { useState } from 'react'
import { Button, ButtonLink } from '../../atoms/button'
import { ThemeToggle } from '../../atoms/theme-toggle'
import { cx } from '../../cx'
import { MenuSheet } from '../menu-sheet'
import * as styles from './site-nav.css'
import type { SiteNavProps } from './site-nav.types'

/** 맨 위. 데스크톱은 링크를 펼치고, 모바일은 MENU 로 메뉴 시트를 연다. */
export function SiteNav({
  brand,
  brandHref,
  links,
  sheetLinks,
  account,
  onSearch,
  note,
  theme,
  className,
  ...rest
}: SiteNavProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className={cx(styles.root, className)} {...rest}>
      <a className={styles.brand} href={brandHref}>
        {brand}
      </a>
      <nav className={styles.links}>
        {links.map((link) => (
          <a key={link.href} className={styles.link} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <div className={styles.actions}>
        {theme && <ThemeToggle {...theme} className={cx(styles.theme, styles.desktopOnly)} />}
        {onSearch && (
          <Button variant="text" onClick={onSearch}>
            SEARCH
          </Button>
        )}
        {'href' in account ? (
          <ButtonLink variant="outline" href={account.href} className={styles.desktopOnly}>
            {account.label}
          </ButtonLink>
        ) : (
          <Button variant="outline" onClick={account.onClick} className={styles.desktopOnly}>
            {account.label}
          </Button>
        )}
        <Button variant="text" className={styles.mobileOnly} onClick={() => setMenuOpen(true)}>
          MENU
        </Button>
      </div>
      <MenuSheet
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        brand={brand}
        links={sheetLinks ?? links}
        account={account}
        note={note}
        theme={theme}
      />
    </header>
  )
}
