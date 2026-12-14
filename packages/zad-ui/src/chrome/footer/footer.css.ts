import { style } from '@vanilla-extract/css'
import { insetStroke } from '../../stroke'
import { media } from '../../tokens/media'
import { textStyle } from '../../tokens/text.css'
import { vars } from '../../tokens/theme.css'

export const root = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.xl,
  paddingBlock: vars.space.xl,
  paddingInline: vars.space.lg,
  backgroundColor: vars.color.bg,
  boxShadow: insetStroke.top(vars.border.hair, vars.color.line),
  '@media': {
    [media.desktop]: {
      gap: vars.space['2xl'],
      paddingBlockStart: vars.space['2xl'],
      paddingBlockEnd: vars.space.xl,
      paddingInline: vars.space['2xl'],
    },
  },
})

/** 브랜드 · 문의와 링크 열. 데스크톱은 양 끝. */
export const top = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.xl,
  '@media': {
    [media.desktop]: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
  },
})

export const info = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: vars.space.sm,
})

export const brand = style([textStyle.heading, { color: vars.color.fg }])

export const tagline = style([textStyle.meta, { margin: 0, color: vars.color['fg-3'] }])

export const columns = style({
  display: 'flex',
  gap: vars.space.lg,
  '@media': {
    [media.desktop]: { gap: vars.space['3xl'] },
  },
})

export const column = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.md,
})

export const columnTitle = style([textStyle.label, { margin: 0, color: vars.color.fg }])

export const columnLinks = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: vars.space.sm,
})

/** 링크 결 — Site nav 링크와 같다. 밑줄 없이 hover 면 brand, 키보드 포커스는 테두리. */
const linkLook = {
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
}

export const link = style([textStyle.meta, linkLook, { color: vars.color['fg-2'] }])

/** 개인정보 처리방침 — 다른 고지보다 밝게. */
export const privacy = style([textStyle.meta, linkLook, { color: vars.color.fg }])

/** 법무 · 출처 줄. 위 가는 선. */
export const bottom = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.sm,
  paddingBlockStart: vars.space.lg,
  boxShadow: insetStroke.top(vars.border.hair, vars.color.line),
  '@media': {
    [media.desktop]: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: vars.space.lg,
    },
  },
})

export const legal = style({
  display: 'flex',
  gap: vars.space.lg,
})

export const source = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.xs,
  '@media': {
    [media.desktop]: { flexDirection: 'row', gap: vars.space.lg },
  },
})

export const note = style([textStyle.meta, { margin: 0, color: vars.color['fg-3'] }])
