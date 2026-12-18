import { media, textStyle, vars } from '@coldsurfers/zad-ui'
import { globalStyle, style } from '@vanilla-extract/css'

globalStyle('body', {
  margin: 0,
  backgroundColor: vars.color.bg,
  color: vars.color.fg,
})

/** 사이드바를 띄우는 폭. 아래로는 머리 줄 + MENU 시트. */
const wide = 'screen and (min-width: 1024px)'
/** 오른쪽 목차를 띄우는 폭. */
const xwide = 'screen and (min-width: 1280px)'

const hair = `${vars.border.hair} solid ${vars.color.line}`
const mono = 'ui-monospace, "SF Mono", Menlo, monospace'

const focusRing = {
  '&:focus-visible': {
    outline: `${vars.border.strong} solid ${vars.color.fg}`,
    outlineOffset: 2,
  },
}

/* ── 틀 ─────────────────────────────────────────────── */

export const shell = style({
  minBlockSize: '100dvh',
  '@media': { [wide]: { display: 'grid', gridTemplateColumns: '272px minmax(0, 1fr)' } },
})

export const brand = style([
  textStyle.heading,
  { color: vars.color.fg, textDecoration: 'none', selectors: focusRing },
])

/** 모바일 머리 줄 — 브랜드 · SEARCH · MENU. 사이드바가 뜨는 폭에선 숨는다. */
export const topbar = style({
  position: 'sticky',
  insetBlockStart: 0,
  zIndex: 2,
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.md,
  blockSize: 56,
  paddingInline: vars.space.md,
  backgroundColor: vars.color.bg,
  borderBlockEnd: hair,
  '@media': { [wide]: { display: 'none' } },
})

globalStyle(`${topbar} ${brand}`, { marginInlineEnd: 'auto' })

export const barButton = style([
  textStyle.label,
  {
    padding: vars.space.xs,
    border: 'none',
    backgroundColor: 'transparent',
    color: vars.color.fg,
    cursor: 'pointer',
    selectors: focusRing,
  },
])

/** 왼쪽 사이드바. 데스크톱은 화면 높이에 붙고, 모바일은 MENU 를 누르면 머리 줄 아래를 덮는다. */
export const sidebar = style({
  display: 'none',
  flexDirection: 'column',
  backgroundColor: vars.color.surface,
  selectors: {
    [`${shell}[data-menu="open"] &`]: {
      display: 'flex',
      position: 'fixed',
      inset: '56px 0 0 0',
      zIndex: 2,
    },
  },
  '@media': {
    [wide]: {
      display: 'flex',
      position: 'sticky',
      insetBlockStart: 0,
      blockSize: '100dvh',
      borderInlineEnd: hair,
    },
  },
})

export const sidebarHead = style({
  display: 'none',
  alignItems: 'baseline',
  gap: vars.space.xs,
  padding: vars.space.md,
  '@media': { [wide]: { display: 'flex' } },
})

export const searchButton = style([
  textStyle.meta,
  {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginInline: vars.space.md,
    marginBlockStart: vars.space.md,
    padding: `${vars.space.xs} ${vars.space.sm}`,
    border: hair,
    backgroundColor: vars.color.bg,
    color: vars.color['fg-3'],
    cursor: 'pointer',
    selectors: focusRing,
    '@media': {
      [wide]: { marginBlockStart: 0 },
      '(hover: hover)': { selectors: { '&:hover': { borderColor: vars.color['line-strong'] } } },
    },
  },
])

export const kbd = style([
  textStyle.meta,
  { paddingInline: vars.space['2xs'], border: hair, color: vars.color['fg-3'] },
])

export const sidebarNav = style({
  position: 'relative',
  display: 'flex',
  flex: 1,
  flexDirection: 'column',
  gap: vars.space.lg,
  padding: vars.space.md,
  overflowY: 'auto',
})

export const navGroup = style({ display: 'flex', flexDirection: 'column' })

export const navTitle = style({ paddingBlock: vars.space.xs, paddingInline: vars.space.sm })

export const navLink = style([
  textStyle.body,
  {
    paddingBlock: vars.space['2xs'],
    paddingInline: vars.space.sm,
    color: vars.color['fg-2'],
    textDecoration: 'none',
    selectors: {
      ...focusRing,
      '&[aria-current="page"]': {
        backgroundColor: vars.color.bg,
        boxShadow: `inset ${vars.border.strong} 0 0 0 ${vars.color.brand}`,
        color: vars.color.brand,
      },
    },
    '@media': { '(hover: hover)': { selectors: { '&:hover': { color: vars.color.fg } } } },
  },
])

