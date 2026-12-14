import assert from 'node:assert/strict'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'
import { themeBootScript } from './theme.boot'

const classes = { night: 'theme-night', bone: 'theme-bone' }

/** 가짜 브라우저에서 스크립트를 돌리고 `<html>` 에 붙은 class 를 돌려준다. */
function boot(device: { stored?: string; light?: boolean; storageThrows?: boolean }) {
  const added: string[] = []
  runInNewContext(themeBootScript(classes), {
    document: { documentElement: { classList: { add: (name: string) => added.push(name) } } },
    localStorage: {
      getItem: (key: string) => {
        if (device.storageThrows) throw new Error('SecurityError')
        return key === 'yz-theme' ? (device.stored ?? null) : null
      },
    },
    matchMedia: (query: string) => ({
      matches: device.light === true && query === '(prefers-color-scheme: light)',
    }),
  })
  return added
}

test('고른 값 bone 이 기기 설정보다 먼저다', () => {
  assert.deepEqual(boot({ stored: 'bone', light: false }), ['theme-bone'])
})

test('고른 값 night 은 밝은 기기에서도 night', () => {
  assert.deepEqual(boot({ stored: 'night', light: true }), ['theme-night'])
})

test('고른 값이 없으면 밝은 기기는 bone', () => {
  assert.deepEqual(boot({ light: true }), ['theme-bone'])
})

test('저장소가 막히면 night', () => {
  assert.deepEqual(boot({ storageThrows: true }), ['theme-night'])
})
