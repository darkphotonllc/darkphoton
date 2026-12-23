import { expect, test } from '@playwright/test'

test('homepage, service details, and public contact work without external requests', async ({ page, baseURL }) => {
  const unexpectedRequests: string[] = []
  const errors: string[] = []
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== new URL(baseURL!).origin || ['fetch', 'xhr'].includes(request.resourceType())) unexpectedRequests.push(request.url())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Complex technology.Clear direction.')
  await page.getByRole('link', { name: 'Explore our services' }).click()
  await expect(page).toHaveURL('/services')
  for (const [label, slug] of [['GenAI / ML', 'genai-ml'], ['Data', 'data'], ['Cloud', 'cloud'], ['Security', 'security']] as const) {
    await page.getByRole('main').getByRole('link', { name: `Explore ${label}`, exact: true }).click()
    await expect(page).toHaveURL(`/services/${slug}`)
    await expect(page.getByRole('heading', { name: 'Practical expertise. Purposeful execution.' })).toBeVisible()
    await page.reload()
    await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toBeVisible()
    await page.getByRole('link', { name: 'All services', exact: true }).click()
  }
  await page.goto('/company')
  await expect(page.getByRole('heading', { name: 'Aaron Samuel' })).toBeVisible()
  await page.getByRole('link', { name: 'Work with Darkphoton' }).click()
  await expect(page.getByRole('link', { name: 'Email Darkphoton' })).toHaveAttribute('href', 'mailto:admin@darkphotonit.io?subject=Darkphoton%20consultation%20inquiry')
  expect(unexpectedRequests).toEqual([])
  expect(errors).toEqual([])
})

test('navigation exposes home sublinks and supports the mobile menu', async ({ page }, testInfo) => {
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  const menu = page.getByRole('button', { name: 'Open navigation' })
  if (testInfo.project.name === 'mobile') {
    await expect(nav).toBeHidden()
    await menu.click()
    await expect(page.getByRole('button', { name: 'Close navigation' })).toHaveAttribute('aria-expanded', 'true')
  } else {
    await nav.getByRole('link', { name: 'Home', exact: true }).focus()
  }
  await nav.getByRole('link', { name: 'About Us' }).click()
  await expect(page).toHaveURL('/#about')
  await expect(page.getByRole('heading', { name: 'Deep technical roots. A forward-looking perspective.' })).toBeInViewport()
  if (testInfo.project.name === 'mobile') {
    await expect(nav).toBeHidden()
    await page.getByRole('button', { name: 'Open navigation' }).click()
  } else {
    await nav.getByRole('link', { name: 'Home', exact: true }).focus()
  }
  await nav.getByRole('link', { name: 'Contact Us', exact: true }).first().click()
  await expect(page).toHaveURL('/#contact')
  await expect(page.getByRole('heading', { name: "Let's build something that moves you forward." })).toBeInViewport()
})

test('all pages fit the viewport and unknown routes offer recovery', async ({ page }) => {
  for (const path of ['/', '/services', '/services/genai-ml', '/services/data', '/services/cloud', '/services/security', '/company', '/contact', '/missing', '/services/missing']) {
    await page.goto(path)
    await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toHaveCount(1)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
    if (path.endsWith('missing')) {
      await expect(page.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/')
    }
  }
  for (const [oldPath, newPath] of [['/about', '/company'], ['/ai', '/services/genai-ml'], ['/data', '/services/data'], ['/cloud', '/services/cloud']] as const) {
    await page.goto(oldPath)
    await expect(page).toHaveURL(newPath)
  }
})
