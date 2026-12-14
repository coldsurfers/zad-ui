import { useState } from 'react'
import { cx } from '../../cx'
import * as styles from './art.css'
import type { ArtProps } from './art.types'
import { artCandidates } from './art.utils'

/** 그림 칸. 그림이 안 열리면 다음 후보로 내려가고, 끝은 이름 글자다. */
export function Art({ size, name, photo, nextPoster, recentPoster, className, ...rest }: ArtProps) {
  const [broken, setBroken] = useState<readonly string[]>([])
  const usable = (src?: string) => (src && !broken.includes(src) ? src : undefined)
  const [art] = artCandidates({
    photo: usable(photo),
    nextPoster: usable(nextPoster),
    recentPoster: usable(recentPoster),
  })
  return (
    <div className={cx(styles.frame[size][art.kind], className)} {...rest}>
      {art.kind === 'type' ? (
        <span className={styles.name}>{size === 'hero' ? name : Array.from(name)[0]}</span>
      ) : (
        <img
          className={styles.image[art.kind]}
          src={art.src}
          alt={name}
          onError={() => setBroken((list) => [...list, art.src])}
        />
      )}
    </div>
  )
}
