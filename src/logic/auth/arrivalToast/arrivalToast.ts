import { arrivalToastContent } from '@/data/auth'

export type ArrivalOrigin = 'signup' | 'signin'

export function arrivalToastMessage(origin: ArrivalOrigin | null, firstName: string): string | null {
  if (origin === 'signup') return arrivalToastContent.afterSignup(firstName)
  if (origin === 'signin') return arrivalToastContent.afterSignin(firstName)
  return null
}
