import { cx } from '../../cx'
import { markPaths } from './mark.constants'
import { mark } from './mark.css'
import type { MarkProps } from './mark.types'

/** 로그인 버튼 앞 브랜드 표식(Button `icon`). 장식이라 읽지 않는다. */
export function Mark({ name, size = 16, className, ...rest }: MarkProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={cx(mark, className)}
      {...rest}
    >
      {markPaths[name].map(({ fill, d }) => (
        <path key={d} fill={fill} d={d} />
      ))}
    </svg>
  )
}