export const sidebarFoot = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: vars.space.sm,
  padding: vars.space.md,
  borderBlockStart: hair,
})

/** 테두리 낀 작은 링크(GITHUB 소스 · GITHUB). */
export const action = style([
  textStyle.label,
  {
    display: 'inline-flex',
    alignItems: 'center',
    gap: vars.space.xs,
    padding: `${vars.space.xs} ${vars.space.sm}`,
    border: hair,
    color: vars.color['fg-2'],
    textDecoration: 'none',
    selectors: focusRing,
    '@media': {
      '(hover: hover)': {
        selectors: { '&:hover': { borderColor: vars.color['line-strong'], color: vars.color.fg } },
      },
    },
  },
])

/** 본문 칸과 목차 칸. 남는 폭은 양옆으로 나눠 본문을 가운데 둔다. */
export const main = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 800px)',
  justifyContent: 'center',
  gap: vars.space['2xl'],
  paddingBlock: vars.space.xl,
  paddingInline: vars.space.md,
  '@media': {
    [media.desktop]: { paddingBlock: vars.space['2xl'], paddingInline: vars.space.xl },
    [xwide]: { gridTemplateColumns: 'minmax(0, 800px) 200px' },
  },
})

export const article = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['2xl'],
  minInlineSize: 0,
})

export const pageHead = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: vars.space.md,
  paddingBlockEnd: vars.space.lg,
  borderBlockEnd: hair,
})

export const toc = style({
  display: 'none',
  '@media': {
    [xwide]: {
      position: 'sticky',
      insetBlockStart: vars.space['2xl'],
      alignSelf: 'start',
      display: 'flex',
      flexDirection: 'column',
      gap: vars.space.sm,
    },
  },
})

export const tocLink = style([
  textStyle.meta,
  {
    paddingInlineStart: vars.space.sm,
    boxShadow: `inset ${vars.border.hair} 0 0 0 ${vars.color.line}`,
    color: vars.color['fg-3'],
    textDecoration: 'none',
    selectors: {
      ...focusRing,
      '&[aria-current="location"]': {
        boxShadow: `inset ${vars.border.strong} 0 0 0 ${vars.color.brand}`,
        color: vars.color.fg,
      },
    },
    '@media': { '(hover: hover)': { selectors: { '&:hover': { color: vars.color.fg } } } },
  },
])

export const pager = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: vars.space.md,
})

export const pagerTitle = style({})

export const pagerCard = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.xs,
  minInlineSize: 0,
  padding: vars.space.md,
  border: hair,
  color: vars.color.fg,
  textDecoration: 'none',
  selectors: {
    ...focusRing,
    '&[data-dir="NEXT"]': { alignItems: 'flex-end', textAlign: 'end' },
  },
  '@media': {
    '(hover: hover)': { selectors: { '&:hover': { borderColor: vars.color['line-strong'] } } },
  },
})

globalStyle(`${pagerCard}:hover ${pagerTitle}`, { color: vars.color.brand })

/** 한 줄에서 말줄임. */
export const oneLine = style({
  display: 'block',
  maxInlineSize: '100%',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
})

/* ── 본문 ───────────────────────────────────────────── */

export const section = style({ display: 'flex', flexDirection: 'column', gap: vars.space.lg })

export const sectionHead = style({ display: 'flex', flexDirection: 'column', gap: vars.space.sm })

/** 목차로 건너오면 모바일 머리 줄에 가리지 않게 띄운다. */
export const heading = style({ scrollMarginBlockStart: 80, margin: 0 })

/** 예시 카드 — 위는 표본, 아래는 쓰는 법. */
export const preview = style({ border: hair })

export const stage = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-start',
  gap: vars.space.xl,
  padding: vars.space.xl,
  overflowX: 'auto',
})

export const codeBlock = style({
  position: 'relative',
  border: hair,
  backgroundColor: vars.color.surface,
})

export const codeJoined = style({
  position: 'relative',
  borderBlockStart: hair,
  backgroundColor: vars.color.surface,
})

