import type { ThemeMode } from '../../tokens'

/** 칸 순서. 글자 표의 키 순서와 상관없이 night 가 먼저다. */
export const themeModes = ['night', 'bone'] as const satisfies readonly ThemeMode[]

/** 기본 칸 글자. */
export const defaultThemeLabels: Record<ThemeMode, string> = { night: 'NIGHT', bone: 'BONE' }
