import { getJson } from '@/lib/api/client'
import type { DbHealth, ProcessHealth } from '@/types/apiContract'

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
