const { test, expect } = require('@playwright/test')
const { mockApi } = require('./mockApi')

test.use({ viewport: { width: 1440, height: 1200 } })

test.beforeEach(async ({ page }) => {
  await mockApi(page)
  await page.goto('/edit/10/')
  await expect(page.getByText('Page Index')).toBeVisible()
  await expect(page.getByText('Welcome (FullWidthContainer)')).toBeVisible()
})

async function expandSection (page) {
  await page.getByRole('button', { name: 'Expand' }).first().click()
}

async function capturePutBody (page, action) {
  const [request] = await Promise.all([
    page.waitForRequest(req => req.method() === 'PUT' && req.url().includes('/generator/xml_pages/10/')),
    action()
  ])
  return request.postDataJSON().page_data
}

test('loads /edit/<id>/ and shows fixture components in Page Index', async ({ page }) => {
  await expect(page.getByText('Welcome (FullWidthContainer)')).toBeVisible()
  await expandSection(page)
  await expect(page.getByText('Welcome (TitleBar)')).toBeVisible()
  await expect(page.getByText('Iframe', { exact: true })).toBeVisible()
})

test('clicking a component in the tree opens its form on the right', async ({ page }) => {
  await expandSection(page)
  await page.getByText('Welcome (TitleBar)').click()
  await expect(page.getByText('Title Bar')).toBeVisible()
  await expect(page.locator('textarea[name="leftTitle"]')).toHaveValue('Welcome')
})

test('editing a text field and saving sends updated text in PUT body', async ({ page }) => {
  await expandSection(page)
  await page.getByText('Welcome (TitleBar)').click()
  await page.locator('textarea[name="leftTitle"]').fill('About Chakra')

  const saved = await capturePutBody(page, () =>
    page.getByRole('button', { name: 'Save Item' }).click()
  )
  const titleBar = saved.children[1].children[2].children[0]
  expect(titleBar.children[0].innerText).toBe('About Chakra')
})

test('adding a new section places it last before Footer in Body', async ({ page }) => {
  await page.getByRole('button', { name: 'Add New Section' }).click()
  await expect(page.getByRole('dialog', { name: 'Add new section:' })).toBeVisible()
  await page.locator('button[name="HalfWidthContainer"]').click()

  const saved = await capturePutBody(page, () =>
    page.getByRole('button', { name: 'Create new section' }).click()
  )
  const bodyChildren = saved.children[1].children
  expect(bodyChildren[bodyChildren.length - 1].label).toBe('Footer')
  expect(bodyChildren[bodyChildren.length - 2].label).toBe('HalfWidthContainer')
})

test('deleting a component through the confirm dialog removes it from PUT body', async ({ page }) => {
  await expandSection(page)
  await page.getByRole('button', { name: 'Delete Iframe' }).click()

  await expect(page.getByRole('heading', { name: 'Remove Iframe' })).toBeVisible()
  const saved = await capturePutBody(page, () =>
    page.getByRole('button', { name: 'Remove' }).click()
  )
  const sectionChildren = saved.children[1].children[2].children
  expect(sectionChildren.some(child => child.label === 'Iframe')).toBe(false)
})

test('Page Index tree can be selected and deleted with the keyboard', async ({ page }) => {
  const expandButton = page.getByRole('button', { name: 'Expand Welcome (FullWidthContainer)' })
  await expandButton.focus()
  await page.keyboard.press('Enter')

  const titleBarButton = page.getByRole('button', { name: 'Welcome (TitleBar)', exact: true })
  await titleBarButton.focus()
  await page.keyboard.press('Space')

  await expect(titleBarButton).toHaveAttribute('aria-current', 'true')
  await expect(page.locator('textarea[name="leftTitle"]')).toHaveValue('Welcome')

  const deleteButton = page.getByRole('button', { name: 'Delete Iframe' })
  await deleteButton.focus()
  await page.keyboard.press('Enter')

  await expect(page.getByRole('heading', { name: 'Remove Iframe' })).toBeVisible()
  const removeButton = page.getByRole('button', { name: 'Remove' })
  await removeButton.focus()
  await expect(removeButton).toBeFocused()
  const saved = await capturePutBody(page, () => removeButton.press('Enter'))
  const sectionChildren = saved.children[1].children[2].children
  expect(sectionChildren.some(child => child.label === 'Iframe')).toBe(false)
})

