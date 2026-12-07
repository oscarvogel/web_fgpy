// Pre-render de la home: corre el sitio ya buildeado en Chrome headless y escribe
// el HTML resultante en dist/index.html. Así los buscadores y los crawlers de
// asistentes que no ejecutan JavaScript reciben el contenido real, no un div vacío.
//
// Se renderiza con "movimiento reducido" para capturar el estado final (sin
// transforms de GSAP): el hero queda armado con el titular visible.
//
// Uso: node tools/prerender.mjs   (después de `vite build`)
// Navegador: CHROME_PATH, o Chrome/Edge instalado en la ruta habitual.

import { createServer } from 'node:http'
import { readFile, stat, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { extname, join, resolve } from 'node:path'
import puppeteer from 'puppeteer-core'

const SITE = resolve(import.meta.dirname, '..')
const DIST = join(SITE, 'dist')

const CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean)

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.mp4': 'video/mp4',
}

const executablePath = CANDIDATES.find((path) => existsSync(path))
if (!executablePath) {
  console.error('[prerender] no encontre Chrome ni Edge. Defini CHROME_PATH.')
  process.exit(1)
}

const server = createServer(async (req, res) => {
  const pathname = decodeURIComponent((req.url ?? '/').split('?')[0])
  const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '')
  let file = join(DIST, relative)
  try {
    const info = await stat(file)
    if (info.isDirectory()) file = join(file, 'index.html')
    res.writeHead(200, { 'Content-Type': MIME[extname(file).toLowerCase()] ?? 'application/octet-stream' })
    res.end(await readFile(file))
  } catch {
    // Igual que producción: ruta desconocida devuelve el SPA.
    res.writeHead(404, { 'Content-Type': MIME['.html'] })
    res.end(await readFile(join(DIST, 'index.html')))
  }
})

await new Promise((resolveListen) => server.listen(0, '127.0.0.1', resolveListen))
const port = server.address().port

const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'],
})

try {
  const page = await browser.newPage()
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle0', timeout: 60_000 })
  await page.evaluate(() => document.fonts.ready)
  await page.evaluate(
    () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
  )
  await page.waitForFunction(() => document.querySelectorAll('#root section').length > 0)

  // El HTML estático se oculta desde index.html hasta que React monta:
  // evita que el usuario vea el estado final y después salte a la animación.
  const html = (await page.evaluate(() => `<!doctype html>\n${document.documentElement.outerHTML}`)).replace(
    /<html([^>]*)\sclass=""/,
    '<html$1',
  )

  const required = ['Trozado con garra trozadora', 'Preguntas frecuentes', 'FAQPage']
  const missing = required.filter((text) => !html.includes(text))
  if (missing.length) {
    console.error(`[prerender] falta contenido esperado: ${missing.join(', ')}`)
    process.exit(1)
  }

  await writeFile(join(DIST, 'index.html'), html, 'utf8')
  console.log(`[prerender] dist/index.html -> ${(Buffer.byteLength(html) / 1024).toFixed(1)} KB con contenido`)
} finally {
  await browser.close()
  server.close()
}
