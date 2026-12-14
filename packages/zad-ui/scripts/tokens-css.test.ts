import assert from 'node:assert/strict'
import { test } from 'node:test'
import { colorModes, textValues } from '../src/tokens'
import { buildTokensCss } from './tokens-css'

const css = buildTokensCss()
const blockOf = (selector: string) =>
  css.slice(css.indexOf(selector), css.indexOf('}', css.indexOf(selector)))

test('night 은 속성 없이도 먹고 bone 은 그 뒤에서 덮는다', () => {
  assert.ok(
    css.indexOf(':root,\n[data-zad-theme="night"]') < css.indexOf('[data-zad-theme="bone"]'),
  )
})

test('두 테마 블록에 역할 색이 모두 제 값으로 있다', () => {
  for (const mode of ['night', 'bone'] as const) {
    const block = blockOf(`[data-zad-theme="${mode}"]`)
    for (const [role, value] of Object.entries(colorModes[mode])) {
      assert.ok(block.includes(`--yz-color-${role}: ${value};`), `${mode} ${role}`)
    }
  }
})

test('글자 스타일마다 font 묶음 · 자간 · 대소문자가 있다', () => {
  assert.ok(css.includes('--yz-text-label-tracking: 0.42em;'))
  for (const variant of Object.keys(textValues)) {
    for (const suffix of ['', '-tracking', '-case']) {
      assert.ok(css.includes(`--yz-text-${variant}${suffix}: `), `${variant}${suffix}`)
    }
  }
})
