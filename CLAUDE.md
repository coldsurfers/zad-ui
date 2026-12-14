# zad-ui

yung zad 디자인 시스템 레포. 구조 · 진입점 · 결정 로그는 [SPEC.md](SPEC.md) 가 정본이다.

- 부품을 고치면 `pnpm changeset` 으로 바뀐 점을 남긴다. 발행은 version PR 머지 하나뿐이다.
- 값(hex · 간격)은 `packages/zad-ui/src/tokens/tokens.ts`, 글자는 `tokens/text.ts` 에만 있다. `tokens.css` 는 여기서 굽는다.
- 검증: `pnpm check` · `pnpm build` · `pnpm --filter @coldsurfers/zad-ui check:exports`. 사이트로 눈 확인(`pnpm dev`).
- 소비처: paul-rockstar(yungzad-coldsurf · yungzad-site · paul-coldsurf), 포트폴리오(tokens.css). 깨는 변경은 major.
- 커밋은 한 줄 한국어, 시킬 때만. 배포 · 발행 머지는 사람이 한다.
