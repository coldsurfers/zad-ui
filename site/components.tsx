import { Text } from '@coldsurfers/zad-ui'
import { Code, type ComponentDoc, Section } from './sheet'
import * as styles from './site.css'

/** 부품 한 장 — 묶음 · 이름 · 설명 · 쓰는 법 · 표본. */
export function ComponentPage({ doc, group }: { doc: ComponentDoc; group: string }) {
  const { Demo } = doc
  return (
    <>
      <header className={styles.docHead}>
        <Text variant="label" tone="brand">
          {group}
        </Text>
        <Text as="h1" variant="title">
          {doc.title}
        </Text>
        <Text variant="body-ko" tone="fg-2" className={styles.lead}>
          {doc.note}
        </Text>
      </header>
      <Section title="CODE" heading="h2">
        <Code>{doc.code}</Code>
      </Section>
      <Section title="EXAMPLES" heading="h2">
        <div className={styles.specimens}>
          <Demo />
        </div>
      </Section>
    </>
  )
}
