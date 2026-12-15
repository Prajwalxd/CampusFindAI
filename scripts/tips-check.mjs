import { chromium } from 'playwright-core'

const url = process.argv[2] || 'http://localhost:3000/report-lost'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 2, ignoreHTTPSErrors: true })
const page = await context.newPage()
page.on('pageerror', (err) => console.log('[pageerror]', String(err)))
page.on('console', (msg) => { if (msg.type() === 'error') console.log('[console.error]', msg.text().slice(0, 200)) })
await page.goto(url, { waitUntil: 'load' })
await page.waitForTimeout(6000)
// scroll the tips section into view and wait for the reveal transition
await page.evaluate(async () => {
  const el = document.querySelector('section[aria-labelledby="tips-heading"]')
  if (el) el.scrollIntoView({ block: 'center', behavior: 'instant' })
  await new Promise(r => setTimeout(r, 1500))
})
const result = await page.evaluate(() => {
  const section = document.querySelector('section[aria-labelledby="tips-heading"]')
  const tips = [...section.querySelectorAll('li')].map(li => ({
    title: li.querySelector('h3')?.textContent?.trim(),
    desc: li.querySelector('p')?.textContent?.trim().slice(0, 60),
    revealHidden: !li.querySelector('.reveal-init')?.classList.contains('is-visible'),
    rect: (() => { const r = li.getBoundingClientRect(); return { width: Math.round(r.width), height: Math.round(r.height) } })(),
  }))
  const heading = section.querySelector('h2')?.textContent?.trim()
  return { heading, tips, sectionRect: (() => { const r = section.getBoundingClientRect(); return { top: Math.round(r.top), height: Math.round(r.height) } })() }
})
console.log(JSON.stringify(result, null, 2))
await context.close()
await browser.close()
