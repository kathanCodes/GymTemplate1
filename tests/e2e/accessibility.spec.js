import AxeBuilder from '@axe-core/playwright'
import { test, expect } from './fixtures.js'

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

async function audit(page) {
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze()
  return results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)
}

test.describe('accessibility (axe, WCAG 2.2 AA)', () => {
  test.use({ reducedMotion: 'reduce' })

  test('whole page', async ({ page }) => {
    await page.goto('/')
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight / 2) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 80))
      }
      window.scrollTo(0, 0)
    })
    await page.waitForTimeout(800)
    expect(await audit(page)).toEqual([])
  })

  test('trial form with errors', async ({ page }) => {
    await page.goto('/#join')
    await page.getByRole('button', { name: 'Request my trial' }).click()
    expect(await audit(page)).toEqual([])
  })

  test('mobile menu open', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile', 'mobile only')
    await page.goto('/')
    await page.getByRole('button', { name: 'Menu', exact: true }).click()
    expect(await audit(page)).toEqual([])
  })

  test('skip link moves focus to the main content', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Tab')
    const skip = page.getByRole('link', { name: 'Skip to content' })
    await expect(skip).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.locator('#main')).toBeFocused()
  })
})
