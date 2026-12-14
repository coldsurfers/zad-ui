import { style, styleVariants } from '@vanilla-extract/css'
import { insetStroke } from '../../stroke'
import { textStyle } from '../../tokens/text.css'
import { vars } from '../../tokens/theme.css'
import type { ColorRole } from '../../tokens/tokens'

const tone = {
  idle: { no: 'fg-3', title: 'fg' },
  playing: { no: 'brand', title: 'brand' },
} satisfies Record<string, Record<'no' | 'title', ColorRole>>

const row = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.md,
  paddingBlock: vars.space.md,
  paddingInline: vars.space.sm,
  boxShadow: insetStroke.bottom(vars.border.hair, vars.color.line),
})

export const root = styleVariants({
  idle: [row],
  playing: [row, { backgroundColor: vars.color.surface }],
})

export const no = styleVariants(tone, (t) => [
  textStyle.meta,
  { inlineSize: 24, flexShrink: 0, color: vars.color[t.no] },
])

export const title = styleVariants(tone, (t) => [
  textStyle['body-strong'],
  { flex: 1, minInlineSize: 0, color: vars.color[t.title] },
])

export const duration = style([textStyle.meta, { flexShrink: 0, color: vars.color['fg-3'] }])
