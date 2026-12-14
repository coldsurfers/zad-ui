import { style } from '@vanilla-extract/css'
import { insetStroke } from '../../stroke'
import { media } from '../../tokens/media'
import { textStyle } from '../../tokens/text.css'
import { vars } from '../../tokens/theme.css'

const mobile = `not ${media.desktop}`

export const root = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: vars.space.lg,
  paddingBlock: vars.space['2xs'],
  paddingInline: vars.space.lg,
  backgroundColor: vars.color.bg,
  boxShadow: insetStroke.bottom(vars.border.hair, vars.color.line),
  '@media': {
    [media.desktop]: {
      paddingBlock: vars.space.md,
      paddingInline: vars.space['2xl'],
    },
  },
})

export const brand = style([
  textStyle.heading,
  { color: vars.color.fg, textDecoration: 'none', whiteSpace: 'nowrap' },
])

export const links = style({
  display: 'none',
  alignItems: 'center',
  gap: vars.space.xl,
  '@media': {
    [media.desktop]: { display: 'flex' },
  },
})

export const link = style([
  textStyle.label,
  {
    color: vars.color['fg-2'],
    textDecoration: 'none',
    selectors: {
      '&:focus-visible': {
        outline: `${vars.border.strong} solid ${vars.color.fg}`,
        outlineOffset: 0,
      },
    },
    '@media': {
      '(hover: hover)': { selectors: { '&:hover': { color: vars.color.brand } } },
    },
  },
])

export const actions = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.lg,
  '@media': {
    [media.desktop]: { gap: vars.space.sm },
  },
})

/** Figma 는 토글을 끝 여백 12 인 틀로 감싼다. */
export const theme = style({
  paddingInlineEnd: vars.space.sm,
})

/** 버튼 자체 display 를 이기도록 부모를 붙여 고른다. */
export const desktopOnly = style({
  '@media': {
    [mobile]: { selectors: { [`${root} &`]: { display: 'none' } } },
  },
})

export const mobileOnly = style({
  '@media': {
    [media.desktop]: { selectors: { [`${root} &`]: { display: 'none' } } },
  },
})
