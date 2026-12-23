---
name: flow-forecast
description: Measure team or project flow from a board export — cycle time percentiles, throughput, WIP, work item age, flow efficiency, cumulative flow and burn-up — and forecast "when will it be done" or "how much by date" with a Monte Carlo simulation and confidence levels, without story points. Use when the user asks "когда закончим", "прогноз сроков", "Монте-Карло", "метрики потока", "cycle time", "время цикла", "throughput", "WIP", "CFD", "burn-up", "flow metrics", or "Kanban metrics".
agent: false
artifact_output: .pm/artifacts/flow-forecast.md
---

# Flow metrics and forecast

Turns a board export into facts about flow and a delivery date with an honest confidence level.

## Knowledge Base
- `knowledge/flow-and-scaling.md` — flow metrics, Little's law, charts, Monte Carlo
- `knowledge/delivery-approaches.md` — Kanban and Scrum context

## Steps

1. **Get the data:** an export from Jira, Linear, Trello, YouTrack or a sheet with one row per item: id, type, created, started, done (dates), current state. Without dates, ask for weekly counts of finished items. Ask the question to answer: "when will these N items be done?" or "how many by date D?".
2. **Clean:** drop items never started or cancelled; note big outliers instead of silently removing them. Use the last 10–26 weeks that resemble the future (same team, same kind of work).
3. **Metrics:** cycle time 50/85/95th percentiles, weekly throughput (mean and range), current WIP, aging items above the 85th percentile, flow efficiency if waiting states exist. Check Little's law for consistency.
4. **Charts** (with code execution or the user's tool): cycle time scatter with percentile lines, CFD by state, burn-up with scope line. Otherwise describe what each shows in two lines.
5. **Forecast** with the script below (10 000 runs). Ask about scope growth; if unknown, use history (items added vs finished) or 1.2. Report 50/85/95% answers.
6. **Read-out:** three to five findings (for example "WIP doubled since May, cycle time followed"), forecast with confidence, two or three actions (lower WIP limits, swarm on aging items, split big items).
7. **Save** `.pm/artifacts/flow-forecast.md` and charts next to it. If a project plan exists, offer to put the 85% date into `project-dashboard` or `project-control`.

## Monte Carlo script (Python, no libraries)

```python
import random
weekly = [4, 6, 3, 5, 7, 2, 5, 6, 4, 5]   # finished items per past week
remaining, growth, runs = 40, 1.2, 10000  # items left, scope growth factor

def weeks_to_finish():
    left, w = remaining * growth, 0
    while left > 0:
        left -= random.choice(weekly); w += 1
    return w

res = sorted(weeks_to_finish() for _ in range(runs))
for p in (50, 85, 95):
    print(f"{p}%: {res[int(runs*p/100)-1]} weeks")

# how many by a date: horizon in weeks
h = 8
got = sorted(sum(random.choice(weekly) for _ in range(h)) for _ in range(runs))
for p in (50, 85, 95):
    print(f"{p}% confidence: at least {got[int(runs*(100-p)/100)]} items in {h} weeks")
```

Turn weeks into calendar dates from today, skipping known holidays or freezes.

## Template

```
# Flow and forecast: <team / project> · data <from>–<to>

Cycle time: 50% ≤ <d> days · 85% ≤ <d> · 95% ≤ <d>
Throughput: <mean> items/week (range <min>–<max>) · WIP now: <n> · aging over 85th pct: <n>

## Forecast: <N items / by date D>
50%: <date> · 85%: <date> · 95%: <date>
Assumptions: history <weeks>, scope growth ×<f>, team unchanged

## Findings
- …

## Actions
- …
```

## Rules
- Always give the date with its confidence; never a single date alone.
- Say when history is too short (under ~10 periods) or the future differs from the past.
- Count items, not points; split very large items before forecasting.
