---
name: project-charter
description: Write a project charter (with a short business case) that authorizes a project — purpose, SMART objectives, success criteria, high-level scope, milestones, budget, risks, stakeholders, sponsor and the project manager's authority. Use at the start of a project, when the user asks for "устав проекта", "project charter", "паспорт проекта", "обоснование проекта", a business case, or a PRINCE2 project brief or PID.
agent: false
artifact_output: .pm/artifacts/project-charter.md
---

# Project charter

One to two pages that make the project official and give the project manager authority. Includes a short business case so the "why" and the money sit in one place.

## Knowledge Base
- `knowledge/project-definition.md` — business case (ROI, payback, NPV), charter contents, SMART objectives, PRINCE2 equivalents

## Steps

1. **Collect what exists:** PRD, brief, emails, `.pm/goals.md`, `.pm/stakeholders/`, a plan. Fill the charter from them.
2. **Ask only blockers**, at most 3 questions with defaults. Usually: who is the sponsor; the hard date; the budget ceiling. If unknown, mark them as open and move on.
3. **Business case (short):** problem or opportunity; options including "do nothing" and "do minimum"; chosen option; benefits with owner, measure and date; cost; ROI and payback (state assumptions, including discount rate if you give NPV).
4. **Objectives:** 3–5 SMART objectives. Rewrite vague ones and show the rewrite.
5. **Fill the charter** using the template below. Keep high-level scope to deliverables, not tasks; the detail goes to `project-scope` and `wbs`.
6. **Authority:** spell out what the project manager can decide alone (budget up to X, reprioritizing within scope, assigning named people) and what goes to the sponsor (scope change, date change, budget over X).
7. **Check:** every objective measurable; sponsor named; at least one out-of-scope item; milestones have dates; budget has currency. If the sponsor is missing, say clearly that the project has no authority yet.
8. **Save** to `.pm/artifacts/project-charter.md`. Offer next steps: scope statement, WBS, risk register.

## Template

```
# Project charter: <name>
Version <n> · <date> · Status: draft | approved

## Purpose
<business need in 2–3 sentences>

## Business case
- Options: do nothing — <effect>; do minimum — <effect>; chosen — <option>
- Benefits: <benefit> — measure <metric>, owner <name>, by <date>
- Cost: <total, currency, incl./excl. tax>
- ROI <x%> · Payback <n months> · Assumptions: <list>

## Objectives and success criteria
1. <SMART objective>

## High-level scope
- In: <deliverables>
- Out: <explicitly excluded>

## Summary milestones
| Milestone | Date |
|---|---|

## Summary budget
<total> (<currency>), incl. contingency <x>; management reserve <y> held by sponsor

## Key risks, assumptions, constraints
- Risks: <top 3>
- Assumptions: <list>
- Constraints: <date, budget, regulation, technology>

## Stakeholders
| Name / role | Interest | What they need from us |
|---|---|---|

## Roles and authority
- Sponsor: <name> — approves scope, date and budget changes
- Project manager: <name> — may <decisions within authority>
- Escalate to sponsor when: <thresholds>

## Approval
Sponsor: ______ Date: ______
```

## Rules
- A charter is short. Detail belongs in scope, WBS, budget and risk register.
- Never invent numbers. Unknown figures are marked once as open with who will provide them.
