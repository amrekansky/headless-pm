#!/usr/bin/env node
import { Command } from 'commander'
import {
  installTools,
  installSkills,
  detectCLIs,
  installPrerequisiteSkills,
  cleanupRemovedSkills,
  initWorkspace,
  printStatusline,
  printInstallNextSteps,
  installStatusline,
} from '../lib/installer.js'
import { readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { homedir } from 'node:os'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { version } = require('../package.json')

async function checkForUpdates() {
  try {
    const ac = new AbortController()
    const timer = setTimeout(() => ac.abort(), 2000)
    const res = await fetch('https://raw.githubusercontent.com/amrekansky/headless-pm/main/package.json', { signal: ac.signal })
    clearTimeout(timer)
    const data = await res.json()
    const latest = data.version
    if (latest && latest !== version) {
      console.log(`\n  Update available: ${version} → ${latest}`)
      console.log('  Run: npx github:amrekansky/headless-pm update\n')
    }
  } catch {
    // silently ignore network errors or timeout
  }
}

const program = new Command()

program
  .name('headless-pm')
  .description('AI Chief of Staff for product managers')
  .version(version)

program
  .command('install')
  .description('Install the pm skill')
  .action(async () => {
    await checkForUpdates()
    console.log('Installing Headless PM...\n')

    const detectedCLIs = await detectCLIs()
    const cliLine = ['claude', 'codex', 'antigravity']
      .map(c => `${c} ${detectedCLIs.includes(c) ? '✓' : '—'}`)
      .join('  ')
    console.log(`Detected CLIs: ${cliLine}\n`)

    try {
      await installTools()
      await installSkills(null, detectedCLIs)
      await cleanupRemovedSkills(detectedCLIs)
      await installPrerequisiteSkills()
      await installStatusline(detectedCLIs)
      printInstallNextSteps()
    } catch (err) {
      console.error(`Install failed: ${err.message}`)
      process.exit(1)
    }
  })

program
  .command('list')
  .description('Show what is installed')
  .action(async () => {
    const skillsDir = join(homedir(), '.claude', 'skills')

    await checkForUpdates()
    try {
      const skills = await readdir(skillsDir)
      if (skills.includes('pm')) {
        const playbooks = await readdir(join(skillsDir, 'pm', 'playbooks')).catch(() => [])
        console.log(`pm skill installed (~/.claude/skills/pm): ${playbooks.filter(f => !f.endsWith('.template.md')).length} playbooks`)
      }
      else console.log('pm is not installed. Run: npx github:amrekansky/headless-pm install')
    } catch { console.log('pm is not installed. Run: npx github:amrekansky/headless-pm install') }
  })

program
  .command('update')
  .description('Update pm to the latest version')
  .action(async () => {
    const detectedCLIs = await detectCLIs()
    console.log('Updating Headless PM...\n')
    try {
      await installTools()
      await installSkills(null, detectedCLIs)
      await cleanupRemovedSkills(detectedCLIs)
      await installPrerequisiteSkills()
      await installStatusline(detectedCLIs)
      console.log('\nHeadless PM updated.')
      console.log('Restart Claude Code to apply skill changes.')
    } catch (err) {
      console.error(`Update failed: ${err.message}`)
      process.exit(1)
    }
  })

program
  .command('init')
  .description('Create .pm/ workspace in current folder')
  .action(async () => {
    try {
      await initWorkspace()
    } catch (err) {
      console.error(`Init failed: ${err.message}`)
      process.exit(1)
    }
  })

program
  .command('statusline')
  .description('Output single-line status for Claude statusline hook')
  .action(async () => {
    try {
      await printStatusline()
    } catch {
      process.stdout.write('')
    }
  })

if (process.argv.length === 2) program.help()
program.parse()
