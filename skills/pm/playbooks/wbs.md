---
name: wbs
description: Build a work breakdown structure (WBS) and WBS dictionary from a scope, charter or PRD — deliverable-based levels, 100% rule, work packages with owners, effort and dependencies — and export it as a plan the project dashboard and budget can use. Use when the user asks for "WBS", "ИСР", "иерархическая структура работ", "разбей проект на работы", "декомпозиция проекта", or wants a plan for a Gantt chart.
agent: false
artifact_output: .pm/artifacts/wbs.md
---

# Work breakdown structure

Breaks the whole scope into deliverables and work packages. The WBS feeds the schedule (`project-dashboard`), the budget (`project-budget`) and the risk register.

## Knowledge Base
- `knowledge/project-definition.md` — 100% rule, levels, work package size, numbering, WBS dictionary, estimating (analogous, parametric, bottom-up, PERT)

## Steps

1. **Start from scope.** Use `.pm/artifacts/project-scope.md`, the charter or the PRD. If there is none, ask for the main deliverables (default: propose them from the goal and confirm).
2. **Level 2:** major deliverables or phases. Choose one logic and say which (by deliverable is the default; by phase when the user's organization plans by phases).
3. **Decompose** to work packages: one owner, estimable, roughly 8–80 hours of effort or one reporting period. Nouns at the upper levels; work packages may read as "Lease signed", "Staff hired".
4. **Add the forgotten work:** project management, procurement, permits, testing, training, data migration, documentation, go-live support, handover.
5. **100% check:** children of each node cover exactly the parent; nothing from out of scope sneaks in. List anything you were unsure about.
6. **WBS dictionary** for each work package: code, name, description, acceptance criteria, owner, effort estimate (use three-point O/M/P for uncertain ones and give E = (O+4M+P)/6), duration, predecessors with link type (FS by default), cost estimate if known.
7. **Export a plan** for the schedule: one row per work package with `id, name, owner, start, end, deps, status, phase`. Save as `.pm/plan.csv` (UTF-8, comma). If dates are unknown, schedule from the earliest start using durations and dependencies, and mark them as draft. The `project-dashboard` playbook reads this file directly.
8. **Save** the WBS tree and dictionary to `.pm/artifacts/wbs.md`. Offer next: budget (costs by work package), dashboard (schedule), risk register.

## Template

```
# WBS: <project>
Version <n> · <date> · Decomposition by: deliverable | phase

## Tree
1 <Project>
  1.1 <Deliverable>
    1.1.1 <Work package>
    1.1.2 <Work package>
  1.2 <Deliverable>
  1.9 Project management

## WBS dictionary
| Code | Work package | Acceptance | Owner | Effort (h) | Duration (d) | Predecessors | Cost |
|---|---|---|---|---|---|---|---|

## Open points
- <unclear item and who decides>
```

`.pm/plan.csv`:
```
id,name,owner,start,end,deps,status,phase
1.1.1,Lease signed,Alex,2026-01-12,2026-01-23,,todo,0
1.1.2,Fit-out design,Sam,2026-01-26,2026-02-13,1.1.1 FS,todo,0
```

## Rules
- A WBS is not a to-do list. If it has more than ~150 work packages for a small project, roll some up.
- Codes never change once shared: add new items at the end of a branch instead of renumbering.
- Do not put dates into the tree itself; dates live in the plan and dashboard.
