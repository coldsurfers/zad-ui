import { style } from '@vanilla-extract/css'
import { insetStroke } from '../../stroke'
import { textStyle } from '../../tokens/text.css'
import { vars } from '../../tokens/theme.css'

export const root = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.md,
  blockSize: 48,
})

/** 읽기 · 키보드는 네이티브 라디오가 맡는다. 눈에 보이는 네모는 옆 칸이 그린다. */
export const input = style({
  position: 'absolute',
  inlineSize: 1,
  blockSize: 1,
  margin: -1,
  padding: 0,
  border: 0,
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
})

/** 칸 하나가 높이 48 이라 누르는 자리와 Focus 링이 Text 버튼과 같다. */
export const option = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.xs,
  blockSize: 48,
  cursor: 'pointer',
  selectors: {
    [`&:has(${input}:focus-visible)`]: {
      outline: `${vars.border.strong} solid ${vars.color.fg}`,
      outlineOffset: 0,
    },
  },
})

/** 고르면 분홍으로 찬다. 안 고르면 fg-3 안쪽 선만. */
export const mark = style({
  flexShrink: 0,
  inlineSize: 8,
  blockSize: 8,
  boxShadow: insetStroke.all(vars.border.hair, vars.color['fg-3']),
  selectors: {
    [`${input}:checked + &`]: { backgroundColor: vars.color.brand, boxShadow: 'none' },
  },
})

export const label = style([
  textStyle.label,
  {
    color: vars.color['fg-3'],
    selectors: {
      [`${input}:checked ~ &`]: { color: vars.color.fg },
    },
  },
])