test('shows saving overlay while a delayed PUT is in flight', async ({ page }) => {
  await expandSection(page)
  await page.getByText('Welcome (TitleBar)').click()
  await page.locator('textarea[name="leftTitle"]').fill('Delayed Save')

  let releaseSave
  const saveGate = new Promise(resolve => {
    releaseSave = resolve
  })

  await page.route('**/api/generator/xml_pages/10/**', async route => {
    if (route.request().method() === 'PUT') {
      await saveGate
      return route.fulfill({
        json: { body_id: '2', json: route.request().postDataJSON().page_data }
      })
    }
    return route.fallback()
  })

  await page.getByRole('button', { name: 'Save Item' }).click()
  await expect(page.getByText('Saving…')).toBeVisible()

  releaseSave()
  await expect(page.getByText('Saving…')).toBeHidden()
})

test('typed text stays when something else in the editor changes', async ({ page }) => {
  let sendEnglishPage
  const englishPage = new Promise(resolve => { sendEnglishPage = resolve })
  await page.route(/\/generator\/xml_pages\/\d+\/eng\/?$/, async route => {
    await englishPage
    return route.fallback()
  })
  await page.reload()
  await expandSection(page)
  const iframe = page.getByRole('button', { name: 'Iframe', exact: true })
  const title = page.locator('textarea[name="title"]')
  await iframe.click()
  await title.fill('One')

  const arrived = page.waitForResponse(/\/xml_pages\/\d+\/eng/)
  sendEnglishPage()
  await (await arrived).finished()
  await title.press('End')
  await title.pressSequentially(' two')
  await expect(title).toHaveValue('One two')

  await iframe.click()
  await title.press('End')
  await title.pressSequentially(' three')
  await expect(title).toHaveValue('One two three')

  await page.getByRole('button', { name: 'Delete Welcome (TitleBar)' }).click()
  await capturePutBody(page, () => page.getByRole('button', { name: 'Remove' }).click())
  await expect(page.getByText('Welcome (TitleBar)')).toBeHidden()
  await expect(title).toHaveValue('One two three')

  const saved = await capturePutBody(page, () =>
    page.getByRole('button', { name: 'Save Item' }).click()
  )
  const children = saved.children[1].children[2].children
  expect(children.map(child => child.label)).toEqual(['Iframe'])
  expect(children[0].title).toBe('One two three')
})

test('selecting another component loads its own data', async ({ page }) => {
  await expandSection(page)
  await page.getByText('Welcome (TitleBar)').click()
  await page.locator('textarea[name="leftTitle"]').fill('Never saved')
  await page.getByRole('button', { name: 'Iframe', exact: true }).click()
  await expect(page.locator('textarea[name="title"]')).toHaveValue('Campus Map')
  await page.getByText('Welcome (TitleBar)').click()
  await expect(page.locator('textarea[name="leftTitle"]')).toHaveValue('Welcome')
})

async function rejectNextSave (page) {
  await page.route('**/api/generator/xml_pages/10/', route => {
    return route.fulfill({ status: 400, json: { msg: 'Could not save this change.' } })
  }, { times: 1 })
}

async function saveHeading (page) {
  await page.getByRole('button', { name: 'Welcome (TitleBar)', exact: true }).click()
  await page.locator('textarea[name="leftTitle"]').fill('Updated heading')
  const saved = await capturePutBody(page, () =>
    page.getByRole('button', { name: 'Save Item' }).click()
  )
  return saved.children[1].children
}

