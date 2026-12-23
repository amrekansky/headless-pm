---
name: change-request
description: Prepare a project change request with impact on scope, schedule, cost, risk and benefits, options and a recommendation for the change control board, and keep the change log. Use when the user says "хотят добавить", "запрос на изменение", "change request", "нужно сдвинуть срок", "заказчик просит еще", "согласовать изменение", or when a variance breaches tolerance.
agent: false
artifact_output: .pm/artifacts/change-request.md
---

# Change request

Turns "can we also…" into a decision with known consequences.

## Knowledge Base
- `knowledge/project-control.md` — change control, change control board, change log, baseline

## Steps

1. **Capture the request:** what changes, who asks, why, by when. One paragraph.
2. **Assess impact** using the plan, WBS, budget and risk register if they exist:
   - scope: deliverables added, changed or removed;
   - schedule: new forecast for the main milestone (re-run the dashboard logic or reason from the critical path);
   - cost: extra effort × rates, vendor costs, use of contingency;
   - quality, risk (new or changed risks), benefits.
3. **Options:** always include "do not change" and, where possible, "change with trade-off" (for example add feature, drop another). Show effect of each.
4. **Recommendation** and who decides: within the project manager's authority or for the change control board / sponsor (thresholds from the charter).
5. **Log it:** add a row to `.pm/change-log.csv` (`id,date,request,requester,impact,decision,decided_by,decision_date,status`).
6. **After a decision:** if approved, list what to update (baseline, plan, budget, risk register, SOW, communications) and offer to do it. If rejected, record the reason.
7. **Save** `.pm/artifacts/change-request-<id>.md`.

## Template

```
# Change request CR-<id>: <title>
Raised <date> by <name> · Decision needed by <date> from <role>

## Request
<what and why>

## Impact
| | Now | With change |
|---|---|---|
| Scope | | |
| Main milestone | | |
| Cost | | |
| Risks | | |

## Options
1. Do not change — <effect>
2. <option> — <effect>

## Recommendation
<option and why>

Decision: approved / rejected / deferred · by ______ · date ______
```

## Rules
- No change goes into the plan before a decision is recorded.
- Small changes add up: show the running total of approved changes against contingency.
