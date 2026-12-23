---
name: project-health-check
description: Run a fast independent project health check across ten areas (business case, sponsor, scope, schedule, budget, risks, team, vendors, stakeholders, quality) with RAG evidence and a delivery confidence rating, and, if the project is in trouble, a recovery plan — stop or continue, scope cuts, re-sequencing, re-baseline and tighter control. Use when the user says "проект горит", "проверь здоровье проекта", "аудит проекта", "проект буксует", "спасти проект", "health check", "project recovery", "troubled project", or "red project".
agent: false
artifact_output: .pm/artifacts/project-health-check.md
---

# Project health check and recovery

Answers two questions honestly: will this project deliver, and if not, what now.

## Knowledge Base
- `knowledge/project-closure.md` — health check areas, warning signs, recovery steps
- `knowledge/project-control.md` — baseline, variance, MTA, EVM, tolerances

## Steps

1. **Gather evidence quickly:** charter, plan and baseline, latest status, risk and issue logs, change log, budget burn. If `.pm/plan.csv` exists, recompute the critical path and forecast like `project-dashboard`. If little exists, ask 8–10 short questions (one block), then work with the answers.
2. **Score ten areas** green / amber / red, each with one line of evidence: business case, sponsor, scope, schedule, budget, risks and issues, team, vendors, stakeholders, quality and testing.
3. **List warning signs found** (repeated re-forecasts, "90% done" for weeks, no baseline, stale risks, scope changes without change requests, key people leaving, testing squeezed).
4. **Delivery confidence:** high / medium / low / unachievable unless changed, with the two or three reasons that drive it.
5. **If amber or red overall, recovery plan:**
   - stop new scope; find the real critical path;
   - cost to finish vs benefits still expected → continue, re-scope or stop (stopping is a valid answer);
   - options: cut or phase scope, re-sequence, add capacity only on the critical path, renegotiate dates;
   - new baseline via `change-request`, approved by the sponsor;
   - tighter control: shorter reporting cycle, critical path checks, tolerances;
   - one honest message to stakeholders (offer `communication-plan` or `pm-stakeholder`).
6. **Top 5 actions** for the next two weeks with owner and date.
7. **Save** `.pm/artifacts/project-health-check.md`. Offer to add issues to `issue-log` and risks to `risk-register`.

## Template

```
# Health check: <project> · <date>
Delivery confidence: <HIGH / MEDIUM / LOW / UNACHIEVABLE UNLESS CHANGED>
Why: <2–3 reasons>

| Area | RAG | Evidence |
| Business case | | |
| Sponsor | | |
| Scope | | |
| Schedule | | |
| Budget | | |
| Risks and issues | | |
| Team | | |
| Vendors | | |
| Stakeholders | | |
| Quality and testing | | |

## Warning signs
- …

## Recovery (if needed)
Decision to take: continue / re-scope / stop — recommended: <…>
Options: | Option | New date | Cost | What we give up |
New baseline: via change request CR-<id>, approver <sponsor>

## Next two weeks
| Action | Owner | Date |
```

## Rules
- Evidence over opinion: every red or amber has a fact behind it.
- Adding people late rarely saves a date; say so if it is the proposed fix.
- Recommend stopping when the numbers say so, even if the user hopes otherwise.
