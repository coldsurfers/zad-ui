/** 아이콘 여섯. 24 격자에 글리프 위치를 더한 절대 좌표다. */
export const iconPaths = {
  'arrow-up-right': { paint: 'stroke', d: 'M7 17L17 7M17 7L9 7M17 7L17 15' },
  'arrow-right': { paint: 'stroke', d: 'M4 12L19 12M19 12L13 6M19 12L13 18' },
  check: { paint: 'stroke', d: 'M5 12.5L10 17.5L19 6.5' },
  close: { paint: 'stroke', d: 'M6 6L18 18M18 6L6 18' },
  play: { paint: 'fill', d: 'M8 5L19 12L8 19Z' },
  pause: { paint: 'fill', d: 'M7 5L10 5L10 19L7 19ZM14 5L17 5L17 19L14 19Z' },
} as const
