# @coldsurfers/zad-ui

yung zad 디자인 시스템. night · bone 두 테마, 글자 10종, 부품 24종. 문서는 https://ui.coldsurf.io

## 설치

GitHub Packages 에 있다. `read:packages` 토큰을 환경 변수로 두고 `.npmrc` 에 적는다.

```ini
@coldsurfers:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

```sh
pnpm add @coldsurfers/zad-ui
```

## React

```tsx
import '@coldsurfers/zad-ui/fonts'
import { Button, Theme } from '@coldsurfers/zad-ui'

<Theme mode="bone">
  <Button variant="primary">LISTEN</Button>
</Theme>
```

부품은 컴파일돼 있어 vanilla-extract 플러그인이 필요 없다. 앱의 `.css.ts` 에서는 `vars` · `textStyle` 을 그대로 쓴다.

## CSS 만

```html
<link rel="stylesheet" href="node_modules/@coldsurfers/zad-ui/dist/tokens.css">
<html data-zad-theme="bone"> <!-- 없으면 night -->
```

```css
body {
  background: var(--yz-color-bg);
  color: var(--yz-color-fg);
  font: var(--yz-text-body-ko);
  letter-spacing: var(--yz-text-body-ko-tracking);
}
```

글꼴은 Google Fonts 의 Montserrat · Noto Sans KR 로 받는다.
