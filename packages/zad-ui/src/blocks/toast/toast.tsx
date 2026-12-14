import { useEffect, useEffectEvent } from 'react'
import { Icon } from '../../atoms/icon'
import { cx } from '../../cx'
import * as styles from './toast.css'
import type { ToastProps } from './toast.types'

/** 한 일에 대한 짧은 대답. `duration` 뒤 저절로 닫힌다. 자리는 쓰는 화면이 잡는다. */
export function Toast({
  message,
  action,
  onClose,
  duration = 4000,
  className,
  ...rest
}: ToastProps) {
  const close = useEffectEvent(onClose)
  useEffect(() => {
    const timer = setTimeout(close, duration)
    return () => clearTimeout(timer)
  }, [duration])
  return (
    <div role="status" className={cx(styles.root, className)} {...rest}>
      <span className={styles.content}>
        <span className={styles.message}>{message}</span>
        {action && (
          <button type="button" className={styles.action} onClick={action.onClick}>
            {action.label}
          </button>
        )}
      </span>
      <button type="button" className={styles.close} aria-label="닫기" onClick={onClose}>
        <Icon name="close" size={20} />
      </button>
    </div>
  )
}
