import { test as base, expect } from '@playwright/test'

/** Records console errors and Content-Security-Policy violations, and stubs Google Fonts. */
export const test = base.extend({
  problems: [
    async ({ page }, use) => {
      const problems = []
      page.on('console', (msg) => msg.type() === 'error' && problems.push(msg.text()))
      page.on('pageerror', (err) => problems.push(err.message))
      await page.addInitScript(() => {
        document.addEventListener('securitypolicyviolation', (e) =>
          console.error(`CSP violation: ${e.violatedDirective} ${e.blockedURI}`),
        )
      })
      await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) => route.fulfill({ status: 200, body: '' }))
      await use(problems)
    },
    { auto: true },
  ],
})

export { expect }
