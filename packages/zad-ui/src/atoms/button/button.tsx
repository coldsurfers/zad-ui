import type { MouseEvent } from 'react'
import { cx } from '../../cx'
import { button, buttonSpinner } from './button.css'
import type { ButtonLinkProps, ButtonProps } from './button.types'

/** 처리 중 누름을 막는다. `disabled` 를 쓰면 제출 중인 버튼의 name · value 가 폼 값에서 빠져 쓰지 않는다. */
function stayBusy(event: MouseEvent<HTMLButtonElement>) {
  event.preventDefault()
}

/** 행동 하나. Primary 는 화면당 하나. */
export function Button({
  variant,
  icon,
  loading = false,
  type = 'button',
  className,
  children,
  onClick,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(button[variant], className)}
      onClick={loading ? stayBusy : onClick}
      {...rest}
      aria-busy={loading || undefined}
      aria-disabled={loading ? true : rest['aria-disabled']}
    >
      {loading ? (
        <span aria-hidden="true" className={buttonSpinner[variant]} />
      ) : (
        icon && <span aria-hidden="true">{icon}</span>
      )}
      {children}
    </button>
  )
}

/** Button 과 같은 모양의 링크. */
export function ButtonLink({ variant, icon, className, children, ...rest }: ButtonLinkProps) {
  return (
    <a className={cx(button[variant], className)} {...rest}>
      {icon && <span aria-hidden="true">{icon}</span>}
      {children}
    </a>
  )
}
