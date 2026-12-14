import { createContainer, style, styleVariants } from '@vanilla-extract/css'
import { textStyle } from '../../tokens/text.css'
import { vars } from '../../tokens/theme.css'

const nextShow = createContainer()
const wide = `${nextShow} (min-width: 480px)`
const narrow = `${nextShow} not (min-width: 480px)`

export const container = style({
  containerName: nextShow,
  containerType: 'inline-size',
})

const areas = {
  show: { narrow: '"show show" "follow tickets" "note note"', wide: '"show show" "follow note"' },
  none: { narrow: '"follow ." "note note"', wide: '"follow note"' },
}

/** 좁으면 FOLLOW · TICKETS 를 반씩, 넓으면 TICKETS 는 공연 줄 안으로. 경계는 자기 폭 480px. */
export const layout = styleVariants(areas, (area) => ({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gridTemplateAreas: area.narrow,
  alignItems: 'center',
  rowGap: vars.space.md,
  columnGap: vars.space.sm,
  '@container': {
    [wide]: {
      gridTemplateColumns: 'auto 1fr',
      gridTemplateAreas: area.wide,
      rowGap: vars.space.lg,
      columnGap: vars.space.md,
    },
  },
}))

export const show = style({ gridArea: 'show' })

export const follow = style({ gridArea: 'follow' })

const hidden = { display: 'none' } as const

/** 같은 TICKETS 를 두 자리에 두고 폭에 따라 하나만 보인다. */
export const tickets = styleVariants({
  row: {
    '@container': { [narrow]: { selectors: { [`${container} &`]: hidden } } },
  },
  actions: {
    gridArea: 'tickets',
    '@container': { [wide]: { selectors: { [`${container} &`]: hidden } } },
  },
})

export const note = style([
  textStyle['body-ko'],
  { gridArea: 'note', margin: 0, color: vars.color['fg-3'] },
])
