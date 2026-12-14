import type { ComponentProps } from 'react'

export type ArtSize = 'hero' | 'thumb'

export type ArtSources = {
  /** 직접 넣은 사진. */
  photo?: string
  /** 다음 공연 포스터. */
  nextPoster?: string
  /** 혼자 나온 최근 공연 포스터. */
  recentPoster?: string
}

export type ArtImage = { kind: 'photo' | 'poster'; src: string }

export type ArtType = { kind: 'type' }

export type ArtCandidate = ArtImage | ArtType

export type ArtProps = ComponentProps<'div'> &
  ArtSources & {
    size: ArtSize
    /** 팀 이름. 그림이 없으면 이 글자로 칸을 채웁니다. */
    name: string
  }
