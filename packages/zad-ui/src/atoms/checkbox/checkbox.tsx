import { cx } from '../../cx'
import { Icon } from '../icon'
import * as styles from './checkbox.css'
import type { CheckboxProps } from './checkbox.types'

/** 약관 동의 한 줄. 줄 어디를 눌러도 상자가 바뀐다. */
export function Checkbox({ label, tag, className, ...rest }: CheckboxProps) {
  return (
    <label className={cx(styles.root, className)}>
      <input type="checkbox" className={styles.input} {...rest} />
      <span className={styles.box}>
        <Icon name="check" size={16} className={styles.check} />
      </span>
      <span className={styles.label}>{label}</span>
      {tag && <span className={styles.tag}>{tag}</span>}
    </label>
  )
}
