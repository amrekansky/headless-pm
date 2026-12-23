---
name: project-control
description: Track a project against its baseline — schedule and cost variance, milestone trend analysis, earned value (SPI, CPI, EAC) or simple plan vs actual vs forecast, RAG status against tolerances, and a recovery plan. Use when the user asks "мы укладываемся?", "отклонения от плана", "базовый план", "baseline", "план-факт", "EVM", "освоенный объем", "тренд вех", "MTA", or "насколько мы отстаем".
agent: false
artifact_output: .pm/artifacts/project-control.md
---

# Project control

Shows how far the project is from its approved plan, where the trend is going, and what to do.

## Knowledge Base
- `knowledge/project-control.md` — baseline, variance, tolerances and RAG, milestone trend analysis, EVM formulas
- `knowledge/project-budget-and-risk.md` — cost baseline and reserves

## Steps

1. **Find the baseline.** `.pm/baseline.csv` if it exists; otherwise the approved plan and budget (`.pm/plan.csv`, `project-budget.csv`). If there is no baseline, offer to freeze the current plan now: copy `.pm/plan.csv` to `.pm/baseline.csv` with the date, and the budget totals. Say that variance starts from today.
2. **Get the current state:** current plan or dashboard data (forecast dates), actual costs, percent complete per work package. Ask only for what is missing, at most 3 questions with defaults.
3. **Schedule variance:** forecast finish − baseline finish per milestone and per critical task. Put `baseline_start` and `baseline_end` into the dashboard data (`project-dashboard` shows a baseline bar and Δ days).
4. **Milestone trend:** append today's forecast for each key milestone to `.pm/milestone-trend.csv` (`report_date,milestone,forecast`). Show the trend per milestone: stable, slipping (by how many days since the first report) or gaining.
5. **Cost:** plan vs actual vs forecast per work package. If percent complete and budgets exist, compute PV, EV, AC, SPI, CPI, EAC, VAC. For packages under one reporting period use the 0/100 or 50/50 rule.
6. **Status against tolerances:** RAG per dimension (schedule, cost, scope, risk). Tolerances come from the charter or project plan; default ±5 working days on the main milestone and ±10% on cost.
7. **Recovery:** for amber and red, give 2–3 options (fast-tracking, crashing with cost, cutting scope, moving the date) with effect on dates and money, and a recommendation. Breach of tolerance → decision for the sponsor; offer a `change-request`.
8. **Save** `.pm/artifacts/project-control.md`. Feed red items to the dashboard's `questions`.

## Output

```
# Project control: <project> · <date>

Overall: 🟢/🟡/🔴 — <one sentence>

| Dimension | Baseline | Forecast | Variance | Status |
|---|---|---|---|---|
| Main milestone | | | +N d | |
| Cost (EAC vs BAC) | | | | |
| SPI / CPI | | | | |

## Milestone trend
- <milestone>: slipping +N d since <first report> / stable / gaining

## Needs a decision
1. <option A / B / C with effect> — recommendation: <x>
```

## Rules
- Never silently update the baseline. Only an approved change request moves it.
- Report the trend, not only today's gap.
