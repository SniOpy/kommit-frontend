const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

export class HttpError extends Error {
  readonly status: number

  constructor(status: number) {
    super(`La requête a échoué (HTTP ${status})`)
    this.status = status
  }
}

export async function getJson<T>(path: string, acceptedStatuses: number[] = []): Promise<T> {
  const response = await fetch(`${apiUrl}${path}`)
  if (!response.ok && !acceptedStatuses.includes(response.status)) {
    throw new HttpError(response.status)
  }
  return response.json()
}
