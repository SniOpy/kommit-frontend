import { expect, test } from '@playwright/test'

test('SM-4 : « Créer un compte » mène à la page de signup', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('link', { name: 'Créer un compte' }).click()

  await expect(page).toHaveURL('/signup')
  await expect(page.getByRole('heading', { name: 'Créer un compte' })).toBeVisible()
  await expect(page.getByLabel('Prénom')).toBeVisible()
  await expect(page.getByLabel('Email')).toBeVisible()
  await expect(page.getByLabel('Mot de passe')).toBeVisible()
})

test('SM-5 : « Se connecter » mène à la page de signin', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('link', { name: 'Se connecter' }).click()

  await expect(page).toHaveURL('/signin')
  await expect(page.getByRole('heading', { name: 'Se connecter' })).toBeVisible()
  await expect(page.getByLabel('Email')).toBeVisible()
  await expect(page.getByLabel('Mot de passe')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Me connecter' })).toBeVisible()
})
