import props from 'virtual:zad-props'
import { Text } from '@coldsurfers/zad-ui'
import type { PropsTable } from './props-plugin'
import { Code, type ComponentDoc, Section } from './sheet'
import * as styles from './site.css'

/** JSDoc 글 — 백틱 안은 코드로 그린다. 홀수 조각이 백틱 안이다. */
function Doc({ text }: { text: string }) {
  return text.split('`').map((part, index) =>
    index % 2 ? (
      // biome-ignore lint/suspicious/noArrayIndexKey: 글 조각은 순서가 곧 정체다
      <code key={index} className={styles.inlineCode}>
        {part}
      </code>
    ) : (
      part
    ),
  )
}

function PropsRows({ table }: { table: PropsTable }) {
  return (
    <>
      <div className={styles.tableScroll}>
        <table className={styles.props}>
          <thead>
            <tr>
              <th className={styles.th}>PROP</th>
              <th className={styles.th}>TYPE</th>
              <th className={styles.th}>설명</th>
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.name}>
                <td>
                  <code className={styles.propName}>
                    {row.name}
                    {row.optional && '?'}
                  </code>
                </td>
                <td>
                  <code className={styles.propType}>{row.type}</code>
                </td>
                <td>
                  <Text as="span" variant="body-ko" tone="fg-2">
                    <Doc text={row.doc} />
                  </Text>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.element && (
        <Text variant="meta" tone="fg-3">
          그 밖의 <code className={styles.inlineCode}>{`<${table.element}>`}</code> 속성은 루트
          엘리먼트로 그대로 갑니다.
        </Text>
      )}
    </>
  )
}

/** 부품 한 장의 본문 — 예시(표본 + 쓰는 법 한 카드) · Props. 머리는 틀이 그린다. */
export function ComponentPage({ doc }: { doc: ComponentDoc }) {
  const { Demo } = doc
  const table = props[doc.component]
  return (
    <>
      <Section title="예시">
        <div className={styles.preview}>
          <div className={styles.stage}>
            <Demo />
          </div>
          <Code joined>{doc.code}</Code>
        </div>
      </Section>
      {table && (
        <Section title="Props">
          <PropsRows table={table} />
        </Section>
      )}
    </>
  )
}
