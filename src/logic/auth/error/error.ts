import type { ApiError } from '@/types/apiContract'

export type ApiErrorTarget = 'email' | 'form'

export type ApiErrorPlacement = {
  target: ApiErrorTarget
  message: string
}

export function placeApiError(error: ApiError): ApiErrorPlacement {
  const target = error.code === 'EMAIL_ALREADY_EXISTS' ? 'email' : 'form'
  return { target, message: error.message }
}
