import { assignVars, createGlobalThemeContract, styleVariants } from '@vanilla-extract/css'
import { border, colorModes, cssVarName, radius, space } from './tokens'

const px = <T extends Record<string, number>>(scale: T) =>
  Object.fromEntries(Object.entries(scale).map(([key, value]) => [key, `${value}px`])) as {
    [K in keyof T]: string
  }

const shape = { space: px(space), border: px(border), radius: px(radius) }

/** CSS 변수 계약. 이름은 Figma 코드 이름 그대로(`--yz-color-bg` · `--yz-space-md`). */
export const vars = createGlobalThemeContract(
  { color: colorModes.night, ...shape },
  (_value, path) => cssVarName(path),
)

/** 계약에 값을 넣는 클래스. 겹쳐 쓰면 안쪽이 이긴다. */
export const themeClass = styleVariants(colorModes, (color) => ({
  vars: assignVars(vars, { color, ...shape }),
}))
