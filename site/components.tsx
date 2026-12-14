import { Text } from '@coldsurfers/zad-ui'
import type { ReactNode } from 'react'
import { atoms } from './atoms'
import { blocks } from './blocks'
import { chrome } from './chrome'
import { rows } from './rows'
import { Code, type ComponentDoc, type ComponentGroup, Group, Section, slugOf } from './sheet'
import * as styles from './site.css'

const groups: ComponentGroup[] = [atoms, rows, blocks, chrome]

/** 이전 · 다음은 묶음 경계를 넘어 시트 순서대로 잇는다. */
const entries = groups.flatMap((group) => group.docs.map((doc) => ({ group, doc })))

const href = (doc: ComponentDoc) => `/components/${slugOf(doc)}`

export const findDoc = (slug: string) => entries.find(({ doc }) => slugOf(doc) === slug)?.doc

/** /components — 묶음 넷과 부품 23종. */
export function ComponentIndex() {
  return (
    <>
      {groups.map((group) => (
        <Group key={group.title} title={group.title} note={group.note}>
          <ul className={styles.list}>
            {group.docs.map((doc) => (
              <li key={doc.title}>
                <a href={href(doc)} className={styles.item}>
                  <Text as="span" variant="label">
                    {doc.title}
                  </Text>
                  <Text as="span" variant="meta" tone="fg-2">
                    {doc.note}
                  </Text>
                </a>
              </li>
            ))}
          </ul>
        </Group>
      ))}
    </>
  )
}

/** 옆 목차. 데스크톱에서만 보인다. */
function Toc({ current }: { current: ComponentDoc }) {
  return (
    <nav aria-label="부품" className={styles.toc}>
      {groups.map((group) => (
        <div key={group.title} className={styles.tocGroup}>
          <Text variant="meta" tone="fg-3">
            {group.title}
          </Text>
          {group.docs.map((doc) => (
            <a
              key={doc.title}
              href={href(doc)}
              aria-current={doc === current ? 'page' : undefined}
              className={styles.tocLink}
            >
              {doc.title}
            </a>
          ))}
        </div>
      ))}
    </nav>
  )
}

function PagerLink({ doc, label }: { doc?: ComponentDoc; label: ReactNode }) {
  if (!doc) return <span />
  return (
    <a href={href(doc)} className={styles.pagerLink}>
      <Text as="span" variant="meta" tone="fg-3">
        {label}
      </Text>
      <Text as="span" variant="label">
        {doc.title}
      </Text>
    </a>
  )
}

/** /components/:slug — 이름 · 설명 · 쓰는 법 · 표본 · 이전/다음. */
export function ComponentPage({ doc }: { doc: ComponentDoc }) {
  const at = entries.findIndex((entry) => entry.doc === doc)
  const { group } = entries[at]
  const { Demo } = doc
  return (
    <div className={styles.docs}>
      <Toc current={doc} />
      <article className={styles.article}>
        <header className={styles.docHead}>
          <a href="/components" className={styles.kicker}>
            {group.title}
          </a>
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
        <nav aria-label="이전 · 다음" className={styles.pager}>
          <PagerLink doc={entries[at - 1]?.doc} label="PREV" />
          <PagerLink doc={entries[at + 1]?.doc} label="NEXT" />
        </nav>
      </article>
    </div>
  )
}
