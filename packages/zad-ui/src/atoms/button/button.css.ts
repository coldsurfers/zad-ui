import { style, styleVariants } from '@vanilla-extract/css'
import { insetStroke } from '../../stroke'
import { labelTracking } from '../../tokens/text'
import { textStyle } from '../../tokens/text.css'
import { vars } from '../../tokens/theme.css'

const hover = '&:hover:not(:disabled, :focus-visible)'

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
      },
      '@media': {
        '(hover: hover)': {
          selectors: { [hover]: { color: vars.color.brand } },
        },
      },
    },
  ],
})
