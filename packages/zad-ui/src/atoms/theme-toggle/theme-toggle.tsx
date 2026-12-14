import { useId } from 'react'
import { cx } from '../../cx'
import { defaultThemeLabels, themeModes } from './theme-toggle.constants'
import * as styles from './theme-toggle.css'
import type { ThemeToggleProps } from './theme-toggle.types'

/** night · bone 고르기. 네이티브 라디오라 화살표 키로도 옮긴다. */
export function ThemeToggle({
  value,
  onChange,
  labels = defaultThemeLabels,
  className,
  ...rest
}: ThemeToggleProps) {
  const name = useId()
  return (
    <div role="radiogroup" aria-label="테마" className={cx(styles.root, className)} {...rest}>
      {themeModes.map((mode) => (
        <label key={mode} className={styles.option}>
          <input
            type="radio"
            name={name}
            className={styles.input}
            checked={value === mode}
            onChange={() => onChange(mode)}
          />
          <span aria-hidden="true" className={styles.mark} />
          <span className={styles.label}>{labels[mode]}</span>
        </label>
      ))}
    </div>
  )
}
