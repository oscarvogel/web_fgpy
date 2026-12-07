// Pre-render de todas las rutas: corre el sitio ya buildeado en Chrome headless
// y escribe un HTML estático por ruta (home + páginas de servicio). Así los
// buscadores y los crawlers de asistentes que no ejecutan JavaScript reciben el
// contenido real, no un div vacío.
//
// Se renderiza con "movimiento reducido" para capturar el estado final (sin
// transforms de GSAP) y se sirve siempre el shell original, para que React
// genere los metadatos de cada ruta sin duplicar los de la anterior.
//
// Uso: node tools/prerender.mjs   (después de `vite build`)
// Navegador: CHROME_PATH, o Chrome/Edge instalado en la ruta habitual.

import { createServer } from 'node:http'
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'
import puppeteer from 'puppeteer-core'

const SITE = resolve(import.meta.dirname, '..')
const DIST = join(SITE, 'dist')
const BASE = 'https://forestalparaguay.com'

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

// Shell original (root vacío): todas las rutas se renderizan sobre él.
const shell = await readFile(join(DIST, 'index.html'), 'utf8')

const server = createServer(async (req, res) => {
  const pathname = decodeURIComponent((req.url ?? '/').split('?')[0])
  const ext = extname(pathname)
  if (!ext) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end(shell)
    return
  }
  try {
    const file = join(DIST, pathname.replace(/^\/+/, ''))
    res.writeHead(200, { 'Content-Type': MIME[ext.toLowerCase()] ?? 'application/octet-stream' })
    res.end(await readFile(file))
  } catch {
    res.writeHead(404)
    res.end()
  }
})

await new Promise((resolveListen) => server.listen(0, '127.0.0.1', resolveListen))
const port = server.address().port

const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'],
})

async function renderRoute(page, route) {
  await page.goto(`http://127.0.0.1:${port}${route}`, { waitUntil: 'networkidle0', timeout: 60_000 })
  await page.evaluate(() => document.fonts.ready)
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))))
  await page.waitForFunction(() => Boolean(document.querySelector('#root h1')), { timeout: 20_000 })

  const meta = await page.evaluate(() => ({
    title: document.title,
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '',
    description: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
  }))

  const expected = BASE + route
  if (!meta.title || meta.canonical !== expected) {
    throw new Error(`[prerender] ${route}: title/canonical incorrectos (${meta.title} / ${meta.canonical})`)
  }
  if (!meta.description) {
    throw new Error(`[prerender] ${route}: falta la meta description`)
  }

  const html = (await page.evaluate(() => `<!doctype html>\n${document.documentElement.outerHTML}`)).replace(
    /<html([^>]*)\sclass=""/,
    '<html$1',
  )
  return { html, meta }
}

try {
  const page = await browser.newPage()
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])

  const home = await renderRoute(page, '/')

  // Descubre las páginas de servicio desde los links de la home.
  const links = await page.$$eval('a[href^="/servicios/"]', (as) =>
    [...new Set(as.map((a) => a.getAttribute('href') ?? ''))],
  )
  const routes = links
    .map((href) => (href.endsWith('/') ? href : `${href}/`))
    .filter((href) => /^\/servicios\/[a-z0-9-]+\/$/.test(href))
    .sort()

  if (!routes.length) {
    throw new Error('[prerender] la home no tiene links a /servicios/<slug>/')
  }

  const results = [{ route: '/', ...home }]
  for (const route of routes) {
    results.push({ route, ...(await renderRoute(page, route)) })
  }

  for (const { route, html, meta } of results) {
    const file = route === '/' ? join(DIST, 'index.html') : join(DIST, route.replace(/^\/|\/$/g, ''), 'index.html')
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, html, 'utf8')
    console.log(`[prerender] ${route.padEnd(30)} ${(Buffer.byteLength(html) / 1024).toFixed(1)} KB  ${meta.title}`)
  }

  const today = new Date().toISOString().slice(0, 10)
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...results.flatMap(({ route }) => [
      '  <url>',
      `    <loc>${BASE}${route}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      '  </url>',
    ]),
    '</urlset>',
    '',
  ].join('\n')
  await writeFile(join(DIST, 'sitemap.xml'), sitemap, 'utf8')
  console.log(`[prerender] sitemap.xml con ${results.length} URLs`)
} finally {
  await browser.close()
  server.close()
}
