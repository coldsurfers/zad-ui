import { style } from '@vanilla-extract/css'
import { insetStroke } from '../../stroke'
import { textStyle } from '../../tokens/text.css'
import { vars } from '../../tokens/theme.css'

export const root = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.xs,
})

export const label = style([
  textStyle.label,
  { alignSelf: 'flex-start', color: vars.color['fg-3'] },
])

export const field = style([
  textStyle['body-ko'],
  {
    boxSizing: 'border-box',
    inlineSize: '100%',
    blockSize: 48,
    margin: 0,
    paddingBlock: 0,
    paddingInline: vars.space.md,
    border: 'none',
    borderRadius: vars.radius.none,
    outline: 'none',
    backgroundColor: vars.color.bg,
    color: vars.color.fg,
    boxShadow: insetStroke.all(vars.border.hair, vars.color['line-strong']),
    selectors: {
      '&::placeholder': { color: vars.color['fg-3'], opacity: 1 },
      '&:focus': { boxShadow: insetStroke.all(vars.border.strong, vars.color.fg) },
      '&[aria-invalid="true"]': {
        boxShadow: insetStroke.all(vars.border.strong, vars.color.brand),
      },
    },
  },
])

export const hint = style([textStyle.meta, { margin: 0, color: vars.color.brand }])
