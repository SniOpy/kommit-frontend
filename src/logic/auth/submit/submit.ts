import type { SigninValues, SignupValues } from '@/logic/auth/validation/validation'

function isBlank(value: string): boolean {
  return value.trim() === ''
}

export function isSigninSubmitDisabled(values: SigninValues, isPending: boolean): boolean {
  return isPending || isBlank(values.email) || values.password === ''
}

export function isSignupSubmitDisabled(values: SignupValues, isPending: boolean): boolean {
  return isPending || isBlank(values.firstName) || isBlank(values.email) || values.password === ''
}
