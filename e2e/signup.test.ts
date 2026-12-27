import { expect, test } from '@playwright/test'
import { createAccount, fillSignup, password, uniqueEmail } from './support/auth'

const slowDownMs = 1500

test('SM-20 : erreurs de format à la soumission, puis mises à jour à la saisie', async ({ page }) => {
  await page.goto('/signup')
  const emailError = "L'email n'est pas valide."
  const passwordError = 'Le mot de passe doit contenir au moins 8 caractères.'

  await fillSignup(page, 'Marc', 'marc@test', 'abc')
  await expect(page.getByText(emailError)).toHaveCount(0)
  await expect(page.getByText(passwordError)).toHaveCount(0)
  await page.getByRole('button', { name: 'Créer un compte' }).click()

  await expect(page.getByText(emailError)).toBeVisible()
  await expect(page.getByText(passwordError)).toBeVisible()
  await expect(page.getByLabel('Email')).toHaveAttribute('aria-invalid', 'true')
  await expect(page.getByLabel('Mot de passe')).toHaveAttribute('aria-invalid', 'true')
  await expect(page).toHaveURL('/signup')

  await page.getByLabel('Mot de passe').fill('motdepa')
  await expect(page.getByText(passwordError)).toBeVisible()
  await page.getByLabel('Mot de passe').pressSequentially('s')
  await expect(page.getByText(passwordError)).toHaveCount(0)
  await expect(page.getByText(emailError)).toBeVisible()
  await expect(page).toHaveURL('/signup')
})

test("SM-7 : état de chargement du bouton au signup", async ({ page }) => {
  await page.route('**/api/auth/sign-up/email', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, slowDownMs))
    await route.continue()
  })
  await page.goto('/signup')
  await fillSignup(page, 'Léa', uniqueEmail('lea'), password)

  await page.getByRole('button', { name: 'Créer un compte' }).click()

  const pendingButton = page.getByRole('button', { name: 'Création du compte en cours' })
  await expect(pendingButton).toBeDisabled()
  await expect(page.getByText('Créer un compte', { exact: true })).toHaveCount(0)
  await expect(page).toHaveURL('/')
})

test('SM-9 : email déjà pris, message sous le champ Email', async ({ page, request }) => {
  const account = await createAccount(request, 'Marc')
  await page.goto('/signup')
  await fillSignup(page, 'Marc', account.email, password)

  await page.getByRole('button', { name: 'Créer un compte' }).click()

  const message = 'Un compte avec cet email existe déjà'
  await expect(page.getByText(message)).toBeVisible()
  await expect(page.getByLabel('Email')).toHaveAccessibleDescription(message)
  await expect(page.getByRole('alert')).toHaveCount(0)
  await expect(page).toHaveURL('/signup')
})

test('SM-11 : signup réussi, retour à l’accueil connecté', async ({ page }) => {
  await page.goto('/signup')
  await fillSignup(page, 'Léa', uniqueEmail('lea'), password)

  await page.getByRole('button', { name: 'Créer un compte' }).click()

  await expect(page).toHaveURL('/')
  await expect(page.getByRole('heading', { name: "Qu'as-tu fait de beau aujourd'hui, Léa ?" })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Se déconnecter' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Se connecter' })).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'Créer un compte' })).toHaveCount(0)
})

test('SM-13 : toast de bienvenue après un signup', async ({ page }) => {
  await page.goto('/signup')
  await fillSignup(page, 'Léa', uniqueEmail('lea'), password)

  await page.getByRole('button', { name: 'Créer un compte' }).click()

  await expect(page).toHaveURL('/')
  await expect(page.getByText('Bienvenue Léa, ton compte est créé.')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Close toast' })).toBeVisible()
})
