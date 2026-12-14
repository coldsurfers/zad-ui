import type { ComponentProps } from 'react'
import type { iconPaths } from './icon.constants'

export type IconName = keyof typeof iconPaths

export type IconProps = ComponentProps<'svg'> & {
  name: IconName
  /** 가로세로 px. 선 굵기는 크기와 상관없이 2px. */
  size?: number
}
