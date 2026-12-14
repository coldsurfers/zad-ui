import type { ComponentProps } from 'react'
import type { ThemeMode } from '../../tokens'

export type ThemeProps = ComponentProps<'div'> & {
  mode: ThemeMode
}
