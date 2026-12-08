import { homeContent } from '@/data/home'
import type { SessionUser } from '@/types/apiContract'

export type MemberTitle = {
  start: string
  highlight: string
}

export function composeMemberTitle(user: SessionUser): MemberTitle {
  return {
    start: homeContent.member.titleStart,
    highlight: homeContent.member.titleHighlight(user.name),
  }
}
