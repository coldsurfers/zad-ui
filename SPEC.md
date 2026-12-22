# zad-ui — yung zad 디자인 시스템

## 목표

Figma `yungzad-ui`(파일 `3sIMxSgWyp7RYonfhAAZIc` · 페이지 `2713:2` · night 시트 `2746:584` · bone 시트 `3157:653`)의 변수 · 글자 스타일 · 컴포넌트를 `@coldsurfers/zad-ui` 하나로 낸다. 쓰는 곳은 버전만 올려 따라온다.

- 소비처: paul-rockstar 의 yungzad-coldsurf · yungzad-site · paul-coldsurf, 포트폴리오(`tokens.css` 만)
- 문서 사이트: ui.coldsurf.io (`site/`)

## 구조

```
packages/zad-ui/
  src/
    tokens/       tokens.ts(값 · cssVarName) · text.ts(글자 10종 값) · theme.css.ts(--yz-* 계약 · night/bone) · text.css.ts(textStyle) · media.ts
    primitives/   theme(+ useThemeMode · useRootTheme · themeBootScript) · text · gap
    atoms/ rows/ blocks/ chrome/   부품 24종 — Figma 시트 묶음과 같은 이름
    fonts.ts      Montserrat · Noto Sans KR 를 무는 선택 진입점
  scripts/tokens-css.ts   tokens.css 생성기(+ 테스트)
site/             ui.coldsurf.io — 문서 틀(사이드바 · 검색 · 목차)에 안내 넷(/ · /css · /tokens · /type)과 부품 24종(/components/:slug)
```

## 진입점

| 경로 | 무엇 | 언제 |
| --- | --- | --- |
| `@coldsurfers/zad-ui` | 부품 · 훅 · `vars` · `themeClass` · `textStyle`. 첫 import 가 `styles.css` 를 문다 | React 앱 |
| `@coldsurfers/zad-ui/tokens` | 값만(색 · 간격 · 글자 · media). CSS 를 안 물어 Node 에서 열린다 | 미디어 쿼리 · 스크립트 |
| `@coldsurfers/zad-ui/fonts` | 가변 글꼴 둘 | 앱 진입점에서 한 번 |
| `@coldsurfers/zad-ui/tokens.css` | 변수 한 장, `data-zad-theme` 로 테마 | React 없는 페이지 · PDF |

## 발행

changesets → GitHub Packages. changeset 이 쌓인 채 main 에 오르면 version PR 이 열리고, 그 PR 을 머지하면 발행된다. 설치는 `.npmrc` 에 `@coldsurfers:registry=https://npm.pkg.github.com` 과 `read:packages` 토큰(환경 변수).

## 결정 로그

