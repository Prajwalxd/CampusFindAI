import { chromium } from 'playwright-core'

const url = process.argv[2] || 'http://localhost:3000/settings'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 2, ignoreHTTPSErrors: true })
const page = await context.newPage()
page.on('pageerror', (err) => console.log('[pageerror]', String(err)))
page.on('console', (msg) => { if (msg.type() === 'error') console.log('[console.error]', msg.text().slice(0, 200)) })
await page.goto(url, { waitUntil: 'load' })
await page.waitForTimeout(6000)
// open Notifications tab
const tab = page.getByRole('tab', { name: /Notifications/ })
await tab.click()
await page.waitForTimeout(800)
const result = await page.evaluate(() => {
  const switches = [...document.querySelectorAll('[role="switch"]')].map(s => ({
    id: s.id,
    checked: s.getAttribute('aria-checked'),
    label: document.querySelector(`label[for="${s.id}"]`)?.textContent?.trim(),
    cls: String(s.className).slice(0, 120),
  }))
  const checkboxes = [...document.querySelectorAll('input[type="checkbox"]')].map(s => ({ id: s.id }))
  return { switches, checkboxes, tabAriaSelected: document.querySelector('[role="tab"][aria-selected="true"]')?.textContent?.trim() }
})
console.log(JSON.stringify(result, null, 2))
await context.close()
await browser.close()
