import type { ComponentProps } from 'react'

export type ToastAction = {
  label: string
  onClick: () => void
}

export type ToastProps = ComponentProps<'div'> & {
  /** 줄바꿈(`\n`)을 그대로 보입니다. */
  message: string
  /** 되돌릴 수 있으면 UNDO. */
  action?: ToastAction
  onClose: () => void
  /** 저절로 닫히기까지 ms. */
  duration?: number
}
