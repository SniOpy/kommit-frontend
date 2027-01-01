import { expect, test } from '@playwright/test'
import { apiUrl, fillSignup, password, uniqueEmail } from './support/auth'

test('KOM-07 RM16 : un double-clic au signup n’envoie qu’une requête', async ({ page }) => {
  const signupRequests: string[] = []
  page.on('request', (req) => {
    if (req.method() === 'POST' && req.url() === `${apiUrl}/api/auth/sign-up/email`) signupRequests.push(req.url())
  })
  await page.goto('/signup')
  await fillSignup(page, 'Marc', uniqueEmail('double'), password)

  await page.getByRole('button', { name: 'Créer un compte' }).dblclick()

  await expect(page.getByRole('button', { name: 'Se déconnecter' })).toBeVisible()
  expect(signupRequests).toHaveLength(1)
})

test('KOM-07 RM24 : le toast de bienvenue ne réapparaît pas après un rechargement', async ({ page }) => {
  const toast = page.getByText('Bienvenue Marc, ton compte est créé.')
  await page.goto('/signup')
  await fillSignup(page, 'Marc', uniqueEmail('toast'), password)
  await page.getByRole('button', { name: 'Créer un compte' }).click()
  await expect(toast).toBeVisible()

  await page.reload()

  await expect(page.getByRole('heading', { name: "Qu'as-tu fait de beau aujourd'hui, Marc ?" })).toBeVisible()
  await expect(toast).toHaveCount(0)
})

test('KOM-06 RM10 : un mot de passe de 8 caractères est accepté', async ({ page }) => {
  await page.goto('/signup')
  await fillSignup(page, 'Marc', uniqueEmail('huit'), 'abcdefgh')

  await page.getByRole('button', { name: 'Créer un compte' }).click()

  await expect(page).toHaveURL('/')
  await expect(page.getByRole('button', { name: 'Se déconnecter' })).toBeVisible()
})
