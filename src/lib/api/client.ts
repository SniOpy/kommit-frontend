import { apiErrorContent } from '@/data/apiError'
import type { ApiError } from '@/types/apiContract'

const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

export class HttpError extends Error {
  readonly status: number

  constructor(status: number) {
    super(`La requête a échoué (HTTP ${status})`)
    this.status = status
  }
}

export class ApiRequestError extends Error {
  readonly apiError: ApiError

  constructor(apiError: ApiError) {
    super(apiError.message)
    this.apiError = apiError
  }
}

// Front et back sont sur 2 origines : sans credentials, le cookie de session ne part pas.
async function send(path: string, init: RequestInit = {}): Promise<Response> {
  return fetch(`${apiUrl}${path}`, { ...init, credentials: 'include' })
}

export async function getJson<T>(path: string, acceptedStatuses: number[] = []): Promise<T> {
  const response = await send(path)
  if (!response.ok && !acceptedStatuses.includes(response.status)) {
    throw new HttpError(response.status)
  }
  return response.json()
}

function isApiError(body: unknown): body is ApiError {
  return typeof body === 'object' && body !== null && 'code' in body && 'message' in body
}

const unreachableError: ApiError = { code: 'INTERNAL_ERROR', message: apiErrorContent.unreachable }

// Toute erreur, réseau compris, ressort en ApiError pour que l'écran n'ait qu'une forme à gérer.
export async function requestJson<T>(path: string, init: RequestInit = {}): Promise<T> {
  let response: Response
  try {
    response = await send(path, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...init.headers },
    })
  } catch {
    throw new ApiRequestError(unreachableError)
  }

  const body: unknown = await response.json().catch(() => null)
  if (!response.ok) {
    throw new ApiRequestError(isApiError(body) ? body : unreachableError)
  }
  return body as T
}
