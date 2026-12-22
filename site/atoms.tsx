import {
  Button,
  Checkbox,
  FollowButton,
  Icon,
  type IconName,
  Input,
  Mark,
  type MarkName,
  Skeleton,
  Tag,
  type ThemeMode,
  ThemeToggle,
} from '@coldsurfers/zad-ui'
import { useState } from 'react'
import { type ComponentGroup, Specimen } from './sheet'

const icons: IconName[] = ['arrow-up-right', 'arrow-right', 'check', 'close', 'play', 'pause']

const marks: MarkName[] = ['google', 'apple']

const buttons = ['primary', 'outline', 'text'] as const

const skeletons = ['body-ko', 'body-strong', 'meta', 'label'] as const

function FollowToggle() {
  const [following, setFollowing] = useState(false)
  return <FollowButton following={following} onClick={() => setFollowing(!following)} />
}

function ThemePick() {
  const [theme, setTheme] = useState<ThemeMode>('night')
  return <ThemeToggle value={theme} onChange={setTheme} />
}

/** 01 ATOMS. */
export const atoms: ComponentGroup = {
  title: '01 ATOMS',
  note: '제일 작은 부품입니다. 다른 부품 안에 들어갑니다.',
  docs: [
    {
      component: 'Button',
      note: '행동 하나. Focus 는 키보드로 왔을 때 보이는 fg 2px 테두리입니다. Loading 은 비동기 처리 중이고, 글 앞에서 호가 돌고 글이 흐려지며 누름을 막습니다. Hover · Focus 는 마우스 · Tab 으로 확인. 예시 문구.',
      code: `import { Button, ButtonLink, Mark } from '@coldsurfers/zad-ui'

<Button variant="primary">LISTEN</Button>
<Button variant="outline" disabled>LISTEN</Button>
<Button variant="text">LISTEN</Button>
<Button variant="outline" icon={<Mark name="google" />}>GOOGLE</Button>

// 처리 중 — 폼이 제출되는 동안 켭니다
<Button variant="primary" type="submit" loading={saving}>SAVE</Button>

// 주소로 가는 버튼은 a 로 그립니다
<ButtonLink variant="outline" href="/me">ME</ButtonLink>`,
      Demo: () => (
        <>
          {buttons.flatMap((variant) => [
            <Specimen key={variant} name={`button-${variant}`} caption={`${variant} · Default`}>
              <Button variant={variant}>LISTEN</Button>
            </Specimen>,
            <Specimen
              key={`${variant}-disabled`}
              name={`button-${variant}-disabled`}
              caption={`${variant} · Disabled`}
            >
              <Button variant={variant} disabled>
                LISTEN
              </Button>
            </Specimen>,
            <Specimen
              key={`${variant}-loading`}
              name={`button-${variant}-loading`}
              caption={`${variant} · Loading`}
            >
              <Button variant={variant} loading>
                LISTEN
              </Button>
            </Specimen>,
          ])}
          <Specimen name="button-outline-icon" caption="outline · Has icon">
            <Button variant="outline" icon={<Mark name="google" />}>
              GOOGLE
            </Button>
          </Specimen>
          <Specimen name="button-outline-no-icon" caption="outline · 아이콘 없이(폭 비교)">
            <Button variant="outline">GOOGLE</Button>
          </Specimen>
        </>
      ),
    },
    {
      component: 'Tag',
      note: '공연 · 앨범에 붙는 짧은 꼬리표. 글자는 영문만. 예시 문구.',
      code: `import { Tag } from '@coldsurfers/zad-ui'

<Tag variant="solid">OUT NOW</Tag>
<Tag variant="outline">OUT NOW</Tag>`,
      Demo: () => (
        <>
          <Specimen name="tag-solid" caption="Solid">
            <Tag variant="solid">OUT NOW</Tag>
          </Specimen>
          <Specimen name="tag-outline" caption="Outline">
            <Tag variant="outline">OUT NOW</Tag>
          </Specimen>
        </>
      ),
    },
    {
      component: 'Icon',
      note: '24px 선 아이콘 여섯 개. 글자 버튼이 먼저이고, 아이콘은 줄 끝 · 닫기 · 재생에만 씁니다.',
      code: `import { Icon } from '@coldsurfers/zad-ui'

// name: arrow-up-right · arrow-right · check · close · play · pause
<Icon name="arrow-up-right" />
<Icon name="check" size={16} />`,
      Demo: () => (
        <>
          {icons.map((name) => (
            <Specimen key={name} name={`icon-${name}`} caption={name}>
              <Icon name={name} />
            </Specimen>
          ))}
          <Specimen name="icon-check-16" caption="check · 16">
            <Icon name="check" size={16} />
          </Specimen>
          <Specimen name="icon-close-20" caption="close · 20">
            <Icon name="close" size={20} />
          </Specimen>
        </>
      ),
    },
    {
      component: 'Mark',
      note: '남의 브랜드 표식 둘. 색은 그 브랜드가 정한 값 그대로입니다(Apple 은 글자 색). 로그인 버튼 앞에만 씁니다.',
      code: `import { Button, Mark } from '@coldsurfers/zad-ui'

<Button variant="outline" icon={<Mark name="google" />}>GOOGLE</Button>
<Button variant="outline" icon={<Mark name="apple" />}>APPLE</Button>`,
      Demo: () => (
        <>
          {marks.map((name) => (
            <Specimen key={name} name={`mark-${name}`} caption={name}>
              <Mark name={name} size={24} />
            </Specimen>
          ))}
        </>
      ),
    },
    {
      component: 'FollowButton',
      note: '팀 따라가기. 누르면 Following 으로 바뀌고, 다음 공연이 잡히는 날 메일이 갑니다.',
      code: `import { FollowButton } from '@coldsurfers/zad-ui'

const [following, setFollowing] = useState(false)

<FollowButton following={following} onClick={() => setFollowing(!following)} />`,
      Demo: () => (
        <>
          <Specimen name="follow" caption="Follow">
            <FollowButton following={false} />
          </Specimen>
          <Specimen name="following" caption="Following">
            <FollowButton following />
          </Specimen>
          <Specimen name="follow-toggle" caption="눌러서 바꾸기">
            <FollowToggle />
          </Specimen>
        </>
      ),
    },
    {
      component: 'Input',
      note: '메일 받기와 검색. 안내 문구와 입력값을 따로 둡니다. 오류도 분홍 한 색으로 냅니다. 예시 문구.',
      code: `import { Input } from '@coldsurfers/zad-ui'

<Input label="EMAIL" type="email" placeholder="메일 주소" />
<Input label="EMAIL" defaultValue="name@example.com" error="메일 주소를 다시 확인해 주세요." />
<Input label="SEARCH" type="search" placeholder="공연장 · 공연 · 팀 이름" />`,
      Demo: () => (
        <>
          <Specimen name="input-default" caption="Default · 눌러서 Focus" width={342}>
            <Input label="EMAIL" placeholder="메일 주소" />
          </Specimen>
          <Specimen name="input-filled" caption="Filled" width={342}>
            <Input label="EMAIL" placeholder="메일 주소" defaultValue="name@example.com" />
          </Specimen>
          <Specimen name="input-error" caption="Error" width={342}>
            <Input
              label="EMAIL"
              placeholder="메일 주소"
              defaultValue="name@example.com"
              error="메일 주소를 다시 확인해 주세요."
            />
          </Specimen>
          <Specimen name="input-search" caption="Search" width={342}>
            <Input label="SEARCH" type="search" placeholder="공연장 · 공연 · 팀 이름" />
          </Specimen>
        </>
      ),
    },
    {
      component: 'Skeleton',
      note: '불러오는 동안 글자 한 줄 자리. 막대는 대문자 높이, 폭은 부르는 쪽이 정합니다. 천천히 숨 쉬고, 움직임 줄이기면 멈춥니다.',
      code: `import { Skeleton } from '@coldsurfers/zad-ui'

// variant 는 대신하는 글자 스타일 이름
<Skeleton variant="body-ko" width={160} />
<Skeleton variant="label" width={80} />`,
      Demo: () => (
        <>
          {skeletons.map((variant) => (
            <Specimen key={variant} name={`skeleton-${variant}`} caption={variant}>
              <Skeleton variant={variant} width={160} />
            </Specimen>
          ))}
        </>
      ),
    },
    {
      component: 'Checkbox',
      note: '약관 동의 한 줄. 필수 · 선택 꼬리표는 끌 수 있습니다. 문서로 가는 글은 인스턴스에서 밑줄을 긋습니다.',
      code: `import { Checkbox } from '@coldsurfers/zad-ui'

<Checkbox label="이용약관" tag="필수" defaultChecked />
<Checkbox label="공연 소식 메일 받기" />`,
      Demo: () => (
        <>
          <Specimen name="checkbox-on" caption="On · Tab 으로 Focus">
            <Checkbox label="이용약관" tag="필수" defaultChecked />
          </Specimen>
          <Specimen name="checkbox-off" caption="Off · 눌러서 바꾸기">
            <Checkbox label="이용약관" tag="필수" />
          </Specimen>
          <Specimen name="checkbox-no-tag" caption="꼬리표 없이">
            <Checkbox label="공연 소식 메일 받기" />
          </Specimen>
        </>
      ),
    },
    {
      component: 'ThemeToggle',
      note: 'night · bone 고르기. 고른 쪽은 분홍 네모와 fg, 안 고른 쪽은 빈 네모와 fg-3. 데스크톱은 Site nav, 모바일은 Menu sheet 의 Has theme 로 켭니다.',
      code: `import { ThemeToggle, useThemeMode } from '@coldsurfers/zad-ui'

// 처음엔 기기 설정을 따르고, 고르면 기억합니다
const [mode, setMode] = useThemeMode()

<ThemeToggle value={mode} onChange={setMode} />`,
      Demo: () => (
        <>
          <Specimen name="theme-toggle-night" caption="Theme=Night">
            <ThemeToggle value="night" onChange={() => undefined} />
          </Specimen>
          <Specimen name="theme-toggle-bone" caption="Theme=Bone">
            <ThemeToggle value="bone" onChange={() => undefined} />
          </Specimen>
          <Specimen name="theme-toggle-pick" caption="눌러서 바꾸기">
            <ThemePick />
          </Specimen>
        </>
      ),
    },
  ],
}
