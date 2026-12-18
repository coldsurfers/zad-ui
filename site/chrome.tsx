import {
  Button,
  ButtonLink,
  button,
  Dialog,
  Footer,
  Input,
  Mark,
  MenuSheet,
  Popover,
  SiteNav,
  Text,
  Theme,
  useThemeMode,
} from '@coldsurfers/zad-ui'
import { useContext, useRef, useState } from 'react'
import { type ComponentGroup, Specimen, SpecimenScope } from './sheet'
import * as styles from './site.css'

const navLinks = [
  { href: '#teams', label: 'TEAMS' },
  { href: '#shows', label: 'SHOWS' },
  { href: '#pickers', label: 'PICKERS' },
]

const sheetLinks = [
  { href: '#teams', label: 'TEAMS' },
  { href: '#shows', label: 'SHOWS' },
  { href: '#about', label: 'ABOUT' },
]

/** 계정 자리 두 상태 — 로그인 전 LOG IN(버튼), 뒤 ME(링크). */
const logIn = { label: 'LOG IN', onClick: () => undefined }
const me = { href: '#me', label: 'ME' }

const credit = '공연 정보 KOPIS · 소개 글 @imcoldsurf'

const footerColumns = [
  {
    title: 'BROWSE',
    links: [
      { href: '#teams', label: '팀' },
      { href: '#shows', label: '공연' },
      { href: '#pickers', label: '고른 사람' },
    ],
  },
]

const footerLegal = {
  terms: { href: '#terms', label: '이용약관' },
  privacy: { href: '#privacy', label: '개인정보 처리방침' },
}

function SiteNavThemeSpecimen() {
  const [mode, setMode] = useThemeMode()
  return (
    <Theme mode={mode}>
      <SiteNav
        brand="DEEP CUT"
        brandHref="#"
        links={navLinks}
        sheetLinks={sheetLinks}
        account={logIn}
        onSearch={() => undefined}
        note={credit}
        theme={{ value: mode, onChange: setMode }}
      />
    </Theme>
  )
}

function MenuSheetSpecimen() {
  const scope = useContext(SpecimenScope)
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useThemeMode()
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        OPEN MENU SHEET
      </Button>
      <Theme mode={mode}>
        <MenuSheet
          data-specimen={`${scope}menu-sheet`}
          open={open}
          onClose={() => setOpen(false)}
          brand="DEEP CUT"
          links={sheetLinks}
          account={logIn}
          note={credit}
          theme={{ value: mode, onChange: setMode }}
        />
      </Theme>
    </>
  )
}

function DialogSpecimen() {
  const scope = useContext(SpecimenScope)
  const ref = useRef<HTMLDialogElement>(null)
  return (
    <>
      <Button variant="outline" onClick={() => ref.current?.showModal()}>
        OPEN DIALOG
      </Button>
      <Dialog
        ref={ref}
        data-specimen={`${scope}dialog`}
        brand="COLDSURF"
        kicker="FOLLOW"
        title="김뜻돌 다음 공연 알림"
        lead={
          <>
            새 공연이 잡히면 그날 저녁
            <br />
            메일 한 통으로 알려 드려요.
          </>
        }
        footnote={
          <>
            처음이면 이대로 가입돼요.
            <br />
            알림은 언제든 끌 수 있어요.
          </>
        }
      >
        <div className={styles.stack}>
          <Button variant="outline" icon={<Mark name="google" />}>
            GOOGLE
          </Button>
          <Button variant="outline" icon={<Mark name="apple" />}>
            APPLE
          </Button>
        </div>
        <div className={styles.or}>
          <span className={styles.rule} />
          <Text as="span" variant="body-ko" tone="fg-3">
            또는 메일로
          </Text>
          <span className={styles.rule} />
        </div>
        <div className={styles.stack}>
          <Input label="EMAIL" type="email" placeholder="메일 주소" />
          <Button variant="primary">SEND CODE</Button>
        </div>
      </Dialog>
    </>
  )
}

