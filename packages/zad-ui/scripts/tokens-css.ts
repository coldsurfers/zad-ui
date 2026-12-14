/**
 * 토큰 값 → `dist/tokens.css`. React 없이 HTML · CSS 만 쓰는 소비처(정적 페이지 · PDF)를 위한 변수 한 장이다.
 * 이름과 값은 VE 테마(`theme.css.ts`)와 같다. 테마는 `data-zad-theme` 속성으로 고르고, 없으면 night 이다.
 * 글자 스타일은 `font` 묶음 · 자간 · 대소문자 세 변수로 낸다(`--yz-text-body` · `-tracking` · `-case`).
 */
import {
  border,
  type ColorRole,
  colorModes,
  cssVarName,
  radius,
  space,
  type ThemeMode,
  textValues,
} from '../src/tokens'

const banner = '/* AUTO-GENERATED from src/tokens — do not edit. */\n'

const line = (path: string[], value: string | number) => `  --${cssVarName(path)}: ${value};`

const colorLines = (mode: ThemeMode) =>
  (Object.entries(colorModes[mode]) as [ColorRole, string][]).map(([role, value]) =>
    line(['color', role], value),
  )

const scaleLines = (group: string, scale: Record<string, number>) =>
  Object.entries(scale).map(([key, value]) => line([group, key], `${value}px`))

const textLines = Object.entries(textValues).flatMap(([variant, text]) => [
  line(
    ['text', variant],
    `${text.fontWeight} ${text.fontSize}px/${text.lineHeight} ${text.fontFamily}`,
  ),
  line(['text', variant, 'tracking'], text.letterSpacing),
  line(['text', variant, 'case'], text.textTransform),
])

const block = (selector: string, lines: string[]) => `${selector} {\n${lines.join('\n')}\n}\n`

/** bone 블록이 night 뒤에 와야 `<html data-zad-theme="bone">` 에서 `:root` 의 night 을 이긴다. */
export const buildTokensCss = (): string =>
  [
    banner,
    block(':root,\n[data-zad-theme="night"]', ['  color-scheme: dark;', ...colorLines('night')]),
    block('[data-zad-theme="bone"]', ['  color-scheme: light;', ...colorLines('bone')]),
    block(':root', [
      ...scaleLines('space', space),
      ...scaleLines('border', border),
      ...scaleLines('radius', radius),
      ...textLines,
    ]),
  ].join('\n')
