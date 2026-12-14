import { Text } from '@coldsurfers/zad-ui'
import { type ComponentType, createContext, type ReactNode, useContext } from 'react'
import * as styles from './site.css'

/** bone 묶음은 같은 이름 앞에 `bone-` 을 붙여 상자를 따로 잰다. */
export const SpecimenScope = createContext('')

/** 부품 문서 한 장. 주소는 제목에서 만든다(`THEME TOGGLE` → `/components/theme-toggle`). */
export type ComponentDoc = {
  title: string
  note: string
  /** 쓰는 법. import 줄부터. */
  code: string
  /** 상태 · 변형 표본. */
  Demo: ComponentType
}

/** Figma 시트의 묶음(01 ATOMS …). */
export type ComponentGroup = {
  title: string
  note: string
  docs: ComponentDoc[]
}

export const slugOf = (doc: ComponentDoc) => doc.title.toLowerCase().replaceAll(' ', '-')

export function Code({ children }: { children: string }) {
  return (
    <pre className={styles.code}>
      <code>{children}</code>
    </pre>
  )
}

/** 페이지의 큰 묶음 — 브랜드 색 라벨과 한 줄 설명. */
export function Group({
  title,
  note,
  children,
}: {
  title: string
  note: string
  children: ReactNode
}) {
  return (
    <section className={styles.group}>
      <div className={styles.head}>
        <Text as="h2" variant="label" tone="brand">
          {title}
        </Text>
        <Text variant="meta" tone="fg-2">
          {note}
        </Text>
      </div>
      {children}
    </section>
  )
}

/** 묶음 안의 작은 묶음(COLOR · CODE · EXAMPLES). 바로 위가 페이지 제목이면 `h2` 로 연다. */
export function Section({
  title,
  note,
  heading = 'h3',
  children,
}: {
  title: string
  note?: string
  heading?: 'h2' | 'h3'
  children: ReactNode
}) {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHead}>
        <Text as={heading} variant="label" tone="fg">
          {title}
        </Text>
        {note && (
          <Text variant="meta" tone="fg-2">
            {note}
          </Text>
        )}
      </div>
      {children}
    </section>
  )
}

/** 표본 한 칸. `data-specimen` 상자는 부품만 감싸서 그대로 잰다. */
export function Specimen({
  name,
  caption,
  width,
  children,
}: {
  name: string
  caption: string
  width?: number
  children: ReactNode
}) {
  const scope = useContext(SpecimenScope)
  return (
    <figure className={styles.cell}>
      <div data-specimen={`${scope}${name}`} className={styles.box} style={{ inlineSize: width }}>
        {children}
      </div>
      <Text as="div" variant="meta" tone="fg-3">
        {caption}
      </Text>
    </figure>
  )
}
