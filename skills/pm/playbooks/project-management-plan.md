---
name: project-management-plan
description: Assemble the integrated project management plan (PMBOK) or PRINCE2 PID that says how the project is run — approach, baselines, tolerances, governance, change control and links to the subsidiary plans (resources and RACI, communications, risk, quality and acceptance, procurement). Use when the user asks for "план управления проектом", "project management plan", "PID", "как мы управляем проектом", or before a steering committee approves execution.
agent: false
artifact_output: .pm/artifacts/project-management-plan.md
---

# Project management plan

One document that links all the others and states the rules of the game.

## Knowledge Base
- `knowledge/project-organization.md` — contents of the integrated plan
- `knowledge/project-control.md` — baselines, tolerances, change control

## Steps

1. **Inventory** what exists in `.pm/artifacts/`: approach, charter, scope, WBS, budget, risk register, RACI, communications plan, SOW, dashboard. List what is missing and offer to create it; do not block the plan on it.
2. **Fill the sections below.** Link to documents instead of copying them; summarize each in 1–3 lines.
3. **Tolerances and escalation:** schedule, cost, scope, risk thresholds and who decides beyond them.
4. **Governance:** sponsor, steering committee, change control board, project manager; meeting cadence.
5. **Quality and acceptance:** how deliverables are accepted (from scope and SOW).
6. **Save** `.pm/artifacts/project-management-plan.md`. Offer a baseline freeze (`project-control`) once it is approved.

## Template

```
# Project management plan: <project>
Version <n> · <date> · Status: draft | approved

1. Approach and life cycle — <summary> → project-approach.md
2. Scope baseline — <summary> → project-scope.md, wbs.md
3. Schedule baseline — <main milestone, critical path> → project-dashboard.html
4. Cost baseline and reserves — <totals> → project-budget.md
5. Tolerances and escalation — schedule ±<x>, cost ±<y>%, scope: any change to deliverables
6. Governance — sponsor, steering committee, change control board, cadence
7. Change control — process → change-request
8. Risk management — scale, review rhythm → risk-register.md
9. Resources and responsibilities → raci.md
10. Communications → communication-plan.md
11. Quality and acceptance — <how deliverables are accepted>
12. Procurement → sow.md
13. Reporting — what, to whom, how often
14. Closing criteria — <when the project is done>

Approved by: ______ Date: ______
```

## Rules
- The plan is a map, not a copy: keep it short and link out.
- Missing parts are listed honestly with an owner and date.
