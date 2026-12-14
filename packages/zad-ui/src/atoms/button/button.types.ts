import type { ComponentProps, ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'outline' | 'text'

type ButtonLook = {
  variant: ButtonVariant
  /** 글자 앞 16px 그림(Mark · Icon). 글자와 8 띄우고, 장식이라 읽지 않습니다. */
  icon?: ReactNode
}

export type ButtonProps = ComponentProps<'button'> & ButtonLook

export type ButtonLinkProps = ComponentProps<'a'> & ButtonLook
