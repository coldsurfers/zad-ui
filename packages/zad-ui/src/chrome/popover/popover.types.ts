import type { ComponentProps, ReactNode } from 'react'

/** 펼치기는 네이티브 `<details>` 다. 나머지 속성은 루트 `details` 로 간다. */
export type PopoverProps = Omit<ComponentProps<'details'>, 'children' | 'ref'> & {
  /** 누르는 칸(`<summary>`) 안 — 글이나 아이콘. */
  trigger: ReactNode
  /** 누르는 칸의 이름. 아이콘만 둘 때 준다. */
  triggerLabel?: string
  /** 누르는 칸 겉모양(앱의 아이콘 버튼 · `button.text`). */
  triggerClassName?: string
  /** 펼친 상자 안. 누르는 칸 아래, 오른쪽 끝을 맞춘다. */
  children: ReactNode
}
