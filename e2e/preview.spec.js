const { test, expect } = require('@playwright/test')
const { mockApi } = require('./mockApi')

const DEVICES = [
  { name: 'phone', label: 'Phone', width: 390, height: 844 },
  { name: 'tablet', label: 'Tablet', width: 768, height: 1024 }
]

// Tall enough that the frame is not clipped to the available height.
test.use({ viewport: { width: 1440, height: 1600 } })

test.beforeEach(async ({ page }) => {
  await mockApi(page)
  await page.goto('/preview/3/')
  await expect(page.locator('iframe')).toBeVisible()
})

const modeButton = (page, name) => page.getByRole('button', { name, exact: true })

for (const { name, label, width, height } of DEVICES) {
  test(`${name} mode renders at ${width}x${height} without horizontal overflow`, async ({ page }) => {
    await modeButton(page, label).click()
    await expect(modeButton(page, label)).toHaveAttribute('aria-pressed', 'true')
    const frame = page.frameLocator('iframe')
    await expect(frame.locator('#w')).toHaveText(String(width))
    const box = await page.locator('iframe').boundingBox()
    expect([box.width, box.height]).toEqual([width, height])
    const scrollWidth = await frame.locator('html').evaluate(el => el.scrollWidth)
    expect(scrollWidth).toBeLessThanOrEqual(width)
  })
}

test('desktop mode fills the available width', async ({ page }) => {
  await modeButton(page, 'Phone').click()
  await modeButton(page, 'Desktop').click()
  await expect(modeButton(page, 'Desktop')).toHaveAttribute('aria-pressed', 'true')
  const box = await page.locator('iframe').boundingBox()
  const container = await page.locator('iframe').evaluate(el => el.parentElement.clientWidth)
  expect(box.width).toBeCloseTo(container, 0)
  expect(box.width).toBeGreaterThan(1000)
})

test('the width can be switched with the keyboard only', async ({ page }) => {
  await modeButton(page, 'Desktop').focus()
  await page.keyboard.press('Tab')
  await expect(modeButton(page, 'Tablet')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(modeButton(page, 'Tablet')).toHaveAttribute('aria-pressed', 'true')
  await page.keyboard.press('Tab')
  await expect(modeButton(page, 'Phone')).toBeFocused()
  await page.keyboard.press('Space')
  await page.keyboard.press('Space')
  await expect(modeButton(page, 'Phone')).toHaveAttribute('aria-pressed', 'true')
  await expect(modeButton(page, 'Tablet')).toHaveAttribute('aria-pressed', 'false')
})

test('the previewed page runs apart from the editor', async ({ page }) => {
  await page.evaluate(() => { document.cookie = 'chakra_csrftoken=editor-token; path=/' })
  const frame = page.frameLocator('iframe')
  await expect(frame.locator('#w')).not.toBeEmpty()
  const seen = await frame.locator('html').evaluate(() => {
    const attempt = read => {
      try {
        return String(read())
      } catch (err) {
        return err.name
      }
    }
    return {
      origin: window.origin,
      cookie: attempt(() => document.cookie),
      parentTitle: attempt(() => window.parent.document.title),
      topTitle: attempt(() => window.top.document.title)
    }
  })
  expect(seen).toEqual({
    origin: 'null',
    cookie: 'SecurityError',
    parentTitle: 'SecurityError',
    topTitle: 'SecurityError'
  })
  await expect(page.locator('iframe')).toHaveAttribute('sandbox', 'allow-scripts')
})
