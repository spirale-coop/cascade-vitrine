// Captures HD (2x) du prototype local, connecté en paul@spirale.
// Usage : node shoot.mjs shots.json <dossier de sortie> [http://localhost:8003]
// Chaque capture : { name, url, width, height, fullPage?, clip?, rect?, css?, actions?[] }
// actions : fill/value, click, clickSel, hover, hoverSel, scrollTo (+exact, offset), eval, press, wait
import { createRequire } from 'node:module'
import fs from 'node:fs'
const APP = process.env.CASCADE_APP ?? '/Users/paulbalmet/Projects/cascade-v5/cascade-today'
const require = createRequire(`${APP}/package.json`)
const { chromium } = require('playwright')

const shots = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))
const OUT = process.argv[3]
const BASE = (process.argv[4] ?? 'http://localhost:8003').replace(/\/$/, '')
if (!OUT) { console.error('Usage : node shoot.mjs shots.json <dossier> [base url]'); process.exit(1) }
fs.mkdirSync(OUT, { recursive: true })
const STATE = `/Users/paulbalmet/Projects/cascade-nov/capture/state-${new URL(BASE).port || 'default'}.json`

const browser = await chromium.launch({ channel: 'chrome', headless: true })

async function newContext(width = 1440, height = 900, auth = true, scheme = 'light') {
  return browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 2,
    colorScheme: scheme,
    locale: 'fr-FR',
    storageState: auth && fs.existsSync(STATE) ? STATE : undefined,
  })
}

if (!fs.existsSync(STATE)) {
  const ctx = await newContext(1440, 900, false)
  const page = await ctx.newPage()
  await page.goto(`${BASE}/login`)
  await page.getByText('paul@spirale').click()
  await page.waitForURL(`${BASE}/`)
  await ctx.storageState({ path: STATE })
  await ctx.close()
}

const HIDE = `#app > button, [class*="telescope"], .phpdebugbar, #telescope-toolbar, [data-tour="guide"] { display:none !important }`

for (const s of shots) {
  const ctx = await newContext(s.width, s.height, s.auth !== false, s.scheme || 'light')
  const page = await ctx.newPage()
  await page.goto(s.url.startsWith('http') ? s.url : BASE + s.url, { waitUntil: 'networkidle' })
  await page.addStyleTag({ content: HIDE + (s.css || '') })
  await page.waitForTimeout(600)
  for (const a of s.actions || []) {
    if (a.fill) await page.locator(a.fill).first().fill(a.value)
    if (a.click) await page.getByText(a.click, { exact: a.exact ?? false }).first().click()
    if (a.clickSel) await page.locator(a.clickSel).first().click()
    if (a.hoverSel) await page.locator(a.hoverSel).first().hover()
    if (a.hover) await page.getByText(a.hover, { exact: a.exact ?? false }).first().hover()
    if (a.scrollTo) await page.getByText(a.scrollTo, { exact: a.exact ?? false }).first().evaluate((el, off) => {
      const sc = (n) => { while (n && n !== document.body) { const st = getComputedStyle(n); if (/(auto|scroll)/.test(st.overflowY) && n.scrollHeight > n.clientHeight) return n; n = n.parentElement } return document.scrollingElement }
      const box = el.getBoundingClientRect(); const c = sc(el.parentElement); c.scrollTop += box.top - off
    }, a.offset ?? 90)
    if (a.mouse) await page.mouse.move(a.mouse[0], a.mouse[1])
    if (a.download) { const [d] = await Promise.all([page.waitForEvent('download'), page.getByText(a.download).first().click()]); await d.saveAs(`${OUT}/${d.suggestedFilename()}`); console.log('download', d.suggestedFilename()) }
    if (a.eval) await page.evaluate(a.eval)
    if (a.press) await page.keyboard.press(a.press)
    await page.waitForTimeout(a.wait ?? 700)
  }
  const file = `${OUT}/${s.name}.png`
  if (s.rect) await page.screenshot({ path: file, clip: { x: s.rect[0], y: s.rect[1], width: s.rect[2], height: s.rect[3] } })
  else if (s.clip) await page.locator(s.clip).first().screenshot({ path: file })
  else await page.screenshot({ path: file, fullPage: !!s.fullPage })
  console.log('ok', s.name)
  await ctx.close()
}
await browser.close()
