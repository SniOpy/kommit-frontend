import { expect, test, type Page } from '@playwright/test'
import { createAccount, fillSignin, fillSignup, password, uniqueEmail } from './support/auth'

const slowDownMs = 3000

function collectAuthPosts(page: Page): string[] {
  const posts: string[] = []
  page.on('request', (req) => {
    if (req.method() === 'POST' && req.url().includes('/api/auth/sign-')) posts.push(req.url())
  })
  return posts
}

async function delayRoute(page: Page, pattern: string) {
  await page.route(pattern, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, slowDownMs))
    await route.continue()
  })
}

async function expectSpinnerWithHiddenLabel(page: Page, label: string) {
  const button = page.getByRole('button', { name: label })
  await expect(button).toBeDisabled()
  await expect(button.locator('svg')).toBeVisible()
  const text = button.getByText(label)
  if ((await text.count()) > 0) {
    const box = await text.boundingBox()
    expect(box?.width ?? 0).toBeLessThanOrEqual(1)
  }
}

test('KOM-07 RM1 : « Se connecter » et « Créer un compte » sont dans le header', async ({ page }) => {
  await page.goto('/')
  const header = page.getByRole('banner')

  await expect(header.getByRole('link', { name: 'Se connecter' })).toBeVisible()
  await expect(header.getByRole('link', { name: 'Créer un compte' })).toBeVisible()
})

test('KOM-07 RM32 : avec un champ vide, la touche Entrée n’envoie aucune requête', async ({ page }) => {
  const posts = collectAuthPosts(page)
  await page.goto('/signin')
  await page.getByLabel('Email').fill('marc@test.dev')

  await page.getByLabel('Email').press('Enter')
  await page.waitForTimeout(1500)

  expect(posts).toHaveLength(0)
})

test('KOM-07 RM33 : avec un prénom d’espaces, la touche Entrée n’envoie aucune requête', async ({ page }) => {
  const posts = collectAuthPosts(page)
  await page.goto('/signup')
  await fillSignup(page, '   ', uniqueEmail('espaces'), password)

  await page.getByLabel('Mot de passe').press('Enter')
  await page.waitForTimeout(1500)

  expect(posts).toHaveLength(0)
})

test('KOM-07 RM17 : au signin, un spinner remplace le libellé, texte d’attente non visible', async ({ page, request }) => {
  const account = await createAccount(request, 'Marc')
  await delayRoute(page, '**/api/auth/sign-in/email')
  await page.goto('/signin')
  await fillSignin(page, account.email, account.password)

  await page.getByRole('button', { name: 'Me connecter' }).click()

  await expectSpinnerWithHiddenLabel(page, 'Connexion en cours')
})

test('KOM-07 RM17 : au signup, un spinner remplace le libellé, texte d’attente non visible', async ({ page }) => {
  await delayRoute(page, '**/api/auth/sign-up/email')
  await page.goto('/signup')
  await fillSignup(page, 'Marc', uniqueEmail('spinner'), password)

  await page.getByRole('button', { name: 'Créer un compte' }).click()

  await expectSpinnerWithHiddenLabel(page, 'Création du compte en cours')
})

test('KOM-06 RM18 : une panne affiche un message distinct des erreurs métier', async ({ page }) => {
  await page.route('**/api/auth/sign-in/email', (route) => route.abort('timedout'))
  await page.goto('/signin')
  await fillSignin(page, uniqueEmail('panne'), password)

  await page.getByRole('button', { name: 'Me connecter' }).click()

  await expect(page.getByRole('alert')).toBeVisible()
  await expect(page.getByRole('alert')).not.toHaveText('Email ou mot de passe incorrect.')
  await expect(page.getByRole('button', { name: 'Me connecter' })).toBeEnabled()
})
