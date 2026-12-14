import { style } from '@vanilla-extract/css'
import { insetStroke } from '../../stroke'
import { textStyle } from '../../tokens/text.css'
import { vars } from '../../tokens/theme.css'

export const root = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: vars.space.md,
  paddingBlockStart: vars.space.md,
  backgroundColor: vars.color.bg,
  boxShadow: insetStroke.top(vars.border.strong, vars.color['line-strong']),
})

export const heading = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.sm,
  minInlineSize: 0,
})

export const title = style([textStyle.label, { margin: 0, color: vars.color.fg }])

export const note = style([textStyle.meta, { margin: 0, color: vars.color['fg-3'] }])
