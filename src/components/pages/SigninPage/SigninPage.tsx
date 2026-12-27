import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useRef } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { Link, Navigate, useNavigate } from 'react-router'
import AuthCard from '@/components/ui/AuthCard'
import { buttonVariants } from '@/components/ui/button'
import Navbar from '@/components/ui/Navbar'
import SiteFooter from '@/components/ui/SiteFooter'
import SubmitButton from '@/components/ui/SubmitButton'
import TextField from '@/components/ui/TextField'
import { signinContent } from '@/data/auth'
import { headerContent } from '@/data/layout'
import { authKeys, fetchSession, signIn } from '@/lib/api/auth'
import { ApiRequestError } from '@/lib/api/client'
import type { ArrivalOrigin } from '@/logic/auth/arrivalToast/arrivalToast'
import { placeApiError } from '@/logic/auth/error/error'
import { isSigninSubmitDisabled } from '@/logic/auth/submit/submit'
import type { SigninValues } from '@/logic/auth/validation/validation'

const emptyValues: SigninValues = { email: '', password: '' }

export default function SigninPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const sessionQuery = useQuery({ queryKey: authKeys.session, queryFn: fetchSession, retry: false })
  const { register, handleSubmit, control } = useForm<SigninValues>({ defaultValues: emptyValues })
  const values = useWatch({ control }) as SigninValues

  const isSubmittingRef = useRef(false)
  const signinMutation = useMutation({
    onError: () => {
      isSubmittingRef.current = false
    },
    mutationFn: signIn,
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: authKeys.session })
      const arrival: ArrivalOrigin = 'signin'
      navigate('/', { state: { arrival } })
    },
  })

  const placedError =
    signinMutation.error instanceof ApiRequestError ? placeApiError(signinMutation.error.apiError) : undefined
  const emailError = placedError?.target === 'email' ? placedError.message : undefined
  const serverError = placedError?.target === 'form' ? placedError.message : undefined
  const isPending = signinMutation.isPending

  const onSubmit = handleSubmit((formValues) => {
    if (isSubmittingRef.current) return
    isSubmittingRef.current = true
    signinMutation.mutate({ email: formValues.email.trim(), password: formValues.password })
  })

  // Seulement avant tout envoi : après un succès, c'est onSuccess qui navigue, avec le toast.
  if (sessionQuery.data?.user && signinMutation.isIdle) return <Navigate to="/" replace />

  return (
    <div className="flex min-h-svh flex-col items-center">
      <Navbar>
        <Link to="/signup" className={buttonVariants({ variant: 'primary' })}>
          {headerContent.signUp}
        </Link>
      </Navbar>
      <main className="flex w-full flex-1 flex-col items-center px-4 pt-12 pb-8 md:pt-[218px]">
        <AuthCard
          title={signinContent.title}
          footer={
            <>
              {signinContent.footerText}
              <Link to="/signup" className="text-primary">
                {signinContent.footerLink}
              </Link>
              {signinContent.footerEnd}
            </>
          }
        >
          <form noValidate onSubmit={onSubmit} className="flex w-full flex-col gap-5">
            <TextField
              id="signin-email"
              type="email"
              label={signinContent.emailLabel}
              placeholder={signinContent.emailPlaceholder}
              autoComplete="email"
              error={emailError}
              {...register('email')}
            />
            <TextField
              id="signin-password"
              type="password"
              label={signinContent.passwordLabel}
              autoComplete="current-password"
              {...register('password')}
            />
            {/* Espace réservé de la maquette, accueille l'erreur serveur (RM13). */}
            <div className="flex h-[65px] items-center">
              {serverError && (
                <p role="alert" className="text-xs text-destructive">
                  {serverError}
                </p>
              )}
            </div>
            <SubmitButton
              label={signinContent.submit}
              pendingLabel={signinContent.pendingLabel}
              isPending={isPending}
              disabled={isSigninSubmitDisabled(values, isPending)}
            />
          </form>
        </AuthCard>
      </main>
      <SiteFooter />
    </div>
  )
}
