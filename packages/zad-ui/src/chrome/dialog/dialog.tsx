import { type MouseEvent, type PointerEvent, useId } from 'react'
import { Button } from '../../atoms/button'
import { cx } from '../../cx'
import * as styles from './dialog.css'
import type { DialogProps } from './dialog.types'

const close = (event: MouseEvent<HTMLElement>) => event.currentTarget.closest('dialog')?.close()

/** 뒤 막(::backdrop)을 누르면 닫는다. 막 누름은 dialog 자신에 오고 창 상자 밖이다(스크롤바는 안). */
const closeOutside = (event: PointerEvent<HTMLDialogElement>) => {
  if (event.target !== event.currentTarget) return
  const box = event.currentTarget.getBoundingClientRect()
  const inside =
    event.clientX >= box.left &&
    event.clientX <= box.right &&
    event.clientY >= box.top &&
    event.clientY <= box.bottom
  if (!inside) event.currentTarget.close()
}

/**
 * 화면 위에 뜨는 창. 데스크톱은 가운데 440 창, 모바일은 전체 시트.
 * 네이티브 dialog 라 Esc · CLOSE · 뒤 막 누름이 모두 `close` 이벤트 하나로 온다.
 */
export function Dialog({
  brand,
  kicker,
  title,
  lead,
  footnote,
  children,
  className,
  onPointerDown,
  ...rest
}: DialogProps) {
  const titleId = useId()
  return (
    <dialog
      aria-labelledby={titleId}
      className={cx(styles.root, className)}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        closeOutside(event)
      }}
      {...rest}
    >
      <div className={styles.bar}>
        <span className={styles.brand}>{brand}</span>
        <Button variant="text" onClick={close}>
          CLOSE
        </Button>
      </div>
      <div className={styles.body}>
        <div className={styles.top}>
          <p className={styles.kicker}>{kicker}</p>
          <Button variant="text" className={styles.desktopOnly} onClick={close}>
            CLOSE
          </Button>
        </div>
        <div className={styles.head}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          {lead && <p className={styles.lead}>{lead}</p>}
        </div>
        <div className={styles.content}>{children}</div>
        {footnote && <p className={styles.footnote}>{footnote}</p>}
      </div>
    </dialog>
  )
}
