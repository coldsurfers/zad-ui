import type { ComponentProps } from 'react'
import type { TextVariant } from '../../tokens/text'

export type TextTone = 'fg' | 'fg-2' | 'fg-3' | 'brand'

export type TextElement = 'p' | 'span' | 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'

export type TextProps<E extends TextElement = 'p'> = ComponentProps<E> & {
  variant: TextVariant
  as?: E
  /** 비우면 부모 색을 물려받는다. */
  tone?: TextTone
  className?: string
}
