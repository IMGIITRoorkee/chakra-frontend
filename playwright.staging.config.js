const { defineConfig } = require('@playwright/test')

const host = new URL(process.env.STAGING_URL || 'https://chakra-staging.channeli.in').host
const args = process.env.STAGING_IP ? [`--host-resolver-rules=MAP ${host} ${process.env.STAGING_IP}`] : []

module.exports = defineConfig({
  testDir: 'e2e-staging',
  workers: 1,
  retries: 0,
  timeout: 180000,
  reporter: [['list'], ['html', { outputFolder: 'staging-report', open: 'never' }]],
  use: {
    baseURL: process.env.STAGING_URL || 'https://chakra-staging.channeli.in',
    ignoreHTTPSErrors: true,
    screenshot: 'only-on-failure',
    launchOptions: { args }
  },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }]
})
