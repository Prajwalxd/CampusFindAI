import { chromium } from 'playwright-core'

const width = process.argv[2] === 'desktop' ? 1440 : 390
const height = process.argv[2] === 'desktop' ? 900 : 844
const isMobile = width < 900

const browser = await chromium.launch({ channel: 'chrome', headless: true })
const context = await browser.newContext({
  viewport: { width, height },
  isMobile,
  deviceScaleFactor: 2,
  ignoreHTTPSErrors: true,
})
await context.addInitScript(() => {
  window.__events = []
  const record = (type, el) => {
    window.__events.push({
      t: Math.round(performance.now()),
      type,
      name: el && el.className ? String(el.className).slice(0, 140) : String(el && el.tagName),
      dur: 0,
    })
  }
  document.addEventListener('animationstart', (e) => {
    window.__events.push({ t: Math.round(performance.now()), type: 'animationstart', name: e.animationName, target: `<${e.target.tagName ? e.target.tagName.toLowerCase() : '?'}>` })
  }, true)
  document.addEventListener('animationend', (e) => {
    window.__events.push({ t: Math.round(performance.now()), type: 'animationend', name: e.animationName })
  }, true)
  document.addEventListener('transitionstart', (e) => {
    window.__events.push({ t: Math.round(performance.now()), type: 'transitionstart', name: String(e.transitionProperty), target: String(e.target.className).slice(0, 100) })
  }, true)
  document.addEventListener('transitionend', (e) => {
    window.__events.push({ t: Math.round(performance.now()), type: 'transitionend', name: String(e.propertyName) })
  }, true)
})
const page = await context.newPage()
page.on('console', (msg) => console.log('[console]', msg.type(), msg.text().slice(0, 2000)))
page.on('pageerror', (err) => console.log('[pageerror]', (err && err.stack) || String(err)))
const t0 = Date.now()
await page.goto('http://localhost:3000/report-lost', { waitUntil: 'load' })
await page.waitForTimeout(6000)
const events = await page.evaluate(() => window.__events)
console.log('\n=== animation/transition events on load (' + width + 'x' + height + ') ===')
const byName = {}
for (const e of events) {
  const key = `${e.type}|${e.name}`
  byName[key] = byName[key] || { count: 0, types: new Set(), targets: new Set() }
  byName[key].count++
  byName[key].types.add(e.type)
  if (e.target) byName[key].targets.add(e.target)
}
for (const [key, info] of Object.entries(byName)) {
  console.log(`  ${key}  x${info.count}  targets: ${[...info.targets].slice(0,4).join(' ')}`)
}
// scroll the tips section into view, then re-measure
await page.evaluate(async () => {
  const el = document.querySelector('section[aria-labelledby="tips-heading"]')
  if (el) el.scrollIntoView({ block: 'center', behavior: 'instant' })
  await new Promise(r => setTimeout(r, 1200))
})
const revealHidden = await page.evaluate(() => {
  const els = [...document.querySelectorAll('.reveal-init')]
  const hidden = els.filter((el) => !el.classList.contains('is-visible'))
  return {
    total: els.length,
    hidden: hidden.length,
    hiddenSamples: hidden.slice(0, 4).map((el) => ({
      cls: String(el.className).slice(0, 120),
      rect: JSON.stringify(el.getBoundingClientRect()).slice(0, 120),
      inView: el.getBoundingClientRect().bottom > 0 && el.getBoundingClientRect().top < window.innerHeight,
    })),
  }
})
console.log('\n=== reveal elements ===')
console.log(JSON.stringify(revealHidden, null, 2))
await context.close()
await browser.close()
