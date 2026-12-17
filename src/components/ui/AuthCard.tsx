import type { ReactNode } from 'react'
import { LockIcon } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { authContent } from '@/data/auth'

type AuthCardProps = {
  title: string
  footer: ReactNode
  children: ReactNode
}

export default function AuthCard({ title, footer, children }: AuthCardProps) {
  return (
    <div className="flex w-full max-w-[400px] flex-col items-center">
      <Card className="min-h-[479px] w-full items-center p-6 sm:p-[33px]">
        <h1 className="w-full text-center text-2xl leading-[33.6px] font-bold">{title}</h1>
        {children}
        <p className="text-center text-sm leading-5 text-muted-foreground">{footer}</p>
      </Card>
      <p className="flex items-center gap-2 pt-8 text-[10px] leading-[15px] font-medium tracking-[1px] text-muted-foreground/60 uppercase">
        <LockIcon className="size-3" aria-hidden />
        {authContent.securityNotice}
      </p>
    </div>
  )
}
