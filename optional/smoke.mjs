// Read-only self-check for the suno-compose-skill repository.
// Verifies that the documented claims still match the world: static consistency,
// cited evidence links, anonymous Suno boundaries, and (optionally) a real browser.
//
// Guarantees: every network call is a GET to a public page. This script never
// logs in, never uploads, never generates, and never spends credits.
//
// Usage:
//   node optional/smoke.mjs            # static + network
//   node optional/smoke.mjs --offline  # static only
//   node optional/smoke.mjs --browser  # additionally drive a real browser (needs playwright)
//   node optional/smoke.mjs --json     # machine-readable report on stdout
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const args = new Set(process.argv.slice(2))
const OFFLINE = args.has('--offline')
const JSON_OUT = args.has('--json')
const WITH_BROWSER = args.has('--browser')

const results = []
let sunoReachable = null
function record(check, status, detail) {
  results.push({ check, status, detail })
}

function fail(check, detail) { record(check, 'fail', detail) }
function warn(check, detail) { record(check, 'warn', detail) }
function ok(check, detail = '') { record(check, 'ok', detail) }

function read(rel) {
  return readFileSync(join(root, rel), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
}

// ---------------------------------------------------------------- static checks
const refs = existsSync(join(root, 'references')) ? readdirSync(join(root, 'references')).filter((f) => f.endsWith('.md')) : []
const skill = read('SKILL.md')

if (!/^---\n[\s\S]*?\n---\n/.test(skill)) fail('skill.frontmatter', 'SKILL.md has no frontmatter block')
else if (!/^name:\s*suno-compose\s*$/m.test(skill)) fail('skill.frontmatter', 'frontmatter name is not suno-compose')
else ok('skill.frontmatter', 'name: suno-compose')

for (const ref of refs) {
  const text = read(`references/${ref}`)
  if (!skill.includes(`references/${ref}`)) fail(`skill.link.${ref}`, `SKILL.md does not reference references/${ref}`)
  if (!/^>\s*(版本|Version)/m.test(text.split('\n').slice(0, 6).join('\n'))) fail(`reference.stamp.${ref}`, `${ref} is missing a version stamp in its first 6 lines`)
}
if (refs.length) ok('references', `${refs.length} appendices, all linked and stamped`)

for (const locale of ['zh', 'en']) {
  try {
    const json = JSON.parse(read(`locale/${locale}.json`))
    for (const key of ['title', 'description', 'detail']) if (!json.meta?.[key]) fail(`locale.${locale}`, `meta.${key} missing`)
  } catch (error) {
    fail(`locale.${locale}`, `invalid JSON: ${error.message}`)
  }
}

const matrix = read('docs/capability-matrix.md')
const grades = new Set(['none', 'documented-by-plugin', 'observed', 'verified'])
let rows = 0
for (const line of matrix.split('\n')) {
  if (!line.startsWith('| ') || line.startsWith('| ---') || /^\|\s*(能力域|日期|等级|状态)/.test(line)) continue
  const cells = line.split('|').map((c) => c.trim())
  if (cells.length < 12) continue
  rows += 1
  if (!grades.has(cells[4])) fail('matrix.grade', `row "${cells[1]}" has unknown grade "${cells[4]}"`)
  const evidence = cells[5] || ''
  if (!/2026-/.test(evidence) && !/(SKILL\.md:|references\/)/.test(evidence)) {
    warn('matrix.evidence', `row "${cells[1]}" has neither a date nor a source pointer`)
  }
}
if (rows >= 15) ok('matrix.rows', `${rows} capability rows parsed`)
else fail('matrix.rows', `only ${rows} rows parsed — header shape changed?`)

const pkg = JSON.parse(read('package.json'))
const latestRelease = /^## (\d+\.\d+\.\d+)/m.exec(read('CHANGELOG.md'))
if (latestRelease && latestRelease[1] !== pkg.version) {
  warn('release.version', `CHANGELOG says ${latestRelease[1]}, package.json says ${pkg.version}`)
}

// ------------------------------------------------------------- evidence links
function collectUrls() {
  const files = ['README.md', 'SKILL.md', ...refs.map((r) => `references/${r}`),
    'docs/capability-matrix.md', 'docs/tasks.zh.md', 'docs/tasks.en.md']
  const urls = new Set()
  for (const file of files) {
    if (!existsSync(join(root, file))) continue
    for (const match of read(file).matchAll(/https?:\/\/[^\s)\]"'<>`]+/g)) {
      const url = match[0].replace(/[.,;]+$/, '')
      if (/shields\.io|badge\.svg|github\.com\/xliang834\/suno-compose-skill\/actions/.test(url)) continue
      urls.add(url)
    }
  }
  return [...urls]
}

async function probe(url) {
  const started = Date.now()
  try {
    const response = await fetch(url, {
      method: 'GET',
      redirect: 'manual',
      headers: { 'User-Agent': 'suno-compose-skill smoke (read-only)' },
      signal: AbortSignal.timeout(12000),
    })
    return { url, status: response.status, ms: Date.now() - started }
  } catch (error) {
    return { url, status: 0, error: error.message, ms: Date.now() - started }
  }
}

// ----------------------------------------------------------- suno boundaries
async function checkSunoBoundaries() {
  if (sunoReachable === false) {
    warn('suno.checks', 'skipped — suno.com is unreachable from this machine')
    return
  }
  const targets = [
    ['suno.home', 'https://suno.com/'],
    ['suno.pricing', 'https://suno.com/pricing'],
    ['suno.stems', 'https://suno.com/stem-separation'],
    ['suno.create.anonymous', 'https://suno.com/create'],
    ['suno.library.anonymous', 'https://suno.com/me'],
  ]
  const checks = await Promise.all(targets.map(async ([name, url]) => [name, url, await probe(url)]))
  for (const [name, , result] of checks) {
    if (result.status === 0) warn(name, `network error: ${result.error}`)
    else if (result.status >= 400) fail(name, `HTTP ${result.status} (${Math.round(result.ms)}ms)`)
    else ok(name, `HTTP ${result.status}`)
  }

  // The docs claim anonymous /create and /me land on the login page. A 3xx to
  // login, or a 200 that contains the sign-in form, both satisfy it.
  try {
    const response = await fetch('https://suno.com/create', { redirect: 'follow', headers: { 'User-Agent': 'suno-compose-skill smoke' } })
    const text = (await response.text()).slice(0, 200000).toLowerCase()
    const loginish = /sign in|log in|continue with google|accounts\.google\.com/.test(text)
    if (loginish) ok('suno.anonymous.boundary', 'anonymous /create shows a sign-in page')
    else warn('suno.anonymous.boundary', 'could not confirm the anonymous redirect (page may be client-rendered)')
  } catch (error) {
    warn('suno.anonymous.boundary', `fetch failed: ${error.message}`)
  }
}

// --------------------------------------------------------------- browser tier
async function checkBrowser() {
  let chromium
  try {
    ({ chromium } = await import('playwright'))
  } catch {
    warn('browser', 'playwright not installed — skipped (npm i -D playwright && npx playwright install chromium)')
    return
  }
  const browser = await chromium.launch({ headless: true, args: ['--disable-blink-features=AutomationControlled'] })
  try {
    const page = await browser.newPage()
    const visited = []
    page.on('framenavigated', (frame) => { if (frame === page.mainFrame()) visited.push(frame.url()) })
    await page.goto('https://suno.com/create', { waitUntil: 'domcontentloaded', timeout: 30000 })
    const webdriver = await page.evaluate(() => navigator.webdriver)
    const finalUrl = page.url()
    const onLogin = /login|signin|accounts\.google|auth/i.test(finalUrl) || /sign in|log in|continue with google/i.test((await page.textContent('body'))?.slice(0, 5000) || '')
    if (onLogin) ok('browser.anonymous.boundary', `anonymous /create lands on ${finalUrl}`)
    else warn('browser.anonymous.boundary', `anonymous /create ended at ${finalUrl} — verify manually`)

    // The mitigate Chrome flag is documented; report it, never assert on it.
    if (webdriver === false) ok('browser.webdriver', 'navigator.webdriver === false (mitigation active)')
    else warn('browser.webdriver', `navigator.webdriver === ${webdriver} — the documented launch flag may not be applied`)
  } catch (error) {
    fail('browser', `playwright run failed: ${error.message}`)
  } finally {
    await browser.close()
  }
}

// --------------------------------------------------------------------- report
if (!OFFLINE) {
  // Distinguish "the repository is wrong" from "this machine cannot reach Suno".
  const preflight = await probe('https://suno.com/')
  sunoReachable = preflight.status > 0
  if (sunoReachable) ok('network.suno', `reachable in ${preflight.ms}ms`)
  else warn('network.suno', 'suno.com is unreachable from this machine (local egress may be restricted); Suno checks skipped — rerun where Suno is reachable')

  const urls = collectUrls().filter((url) => sunoReachable || !/https?:\/\/([a-z0-9-]+\.)*suno\.com/i.test(url))
  const unique = [...new Set(urls)]
  const probed = await Promise.all(unique.map((url) => probe(url)))
  const dead = probed.filter((p) => p.status === 404 || p.status === 410)
  const broken = probed.filter((p) => p.status === 0)
  if (dead.length) for (const d of dead) fail(`link ${d.url}`, `HTTP ${d.status} — evidence link is gone`)
  if (broken.length) for (const b of broken) warn(`link ${b.url}`, `${b.error}`)
  ok('links', `${probed.length - dead.length - broken.length}/${probed.length} resolvable`)
  await checkSunoBoundaries()
}

if (WITH_BROWSER && !OFFLINE) await checkBrowser()

if (JSON_OUT) {
  console.log(JSON.stringify({ root, offline: OFFLINE, results }, null, 2))
} else {
  for (const r of results) {
    const mark = r.status === 'ok' ? 'ok  ' : r.status === 'warn' ? 'warn' : 'FAIL'
    console.log(`[${mark}] ${r.check}${r.detail ? ` — ${r.detail}` : ''}`)
  }
  const failed = results.filter((r) => r.status === 'fail').length
  const warned = results.filter((r) => r.status === 'warn').length
  console.log(`\n${results.length - failed - warned} ok, ${warned} warn, ${failed} fail`)
}
process.exit(results.some((r) => r.status === 'fail') ? 1 : 0)
