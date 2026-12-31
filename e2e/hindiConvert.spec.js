const { test, expect } = require('@playwright/test')
const { mockApi } = require('./mockApi')

const WARNING =
  'A Hindi version already exists. Converting again will override it. All changes made in the Hindi version will be lost. Do you want to continue?'
const STARTED = { json: { msg: 'Page Conversion Initiated' } }
const EXISTS = { status: 409, json: { msg: 'A Hindi version of this page already exists.' } }

test.use({ viewport: { width: 1440, height: 1200 } })

const convertButton = page => page.getByRole('button', { name: 'Convert to Hindi' })
const toast = page => page.locator('.MuiAlert-root')
const dialog = page => page.getByRole('dialog', { name: 'Overwrite Hindi version' })

// Answers the conversion requests in order and returns their bodies.
async function openEditor (page, answers) {
  const bodies = []
  await mockApi(page)
  await page.route('**/generator/xml_pages/10/convert_hindi/', async route => {
    bodies.push(route.request().postDataJSON())
    const answer = await answers[bodies.length - 1]
    return answer === 'offline' ? route.abort() : route.fulfill(answer)
  })
  await page.goto('/edit/10/')
  await expect(page.getByText('Welcome (FullWidthContainer)')).toBeVisible()
  return bodies
}

test('a first conversion starts without a warning', async ({ page }) => {
  const bodies = await openEditor(page, [STARTED])

  await convertButton(page).click()

  await expect(toast(page)).toHaveText('Page Conversion Initiated')
  await expect(dialog(page)).toBeHidden()
  expect(bodies).toEqual([null])
})

test('cancelling the warning sends nothing and returns the focus', async ({ page }) => {
  const bodies = await openEditor(page, [EXISTS, EXISTS])

  for (const close of [
    () => dialog(page).getByRole('button', { name: 'Cancel' }).click(),
    () => page.keyboard.press('Escape')
  ]) {
    await convertButton(page).focus()
    await page.keyboard.press('Enter')
    await expect(dialog(page)).toContainText(WARNING)
    await close()
    await expect(dialog(page)).toBeHidden()
    await expect(convertButton(page)).toBeFocused()
  }

  await expect(toast(page)).toBeHidden()
  expect(bodies).toEqual([null, null])
})

test('confirming converts once with force_overwrite', async ({ page }) => {
  let answer
  const bodies = await openEditor(page, [EXISTS, new Promise(resolve => { answer = resolve })])

  await convertButton(page).click()
  const overwrite = dialog(page).getByRole('button', { name: 'Overwrite' })
  await overwrite.focus()
  await page.keyboard.press('Enter')
  await expect(overwrite).toBeDisabled()
  await page.keyboard.press('Escape')
  await expect(dialog(page)).toBeVisible()
  answer(STARTED)

  await expect(toast(page)).toHaveText('Page Conversion Initiated')
  await expect(dialog(page)).toBeHidden()
  expect(bodies).toEqual([null, { force_overwrite: true }])
})

for (const [name, failure, message] of [
  ['an error', { status: 400, json: { msg: 'Error reading xml file' } }, 'Error reading xml file'],
  ['a lost connection', 'offline', 'Page conversion failed']
]) {
  test(`${name} shows a message, before and after the warning`, async ({ page }) => {
    await openEditor(page, [failure, EXISTS, failure])

    await convertButton(page).click()
    await expect(toast(page)).toHaveText(message)
    await toast(page).getByRole('button', { name: 'Close' }).click()
    await expect(toast(page)).toBeHidden()

    await convertButton(page).click()
    await dialog(page).getByRole('button', { name: 'Overwrite' }).click()
    await expect(toast(page)).toHaveText(message)
    await expect(dialog(page)).toBeHidden()
  })
}
