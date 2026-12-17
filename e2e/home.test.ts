import { expect, test } from '@playwright/test'
import { createAccount, signInThroughUi } from './support/auth'

test('SM-1 : accueil visiteur non connecté', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: 'Prêt(e) pour ton daily standup ?' })).toBeVisible()
  await expect(page.getByText('Track tes résultats pour que les jours ne se ressemblent pas.')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Se connecter' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Créer un compte' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Se déconnecter' })).toHaveCount(0)
})

test("SM-2 : titre personnalisé une fois connecté", async ({ page, request }) => {
  const account = await createAccount(request, 'Marc')

  await signInThroughUi(page, account.email, account.password)

  await expect(page).toHaveURL('/')
  await expect(page.getByRole('heading', { name: "Quoi de neuf aujourd'hui, Marc ?" })).toBeVisible()
  await expect(page.getByText('Renseigne ton daily du jour ci-dessous.')).toBeVisible()
})

test('SM-3 : le lien Soufiane ouvre le portfolio dans un nouvel onglet', async ({ page }) => {
  await page.goto('/')

  const popupPromise = page.waitForEvent('popup')
  await page.getByRole('link', { name: 'Soufiane' }).click()
  const popup = await popupPromise

  await expect(popup).toHaveURL('https://soufiane.madapes-agency.com/')
  await expect(page).toHaveURL('/')
})
