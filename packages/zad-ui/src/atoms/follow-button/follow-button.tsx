import { Button } from '../button'
import { Icon } from '../icon'
import type { FollowButtonProps } from './follow-button.types'

/** 팀 따라가기. 누르면 Following 이 된다. 글자는 상태마다 고정. */
export function FollowButton({ following, ...rest }: FollowButtonProps) {
  return (
    <Button variant={following ? 'outline' : 'primary'} aria-pressed={following} {...rest}>
      {following && <Icon name="check" size={16} />}
      {following ? 'FOLLOWING' : 'FOLLOW'}
    </Button>
  )
}
