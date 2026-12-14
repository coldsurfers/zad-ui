import { Art, Button, NextShow, PickNote, SectionHead, Toast } from '@coldsurfers/zad-ui'
import { useState } from 'react'
import photo from './assets/example-photo.png'
import poster from './assets/example-poster.png'
import { type ComponentGroup, Specimen } from './sheet'

const show = {
  month: 'JAN',
  day: '17',
  headline: 'Seoul',
  detail: 'Venue TBA',
  ticketsHref: 'https://example.com',
}

const note = '다음 공연이 잡히면 메일로 알려 드려요.'

function NextShowSpecimen({ withShow }: { withShow: boolean }) {
  const [following, setFollowing] = useState(false)
  return (
    <NextShow
      show={withShow ? show : undefined}
      following={following}
      onFollowChange={setFollowing}
      note={note}
    />
  )
}

function ToastSpecimen({ duration }: { duration?: number }) {
  const [open, setOpen] = useState(true)
  if (!open) {
    return (
      <Button variant="outline" onClick={() => setOpen(true)}>
        SHOW TOAST
      </Button>
    )
  }
  return (
    <Toast
      message={'팀을 따라가요.\n다음 공연이 잡히면 메일로 알려 드려요.'}
      action={{ label: 'UNDO', onClick: () => setOpen(false) }}
      onClose={() => setOpen(false)}
      duration={duration}
    />
  )
}

/** 03 BLOCKS. */
export const blocks: ComponentGroup = {
  title: '03 BLOCKS',
  note: '줄과 부품을 묶은 덩어리입니다. 여러 화면에 되풀이되는 것만 올렸습니다.',
  docs: [
    {
      component: 'Art',
      note: '그림 칸. 사진 > 다음 공연 포스터 > 최근 포스터 > 글자 순으로 고릅니다. 포스터는 원본 그대로(FIT). 예시 포스터 KOPIS · 사진은 생성 이미지.',
      code: `import { Art } from '@coldsurfers/zad-ui'

// 있는 것 중 앞에 오는 하나를 그립니다. 사진이 안 열리면 다음 것으로 넘어갑니다
<Art size="hero" name="MUD CATHEDRAL" photo={photo} nextPoster={poster} />
<Art size="thumb" name="MUD CATHEDRAL" recentPoster={poster} />

// 그림이 없으면 이름을 글자로 그립니다
<Art size="thumb" name="MUD CATHEDRAL" />`,
      Demo: () => (
        <>
          <Specimen name="art-poster-hero" caption="Poster · Hero" width={296}>
            <Art size="hero" name="MUD CATHEDRAL" nextPoster={poster} />
          </Specimen>
          <Specimen name="art-photo-hero" caption="Photo · Hero" width={296}>
            <Art size="hero" name="MUD CATHEDRAL" photo={photo} nextPoster={poster} />
          </Specimen>
          <Specimen name="art-type-hero" caption="Type · Hero" width={296}>
            <Art size="hero" name="MUD CATHEDRAL" />
          </Specimen>
          <Specimen name="art-poster-thumb" caption="Poster · Thumb">
            <Art size="thumb" name="MUD CATHEDRAL" recentPoster={poster} />
          </Specimen>
          <Specimen name="art-photo-thumb" caption="Photo · Thumb">
            <Art size="thumb" name="MUD CATHEDRAL" photo={photo} />
          </Specimen>
          <Specimen name="art-type-thumb" caption="Type · Thumb">
            <Art size="thumb" name="MUD CATHEDRAL" />
          </Specimen>
          <Specimen name="art-fallback" caption="사진이 안 열림 → 포스터">
            <Art size="thumb" name="MUD CATHEDRAL" photo="/missing-photo.png" nextPoster={poster} />
          </Specimen>
        </>
      ),
    },
    {
      component: 'PickNote',
      note: '고른 사람의 한마디와 서명. 예시 문구.',
      code: `import { PickNote } from '@coldsurfers/zad-ui'

<PickNote quote="두 번째 곡 끝에서 손을 멈췄어요." picker="@zad" date="12.08" />

// 서명 라벨은 바꿀 수 있습니다(기본 PICKED BY)
<PickNote quote="…" picker="Paul" date="09.26" byLabel="FROM" />`,
      Demo: () => (
        <Specimen name="pick-note" caption="Pick note" width={360}>
          <PickNote
            quote="처음엔 느려서 넘기려 했는데, 두 번째 곡 끝에서 손을 멈췄어요. 무거운 소리 밑에 단 멜로디가 있어요."
            picker="@zad"
            date="12.08"
          />
        </Specimen>
      ),
    },
    {
      component: 'NextShow',
      note: '팀의 다음 공연과 따라가기. 자기 폭 480px 을 넘으면 Wide, 아래면 Narrow. 예시 문구.',
      code: `import { NextShow } from '@coldsurfers/zad-ui'

const [following, setFollowing] = useState(false)

// show 를 비우면 「다음 공연 없음」으로 그립니다
<NextShow
  show={{ month: 'JAN', day: '17', headline: 'Seoul', detail: 'Venue TBA', ticketsHref: 'https://example.com' }}
  following={following}
  onFollowChange={setFollowing}
  note="다음 공연이 잡히면 메일로 알려 드려요."
/>`,
      Demo: () => (
        <>
          <Specimen name="next-show-wide" caption="Wide · 640" width={640}>
            <NextShowSpecimen withShow />
          </Specimen>
          <Specimen name="next-show-narrow" caption="Narrow · 342" width={342}>
            <NextShowSpecimen withShow />
          </Specimen>
          <Specimen name="next-show-empty-wide" caption="다음 공연 없음 · Wide" width={640}>
            <NextShowSpecimen withShow={false} />
          </Specimen>
          <Specimen name="next-show-empty-narrow" caption="다음 공연 없음 · Narrow" width={342}>
            <NextShowSpecimen withShow={false} />
          </Specimen>
        </>
      ),
    },
    {
      component: 'Toast',
      note: '한 일에 대한 짧은 대답. 4초 뒤 사라집니다. 예시 문구.',
      code: `import { Toast } from '@coldsurfers/zad-ui'

{open && (
  <Toast
    message={'팀을 따라가요.\\n다음 공연이 잡히면 메일로 알려 드려요.'}
    action={{ label: 'UNDO', onClick: undo }}
    onClose={() => setOpen(false)}
  />
)}`,
      Demo: () => (
        <>
          <Specimen name="toast" caption="놀이터에선 10분 동안 둡니다" width={400}>
            <ToastSpecimen duration={600_000} />
          </Specimen>
          <Specimen name="toast-auto" caption="기본 4초 뒤 닫힘" width={400}>
            <ToastSpecimen />
          </Specimen>
        </>
      ),
    },
    {
      component: 'SectionHead',
      note: '섹션 머리. 영문 제목 옆에 한글 설명, 오른쪽에 ALL 링크(끌 수 있음). 예시 문구.',
      code: `import { SectionHead } from '@coldsurfers/zad-ui'

<SectionHead title="SHOWS" note="이번 주 공연" link={{ href: '/shows' }} />
<SectionHead title="SHOWS" note="이번 주 공연" />`,
      Demo: () => (
        <>
          <Specimen name="section-head" caption="Link 있음" width={1000}>
            <SectionHead title="SHOWS" note="이번 주 공연" link={{ href: '#shows' }} />
          </Specimen>
          <Specimen name="section-head-no-link" caption="Link 없음" width={1000}>
            <SectionHead title="SHOWS" note="이번 주 공연" />
          </Specimen>
        </>
      ),
    },
  ],
}
