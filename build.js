import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { renderTariffNotesMarkup, renderTariffsMarkup } from './tariffs.js'
import { SETTLEMENTS_BY_OBLAST } from './settlements-data.js'

const output = new URL('./dist/', import.meta.url)
const stylesheets = ['styles.css', 'forms.css', 'brand.css', 'map.css', 'map-labels.css']
const publicFiles = [
  'index.html',
  'app.js',
  'tariffs.js',
  'favicon.svg',
  'ukrtelecom-logo.png',
  'favicon.ico',
  'apple-touch-icon.png',
  'fonts/dm-sans-latin.woff2',
  'fonts/manrope-latin.woff2',
  'fonts/manrope-cyrillic.woff2',
  'images/mercusys-mr30g.webp',
  'images/tp-link-tl-wr850n.webp',
  'images/gponlink-og.jpg',
  'images/gponlink-og-v2.jpg',
  'settlements-data.js',
  'robots.txt',
  'sitemap.xml',
  '.htaccess',
]

await rm(output, { recursive: true, force: true })
await mkdir(output, { recursive: true })
await mkdir(new URL('./dist/images/', import.meta.url), { recursive: true })
await mkdir(new URL('./dist/fonts/', import.meta.url), { recursive: true })
await mkdir(new URL('./dist/api/', import.meta.url), { recursive: true })
for (const file of publicFiles) {
  await cp(new URL(`./${file}`, import.meta.url), new URL(`./dist/${file}`, import.meta.url))
}
await cp(new URL('./cityhost/lead.php', import.meta.url), new URL('./dist/api/lead.php', import.meta.url))
await writeFile(new URL('./dist/api/settlements.json', import.meta.url), JSON.stringify(SETTLEMENTS_BY_OBLAST), 'utf8')

const css = []
for (const file of stylesheets) css.push((await readFile(new URL(`./${file}`, import.meta.url), 'utf8')).replace(/^\uFEFF/, ''))
await writeFile(new URL('./dist/site.css', import.meta.url), css.join('\n'), 'utf8')

const indexPath = new URL('./dist/index.html', import.meta.url)
const indexHtml = await readFile(indexPath, 'utf8')
const stylesheetLinks = /(?:[ \t]*<link rel="stylesheet" href="\/(?:styles|forms|brand|map|map-labels)\.css">\r?\n?){5}/
if (!stylesheetLinks.test(indexHtml)) throw new Error('Expected the five stylesheet links in index.html')
const bundledHtml = indexHtml.replace(stylesheetLinks, '  <link rel="stylesheet" href="/site.css">\n')
const tariffPlaceholder = '<div class="tariff-grid" id="tariff-grid"></div>'
if (bundledHtml.split(tariffPlaceholder).length !== 2) throw new Error('Expected exactly one tariff grid placeholder in index.html')
await writeFile(indexPath, bundledHtml.replace(tariffPlaceholder, '<div class="tariff-grid" id="tariff-grid">' + renderTariffsMarkup() + '</div><div class="tariff-offer-notes">' + renderTariffNotesMarkup() + '</div>'), 'utf8')
console.log(`Built ${publicFiles.length + 3} public files into dist/`)
