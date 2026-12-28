import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { LogOutIcon } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { Button, buttonVariants } from '@/components/ui/button'
import Navbar from '@/components/ui/Navbar'
import SiteFooter from '@/components/ui/SiteFooter'
import { apiErrorContent } from '@/data/apiError'
import { homeContent } from '@/data/home'
import { headerContent } from '@/data/layout'
import { authKeys, fetchSession, signOut } from '@/lib/api/auth'
import { arrivalToastMessage, type ArrivalOrigin } from '@/logic/auth/arrivalToast/arrivalToast'
import { composeMemberTitle } from '@/logic/auth/greeting/greeting'

function readArrivalOrigin(state: unknown): ArrivalOrigin | null {
  if (typeof state !== 'object' || state === null || !('arrival' in state)) return null
  return state.arrival === 'signup' || state.arrival === 'signin' ? state.arrival : null
}

export default function HomePage() {
  const location = useLocation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const sessionQuery = useQuery({ queryKey: authKeys.session, queryFn: fetchSession, retry: false })
  const user = sessionQuery.data?.user
  const arrivalOrigin = readArrivalOrigin(location.state)

  const signOutMutation = useMutation({
    mutationFn: signOut,
    onSuccess: () => queryClient.setQueryData(authKeys.session, null),
    onError: () => toast.error(apiErrorContent.signOutFailed),
  })

  // RM24 : l'origine est effacée de l'historique dès le toast affiché, pour qu'un
  // rechargement ou un retour arrière ne le rejoue pas.
  useEffect(() => {
    if (!user || !arrivalOrigin) return
    const message = arrivalToastMessage(arrivalOrigin, user.name)
    if (message) toast.success(message, { id: 'arrival' })
    navigate('.', { replace: true, state: null })
  }, [user, arrivalOrigin, navigate])

  if (sessionQuery.isPending) return null

  const memberTitle = user ? composeMemberTitle(user) : null
  const titleStart = memberTitle ? memberTitle.start : homeContent.visitor.titleStart
  const titleHighlight = memberTitle ? memberTitle.highlight : homeContent.visitor.titleHighlight
  const subtitle = user ? homeContent.member.subtitle : homeContent.visitor.subtitle

  return (
    <div className="flex min-h-svh flex-col items-center">
      <Navbar>
        {user ? (
          <Button variant="tertiary" type="button" onClick={() => signOutMutation.mutate()}>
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
        {sessionQuery.isLoadingError && (
          <p role="alert" className="text-sm text-destructive">
            {sessionQuery.error.message}
          </p>
        )}
        <div className="flex max-w-full flex-col items-center gap-3 py-7">
          <h1 className="max-w-full wrap-anywhere text-[32px] leading-[1.2] font-bold sm:text-5xl sm:leading-[57.6px]">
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
