import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const name = 'suno-compose-skill'

/**
 * The bundle needs the skills registry. Declaring it as an inject makes the
 * plugin load only when that host service exists.
 */
export const inject = ['skills']

const here = dirname(fileURLToPath(import.meta.url))

/**
 * Minimal frontmatter reader for SKILL.md: `---` fenced `key: value` lines.
 * The value keeps everything after the first colon, so Chinese commas,
 * colons inside descriptions, quotes, and brackets are all safe.
 */
function parseSkillText(text) {
  const source = text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
  if (!source.startsWith('---\n')) return { meta: {}, body: source }

  const end = source.indexOf('\n---\n', 3)
  if (end === -1) return { meta: {}, body: source }

  const meta = {}
  for (const line of source.slice(4, end).split('\n')) {
    const match = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line)
    if (!match) continue
    meta[match[1]] = match[2].replace(/^['"]|['"]$/g, '').trim()
  }

  return { meta, body: source.slice(end + 5) }
}

export function apply(ctx) {
  const file = join(here, 'SKILL.md')
  let skill

  try {
    const { meta, body } = parseSkillText(readFileSync(file, 'utf8'))
    if (!meta.name || !body.trim()) {
      throw new Error('SKILL.md is missing a name or a body')
    }
    skill = {
      name: meta.name,
      description: meta.description ?? meta.name,
      content: body,
      source: 'runtime',
      path: file,
      // Lets the skill read references/*.md relative to its own directory.
      resourceBase: { kind: 'directory', path: here },
      invocation: { modelInvocable: true, userInvocable: true },
    }
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error)
    console.warn(`[suno-compose-skill] skill not registered: ${reason}`)
    return
  }

  ctx.effect(() => ctx.skills.register(skill))
}
