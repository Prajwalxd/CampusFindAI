import { chromium } from 'playwright-core'

const url = process.argv[2]
const out = process.argv[3]
const tab = process.argv[4]
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 2, ignoreHTTPSErrors: true })
const page = await context.newPage()
page.on('pageerror', (err) => console.log('[pageerror]', String(err)))
page.on('console', (msg) => { if (msg.type() === 'error') console.log('[console.error]', msg.text().slice(0, 200)) })
await page.goto(url, { waitUntil: 'load' })
await page.waitForTimeout(6000)
if (tab) {
  const t = page.getByRole('tab', { name: new RegExp(tab) })
  await t.click()
  await page.waitForTimeout(1000)
}
const el = tab
  ? await page.evaluate(() => {
      const c = document.querySelector('section .animate-fade-in-smooth') || document.querySelector('.layer-card')
      return c ? { top: c.getBoundingClientRect().top, height: c.getBoundingClientRect().height } : null
    })
  : await page.evaluate(() => {
      const s = document.querySelector('section[aria-labelledby="tips-heading"]')
      return s ? { top: s.getBoundingClientRect().top } : null
    })
if (el) {
  await page.evaluate((y) => window.scrollTo({ top: y - 100, behavior: 'instant' }), el.top)
  await page.waitForTimeout(1500)
}
await page.screenshot({ path: out, fullPage: false })
console.log('saved', out)
await context.close()
await browser.close()
