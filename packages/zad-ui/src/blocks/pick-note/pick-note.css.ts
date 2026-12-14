import { style } from '@vanilla-extract/css'
import { insetStroke } from '../../stroke'
import { textStyle } from '../../tokens/text.css'
import { vars } from '../../tokens/theme.css'

export const root = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.md,
  margin: 0,
  paddingInlineStart: vars.space.lg,
  backgroundColor: vars.color.bg,
  boxShadow: insetStroke.left(vars.border.strong, vars.color.brand),
})

export const quote = style([textStyle['body-ko'], { margin: 0, color: vars.color.fg }])

export const by = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.space.sm,
})

export const byLabel = style([textStyle.label, { color: vars.color['fg-3'] }])

export const picker = style([textStyle['body-strong'], { color: vars.color.fg }])

export const date = style([textStyle.meta, { color: vars.color['fg-3'] }])
