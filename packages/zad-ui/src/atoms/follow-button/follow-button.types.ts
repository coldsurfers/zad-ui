import type { ButtonProps } from '../button'

export type FollowButtonProps = Omit<ButtonProps, 'variant' | 'children'> & {
  following: boolean
}
