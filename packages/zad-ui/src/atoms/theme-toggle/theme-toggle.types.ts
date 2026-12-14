import type { ComponentProps } from 'react'
import type { ThemeMode } from '../../tokens'

export type ThemeToggleProps = Omit<ComponentProps<'div'>, 'onChange'> & {
  value: ThemeMode
  onChange: (mode: ThemeMode) => void
  /** 칸 글자. 기본 NIGHT · BONE. */
  labels?: Record<ThemeMode, string>
}

/** Site nav · Menu sheet 의 테마 자리. 넘기면 토글이 켜진다(Figma `Has theme`). */
export type ThemeChoice = Pick<ThemeToggleProps, 'value' | 'onChange' | 'labels'>
