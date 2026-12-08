import type { ApiError } from '@/types/apiContract'

export type ApiErrorTarget = 'email' | 'form'

export type ApiErrorPlacement = {
  target: ApiErrorTarget
  message: string
}

export function placeApiError(_error: ApiError): ApiErrorPlacement {
  return { target: undefined as never, message: '' }
}
