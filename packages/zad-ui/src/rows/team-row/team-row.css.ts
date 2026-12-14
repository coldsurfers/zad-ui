import { style } from '@vanilla-extract/css'
import { insetStroke } from '../../stroke'
import { textStyle } from '../../tokens/text.css'
import { vars } from '../../tokens/theme.css'

export const root = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.lg,
  paddingBlock: vars.space.md,
  backgroundColor: vars.color.bg,
  boxShadow: insetStroke.bottom(vars.border.hair, vars.color.line),
})

export const art = style({
  flexShrink: 0,
})

export const info = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['2xs'],
  flex: 1,
  minInlineSize: 0,
})

export const name = style([textStyle.heading, { color: vars.color.fg }])

export const meta = style([textStyle.meta, { color: vars.color['fg-3'] }])

export const reason = style([
  textStyle['body-ko'],
  {
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: '2',
    overflow: 'hidden',
    margin: 0,
    color: vars.color['fg-2'],
  },
])

export const next = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end',
  gap: vars.space['2xs'],
  flexShrink: 0,
})

export const nextLabel = style([textStyle.label, { color: vars.color['fg-3'] }])

export const nextDate = style([textStyle['body-strong'], { color: vars.color.fg }])
