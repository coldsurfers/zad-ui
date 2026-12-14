const latin =
  '"Montserrat Variable", Montserrat, "Noto Sans KR Variable", "Noto Sans KR", sans-serif'
const korean = '"Noto Sans KR Variable", "Noto Sans KR", sans-serif'

const capital = { textTransform: 'uppercase', textBox: 'trim-both cap alphabetic' } as const
const running = { textTransform: 'none', wordBreak: 'keep-all' } as const
/** title · heading 과 같은 자르기, 대문자만 뺀다. 코드 이름(`useEffect`)은 대문자로 바꾸면 깨진다. */
const trimmed = {
  textTransform: 'none',
  textBox: 'trim-both cap alphabetic',
  wordBreak: 'keep-all',
} as const

/** label 자간. CSS 는 마지막 글자 뒤에도 이만큼 붙인다. */
export const labelTracking = '0.42em'

/**
 * Figma 글자 스타일 10종의 값. 대문자 넷과 post-title · post-heading 은 글자 상자를 대문자 높이로 자른다.
 * label 은 끝 여백을 자간만큼 당겨 폭도 Figma 글자 상자와 맞춘다.
 * VE 를 물지 않아 Node 에서도 열린다 — `tokens.css` 생성과 앱의 미디어 쿼리가 숫자를 베끼지 않고 여기서 읽는다.
 */
export const textValues = {
  display: {
    ...capital,
    fontFamily: latin,
    fontWeight: 900,
    fontSize: 64,
    lineHeight: 0.77,
    letterSpacing: 0,
  },
  title: {
    ...capital,
    fontFamily: latin,
    fontWeight: 900,
    fontSize: 44,
    lineHeight: 1,
    letterSpacing: 0,
  },
  heading: {
    ...capital,
    fontFamily: latin,
    fontWeight: 900,
    fontSize: 24,
    lineHeight: 1,
    letterSpacing: 0,
  },
  'post-title': {
    ...trimmed,
    fontFamily: latin,
    fontWeight: 900,
    fontSize: 44,
    lineHeight: 1,
    letterSpacing: 0,
  },
  'post-heading': {
    ...trimmed,
    fontFamily: latin,
    fontWeight: 900,
    fontSize: 24,
    lineHeight: 1,
    letterSpacing: 0,
  },
  label: {
    ...capital,
    fontFamily: latin,
    fontWeight: 700,
    fontSize: 13,
    lineHeight: 1,
    letterSpacing: labelTracking,
    marginInlineEnd: `calc(${labelTracking} * -1)`,
  },
  body: {
    ...running,
    fontFamily: latin,
    fontWeight: 500,
    fontSize: 16,
    lineHeight: 1.5,
    letterSpacing: 0,
  },
  'body-strong': {
    ...running,
    fontFamily: latin,
    fontWeight: 700,
    fontSize: 16,
    lineHeight: 1.5,
    letterSpacing: 0,
  },
  meta: {
    ...running,
    fontFamily: latin,
    fontWeight: 600,
    fontSize: 13,
    lineHeight: 1.4,
    letterSpacing: '0.04em',
  },
  'body-ko': {
    ...running,
    fontFamily: korean,
    fontWeight: 500,
    fontSize: 16,
    lineHeight: 1.6,
    letterSpacing: '-0.01em',
  },
} as const

export type TextVariant = keyof typeof textValues
