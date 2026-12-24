const { test, expect } = require('@playwright/test')
const { mockApi } = require('./mockApi')
const fixture = require('./fixtures/editPage')

const alpha = '**/api/generator/xml_pages/10/'
const beta = '**/api/generator/xml_pages/11/'
const betaPage = structuredClone(fixture)
betaPage.json.children[1].children[2].children[0].children[0].innerText = 'Beta heading'

test.beforeEach(async ({ page }) => {
  await mockApi(page)
  await page.route(beta, route => route.fulfill({ json: betaPage }))
  await page.goto('/home/1/')
})

async function openAlpha (page) {
  await page.locator('a[href="/edit/10/"]').click()
}

async function openBeta (page) {
  await page.goBack()
  await page.getByRole('link', { name: 'Beta' }).click()
  await page.locator('a[href="/edit/11/"]').click()
}

async function selectIframe (page) {
  await page.getByRole('button', { name: /^Expand / }).first().click()
  await page.getByRole('button', { name: 'Iframe', exact: true }).click()
  await expect(page.locator('textarea[name="title"]')).toHaveValue('Campus Map')
}

test('a failed page switch hides the old editor and retry saves only the new page', async ({ page }) => {
  await openAlpha(page)
  await selectIframe(page)
  await page.route(beta, route => route.fulfill({ status: 500, json: {} }), { times: 1 })
  await openBeta(page)
  await expect(page.getByText('Could not load this page.')).toBeVisible()
  await expect(page.getByText('Page Index')).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Save Item' })).toHaveCount(0)
  await page.getByRole('button', { name: 'Retry' }).click()
  await selectIframe(page)
  await page.locator('textarea[name="title"]').fill('Beta map')
  const saved = page.waitForRequest(req => req.method() === 'PUT')
  await page.getByRole('button', { name: 'Save Item' }).click()
  const request = await saved
  expect(new URL(request.url()).pathname).toBe('/api/generator/xml_pages/11/')
  const expected = structuredClone(betaPage.json)
  expected.children[1].children[2].children[1].title = 'Beta map'
  expect(request.postDataJSON().page_data).toEqual(expected)
})

for (const method of ['GET', 'PUT']) {
  test(`a late ${method} cannot replace a newly loaded page or block its editor`, async ({ page }) => {
    if (method === 'PUT') {
      await openAlpha(page)
      await selectIframe(page)
    }
    const gate = Promise.withResolvers()
    await page.route(alpha, async route => {
      await gate.promise
      await route.fulfill({ json: fixture })
    })
    const response = page.waitForResponse(alpha)
    if (method === 'GET') {
      await openAlpha(page)
      await expect(page.getByText('Loading page...')).toBeVisible()
    } else {
      await page.getByRole('button', { name: 'Save Item' }).click()
      await expect(page.getByText('Saving…')).toBeVisible()
    }
    await openBeta(page)
    await expect(page.getByText('Beta heading (FullWidthContainer)')).toBeVisible()
    await expect(page.getByText('Saving…')).toBeHidden()
    gate.resolve()
    await response
    await selectIframe(page)
    await expect(page.getByText('Beta heading (TitleBar)')).toBeVisible()
  })
}
