import { requestJson } from '@/lib/api/client'
import type { Session } from '@/types/apiContract'

export const authKeys = {
  session: ['auth', 'session'] as const,
}

type SignupBody = { name: string; email: string; password: string }
type SigninBody = { email: string; password: string }

export function fetchSession() {
  return requestJson<Session>('/api/auth/get-session')
}

export function signUp(body: SignupBody) {
  return requestJson<unknown>('/api/auth/sign-up/email', { method: 'POST', body: JSON.stringify(body) })
}

export function signIn(body: SigninBody) {
  return requestJson<unknown>('/api/auth/sign-in/email', { method: 'POST', body: JSON.stringify(body) })
}

export function signOut() {
  return requestJson<unknown>('/api/auth/sign-out', { method: 'POST', body: '{}' })
}
