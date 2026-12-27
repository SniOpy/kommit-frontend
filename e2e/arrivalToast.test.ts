import { expect, test } from '@playwright/test'
import { createAccount, signInThroughUi } from './support/auth'

const toast = 'Content de te revoir Marc'

test('SM-15 : pas de toast après un rechargement', async ({ page, request }) => {
  const account = await createAccount(request, 'Marc')
  await signInThroughUi(page, account.email, account.password)
  await expect(page.getByText(toast)).toBeVisible()

  await page.reload()

  await expect(page.getByRole('heading', { name: "Qu'as-tu fait de beau aujourd'hui, Marc ?" })).toBeVisible()
  await expect(page.getByText(toast)).toHaveCount(0)
})

test('SM-16 : pas de toast après un « retour » navigateur', async ({ page, request }) => {
  const account = await createAccount(request, 'Marc')
  await signInThroughUi(page, account.email, account.password)
  await expect(page.getByText(toast)).toBeVisible()
  await page.getByRole('button', { name: 'Close toast' }).click()
  await expect(page.getByText(toast)).toHaveCount(0)

  await page.goBack()
  await expect(page.getByText(toast)).toHaveCount(0)
  await page.goForward()

  await expect(page).toHaveURL('/')
  await expect(page.getByRole('heading', { name: "Qu'as-tu fait de beau aujourd'hui, Marc ?" })).toBeVisible()
  await expect(page.getByText(toast)).toHaveCount(0)
})

test('SM-17 : pas de toast à l’ouverture directe avec session persistée', async ({ page, context, request }) => {
  const account = await createAccount(request, 'Marc')
  await signInThroughUi(page, account.email, account.password)
  await expect(page.getByRole('heading', { name: "Qu'as-tu fait de beau aujourd'hui, Marc ?" })).toBeVisible()
  await page.close()

  const newTab = await context.newPage()
  await newTab.goto('/')

  await expect(newTab.getByRole('heading', { name: "Qu'as-tu fait de beau aujourd'hui, Marc ?" })).toBeVisible()
  await expect(newTab.getByText(toast)).toHaveCount(0)
})
