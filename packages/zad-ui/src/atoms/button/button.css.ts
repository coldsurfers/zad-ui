import { keyframes, style, styleVariants } from '@vanilla-extract/css'
import { insetStroke } from '../../stroke'
import { labelTracking } from '../../tokens/text'
import { textStyle } from '../../tokens/text.css'
import { vars } from '../../tokens/theme.css'

const busy = '&[aria-busy="true"]'
const hover = '&:hover:not(:disabled, :focus-visible, [aria-busy="true"])'

/** 처리 중 글색 — Figma 글 투명도 0.45. */
const dim = (color: string) => `color-mix(in srgb, ${color} 45%, transparent)`

/** 칠한 상자는 끝 여백에서 마지막 글자 뒤 자간을 뺀다. */
const padded = {
  marginInlineEnd: 0,
  paddingInlineEnd: `calc(${vars.space.lg} - ${labelTracking})`,
}

const base = style([
  textStyle.label,
  {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: vars.space.xs,
    boxSizing: 'border-box',
    blockSize: 48,
    paddingBlock: 0,
    paddingInline: vars.space.lg,
    border: 'none',
    borderRadius: vars.radius.none,
    background: 'none',
    color: vars.color.fg,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    cursor: 'pointer',
    selectors: {
      '&:focus-visible': {
        outline: `${vars.border.strong} solid ${vars.color.fg}`,
        outlineOffset: 0,
      },
      '&:disabled': { cursor: 'default' },
      [busy]: { cursor: 'progress' },
    },
  },
])

/** Button · ButtonLink 가 함께 쓰는 표. Focus 는 키보드일 때만 바깥 2px 링. */
export const button = styleVariants({
  primary: [
    base,
    padded,
    {
      backgroundColor: vars.color.brand,
      color: vars.color['on-brand'],
      selectors: {
        '&:disabled': { backgroundColor: vars.color.surface, color: vars.color['fg-3'] },
        [busy]: { color: dim(vars.color['on-brand']) },
      },
      '@media': {
        '(hover: hover)': {
          selectors: { [hover]: { backgroundColor: vars.color['brand-hover'] } },
        },
      },
    },
  ],
  outline: [
    base,
    padded,
    {
      boxShadow: insetStroke.all(vars.border.hair, vars.color['line-strong']),
      selectors: {
        '&:disabled': {
          boxShadow: insetStroke.all(vars.border.hair, vars.color.line),
          color: vars.color['fg-3'],
        },
        '&:focus-visible': { boxShadow: 'none' },
        [busy]: { color: dim(vars.color.fg) },
      },
      '@media': {
        '(hover: hover)': {
          selectors: {
            [hover]: {
              boxShadow: insetStroke.all(vars.border.hair, vars.color.brand),
              color: vars.color.brand,
            },
          },
        },
      },
    },
  ],
  text: [
    base,
    {
      paddingInline: 0,
      selectors: {
        '&:disabled': { color: vars.color['fg-3'] },
        [busy]: { color: dim(vars.color.fg) },
      },
      '@media': {
        '(hover: hover)': {
          selectors: { [hover]: { color: vars.color.brand } },
        },
      },
    },
  ],
})

const spin = keyframes({
  from: { transform: 'rotate(45deg)' },
  to: { transform: 'rotate(405deg)' },
})

/** 처리 중 호 — 글 앞 12px, 굵기 2, 왼쪽 위 1/4 이 빈다. 움직임 줄이기면 Figma 정지 프레임 그대로 멈춘다. */
const spinner = style({
  flexShrink: 0,
  boxSizing: 'border-box',
  inlineSize: 12,
  blockSize: 12,
  borderRadius: '50%',
  border: `${vars.border.strong} solid currentColor`,
  borderInlineStartColor: 'transparent',
  transform: 'rotate(45deg)',
  animation: `${spin} 0.8s linear infinite`,
  '@media': {
    '(prefers-reduced-motion: reduce)': { animation: 'none' },
  },
})

/** Button `loading` 호. Primary 는 on-brand, 나머지는 brand. */
export const buttonSpinner = styleVariants({
  primary: [spinner, { color: vars.color['on-brand'] }],
  outline: [spinner, { color: vars.color.brand }],
  text: [spinner, { color: vars.color.brand }],
})
