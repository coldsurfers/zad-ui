/** Figma INSIDE 선을 inset box-shadow 로 옮긴다. 레이아웃 높이에 더해지지 않는다. */
export const insetStroke = {
  all: (width: string, color: string) => `inset 0 0 0 ${width} ${color}`,
  top: (width: string, color: string) => `inset 0 ${width} 0 0 ${color}`,
  bottom: (width: string, color: string) => `inset 0 calc(${width} * -1) 0 0 ${color}`,
  left: (width: string, color: string) => `inset ${width} 0 0 0 ${color}`,
}
