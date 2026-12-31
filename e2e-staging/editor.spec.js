const { test, expect, api } = require('./staging')

const SOURCE = process.env.STAGING_SOURCE_PAGE || '7329'
const title = `zz e2e ${Date.now()}`
let pk

test.describe.configure({ mode: 'serial' })

test.beforeAll(async ({ baseURL }) => {
  const res = await (await api(baseURL)).post(`generator/xml_pages/${SOURCE}/duplicate_page/`, { title })
  expect(res.status(), 'duplicate the source page').toBe(201)
  pk = (await res.json()).duplicate_id
})

test.afterAll(async ({ baseURL }) => {
  if (!pk) return
  const call = await api(baseURL)
  for (const id of await call.hindiCopies(pk, title)) await call.delete(`generator/xml_pages/${id}/`)
  await call.delete(`generator/xml_pages/${pk}/`)
})

test('dashboard and file manager load for a logged-in editor', async ({ page }) => {
  await page.goto('/home/')
  await expect(page).toHaveURL(/\/home\/$/)
  await expect(page.getByRole('link', { name: 'Departments' })).toBeVisible()
  await page.goto('/fman/')
  await expect(page.getByText('Add and manage your hosted files')).toBeVisible()
})

test('the page opens in the editor', async ({ page }) => {
  await page.goto(`/edit/${pk}/`)
  await expect(page.getByText('Page Index')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Publish', exact: true })).toBeVisible()
})

test('an edited field is saved and survives a reload', async ({ page }) => {
  await page.goto(`/edit/${pk}/`)
  await page.getByRole('button', { name: 'FullWidthContainer', exact: true }).first().click()
  const field = page.locator('input[name="background-color"]')
  const next = (await field.inputValue()) === 'white' ? 'gradient-blue' : 'white'
  await field.fill(next)
  const saved = page.waitForResponse(r => r.url().includes(`/xml_pages/${pk}/`) && r.request().method() === 'PUT')
  await page.getByRole('button', { name: 'Save Item' }).click()
  expect((await saved).status()).toBe(200)
  await page.reload()
  await page.getByRole('button', { name: 'FullWidthContainer', exact: true }).first().click()
  await expect(page.locator('input[name="background-color"]')).toHaveValue(next)
})

for (const width of [390, 768, 1440]) {
  test(`preview renders with staging's component library at ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 900 })
    const broken = []
    page.on('response', r => r.url().includes('/library/') && r.status() >= 400 && broken.push(`${r.status()} ${r.url()}`))
    await page.goto(`/preview/${pk}/`, { waitUntil: 'networkidle' })
    await expect(page.locator('body')).not.toBeEmpty()
    expect(broken, 'library files load').toEqual([])
    await info.attach(`preview-${width}`, { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' })
  })
}

test('publishing shows success', async ({ page }) => {
  await page.goto(`/edit/${pk}/`)
  await page.getByRole('button', { name: 'Publish', exact: true }).click()
  await expect(page.getByText('Published Page successfully').first()).toBeVisible({ timeout: 60000 })
})

test('Convert to Hindi asks before overwriting an existing Hindi page', async ({ page, baseURL }) => {
  const call = await api(baseURL)
  expect((await call.post(`generator/xml_pages/${pk}/convert_hindi/`, {})).status()).toBe(200)
  await expect.poll(async () => (await call.post(`generator/xml_pages/${pk}/convert_hindi/`, {})).status(),
    { timeout: 150000, intervals: [5000] }).toBe(409)
  await page.goto(`/edit/${pk}/`)
  await page.getByRole('button', { name: 'Convert to Hindi', exact: true }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(page.getByRole('dialog')).toContainText(/Hindi/i)
  expect(await call.hindiCopies(pk, title)).toHaveLength(1)
})
