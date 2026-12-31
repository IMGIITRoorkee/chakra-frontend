const fs = require('fs')
const crypto = require('crypto')
const { test: base, expect, request } = require('@playwright/test')

const session = () => (process.env.STAGING_SESSION || fs.readFileSync(process.env.STAGING_SESSION_FILE, 'utf8')).trim()
const csrf = crypto.randomBytes(16).toString('hex')

const cookies = baseURL => {
  const domain = new URL(baseURL).hostname
  return [
    { name: 'chakra_session', value: session(), domain, path: '/', secure: true, httpOnly: true },
    { name: 'chakra_csrftoken', value: csrf, domain, path: '/', secure: true }
  ]
}

const test = base.extend({
  context: async ({ context, baseURL }, use) => {
    await context.addCookies(cookies(baseURL))
    await use(context)
  },
  page: async ({ page }, use) => {
    const problems = []
    page.on('pageerror', e => problems.push(`page error: ${e.message}`))
    page.on('response', r => r.url().includes('/api/') && r.status() >= 500 && problems.push(`${r.status()} ${r.url()}`))
    await use(page)
    expect(problems, 'no JavaScript errors or server errors').toEqual([])
  }
})

async function api (baseURL) {
  const ctx = await request.newContext({
    baseURL: `${baseURL}/api/`,
    ignoreHTTPSErrors: true,
    extraHTTPHeaders: {
      Cookie: cookies(baseURL).map(c => `${c.name}=${c.value}`).join('; '),
      'X-CSRFToken': csrf,
      Referer: `${baseURL}/`
    }
  })
  const json = async path => (await ctx.get(path)).json()
  return {
    json,
    post: (path, form) => ctx.post(path, { form }),
    delete: path => ctx.delete(path),
    async hindiCopies (pk, title) {
      const { parents } = await json(`generator/xml_pages/${pk}/page_info/`)
      const top = (await json('chakra_auth/user_permissions/get_folders/')).find(f => f.folder_name === 'Hindi')
      let node = top && await json(`generator/node/${top.id}/`)
      for (const name of parents.split('/').slice(1)) {
        const next = node && node.folders.find(f => f.folder_name === name)
        node = next && await json(`generator/node/${next.id}/`)
      }
      return node ? node.pages.filter(p => p.title === title).map(p => p.id) : []
    }
  }
}

module.exports = { test, expect, api }
