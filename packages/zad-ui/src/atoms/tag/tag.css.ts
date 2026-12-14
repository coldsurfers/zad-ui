import { style, styleVariants } from '@vanilla-extract/css'
import { insetStroke } from '../../stroke'
import { labelTracking } from '../../tokens/text'
import { textStyle } from '../../tokens/text.css'
import { vars } from '../../tokens/theme.css'

const base = style([
  textStyle.label,
  {
    display: 'inline-flex',
    alignItems: 'center',
    boxSizing: 'border-box',
    blockSize: 24,
    paddingInline: vars.space.xs,
    marginInlineEnd: 0,
    paddingInlineEnd: `calc(${vars.space.xs} - ${labelTracking})`,
    borderRadius: vars.radius.none,
    whiteSpace: 'nowrap',
  },
])

export const tag = styleVariants({
  solid: [base, { backgroundColor: vars.color.brand, color: vars.color['on-brand'] }],
  outline: [
    base,
    { boxShadow: insetStroke.all(vars.border.hair, vars.color.brand), color: vars.color.brand },
  ],
})
