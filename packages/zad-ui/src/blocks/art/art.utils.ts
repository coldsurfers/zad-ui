import type { ArtImage, ArtSources, ArtType } from './art.types'

/**
 * 그림 후보를 고르는 순서대로 돌려준다.
 * 사진 > 다음 공연 포스터 > 최근 공연 포스터 > 글자만. 끝은 항상 글자만(type)이다.
 */
export function artCandidates({
  photo,
  nextPoster,
  recentPoster,
}: ArtSources): [...ArtImage[], ArtType] {
  const ordered: [ArtImage['kind'], string | undefined][] = [
    ['photo', photo],
    ['poster', nextPoster],
    ['poster', recentPoster],
  ]
  const images = ordered.flatMap(([kind, src]) => (src ? [{ kind, src }] : []))
  return [...images, { kind: 'type' }]
}
