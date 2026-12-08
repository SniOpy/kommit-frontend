import { Link } from 'react-router'
import { LogOutIcon } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import SiteFooter from '@/components/ui/SiteFooter'
import Navbar from '@/components/ui/Navbar'
import { homeContent } from '@/data/home'
import { headerContent } from '@/data/layout'

type HomePageProps = {
  firstName?: string
  onSignOut?: () => void
}

export default function HomePage({ firstName, onSignOut }: HomePageProps) {
  const isSignedIn = firstName !== undefined
  const titleStart = isSignedIn ? homeContent.member.titleStart : homeContent.visitor.titleStart
  const titleHighlight = isSignedIn
    ? homeContent.member.titleHighlight(firstName)
    : homeContent.visitor.titleHighlight
  const subtitle = isSignedIn ? homeContent.member.subtitle : homeContent.visitor.subtitle

  return (
    <div className="flex min-h-svh flex-col items-center">
      <Navbar>
        {isSignedIn ? (
          <Button variant="tertiary" type="button" onClick={onSignOut}>
            <LogOutIcon aria-hidden />
            {headerContent.signOut}
          </Button>
        ) : (
          <>
            <Link to="/signin" className={buttonVariants({ variant: 'secondary' })}>
              {headerContent.signIn}
            </Link>
            <Link to="/signup" className={buttonVariants({ variant: 'primary' })}>
              {headerContent.signUp}
            </Link>
          </>
        )}
      </Navbar>
      <main className="flex w-full flex-col items-center px-6 py-8 text-center">
        <div className="flex flex-col items-center gap-3 py-7">
          <h1 className="text-[32px] leading-[1.2] font-bold sm:text-5xl sm:leading-[57.6px]">
            {titleStart}
            <span className="text-highlight">{titleHighlight}</span>
          </h1>
          <p className="max-w-[544px] text-lg leading-7 text-grey-blue">{subtitle}</p>
        </div>
      </main>
      <div className="flex-1" />
      <SiteFooter />
    </div>
  )
}
