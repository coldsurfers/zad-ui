import assert from 'node:assert/strict'
import { test } from 'node:test'
import { artCandidates } from './art.utils'

test('사진 > 다음 공연 포스터 > 최근 포스터 > 글자 순서', () => {
  assert.deepEqual(
    artCandidates({ photo: 'p.jpg', nextPoster: 'next.jpg', recentPoster: 'recent.jpg' }),
    [
      { kind: 'photo', src: 'p.jpg' },
      { kind: 'poster', src: 'next.jpg' },
      { kind: 'poster', src: 'recent.jpg' },
      { kind: 'type' },
    ],
  )
})

test('없는 그림은 건너뛴다', () => {
  assert.deepEqual(artCandidates({ recentPoster: 'recent.jpg' }), [
    { kind: 'poster', src: 'recent.jpg' },
    { kind: 'type' },
  ])
  assert.deepEqual(artCandidates({ photo: '', nextPoster: 'next.jpg' }), [
    { kind: 'poster', src: 'next.jpg' },
    { kind: 'type' },
  ])
})

test('그림이 하나도 없으면 글자만 남는다', () => {
  assert.deepEqual(artCandidates({}), [{ kind: 'type' }])
})
