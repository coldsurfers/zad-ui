import { style } from '@vanilla-extract/css'
import { insetStroke } from '../../stroke'
import { media } from '../../tokens/media'
import { textStyle } from '../../tokens/text.css'
import { vars } from '../../tokens/theme.css'

/** 줄 전체가 링크. 키보드 포커스는 테두리, hover 면 제목이 brand. */
export const root = style({
  display: 'flex',
  alignItems: 'flex-start',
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
})

export const date = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.xs,
  inlineSize: 56,
  flexShrink: 0,
})

export const month = style([textStyle.label, { color: vars.color['brand-soft'] }])

export const day = style([textStyle.heading, { color: vars.color.fg }])

export const body = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['2xs'],
  flex: 1,
  minInlineSize: 0,
})

export const title = style([
  textStyle['body-strong'],
  {
    color: vars.color.fg,
    '@media': {
      '(hover: hover)': { selectors: { [`${root}:hover &`]: { color: vars.color.brand } } },
    },
  },
])

/** 한 줄 말줄임. 모바일 시안(04)은 요약 없이 제목 · 태그만 둔다. */
export const excerpt = style([
  textStyle['body-ko'],
  {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    color: vars.color['fg-2'],
    '@media': {
      [`not ${media.desktop}`]: { display: 'none' },
    },
  },
])

export const tags = style([textStyle.meta, { color: vars.color['fg-3'] }])
