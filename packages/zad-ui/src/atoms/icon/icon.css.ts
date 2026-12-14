import { style, styleVariants } from '@vanilla-extract/css'
import { vars } from '../../tokens/theme.css'

export const icon = style({
  display: 'block',
  flexShrink: 0,
})

export const glyph = styleVariants({
  stroke: {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: vars.border.strong,
    strokeLinecap: 'square',
    strokeLinejoin: 'miter',
    vectorEffect: 'non-scaling-stroke',
  },
  fill: {
    fill: 'currentColor',
  },
})
