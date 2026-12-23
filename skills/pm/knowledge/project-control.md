# Project control: baseline, variance, change, issues

Methods behind `project-control`, `change-request` and `issue-log`. Terms follow PMI PMBOK and PRINCE2.

## Baseline
The approved version of scope (scope statement + WBS), schedule and cost. Progress is measured against it. A baseline changes only through approved change requests; otherwise variance becomes invisible. Keep the original and the current approved baseline with dates.

## Variance
- **Schedule variance (days):** forecast finish − baseline finish, per task and per milestone. Positive = late.
- **Cost variance:** actual + estimate to complete − budget, per work package.
- **Thresholds (management by exception):** set tolerances in the plan, for example ±5 days on a milestone or ±10% on cost. Within tolerance the project manager acts; beyond it the sponsor decides (PRINCE2 "exception").
- **RAG status:** green = within tolerance; amber = forecast breach, recovery plan exists; red = breach without a credible recovery plan or a decision is needed.

## Milestone trend analysis (MTA)
Each reporting date, record the forecast date of every key milestone. Plot reporting date (x) against forecast date (y). A flat line = stable; a rising line = milestone keeps slipping; a falling line = gaining time. Common in German and European practice, rare in the US; useful because it shows the trend, not only today's gap.

## Earned value management (EVM)
- PV planned value: budgeted cost of work scheduled to date.
- EV earned value: budgeted cost of work actually done (percent complete × budget of each package).
- AC actual cost.
- SV = EV − PV, CV = EV − AC, SPI = EV / PV, CPI = EV / AC.
- EAC = BAC / CPI (trend continues); EAC = AC + (BAC − EV) (future at plan rate); ETC = EAC − AC; VAC = BAC − EAC.
- Use 0/100 or 50/50 rules for percent complete on short packages to avoid optimistic "90% done".
- Mandatory on large US federal contracts (ANSI/EIA-748); for small projects plan vs actual vs forecast is enough.

## Change control
- **Change request:** what changes, why, who asks; impact on scope, schedule, cost, quality, risk, benefits; options (including "do not change"); recommendation.
- **Change control board (CCB):** the people who approve changes beyond the project manager's authority; often the sponsor plus key stakeholders.
- **Change log:** ID, date, request, requester, impact summary, decision, decided by, date, status (open, approved, rejected, deferred, implemented).
- After approval: update the baseline, plan, budget, risk register and inform stakeholders.
- "Change management" in US usage often means organizational change (Prosci, ADKAR); for project changes say "change control".

## Issue log
An issue is something that has happened and needs action (a risk that occurred, a problem, a blocker, a question needing a decision).
- Fields: ID, date raised, raised by, description, type (problem, blocker, decision needed, request), impact, priority (high, medium, low), owner, next action, due date, status, resolution, date closed.
- Escalate when the issue threatens a tolerance; link to a change request when the fix changes the baseline.
- RAID log keeps Risks, Assumptions, Issues and Dependencies together (see `risk-register`).
