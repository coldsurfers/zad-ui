import { cx } from '../../cx'
import { iconPaths } from './icon.constants'
import { glyph, icon } from './icon.css'
import type { IconProps } from './icon.types'

/** 선 아이콘. 글자 색을 따른다. 기본은 장식이라 읽지 않는다. */
export function Icon({ name, size = 24, className, ...rest }: IconProps) {
  const { paint, d } = iconPaths[name]
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={cx(icon, className)}
      {...rest}
    >
      <path className={glyph[paint]} d={d} />
    </svg>
  )
}
