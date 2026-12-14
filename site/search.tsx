import { Text } from '@coldsurfers/zad-ui'
import {
  type KeyboardEvent,
  type PointerEvent,
  type RefObject,
  useEffect,
  useId,
  useState,
} from 'react'
import { type DocPage, pages } from './nav'
import * as styles from './site.css'

/** 제목에 걸린 장이 먼저, 그다음 묶음 · 설명에 걸린 장. 빈 칸이면 전부. */
function match(query: string): DocPage[] {
  const q = query.trim().toLowerCase()
  if (!q) return pages
  const inTitle = (page: DocPage) => page.title.toLowerCase().includes(q)
  return pages
    .filter((page) =>
      `${page.title} ${page.section ?? ''} ${page.description}`.toLowerCase().includes(q),
    )
    .sort((a, b) => Number(inTitle(b)) - Number(inTitle(a)))
}

/** 뒤 막을 누르면 닫는다. 막 누름은 dialog 자신에 오고 창 상자 밖이다 — zad-ui Dialog 와 같은 판정. */
const closeOutside = (event: PointerEvent<HTMLDialogElement>) => {
  if (event.target !== event.currentTarget) return
  const box = event.currentTarget.getBoundingClientRect()
  const inside =
    event.clientX >= box.left &&
    event.clientX <= box.right &&
    event.clientY >= box.top &&
    event.clientY <= box.bottom
  if (!inside) event.currentTarget.close()
}

/** 검색 창. ⌘K · Ctrl+K 로 열고, 화살표로 고르고, Enter 로 간다. 여는 버튼은 틀이 `showModal()` 로 연다. */
export function SearchDialog({ dialogRef }: { dialogRef: RefObject<HTMLDialogElement | null> }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const listId = useId()
  const results = match(query)
  const optionId = (index: number) => `${listId}-${index}`

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        dialogRef.current?.showModal()
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [dialogRef])

  const move = (index: number) => {
    setActive(index)
    document.getElementById(optionId(index))?.scrollIntoView({ block: 'nearest' })
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      move(Math.min(Math.max(active + step, 0), results.length - 1))
    }
    if (event.key === 'Enter' && results[active]) location.assign(results[active].href)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="문서 검색"
      className={styles.search}
      onPointerDown={closeOutside}
      onClose={() => {
        setQuery('')
        setActive(0)
      }}
    >
      <input
        type="text"
        role="combobox"
        aria-expanded
        aria-controls={listId}
        aria-activedescendant={results[active] && optionId(active)}
        placeholder="부품 · 페이지 찾기"
        className={styles.searchInput}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setActive(0)
        }}
        onKeyDown={onKeyDown}
      />
      <div id={listId} role="listbox" aria-label="검색 결과" className={styles.searchResults}>
        {results.map((page, index) => (
          <a
            key={page.href}
            id={optionId(index)}
            role="option"
            aria-selected={index === active}
            href={page.href}
            className={styles.searchResult}
            onPointerMove={() => setActive(index)}
          >
            <Text as="span" variant="meta" tone="fg-3">
              {page.section ?? 'GUIDE'}
            </Text>
            <Text as="span" variant="body-strong">
              {page.title}
            </Text>
            <Text as="span" variant="meta" tone="fg-3" className={styles.oneLine}>
              {page.description}
            </Text>
          </a>
        ))}
        {results.length === 0 && (
          <Text variant="body-ko" tone="fg-3" className={styles.searchEmpty}>
            맞는 페이지가 없습니다.
          </Text>
        )}
      </div>
    </dialog>
  )
}
