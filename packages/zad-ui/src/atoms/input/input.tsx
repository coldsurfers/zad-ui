import { useId } from 'react'
import { cx } from '../../cx'
import * as styles from './input.css'
import type { InputProps } from './input.types'

/** 한 줄 입력칸. 오류도 분홍 한 색으로 낸다. */
export function Input({
  label,
  error,
  id,
  className,
  'aria-describedby': describedBy,
  ...rest
}: InputProps) {
  const fallbackId = useId()
  const inputId = id ?? fallbackId
  const hintId = `${inputId}-hint`
  const invalid = error != null
  return (
    <div className={styles.root}>
      <label htmlFor={inputId} className={styles.label}>
        {label}
      </label>
      <input
        id={inputId}
        className={cx(styles.field, className)}
        aria-invalid={invalid || undefined}
        aria-describedby={[describedBy, invalid && hintId].filter(Boolean).join(' ') || undefined}
        {...rest}
      />
      {invalid && (
        <p id={hintId} className={styles.hint}>
          {error}
        </p>
      )}
    </div>
  )
}
