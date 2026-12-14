import { style } from '@vanilla-extract/css'
import { textStyle } from '../../tokens/text.css'
import { vars } from '../../tokens/theme.css'

const focusRing = {
  outline: `${vars.border.strong} solid ${vars.color.fg}`,
  outlineOffset: 0,
}

const bare = style({
  margin: 0,
  padding: 0,
  border: 'none',
  background: 'none',
  cursor: 'pointer',
  selectors: { '&:focus-visible': focusRing },
})

export const root = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: vars.space.md,
  paddingBlock: vars.space.md,
  paddingInlineStart: vars.space.lg,
  paddingInlineEnd: vars.space.md,
  backgroundColor: vars.color.surface,
  color: vars.color.fg,
})

export const content = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: vars.space.xs,
  flex: 1,
  minInlineSize: 0,
})

export const message = style([
  textStyle['body-ko'],
  { display: 'block', whiteSpace: 'pre-line', color: vars.color.fg },
])

export const action = style([bare, textStyle.label, { color: vars.color.brand }])

export const close = style([bare, { flexShrink: 0, color: vars.color.fg }])
