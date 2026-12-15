// Captures the output screenshots of the Product Management System.
// Usage: node scripts/screenshot.mjs
import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'

const BASE = process.env.APP_URL || 'http://127.0.0.1:3000'
const API = process.env.API_URL || 'http://127.0.0.1:5000'
const OUT = path.resolve('screenshots')
fs.mkdirSync(OUT, { recursive: true })

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const browser = await chromium.launch()
const context = await browser.newContext({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 2 })
const page = await context.newPage()

const errors = []
page.on('pageerror', (err) => errors.push('pageerror: ' + err.message))
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push('console: ' + msg.text())
})

async function open() {
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForSelector('.table tbody tr', { timeout: 15000 })
  await sleep(300)
}

async function shot(name) {
  await page.screenshot({ path: path.join(OUT, name + '.png'), fullPage: true })
  console.log('saved', name)
}

// 1. Main page with seeded products
await open()
await shot('home')

// 2. Form validation: submit with empty name and price
await page.fill('#name', '')
await page.fill('#price', '')
await page.getByRole('button', { name: 'Add Product' }).click()
await page.waitForSelector('.field-error')
await sleep(200)
await shot('validation')

// 3. Add a new product through the form (POST request)
await open()
await page.fill('#name', 'Wireless Mouse')
await page.fill('#price', '2499')
await page.selectOption('#category', 'Electronics')
await page.getByRole('button', { name: 'Add Product' }).click()
await page.waitForSelector('.alert.success', { timeout: 15000 })
await sleep(300)
await shot('added')

// 4. Delete the product that was just added (DELETE request)
const row = page.locator('.table tbody tr').filter({ hasText: 'Wireless Mouse' })
await row.getByRole('button', { name: 'Delete' }).click()
await page.waitForSelector('.alert.success', { timeout: 15000 })
await sleep(300)
await shot('deleted')

// 5. JSON response of GET /api/products from the Express server
await page.goto(BASE, { waitUntil: 'networkidle' })
const apiResult = await page.evaluate(async () => {
  const res = await fetch('/api/products')
  return { status: res.status, body: await res.json() }
})
await page.setContent(`
  <body style="margin:0;background:#f4f6fb;font-family:Segoe UI,Arial,sans-serif;padding:28px 34px">
    <div style="font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#4f46e5">
      Express API response
    </div>
    <div style="margin:6px 0 16px;font-size:26px;font-weight:700;color:#0f172a">
      GET http://localhost:5000/api/products
      <span style="display:inline-block;margin-left:10px;font-size:13px;font-weight:700;color:#047857;background:#ecfdf5;border:1px solid #a7f3d0;border-radius:999px;padding:4px 12px;vertical-align:middle">
        ${apiResult.status} OK
      </span>
    </div>
    <pre style="margin:0;background:#0f172a;color:#e2e8f0;border-radius:12px;padding:18px 20px;font:13px/1.5 Consolas,'DejaVu Sans Mono',monospace;overflow:hidden">${JSON.stringify(apiResult.body, null, 2).replace(/</g, '&lt;')}</pre>
  </body>
`)
await sleep(300)
await shot('api')

await browser.close()

const uniqueErrors = [...new Set(errors)].filter((e) => !e.includes('favicon'))
console.log('captured files:', fs.readdirSync(OUT).length)
if (uniqueErrors.length) console.log('browser errors:\n' + uniqueErrors.join('\n'))
