import { Art, Button, PostRow, ShowRow, TeamRow, TicketLink, TrackRow } from '@coldsurfers/zad-ui'
import poster from './assets/example-poster.png'
import { type ComponentGroup, Specimen } from './sheet'

const show = { month: 'JAN', day: '17', headline: 'Seoul', detail: 'Venue TBA' }

const post = {
  month: 'SEP',
  day: '26',
  title: '취향은 가중치에 없습니다',
  href: '#post-row',
}

/** 02 ROWS. */
export const rows: ComponentGroup = {
  title: '02 ROWS',
  note: '목록 한 줄입니다. 좌우 여백 없이 그려 두고, 감싸는 틀이 여백을 줍니다.',
  docs: [
    {
      component: 'TrackRow',
      note: '앨범 수록곡 한 줄. 듣는 중이면 Playing. 예시 문구.',
      code: `import { TrackRow } from '@coldsurfers/zad-ui'

<TrackRow no="01" title="Still Dangerous" duration="3:12" />
<TrackRow no="01" title="Still Dangerous" duration="3:12" playing />`,
      Demo: () => (
        <>
          <Specimen name="track-row" caption="Default" width={390}>
            <TrackRow no="01" title="Still Dangerous" duration="3:12" />
          </Specimen>
          <Specimen name="track-row-playing" caption="Playing" width={390}>
            <TrackRow no="01" title="Still Dangerous" duration="3:12" playing />
          </Specimen>
          <Specimen name="track-row-no-duration" caption="길이 없음" width={390}>
            <TrackRow no="01" title="Still Dangerous" />
          </Specimen>
        </>
      ),
    },
    {
      component: 'ShowRow',
      note: '공연 한 건. 지난 공연은 Past. RECAP 은 지금 숨김. 예시 문구.',
      code: `import { Button, ShowRow } from '@coldsurfers/zad-ui'

// status: on-sale · sold-out · past. 버튼은 줄이 아니라 부르는 쪽이 넣습니다
<ShowRow
  month="JAN"
  day="17"
  headline="Seoul"
  detail="Venue TBA"
  status="on-sale"
  action={<Button variant="outline">TICKETS</Button>}
/>

// 같은 날 목록은 날짜 대신 시각
<ShowRow time="20:00" headline="Mud Cathedral" detail="Venue TBA" status="on-sale" />`,
      Demo: () => (
        <>
          <Specimen name="show-row-on-sale" caption="On sale" width={390}>
            <ShowRow
              {...show}
              status="on-sale"
              action={<Button variant="outline">TICKETS</Button>}
            />
          </Specimen>
          <Specimen name="show-row-sold-out" caption="Sold out" width={390}>
            <ShowRow
              {...show}
              status="sold-out"
              action={
                <Button variant="outline" disabled>
                  SOLD OUT
                </Button>
              }
            />
          </Specimen>
          <Specimen name="show-row-past" caption="Past" width={390}>
            <ShowRow {...show} status="past" />
          </Specimen>
          <Specimen name="show-row-time" caption="Time · 같은 날 목록" width={390}>
            <ShowRow
              time="20:00"
              headline="Mud Cathedral"
              detail="Venue TBA"
              status="on-sale"
              action={<Button variant="outline">TICKETS</Button>}
            />
          </Specimen>
          <Specimen name="show-row-time-tba" caption="Time 미상" width={390}>
            <ShowRow time="TBA" headline="Mud Cathedral" detail="Venue TBA" status="on-sale" />
          </Specimen>
        </>
      ),
    },
    {
      component: 'TeamRow',
      note: '팀 한 줄. 그림 칸 56×80 에 포스터를 잘라내지 않고 맞춰 넣습니다. 예시 문구 · 예시 포스터 KOPIS.',
      code: `import { Art, TeamRow } from '@coldsurfers/zad-ui'

<TeamRow
  art={<Art size="thumb" name="MUD CATHEDRAL" nextPoster={poster} />}
  name="MUD CATHEDRAL"
  meta="SLUDGE · SEOUL"
  reason="느린데 무겁지 않아요. 두 번째 곡에서 멈췄어요."
  next="01.17 SAT"
/>`,
      Demo: () => (
        <>
          <Specimen name="team-row" caption="Next 있음" width={640}>
            <TeamRow
              art={<Art size="thumb" name="MUD CATHEDRAL" nextPoster={poster} />}
              name="MUD CATHEDRAL"
              meta="SLUDGE · SEOUL"
              reason="느린데 무겁지 않아요. 두 번째 곡에서 멈췄어요."
              next="01.17 SAT"
            />
          </Specimen>
          <Specimen name="team-row-no-next" caption="Next 없음 · 이유 두 줄 자름" width={640}>
            <TeamRow
              art={<Art size="thumb" name="MUD CATHEDRAL" />}
              name="MUD CATHEDRAL"
              meta="SLUDGE · SEOUL"
              reason="느린데 무겁지 않아요. 두 번째 곡에서 멈췄어요. 세 번째 곡은 처음부터 끝까지 같은 코드 하나로 버텨요. 그게 이상하게 지루하지 않아요. 네 번째 곡에서 다시 멈췄어요."
            />
          </Specimen>
          <Specimen name="team-row-name-only" caption="장르 · 이유 없음" width={640}>
            <TeamRow art={<Art size="thumb" name="MUD CATHEDRAL" />} name="MUD CATHEDRAL" />
          </Specimen>
        </>
      ),
    },
    {
      component: 'TicketLink',
      note: '예매처 한 곳이 한 줄입니다. 90일 안 공연 1,648건 중 24% 가 예매처 2곳 이상(실측). 예시 가격.',
      code: `import { TicketLink } from '@coldsurfers/zad-ui'

<TicketLink seller="놀유니버스" price="전석 44,000원" href="https://example.com" />`,
      Demo: () => (
        <Specimen name="ticket-link" caption="Default · 올려서 Hover" width={390}>
          <TicketLink seller="놀유니버스" price="전석 44,000원" href="https://example.com" />
        </Specimen>
      ),
    },
    {
      component: 'PostRow',
      note: '글 한 줄. 줄 전체가 링크입니다. 요약은 한 줄 말줄임이고 768px 아래에선 숨습니다. 예시 문구.',
      code: `import { PostRow } from '@coldsurfers/zad-ui'

<PostRow
  month="SEP"
  day="26"
  title="취향은 가중치에 없습니다"
  href="/archive/taste"
  excerpt="AI 가상 인물의 얼굴이 계속 흔들려서, 이미지 생성을 로컬로 내려 보기로 했습니다."
  tags="LORA · LOCAL MODEL"
/>`,
      Demo: () => (
        <>
          <Specimen name="post-row" caption="Default · 올려서 Hover" width={640}>
            <PostRow
              {...post}
              excerpt="AI 가상 인물의 얼굴이 계속 흔들려서, 이미지 생성을 로컬로 내려 LoRA 를 학습해 보기로 했습니다."
              tags="LORA · LOCAL MODEL"
            />
          </Specimen>
          <Specimen name="post-row-no-excerpt" caption="요약 없음" width={390}>
            <PostRow {...post} tags="LORA · LOCAL MODEL" />
          </Specimen>
          <Specimen name="post-row-title-only" caption="요약 · 태그 없음" width={390}>
            <PostRow {...post} />
          </Specimen>
        </>
      ),
    },
  ],
}
