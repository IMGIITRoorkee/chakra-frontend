const { expect } = require('@playwright/test')
const AxeBuilder = require('@axe-core/playwright').default

// Rules the editor still breaks. Fix one, then delete its line so it cannot come back.
const KNOWN_VIOLATIONS = [
  'color-contrast', // every page: footer text, and more on /home/1/ and /menu/
  'list', // /home/1/ and /menu/: sidebar items are not <li>
  'nested-interactive' // /menu/: drag rows contain their own controls
]

const describe = ({ id, impact, help, nodes }) =>
  [`${id} (${impact}): ${help}`, ...nodes.map(({ target, html }) => `  ${target.join(' ')}  ${html}`)].join('\n')

async function checkA11y (page) {
  const { violations } = await new AxeBuilder({ page })
    .options({ iframes: false }) // the frame's own page is built by the transpiler
    .withTags(['wcag2a', 'wcag2aa'])
    .disableRules(KNOWN_VIOLATIONS)
    .analyze()
  const blocking = violations.filter(({ impact }) => ['serious', 'critical'].includes(impact))
  expect(blocking.length, blocking.map(describe).join('\n')).toBe(0)
}

module.exports = { checkA11y }
