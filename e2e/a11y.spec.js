const { test, expect } = require('@playwright/test')
const { mockApi } = require('./mockApi')
const { checkA11y } = require('./axe')

test.use({ viewport: { width: 1440, height: 1200 } })

test('the login page has no new accessibility violations', async ({ page }) => {
  await mockApi(page, { loggedIn: false })
  await page.goto('/login/')
  await expect(page.getByRole('button', { name: 'Login with Channel-i' })).toBeVisible()
  await checkA11y(page)
})

test('the home page has no new accessibility violations', async ({ page }) => {
  await mockApi(page)
  await page.goto('/home/1/')
  await expect(page.getByText('Alpha Landing')).toBeVisible()
  await checkA11y(page)
})

test('an open dialog has no new accessibility violations', async ({ page }) => {
  await mockApi(page)
  await page.route('**/chakra_auth/whoami/', route =>
    route.fulfill({ json: { id: 1, is_chakra_admin: true, is_josh_user: false } })
  )
  await page.goto('/home/1/')
  await page.getByRole('button', { name: 'Add', exact: true }).click()
  await page.getByRole('menuitem', { name: 'Add New Node' }).click()
  await expect(page.getByRole('dialog', { name: 'Add new Node:' })).toBeVisible()
  await checkA11y(page)
})

test('the menu editor has no new accessibility violations', async ({ page }) => {
  await mockApi(page)
  await page.goto('/menu/')
  for (const [index, option] of ['ICED', 'Main menu tabs'].entries()) {
    await page.locator('.MuiSelect-select').nth(index).click()
    await page.getByRole('option', { name: option, exact: true }).click()
  }
  await expect(page.locator('[id="Dam Chat"]')).toBeVisible()
  await checkA11y(page)
})

test('the preview page has no new accessibility violations', async ({ page }) => {
  await mockApi(page)
  await page.goto('/preview/3/')
  await expect(page.locator('iframe')).toBeVisible()
  await expect(page.getByText('Alpha Landing')).toBeVisible()
  await checkA11y(page)
})
