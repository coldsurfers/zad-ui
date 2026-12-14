import { style } from '@vanilla-extract/css'
import { insetStroke } from '../../stroke'
import { textStyle } from '../../tokens/text.css'
import { vars } from '../../tokens/theme.css'

export const root = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.sm,
  inlineSize: 'fit-content',
  cursor: 'pointer',
})

/** 읽기 · 키보드는 네이티브 상자가 맡는다. 눈에 보이는 상자는 옆 칸이 그린다. */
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

/** Focus 는 Button 과 같은 바깥 2px 링. 켜짐 · Focus 에선 안쪽 선을 지운다. */
export const box = style({
  display: 'grid',
  placeItems: 'center',
  flexShrink: 0,
  inlineSize: 20,
  blockSize: 20,
  color: vars.color['on-brand'],
  boxShadow: insetStroke.all(vars.border.hair, vars.color['line-strong']),
  selectors: {
    [`${input}:checked + &`]: { backgroundColor: vars.color.brand, boxShadow: 'none' },
    [`${input}:focus-visible + &`]: {
      outline: `${vars.border.strong} solid ${vars.color.fg}`,
      outlineOffset: 0,
      boxShadow: 'none',
    },
  },
})

export const check = style({
  visibility: 'hidden',
  selectors: {
    [`${input}:checked + ${box} > &`]: { visibility: 'visible' },
  },
})

export const label = style([textStyle['body-ko'], { color: vars.color.fg }])

export const tag = style([
  textStyle['body-ko'],
  { color: vars.color['fg-3'], whiteSpace: 'nowrap' },
])
