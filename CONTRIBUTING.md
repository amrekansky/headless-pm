# Contributing to headless-pm

## Local setup

```bash
gh repo clone amrekansky/headless-pm   # or: git clone https://github.com/amrekansky/headless-pm.git
cd headless-pm
npm install
```

Try the installer from your copy:

```bash
node bin/cli.js install
```

## Tests

```bash
npm test
```

Node.js built-in test runner (`node --test`), file `tests/installer.test.js`. The tests also check the skill itself: frontmatter, playbook names and the length of the `SKILL.md` description (max 1024 characters).

## Project structure

```
skills/pm/              — the one skill users install
  SKILL.md              — router: how pm handles any request, learning, adapting
  INDEX.md              — one line per playbook (generated, do not edit by hand)
  playbooks/            — step-by-step methods (PRD, roadmap, sprint, project charter, WBS, dashboard…)
  knowledge/            — methods and frameworks the playbooks reference
  templates/            — profile, learned playbook, project dashboard HTML
bin/cli.js              — install, update, list, init
lib/installer.js        — copies skills/pm into Claude Code, Codex and Antigravity, with backups
tools/free/             — small shell tools
scripts/                — build-index.js (INDEX.md), build-web-zip.sh (zip for Claude web)
docs/                   — install guides and examples
```

## Adding or editing a playbook

1. Create or edit `skills/pm/playbooks/<name>.md`. Frontmatter: `name` (same as the file name), `description` (what it does and the words that should trigger it, in English plus common Russian phrasings), `agent` (`true` if it can run as a sub-agent), `artifact_output`.
2. Body: when to use, a `## Knowledge Base` list of `knowledge/` files, numbered steps, a template of the result, rules.
3. Run `npm run index` to rebuild `INDEX.md`.
4. If the playbook opens a new area, add one line to `SKILL.md` so the router knows when to pick it.
5. Run `npm test`.

## Opening a pull request

1. Fork the repo and create a branch: `git checkout -b feat/your-change`.
2. Make your changes, run `npm test`.
3. Open a PR that says what changed and why.

For bigger changes (a new area of playbooks, installer behaviour), open an issue first.
