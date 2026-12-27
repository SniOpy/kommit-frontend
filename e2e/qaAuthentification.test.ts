import { expect, test } from '@playwright/test'
import { apiUrl, createAccount, fillSignin, fillSignup, password, signInThroughUi, uniqueEmail } from './support/auth'

test('KOM-07 RM2 : le corps de l’accueil connecté affiche la question avec le prénom', async ({ page, request }) => {
  const account = await createAccount(request, 'Marc')

  await signInThroughUi(page, account.email, account.password)

  await expect(page.getByText(/Qu['’]as-tu fait de beau aujourd['’]hui, Marc\s*\?/)).toBeVisible()
})

test('KOM-07 RM15 : « ViDev » ouvre la chaîne YouTube dans un nouvel onglet', async ({ page }) => {
  await page.goto('/')
  const link = page.getByRole('contentinfo').getByRole('link', { name: 'ViDev' })

  await expect(link).toHaveAttribute('href', 'https://www.youtube.com/@videv9858', { timeout: 3000 })
  await expect(link).toHaveAttribute('target', '_blank')
})

test('KOM-07 RM4 : toast « Content de te revoir {prénom}. » après un signin', async ({ page, request }) => {
  const account = await createAccount(request, 'Marc')

  await signInThroughUi(page, account.email, account.password)

  await expect(page.getByText(/^Content de te revoir\s+Marc\.$/)).toBeVisible()
})

test('KOM-07 RM32 : « Me connecter » grisé tant que les champs sont vides', async ({ page }) => {
  await page.goto('/signin')
  const button = page.getByRole('button', { name: 'Me connecter' })

  await expect(button).toBeDisabled()
  await page.getByLabel('Email').fill('marc@test.dev')
  await expect(button).toBeDisabled()
  await page.getByLabel('Mot de passe').fill('x')
  await expect(button).toBeEnabled()
})

test('KOM-07 RM33 : « Créer un compte » grisé tant qu’un champ requis est vide', async ({ page }) => {
  await page.goto('/signup')
  const button = page.getByRole('button', { name: 'Créer un compte' })

  await expect(button).toBeDisabled()
  await fillSignup(page, '   ', 'marc@test.dev', password)
  await expect(button).toBeDisabled()
  await fillSignup(page, 'Marc', '', password)
  await expect(button).toBeDisabled()
  await fillSignup(page, 'Marc', 'marc@test.dev', '')
  await expect(button).toBeDisabled()
  await fillSignup(page, 'Marc', 'marc@test.dev', password)
  await expect(button).toBeEnabled()
})

test('KOM-07 RM10 : au signin, aucun format n’est vérifié', async ({ page }) => {
  await page.goto('/signin')
  await fillSignin(page, 'pas-un-email', 'x')
  const signinRequest = page.waitForRequest(`${apiUrl}/api/auth/sign-in/email`)

  await page.getByRole('button', { name: 'Me connecter' }).click()

  await signinRequest
  await expect(page.getByText("L'email n'est pas valide.")).toHaveCount(0)
})

test('KOM-06 RM13 : email inconnu, même message générique', async ({ page }) => {
  await page.goto('/signin')
  await fillSignin(page, uniqueEmail('inconnu'), password)

  await page.getByRole('button', { name: 'Me connecter' }).click()

  await expect(page.getByRole('alert')).toHaveText('Email ou mot de passe incorrect.')
})

test('KOM-06 RM10 : mot de passe de 129 caractères refusé', async ({ page }) => {
  await page.goto('/signup')
  await fillSignup(page, 'Marc', uniqueEmail('long'), 'a'.repeat(129))
  const signup = page.waitForResponse(`${apiUrl}/api/auth/sign-up/email`, { timeout: 8000 }).catch(() => null)

  await page.getByRole('button', { name: 'Créer un compte' }).click()

  const response = await signup
  expect(response?.ok() ?? false).toBe(false)
  await expect(page).toHaveURL('/signup')
})

test('KOM-06 RM21 : unicité de l’email insensible à la casse et aux espaces', async ({ page, request }) => {
  const account = await createAccount(request, 'Marc')
  await page.goto('/signup')
  await fillSignup(page, 'Marc', `  ${account.email.toUpperCase()}  `, password)

  await page.getByRole('button', { name: 'Créer un compte' }).click()

  await expect(page.getByText('Un compte avec cet email existe déjà')).toBeVisible()
  await expect(page).toHaveURL('/signup')
})
