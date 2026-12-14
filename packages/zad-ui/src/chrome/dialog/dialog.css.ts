import { globalStyle, style } from '@vanilla-extract/css'
import { insetStroke } from '../../stroke'
import { media } from '../../tokens/media'
import { textStyle } from '../../tokens/text.css'
import { vars } from '../../tokens/theme.css'

const mobile = `not ${media.desktop}`

/** 데스크톱은 브라우저가 가운데 놓는 440 창, 모바일은 Menu sheet 처럼 화면 전체. */
export const root = style({
  boxSizing: 'border-box',
  padding: 0,
  border: 'none',
  backgroundColor: vars.color.bg,
  color: vars.color.fg,
  selectors: {
    '&[open]': { display: 'flex', flexDirection: 'column' },
    '&::backdrop': { backgroundColor: `color-mix(in srgb, ${vars.color.bg} 88%, transparent)` },
  },
  '@media': {
    [mobile]: {
      position: 'fixed',
      inset: 0,
      inlineSize: '100%',
      blockSize: '100%',
      maxInlineSize: 'none',
      maxBlockSize: 'none',
      margin: 0,
      overflowY: 'auto',
    },
    [media.desktop]: {
      inlineSize: 440,
      backgroundColor: vars.color.surface,
      boxShadow: insetStroke.all(vars.border.hair, vars.color.line),
    },
  },
})

globalStyle(`html:has(${root}[open])`, { overflow: 'hidden' })

export const bar = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingBlock: vars.space['2xs'],
  paddingInline: vars.space.lg,
  boxShadow: insetStroke.bottom(vars.border.hair, vars.color.line),
  '@media': {
    [media.desktop]: { display: 'none' },
  },
})

export const brand = style([textStyle.heading, { color: vars.color.fg }])

export const body = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.lg,
  paddingBlock: vars.space.xl,
  paddingInline: vars.space.lg,
  '@media': {
    [media.desktop]: { paddingInline: vars.space.xl },
  },
})

export const top = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
})

/** 모바일 CLOSE 는 머리 줄에 있다. 버튼 자체 display 를 이기도록 부모를 붙여 고른다. */
export const desktopOnly = style({
  '@media': {
    [mobile]: { selectors: { [`${top} &`]: { display: 'none' } } },
  },
})

export const kicker = style([textStyle.label, { marginBlock: 0, color: vars.color.brand }])

export const head = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.sm,
})

export const title = style([
  textStyle.heading,
  { margin: 0, color: vars.color.fg, wordBreak: 'keep-all' },
])

/** 두 줄이 되면 줄 길이를 맞춘다 — 끝 말 하나만 넘어가지 않게(시안의 줄 바꿈과 같다). */
export const lead = style([
  textStyle['body-ko'],
  { margin: 0, color: vars.color['fg-2'], textWrap: 'balance' },
])

export const content = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.lg,
})

export const footnote = style([
  textStyle['body-ko'],
  { margin: 0, color: vars.color['fg-3'], textWrap: 'balance' },
])
