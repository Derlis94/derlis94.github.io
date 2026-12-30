import assert from 'node:assert/strict'
import { lstatSync, readdirSync, readFileSync } from 'node:fs'
import { posix, sep } from 'node:path'
import test from 'node:test'

const read = file => readFileSync(file, 'utf8')
const list = root => readdirSync(root, { recursive: true })
  .map(path => path.split(sep).join('/'))
  .filter(path => !lstatSync(root + '/' + path).isDirectory())

const files = list('dist')
const html = read('dist/index.html')
const cv = 'documents/CV_Derlis_Escobar_Publico_v1.2.pdf'
const resources = [cv, 'profile.jpg', 'profile-448.webp', 'profile-800.webp',
  'favicon.svg', 'robots.txt', 'sitemap.xml']

test('Los imports locales respetan las mayúsculas incluso en Windows', () => {
  const sources = list('src')
  assert.equal(new Set(sources.map(path => path.toLowerCase())).size, sources.length)
  for (const file of sources.filter(path => /\.tsx?$/.test(path))) {
    for (const [, spec] of read('src/' + file).matchAll(/import\s+(?:[^'"]*?\sfrom\s+)?['"](\.[^'"]+)['"]/g)) {
      const path = posix.join(posix.dirname(file), spec)
      assert.ok(['', '.ts', '.tsx'].some(ext => sources.includes(path + ext)), file + ' -> ' + spec)
    }
  }
})

test('Solo se distribuyen archivos del sitio y las capturas autorizadas', () => {
  const screenshots = ['filtros', 'nuevo', 'postgresql', 'postgresql-preview', 'resumen', 'resumen-preview']
  const allowed = new Set(['index.html', ...resources])
  for (const name of screenshots) {
    const matches = files.filter(file => file.startsWith('assets/' + name + '-') && file.endsWith('.webp'))
    const source = readFileSync('src/assets/projects/' + name + '.webp')
    const found = matches.find(file => source.equals(readFileSync('dist/' + file)))
    assert.ok(found, name)
    allowed.add(found)
  }
  for (const [, path] of html.matchAll(/(?:href|src)="\/(assets\/index-[\w-]+\.(?:js|css))"/g)) {
    allowed.add(path)
  }
  assert.ok([...allowed].some(path => path.endsWith('.js')))
  assert.ok([...allowed].some(path => path.endsWith('.css')))
  assert.deepEqual(new Set(files), allowed)
  for (const file of files) assert.ok(lstatSync('dist/' + file).isFile(), file)
  for (const file of resources) {
    assert.ok(readFileSync('dist/' + file).equals(readFileSync('public/' + file)), file)
  }
})

test('La portada y los recursos apuntan a la raíz de GitHub Pages', () => {
  const url = 'https://derlis94.github.io/'
  assert.ok(html.includes('rel="canonical" href="' + url + '"'))
  assert.ok(html.includes('href="/favicon.svg"'))
  assert.ok(read('dist/sitemap.xml').includes('<loc>' + url + '</loc>'))
  assert.ok(read('dist/robots.txt').includes(url + 'sitemap.xml'))
  const js = read('dist/' + files.find(file => file.endsWith('.js')))
  for (const path of [cv, 'profile-448.webp', 'profile-800.webp']) assert.ok(js.includes('/' + path))
  assert.ok(js.includes('https://www.linkedin.com/in/derlis-escobar'))
  assert.ok(js.includes('Las capturas muestran datos ficticios'))
})
