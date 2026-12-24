const { test, expect } = require('@playwright/test')
const { mockApi } = require('./mockApi')

const FOLDERS = [{ id: 1, path: '/Alpha' }, { id: 5, path: '/Beta' }]

const toast = page => page.locator('.MuiAlert-root')
const publishButton = page => page.getByRole('button', { name: 'Publish', exact: true })

// `states` has the poll_state answer of each folder and can be changed while the test runs.
async function openDashboard (page, states) {
  await mockApi(page)
  await page.route('**/user_permissions/get_all_folders/', route => route.fulfill({ json: FOLDERS }))
  await page.route('**/generator/poll_state?*', route => {
    const state = states[new URL(route.request().url()).searchParams.get('folder_id')]
    return state ? route.fulfill({ json: state }) : route.fulfill({ status: 400, json: {} })
  })
  await page.goto('/home/1/')
}

async function openDialog (page) {
  await page.getByRole('button', { name: 'Publish All' }).click()
  await expect(page.getByRole('dialog', { name: 'Publish Pages:' })).toBeVisible()
}

async function chooseFolder (page, name) {
  await page.getByRole('textbox', { name: 'Folder' }).fill(name)
  await page.getByRole('option', { name: `/${name}` }).click()
}

async function chooseType (page) {
  await page.getByRole('button', { name: 'Select type of publish' }).click()
  await page.getByRole('option', { name: 'Publish with draft' }).click()
}

for (const [name, answer, message] of [
  ['one failed page', { published: 1, skipped: 0, failed: 1, failed_pages: [{ id: 7, title: 'bad' }] }, '1 page failed to publish in the last run'],
  ['two failed pages', { published: 0, skipped: 0, failed: 2, failed_pages: [] }, '2 pages failed to publish in the last run'],
  ['a crash without counts', {}, 'The last publish of this folder failed']
]) {
  test(`a folder can be published again after ${name}`, async ({ page }) => {
    const states = { 1: { msg: 'PENDING' } }
    await openDashboard(page, states)
    await openDialog(page)
    await chooseType(page)
    await chooseFolder(page, 'Alpha')
    await expect(toast(page)).toHaveText('Publishing of this folder is already in progress')
    await expect(publishButton(page)).toBeDisabled()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toBeHidden()

    states[1] = { msg: 'FAILURE', ...answer }
    await openDialog(page)
    await expect(toast(page)).toHaveText(message)
    await expect(publishButton(page)).toBeEnabled()
  })
}

test('a finished publish shows no message and can be repeated', async ({ page }) => {
  await openDashboard(page, { 1: { msg: 'SUCCESS' } })
  await openDialog(page)
  await chooseType(page)
  await chooseFolder(page, 'Alpha')
  await expect(publishButton(page)).toBeEnabled()
  await expect(toast(page)).toBeHidden()
})

test('a folder whose state cannot be read is not held back by another folder', async ({ page }) => {
  await openDashboard(page, { 1: { msg: 'PENDING' } })
  await openDialog(page)
  await chooseType(page)
  await chooseFolder(page, 'Alpha')
  await expect(toast(page)).toHaveText('Publishing of this folder is already in progress')
  await expect(publishButton(page)).toBeDisabled()

  await chooseFolder(page, 'Beta')
  await expect(publishButton(page)).toBeEnabled()
})
