import { useEffect, useSyncExternalStore } from 'react'
import { colorModes, type ThemeMode } from '../../tokens'
import { lightSchemeQuery, themeStorageKey } from './theme.constants'

/** 저장소가 막혀도 이 탭에서 고른 값은 남긴다. */
let picked: ThemeMode | undefined

/** 같은 탭에선 storage 이벤트가 오지 않아 고를 때 직접 알린다. */
const listeners = new Set<() => void>()

const readStored = () => {
  try {
    const value = localStorage.getItem(themeStorageKey)
    if (value !== null && Object.hasOwn(colorModes, value)) return value as ThemeMode
  } catch {}
  return undefined
}

const readMode = (): ThemeMode =>
  readStored() ?? picked ?? (matchMedia(lightSchemeQuery).matches ? 'bone' : 'night')

const readServerMode = (): ThemeMode => 'night'

const setMode = (mode: ThemeMode) => {
  picked = mode
  try {
    localStorage.setItem(themeStorageKey, mode)
  } catch {}
  for (const listener of listeners) listener()
}

const subscribe = (notify: () => void) => {
  const query = matchMedia(lightSchemeQuery)
  listeners.add(notify)
  query.addEventListener('change', notify)
  window.addEventListener('storage', notify)
  return () => {
    listeners.delete(notify)
    query.removeEventListener('change', notify)
    window.removeEventListener('storage', notify)
  }
}

/** 처음엔 기기 설정을 따르고, 고르면 기억한다. 읽을 수 없으면(서버 렌더) night. */
export function useThemeMode(): readonly [ThemeMode, (mode: ThemeMode) => void] {
  return [useSyncExternalStore(subscribe, readMode, readServerMode), setMode]
}

/**
 * `<html>` 에 지금 모드의 class 를 달고, 고르기 · 다른 탭 · 기기 설정이 바뀔 때마다 다시 단다.
 * 렌더 값이 아니라 실제 모드를 읽는다 — 하이드레이션 동안 렌더 값은 서버 값 night 라, 그걸 따르면
 * `themeBootScript` 가 단 bone 을 한 프레임 덮는다.
 */
export function useRootTheme(classes: Record<ThemeMode, string>): void {
  useEffect(() => {
    const apply = () => {
      const mode = readMode()
      for (const [key, name] of Object.entries(classes)) {
        document.documentElement.classList.toggle(name, key === mode)
      }
    }
    apply()
    return subscribe(apply)
  }, [classes])
}
