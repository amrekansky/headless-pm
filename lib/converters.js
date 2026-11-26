export function parseFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) return { meta: {}, body: content }
  const meta = {}
  for (const line of match[1].split('\n')) {
    const colonIdx = line.indexOf(':')
    if (colonIdx === -1 || line.startsWith(' ')) continue
    const key = line.slice(0, colonIdx).trim()
    const val = line.slice(colonIdx + 1).trim()
    meta[key] = val
  }
  return { meta, body: match[2] }
}

export function convertForClaude(content) {
  return content
}

export function convertForCodex(content) {
  const { meta, body } = parseFrontmatter(content)
  const name = meta.name || ''
  const description = meta.description || ''
  const shortDesc = description.length > 60 ? description.slice(0, 57) + '...' : description
  const adaptedBody = body.replace(/CLAUDE\.md/g, 'AGENTS.md')

  const escapeYaml = v => v.replace(/\\/g, '\\\\').replace(/"/g, '\\"')
  return `---\nname: "${escapeYaml(name)}"\ndescription: "${escapeYaml(description)}"\nmetadata:\n  short-description: "${escapeYaml(shortDesc)}"\n---\n${adaptedBody}`
}

const TOML_ESCAPES = { '\\': '\\\\', '"': '\\"', '\n': '\\n', '\t': '\\t', '\r': '\\r' }
const tomlEscape = (text, pattern) =>
  text.replace(pattern, ch => TOML_ESCAPES[ch] ?? '\\u' + ch.charCodeAt(0).toString(16).padStart(4, '0'))

// TOML basic string "..." with backslashes, quotes and control characters escaped.
export function tomlString(value) {
  return `"${tomlEscape(String(value), /[\\"\u0000-\u001f\u007f]/g)}"`
}

// TOML multi-line string that reads back exactly as `text`. A literal string
// (''' ... ''') needs no escaping but cannot hold ''' or control characters;
// otherwise use a basic multi-line string with escapes.
export function tomlMultiline(text) {
  if (!text.includes("'''") && !/[\u0000-\u0008\u000b-\u001f\u007f]/.test(text)) {
    return `'''\n${text}'''`
  }
  return `"""\n${tomlEscape(text, /[\\"\u0000-\u0008\u000b-\u001f\u007f]/g)}"""`
}

export function convertForCodexAgent(content) {
  const { meta, body } = parseFrontmatter(content)
  const name = meta.name || ''
  const description = meta.description || ''
  const adaptedBody = body.replace(/CLAUDE\.md/g, 'AGENTS.md')
  return `name = ${tomlString(name)}\ndescription = ${tomlString(description)}\ndeveloper_instructions = ${tomlMultiline(adaptedBody + '\n')}\n`
}
