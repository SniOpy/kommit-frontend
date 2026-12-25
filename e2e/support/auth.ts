import type { APIRequestContext, Page } from '@playwright/test'

export const apiUrl = process.env.VITE_API_URL ?? 'http://localhost:3000'
const frontOrigin = process.env.QA_BASE_URL ?? 'http://localhost:5173'
export const password = 'motdepasse123'

export function uniqueEmail(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@test.dev`
}

// Crée un vrai compte via l'API, pour les scénarios qui exigent un compte préexistant.
export async function createAccount(request: APIRequestContext, name = 'Marc') {
  const email = uniqueEmail(name.toLowerCase())
  const response = await request.post(`${apiUrl}/api/auth/sign-up/email`, {
    data: { name, email, password },
    headers: { Origin: frontOrigin },
  })
  if (!response.ok()) throw new Error(`Création du compte impossible (HTTP ${response.status()})`)
  return { name, email, password }
}

export async function fillSignin(page: Page, email: string, pwd: string) {
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Mot de passe').fill(pwd)
}

export async function fillSignup(page: Page, name: string, email: string, pwd: string) {
  await page.getByLabel('Prénom').fill(name)
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Mot de passe').fill(pwd)
}

export async function signInThroughUi(page: Page, email: string, pwd: string) {
  await page.goto('/signin')
  await fillSignin(page, email, pwd)
  await page.getByRole('button', { name: 'Me connecter' }).click()
}
