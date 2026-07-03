import puppeteer from 'puppeteer-core'

const OUT = process.argv[2] || 'C:/Users/macor/AppData/Local/Temp/claude/c--Users-macor-OneDrive-Ambiente-de-Trabalho-NUNO-BRIDGE---azul/022fd2f3-0570-4df7-a4a2-20a887087595/scratchpad'

const edgePaths = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
]
const { existsSync } = await import('fs')
const executablePath = edgePaths.find((p) => existsSync(p))

const browser = await puppeteer.launch({
  executablePath,
  headless: 'new',
  args: ['--no-first-run', '--hide-scrollbars'],
})

const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 940 })

// 1. objectives page content check
await page.goto('http://localhost:4173/objectives', { waitUntil: 'networkidle0' })
await new Promise((r) => setTimeout(r, 1200))
await page.screenshot({ path: `${OUT}/v3-objectives.png` })

// 2. home + open the "+" dropdown
await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0' })
await new Promise((r) => setTimeout(r, 800))
await page.click('.more__toggle')
await new Promise((r) => setTimeout(r, 700))
await page.screenshot({ path: `${OUT}/v3-dropdown.png` })

// 3. scrolled down + overlay menu (the reported bug)
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
await new Promise((r) => setTimeout(r, 600))
await page.click('.menu-toggle')
await new Promise((r) => setTimeout(r, 800))
await page.screenshot({ path: `${OUT}/v3-overlay-scrolled.png` })

// 4. mobile: + ribbon
await page.setViewport({ width: 390, height: 844 })
await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0' })
await new Promise((r) => setTimeout(r, 800))
await page.click('.more__toggle')
await new Promise((r) => setTimeout(r, 700))
await page.screenshot({ path: `${OUT}/v3-mobile-ribbon.png` })

await browser.close()
console.log('screenshots done')
