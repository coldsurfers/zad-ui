import { style } from '@vanilla-extract/css'
import { vars } from '../../tokens/theme.css'

export const surface = style({
  backgroundColor: vars.color.bg,
  color: vars.color.fg,
})
