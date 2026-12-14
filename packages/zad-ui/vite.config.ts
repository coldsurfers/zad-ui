import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'
import { defineConfig, type Plugin } from 'vite'
import dts from 'vite-plugin-dts'
import { buildTokensCss } from './scripts/tokens-css'

/**
 * `.css.ts` 를 컴파일해 진입점에 `import './styles.css'` 를 박는다. 소비자는 VE 플러그인 없이 쓴다.
 * VE 플러그인이 build 에서 CSS import 를 떼어 내므로 그 뒤인 `renderChunk` 에서 붙인다(surf-ui 와 같은 처리).
 */
const injectStylesImport: Plugin = {
  name: 'inject-styles-import',
  renderChunk(code, chunk) {
    if (!chunk.isEntry) return null
    if (!chunk.moduleIds.some((id) => id.includes('.css.ts'))) return null
    return { code: `import './styles.css';\n${code}`, map: null }
  },
}

/** React 를 쓰지 않는 소비처(정적 HTML · PDF)가 읽는 변수 한 장. 값은 `src/tokens` 에서 굽는다. */
const emitTokensCss: Plugin = {
  name: 'emit-tokens-css',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'tokens.css', source: buildTokensCss() })
  },
}

export default defineConfig({
  plugins: [
    vanillaExtractPlugin(),
    dts({ include: ['src'], exclude: ['src/**/*.test.ts'], bundleTypes: true }),
    emitTokensCss,
  ],
  build: {
    cssCodeSplit: false,
    lib: {
      entry: {
        index: 'src/index.ts',
        tokens: 'src/tokens/index.ts',
        fonts: 'src/fonts.ts',
      },
      formats: ['es'],
    },
    rollupOptions: {
      external: [/^react(\/.*)?$/, /^react-dom(\/.*)?$/, /^@fontsource-variable\//],
      plugins: [injectStylesImport],
      output: {
        assetFileNames: (asset) =>
          asset.names?.[0]?.endsWith('.css') ? 'styles.css' : '[name][extname]',
      },
    },
  },
})
