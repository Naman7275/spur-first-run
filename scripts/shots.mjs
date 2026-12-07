// Captures the "after" screenshots for the /design page and checks phone width.
// Usage: node scripts/shots.mjs http://localhost:5241/
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const url = process.argv[2] ?? 'http://localhost:5241/'
const out = new URL('../public/after/', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')
mkdirSync(out, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1280, height: 860 }, deviceScaleFactor: 2, reducedMotion: 'reduce' })
const shot = (name) => page.screenshot({ path: out + name })
const hideFab = () => page.addStyleTag({ content: 'a[href="#/design"].fixed{display:none!important}' })

await page.goto(url)
await hideFab()
await shot('01-home.png')

await page.getByText('From the WhatsApp app on a phone').click()
await page.getByText('WhatsApp Business', { exact: true }).click()
await page.getByText('Your way to connect').scrollIntoViewIfNeeded()
await page.evaluate(() => window.scrollBy(0, 120))
await shot('02-guide-result.png')

await page.evaluate(() => window.scrollTo(0, 0))
await page.getByText('Test it like a customer').click()
await page.getByRole('button', { name: 'Which roast for a French press?' }).click()
await page.waitForTimeout(1500)
await shot('03-agent-chat.png')
await page.keyboard.press('Escape')

await page.getByRole('button', { name: /Connect WhatsApp/ }).click()
await page.waitForTimeout(2200)
await page.evaluate(() => window.scrollTo(0, 0))
await shot('04-live.png')

// Phone width: no horizontal scroll
const phone = await browser.newPage({ viewport: { width: 375, height: 812 }, reducedMotion: 'reduce' })
for (const h of ['', '#/design']) {
  await phone.goto(url + h)
  await phone.waitForTimeout(300)
  const over = await phone.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  console.log(`phone ${h || 'home'}: overflow ${over}px`)
  await phone.screenshot({ path: out + `phone${h ? '-design' : '-home'}.png`, fullPage: !h })
}
await browser.close()
console.log('saved to', out)
