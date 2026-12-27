// Liste puis supprime les comptes de test d'une session de QA, sur la base de DEV.
//   node scripts/qaCleanup.mjs <début ISO>                       liste les comptes
//   node scripts/qaCleanup.mjs <début ISO> --delete <email...>   supprime les comptes confirmés
import { existsSync, readFileSync } from 'node:fs'
import process from 'node:process'
import { parseEnv } from 'node:util'
import pg from 'pg'

const ENV_FILE = '.env.qa'
// La base est partagée avec le local : seuls les comptes @test.dev de la session sont visés.
const TEST_EMAIL = '%@test.dev'

function fail(message) {
  process.stderr.write(`${message}\n`)
  process.exit(1)
}

const [since, flag, ...emails] = process.argv.slice(2)

if (!since || Number.isNaN(Date.parse(since))) fail('Date de début de session attendue (ISO 8601).')
if (flag !== undefined && (flag !== '--delete' || emails.length === 0)) {
  fail('Usage : <début ISO> [--delete <email...>]')
}

const databaseUrl = existsSync(ENV_FILE)
  ? parseEnv(readFileSync(ENV_FILE, 'utf8')).DATABASE_URL
  : undefined

if (!databaseUrl) fail(`DATABASE_URL est absente de ${ENV_FILE}.`)

const client = new pg.Client({ connectionString: databaseUrl })
const startedAt = new Date(since).toISOString()

try {
  await client.connect()

  const { rows } = flag
    ? await client.query(
        `DELETE FROM "user" WHERE email LIKE $1 AND "createdAt" >= $2::timestamp AND email = ANY($3)
         RETURNING email`,
        [TEST_EMAIL, startedAt, emails],
      )
    : await client.query(
        `SELECT email FROM "user" WHERE email LIKE $1 AND "createdAt" >= $2::timestamp
         ORDER BY "createdAt"`,
        [TEST_EMAIL, startedAt],
      )

  for (const { email } of rows) process.stdout.write(`${email}\n`)
  process.stdout.write(`${rows.length} compte(s) ${flag ? 'supprimé(s)' : 'de test'}.\n`)
} catch (error) {
  process.stderr.write(`Base de DEV : ${error.message}\n`)
  process.exitCode = 1
} finally {
  await client.end()
}