/** 04 CHROME. Site nav · Footer 는 화면 폭 768px 에서 갈린다. */
export const chrome: ComponentGroup = {
  title: '04 CHROME',
  note: '모든 화면의 위와 아래입니다. 데스크톱과 모바일을 한 세트의 변형으로 둡니다. 화면 폭 768px 에서 갈리니 창 폭을 바꿔 보세요.',
  docs: [
    {
      component: 'SiteNav',
      note: '맨 위. 모바일 글자 버튼도 높이 48 입니다. MENU 는 Menu sheet 를 엽니다. 예시 문구.',
      code: `import { SiteNav, useThemeMode } from '@coldsurfers/zad-ui'

const [mode, setMode] = useThemeMode()

<SiteNav
  brand="DEEP CUT"
  brandHref="/"
  links={[
    { href: '/teams', label: 'TEAMS' },
    { href: '/shows', label: 'SHOWS' },
  ]}
  // 로그인 전은 창을 여는 버튼, 뒤는 링크 { href: '/me', label: 'ME' }
  account={{ label: 'LOG IN', onClick: openLogin }}
  // 없으면 SEARCH 를 그리지 않습니다
  onSearch={openSearch}
  note="공연 정보 KOPIS"
  theme={{ value: mode, onChange: setMode }}
/>`,
      Demo: () => (
        <>
          <Specimen name="site-nav" caption="창 폭에 따라 Desktop · Mobile" width={1000}>
            <SiteNav
              brand="DEEP CUT"
              brandHref="#"
              links={navLinks}
              sheetLinks={sheetLinks}
              account={logIn}
              onSearch={() => undefined}
              note={credit}
            />
          </Specimen>
          <Specimen name="site-nav-me" caption="로그인 뒤 — 계정 자리가 ME 링크" width={1000}>
            <SiteNav
              brand="DEEP CUT"
              brandHref="#"
              links={navLinks}
              sheetLinks={sheetLinks}
              account={me}
              onSearch={() => undefined}
              note={credit}
            />
          </Specimen>
          <Specimen
            name="site-nav-theme"
            caption="Has theme — 고르면 이 칸이 그 테마로 바뀝니다. 처음엔 기기 설정, 고르면 기억"
            width={1000}
          >
            <SiteNavThemeSpecimen />
          </Specimen>
        </>
      ),
    },
    {
      component: 'Footer',
      note: '맨 아래. 위는 브랜드 · 한 줄 · 문의와 링크 열, 아래 줄은 법무 둘과 출처 · 저작권. 개인정보 처리방침은 약관보다 밝습니다. 예시 문구.',
      code: `import { Footer } from '@coldsurfers/zad-ui'

<Footer
  brand="DEEP CUT"
  tagline="들을 팀과 갈 공연"
  contact={{ href: 'mailto:hello@example.com', label: '문의 hello@example.com' }}
  columns={[{ title: 'BROWSE', links: [{ href: '/teams', label: '팀' }] }]}
  // 법무 둘 대신 links={[{ href, label }]} 를 둘 수도 있습니다
  legal={{
    terms: { href: '/terms', label: '이용약관' },
    privacy: { href: '/privacy', label: '개인정보 처리방침' },
  }}
  note="공연 정보 KOPIS"
  copyright="© 2026 DEEP CUT"
/>`,
      Demo: () => (
        <Specimen name="footer" caption="창 폭에 따라 Desktop · Mobile" width={1000}>
          <Footer
            brand="DEEP CUT"
            tagline="들을 팀과 갈 공연"
            contact={{ href: 'mailto:hello@example.com', label: '문의 hello@example.com' }}
            columns={footerColumns}
            legal={footerLegal}
            note={credit}
            copyright="© 2026 DEEP CUT"
          />
        </Specimen>
      ),
    },
    {
      component: 'MenuSheet',
      note: '모바일 MENU 가 여는 전체 화면 메뉴. Esc · CLOSE 로 닫힙니다. 예시 문구.',
      code: `import { MenuSheet } from '@coldsurfers/zad-ui'

// Site nav 가 MENU 로 직접 엽니다. 따로 쓸 때만 부릅니다
<MenuSheet
  open={open}
  onClose={() => setOpen(false)}
  brand="DEEP CUT"
  links={[{ href: '/teams', label: 'TEAMS' }]}
  account={{ label: 'LOG IN', onClick: openLogin }}
  note="공연 정보 KOPIS"
/>`,
      Demo: () => (
        <Specimen name="menu-sheet-open" caption="dialog 상자는 열린 뒤 menu-sheet 로 잽니다">
          <MenuSheetSpecimen />
        </Specimen>
      ),
    },
    {
      component: 'Popover',
      note: '누르면 아래로 뜨는 작은 상자(글 머리 ⋯ 메뉴). 바깥을 누르거나 Esc 로 닫힙니다. 열린 다른 상자도 같이 닫혀 하나만 남습니다. 예시 문구.',
      code: `import { ButtonLink, Popover } from '@coldsurfers/zad-ui'

// 바깥 닫기는 스크립트라 부르는 쪽이 클라이언트 부품입니다('use client')
<Popover trigger={<MoreIcon />} triggerLabel="더 보기" triggerClassName={iconButton}>
  <ButtonLink variant="text" href="?panel=report">REPORT</ButtonLink>
</Popover>`,
      Demo: () => (
        <Specimen name="popover" caption="누르면 열립니다. 바깥이나 Esc 로 닫힙니다" width={320}>
          <div className={styles.popoverStage}>
            <Popover trigger="MORE" triggerClassName={button.text}>
              <ButtonLink variant="text" href="#report">
                REPORT
              </ButtonLink>
            </Popover>
          </div>
        </Specimen>
      ),
    },
    {
      component: 'Dialog',
      note: '화면 위에 뜨는 창(로그인). 데스크톱은 가운데 440 창, 뒤는 bg 88% 막. 모바일은 화면 전체 시트. 내용은 Content 칸에 넣습니다.',
      code: `import { Button, Dialog, Input } from '@coldsurfers/zad-ui'

const ref = useRef<HTMLDialogElement>(null)

<Button variant="outline" onClick={() => ref.current?.showModal()}>LOG IN</Button>
<Dialog
  ref={ref}
  brand="COLDSURF"
  kicker="FOLLOW"
  title="김뜻돌 다음 공연 알림"
  lead="새 공연이 잡히면 그날 저녁 메일 한 통으로 알려 드려요."
  footnote="알림은 언제든 끌 수 있어요."
>
  <Input label="EMAIL" type="email" placeholder="메일 주소" />
  <Button variant="primary">SEND CODE</Button>
</Dialog>`,
      Demo: () => (
        <Specimen name="dialog-open" caption="dialog 상자는 열린 뒤 dialog 로 잽니다">
          <DialogSpecimen />
        </Specimen>
      ),
    },
  ],
}
