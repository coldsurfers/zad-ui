import { keyframes, style, styleVariants } from '@vanilla-extract/css'
import { textValues } from '../../tokens/text'
import { vars } from '../../tokens/theme.css'

const breathe = keyframes({
  '0%, 100%': { opacity: 1 },
  '50%': { opacity: 0.5 },
})

/** 글자 한 줄 높이의 상자 — 글자 스타일마다 하나. 그 스타일의 크기 · 줄 높이가 상자 높이를 정한다. */
export const line = styleVariants(textValues, (text) => [text, { display: 'block' }])

/** 대문자 높이의 막대(Figma Skeleton). 천천히 숨 쉬고, 움직임 줄이기면 멈춘다. */
export const bar = style({
  display: 'inline-block',
  verticalAlign: 'middle',
  maxInlineSize: '100%',
  blockSize: ['0.7em', '1cap'],
  backgroundColor: vars.color.surface,
  animation: `${breathe} 1.6s ease-in-out infinite`,
  '@media': {
    '(prefers-reduced-motion: reduce)': { animation: 'none' },
  },
})
