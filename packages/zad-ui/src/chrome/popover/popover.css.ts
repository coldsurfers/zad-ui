import { style } from '@vanilla-extract/css'
import { insetStroke } from '../../stroke'
import { vars } from '../../tokens/theme.css'

/** 상자가 이 칸을 기준으로 뜬다. */
export const root = style({ position: 'relative' })

/** 누르는 칸 — 브라우저 세모를 걷는다. 겉모양은 부르는 쪽이 준다. */
export const trigger = style({
  listStyle: 'none',
  cursor: 'pointer',
  selectors: { '&::-webkit-details-marker': { display: 'none' } },
})

/** 펼친 상자 — 누르는 칸 아래 8, 오른쪽 끝. 안 8 16, line-strong 선은 높이에 넣지 않는다. */
export const panel = style({
  position: 'absolute',
  insetInlineEnd: 0,
  insetBlockStart: `calc(100% + ${vars.space.xs})`,
  zIndex: 2,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  paddingBlock: vars.space.xs,
  paddingInline: vars.space.md,
  backgroundColor: vars.color.surface,
  boxShadow: insetStroke.all(vars.border.hair, vars.color['line-strong']),
})
