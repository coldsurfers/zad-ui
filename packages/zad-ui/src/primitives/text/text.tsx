import type { ElementType } from 'react'
import { cx } from '../../cx'
import { textStyle } from '../../tokens/text.css'
import { reset, tone as toneClass } from './text.css'
import type { TextElement, TextProps } from './text.types'

/** 글자 스타일 하나로 글을 쓴다. 기본 요소는 `p`. */
export function Text<E extends TextElement = 'p'>({
  variant,
  as,
  tone,
  className,
  ...rest
}: TextProps<E>) {
  const Element = (as ?? 'p') as ElementType
  return (
    <Element
      className={cx(textStyle[variant], reset, tone && toneClass[tone], className)}
      {...rest}
    />
  )
}
