import { Text } from '@coldsurfers/zad-ui'
import {
  type ComponentType,
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react'
import * as styles from './site.css'

/** bone 묶음은 같은 이름 앞에 `bone-` 을 붙여 상자를 따로 잰다. */
export const SpecimenScope = createContext('')

/** 부품 문서 한 장. 이름은 export 이름이고, 주소 · Props 표 · 소스 폴더가 여기서 나온다. */
export type ComponentDoc = {
  /** `ThemeToggle` → `/components/theme-toggle` · `ThemeToggleProps` 표. */
  component: string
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

export const slugOf = (doc: ComponentDoc) =>
  doc.component.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()

/** 제목 글자에서 만든 앵커. 오른쪽 목차가 이 id 로 건너간다. */
const anchorOf = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '')

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1500)
    return () => clearTimeout(timer)
  }, [copied])
  return (
    <button
      type="button"
      className={styles.copy}
      onClick={() => navigator.clipboard.writeText(text).then(() => setCopied(true))}
    >
      {copied ? 'COPIED' : 'COPY'}
    </button>
  )
}

/** 코드 한 덩이. 오른쪽 위 COPY 가 글자 그대로 복사한다. `joined` 는 예시 카드 아래에 붙는 꼴. */
export function Code({ children, joined = false }: { children: string; joined?: boolean }) {
  return (
    <div className={joined ? styles.codeJoined : styles.codeBlock}>
      <pre className={styles.code}>
        <code>{children}</code>
      </pre>
      <CopyButton text={children} />
    </div>
  )
}

/** 본문의 한 마디. 제목은 `h2` 라 오른쪽 목차에 걸린다. */
export function Section({
  title,
  note,
  children,
}: {
  title: string
  note?: string
  children: ReactNode
}) {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHead}>
        <Text
          as="h2"
          id={anchorOf(title)}
          data-toc
          variant="post-heading"
          className={styles.heading}
        >
          {title}
        </Text>
        {note && (
          <Text variant="body-ko" tone="fg-2">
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
