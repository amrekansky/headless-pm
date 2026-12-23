# headless-pm

![pm — product and project manager in your AI chat: No Hard Feelings, Only Hard Skills.](./banner.webp)

[![Release](https://img.shields.io/github/v/release/amrekansky/headless-pm)](https://github.com/amrekansky/headless-pm/releases)
[![License: FSL-1.1-MIT](https://img.shields.io/badge/License-FSL--1.1--MIT-blue.svg)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/amrekansky/headless-pm)](https://github.com/amrekansky/headless-pm)

**English** · [Русский](README.ru.md)

**A product manager in your chat.** Install one skill, `pm`, and ask for any PM work in plain words: a roadmap, a PRD, interview questions, a UAT plan, a sprint ready to import into Jira. You get the finished thing, not advice on how to make it.

```
pm, write a PRD for QR payments
pm, prepare interview questions for churned users
pm, plan the next sprint and give me a Jira CSV
pm, write the stakeholders that the release moves two weeks
```

Works in Claude (web, desktop, Claude Code), Codex and Antigravity. Free.

---

## What is inside

- **90+ classic PM playbooks.** Discovery, Mom Test interviews, JTBD, PRDs, user stories, acceptance criteria, RICE and MoSCoW, OKRs, roadmaps, sprints, retros, metrics, A/B tests, market sizing, positioning, pricing, launches, status updates, incident comms. Textbook methods, not invented frameworks.
- **Project management too.** Projects start inside products all the time: a launch with a fixed date, a migration, a vendor rollout. `pm` helps choose waterfall, agile or a hybrid (Water-Scrum-Fall, Stage-Gate with sprints, SAFe, LeSS), writes the project charter and scope statement, builds the WBS, budget with reserves and risk register, sets up RACI, communications and vendor SOWs, handles change requests and issues, tracks variance against the baseline (milestone trend, earned value), turns the plan into a live dashboard with critical path, float and baseline, checks project health and plans a recovery, closes the project with acceptance, handover and lessons learned, tracks benefits after go-live, forecasts delivery with flow metrics and Monte Carlo, and prepares for SAFe PI Planning.
- **A knowledge base** behind the playbooks: Continuous Discovery, Jobs-to-be-Done, April Dunford positioning, 7 Powers, North Star, Lean Startup and more.
- **One entry point.** You don't pick from a menu. `pm` reads your request, finds the right method, asks at most three short questions if something essential is missing, and does the work.
- **It learns.** If there is no playbook for your task, `pm` researches how practitioners do it, delivers the result and saves the method as a new playbook. Next time it reuses it.
- **It adapts to you.** It remembers your language, tone, domain, terms and tools (Jira or Linear, your doc format) and uses them without being told again. Correct it once and it does it your way from then on.
- **Project memory.** In a project folder it keeps a `.pm/` workspace: goals, backlog, decisions, risks and finished documents. It fills names, dates and numbers from there instead of leaving `[blanks]`.
- **Parallel agents for big jobs.** A full discovery cycle, release or quarterly plan can run several steps at once as sub-agents (Claude Code, Codex).
- **Connects to your tools.** If your assistant has Jira, Linear, Notion, Slack or Miro connected, it offers to put the result there and writes only after you say yes. If not, it gives you an import file (CSV, Markdown).

## How it differs from a prompt pack

A prompt pack gives you templates to fill in. `pm` does the work: it reads your context, picks the method, delivers the artifact, checks substantial ones against a rubric before handing them over, and gets better at your way of working over time.

---

## Install

Everything installs straight from this GitHub repo.

### Easiest: ask your assistant

Open Claude Code, Codex or Antigravity and paste:

```
Install the pm skill from https://github.com/amrekansky/headless-pm:
download the repo and copy its skills/pm folder into your skills folder
(Claude Code: ~/.claude/skills/pm, Codex: ~/.agents/skills/pm,
Antigravity: ~/.gemini/antigravity-cli/skills/pm). Replace an older copy if there is one.
```

To update later, paste the same text again. Your style and learned playbooks live in `~/.headless/pm/` and are not touched.

### Claude Code plugin

```
/plugin marketplace add amrekansky/headless-pm
/plugin install headless-pm@headless-pm
```

### Installer with backups (needs Node.js 18+)

```bash
npx github:amrekansky/headless-pm install
```

Installs `pm` into every assistant it finds, backs up anything it replaces, leaves your own skills alone and sets up Codex agents. Update with `npx github:amrekansky/headless-pm update`.

### Claude web and desktop (no terminal)

1. Download `headless-pm.zip` from [Releases](https://github.com/amrekansky/headless-pm/releases).
2. In Claude open **Settings → Capabilities → Skills → Upload skill** and upload the file.
3. In a new chat write: `pm, write a roadmap for ...`

In web and desktop chat `pm` gives the result in the chat or as a file to download. Learned playbooks are shown at the end of the answer so you can save them to project knowledge.

New to the terminal? Step-by-step guides: [Mac](docs/install-mac.md) · [Windows](docs/install-windows.md)

What to ask → [examples by area](docs/skills-reference.md)

---

## Where your data lives

- `~/.headless/pm/profile.md` — your working style (language, tone, tools). Never passwords, keys or personal data.
- `~/.headless/pm/learned/` — playbooks `pm` learned for you, reused in every project.
- `.pm/` in a project folder — this project's goals, backlog, decisions, risks and `artifacts/`.

Everything is plain Markdown on your machine. Updates never overwrite these files.

---

## Installer commands

```bash
npx github:amrekansky/headless-pm install   # install pm into Claude Code, Codex, Antigravity
npx github:amrekansky/headless-pm update    # update to the latest version
npx github:amrekansky/headless-pm list      # show what is installed
npx github:amrekansky/headless-pm init      # create a .pm/ workspace in the current folder
```

---

## Safe to try

- **Free.** No card, no trial, no key.
- **Local-first.** Runs in your own AI assistant and writes to your files. Nothing is sent to us.
- **Bring your own AI.** Your Claude, Codex or Antigravity subscription. We don't sit in the middle.
- **No lock-in.** Results are plain Markdown; the playbooks are open files you can read.

---

Made by a product manager, for product managers.
If it saves you an afternoon, **⭐ the repo** — it helps other PMs find it.

[headlesspm.com](https://headlesspm.com) · License: FSL-1.1-MIT