| 날짜 | 결정 | 근거 |
| --- | --- | --- |
| 2026-12-08 | 소스 내보내기 · vanilla-extract | 레포 표준(surf-ui · im-coldsurf), 소비처 0이라 빌드 산출물을 지킬 이유가 없다 |
| 2026-12-08 | primitive 색(ink · vein · pink)은 CSS 변수로 안 낸다 | 부품은 역할 색만 쓴다. 값은 `tokens.ts` 의 `palette` 로 남긴다 |
| 2026-12-08 | Show row 의 버튼은 슬롯(`action`) | Next show 가 좁을 때 버튼을 줄 밖으로 옮긴다. 줄은 상태 색만 안다 |
| 2026-12-08 | Site nav 가 Menu sheet 를 직접 연다 | MENU 를 눌러 열리는 화면까지가 한 부품이다 |
| 2026-12-08 | react 피어를 `^19.2` 로 | Toast 가 `useEffectEvent` 로 닫기 타이머를 지킨다. 부모가 `onClose` 를 새로 만들어도 4초가 다시 시작되지 않는다 |
| 2026-12-08 | label 칸은 끝 여백에서 자간(0.42em)을 뺀다 | CSS 는 마지막 글자 뒤에도 자간을 붙인다. 바깥 폭이 Figma 와 0.2px 안으로 맞는다 |
| 2026-12-08 | 가는 선은 높이에 넣지 않는다(inset box-shadow) | Figma 다수 쪽을 따랐다. 소수 쪽 변형 7개(Follow · Ticket link · Site nav Mobile · Footer)도 Figma 에서 같은 방식으로 고쳤다 |
| 2026-12-08 | 한글은 keep-all 로 끊는다 | 플랫폼 규칙. Figma 는 낱자에서 끊어서, 줄이 넘어가는 글(Pick note 예시)은 코드가 한 줄 더 길다 |
| 2026-12-08 | 대문자 스타일의 위아래 트림은 `text-box` 로만 한다 | Chrome 133+ · Safari 18.2+ 만 지원한다. Firefox 는 줄 높이가 그대로 남는다(label 9 → 13). 깨지지 않고 조금 커질 뿐이라 대체 코드를 두지 않는다 |
| 2026-12-09 | Show row 날짜 칸은 `{ month, day } \| { time }` 유니온, 시각은 heading 18px · headline · detail 은 ReactNode | SHOWS v2(묶음 머리에 날이 있어 줄은 시각만). 24px `20:00` 은 72 라 56 칸을 넘는다. PICK 깃발 · 공연장 링크를 줄 안에 넣는다. Figma 컴포넌트엔 아직 없다 |
| 2026-12-09 | Button 겉모양 class(`button.primary · outline · text`)를 내보낸다 | `<summary>` 처럼 a · button 이 아닌 요소에 같은 모양을 입힌다(yungzad-coldsurf `+N SPOTS`) |
| 2026-12-09 | 글자 스타일 값(`textValues`)을 내보내고 `textStyle` 은 그 값으로 만든다 | 미디어 쿼리 안에서 한 칸만 다른 스타일로 바꿀 때 64 · 0.77 같은 숫자를 앱이 베끼지 않게(yungzad-coldsurf `/shows` 기간) |
| 2026-12-09 | Skeleton(글자 한 줄 자리)을 ATOMS 에 둔다. `variant` 는 글자 스타일 8종 전부, Figma 변형은 쓰는 넷(body-ko · body-strong · meta · label) | yungzad-coldsurf `/shows` 로딩에서 나왔고 홈 · 공연 상세 로딩도 같은 부품이다. 상자 = 그 스타일의 한 줄, 막대 = 대문자 높이(`1cap`, 못 읽으면 0.7em)라 다 읽은 뒤 줄이 안 밀린다 |
| 2026-12-09 | Figma `yungzad-ui` 페이지에는 UI 요소만 둔다. yungzad-coldsurf 화면은 페이지 `yungzad-coldsurf`(`2857:2135`)로 옮겼다 | 사용자 요청(12-09). 섹션 · 프레임 id 와 인스턴스 연결은 그대로다 |
| 2026-12-09 | TeamRow `name` 을 `string` 에서 `ReactNode` 로 넓혔다. 이름 옆 꼬리표(`<Tag>`)를 같이 넘긴다 | yungzad-coldsurf 공연장 줄의 PICK. 이름과 꼬리표를 한 줄에 흘려 이름 칸의 대문자 높이 자르기가 그대로 먹는다 — PICK 유무와 상관없이 줄 100.6(1440 · 390 실측, 시안 101). 꼬리표 앞 여백 · 기준선 올림은 앱에 있다. 두 번째 화면이 쓰면 TeamRow 칸으로 올린다 |
| 2026-12-10 | Figma 시트에 Dialog(Size=Desktop · Mobile, Content 칸 · Kicker · Title · Lead · Footnote · `Has lead` · `Has footnote`) · Checkbox(Checked × State, Label · Tag) · Mark(google · apple) · Button 앞 아이콘(`Has icon` · `Icon`, 16 · 글자 앞 8)을 넣었다. 21종 · 변형 62. 코드도 같은 날 넣었다(아래 줄) | yungzad-coldsurf FOLLOW 로그인(`specs/yungzad-coldsurf/follow.md`). 창은 CHROME, 나머지는 ATOMS. Google 표식 네 색은 브랜드 값이라 변수에 묶지 않는다(coldsurf-login `GoogleMark` 와 같은 처리). Figma 텍스트 속성은 변형끼리 값을 나눠 써서, 모바일 리드의 줄 바꿈은 인스턴스가 정한다 |
| 2026-12-10 | 코드: Dialog 는 늘 그려 두고 부르는 쪽이 `ref.showModal()` 을 부른다. CLOSE · Esc · 뒤 막 누름이 모두 네이티브 `close` 하나로 와서 `onClose` 만 듣는다. Checkbox 는 `<label>` 안 네이티브 상자를 숨기고 옆 칸이 상자를 그린다(`className` 만 줄에). Button `icon` 은 `aria-hidden` 칸에 넣는다. Dialog 리드 · 각주는 `text-wrap: balance` — 두 줄이 되면 끝 말 하나만 넘어가지 않고 시안의 줄 바꿈과 같은 자리에서 끊긴다(390 실측) | 뒤 막은 `pointerdown` 이 창 상자 밖일 때만 닫는다. 창 안에서 끌어 밖에서 놓거나 스크롤바를 눌러도 안 닫힌다. 실측(놀이터 1280 · 390): 상자 20 · 줄 25.6(Figma 표기 26) · 아이콘 버튼 +24 · 창 폭 440 · 머리 줄 48. 창 높이는 622, 시안은 Desktop 변형이 선을 레이아웃에 넣어 626 이었다. 12-08 결정대로 Figma 를 고쳐 624 다(남은 2 는 Figma 가 글 줄 25.6 을 26 으로 반올림한 것) |
| 2026-12-11 | SiteNav · MenuSheet 의 `login: NavLink` 를 `account: NavAccount`(링크 또는 `onClick` 버튼)로 바꿨다. Figma 는 두 컴포넌트의 LOG IN 인스턴스를 `Account` 로 노출해 인스턴스에서 글을 바꾼다 | yungzad-coldsurf 머리가 로그인 전엔 창을 여는 LOG IN, 뒤엔 ME 링크다(`specs/yungzad-coldsurf/follow.md` 결정 8 · 9). 시트에서 버튼을 누르면 시트를 닫고 부른다 — 두 dialog 가 겹쳐 뜨지 않게 |
| 2026-12-11 | Footer 를 Figma `2751:620`(Desktop `2751:614` · Mobile `2751:617`)대로 넓혔다 — `tagline` · `contact` · `columns: FooterColumn[]` · `legal: { terms, privacy }` · `copyright`. 위는 브랜드 · 한 줄 · 문의와 링크 열, 아래 줄은 법무 둘과 출처 · 저작권. 처리방침은 fg, 약관은 fg-2. 링크는 Site nav 링크 결(밑줄 없음 · hover brand · 포커스 테두리) | yungzad-coldsurf 가 coldsurf.io 앞문이 되어 법무 · 문의를 맨 아래에 둬야 한다. 처리방침을 다른 고지와 구분되게 두라는 개인정보 보호법 시행령 §31 을 props 모양이 박는다 |
| 2026-12-13 | bone 의 `pink/700` 을 `#9B5365` → `#8F4D5D` 로 내렸다(명도만 −0.035). Figma 에는 bone 부품 시트(`3157:653`, night 시트 인스턴스 거울) · Theme toggle(`3156:668`, Site nav · Menu sheet 의 `Has theme`) · Post row 가 있고, 코드에는 아직 Theme toggle · Post row 가 없다 | bone 에서 brand 글자가 surface 위에 오는 곳(Track row Playing · Toast UNDO · Dialog FOLLOW)이 대비 4.09 였다. 바꾼 뒤 bone 위 5.21 · surface 위 4.61 · Primary 글자 5.21. bone 테마를 쓰는 운영 앱은 없다 |
| 2026-12-13 | 코드에 Theme toggle(ATOMS) · `useThemeMode` 훅 · SiteNav · MenuSheet `theme?` 를 넣었다. 토글은 제어형(`value` · `onChange` · `labels`), 숨긴 네이티브 라디오 둘 + `role=radiogroup`. nav 는 데스크톱 actions 맨 앞, 모바일은 메뉴 시트 foot 맨 위 | Figma `3156:668` 설명이 정한 규칙(기기 설정 따르고 고르면 기억)을 앱마다 다시 짜지 않게. 상태 주인은 훅을 부른 앱 한 곳이라 컨텍스트를 두지 않았다(안쪽 `Theme` 을 night 로 고정하는 커버 그림과 엇갈리지 않게). SSR 앱은 첫 그림이 night 라 light 기기에서 한 번 깜빡인다 |
| 2026-12-13 | Post row(ROWS)를 넣었다. 줄 전체가 링크(`ComponentProps<'a'>`)이고 날짜 칸 56 · 몸 칸 사이 4. 요약은 한 줄 말줄임이고 768px 아래에서 숨는다. hover 면 제목이 brand, 키보드 포커스는 테두리(Ticket link 와 같은 결). 23종 | paul-coldsurf 홈 · 선반 · 글 아래 목록. Figma `3146:650`. 모바일 시안(04)의 줄은 모두 요약 없이 제목 · 태그만 둔다 |
| 2026-12-13 | 글자 스타일 post-title(44 Black) · post-heading(24 Black)을 넣었다. title · heading 과 크기 · 줄 높이 · 대문자 높이 자르기가 같고 대문자만 뺐다. 한글은 keep-all. 10종 | 글 제목과 본문 소제목에 코드 이름(`useEffect` · `@layer`)이 들어간다. 대문자로 바꾸면 이름이 깨진다 |
| 2026-12-13 | SiteNav `onSearch` 를 선택으로 바꿨다. 없으면 SEARCH 를 데스크톱 · 모바일 둘 다 그리지 않는다. Pick note 에 `byLabel`(기본 PICKED BY). Footer 아래 줄 왼쪽은 `{ legal } \| { links }` 유니온이다. 법무 쪽은 그대로(처리방침 fg · §31), 링크 쪽은 모두 fg-2 | paul-coldsurf 는 검색이 없고(⏸), 서명 라벨이 FROM 이고, 법무 대신 RSS · GitHub 를 둔다. 기존 소비처(yungzad-coldsurf · yungzad-site) 호출은 바뀌지 않았다 |
| 2026-12-13 | 첫 그림 테마를 닫았다. `themeBootScript(classes)` 가 `<head>` 한 줄 스크립트를 만들고, `useRootTheme(classes)` 가 그 뒤 바뀜(고르기 · 다른 탭 · 기기 설정)을 `<html>` 에 다시 단다. 둘 다 `useThemeMode` 와 같은 순서(고른 값, 기기 설정, night)로 읽는다. 앱은 `themeClass` 를 넘긴다 | 바로 위 줄의 「SSR 앱은 light 기기에서 한 번 깜빡인다」를 닫는다. 훅은 렌더 값이 아니라 실제 모드를 읽는다. 하이드레이션 동안 렌더 값은 서버 값 night 라, 그 값을 따르는 효과는 스크립트가 단 bone 을 한 프레임 덮는다. 스크립트 모듈은 `.css.ts` 를 물지 않아 `node:vm` 가짜 브라우저로 네 경우를 시험한다 |
| 2026-12-14 | paul-rockstar `packages/yungzad-ui` 를 새 레포 `coldsurfers/zad-ui` 로 옮기고 이름을 `@coldsurfers/zad-ui` 로 바꿨다. 기록은 `git subtree split` 으로 18커밋을 살렸다 | 포트폴리오(레포 밖, 정적 HTML · PDF)가 bone 테마를 써야 했다. 값을 복사하면 두 벌이 되므로 발행본을 의존성으로 두고 버전만 올려 따라오게 한다(사용자 결정 12-14). 레포 안 앱 3개도 발행본을 받는다 |
| 2026-12-14 | 소스 내보내기를 멈추고 vite 라이브러리 빌드로 VE 를 컴파일해 낸다(`dist` · `styles.css` · 타입 한 장). 소비자는 VE 플러그인이 필요 없다 | 12-08 의 「소스 내보내기」는 소비처가 모두 레포 안 vite + VE 였을 때의 결정이다. 레포 밖 소비처가 생겨 surf-ui 와 같은 틀로 바꿨다 |
| 2026-12-14 | `tokens.css` 를 더했다. `:root` · `[data-zad-theme="night"]` 에 night, `[data-zad-theme="bone"]` 에 bone, 간격 · 선 · 모서리, 글자 10종은 `--yz-text-<이름>`(font 묶음) · `-tracking` · `-case` | React 가 없는 페이지(포트폴리오 이력서 · PDF)는 변수 한 장만 문다. 이름은 VE 계약과 같은 함수(`cssVarName`)로 만들어 갈라지지 않는다 |
| 2026-12-14 | 글자 스타일 값(`textValues` · `labelTracking` · `TextVariant`)을 VE 없는 `tokens/text.ts` 로 옮기고 `./tokens` 진입점에서도 낸다 | `tokens.css` 생성기가 Node 에서 읽어야 한다. `textStyle` class 는 그대로 `text.css.ts` 에 있다 |
| 2026-12-14 | 놀이터를 문서 사이트(`site/`, ui.coldsurf.io)로 키웠다. 부품은 dist 가 아니라 소스를 alias 로 문다 | 고치면 빌드 없이 바로 보인다. 발행본 모양은 `check:exports` · `pnpm pack` 이 본다. 05 BONE MODE CHECK 는 머리의 테마 토글로 바꿨다 |
| 2026-12-14 | 사이트의 `#` 섹션을 주소별 페이지(`/tokens` · `/type` · `/components` · `/css`)로 나눴다. 라우터 없이 `location.pathname` 으로 고르고 링크는 평범한 `<a>` 다. 모르는 주소는 첫 화면 | 사용자 요청(12-14). 정적 문서라 페이지 이동은 새로 불러와도 된다. 없는 파일 주소는 wrangler SPA 폴백이 index.html 을 준다 |
| 2026-12-14 | 사이트 `<html>` 테마는 `<head>` 에 박은 `tokens.css`(빌드 때 `buildTokensCss`) + `data-zad-theme` 로 한다. 속성은 `<head>` 한 줄 스크립트가 첫 그림 전에 달고(고른 값 → 기기 설정 → night), 고르면 `useThemeMode` 값으로 바꾼다. `useRootTheme(themeClass)` 는 사이트에서 뺐다 | 정적 SPA 라 테마 class 를 JS 번들이 단다. 그 전 첫 그림은 변수가 비어 흰 바탕이었다가 바뀌었다(리로드 · 페이지 이동마다 번쩍임, 실측). VE class 이름은 빌드 해시라 `themeBootScript` 를 HTML 에 미리 넣을 수 없다 |
| 2026-12-14 | 부품을 `/components/:slug` 한 장씩으로 나눴다. 묶음 파일(atoms · rows · blocks · chrome)이 `ComponentDoc { title · note · code · Demo }` 목록을 내고, 주소는 제목에서 만든다(`THEME TOGGLE` → `theme-toggle`). 문서는 묶음 · 이름 · 설명 · CODE · EXAMPLES · 이전/다음, 1024px 위에서 옆 목차 | 사용자 요청(12-14). 코드 조각은 표본 JSX 에서 옮겨 적었다(글이라 타입 검사는 안 받는다) |
| 2026-12-14 | `/components` 목록 페이지를 없애고 모든 페이지를 사이드바 하나로 묶었다(`nav.tsx`). GUIDE 넷 다음에 부품 묶음 넷, 이전 · 다음도 이 순서로 잇는다. 1024px 아래에서는 본문 맨 위 INDEX 접기. 옛 `/components` 는 첫 부품으로 바꿔 단다 | 사용자 요청(12-14) |
| 2026-12-14 | 사이트를 문서 틀로 다시 짰다(design.coldsurf.io 결). SiteNav · Footer 를 걷고 왼쪽 고정 사이드바(브랜드 · 검색 ⌘K · 묶음 · GITHUB · 테마), 1024px 아래는 머리 줄 + MENU 시트, 1280px 위 오른쪽 목차(본문 `Section` h2). 부품 장은 예시(표본 + 코드 한 카드 · COPY) · Props, 이름은 export 이름(`ComponentDoc.component`)이라 `/components/follow` 는 `/components/follow-button` 으로 옮겼다(옛 주소는 바꿔 단다) | 사용자 요청(12-14) — 「문서 사이트 느낌이 약하다」 |
| 2026-12-14 | Props 표는 옮겨 적지 않고 빌드 때 타입에서 뽑는다(`site/props-plugin.ts` → `virtual:zad-props`). 진입점이 내보내는 `XxxProps` 마다 패키지 안에서 선언된 prop · JSDoc 만, 갈래 타입은 합치고 글자 유니온은 선언 순서로 펼친다. `ComponentProps<'tag'>` 는 「나머지 속성은 루트로」 한 줄, 소스 링크는 타입 파일 폴더 | 표를 손으로 쓰면 타입과 갈라진다. 타입이 정본이라 부품을 고치면 표가 따라온다 |
| 2026-12-14 | CSS 변수 접두(`--yz-`) · localStorage 키(`yz-theme`)는 그대로 둔다 | Figma 변수 코드 이름이 `--yz-` 다. 바꾸려면 Figma 코드 문법과 소비처를 같이 옮겨야 해서 따로 정한다(남은 결정) |
| 2026-12-18 | Popover(CHROME)를 넣었다. 네이티브 `<details>` 위에 바깥 `pointerdown` · Esc 닫기를 얹는다. 상자는 누르는 칸 아래 8 · 오른쪽 끝 · 안 8 16 · line-strong 선(inset). 누르는 칸 겉모양은 `triggerClassName` 으로 부르는 쪽이 준다. 24종. Figma 시트에는 아직 없다 | 사용자 요청(12-18) — 「이런 팝업은 무조건 바깥을 누르면 닫히게」. yungzad-coldsurf 글 머리 ⋯ 메뉴(시안 `3296:6640`)가 앱 `<details>` 라 바깥을 눌러도 안 닫혔다. 브라우저 `popover` 는 바깥 닫기가 공짜지만 맨 위 층에 떠서 자리를 잡으려면 anchor positioning 이 필요하다. Safari 26 · Firefox 147 부터라 iOS 18 에서 상자가 화면 가운데로 간다. `<details>` 는 자리를 지금처럼 잡고 스크립트 전에도 열린다. 대신 부르는 쪽이 클라이언트 부품이다 |
| 2026-12-22 | Button 에 `loading` 을 넣었다. 글 앞에 12px 호(굵기 2, 왼쪽 위 1/4 이 빔)가 0.8s 로 돌고 글은 45% 로 흐려진다. Primary 는 on-brand, Outline · Text 는 brand. 아이콘이 있으면 호가 그 자리를 대신하고, 없으면 폭이 20 늘어난다. 움직임 줄이기면 호가 Figma 정지 프레임 그대로 멈춘다. hover 를 끄고 커서는 progress. 누름은 `onClick` 에서 `preventDefault` 로 막고 `aria-busy` · `aria-disabled` 를 건다. Figma 는 State=Loading 세 변형(`3559:1166` · `3559:1170` · `3559:1174`), bone 시트도 비췄다. 15 변형 | 사용자 요청(12-22) 「비동기 처리일 때 버튼 등에 loading ui」. 팀 스튜디오 SAVE 가 사진을 올리는 동안 아무 표시가 없었다. 처음엔 상자 아래 2px 막대가 흐르는 안이었는데, 멈춘 화면에서 밑줄 · 선택 표시로 읽혔다(「이게 왜 로딩이야?」). 점 셋 · 도는 호 · 줄무늬 셋을 나란히 그려 사용자가 도는 호를 골랐다. 폭이 20 느는 것은 받아들였다. 글을 SAVING 으로 바꾸지 않는다. 문구를 버튼마다 정해야 하고 폭이 문구마다 바뀐다. `disabled` 는 쓰지 않는다. 제출 이벤트 뒤 같은 마이크로태스크에서 다시 그리면 제출 중인 버튼의 name · value 가 폼 값에서 빠진다(앱이 이미 `aria-disabled` 로 쓰던 이유). Enter 암묵 제출도 기본 버튼 click 을 거쳐 같은 가드에 걸린다. 상태라 `loading` 은 클라이언트 부품에서만 켠다 |

## 남은 결정

- CSS 변수 접두를 `--zad-` 로 바꿀지(Figma 변수 코드 문법 · 소비처 같이)
- Figma 페이지 이름 `yungzad-ui` 와 포트폴리오용 `zad-ui` 페이지(`2650:2`)를 어떻게 정리할지

## 범위

- ✅ 토큰 · 테마 · 글자 10종 · 부품 24종(Button Loading 포함) · 아이콘 6 · 표식 2 · tokens.css · 문서 사이트 · 발행 워크플로
- ⏸ Code Connect · 예매처 0곳 안내 줄 · 토스트 자리(화면 아래 고정)는 소비 화면이 붙일 때
- ❌ Button Size 축 · Filter chip · Empty state · Venue card(시안에서 뺀 것)
