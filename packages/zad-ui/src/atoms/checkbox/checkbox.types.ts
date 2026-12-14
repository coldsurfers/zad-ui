import type { ComponentProps, ReactNode } from 'react'

/** 나머지 props 는 안의 네이티브 상자로 간다. `className` 만 바깥 줄에 붙는다. */
export type CheckboxProps = Omit<ComponentProps<'input'>, 'type'> & {
  /** 상자 옆 글. 문서로 가는 글(이용약관)은 부르는 쪽이 링크 · 밑줄을 붙입니다. */
  label: ReactNode
  /** 글 뒤 꼬리표(필수 · 선택). */
  tag?: string
}
