import { style, styleVariants } from '@vanilla-extract/css'
import { textStyle } from '../../tokens/text.css'
import { vars } from '../../tokens/theme.css'

const hero = { boxSizing: 'border-box', inlineSize: '100%' } as const
const thumb = { boxSizing: 'border-box', inlineSize: 56, blockSize: 80, flexShrink: 0 } as const
const square = { aspectRatio: '1' } as const
const picture = { overflow: 'hidden', backgroundColor: vars.color.bg } as const
const lettering = {
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-end',
  alignItems: 'flex-start',
  backgroundColor: vars.color.surface,
} as const

/** 크기 × 그림 종류. Hero 포스터만 높이를 그림 비율에 맡긴다. */
export const frame = {
  hero: styleVariants({
    poster: [hero, picture],
    photo: [hero, picture, square],
    type: [hero, lettering, square, { padding: vars.space.lg }],
  }),
  thumb: styleVariants({
    poster: [thumb, picture],
    photo: [thumb, picture],
    type: [thumb, lettering, { padding: vars.space.xs }],
  }),
}

const fill = { display: 'block', inlineSize: '100%', blockSize: '100%' } as const

/** 포스터는 원본 그대로, 사진은 채워 자르고 흑백. */
export const image = styleVariants({
  poster: [fill, { objectFit: 'contain' }],
  photo: [fill, { objectFit: 'cover', filter: 'grayscale(1)' }],
})

export const name = style([textStyle.heading, { color: vars.color.fg }])
