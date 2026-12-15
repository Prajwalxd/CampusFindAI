import { chromium } from 'playwright-core'

const url = process.argv[2] || 'http://localhost:3000/report-lost'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 2, ignoreHTTPSErrors: true })
const page = await context.newPage()
page.on('pageerror', (err) => console.log('[pageerror]', String(err)))
page.on('console', (msg) => { if (msg.type() === 'error') console.log('[console.error]', msg.text().slice(0, 200)) })
await page.goto(url, { waitUntil: 'load' })
await page.waitForTimeout(6000)
// open the first option-selecting dropdown (category)
const trigger = page.getByRole('button', { name: /Select a category/ }).first()
await trigger.click()
await page.waitForTimeout(400)
const content = await page.evaluate(() => {
  const menu = document.querySelector('[role="menu"], [role="listbox"]')
  if (!menu) return null
  const classes = String(menu.className)
  const hasZoomOrSlide = /zoom-in|zoom-out|slide-in-from|slide-in-from-top|data-\[side=/.test(classes)
  const hasFade = /fade-in-0|fade-out-0/.test(classes)
  return {
    role: menu.getAttribute('role'),
    classes: classes.slice(0, 300),
    zoomOrSlide: hasZoomOrSlide,
    simpleFade: hasFade,
    animationName: getComputedStyle(menu).animationName,
    transitionName: getComputedStyle(menu).transitionProperty,
  }
})
console.log('dropdown content:', JSON.stringify(content, null, 2))
await page.keyboard.press('Escape')
await context.close()
await browser.close()
