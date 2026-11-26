import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm, readdir, access, readFile, writeFile, mkdir } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { constants } from 'node:fs'

// Every test that touches HOME gets its own fresh, empty one (withHome), so
// tests never depend on what an earlier test left behind and can run alone.
const realHome = process.env.HOME
const sandbox = await mkdtemp(join(tmpdir(), 'headless-pm-test-'))
process.env.HOME = sandbox
test.after(async () => {
  process.env.HOME = realHome
  await rm(sandbox, { recursive: true, force: true })
})

async function withHome(fn) {
  const prev = process.env.HOME
  const home = await mkdtemp(join(tmpdir(), 'headless-pm-home-'))
  process.env.HOME = home
  try { return await fn(home) } finally {
    process.env.HOME = prev
    await rm(home, { recursive: true, force: true })
  }
}
const quiet = async fn => { const l = console.log; console.log = () => {}; try { return await fn() } finally { console.log = l } }

const { installTools } = await import('../lib/installer.js')

test('installTools creates ~/.headless/pm/ directory', async () => {
  await withHome(async home => {
    await installTools()
    await access(join(home, '.headless', 'pm'), constants.F_OK)
  })
})

test('installTools copies pm-interview-prep and pm-sprint-brief', async () => {
  await withHome(async home => {
    await installTools()
    const tools = await readdir(join(home, '.headless', 'pm'))
    assert.ok(tools.includes('pm-interview-prep'))
    assert.ok(tools.includes('pm-sprint-brief'))
  })
})

test('installTools copies pm-feedback-cluster', async () => {
  await withHome(async home => {
    await installTools()
    const tools = await readdir(join(home, '.headless', 'pm'))
    assert.ok(tools.includes('pm-feedback-cluster'))
  })
})

test('run.sh in free tools is executable', async () => {
  await withHome(async home => {
    await installTools()
    const runSh = join(home, '.headless', 'pm', 'pm-interview-prep', 'run.sh')
    await access(runSh, constants.X_OK)
  })
})

const repoPm = new URL('../skills/pm/', import.meta.url)
const playbookNames = async () => (await readdir(new URL('playbooks/', repoPm)))
  .filter(f => f.endsWith('.md') && !f.endsWith('.template.md'))
  .map(f => f.replace(/\.md$/, ''))

const corePlaybooks = ['pm-release-lifecycle', 'pm-discover', 'pm-define', 'pm-plan', 'pm-launch', 'pm-learn',
  'pm-prd', 'pm-roadmap', 'pm-sprint-plan', 'cusdev', 'pm-status', 'market-sizing', 'dashboard',
  'pm-incident-response', 'pm-nps-csat', 'pm-sla-slo', 'pm-customer-health', 'pm-pricing-changes',
  'pm-sunset-deprecation', 'pm-feature-flags']

test('core playbooks exist inside the pm skill', async () => {
  const names = await playbookNames()
  for (const n of corePlaybooks) assert.ok(names.includes(n), `missing playbook ${n}`)
})

test('skills/ holds a single entry point: pm', async () => {
  const dirs = (await readdir(new URL('../skills/', import.meta.url), { withFileTypes: true }))
    .filter(e => e.isDirectory()).map(e => e.name)
  assert.deepEqual(dirs, ['pm'])
})

test('pm SKILL.md routes through the index, learns, and adapts', async () => {
  const content = await readFile(new URL('SKILL.md', repoPm), 'utf8')
  for (const s of ['INDEX.md', 'playbooks/dashboard.md', '~/.headless/pm/learned/', '~/.headless/pm/profile.md', 'Never turn a request']) {
    assert.ok(content.includes(s), `SKILL.md should mention ${s}`)
  }
  const desc = content.match(/^description:\s*(.+)$/m)[1]
  assert.ok(desc.length <= 1024, `description too long: ${desc.length}`)
})

test('pm SKILL.md makes learning concrete: learned index first, templates, corrections, profile limits', async () => {
  const content = await readFile(new URL('SKILL.md', repoPm), 'utf8')
  assert.ok(content.split('\n').length < 170, 'SKILL.md should stay compact')
  const step3 = content.slice(content.indexOf('3. **Pick the method.**'), content.indexOf('4. **Ask only'))
  assert.ok(step3.indexOf('~/.headless/pm/learned/INDEX.md') >= 0, 'step 3 should read learned/INDEX.md')
  assert.ok(step3.indexOf('~/.headless/pm/learned/INDEX.md') < step3.indexOf('`INDEX.md`'), 'learned index comes before the base index')
  for (const s of ['templates/learned-playbook.md', 'templates/profile.md', 'learned: YYYY-MM-DD',
    'source: research|user|correction', 'based_on:', '.pm/playbooks/', 'Never store', 'Never edit files in this skill folder']) {
    assert.ok(content.includes(s), `SKILL.md should mention ${s}`)
  }
  assert.ok(!content.includes('ё'), 'no letter yo')
})

test('learning templates ship with the skill and stay out of the playbook index', async () => {
  const lp = await readFile(new URL('templates/learned-playbook.md', repoPm), 'utf8')
  for (const k of ['name:', 'description:', 'learned:', 'source:', 'based_on:']) assert.ok(lp.includes(k), `template lacks ${k}`)
  await access(new URL('templates/profile.md', repoPm), constants.F_OK)
  const index = await readFile(new URL('INDEX.md', repoPm), 'utf8')
  assert.ok(!index.includes('learned-playbook') && !index.includes('`profile`'), 'templates must not be listed as playbooks')
  const { installSkills: install } = await import('../lib/installer.js')
  await withHome(async home => {
    await quiet(() => install(null, ['claude']))
    for (const t of ['learned-playbook.md', 'profile.md']) {
      await access(join(home, '.claude', 'skills', 'pm', 'templates', t), constants.F_OK)
    }
  })
})

test('INDEX.md is in sync with playbooks/', async () => {
  const { buildIndex } = await import('../scripts/build-index.js')
  const onDisk = await readFile(new URL('INDEX.md', repoPm), 'utf8')
  assert.equal(onDisk, buildIndex(), 'run: npm run index')
})

