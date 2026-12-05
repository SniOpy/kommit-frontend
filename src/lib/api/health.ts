import { getJson } from '@/lib/api/client'

// Routes techniques hors contrat d'API : leurs types restent côté front.
type ProcessHealth = {
  status: 'ok'
  uptime: number
  timestamp: string
}

type DbHealth =
  | { status: 'ok'; latencyMs: number }
  | { status: 'unreachable' }

export const healthKeys = {
  server: ['health', 'server'] as const,
  database: ['health', 'database'] as const,
}

export function fetchServerHealth() {
  return getJson<ProcessHealth>('/health')
}

// Le back répond 503 avec un corps { status: 'unreachable' } quand la base est injoignable.
export function fetchDbHealth() {
  return getJson<DbHealth>('/db-health', [503])
}
