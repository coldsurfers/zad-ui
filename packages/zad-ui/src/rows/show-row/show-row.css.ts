import { style, styleVariants } from '@vanilla-extract/css'
import { insetStroke } from '../../stroke'
import { textStyle } from '../../tokens/text.css'
import { vars } from '../../tokens/theme.css'
import type { ColorRole } from '../../tokens/tokens'
import type { ShowStatus } from './show-row.types'

type Slot = 'month' | 'day' | 'headline' | 'detail'

const tone = {
  'on-sale': { month: 'brand-soft', day: 'fg', headline: 'fg', detail: 'fg-2' },
  'sold-out': { month: 'brand-soft', day: 'fg-3', headline: 'fg-3', detail: 'fg-2' },
  past: { month: 'fg-3', day: 'fg-3', headline: 'fg-2', detail: 'fg-2' },
} satisfies Record<ShowStatus, Record<Slot, ColorRole>>

export const root = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.md,
  paddingBlock: vars.space.md,
  boxShadow: insetStroke.bottom(vars.border.hair, vars.color.line),
})

export const date = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.xs,
  inlineSize: 56,
  flexShrink: 0,
})

export const where = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['2xs'],
  flex: 1,
  minInlineSize: 0,
})

export const month = styleVariants(tone, (t) => [textStyle.label, { color: vars.color[t.month] }])
export const day = styleVariants(tone, (t) => [textStyle.heading, { color: vars.color[t.day] }])
/** 시작 시각은 날짜 숫자와 같은 결, 18 로 줄인다 — 24 의 `20:00` 은 72 라 56 칸에 안 들어간다(Figma 메모 2824:1990). */
export const time = styleVariants(tone, (t) => [
  textStyle.heading,
  { fontSize: 18, color: vars.color[t.day] },
])
export const headline = styleVariants(tone, (t) => [
  textStyle['body-strong'],
  { color: vars.color[t.headline] },
])
export const detail = styleVariants(tone, (t) => [textStyle.meta, { color: vars.color[t.detail] }])
