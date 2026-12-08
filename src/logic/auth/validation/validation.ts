import { z } from 'zod'
import { signupContent } from '@/data/auth'

const MIN_PASSWORD_LENGTH = 8

export const signupSchema = z.object({
  firstName: z.string().trim().min(1, signupContent.firstNameRequired),
  email: z.string().trim().pipe(z.email(signupContent.emailInvalid)),
  password: z.string().min(MIN_PASSWORD_LENGTH, signupContent.passwordTooShort),
})

export type SigninValues = {
  email: string
  password: string
}

export type SignupValues = z.input<typeof signupSchema>

export type SignupErrors = Partial<Record<keyof SignupValues, string>>

export type SigninErrors = Record<string, never>

export function validateSignup(values: SignupValues): SignupErrors {
  const result = signupSchema.safeParse(values)
  if (result.success) return {}

  const errors: SignupErrors = {}
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof SignupValues
    errors[field] ??= issue.message
  }
  return errors
}

// RM20 : aucun contrôle de format au signin, seul le bouton grisé bloque (RM32).
export function validateSignin(_values: SigninValues): SigninErrors {
  return {}
}
