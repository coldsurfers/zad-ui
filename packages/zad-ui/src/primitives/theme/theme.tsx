import { cx } from '../../cx'
import { themeClass } from '../../tokens/theme.css'
import { surface } from './theme.css'
import type { ThemeProps } from './theme.types'

/** 색 모드를 정하고 그 모드의 바탕 · 글자 색을 칠한다. 겹쳐 쓰면 안쪽 모드가 이긴다. */
export function Theme({ mode, className, ...rest }: ThemeProps) {
  return <div className={cx(themeClass[mode], surface, className)} {...rest} />
}
