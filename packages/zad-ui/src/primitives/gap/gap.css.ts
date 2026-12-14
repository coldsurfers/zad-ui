import { styleVariants } from '@vanilla-extract/css'
import { vars } from '../../tokens/theme.css'

/** 세로 흐름에선 높이, 가로 줄에선 폭으로 같은 간격을 낸다. */
export const gap = styleVariants(vars.space, (size) => ({
  flexShrink: 0,
  blockSize: size,
  inlineSize: size,
}))
