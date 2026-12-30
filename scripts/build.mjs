import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { transformSync } from 'esbuild'
import { zipSync } from 'fflate'

const dir = 'windows-xp-retro'
const limit = 512 * 1024
const manifest = readFileSync(`${dir}/theme.json`)
const match = /^2\.(\d+)\.(\d+)$/.exec(JSON.parse(manifest).version)
if (!match) throw new Error('Expected a numeric 2.x.n theme version')
const [, target, revision] = match.map(Number)
// Kettu 0.1.x used its patch number directly (e.g. 2.111.1).
const minor = target < 200 ? 1 : Math.floor(target / 100)
const patch = target < 200 ? target : target % 100
const version = `2.0.${minor}.${patch}.${revision}`

// Keep the cascade explicit. Transform without bundling so asset URLs stay relative to theme.css.
const sources = ['src/theme.css', 'src/kettu-0.2.1.css']
const source = sources.map(file => readFileSync(file, 'utf8')).join('\n')
const { code, warnings } = transformSync(source, {
  loader: 'css', charset: 'utf8', minifyWhitespace: true,
  // Syntax minification removes explicit "&" from nested selectors that Kettu needs.
  minifySyntax: false, minifyIdentifiers: false, sourcefile: 'theme.css'
})
if (warnings.length) throw new Error(warnings.map(w => w.text).join('\n'))
const css = Buffer.from(code)
if (css.length > limit) throw new Error(`theme.css exceeds ${limit} bytes by ${css.length - limit}`)

const files = { 'theme.json': manifest, 'theme.css': css }
function addAssets(folder) {
  for (const entry of readdirSync(`${dir}/${folder}`, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'Thumbs.db') continue
    const path = folder + '/' + entry.name
    if (entry.isDirectory()) addAssets(path)
    else if (entry.isFile()) files[path] = readFileSync(`${dir}/${path}`)
    else throw new Error(`Unexpected asset: ${path}`)
  }
}
addAssets('assets')
for (const [, path] of manifest.toString().matchAll(/"(assets\/[^"]+)"/g)) {
  if (!files[path]) throw new Error(`Missing theme.json asset: ${path}`)
}
for (const [, path] of code.matchAll(/url\(["']?(assets\/[^"')]+)["']?\)/g)) {
  if (!files[path]) throw new Error(`Missing CSS asset: ${path}`)
}
const output = `${dir}/theme.css`
console.log(`v${version} · theme.css ${css.length} bytes · ${limit - css.length} bytes free`)
if (process.argv.includes('--check')) {
  if (!css.equals(readFileSync(output))) throw new Error('Generated theme.css is stale. Run npm run build.')
} else {
  const zip = zipSync(files, { level: 9, mtime: new Date(2000, 0, 1) })
  mkdirSync('dist', { recursive: true })
  const path = `dist/${dir}-v${version}.zip`
  writeFileSync(output, css)
  writeFileSync(path, zip)
  console.log(path)
}
