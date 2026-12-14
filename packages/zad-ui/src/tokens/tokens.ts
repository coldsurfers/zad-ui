/** Figma `yungzad / primitive` 색. 부품은 직접 쓰지 않고 `colorModes` 의 역할 색만 쓴다. */
export const palette = {
  ink: '#0A0A0A',
  bone: '#EFEBE3',
  vein: {
    6: '#181817',
    12: '#252524',
    24: '#41403E',
    36: '#5C5B58',
    50: '#7C7A76',
    64: '#9D9A95',
    76: '#B8B5AF',
    88: '#D4D0C9',
    94: '#E1DED6',
  },
  pink: {
    200: '#F6D6DC',
    300: '#F3BAC6',
    500: '#EE9EB0',
    700: '#8F4D5D',
    800: '#7C374A',
  },
} as const

/** Figma `yungzad / color` 두 모드. 키는 Figma 변수 이름 그대로다. */
export const colorModes = {
  night: {
    bg: palette.ink,
    surface: palette.vein[6],
    line: palette.vein[24],
    'line-strong': palette.vein[64],
    fg: palette.bone,
    'fg-2': palette.vein[76],
    'fg-3': palette.vein[64],
    brand: palette.pink[500],
    'brand-hover': palette.pink[300],
    'brand-soft': palette.pink[200],
    'on-brand': palette.ink,
  },
  bone: {
    bg: palette.bone,
    surface: palette.vein[94],
    line: palette.vein[76],
    'line-strong': palette.vein[36],
    fg: palette.ink,
    'fg-2': palette.vein[24],
    'fg-3': palette.vein[36],
    brand: palette.pink[700],
    'brand-hover': palette.pink[800],
    'brand-soft': palette.pink[800],
    'on-brand': palette.bone,
  },
} as const

/** 간격(px). Figma `yungzad / space`. */
export const space = {
  '2xs': 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 56,
  '3xl': 96,
} as const

/** 선 굵기(px). Figma `yungzad / border`. */
export const border = {
  hair: 1,
  strong: 2,
} as const

/** 모서리(px). Figma `yungzad / radius`. */
export const radius = {
  none: 0,
} as const

/** CSS 변수 이름(앞 `--` 를 뺀 것). Figma 코드 이름과 같다 — `cssVarName(['color', 'bg'])` 는 `yz-color-bg`. */
export const cssVarName = (path: readonly string[]) => `yz-${path.join('-')}`

export type ThemeMode = keyof typeof colorModes
export type ColorRole = keyof (typeof colorModes)['night']
export type SpaceToken = keyof typeof space
