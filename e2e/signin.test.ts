import { expect, test } from '@playwright/test'
import { apiUrl, createAccount, fillSignin } from './support/auth'

const slowDownMs = 1500

test('SM-6 : état de chargement du bouton au signin', async ({ page, request }) => {
  const account = await createAccount(request, 'Marc')
  await page.route('**/api/auth/sign-in/email', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, slowDownMs))
    await route.continue()
  })
  await page.goto('/signin')
  await fillSignin(page, account.email, account.password)

  await page.getByRole('button', { name: 'Me connecter' }).click()

  await expect(page.getByRole('button', { name: 'Connexion en cours' })).toBeDisabled()
  await expect(page.getByText('Me connecter', { exact: true })).toHaveCount(0)
  await expect(page).toHaveURL('/')
})

test('SM-8 : un double-clic n’envoie qu’une requête de connexion', async ({ page, request }) => {
  const account = await createAccount(request, 'Marc')
  const signinRequests: string[] = []
  page.on('request', (req) => {
    if (req.method() === 'POST' && req.url() === `${apiUrl}/api/auth/sign-in/email`) signinRequests.push(req.url())
  })
  await page.goto('/signin')
  await fillSignin(page, account.email, account.password)

  await page.getByRole('button', { name: 'Me connecter' }).dblclick()

  await expect(page).toHaveURL('/')
  await expect(page.getByRole('button', { name: 'Se déconnecter' })).toBeVisible()
  expect(signinRequests).toHaveLength(1)
})

test('SM-10 : identifiants invalides, message générique en zone générale', async ({ page, request }) => {
  const account = await createAccount(request, 'Marc')
  await page.goto('/signin')
  await fillSignin(page, account.email, 'mauvaismotdepasse')

  await page.getByRole('button', { name: 'Me connecter' }).click()

  await expect(page.getByRole('alert')).toHaveText('Email ou mot de passe incorrect.')
  await expect(page.getByLabel('Email')).not.toHaveAttribute('aria-invalid', 'true')
  await expect(page.getByLabel('Mot de passe')).not.toHaveAttribute('aria-invalid', 'true')
  await expect(page).toHaveURL('/signin')
})

test('SM-12 : signin réussi, retour à l’accueil connecté', async ({ page, request }) => {
  const account = await createAccount(request, 'Marc')
  await page.goto('/signin')
  await fillSignin(page, account.email, account.password)

  await page.getByRole('button', { name: 'Me connecter' }).click()

  await expect(page).toHaveURL('/')
  await expect(page.getByRole('heading', { name: "Qu'as-tu fait de beau aujourd'hui, Marc ?" })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Se déconnecter' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Se connecter' })).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'Créer un compte' })).toHaveCount(0)
})

test('SM-14 : toast de retour après un signin', async ({ page, request }) => {
  const account = await createAccount(request, 'Marc')
  await page.goto('/signin')
  await fillSignin(page, account.email, account.password)

  await page.getByRole('button', { name: 'Me connecter' }).click()

  await expect(page).toHaveURL('/')
  await expect(page.getByText('Content de te revoir Marc.', { exact: true })).toBeVisible()
})
