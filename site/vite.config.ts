import { fileURLToPath } from 'node:url'
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { buildTokensCss } from '../packages/zad-ui/scripts/tokens-css'
import { zadProps } from './props-plugin'

const source = (path: string) =>
  fileURLToPath(new URL(`../packages/zad-ui/src/${path}`, import.meta.url))

/** 첫 그림이 JS 번들을 기다리지 않게 변수 한 장을 `<head>` 에 박는다. 테마는 index.html 의 스크립트가 고른다. */
const inlineTokens = (): Plugin => ({
  name: 'inline-tokens-css',
  transformIndexHtml: () => [{ tag: 'style', children: buildTokensCss(), injectTo: 'head' }],
})

/** 부품은 dist 가 아니라 소스를 문다. 고치면 빌드 없이 바로 보이고, VE 는 이 앱의 플러그인이 컴파일한다. */
export default defineConfig({
  plugins: [
    react(),
    vanillaExtractPlugin(),
    inlineTokens(),
    zadProps(source('index.ts'), fileURLToPath(new URL('..', import.meta.url))),
  ],
  resolve: {
    alias: [
      { find: /^@coldsurfers\/zad-ui$/, replacement: source('index.ts') },
      { find: /^@coldsurfers\/zad-ui\/fonts$/, replacement: source('fonts.ts') },
      { find: /^@coldsurfers\/zad-ui\/tokens$/, replacement: source('tokens/index.ts') },
    ],
  },
})
