import { expect, test } from '@playwright/test'
import { createAccount, signInThroughUi } from './support/auth'

const visitorTitle = 'Prêt(e) pour ton daily standup ?'
const memberTitle = "Qu'as-tu fait de beau aujourd'hui, Marc ?"

test('SM-18 : déconnexion silencieuse', async ({ page, request }) => {
  const account = await createAccount(request, 'Marc')
  await signInThroughUi(page, account.email, account.password)
  await expect(page.getByRole('heading', { name: memberTitle })).toBeVisible()
  await page.getByRole('button', { name: 'Close toast' }).click()

  await page.getByRole('button', { name: 'Se déconnecter' }).click()

  await expect(page.getByRole('heading', { name: visitorTitle })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Se connecter' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Créer un compte' })).toBeVisible()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.getByText('Content de te revoir Marc')).toHaveCount(0)

  await page.reload()

  await expect(page.getByRole('heading', { name: visitorTitle })).toBeVisible()
})

test('SM-19 : session expirée silencieuse', async ({ page, context, request }) => {
  const account = await createAccount(request, 'Marc')
  await signInThroughUi(page, account.email, account.password)
  await expect(page.getByRole('heading', { name: memberTitle })).toBeVisible()
  await page.getByRole('button', { name: 'Close toast' }).click()

  await context.clearCookies({ name: /session_token/ })
  await page.reload()

  await expect(page.getByRole('heading', { name: visitorTitle })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Se connecter' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Créer un compte' })).toBeVisible()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.getByRole('alert')).toHaveCount(0)
  await expect(page.getByRole('status')).toHaveCount(0)
})