test('an unrelated save leaves an unsaved nested heading out of the request', async ({ page }) => {
  await expandSection(page)
  await page.getByText('Welcome (TitleBar)').click()
  await page.locator('textarea[name="leftTitle"]').fill('Never saved')
  await page.getByRole('button', { name: 'Iframe', exact: true }).click()
  await page.locator('textarea[name="title"]').fill('New map')
  const saved = await capturePutBody(page, () =>
    page.getByRole('button', { name: 'Save Item' }).click()
  )
  const [titleBar, iframe] = saved.children[1].children[2].children
  expect(iframe.title).toBe('New map')
  expect(titleBar.children[0].innerText).toBe('Welcome')
})

test('a rejected deletion stays out of the next component save', async ({ page }) => {
  await expandSection(page)
  await rejectNextSave(page)
  await page.getByRole('button', { name: 'Delete Iframe' }).click()
  await page.getByRole('button', { name: 'Remove' }).click()
  await expect(page.getByText('Could not save this change.')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Iframe', exact: true })).toBeVisible()
  const body = await saveHeading(page)
  expect(body[2].children[1]).toMatchObject({ id: '9', title: 'Campus Map' })
  expect(body[2].children[0].children[0].innerText).toBe('Updated heading')
})

test('retrying Save and add after a failure creates one sibling', async ({ page }) => {
  await expandSection(page)
  await page.getByRole('button', { name: 'Iframe', exact: true }).click()
  await page.locator('textarea[name="title"]').fill('Second map')
  await rejectNextSave(page)
  const add = page.getByRole('button', { name: 'Save and add new Item' })
  await add.click()
  await expect(page.getByText('Could not save this change.')).toBeVisible()
  await expect(page.locator('textarea[name="title"]')).toHaveValue('Second map')
  const saved = await capturePutBody(page, () => add.click())
  expect(saved.children[1].children[2].children.map(node => node.label))
    .toEqual(['TitleBar', 'Iframe', 'Iframe'])
})

test('a rejected new section is absent from the next save', async ({ page }) => {
  await expandSection(page)
  await rejectNextSave(page)
  await page.getByRole('button', { name: 'Add New Section' }).click()
  await page.getByRole('button', { name: 'Create new section' }).click()
  await expect(page.getByText('Could not save this change.')).toBeVisible()
  const body = await saveHeading(page)
  expect(body.map(node => node.label)).toEqual(['Header', 'Breadcrumb', 'FullWidthContainer', 'Footer'])
})

test('a rejected move restores the Page Index and the next save order', async ({ page }) => {
  await expandSection(page)
  await rejectNextSave(page)
  const title = page.getByRole('button', { name: 'Welcome (TitleBar)', exact: true })
  await title.click()
  const rows = page.getByRole('button', { name: /^(Welcome \(TitleBar\)|Iframe)$/ })
  const source = await title.boundingBox()
  const target = await page.getByRole('button', { name: 'Iframe', exact: true }).boundingBox()
  const moved = await capturePutBody(page, async () => {
    await page.mouse.move(source.x + 12, source.y + 6)
    await page.mouse.down()
    await page.mouse.move(source.x + 12, source.y + 15, { steps: 6 })
    await page.mouse.move(target.x + 12, target.y + target.height - 2, { steps: 12 })
    await expect(rows).toHaveText(['Iframe', 'Welcome (TitleBar)'])
    await page.mouse.move(target.x + 14, target.y + target.height - 1)
    await page.mouse.up()
  })
  expect(moved.children[1].children[2].children[0].label).toBe('Iframe')
  await expect(page.getByText('Could not save this change.')).toBeVisible()
  await expect(rows).toHaveText(['Welcome (TitleBar)', 'Iframe'])
  const body = await saveHeading(page)
  expect(body[2].children.map(node => node.label)).toEqual(['TitleBar', 'Iframe'])
})
