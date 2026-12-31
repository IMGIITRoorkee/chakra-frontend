const { test, expect } = require('@playwright/test')
const { mockApi } = require('./mockApi')

test('logged-out visitor sees the login page', async ({ page }) => {
  const errors = []
  page.on('pageerror', e => errors.push(e))
  await mockApi(page, { loggedIn: false })
  await page.goto('/login/')
  await expect(page.getByText('Welcome To Chakra!')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Login with Channel-i' })).toBeVisible()
  expect(errors).toEqual([])
})

test('a logged-out visitor opening the menu editor is sent to the login page', async ({ page }) => {
  await mockApi(page, { loggedIn: false })
  await page.goto('/menu/')
  await page.waitForURL('**/login/')
  await expect(page.getByRole('button', { name: 'Login with Channel-i' })).toBeVisible()
})

test('a logged-out visitor opening the file manager is sent to the login page', async ({ page }) => {
  await mockApi(page, { loggedIn: false })
  await page.goto('/fman/')
  await page.waitForURL('**/login/')
  await expect(page.getByRole('button', { name: 'Login with Channel-i' })).toBeVisible()
})

test('login page has no horizontal overflow at 390px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await mockApi(page, { loggedIn: false })
  await page.goto('/login/')
  await expect(page.getByRole('button', { name: 'Login with Channel-i' })).toBeVisible()
  const { scrollWidth, innerWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth
  }))
  expect(scrollWidth).toBeLessThanOrEqual(innerWidth)
})