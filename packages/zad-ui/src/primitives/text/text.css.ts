import { style, styleVariants } from '@vanilla-extract/css'
import { vars } from '../../tokens/theme.css'
import type { TextTone } from './text.types'

export const reset = style({
  margin: 0,
})

export const tone = styleVariants(
  {
    fg: vars.color.fg,
    'fg-2': vars.color['fg-2'],
    'fg-3': vars.color['fg-3'],
    brand: vars.color.brand,
  } satisfies Record<TextTone, string>,
  (color) => ({ color }),
)
