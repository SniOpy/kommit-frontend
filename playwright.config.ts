import { defineConfig, devices } from '@playwright/test'

const headed = process.env.HEADED === '1'

// Défini uniquement par les scripts `test:e2e:qa:*`.
const qaBaseUrl = process.env.QA_BASE_URL

// Le backend (http://localhost:3000) n'est pas démarré ici : il doit déjà tourner.
export default defineConfig({
  testDir: 'e2e',
  workers: headed ? 1 : undefined,
  reporter: 'list',
  use: {
    baseURL: qaBaseUrl ?? 'http://localhost:5173',
    headless: !headed,
    launchOptions: { slowMo: headed ? Number(process.env.SLOWMO ?? 800) : 0 },
    screenshot: qaBaseUrl ? 'on' : 'off',
  },
  projects: [
    {
      name: 'deterministic',
      testIgnore: /\.nondet\.test\.ts$/,
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'nondet',
      testMatch: /\.nondet\.test\.ts$/,
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: qaBaseUrl
    ? undefined
    : {
        command: 'pnpm dev --port 5173 --strictPort',
        url: 'http://localhost:5173',
        reuseExistingServer: true,
      },
})
