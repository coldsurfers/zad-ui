import {
  border,
  type ColorRole,
  colorModes,
  radius,
  space,
  Text,
  type TextVariant,
  textValues,
} from '@coldsurfers/zad-ui'
import { Code, Section } from './sheet'
import * as styles from './site.css'

const install = `# .npmrc — 토큰은 read:packages 권한, 파일에 적지 말고 환경 변수로
@coldsurfers:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=\${GITHUB_TOKEN}

pnpm add @coldsurfers/zad-ui`

const usage = `import '@coldsurfers/zad-ui/fonts'
import { Button, Theme } from '@coldsurfers/zad-ui'

<Theme mode="bone">
  <Button variant="primary">LISTEN</Button>
</Theme>`

const cssOnly = `<link rel="stylesheet" href="…/@coldsurfers/zad-ui/dist/tokens.css">
<html data-zad-theme="bone">   <!-- 없으면 night -->

body {
  background: var(--yz-color-bg);
  color: var(--yz-color-fg);
  font: var(--yz-text-body-ko);
  letter-spacing: var(--yz-text-body-ko-tracking);
}
h1 {
  font: var(--yz-text-title);
  text-transform: var(--yz-text-title-case);
}`

const samples: Record<TextVariant, string> = {
  display: 'FANTASY BREAKER',
  title: 'MORE PAIN, MORE POWER',
  heading: 'NEXT SHOW',
  'post-title': 'useEffect 를 덜 쓰는 법',
  'post-heading': '@layer 순서',
  label: 'PICKED BY',
  body: 'Love is not like. Love is instinct.',
  'body-strong': 'Love is not like. Love is instinct.',
  meta: '12.19 FRI · 20:00 · 꿈의숲아트센터',
  'body-ko': '가장 가까운 공연부터 보여 드려요. 놓치기 전에 알림을 걸어 두세요.',
}

/** 시작하기 — 설치 · 쓰는 법. */
export function Intro() {
  return (
    <>
      <Section title="설치" note="GitHub Packages 에 있습니다. 레지스트리를 적고 받습니다.">
        <Code>{install}</Code>
      </Section>
      <Section title="쓰기" note="글꼴을 한 번 불러오고, 테마 안에서 부품을 씁니다.">
        <Code>{usage}</Code>
      </Section>
    </>
  )
}

function Swatch({ color }: { color: string }) {
  return <span className={styles.swatch} style={{ backgroundColor: color }} />
}

/** TOKENS — 역할 색 두 벌과 간격 · 선 · 모서리. */
export function Foundations() {
  const roles = Object.keys(colorModes.night) as ColorRole[]
  return (
    <>
      <Section title="색" note="왼쪽 night · 오른쪽 bone. 이름은 CSS 변수 이름입니다.">
        <dl className={styles.table}>
          {roles.map((role) => (
            <div key={role} className={styles.row}>
              <Text as="span" variant="meta" tone="fg">
                --yz-color-{role}
              </Text>
              {(['night', 'bone'] as const).map((mode) => (
                <span key={mode} className={styles.value}>
                  <Swatch color={colorModes[mode][role]} />
                  <Text as="span" variant="meta" tone="fg-3">
                    {colorModes[mode][role]}
                  </Text>
                </span>
              ))}
            </div>
          ))}
        </dl>
      </Section>
      <Section title="간격" note="간격 8단. 여백은 이 값으로만 냅니다.">
        <dl className={styles.table}>
          {Object.entries(space).map(([key, value]) => (
            <div key={key} className={styles.row}>
              <Text as="span" variant="meta" tone="fg">
                --yz-space-{key}
              </Text>
              <span className={styles.value}>
                <span className={styles.bar} style={{ inlineSize: value }} />
                <Text as="span" variant="meta" tone="fg-3">
                  {value}
                </Text>
              </span>
            </div>
          ))}
        </dl>
      </Section>
      <Section
        title="선 · 모서리"
        note="선은 둘, 모서리는 0 하나. 선은 높이에 더하지 않습니다(inset)."
      >
        <dl className={styles.table}>
          {[
            ...Object.entries(border).map(([k, v]) => [`border-${k}`, v] as const),
            ...Object.entries(radius).map(([k, v]) => [`radius-${k}`, v] as const),
          ].map(([name, value]) => (
            <div key={name} className={styles.row}>
              <Text as="span" variant="meta" tone="fg">
                --yz-{name}
              </Text>
              <Text as="span" variant="meta" tone="fg-3">
                {value}px
              </Text>
            </div>
          ))}
        </dl>
      </Section>
    </>
  )
}

/** 글자 10종 — 견본 한 줄과 값. */
export function TypeScale() {
  const variants = Object.keys(textValues) as TextVariant[]
  return (
    <div className={styles.typeList}>
      {variants.map((variant) => {
        const value = textValues[variant]
        return (
          <div key={variant} className={styles.specimen}>
            <Text variant={variant}>{samples[variant]}</Text>
            <Text variant="meta" tone="fg-3">
              {variant} · {value.fontWeight} · {value.fontSize}/{value.lineHeight} · 자간{' '}
              {value.letterSpacing} · {value.textTransform}
            </Text>
          </div>
        )
      })}
    </div>
  )
}

/** CSS ONLY — React 없는 페이지가 변수 한 장만 무는 법. */
export function CssOnly() {
  return <Code>{cssOnly}</Code>
}
