import type { ComponentProps } from 'react'

export type TagVariant = 'solid' | 'outline'

export type TagProps = ComponentProps<'span'> & {
  variant: TagVariant
}