/** 시스템에 고정폭 글자가 없어 코드만 기기 글꼴을 쓴다. 좁은 폭은 COPY 를 첫 줄 위에, 넓은 폭은 오른쪽에 둔다. */
export const code = style({
  margin: 0,
  padding: vars.space.md,
  paddingBlockStart: 48,
  overflowX: 'auto',
  color: vars.color.fg,
  fontFamily: mono,
  fontSize: 13,
  lineHeight: 1.6,
  '@media': {
    [media.desktop]: { paddingBlockStart: vars.space.md, paddingInlineEnd: 88 },
  },
})

export const copy = style([
  textStyle.label,
  {
    position: 'absolute',
    insetBlockStart: vars.space.xs,
    insetInlineEnd: vars.space.xs,
    padding: vars.space.xs,
    border: 'none',
    backgroundColor: vars.color.surface,
    color: vars.color['fg-3'],
    cursor: 'pointer',
    selectors: focusRing,
    '@media': { '(hover: hover)': { selectors: { '&:hover': { color: vars.color.fg } } } },
  },
])

export const inlineCode = style({ fontFamily: mono, fontSize: 12 })

export const tableScroll = style({ overflowX: 'auto', border: hair })

export const props = style({ inlineSize: '100%', borderCollapse: 'collapse' })

export const th = style([
  textStyle.label,
  {
    padding: vars.space.sm,
    color: vars.color['fg-3'],
    textAlign: 'start',
    whiteSpace: 'nowrap',
  },
])

globalStyle(`${props} td`, {
  padding: vars.space.sm,
  verticalAlign: 'top',
})

globalStyle(`${props} tbody td`, { borderBlockStart: hair })

export const propName = style({
  color: vars.color.brand,
  fontFamily: mono,
  fontSize: 13,
  whiteSpace: 'nowrap',
})

export const propType = style({
  color: vars.color['fg-2'],
  fontFamily: mono,
  fontSize: 13,
  overflowWrap: 'anywhere',
})

/* ── 검색 ───────────────────────────────────────────── */

export const search = style({
  inlineSize: 'min(640px, calc(100vw - 32px))',
  maxBlockSize: '70dvh',
  marginBlockStart: '12dvh',
  padding: 0,
  border: `${vars.border.hair} solid ${vars.color['line-strong']}`,
  backgroundColor: vars.color.bg,
  color: vars.color.fg,
  selectors: {
    '&[open]': { display: 'flex', flexDirection: 'column' },
    '&::backdrop': { backgroundColor: 'rgb(0 0 0 / 0.6)' },
  },
})

export const searchInput = style([
  textStyle.body,
  {
    padding: vars.space.md,
    border: 'none',
    borderBlockEnd: hair,
    outline: 'none',
    backgroundColor: 'transparent',
    color: vars.color.fg,
    selectors: { '&:focus-visible': { borderBlockEndColor: vars.color.brand } },
  },
])

export const searchResults = style({
  display: 'flex',
  flexDirection: 'column',
  padding: vars.space.xs,
  overflowY: 'auto',
})

export const searchResult = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['2xs'],
  padding: vars.space.sm,
  color: vars.color.fg,
  textDecoration: 'none',
  selectors: {
    '&[aria-selected="true"]': {
      backgroundColor: vars.color.surface,
      boxShadow: `inset ${vars.border.strong} 0 0 0 ${vars.color.brand}`,
    },
  },
})

export const searchEmpty = style({ padding: vars.space.md, margin: 0 })

/* ── 안내 페이지 ─────────────────────────────────────── */

export const table = style({
  display: 'flex',
  flexDirection: 'column',
  inlineSize: '100%',
  margin: 0,
})

export const row = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1.3fr) repeat(2, minmax(0, 1fr))',
  overflowWrap: 'anywhere',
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

export const typeList = style({ display: 'flex', flexDirection: 'column' })

export const specimen = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.sm,
  paddingBlock: vars.space.md,
  boxShadow: `inset 0 calc(${vars.border.hair} * -1) 0 0 ${vars.color.line}`,
})

/* ── 표본 ───────────────────────────────────────────── */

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

/** Popover 예시 — 상자가 오른쪽 끝에 맞춰 뜨니 누르는 칸을 오른쪽에 두고, 열린 상자 높이만큼 비워 둔다. */
export const popoverStage = style({
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'flex-start',
  blockSize: 120,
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
