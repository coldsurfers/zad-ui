import type { ComponentProps, ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'outline' | 'text'

type ButtonLook = {
  variant: ButtonVariant
  /** 글자 앞 16px 그림(Mark · Icon). 글자와 8 띄우고, 장식이라 읽지 않습니다. */
  icon?: ReactNode
}

export type ButtonProps = ComponentProps<'button'> &
  ButtonLook & {
    /**
     * 비동기 처리 중. 글 앞에서 12px 호가 돌고 글은 흐려집니다. 아이콘이 있으면 호가 그 자리를 대신하고, 없으면 폭이 20 늘어납니다.
     * 누름 · Enter 제출을 막고 `aria-busy` 를 겁니다. 상태라 클라이언트 부품에서 켭니다.
     */
    loading?: boolean
  }

export type ButtonLinkProps = ComponentProps<'a'> & ButtonLook
