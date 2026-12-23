---
name: issue-log
description: Keep a project issue log — problems, blockers and decisions needed that have already happened — with priority, owner, next action, due date and escalation, and a short weekly view. Use when the user says "журнал проблем", "issue log", "что у нас горит", "блокеры", "зафиксируй проблему", or a risk has occurred.
agent: false
artifact_output: .pm/artifacts/issue-log.md
---

# Issue log

Problems that already happened, each with one owner and a next action.

## Knowledge Base
- `knowledge/project-control.md` — issue vs risk, issue fields, escalation, link to change requests

## Steps

1. **Collect** issues from what the user says, meeting notes, the dashboard's bottlenecks, occurred risks in the risk register.
2. **One row per issue:** description (what happened, effect), type (problem, blocker, decision needed, request), priority (high if it hits the critical path or a tolerance), owner (a person), next action, due date.
3. **Escalate** high issues beyond the team's authority: offer `risk-escalation`. If the fix changes scope, date or cost, offer a `change-request`.
4. **Keep the file** `.pm/issues.csv` (`id,raised,raised_by,issue,type,impact,priority,owner,next_action,due,status,resolution,closed`). Move occurred risks here and close them in the register.
5. **Weekly view:** open high issues, overdue actions, closed this week. Decisions needed go to the dashboard's `questions`.
6. **Save** the view to `.pm/artifacts/issue-log.md`.

## Rules
- An issue without an owner and a due date is not logged yet.
- Close issues with a one-line resolution; do not delete them.
