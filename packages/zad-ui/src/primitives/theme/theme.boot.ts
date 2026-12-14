import { colorModes, type ThemeMode } from '../../tokens'
import { lightSchemeQuery, themeStorageKey } from './theme.constants'

/**
 * `<head>` 에 그대로 넣는 한 줄 스크립트. 첫 그림 전에 `useThemeMode` 와 같은 순서로 모드를 정하고
 * (고른 값 → 기기 설정 → night) `<html>` 에 그 모드의 class 를 단다. 무엇이든 못 읽으면 night.
 */
export function themeBootScript(classes: Record<ThemeMode, string>): string {
  const json = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c')
  return `(function(){var c=${json(classes)},m="night";try{var s;try{s=localStorage.getItem(${json(themeStorageKey)})}catch(e){}m=${json(Object.keys(colorModes))}.indexOf(s)>=0?s:matchMedia(${json(lightSchemeQuery)}).matches?"bone":"night"}catch(e){m="night"}document.documentElement.classList.add(c[m])})()`
}
