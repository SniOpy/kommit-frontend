import type { SessionUser } from '@/types/apiContract'

export type MemberTitle = {
  start: string
  highlight: string
}

export function composeMemberTitle(_user: SessionUser): MemberTitle {
  return { start: '', highlight: '' }
}
