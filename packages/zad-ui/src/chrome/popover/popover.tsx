import { cx } from '../../cx'
import * as styles from './popover.css'
import type { PopoverProps } from './popover.types'

/**
 * 바깥 누름 · Esc 로 닫는다(브라우저 popover 의 light dismiss 와 같은 규칙). 열린 다른 Popover 도 이 누름에 닫혀 하나만 남는다.
 * @returns 떼어 낼 때 단 듣기를 걷는 함수
 */
const lightDismiss = (details: HTMLDetailsElement | null) => {
  if (details == null) return
  const closeOutside = (event: PointerEvent) => {
    if (!details.open) return
    if (event.target instanceof Node && details.contains(event.target)) return
    details.open = false
  }
  const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || !details.open) return
    details.open = false
    details.querySelector<HTMLElement>(':scope > summary')?.focus()
  }
  document.addEventListener('pointerdown', closeOutside)
  details.addEventListener('keydown', closeOnEscape)
  return () => {
    document.removeEventListener('pointerdown', closeOutside)
    details.removeEventListener('keydown', closeOnEscape)
  }
}

/**
 * 누르면 아래로 뜨는 작은 상자(글 머리 ⋯ 메뉴). 바깥을 누르거나 Esc 로 닫힌다.
 * @remarks `<details>` 라 스크립트 전에도 열고 닫힌다. 바깥 닫기는 하이드레이션 뒤부터라 부르는 쪽은 클라이언트 부품이다.
 */
export function Popover({
  trigger,
  triggerLabel,
  triggerClassName,
  children,
  className,
  ...rest
}: PopoverProps) {
  return (
    <details ref={lightDismiss} className={cx(styles.root, className)} {...rest}>
      <summary aria-label={triggerLabel} className={cx(styles.trigger, triggerClassName)}>
        {trigger}
      </summary>
      <div className={styles.panel}>{children}</div>
    </details>
  )
}