test('every playbook has frontmatter with matching name and a description, no HTML comments in it', async () => {
  const { parseFrontmatter } = await import('../lib/converters.js')
  for (const name of await playbookNames()) {
    const raw = await readFile(new URL(`playbooks/${name}.md`, repoPm), 'utf8')
    assert.ok(raw.startsWith('---\n'), `${name}: frontmatter must be on line 1`)
    const { meta } = parseFrontmatter(raw)
    assert.equal(meta.name, name, `${name}: name mismatch`)
    assert.ok(meta.description && meta.description.length > 20, `${name}: description missing`)
    const fm = raw.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? ''
    assert.ok(!fm.includes('<!--'), `${name}: HTML comment inside frontmatter`)
  }
})

test('playbooks point only at knowledge files that exist', async () => {
  const kb = new Set(await readdir(new URL('knowledge/', repoPm)))
  for (const name of await playbookNames()) {
    const raw = await readFile(new URL(`playbooks/${name}.md`, repoPm), 'utf8')
    assert.ok(!raw.includes('~/.headless/pm/knowledge'), `${name}: old knowledge path`)
    for (const m of raw.matchAll(/`knowledge\/([^`]+\.md)`/g)) {
      assert.ok(kb.has(m[1]), `${name}: missing knowledge/${m[1]}`)
    }
  }
})

test('installTools removes retired tools but keeps everything else', async () => {
  await withHome(async home => {
    const pm = join(home, '.headless', 'pm')
    await mkdir(join(pm, 'pm-competitive-scan'), { recursive: true })
    await mkdir(join(pm, 'my-own-notes'), { recursive: true })
    await mkdir(join(pm, 'learned'), { recursive: true })
    await writeFile(join(pm, 'installed-skills.json'), '["pm"]')

    await installTools()
    const entries = await readdir(pm)
    assert.ok(!entries.includes('pm-competitive-scan'), 'retired tool should be removed')
    assert.ok(entries.includes('my-own-notes'), 'user folder must survive')
    assert.ok(entries.includes('installed-skills.json'), 'manifest must survive')
    assert.ok(entries.includes('learned'), 'learned playbooks must survive')
  })
})

// --- converters ---
const { parseFrontmatter, convertForClaude, convertForCodex } = await import('../lib/converters.js')

const SAMPLE_SKILL = `---
name: pm-sprint
description: Orchestrate a full sprint cycle — routes to pm-capacity, pm-backlog.
mcp_output:
  primary: jira
  fallback: notion
---

# /pm-sprint

You are a delivery coach. Read CLAUDE.md for project context.
`

test('parseFrontmatter extracts name and description', () => {
  const { meta, body } = parseFrontmatter(SAMPLE_SKILL)
  assert.equal(meta.name, 'pm-sprint')
  assert.equal(meta.description, 'Orchestrate a full sprint cycle — routes to pm-capacity, pm-backlog.')
  assert.ok(body.includes('# /pm-sprint'))
})

test('convertForClaude returns content verbatim', () => {
  const result = convertForClaude(SAMPLE_SKILL)
  assert.equal(result, SAMPLE_SKILL)
})

test('convertForCodex replaces CLAUDE.md with AGENTS.md', () => {
  const result = convertForCodex(SAMPLE_SKILL)
  assert.ok(!result.includes('CLAUDE.md'))
  assert.ok(result.includes('AGENTS.md'))
})

test('convertForCodex has YAML frontmatter with name and description', () => {
  const result = convertForCodex(SAMPLE_SKILL)
  assert.ok(result.startsWith('---\n'))
  assert.ok(result.includes('name: "pm-sprint"'))
  assert.ok(result.includes('description: "Orchestrate a full sprint cycle'))
  assert.ok(result.includes('metadata:'))
  assert.ok(result.includes('short-description:'))
})

// --- detectCLIs ---
const { detectCLIs } = await import('../lib/installer.js')

test('detectCLIs returns array', async () => {
  const clis = await detectCLIs()
  assert.ok(Array.isArray(clis))
})

test('detectCLIs only includes known cli names', async () => {
  const clis = await detectCLIs()
  const valid = new Set(['claude', 'codex', 'antigravity'])
  for (const cli of clis) {
    assert.ok(valid.has(cli), `unexpected cli: ${cli}`)
  }
})

// --- cross-CLI installSkills ---
const { installSkills } = await import('../lib/installer.js')

test('installSkills writes SKILL.md to ~/.claude/skills/', async () => {
  await withHome(async home => {
    await installSkills(null, ['claude'])
    const entries = await readdir(join(home, '.claude', 'skills', 'pm'))
    assert.ok(entries.includes('SKILL.md'), `got ${entries}`)
  })
})

test('installSkills writes pm to Antigravity', async () => {
  await withHome(async home => {
    await installSkills(null, ['antigravity'])
    await access(join(home, '.gemini', 'antigravity-cli', 'skills', 'pm', 'SKILL.md'), constants.F_OK)
    await access(join(home, '.gemini', 'antigravity-cli', 'skills', 'pm', 'INDEX.md'), constants.F_OK)
  })
})

test('installSkills writes SKILL.md to ~/.agents/skills/ for Codex', async () => {
  await withHome(async home => {
    await installSkills(null, ['codex'])
    const skillPath = join(home, '.agents', 'skills', 'pm', 'SKILL.md')
    await access(skillPath, constants.F_OK)
    const content = await readFile(skillPath, 'utf8')
    assert.ok(content.startsWith('---\n'))
    assert.ok(content.includes('name: "pm"'))
  })
})

test('installSkills writes to all CLIs when all provided', async () => {
  await withHome(async home => {
    await installSkills(null, ['claude', 'codex', 'antigravity'])
    await access(join(home, '.claude', 'skills', 'pm', 'SKILL.md'), constants.F_OK)
    await access(join(home, '.gemini', 'antigravity-cli', 'skills', 'pm', 'SKILL.md'), constants.F_OK)
    await access(join(home, '.agents', 'skills', 'pm', 'SKILL.md'), constants.F_OK)
  })
})

// --- cross-CLI MCP ---
test('installMcpServers skips gracefully when no CLIs detected', async () => {
  const { installMcpServers } = await import('../lib/installer.js')
  await assert.doesNotReject(async () => {
    await installMcpServers(['linear'], [])
  })
})

// --- v0.6.0: MCP_SERVERS expansion ---
const { MCP_SERVERS: MCP_V060, installPrerequisiteSkills } = await import('../lib/installer.js')

test('MCP_SERVERS keeps the core integrations', () => {
  for (const name of ['notion', 'linear', 'jira', 'miro']) {
    assert.ok(MCP_V060.some(s => s.name === name), `${name} missing`)
  }
})

test('MCP_SERVERS includes google-sheets', () => {
  assert.ok(MCP_V060.some(s => s.name === 'google-sheets'))
})

test('MCP_SERVERS includes figma', () => {
  assert.ok(MCP_V060.some(s => s.name === 'figma'))
})

test('MCP_SERVERS includes slack', () => {
  assert.ok(MCP_V060.some(s => s.name === 'slack'))
})

test('MCP_SERVERS includes github', () => {
  assert.ok(MCP_V060.some(s => s.name === 'github'))
})

test('new MCP servers all use http transport', () => {
  const newServers = ['google-sheets', 'figma', 'slack', 'github']
  for (const name of newServers) {
    const s = MCP_V060.find(s => s.name === name)
    assert.ok(s, `${name} not found`)
    assert.equal(s.transport, 'http', `${name} should use http transport`)
  }
})

test('installPrerequisiteSkills is exported and is a function', () => {
  assert.equal(typeof installPrerequisiteSkills, 'function')
})

// --- v0.6.0: initWorkspace ---
const { initWorkspace, printStatusline: psLine } = await import('../lib/installer.js')

test('initWorkspace creates .pm/ directory in partial mode', async () => {
  const testDir = await mkdtemp(join(tmpdir(), 'pm-workspace-test-'))
  // Create a .md file to trigger partial mode (non-interactive)
  await writeFile(join(testDir, 'README.md'), '# Test project\n', 'utf8')

  const origCwd = process.cwd()
  process.chdir(testDir)
  try {
    await initWorkspace()
    await access(join(testDir, '.pm'), constants.F_OK)
  } finally {
    process.chdir(origCwd)
    await rm(testDir, { recursive: true, force: true })
  }
})

test('initWorkspace writes config.json with product TODO in partial mode', async () => {
  const testDir = await mkdtemp(join(tmpdir(), 'pm-workspace-test-'))
  await writeFile(join(testDir, 'spec.md'), '# Spec\n', 'utf8')

  const origCwd = process.cwd()
  process.chdir(testDir)
  try {
    await initWorkspace()
    const cfg = JSON.parse(await readFile(join(testDir, '.pm', 'config.json'), 'utf8'))
    assert.equal(cfg.product, 'TODO')
    assert.equal(cfg.phase, 'discover')
    assert.ok(cfg.sprintAnchor, 'sprintAnchor should be set')
    assert.equal(cfg.sprintCadence, 14)
  } finally {
    process.chdir(origCwd)
    await rm(testDir, { recursive: true, force: true })
  }
})

test('initWorkspace writes manifest.json as array', async () => {
  const testDir = await mkdtemp(join(tmpdir(), 'pm-workspace-test-'))
  await writeFile(join(testDir, 'notes.txt'), 'notes', 'utf8')

  const origCwd = process.cwd()
  process.chdir(testDir)
  try {
    await initWorkspace()
    const manifest = JSON.parse(await readFile(join(testDir, '.pm', 'manifest.json'), 'utf8'))
    assert.ok(Array.isArray(manifest))
    assert.ok(manifest.some(f => f.path === 'notes.txt'))
  } finally {
    process.chdir(origCwd)
    await rm(testDir, { recursive: true, force: true })
  }
})

test('initWorkspace writes STATE.md with ## Context section', async () => {
  const testDir = await mkdtemp(join(tmpdir(), 'pm-workspace-test-'))
  await writeFile(join(testDir, 'prd.md'), '# PRD\n', 'utf8')

  const origCwd = process.cwd()
  process.chdir(testDir)
  try {
    await initWorkspace()
    const state = await readFile(join(testDir, '.pm', 'STATE.md'), 'utf8')
    assert.ok(state.includes('## Context'))
    assert.ok(state.includes('## Hierarchy'))
    assert.ok(state.includes('## Burndown'))
    assert.ok(state.includes('## Changelog'))
  } finally {
    process.chdir(origCwd)
    await rm(testDir, { recursive: true, force: true })
  }
})

test('initWorkspace excludes node_modules from manifest', async () => {
  const testDir = await mkdtemp(join(tmpdir(), 'pm-workspace-test-'))
  await mkdir(join(testDir, 'node_modules', 'some-pkg'), { recursive: true })
  await writeFile(join(testDir, 'node_modules', 'some-pkg', 'readme.md'), '# pkg', 'utf8')
  await writeFile(join(testDir, 'real-doc.md'), '# doc', 'utf8')

  const origCwd = process.cwd()
  process.chdir(testDir)
  try {
    await initWorkspace()
    const manifest = JSON.parse(await readFile(join(testDir, '.pm', 'manifest.json'), 'utf8'))
    assert.ok(!manifest.some(f => f.path.includes('node_modules')))
    assert.ok(manifest.some(f => f.path === 'real-doc.md'))
  } finally {
    process.chdir(origCwd)
    await rm(testDir, { recursive: true, force: true })
  }
})

test('printStatusline outputs empty string when .pm/ is absent', async () => {
  const testDir = await mkdtemp(join(tmpdir(), 'pm-statusline-test-'))
  const origCwd = process.cwd()
  const origWrite = process.stdout.write.bind(process.stdout)
  let captured = ''
  process.stdout.write = (chunk) => { captured += chunk; return true }
  process.chdir(testDir)
  try {
    await psLine()
    assert.equal(captured, '')
  } finally {
    process.stdout.write = origWrite
    process.chdir(origCwd)
    await rm(testDir, { recursive: true, force: true })
  }
})

// --- every skill folder installs ---

const repoSkills = async () => {
  const dir = new URL('../skills/', import.meta.url)
  const entries = await readdir(dir, { withFileTypes: true })
  return entries.filter(e => e.isDirectory()).map(e => e.name)
}

test('the whole pm folder is installed for Claude: playbooks, knowledge, index', async () => {
  await withHome(async home => {
    await installSkills(null, ['claude'])
    const dest = join(home, '.claude', 'skills', 'pm')
    const playbooks = await readdir(join(dest, 'playbooks'))
    assert.equal(playbooks.filter(f => !f.endsWith('.template.md')).length, (await playbookNames()).length)
    assert.ok((await readdir(join(dest, 'knowledge'))).length > 50)
    await access(join(dest, 'INDEX.md'), constants.F_OK)
    assert.ok(!(await readdir(dest)).includes('pm.md'))
  })
})

test('update removes the old separate skill folders but keeps the user\'s skills and learned playbooks', async () => {
  await withHome(async home => {
    const { cleanupRemovedSkills } = await import('../lib/installer.js')
    const skills = join(home, '.claude', 'skills')
    await mkdir(join(skills, 'pm-prd'), { recursive: true })
    await writeFile(join(skills, 'pm-prd', 'SKILL.md'), 'old')
    const mf = join(home, '.headless', 'pm', 'installed-skills.json')
    await mkdir(join(home, '.headless', 'pm', 'learned'), { recursive: true })
    await writeFile(join(home, '.headless', 'pm', 'learned', 'uat.md'), 'mine')
    await writeFile(mf, JSON.stringify(['pm', 'pm-prd'])) // v1 manifest from an old install
    await mkdir(join(skills, 'my-skill'), { recursive: true })

    await installSkills(null, ['claude'])
    await cleanupRemovedSkills(['claude'])
    const entries = await readdir(skills)
    assert.ok(!entries.includes('pm-prd'), 'old separate skill should be removed')
    assert.ok(entries.includes('my-skill'), 'user skill must survive')
    assert.ok(entries.includes('pm'))
    await access(join(home, '.headless', 'pm', 'learned', 'uat.md'), constants.F_OK)
  })
})

test('a playbook removed from the package is removed from the install', async () => {
  await withHome(async home => {
    await installSkills(null, ['claude'])
    const mf = join(home, '.headless', 'pm', 'installed-skills.json')
    const m = JSON.parse(await readFile(mf, 'utf8'))
    const ghost = join(home, '.claude', 'skills', 'pm', 'playbooks', 'ghost.md')
    await writeFile(ghost, 'x')
    const { createHash } = await import('node:crypto')
    m.files['claude/pm/playbooks/ghost.md'] = createHash('sha256').update('x').digest('hex')
    await writeFile(mf, JSON.stringify(m))
    await installSkills(null, ['claude'])
    await assert.rejects(access(ghost))
  })
})

test('reinstall keeps a backup of a playbook the user edited', async () => {
  await withHome(async home => {
    await installSkills(null, ['claude'])
    const target = join(home, '.claude', 'skills', 'pm', 'playbooks', 'pm-prd.md')
    await writeFile(target, (await readFile(target, 'utf8')) + '\nMy team writes PRDs in Russian.\n')
    await installSkills(null, ['claude'])
    const backups = await readdir(join(home, '.headless', 'pm', 'backups'))
    assert.ok(backups.some(b => b.startsWith('claude__pm__playbooks__pm-prd.md-')), `got ${backups}`)
  })
})

test('Codex: one pm skill, agents only for agent playbooks, survive cleanup; legacy copies go', async () => {
  await withHome(async home => {
    const { cleanupRemovedSkills } = await import('../lib/installer.js')
    await mkdir(join(home, '.codex', 'skills', 'pm-prd'), { recursive: true })
    // A record from an older install, written here so the test stands alone
    await mkdir(join(home, '.headless', 'pm'), { recursive: true })
    await writeFile(join(home, '.headless', 'pm', 'installed-skills.json'),
      JSON.stringify({ version: 2, skills: ['pm', 'pm-prd', 'pm-radar'], files: {}, codexAgents: [] }))
    await quiet(() => installSkills(null, ['codex']))
    await quiet(() => cleanupRemovedSkills(['codex']))
    const agents = await readdir(join(home, '.codex', 'agents'))
    assert.ok(agents.includes('pm-radar.toml'), 'agent playbook should be registered')
    assert.ok(!agents.includes('swot-analysis.toml'), 'plain playbook should not be an agent')
    const legacy = await readdir(join(home, '.codex', 'skills')).catch(() => [])
    assert.ok(!legacy.includes('pm-prd'), 'legacy copy should be removed')
    const cfg = await readFile(join(home, '.codex', 'config.toml'), 'utf8')
    assert.ok(cfg.includes('[agents.pm-radar]'))
    const toml = await readFile(join(home, '.codex', 'agents', 'pm-radar.toml'), 'utf8')
    assert.ok(toml.startsWith('name = "pm-radar"'))
  })
})

test('printStatusline outputs [phase] Sprint N format when .pm/ exists', async () => {
  const testDir = await mkdtemp(join(tmpdir(), 'pm-statusline-test-'))
  await mkdir(join(testDir, '.pm'), { recursive: true })
  const anchor = new Date(Date.now() - 10 * 86400000).toISOString().slice(0, 10) // 10 days ago
  await writeFile(join(testDir, '.pm', 'config.json'), JSON.stringify({
    product: 'Test', phase: 'plan', sprintAnchor: anchor, sprintCadence: 14
  }), 'utf8')
  await writeFile(join(testDir, '.pm', 'STATE.md'), `# State\n\n## Context\n- Focus: Ship auth feature\n`, 'utf8')

  const origCwd = process.cwd()
  const origWrite = process.stdout.write.bind(process.stdout)
  let captured = ''
  process.stdout.write = (chunk) => { captured += chunk; return true }
  process.chdir(testDir)
  try {
    await psLine()
    const plain = captured.replace(/\x1b\[[0-9;]*m/g, '')
    assert.ok(plain.startsWith('[plan] Sprint'), `expected statusline, got: "${plain}"`)
    assert.ok(captured.includes('Ship auth feature'), `expected focus in output, got: "${captured}"`)
  } finally {
    process.stdout.write = origWrite
    process.chdir(origCwd)
    await rm(testDir, { recursive: true, force: true })
  }
})


test('install without a manifest removes old copies that look like ours, keeps same-named user skills', async () => {
  await withHome(async home => {
    const { cleanupRemovedSkills } = await import('../lib/installer.js')
    const skills = join(home, '.claude', 'skills')
    await rm(join(home, '.headless', 'pm', 'installed-skills.json'), { force: true })
    await mkdir(join(skills, 'pm-roadmap'), { recursive: true })
    await writeFile(join(skills, 'pm-roadmap', 'skill.md'), '---\nname: pm-roadmap\n---\n## Universal Rules\n')
    await mkdir(join(skills, 'strategy'), { recursive: true })
    await writeFile(join(skills, 'strategy', 'SKILL.md'), '---\nname: strategy\n---\nMy own strategy skill\n')
    await cleanupRemovedSkills(['claude'])
    const entries = await readdir(skills)
    assert.ok(!entries.includes('pm-roadmap'), 'old headless-pm copy should go')
    assert.ok(entries.includes('strategy'), 'user skill with a legacy name must stay')
  })
})

// --- regression: user data and valid Codex output ---
const { execFileSync } = await import('node:child_process')
const { createHash: hashOf } = await import('node:crypto')
const shaOf = s => hashOf('sha256').update(s).digest('hex')

let hasTomllib = true
try { execFileSync('python3', ['-c', 'import tomllib'], { stdio: 'ignore' }) } catch { hasTomllib = false }
// Parse TOML with Python's tomllib; returns the parsed object or throws with the parser message.
const parseToml = text => JSON.parse(execFileSync('python3', ['-c',
  'import sys,tomllib,json; print(json.dumps(tomllib.loads(sys.stdin.read())))'],
  { input: text, stdio: ['pipe', 'pipe', 'pipe'] }).toString())


test('Codex agent text keeps apostrophes as written and stays valid TOML', { skip: !hasTomllib && 'python3 tomllib missing' }, async () => {
  const { convertForCodexAgent } = await import('../lib/converters.js')
  const body = "Don't guess. Quote it like '''this''' or ''that''.\nPath C:\\tmp and \"quotes\".\n"
  const out = convertForCodexAgent(`---\nname: pm-x\ndescription: Says "hi" \\ bye\n---\n${body}`)
  const parsed = parseToml(out)
  assert.equal(parsed.name, 'pm-x')
  assert.equal(parsed.description, 'Says "hi" \\ bye')
  assert.ok(parsed.developer_instructions.includes(body), `got ${JSON.stringify(parsed.developer_instructions)}`)
})

test('every installed Codex agent parses and carries its playbook text unchanged', { skip: !hasTomllib && 'python3 tomllib missing' }, async () => {
  await withHome(async home => {
    await quiet(() => installSkills(null, ['codex']))
    const dir = join(home, '.codex', 'agents')
    const files = await readdir(dir)
    assert.ok(files.length > 10)
    for (const f of files) {
      const parsed = parseToml(await readFile(join(dir, f), 'utf8'))
      const raw = await readFile(new URL(`playbooks/${f.replace(/\.toml$/, '.md')}`, repoPm), 'utf8')
      const body = raw.replace(/^---\n[\s\S]*?\n---\n/, '').replace(/CLAUDE\.md/g, 'AGENTS.md').trim()
      assert.ok(parsed.developer_instructions.includes(body), `${f}: instructions differ from playbook`)
    }
  })
})

test('a retired file the user edited is backed up before it is removed', async () => {
  await withHome(async home => {
    await quiet(() => installSkills(null, ['claude']))
    const mf = join(home, '.headless', 'pm', 'installed-skills.json')
    const m = JSON.parse(await readFile(mf, 'utf8'))
    const old = join(home, '.claude', 'skills', 'pm', 'playbooks', 'old-thing.md')
    await writeFile(old, 'my edited version')
    m.files['claude/pm/playbooks/old-thing.md'] = shaOf('what we shipped')
    await writeFile(mf, JSON.stringify(m))
    await quiet(() => installSkills(null, ['claude']))
    await assert.rejects(access(old))
    const backups = await readdir(join(home, '.headless', 'pm', 'backups'))
    const hit = backups.find(b => b.startsWith('claude__pm__playbooks__old-thing.md-'))
    assert.ok(hit, `got ${backups}`)
    assert.equal(await readFile(join(home, '.headless', 'pm', 'backups', hit), 'utf8'), 'my edited version')
  })
})

test('an old skill.md is kept as a backup and SKILL.md is present after install', async () => {
  await withHome(async home => {
    const dir = join(home, '.claude', 'skills', 'pm')
    await mkdir(dir, { recursive: true })
    await writeFile(join(dir, 'skill.md'), 'old pm with my notes')
    await quiet(() => installSkills(null, ['claude']))
    const names = await readdir(dir)
    assert.ok(names.includes('SKILL.md'), `got ${names}`)
    assert.ok(!names.includes('skill.md'))
    const all = await readdir(join(home, '.headless', 'pm', 'backups'), { recursive: true })
    assert.ok(all.some(b => b.includes('skill.md')), `got ${all}`)
  })
})

test('a recorded name that differs only by letter case never deletes a shipped file', async () => {
  await withHome(async home => {
    await quiet(() => installSkills(null, ['claude']))
    const mf = join(home, '.headless', 'pm', 'installed-skills.json')
    const m = JSON.parse(await readFile(mf, 'utf8'))
    m.files['claude/pm/skill.md'] = shaOf('x')
    m.files['claude/pm/playbooks/PM-PRD.md'] = shaOf('y')
    await writeFile(mf, JSON.stringify(m))
    await quiet(() => installSkills(null, ['claude']))
    const dir = join(home, '.claude', 'skills', 'pm')
    assert.ok((await readdir(dir)).includes('SKILL.md'))
    assert.ok((await readdir(join(dir, 'playbooks'))).includes('pm-prd.md'))
  })
})

const countLines = (text, s) => text.split('\n').filter(l => l === s).length

test('repeated installs keep Codex settings valid with one block and no duplicate agents', { skip: !hasTomllib && 'python3 tomllib missing' }, async () => {
  await withHome(async home => {
    const cfgPath = join(home, '.codex', 'config.toml')
    await mkdir(join(home, '.codex'), { recursive: true })
    const user = 'model = "o3"\n\n[mcp_servers.x]\ncommand = "y"\n\n[agents.pm-radar]\ndescription = "mine"\nconfig_file = "/tmp/mine.toml"\n'
    await writeFile(cfgPath, user)
    await quiet(() => installSkills(null, ['codex']))
    await quiet(() => installSkills(null, ['codex']))
    let cfg = await readFile(cfgPath, 'utf8')
    assert.equal(countLines(cfg, '# headless-pm agents START'), 1)
    assert.equal(countLines(cfg, '# headless-pm agents END'), 1)
    const parsed = parseToml(cfg)
    assert.equal(parsed.model, 'o3')
    assert.equal(parsed.mcp_servers.x.command, 'y')
    assert.equal(parsed.agents['pm-radar'].description, 'mine')
    assert.ok(parsed.agents['pm-kickoff'], 'our other agents are registered')

    // An interrupted earlier write: START without END, no trailing newline
    await writeFile(cfgPath, 'model = "o3"\n\n# headless-pm agents START\n[agents.pm-kickoff]\ndescription = "x"')
    await quiet(() => installSkills(null, ['codex']))
    cfg = await readFile(cfgPath, 'utf8')
    assert.equal(countLines(cfg, '# headless-pm agents START'), 1)
    parseToml(cfg)

    // Our block at the very top of the file
    const block = cfg.slice(cfg.indexOf('# headless-pm agents START'))
    await writeFile(cfgPath, block + '\n[mcp_servers.z]\ncommand = "w"\n')
    await quiet(() => installSkills(null, ['codex']))
    cfg = await readFile(cfgPath, 'utf8')
    assert.equal(countLines(cfg, '# headless-pm agents START'), 1)
    assert.equal(parseToml(cfg).mcp_servers.z.command, 'w')
  })
})

test('a retired Codex agent the user edited is backed up before removal', async () => {
  await withHome(async home => {
    await quiet(() => installSkills(null, ['codex']))
    const mf = join(home, '.headless', 'pm', 'installed-skills.json')
    const m = JSON.parse(await readFile(mf, 'utf8'))
    m.codexAgents.push('pm-gone')
    m.files['codex-agents/pm-gone'] = shaOf('what we shipped')
    await writeFile(mf, JSON.stringify(m))
    const gone = join(home, '.codex', 'agents', 'pm-gone.toml')
    await writeFile(gone, 'name = "my edit"\n')
    await quiet(() => installSkills(null, ['codex']))
    await assert.rejects(access(gone))
    const backups = await readdir(join(home, '.headless', 'pm', 'backups'))
    assert.ok(backups.some(b => b.startsWith('codex-agents__pm-gone-') && b.endsWith('.toml')), `got ${backups}`)
  })
})

test('install and cleanup never touch learned playbooks, the profile or backups', async () => {
  const { cleanupRemovedSkills } = await import('../lib/installer.js')
  await withHome(async home => {
    const pm = join(home, '.headless', 'pm')
    await mkdir(join(pm, 'learned'), { recursive: true })
    await mkdir(join(pm, 'backups'), { recursive: true })
    await writeFile(join(pm, 'learned', 'strategy.md'), 'mine')
    await writeFile(join(pm, 'learned', 'pm-prd.md'), 'mine')
    await writeFile(join(pm, 'profile.md'), 'me')
    await writeFile(join(pm, 'backups', 'keep.md'), 'old')
    await quiet(async () => {
      await installTools()
      await installSkills(null, ['claude', 'codex', 'antigravity'])
      await cleanupRemovedSkills()
    })
    for (const f of ['learned/strategy.md', 'learned/pm-prd.md', 'profile.md', 'backups/keep.md']) {
      await access(join(pm, f), constants.F_OK)
    }
  })
})

// Shapes of old headless-pm skill files as they shipped (frontmatter, header, rules)
const OLD_SKILL_UNIVERSAL = '---\nname: strategy\ndescription: Strategy PM subagent.\nagent: true\n---\n\n## Universal Rules\n- Respond in the same language the user writes in\n'
const OLD_SKILL_EARLY = '---\nname: pm-prd\ndescription: Write a complete PRD.\nmcp_output:\n  primary: notion\n  fallback: confluence\n---\n\n# /pm-prd\n'

test('cleanup without a manifest keeps user skills that only mention .pm/ or headless-pm, removes old copies of ours', async () => {
  const { cleanupRemovedSkills } = await import('../lib/installer.js')
  await withHome(async home => {
    const skills = join(home, '.claude', 'skills')
    const put = async (name, file, text) => { await mkdir(join(skills, name), { recursive: true }); await writeFile(join(skills, name, file), text) }
    await put('strategy', 'SKILL.md', '---\nname: strategy\n---\nMy strategy notes live in the .pm/ folder.\n')
    await put('analytics', 'SKILL.md', '---\nname: analytics\n---\nI tried headless-pm once; this one is mine.\n')
    await put('discovery', 'skill.md', OLD_SKILL_UNIVERSAL)
    await put('pm-prd', 'skill.md', OLD_SKILL_EARLY)
    await quiet(() => cleanupRemovedSkills())
    const left = await readdir(skills)
    assert.ok(left.includes('strategy'), 'user skill mentioning .pm/ must stay')
    assert.ok(left.includes('analytics'), 'user skill mentioning headless-pm must stay')
    assert.ok(!left.includes('discovery'), 'old copy with our rules block should go')
    assert.ok(!left.includes('pm-prd'), 'early old copy should go')
  })
})

test('workflow commands for Codex use the installed path, not the current folder', async () => {
  const skill = await readFile(new URL('SKILL.md', repoPm), 'utf8')
  const dash = await readFile(new URL('playbooks/dashboard.md', repoPm), 'utf8')
  for (const [name, text] of [['SKILL.md', skill], ['dashboard.md', dash]]) {
    assert.ok(!/\$\(cat playbooks\//.test(text), `${name}: relative playbook path in a shell command`)
    assert.ok(!text.includes('<path-to-playbook>'), `${name}: unresolved placeholder`)
  }
  assert.ok(dash.includes('~/.agents/skills/pm/playbooks/'), 'dashboard should name the installed Codex path')
})

test('the old assistant note is removed from every assistant config, even one no longer on PATH', async () => {
  const { CONTEXT_BLOCK } = await import('../lib/installer.js')
  await withHome(async home => {
    await mkdir(join(home, '.gemini'), { recursive: true })
    await writeFile(join(home, '.gemini', 'GEMINI.md'), `# mine${CONTEXT_BLOCK}`)
    await quiet(() => installSkills(null, ['claude']))
    assert.equal(await readFile(join(home, '.gemini', 'GEMINI.md'), 'utf8'), '# mine')
  })
})

test('MCP setup never writes Gemini CLI settings', async () => {
  const { installMcpServers } = await import('../lib/installer.js')
  await withHome(async home => {
    await quiet(() => installMcpServers(['linear'], ['gemini']))
    await assert.rejects(access(join(home, '.gemini', 'settings.json')))
  })
})

test('backups keep the original file extension', async () => {
  const { backupFileName } = await import('../lib/installer.js')
  assert.equal(backupFileName('codex-agents/pm-radar', 'S', '.toml'), 'codex-agents__pm-radar-S.toml')
  assert.equal(backupFileName('claude/pm/playbooks/pm-prd.md', 'S'), 'claude__pm__playbooks__pm-prd.md-S.md')
  assert.equal(backupFileName('claude/pm/data.csv', 'S'), 'claude__pm__data.csv-S.csv')
})

test('an old Codex agent for pm itself is removed, a user file with that name stays', async () => {
  const { cleanupRemovedSkills } = await import('../lib/installer.js')
  await withHome(async home => {
    const dir = join(home, '.codex', 'agents')
    await mkdir(dir, { recursive: true })
    await writeFile(join(dir, 'pm.toml'), "name = \"pm\"\ndeveloper_instructions = '''\nRead ~/.headless/pm/agents/pm-radar.md\n'''\n")
    await quiet(() => cleanupRemovedSkills())
    await assert.rejects(access(join(dir, 'pm.toml')))
    await writeFile(join(dir, 'pm.toml'), 'name = "pm"\ndescription = "my own"\n')
    await quiet(() => cleanupRemovedSkills())
    await access(join(dir, 'pm.toml'), constants.F_OK)
  })
})

test('a skill from another tool in the shared ~/.agents/skills folder survives an update, even with a common name', async () => {
  const { cleanupRemovedSkills } = await import('../lib/installer.js')
  await withHome(async home => {
    const pm = join(home, '.headless', 'pm')
    await mkdir(pm, { recursive: true })
    await writeFile(join(pm, 'installed-skills.json'), JSON.stringify(['pm', 'analytics', 'strategy']))
    const shared = join(home, '.agents', 'skills')
    await mkdir(join(shared, 'analytics'), { recursive: true })
    await writeFile(join(shared, 'analytics', 'SKILL.md'), '---\nname: analytics\n---\nVendor X analytics skill\n')
    await mkdir(join(shared, 'strategy'), { recursive: true })
    await writeFile(join(shared, 'strategy', 'SKILL.md'), OLD_SKILL_UNIVERSAL)
    await quiet(async () => {
      await installSkills(null, ['codex'])
      await cleanupRemovedSkills()
    })
    const left = await readdir(shared)
    assert.ok(left.includes('analytics'), 'another tool\'s skill must stay')
    assert.ok(!left.includes('strategy'), 'an old copy of ours should still go')
  })
})

test('an old separate skill folder is moved to backups with the user\'s own files, not deleted', async () => {
  const { cleanupRemovedSkills } = await import('../lib/installer.js')
  await withHome(async home => {
    const pm = join(home, '.headless', 'pm')
    await mkdir(pm, { recursive: true })
    await writeFile(join(pm, 'installed-skills.json'), JSON.stringify(['pm', 'strategy']))
    const old = join(home, '.claude', 'skills', 'strategy')
    await mkdir(old, { recursive: true })
    await writeFile(join(old, 'SKILL.md'), OLD_SKILL_UNIVERSAL)
    await writeFile(join(old, 'my-notes.md'), 'my notes')
    await quiet(() => cleanupRemovedSkills())
    await assert.rejects(access(old))
    const kept = (await readdir(join(pm, 'backups'), { recursive: true }))
      .filter(p => p.endsWith(join('claude', 'strategy', 'my-notes.md')))
    assert.equal(kept.length, 1, 'user notes should be in backups')
    assert.equal(await readFile(join(pm, 'backups', kept[0]), 'utf8'), 'my notes')
  })
})

test('a user\'s own skill named pm is saved whole to backups with a visible warning before install', async () => {
  await withHome(async home => {
    const dir = join(home, '.claude', 'skills', 'pm')
    await mkdir(dir, { recursive: true })
    await writeFile(join(dir, 'SKILL.md'), '---\nname: pm\n---\nMy personal pm skill\n')
    await writeFile(join(dir, 'notes.md'), 'my notes')
    const out = []
    const l = console.log
    console.log = (...a) => out.push(a.join(' '))
    try { await installSkills(null, ['claude']) } finally { console.log = l }
    const names = await readdir(dir)
    assert.ok(!names.includes('notes.md'), 'user files should not stay mixed into our folder')
    assert.ok((await readFile(join(dir, 'SKILL.md'), 'utf8')).includes('~/.headless/pm/'))
    const backups = join(home, '.headless', 'pm', 'backups')
    const all = await readdir(backups, { recursive: true })
    const skill = all.find(p => p.endsWith(join('claude', 'pm', 'SKILL.md')))
    assert.ok(skill, `got ${all}`)
    assert.equal(await readFile(join(backups, skill), 'utf8'), '---\nname: pm\n---\nMy personal pm skill\n')
    assert.ok(all.some(p => p.endsWith(join('claude', 'pm', 'notes.md'))), `got ${all}`)
    const warning = out.find(s => s.includes('⚠') && s.includes(backups))
    assert.ok(warning, `no warning with the backup path in: ${out.join('\n')}`)

    // Our own install is not treated as someone else's on the next run
    out.length = 0
    console.log = (...a) => out.push(a.join(' '))
    try { await installSkills(null, ['claude']) } finally { console.log = l }
    assert.ok(!out.some(s => s.includes('⚠')), out.join('\n'))
  })
})

test('an older install of our pm skill without fingerprints is updated in place, no warning', async () => {
  await withHome(async home => {
    const dir = join(home, '.claude', 'skills', 'pm')
    await mkdir(dir, { recursive: true })
    await writeFile(join(dir, 'SKILL.md'), '---\nname: pm\n---\n## Universal Rules\n- read ~/.headless/pm/profile.md\n')
    const out = []
    const l = console.log
    console.log = (...a) => out.push(a.join(' '))
    try { await installSkills(null, ['claude']) } finally { console.log = l }
    assert.ok(!out.some(s => s.includes('⚠')), out.join('\n'))
  })
})

test('Codex settings stay valid when the user defines agents with dotted keys or inline tables', { skip: !hasTomllib && 'python3 tomllib missing' }, async () => {
  const cases = [
    ['dotted key under [agents]', 'model = "o3"\n[agents]\npm-radar.description = "mine"\n'],
    ['inline table under [agents]', '[agents]\npm-radar = { description = "mine", config_file = "/tmp/m.toml" }\n'],
    ['quoted dotted key under [agents]', '[agents]\n"pm-radar".description = "mine"\n'],
    ['dotted key at the top level', 'agents.pm-radar.description = "mine"\n\n[other]\nx = 1\n'],
    ['sub-table header', '[agents.pm-radar.extra]\ndescription = "mine"\n[agents.pm-radar]\ndescription = "mine"\n'],
    ['whole agents table inline', 'agents = { pm-radar = { description = "mine" } }\n'],
  ]
  for (const [label, user] of cases) {
    await withHome(async home => {
      await mkdir(join(home, '.codex'), { recursive: true })
      const cfgPath = join(home, '.codex', 'config.toml')
      await writeFile(cfgPath, user)
      await quiet(() => installSkills(null, ['codex']))
      let parsed
      try { parsed = parseToml(await readFile(cfgPath, 'utf8')) } catch (e) { assert.fail(`${label}: invalid TOML: ${e.stderr ?? e.message}`) }
      assert.equal(parsed.agents['pm-radar'].description, 'mine', label)
    })
  }
})

test('text inside a multi-line string in Codex settings is not mistaken for an agent', { skip: !hasTomllib && 'python3 tomllib missing' }, async () => {
  await withHome(async home => {
    await mkdir(join(home, '.codex'), { recursive: true })
    const cfgPath = join(home, '.codex', 'config.toml')
    await writeFile(cfgPath, "notes = '''\n[agents.pm-kickoff]\n'''\n")
    await quiet(() => installSkills(null, ['codex']))
    const parsed = parseToml(await readFile(cfgPath, 'utf8'))
    assert.ok(parsed.agents['pm-kickoff'], 'our agent should still be registered')
    assert.equal(parsed.notes, '[agents.pm-kickoff]\n')
  })
})

test('Codex settings are replaced in one step and the original is kept once in backups', async () => {
  const { installMcpServers } = await import('../lib/installer.js')
  await withHome(async home => {
    const codex = join(home, '.codex')
    await mkdir(codex, { recursive: true })
    const cfgPath = join(codex, 'config.toml')
    await writeFile(cfgPath, 'model = "o3"\n')
    await quiet(() => installSkills(null, ['codex']))
    const keep = join(home, '.headless', 'pm', 'backups', 'codex-config-original.toml')
    assert.equal(await readFile(keep, 'utf8'), 'model = "o3"\n')
    await writeFile(cfgPath, (await readFile(cfgPath, 'utf8')).replace('o3', 'o4'))
    await quiet(() => installSkills(null, ['codex']))
    await quiet(() => installMcpServers(['linear'], ['codex']))
    assert.equal(await readFile(keep, 'utf8'), 'model = "o3"\n', 'the first copy is never overwritten')
    const cfg = await readFile(cfgPath, 'utf8')
    assert.ok(cfg.includes('model = "o4"') && cfg.includes('[mcp.linear]'))
    assert.deepEqual((await readdir(codex)).filter(f => f.includes('.tmp')), [])
  })
})

test('Codex agent names that are not plain words are quoted in the settings table header', { skip: !hasTomllib && 'python3 tomllib missing' }, async () => {
  const { tomlKey } = await import('../lib/installer.js')
  assert.equal(tomlKey('pm-radar'), 'pm-radar')
  for (const name of ['pm.v2', 'my agent', 'анализ', 'a"b']) {
    const parsed = parseToml(`[agents.${tomlKey(name)}]\ndescription = "x"\n`)
    assert.equal(parsed.agents[name].description, 'x', name)
  }
})

const caseSensitiveTmp = await (async () => {
  const d = await mkdtemp(join(tmpdir(), 'hpm-case-'))
  try { await writeFile(join(d, 'a'), ''); await access(join(d, 'A')); return false } catch { return true } finally { await rm(d, { recursive: true, force: true }) }
})()

test('on case-sensitive disks an old playbook whose name differed only by case is removed', { skip: !caseSensitiveTmp && 'disk is case-insensitive' }, async () => {
  await withHome(async home => {
    await quiet(() => installSkills(null, ['claude']))
    const mf = join(home, '.headless', 'pm', 'installed-skills.json')
    const m = JSON.parse(await readFile(mf, 'utf8'))
    const dir = join(home, '.claude', 'skills', 'pm', 'playbooks')
    await writeFile(join(dir, 'PM-PRD.md'), 'old')
    m.files['claude/pm/playbooks/PM-PRD.md'] = shaOf('old')
    await writeFile(mf, JSON.stringify(m))
    await quiet(() => installSkills(null, ['claude']))
    const names = await readdir(dir)
    assert.ok(names.includes('pm-prd.md'))
    assert.ok(!names.includes('PM-PRD.md'), 'old copy should be removed')
  })
})

test('repeated installs leave Codex settings byte-identical when other tables follow our block', async () => {
  const { cleanupRemovedSkills } = await import('../lib/installer.js')
  await withHome(async home => {
    await mkdir(join(home, '.codex'), { recursive: true })
    const cfgPath = join(home, '.codex', 'config.toml')
    await writeFile(cfgPath, 'model = "o3"\n')
    const run = () => quiet(async () => { await installSkills(null, ['codex']); await cleanupRemovedSkills() })
    await run()
    // Codex adds its own table after ours
    await writeFile(cfgPath, (await readFile(cfgPath, 'utf8')) + '\n[projects."/x"]\ntrust_level = "trusted"\n')
    await run()
    const b = await readFile(cfgPath, 'utf8')
    await run()
    assert.equal(await readFile(cfgPath, 'utf8'), b)
    assert.ok(b.includes('[projects."/x"]'))
  })
})
