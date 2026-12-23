---
name: raci
description: Build a RACI matrix and a resource plan for a project — who is Responsible, Accountable, Consulted and Informed per deliverable or decision, who is needed when and how much, overload checks and leveling. Use when the user asks for "RACI", "матрица ответственности", "кто за что отвечает", "ресурсный план", "кто нужен на проект", or "перегруз людей".
agent: false
artifact_output: .pm/artifacts/raci.md
---

# RACI and resource plan

Makes ownership explicit and checks that the people exist and are not overloaded.

## Knowledge Base
- `knowledge/project-organization.md` — RACI rules and variants (RASCI, DACI), resource plan, leveling

## Steps

1. **Rows** from the WBS level 2–3 deliverables and key decisions (scope change, budget release, go-live, acceptance). **Columns** from the charter's stakeholders and the team.
2. **Fill R, A, C, I.** Exactly one A per row. Propose; ask the user to confirm only the rows you are unsure about.
3. **Check:** rows without A or R; people with many A (bottleneck); many C on one row (slow); people with nothing (maybe not needed).
4. **Resource plan:** per role or person: skill, allocation (FTE or hours) by month or phase, source (team, other department, hire, vendor), start and end. Use the plan dates.
5. **Overload:** compare with capacity (default 80% for people with day-to-day duties). If over, level within float; if it does not fit, show the effect on the critical path or the need for another person.
6. **Save** `.pm/artifacts/raci.md` and `.pm/artifacts/raci.csv`.

## Template

```
# RACI: <project>
| Deliverable / decision | <Sponsor> | <PM> | <Lead> | <Vendor> |
|---|---|---|---|---|
| <row> | A | R | C | I |

## Resource plan
| Role / person | Skill | Jan | Feb | Mar | Source |
|---|---|---|---|---|---|

## Findings
- <overload, gaps, bottlenecks>
```

## Rules
- A is a person, not a committee.
- For decision-heavy work, offer DACI instead.
