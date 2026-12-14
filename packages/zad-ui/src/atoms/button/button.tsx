import { cx } from '../../cx'
import { button } from './button.css'
import type { ButtonLinkProps, ButtonProps } from './button.types'

/** 행동 하나. Primary 는 화면당 하나. */
export function Button({
  variant,
  icon,
  type = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={cx(button[variant], className)} {...rest}>
      {icon && <span aria-hidden="true">{icon}</span>}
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
