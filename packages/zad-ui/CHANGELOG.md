# @coldsurfers/zad-ui

## 0.3.0

### Minor Changes

- [#6](https://github.com/coldsurfers/zad-ui/pull/6) [`bfdc439`](https://github.com/coldsurfers/zad-ui/commit/bfdc439f0efa7d8184f30aadaa6762f17d66b7a6) Thanks [@yungblud](https://github.com/yungblud)! - Button 에 `loading` 을 더했다. 비동기 처리 중이면 글 앞에서 12px 호가 돌고(Primary 는 on-brand, 나머지는 brand) 글은 45% 로 흐려진다. 아이콘이 있으면 호가 그 자리를 대신하고, 없으면 폭이 20 늘어난다. 누름 · Enter 제출을 막고 `aria-busy` · `aria-disabled` 를 건다. `disabled` 를 쓰지 않아 제출 중인 버튼의 name · value 는 폼 값에 남는다. FollowButton 도 같은 prop 을 받는다.

## 0.2.0

### Minor Changes

- [#4](https://github.com/coldsurfers/zad-ui/pull/4) [`b715905`](https://github.com/coldsurfers/zad-ui/commit/b715905747a8f4e36a7dedeb208ac9f01e5e77a7) Thanks [@yungblud](https://github.com/yungblud)! - Popover 를 더했다. 누르면 아래로 뜨는 작은 상자(글 머리 ⋯ 메뉴)이고, 바깥을 누르거나 Esc 를 누르면 닫힌다. 네이티브 `<details>` 라 스크립트 전에도 열고 닫히며, 바깥 닫기는 하이드레이션 뒤부터다.

## 0.1.0

### Minor Changes

- paul-rockstar 의 `@paul-rockstar/yungzad-ui` 를 `@coldsurfers/zad-ui` 로 옮겨 처음 발행한다. 부품은 vanilla-extract 를 컴파일해 내보내고(소비자는 VE 플러그인이 필요 없다), React 없는 소비처를 위해 `tokens.css`(night · bone 변수 한 장)를 더한다.
