import { media, textStyle, vars } from '@coldsurfers/zad-ui'
import { globalStyle, style } from '@vanilla-extract/css'

globalStyle('body', {
  margin: 0,
  backgroundColor: vars.color.bg,
  color: vars.color.fg,
})

export const page = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['3xl'],
  maxInlineSize: 1280,
  marginInline: 'auto',
  paddingBlock: vars.space['2xl'],
  paddingInline: vars.space.md,
  '@media': { [media.desktop]: { paddingInline: vars.space.xl } },
})

export const intro = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.lg,
  paddingBlockStart: vars.space.xl,
})

export const lead = style({ maxInlineSize: 640 })

export const columns = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
  gap: vars.space.md,
})

/** 시스템에 고정폭 글자가 없어 코드만 기기 글꼴을 쓴다. */
export const code = style({
  margin: 0,
  padding: vars.space.md,
  overflowX: 'auto',
  backgroundColor: vars.color.surface,
  boxShadow: `inset 0 0 0 ${vars.border.hair} ${vars.color.line}`,
  color: vars.color.fg,
  fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
  fontSize: 13,
  lineHeight: 1.6,
})

export const table = style({
  display: 'flex',
  flexDirection: 'column',
  inlineSize: '100%',
  maxInlineSize: 880,
  margin: 0,
})

export const row = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(180px, 1fr) repeat(2, minmax(0, 1fr))',
  alignItems: 'center',
  gap: vars.space.md,
  paddingBlock: vars.space.xs,
  boxShadow: `inset 0 calc(${vars.border.hair} * -1) 0 0 ${vars.color.line}`,
})

export const value = style({ display: 'flex', alignItems: 'center', gap: vars.space.xs })

export const swatch = style({
  inlineSize: 24,
  blockSize: 24,
  flexShrink: 0,
  boxShadow: `inset 0 0 0 ${vars.border.hair} ${vars.color.line}`,
})

export const bar = style({ blockSize: 8, backgroundColor: vars.color.brand })

export const specimen = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.sm,
  paddingBlock: vars.space.md,
  boxShadow: `inset 0 calc(${vars.border.hair} * -1) 0 0 ${vars.color.line}`,
})

export const group = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['2xl'],
})

export const head = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.xs,
  paddingBlockStart: vars.space.md,
  boxShadow: `inset 0 ${vars.border.hair} 0 0 ${vars.color.line}`,
})

export const section = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.lg,
})

export const sectionHead = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.xs,
})

export const specimens = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-start',
  gap: vars.space.xl,
})

export const cell = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: vars.space.xs,
  maxInlineSize: '100%',
  margin: 0,
})

export const box = style({
  display: 'flex',
  flexDirection: 'column',
  maxInlineSize: '100%',
})

/** Dialog 예시 내용 — 소셜 두 줄 · 메일 칸. 버튼은 칸 폭을 채운다. */
export const stack = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.sm,
})

/** 「또는 메일로」 줄. 양쪽 선은 남은 폭을 나눠 갖는다. */
export const or = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.sm,
})

export const rule = style({
  flex: 1,
  blockSize: vars.border.hair,
  backgroundColor: vars.color.line,
})

/** 사이드바를 띄우는 폭. 768 에서 띄우면 표본 칸이 400 대로 좁아진다. */
const wide = 'screen and (min-width: 1024px)'

const focusRing = {
  '&:focus-visible': {
    outline: `${vars.border.strong} solid ${vars.color.fg}`,
    outlineOffset: 2,
  },
}

const hoverBrand = { '(hover: hover)': { selectors: { '&:hover': { color: vars.color.brand } } } }

/** 모든 페이지의 틀 — 사이드바와 본문. */
export const docs = style({
  display: 'grid',
  '@media': {
    [wide]: { gridTemplateColumns: '180px minmax(0, 1fr)', gap: vars.space['2xl'] },
  },
})

export const toc = style({
  display: 'none',
  '@media': {
    [wide]: {
      position: 'sticky',
      insetBlockStart: vars.space.lg,
      alignSelf: 'start',
      display: 'flex',
      flexDirection: 'column',
      gap: vars.space.lg,
      maxBlockSize: `calc(100vh - ${vars.space.lg} * 2)`,
      overflowY: 'auto',
    },
  },
})

export const tocGroup = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: vars.space.sm,
})

export const tocLink = style([
  textStyle.label,
  {
    color: vars.color['fg-2'],
    textDecoration: 'none',
    selectors: { ...focusRing, '&[aria-current="page"]': { color: vars.color.brand } },
    '@media': hoverBrand,
  },
])

export const article = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['2xl'],
  minInlineSize: 0,
})

export const docHead = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: vars.space.md,
})

/** 이전 · 다음. 위에 가는 선 하나. */
export const pager = style({
  display: 'flex',
  justifyContent: 'space-between',
  gap: vars.space.md,
  paddingBlockStart: vars.space.lg,
  boxShadow: `inset 0 ${vars.border.hair} 0 0 ${vars.color.line}`,
})

export const pagerLink = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.sm,
  color: vars.color.fg,
  textDecoration: 'none',
  selectors: { ...focusRing, '&:last-child': { alignItems: 'flex-end' } },
  '@media': hoverBrand,
})

/** 모바일 목차. 사이드바가 숨는 폭에서 본문 맨 위에 접어 둔다. */
export const mobileToc = style({
  boxShadow: `inset 0 calc(${vars.border.hair} * -1) 0 0 ${vars.color.line}`,
  '@media': { [wide]: { display: 'none' } },
})

export const mobileTocSummary = style([
  textStyle.label,
  {
    paddingBlock: vars.space.md,
    color: vars.color.fg,
    cursor: 'pointer',
    listStyle: 'none',
    selectors: { ...focusRing, '&::-webkit-details-marker': { display: 'none' } },
  },
])

export const mobileTocList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.lg,
  paddingBlockEnd: vars.space.lg,
})
