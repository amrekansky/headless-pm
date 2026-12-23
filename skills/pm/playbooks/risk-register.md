---
name: risk-register
description: Create and maintain a project risk register — risk statements, probability × impact scoring, heat map, owners, responses (avoid, transfer, mitigate, accept, escalate), triggers and expected monetary value for the contingency reserve — exported as a spreadsheet. Use when the user asks for "реестр рисков", "risk register", "риски проекта", "RAID log", "обнови риски", or after a pre-mortem.
agent: false
artifact_output: .pm/artifacts/risk-register.md
---

# Risk register

A living list of what could go wrong (or better than planned), who owns it, and what is being done.

## Knowledge Base
- `knowledge/project-budget-and-risk.md` — risk vs issue, fields, risk statement format, response strategies, 5×5 scale, heat map, EMV, RAID variant

## Steps

1. **Collect risks** from what exists: charter and scope (assumptions and constraints), WBS (complex or vendor work packages), plan (critical path, tight float), `.pm/risks.md`, a pre-mortem, meeting notes. If the register is empty and the user has no list, run a quick pre-mortem in your head across categories: technical, external (vendors, landlord, regulator), organizational (people, approvals), project management (estimates, dependencies), commercial, regulatory.
2. **Write each risk as a statement:** "Because of <cause>, <event> may happen, which would lead to <effect>." Split vague ones.
3. **Score** probability and impact on the default 5×5 scale; adapt impact bands to the project size and state them once. Score = P × I. Add EMV (probability × cost impact) when cost impact is known.
4. **Assign an owner** (a person) and a **response**: avoid, transfer, mitigate, accept (active with contingency, or passive), escalate. For opportunities: exploit, share, enhance, accept. Each response has an action, owner and due date.
5. **Trigger:** the early warning sign that the risk is about to happen.
6. **Separate issues:** anything that already happened goes to an issues section with an owner and next action.
7. **Top risks:** the 5 highest scores and any red ones go to the summary, the status report and the dashboard's decisions list (`questions` in `project-dashboard`, with `critical: true` when they threaten the critical path).
8. **Contingency link:** sum EMV of accepted risks and give it to `project-budget` as the contingency basis.
9. **Export** `.pm/artifacts/risk-register.csv` (or `.xlsx` with the xlsx skill) and the summary in `.pm/artifacts/risk-register.md`. Keep `.pm/risks.md` in sync with the top risks.
10. **Update mode** ("обнови риски"): re-score, close what passed, add new ones, show what changed since last time in 3–5 lines.
11. **RAID mode** (when asked for a RAID log): same file with four sections: Risks, Assumptions, Issues, Dependencies.

## Summary template

```
# Risk register: <project>
Updated <date> · Scale 5×5 · Red ≥15, amber 8–14, green ≤7

## Top risks
| ID | Risk | P | I | Score | Owner | Response | Due |
|---|---|---|---|---|---|---|---|

## Heat map
Impact →   1   2   3   4   5
P 5       .   .   .   .   .
P 4       .   .  R3   .   .
...

## Issues (already happened)
| ID | Issue | Owner | Next action | Due |
|---|---|---|---|---|

## Contingency basis
EMV of accepted risks: <amount> → contingency reserve in the budget
```

CSV columns: `id,raised,category,risk,cause,effect,probability,impact,score,emv,proximity,owner,strategy,action,action_owner,due,trigger,residual_score,status`

## Rules
- One owner per risk, a person.
- "Lack of resources" is not a risk statement. Name the cause and the effect.
- A risk beyond the team's authority goes to `risk-escalation`.
