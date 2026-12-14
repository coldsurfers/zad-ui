import { Button, ButtonLink } from '../../atoms/button'
import { Icon } from '../../atoms/icon'
import { ThemeToggle } from '../../atoms/theme-toggle'
import { cx } from '../../cx'
import * as styles from './menu-sheet.css'
import type { MenuSheetProps } from './menu-sheet.types'

const showModal = (dialog: HTMLDialogElement | null) => {
  if (dialog && !dialog.open) dialog.showModal()
}

/** 모바일 MENU 가 여는 전체 화면 메뉴. 네이티브 dialog 라 Esc 로 닫힌다. */
export function MenuSheet({
  open,
  onClose,
  brand,
  links,
  account,
  note,
  theme,
  className,
  ...rest
}: MenuSheetProps) {
  if (!open) return null
  return (
    <dialog ref={showModal} className={cx(styles.root, className)} onClose={onClose} {...rest}>
      <div className={styles.head}>
        <span className={styles.brand}>{brand}</span>
        <Button variant="text" onClick={onClose}>
          CLOSE
        </Button>
      </div>
      <nav className={styles.links}>
        {links.map((link) => (
          <a key={link.href} className={styles.item} href={link.href} onClick={onClose}>
            <span className={styles.label}>{link.label}</span>
            <Icon name="arrow-right" />
          </a>
        ))}
      </nav>
      <div className={styles.foot}>
        {theme && <ThemeToggle {...theme} />}
        {'href' in account ? (
          <ButtonLink variant="outline" href={account.href}>
            {account.label}
          </ButtonLink>
        ) : (
          <Button
            variant="outline"
            onClick={() => {
              onClose()
              account.onClick()
            }}
          >
            {account.label}
          </Button>
        )}
        <p className={styles.note}>{note}</p>
      </div>
    </dialog>
  )
}
