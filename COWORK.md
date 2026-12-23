# headless-pm in Claude chat and Cowork

You added `pm` to Claude (web, desktop or Cowork). It is one skill: you do not pick commands, you just ask.

## How to install

- **Claude web or desktop:** download `headless-pm.zip` from [Releases](https://github.com/amrekansky/headless-pm/releases), then **Settings → Capabilities → Skills → Upload skill**.
- **Claude Code plugin:** `/plugin marketplace add amrekansky/headless-pm`, then `/plugin install headless-pm@headless-pm`.

## First thing to do

Start a new chat and write what you need, starting with `pm`:

```
pm, plan next sprint: 6 engineers, 8 carry-over items, onboarding flow due end of month
pm, interview questions for a B2B customer who churned
pm, our activation dropped 15% last month, help me structure the problem
pm, tell the CEO the launch slips by two weeks
pm, write a project charter for the new office opening
pm, build a dashboard from this project plan (attach the Excel)
```

`pm` finds the right method, asks at most three short questions if something important is missing, and gives you the finished result in the chat or as a file to download.

## What is different from the terminal version

- **No memory between chats.** Each new chat starts fresh. Keep results in Notion, Docs or project knowledge, and paste context (backlog, plan) at the start of a new chat. In a Claude Project, put your product notes into project knowledge so every chat sees them.
- **Learned playbooks are shown, not saved.** When `pm` learns a new method or your way of doing something, it shows it at the end of the answer. Save it to project knowledge or custom instructions to keep it.
- **Tools:** if Notion, Jira, Linear or Slack are connected to your Claude, `pm` offers to put the result there and writes only after you say yes. Otherwise it gives you an import file (CSV, Markdown).

## When the terminal version is worth it

- You want `pm` to remember your product, team and style across sessions (`.pm/` workspace and profile on your computer).
- You want documents saved straight into your project folder.
- You run big multi-step work (full discovery, release, quarterly plan) with parallel agents.

Step-by-step guides: [Mac](docs/install-mac.md) · [Windows](docs/install-windows.md). Claude installs `pm` for you straight from GitHub.

More examples: [What you can ask pm](docs/skills-reference.md).
