---
name: project-budget
description: Build a project budget bottom-up from the WBS — labor, materials, vendors, licenses — with contingency and management reserves, cost baseline, monthly cash flow and assumptions, exported as a spreadsheet. Also tracks plan vs actual vs forecast. Use when the user asks for "бюджет проекта", "смета", "project budget", "cost estimate", "сколько будет стоить проект", "резервы", or "план-факт по бюджету". For a product P&L or SaaS unit economics use pm-financial-model instead.
agent: false
artifact_output: .pm/artifacts/project-budget.md
---

# Project budget

Turns work packages into money: what the project costs, how much reserve it needs, and when the money goes out.

## Knowledge Base
- `knowledge/project-budget-and-risk.md` — estimating per work package, contingency vs management reserve, cost baseline, time-phasing, EVM basics, budget vs P&L
- `knowledge/project-definition.md` — estimating methods (analogous, parametric, bottom-up, PERT)

## Steps

1. **Find the WBS** (`.pm/artifacts/wbs.md`, `.pm/plan.csv`) or a plan. If there is no WBS, offer to build one first; if the user wants a quick estimate anyway, estimate by major deliverable and label it rough order of magnitude (−25% to +75%).
2. **Ask only blockers**, at most 3 with defaults: currency; whether amounts include VAT or sales tax; labor rates (default: ask for one blended rate per role).
3. **Estimate each work package** by cost type: labor (hours × rate), materials, equipment, vendors and services, licenses and subscriptions, travel, fees and permits, other. Say the method used per line (bottom-up, parametric, analogous, quote).
4. **Contingency reserve:** from the risk register if it exists (sum of EMV for accepted risks), otherwise a stated percentage by uncertainty (default 10%). Show the method.
5. **Cost baseline** = estimates + contingency. **Management reserve** (default 5–10%, held by the sponsor) on top. **Total budget** = baseline + management reserve.
6. **Time-phase:** spread each work package's cost over its dates from the plan. Give the monthly and cumulative totals (S-curve) and the funding needed by month.
7. **Export** `.pm/artifacts/project-budget.csv` (one row per work package and cost type, plus monthly columns) or `.xlsx` with formulas when the xlsx skill is available. Add the summary to `.pm/artifacts/project-budget.md`.
8. **Plan vs actual (when asked):** take actual costs, add columns actual and forecast (estimate to complete) per work package, compute variance and, when progress data exists, CPI and EAC. Flag lines over 10% as amber and over 20% as red.
9. **Check:** every work package has a cost or an explicit zero; currency and tax stated once; reserves separated from estimates; totals add up.

## Summary template

```
# Project budget: <project>
Version <n> · <date> · Currency <XXX>, <incl./excl.> tax · Accuracy: rough | budget | definitive

| | Amount |
|---|---|
| Work package estimates | |
| Contingency reserve (<method>) | |
| **Cost baseline** | |
| Management reserve (sponsor) | |
| **Total budget** | |

## By deliverable
| WBS | Deliverable | Labor | Materials | Vendors | Other | Total |
|---|---|---|---|---|---|---|

## Cash flow
| Month | Planned spend | Cumulative |
|---|---|---|

## Assumptions
- <rates, quotes, exchange rate, what is excluded>
```

## Rules
- Never mix reserves into line items: they must stay visible.
- A quote from a vendor beats an estimate; mark which lines are quoted.
- Product P&L, pricing and unit economics are not this playbook: hand over to `pm-financial-model`.
