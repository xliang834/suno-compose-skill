// Repository self-check: frontmatter, locale JSON, bundle patch, content graph, privacy strings.
// Run with: npm run check
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const failures = []
const notes = []

function read(rel) {
  return readFileSync(join(root, rel), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
}

function walk(dir, out = []) {
  for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue
    const rel = dir ? `${dir}/${entry.name}` : entry.name
    if (entry.isDirectory()) walk(rel, out)
    else out.push(rel)
  }
  return out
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
if (skillBytes > 10240) notes.push(`SKILL.md is ${skillBytes} bytes (> 10 KiB), consider trimming`)

// 2. package.json + bundle patch
const pkg = JSON.parse(read('package.json'))
if (pkg.version !== '0.2.0') notes.push(`package.json version is ${pkg.version}`)
if (pkg.dsh?.bundle?.patch !== './cordis.patch.yml') failures.push('package.json: dsh.bundle.patch wrong')
if (pkg.exports?.['.'] !== './index.js') failures.push('package.json: exports["."] wrong')
for (const target of ['./index.js', './SKILL.md', 'references', 'locale', 'icon.svg', 'AGENTS.md', 'optional']) {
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

// 5. content graph: every reference linked from SKILL.md, every reference stamped with a version
for (const rel of walk('references')) {
  if (!rel.endsWith('.md')) continue
  const name = rel.slice('references/'.length)
  if (!skill.includes(`references/${name}`)) {
    failures.push(`${rel}: not linked from SKILL.md (add it to the reference list)`)
  }
  const head = read(rel).split('\n').slice(0, 6).join('\n')
  if (!/^>\s*(版本|Version)/m.test(head)) {
    failures.push(`${rel}: missing version stamp line (""> 版本：…"" or ""> Version: …"") in the first 6 lines`)
  }
}

// 6. no BOM: DSH validates package.json with a strict JSON.parse, a BOM breaks bundle install
const bomFiles = [
  ...walk('references'), ...walk('docs'), ...walk('optional'), ...walk('.github'),
  'package.json', 'cordis.patch.yml', 'index.js', 'SKILL.md', 'README.md', 'CHANGELOG.md',
  'LICENSE', 'locale/zh.json', 'locale/en.json', 'icon.svg',
]
for (const file of bomFiles) {
  const bytes = readFileSync(join(root, file))
  if (bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
    failures.push(`${file}: starts with a UTF-8 BOM (remove it; DSH rejects package.json with a BOM)`)
  }
}

// 7. privacy scan over every markdown/document file we own
const blocked = [
  ['C:\\Users\\ followed by a username', /C:\\Users\\[A-Za-z0-9_]/],
  ['account email', /xliang834@/],
  ['institute domain', /hkust/i],
  ['school mail domain', /@connect\./],
  ['classic GitHub token', /ghp_[A-Za-z0-9]{20,}/],
  ['fine-grained GitHub token', /github_pat_[A-Za-z0-9_]{20,}/],
]
const scanFiles = [
  ...walk('docs'),
  ...walk('references'),
  'SKILL.md', 'README.md', 'AGENTS.md', 'AGENTS.zh.md', 'CHANGELOG.md',
  'LICENSE', 'package.json', 'index.js', 'cordis.patch.yml',
  'locale/zh.json', 'locale/en.json', '.github/PULL_REQUEST_TEMPLATE.md',
]
for (const file of scanFiles) {
  const text = read(file)
  for (const [label, pattern] of blocked) {
    if (pattern.test(text)) failures.push(`${file}: contains blocked ${label}`)
  }
}

if (failures.length) {
  console.error('check failed:')
  for (const failure of failures) console.error(`  - ${failure}`)
  process.exit(1)
}

const scanned = scanFiles.length
console.log(`check ok: skill "${meta.name}", ${skillBytes} bytes SKILL.md, ${scanned} files scanned, ${walk('references').filter((f) => f.endsWith('.md')).length} references linked`)
for (const note of notes) console.log(`note: ${note}`)
void relative
