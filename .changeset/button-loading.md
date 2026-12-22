---
"@coldsurfers/zad-ui": minor
---

Button 에 `loading` 을 더했다. 비동기 처리 중이면 글 앞에서 12px 호가 돌고(Primary 는 on-brand, 나머지는 brand) 글은 45% 로 흐려진다. 아이콘이 있으면 호가 그 자리를 대신하고, 없으면 폭이 20 늘어난다. 누름 · Enter 제출을 막고 `aria-busy` · `aria-disabled` 를 건다. `disabled` 를 쓰지 않아 제출 중인 버튼의 name · value 는 폼 값에 남는다. FollowButton 도 같은 prop 을 받는다.
