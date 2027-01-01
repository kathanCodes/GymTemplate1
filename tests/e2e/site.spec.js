import { test, expect } from './fixtures.js'

const isMobile = (testInfo) => testInfo.project.name === 'mobile'

/** Scroll through the page so scroll-triggered sections render. */
async function scrollThrough(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight / 2) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 60))
    }
  })
}

test('home page loads without console errors or CSP violations', async ({ page, problems }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/FORGE Athletic Club/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('FORGE Athletic Club')
  await expect(page.getByRole('banner')).toBeVisible()
  await expect(page.getByRole('main')).toBeVisible()
  await expect(page.getByRole('contentinfo')).toContainText('fictional')
  await scrollThrough(page)
  expect(problems).toEqual([])
})

test('every in-page link points at an element that exists', async ({ page }) => {
  await page.goto('/')
  const missing = await page.evaluate(() =>
    [...document.querySelectorAll('a[href^="#"]')]
      .map((a) => a.getAttribute('href'))
      .filter((href) => !document.querySelector(href)),
  )
  expect(missing).toEqual([])
  expect(await page.locator('a[href="#"]').count()).toBe(0)
})

test('all media is served from the site itself', async ({ page }) => {
  const external = []
  page.on('request', (req) => {
    if (['image', 'media'].includes(req.resourceType()) && !req.url().startsWith('http://localhost'))
      external.push(req.url())
  })
  await page.goto('/')
  await scrollThrough(page)
  expect(external).toEqual([])
})

test('the page never scrolls sideways', async ({ page }) => {
  await page.goto('/')
  await scrollThrough(page)
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  expect(overflow).toBeLessThanOrEqual(0)
})

test('hero video plays and can be paused', async ({ page }) => {
  await page.goto('/')
  const video = page.locator('#top video')
  await expect(video).toHaveAttribute('src', /^\/media\/scene-\d\.mp4$/)
  await expect.poll(() => video.evaluate((v) => !v.paused)).toBe(true)
  const pause = page.getByRole('button', { name: 'Pause background video and animation' })
  await pause.click()
  await expect(pause).toHaveAttribute('aria-pressed', 'true')
  await expect.poll(() => video.evaluate((v) => v.paused)).toBe(true)
})

test.describe('with reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })

  test('background video stays still and decorative motion is removed', async ({ page }) => {
    await page.goto('/')
    const video = page.locator('#top video')
    await expect(video).toHaveAttribute('preload', 'none')
    await page.waitForTimeout(500)
    expect(await video.evaluate((v) => v.paused)).toBe(true)
    await expect(page.getByRole('button', { name: /Pause background/ })).toHaveCount(0)
  })
})

test('desktop navigation links to each section', async ({ page }, testInfo) => {
  test.skip(isMobile(testInfo), 'desktop only')
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Main' })
  await nav.getByRole('link', { name: 'Memberships' }).click()
  await expect(page).toHaveURL(/#memberships$/)
  await expect(page.getByRole('heading', { name: 'Ascend Your Tier' })).toBeInViewport()
})

test('mobile menu is a keyboard-friendly dialog', async ({ page }, testInfo) => {
  test.skip(!isMobile(testInfo), 'mobile only')
  await page.goto('/')
  const toggle = page.getByRole('button', { name: 'Menu', exact: true })
  await toggle.click()
  const dialog = page.getByRole('dialog', { name: 'Site menu' })
  await expect(dialog).toBeVisible()
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByRole('button', { name: 'Close menu' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(toggle).toBeFocused()

  await toggle.click()
  await dialog.getByRole('link', { name: 'Classes' }).click()
  await expect(dialog).toBeHidden()
  await expect(page).toHaveURL(/#classes$/)
  await expect(page.getByRole('heading', { name: 'The Regimens' })).toBeInViewport()
})

test('deep links scroll to their section', async ({ page }) => {
  await page.goto('/#clubs')
  await expect(page.getByRole('heading', { name: 'The Sanctuaries' })).toBeInViewport()
})

test('billing toggle switches between monthly and annual prices', async ({ page }) => {
  await page.goto('/#memberships')
  const monthly = page.getByRole('button', { name: 'monthly' })
  const annual = page.getByRole('button', { name: 'annual' })
  await expect(monthly).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByTestId('price-executive')).toHaveText('€149')
  await annual.click()
  await expect(annual).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByTestId('price-executive')).toHaveText('€1,490')
  await expect(page.locator('#memberships')).toContainText('Save €298 a year')
})

test('choosing a plan pre-fills the trial form', async ({ page }) => {
  await page.goto('/#memberships')
  await page.getByRole('link', { name: 'Start free trial with The Zenith' }).click()
  await expect(page).toHaveURL(/#join$/)
  await expect(page.getByLabel('Membership', { exact: true })).toHaveValue('zenith')
})

test('trial form explains errors and falls back to e-mail', async ({ page }) => {
  await page.goto('/#join')
  const submit = page.getByRole('button', { name: 'Request my trial' })
  await submit.click()
  await expect(page.getByLabel('Name', { exact: true })).toBeFocused()
  await expect(page.getByLabel('Name', { exact: true })).toHaveAttribute('aria-invalid', 'true')
  await expect(page.getByRole('status')).toHaveText('Please fix the highlighted fields.')
  await expect(page.getByText('Please choose a membership.')).toBeVisible()

  await page.getByLabel('Name', { exact: true }).fill('Asha Rao')
  await page.getByLabel('E-mail', { exact: true }).fill('asha@example.com')
  await page.getByLabel('Membership', { exact: true }).selectOption('executive')
  await page.getByLabel('Club', { exact: true }).selectOption('central')
  await expect(page.getByLabel('Name', { exact: true })).toHaveAttribute('aria-invalid', 'false')

  // Without VITE_CONTACT_ENDPOINT the form hands over to the visitor's e-mail app.
  await submit.click()
  await expect(page.getByRole('status')).toContainText('Your e-mail app should open')
})

test('club locations can be chosen with the keyboard', async ({ page }) => {
  await page.goto('/#clubs')
  const campus = page.getByRole('button', { name: /Forge Campus/ })
  await campus.focus()
  await page.keyboard.press('Enter')
  await expect(campus).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('#club-photo figcaption')).toHaveText('Forge Campus · University Quarter')
})

test('class carousel scrolls with its buttons', async ({ page }) => {
  await page.goto('/#classes')
  const previous = page.getByRole('button', { name: 'Previous classes' })
  const next = page.getByRole('button', { name: 'Next classes' })
  const scroller = page.getByRole('region', { name: /Class list/ })
  await expect(previous).toBeDisabled()
  await next.click()
  await expect.poll(() => scroller.evaluate((el) => el.scrollLeft)).toBeGreaterThan(100)
  await expect(previous).toBeEnabled()
})
