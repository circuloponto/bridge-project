import { existsSync } from 'fs'
import puppeteer from 'puppeteer-core'
const edge = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(existsSync)
const browser = await puppeteer.launch({ executablePath: edge, headless: 'new' })
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 1200 })
await page.goto('http://localhost:4173/partners', { waitUntil: 'networkidle0' })
await new Promise(r=>setTimeout(r,1500))
const imgs = await page.$$eval('.partner__logo img', els => els.map(e => ({
  src: e.getAttribute('src').split('/').pop(),
  complete: e.complete,
  naturalW: e.naturalWidth,
  naturalH: e.naturalHeight,
})))
console.log(JSON.stringify(imgs, null, 1))
await browser.close()
