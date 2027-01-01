import { defineConfig, transformWithOxc } from 'vite'

export default defineConfig({
  plugins: [
    {
      // Our JSX lives in .js files, which Vite reads as plain JavaScript.
      name: 'jsx-in-js',
      enforce: 'pre',
      transform (code, id) {
        const file = id.split('?')[0]
        if (!file.endsWith('.js') || file.includes('/node_modules/')) return null
        return transformWithOxc(code, file, { lang: 'jsx' })
      }
    }
  ],
  test: {
    // Playwright runs the *.spec.js files in e2e.
    include: ['src/**/*.test.js']
  }
})
