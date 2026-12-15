import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage()
const origin = 'http://127.0.0.1:4173'
const pageErrors = []
page.on('pageerror', error => pageErrors.push(error.message))

async function open(path) {
  const response = await page.goto(new URL(path, origin).href)
  assert.equal(response?.status(), 200, path)
}

try {
  await open('/')
  await page.getByRole('heading', { level: 1 }).waitFor()
  const footer = page.getByRole('contentinfo')
  await footer.getByRole('link', { name: 'Sitemap', exact: true }).waitFor()
  const categories = footer.getByRole('navigation', { name: 'Book travel categories' })
  await categories.getByRole('link', { name: 'Design a Tour', exact: true }).waitFor()
  const categoryLinks = await categories.locator('a[href^="/book-travel/"]').count()
  assert.equal(categoryLinks, 12)
  assert.equal(await page.getByText('independent travel advisor with InteleTravel', { exact: false }).count(), 0)

  await open('/book-travel')
  await page.getByRole('heading', { name: 'Book Travel', level: 1 }).waitFor()
  await open('/book-travel/adventure')
  await page.getByRole('heading', { name: 'Request this trip' }).waitFor()
  assert.equal(await page.getByRole('button', { name: 'Send booking request' }).count(), 1)

  await open('/sitemap')
  await page.getByRole('heading', { name: 'Sitemap', level: 1 }).waitFor()
  assert.deepEqual(pageErrors, [], 'The storefront should render without uncaught errors')
  console.log('Storefront, 12 footer links, booking form and sitemap rendered successfully.')
} finally {
  await browser.close()
}
