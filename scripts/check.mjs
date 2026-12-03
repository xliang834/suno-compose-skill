// Repository self-check: frontmatter, locale JSON, bundle patch, privacy strings.
// Run with: npm run check
import { readFileSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const failures = []
const notes = []

function read(rel) {
  return readFileSync(join(root, rel), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
}

function parseFrontmatter(text) {
  if (!text.startsWith('---\n')) return { meta: {}, body: text }
  const end = text.indexOf('\n---\n', 3)
  if (end === -1) return { meta: {}, body: text }
  const meta = {}
  for (const line of text.slice(4, end).split('\n')) {
    const match = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line)
    if (match) meta[match[1]] = match[2].trim()
  }
  return { meta, body: text.slice(end + 5) }
}

// 1. SKILL.md
const skill = read('SKILL.md')
const { meta, body } = parseFrontmatter(skill)
if (!meta.name) failures.push('SKILL.md: missing frontmatter name')
if (!meta.description) failures.push('SKILL.md: missing frontmatter description')
if (!body.trim()) failures.push('SKILL.md: empty body')
const skillBytes = statSync(join(root, 'SKILL.md')).size
if (skillBytes > 9216) notes.push(`SKILL.md is ${skillBytes} bytes (> 9 KiB), consider trimming`)

// 2. package.json + bundle patch
const pkg = JSON.parse(read('package.json'))
if (pkg.dsh?.bundle?.patch !== './cordis.patch.yml') failures.push('package.json: dsh.bundle.patch wrong')
if (pkg.exports?.['.'] !== './index.js') failures.push('package.json: exports["."] wrong')
for (const target of ['./index.js', './SKILL.md', 'references', 'locale', 'icon.svg']) {
  try {
    statSync(join(root, target))
  } catch {
    failures.push(`missing file: ${target}`)
  }
}
const patch = read('cordis.patch.yml')
if (!/-\s*insert:/.test(patch) || !patch.includes(`name: ${pkg.name}`)) {
  failures.push('cordis.patch.yml: expected an insert entry naming the package')
}

// 3. locale
for (const locale of ['zh', 'en']) {
  const json = JSON.parse(read(`locale/${locale}.json`))
  for (const key of ['title', 'description', 'detail']) {
    if (!json.meta?.[key]) failures.push(`locale/${locale}.json: meta.${key} missing`)
  }
}

// 4. icon size
if (statSync(join(root, 'icon.svg')).size > 256 * 1024) failures.push('icon.svg exceeds 256 KiB')

// 5. privacy scan (owner handle in the repository URL is expected and allowed)
const blocked = ['C:\\Users\\', 'xliang834@', 'hkust', '@connect.', 'ghp_', 'github_pat_']
const scanned = ['README.md', 'SKILL.md', 'CHANGELOG.md', 'package.json', 'index.js',
  'references/prompting.md', 'references/modes.md', 'references/upload-and-login.md',
  'locale/zh.json', 'locale/en.json']
for (const file of scanned) {
  const text = read(file)
  for (const needle of blocked) {
    if (text.toLowerCase().includes(needle.toLowerCase())) failures.push(`${file}: contains blocked string "${needle}"`)
  }
}

if (failures.length) {
  console.error('check failed:')
  for (const failure of failures) console.error(`  - ${failure}`)
  process.exit(1)
}

console.log(`check ok: skill "${meta.name}", ${skillBytes} bytes SKILL.md, ${scanned.length} files scanned`)
for (const note of notes) console.log(`note: ${note}`)
