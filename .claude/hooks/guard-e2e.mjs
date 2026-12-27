// Pendant le QA, refuse toute modification des tests e2e existants (RM5), subagents compris.
//   UserPromptSubmit : `/run-qa` photographie les fichiers à protéger et la session.
//   PreToolUse : refuse les écritures sur ces fichiers pour cette session.
import { existsSync, readdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, relative, resolve } from 'node:path'
import process from 'node:process'

const input = JSON.parse(readFileSync(0, 'utf8'))
const root = realpathSync(process.env.CLAUDE_PROJECT_DIR ?? input.cwd)
const GUARD_FILE = '.claude/qa-guard.json'
// Sans ces fichiers, le garde-fou ou les tests se contournent sans toucher à e2e/.
const ALSO_PROTECTED = [
  'playwright.config.ts',
  '.claude/settings.json',
  '.claude/hooks/guard-e2e.mjs',
  GUARD_FILE,
]
const E2E_RUN = /^\s*pnpm test:e2e:qa:[\w:]+[^;&|<>`$\n]*$/
const RISKY_COMMAND =
  /(^|[\s'"=/])e2e(\/|\s|['"]|$)|playwright\.config|qa-guard|guard-e2e|\.claude\/settings|\bgit\s+(checkout|restore|reset|stash|apply|clean|rm|mv)\b|\s--(fix|write)\b/

function deny(reason) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'PreToolUse',
        permissionDecision: 'deny',
        permissionDecisionReason: `Garde-fou du QA (RM5) : ${reason}`,
      },
    }),
  )
}

function listE2eFiles() {
  return readdirSync(join(root, 'e2e'), { recursive: true, withFileTypes: true })
    .filter((entry) => !entry.isDirectory())
    .map((entry) => relative(root, join(entry.parentPath, entry.name)))
}

// Résout les liens symboliques, y compris quand le fichier n'existe pas encore.
function realPath(path) {
  if (existsSync(path)) return realpathSync(path)
  return path === dirname(path) ? path : join(realPath(dirname(path)), basename(path))
}

function readGuard() {
  const path = join(root, GUARD_FILE)
  return existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : null
}

if (input.hook_event_name === 'UserPromptSubmit') {
  if (/^\s*\/run-qa\b/.test(input.prompt ?? '')) {
    // Relancer /run-qa garde la 1re photo : les tests créés entre-temps restent corrigeables.
    if (readGuard()?.sessionId !== input.session_id) {
      const guard = { sessionId: input.session_id, files: [...listE2eFiles(), ...ALSO_PROTECTED] }
      writeFileSync(join(root, GUARD_FILE), `${JSON.stringify(guard, null, 2)}\n`)
    }
  }
} else {
  const guard = readGuard()
  if (guard?.sessionId === input.session_id) {
    const { tool_name: tool, tool_input: toolInput } = input
    const target = toolInput.file_path ?? toolInput.notebook_path

    if (tool === 'Bash') {
      if (!E2E_RUN.test(toolInput.command) && RISKY_COMMAND.test(toolInput.command)) {
        deny(
          'cette commande peut modifier un test existant. Lancer les e2e avec `pnpm test:e2e:qa:*` seul, lire avec Read, écrire un nouveau test avec Write.',
        )
      }
    } else if (target) {
      const path = relative(root, realPath(resolve(input.cwd, target)))
      if (guard.files.includes(path)) {
        deny(`${path} existait avant le QA. Ne pas le modifier : le signaler à l'utilisateur.`)
      }
    }
  }
}
