import { globalStyle, style } from '@vanilla-extract/css'
import { insetStroke } from '../../stroke'
import { textStyle } from '../../tokens/text.css'
import { vars } from '../../tokens/theme.css'

export const root = style({
  position: 'fixed',
  inset: 0,
  boxSizing: 'border-box',
  inlineSize: '100%',
  blockSize: '100%',
  maxInlineSize: 'none',
  maxBlockSize: 'none',
  margin: 0,
  padding: 0,
  border: 'none',
  overflowY: 'auto',
  backgroundColor: vars.color.bg,
  color: vars.color.fg,
  selectors: {
    '&[open]': { display: 'flex', flexDirection: 'column' },
  },
})

globalStyle(`html:has(${root}[open])`, { overflow: 'hidden' })

export const head = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingBlock: vars.space['2xs'],
  paddingInline: vars.space.lg,
  boxShadow: insetStroke.bottom(vars.border.hair, vars.color.line),
})

export const brand = style([textStyle.heading, { color: vars.color.fg }])

export const links = style({
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  paddingBlockStart: vars.space.md,
  paddingInline: vars.space.lg,
})

export const item = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.md,
  paddingBlock: vars.space.lg,
  color: vars.color.fg,
  textDecoration: 'none',
  boxShadow: insetStroke.bottom(vars.border.hair, vars.color.line),
  selectors: {
    '&:focus-visible': {
      outline: `${vars.border.strong} solid ${vars.color.fg}`,
      outlineOffset: 0,
    },
  },
})

export const label = style([textStyle.title, { flex: 1, minInlineSize: 0 }])

export const foot = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.md,
  paddingBlockStart: vars.space.lg,
  paddingBlockEnd: vars.space.xl,
  paddingInline: vars.space.lg,
})

export const note = style([textStyle.meta, { margin: 0, color: vars.color['fg-3'] }])
