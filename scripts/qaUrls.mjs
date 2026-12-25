// Affiche les seules URL de .env.qa, pour que /run-qa les connaisse sans lire le fichier.
import { existsSync, readFileSync } from 'node:fs'
import process from 'node:process'
import { parseEnv } from 'node:util'

const ENV_FILE = '.env.qa'
const URL_NAMES = ['QA_BASE_URL', 'VITE_API_URL']
const LOCAL_HOSTS = ['localhost', '127.0.0.1', '0.0.0.0', '[::1]']

function fail(message) {
  process.stderr.write(`${message}\n`)
  process.exit(1)
}

function isDeployedUrl(value) {
  const url = URL.parse(value ?? '')
  return url?.protocol === 'https:' && !LOCAL_HOSTS.includes(url.hostname)
}

if (!existsSync(ENV_FILE)) fail(`${ENV_FILE} est absent : le créer à partir de ${ENV_FILE}.example.`)

const env = parseEnv(readFileSync(ENV_FILE, 'utf8'))
const invalidNames = URL_NAMES.filter((name) => !isDeployedUrl(env[name]))

if (invalidNames.length > 0) {
  fail(`${ENV_FILE} : URL https déployée attendue pour ${invalidNames.join(' et ')}.`)
}

for (const name of URL_NAMES) process.stdout.write(`${name}=${env[name]}\n`)
