---
name: project-scope
description: Write a project scope statement — deliverables with testable acceptance criteria, explicit out-of-scope list, assumptions, constraints and requirement sources — to stop scope creep. Use when the user asks for "содержание проекта", "скоуп проекта", "project scope", "scope statement", "что входит и что не входит", or before building a WBS or signing a contract or SOW.
agent: false
artifact_output: .pm/artifacts/project-scope.md
---

# Project scope statement

Says exactly what the project delivers and what it does not, so everyone signs the same picture.

## Knowledge Base
- `knowledge/project-definition.md` — scope statement contents, product vs project scope, acceptance criteria, scope creep

## Steps

1. **Start from the charter** (`.pm/artifacts/project-charter.md`) or PRD if they exist. If neither exists, ask for the project goal in one sentence and go.
2. **List deliverables.** Nouns, not tasks. Include project deliverables people forget: training, data migration, documentation, handover to operations, warranty or hypercare period.
3. **Acceptance criteria** for each deliverable: testable, with a number or a clear yes/no check, and who accepts.
4. **Out of scope:** at least 5 explicit items. Ask yourself what the client or sponsor will assume is included. Write it down.
5. **Assumptions** (things taken as true without proof) and **constraints** (limits: date, budget, regulation, technology, vendors). Each assumption that could break becomes a risk: offer to add it to the risk register.
6. **Requirement sources:** for each deliverable, where it came from (charter objective, regulation, stakeholder, contract clause).
7. **Change rule:** one line on how scope changes are requested and who approves them.
8. **Check:** every charter objective is covered by a deliverable; every deliverable has acceptance criteria and an acceptor; out of scope is not empty.
9. **Save** to `.pm/artifacts/project-scope.md`. Offer next: WBS.

## Template

```
# Scope statement: <project>
Version <n> · <date> · Based on: <charter / PRD>

## Scope description
<2–3 sentences: the result and its boundaries>

## Deliverables
| # | Deliverable | Acceptance criteria | Accepted by | Source |
|---|---|---|---|---|

## Out of scope
- <item>

## Assumptions
- <assumption> — if wrong: <effect>

## Constraints
- <constraint>

## Changing scope
Requests go to <role> as a change request; <sponsor/role> approves changes to scope, date or budget.

## Sign-off
<sponsor / client>: ______ Date: ______
```

## Rules
- "Fast", "user-friendly", "modern" are not acceptance criteria. Turn them into numbers or checks.
- If the project has a vendor, the scope statement is the base for the SOW: keep the same deliverable numbering.
