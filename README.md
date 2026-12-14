# zad-ui

yung zad 디자인 시스템 `@coldsurfers/zad-ui` 와 문서 사이트 ui.coldsurf.io.

| 폴더 | 무엇 |
| --- | --- |
| `packages/zad-ui` | 발행하는 패키지. 쓰는 법은 그 폴더 README |
| `site` | ui.coldsurf.io. 부품은 패키지 소스를 직접 문다 |

```sh
pnpm install
pnpm dev                      # 사이트 http://localhost:5180
pnpm check                    # biome · 타입 · 테스트
pnpm build                    # 패키지 dist + 사이트 dist
pnpm changeset                # 바뀐 점 적기 — main 에 오르면 version PR, 머지하면 발행
pnpm --filter @coldsurfers/zad-ui-site run deploy   # 사이트 배포(wrangler)
```

결정 · 구조는 [SPEC.md](SPEC.md).
