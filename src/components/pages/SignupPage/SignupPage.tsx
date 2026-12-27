import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useRef } from 'react'
import { useForm, useWatch, type FieldErrors, type Resolver } from 'react-hook-form'
import { Link, Navigate, useNavigate } from 'react-router'
import type { z } from 'zod'
import AuthCard from '@/components/ui/AuthCard'
import { buttonVariants } from '@/components/ui/button'
import Navbar from '@/components/ui/Navbar'
import SiteFooter from '@/components/ui/SiteFooter'
import SubmitButton from '@/components/ui/SubmitButton'
import TextField from '@/components/ui/TextField'
import { signupContent } from '@/data/auth'
import { headerContent } from '@/data/layout'
import { authKeys, fetchSession, signUp } from '@/lib/api/auth'
import { ApiRequestError } from '@/lib/api/client'
import type { ArrivalOrigin } from '@/logic/auth/arrivalToast/arrivalToast'
import { placeApiError } from '@/logic/auth/error/error'
import { isSignupSubmitDisabled } from '@/logic/auth/submit/submit'
import { signupSchema, validateSignup, type SignupValues } from '@/logic/auth/validation/validation'

const emptyValues: SignupValues = { firstName: '', email: '', password: '' }

type SignupSubmitValues = z.output<typeof signupSchema>

const signupResolver: Resolver<SignupValues, unknown, SignupSubmitValues> = async (values) => {
  const messages = validateSignup(values)
  const fields = Object.keys(messages) as (keyof SignupValues)[]
  if (fields.length === 0) return { values: signupSchema.parse(values), errors: {} }

  const errors: FieldErrors<SignupValues> = {}
  for (const field of fields) errors[field] = { type: 'validate', message: messages[field] }
  return { values: {}, errors }
}

export default function SignupPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const sessionQuery = useQuery({ queryKey: authKeys.session, queryFn: fetchSession, retry: false })
  // RM30 : erreurs affichées à la 1re soumission, puis revérifiées pendant la saisie.
  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors },
  } = useForm<SignupValues, unknown, SignupSubmitValues>({
    defaultValues: emptyValues,
    resolver: signupResolver,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  })
  const values = useWatch({ control }) as SignupValues

  const isSubmittingRef = useRef(false)
  const signupMutation = useMutation({
    mutationFn: signUp,
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: authKeys.session })
      const arrival: ArrivalOrigin = 'signup'
      navigate('/', { state: { arrival } })
    },
    onError: (error) => {
      isSubmittingRef.current = false
      if (!(error instanceof ApiRequestError)) return
      const placement = placeApiError(error.apiError)
      setError(placement.target === 'email' ? 'email' : 'root.server', { message: placement.message })
    },
  })

  const isPending = signupMutation.isPending

  const onSubmit = handleSubmit((formValues) => {
    if (isSubmittingRef.current) return
    isSubmittingRef.current = true
    signupMutation.mutate({ name: formValues.firstName, email: formValues.email, password: formValues.password })
  })

  // Seulement avant tout envoi : après un succès, c'est onSuccess qui navigue, avec le toast.
  if (sessionQuery.data?.user && signupMutation.isIdle) return <Navigate to="/" replace />

  return (
    <div className="flex min-h-svh flex-col items-center">
      <Navbar>
        <Link to="/signin" className={buttonVariants({ variant: 'secondary' })}>
          {headerContent.signIn}
        </Link>
      </Navbar>
      <main className="flex w-full flex-1 flex-col items-center px-4 pt-12 pb-8 md:pt-[218px]">
        <AuthCard
          title={signupContent.title}
          footer={
            <>
              {signupContent.footerText}
              <Link to="/signin" className="text-primary">
                {signupContent.footerLink}
              </Link>
            </>
          }
        >
          <form noValidate onSubmit={onSubmit} className="flex w-full flex-col gap-8">
            <TextField
              id="signup-first-name"
              label={signupContent.firstNameLabel}
              autoComplete="given-name"
              error={errors.firstName?.message}
              {...register('firstName')}
            />
            <TextField
              id="signup-email"
              type="email"
              label={signupContent.emailLabel}
              placeholder={signupContent.emailPlaceholder}
              autoComplete="email"
              error={errors.email?.message}
              {...register('email')}
            />
            <TextField
              id="signup-password"
              type="password"
              label={signupContent.passwordLabel}
              autoComplete="new-password"
              error={errors.password?.message}
              {...register('password')}
            />
            {errors.root?.server && (
              <p role="alert" className="text-xs text-destructive">
                {errors.root.server.message}
              </p>
            )}
            <SubmitButton
              label={signupContent.submit}
              pendingLabel={signupContent.pendingLabel}
              isPending={isPending}
              disabled={isSignupSubmitDisabled(values, isPending)}
            />
          </form>
        </AuthCard>
      </main>
      <SiteFooter />
    </div>
  )
}
