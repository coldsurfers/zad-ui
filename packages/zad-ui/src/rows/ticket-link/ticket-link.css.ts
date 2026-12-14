import { style } from '@vanilla-extract/css'
import { insetStroke } from '../../stroke'
import { textStyle } from '../../tokens/text.css'
import { vars } from '../../tokens/theme.css'

export const root = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.md,
  paddingBlock: vars.space.md,
  color: vars.color.fg,
  textDecoration: 'none',
  boxShadow: insetStroke.bottom(vars.border.hair, vars.color.line),
  selectors: {
    '&:focus-visible': {
      outline: `${vars.border.strong} solid ${vars.color.fg}`,
      outlineOffset: 0,
    },
  },
  '@media': {
    '(hover: hover)': {
      selectors: { '&:hover': { color: vars.color.brand } },
    },
  },
})

export const who = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.xs,
  flex: 1,
  minInlineSize: 0,
})

export const seller = style([textStyle['body-strong']])

export const price = style([textStyle.meta, { color: vars.color['fg-3'] }])
