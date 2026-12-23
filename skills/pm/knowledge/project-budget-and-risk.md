# Project budget and risk register

Methods behind the `project-budget` and `risk-register` playbooks. Product work uses P&L and unit economics; project work uses a budget, a cost baseline and a risk register.

## Building the budget (PMBOK cost management)

1. **Estimate each WBS work package**: labor (hours × rate), materials, equipment, services and vendors, licenses, travel, fees and permits. Use bottom-up where the WBS exists, analogous or parametric where it does not yet (see `project-definition.md`).
2. **Roll up** work packages to control accounts and the project total.
3. **Contingency reserve** for *known* risks ("known unknowns"): part of the cost baseline, controlled by the project manager. Size it from the risk register: sum of expected monetary value of risks you accept, or a percentage (5–15% is common for well-understood work, more for novel work). State the method.
4. **Cost baseline** = work package estimates + contingency reserve. Progress and variance are measured against it.
5. **Management reserve** for *unknown* risks ("unknown unknowns"): outside the baseline, released only by the sponsor or management. Often 5–10%.
6. **Project budget** = cost baseline + management reserve.
7. **Time-phase it:** spread costs by month (or by milestone) to get the cash flow and funding requirements. The cumulative curve is the "S-curve".
8. **Currency and tax:** state the currency, whether amounts include VAT or sales tax, and the exchange rate assumption if costs come in several currencies.

**Budget vs P&L:** a P&L shows revenue and costs of a running business over a period; a project budget shows the cost to deliver a defined result, plus the benefits case that justifies it (see business case).

## Controlling cost (used later, in the control release)
- Planned value (PV), earned value (EV), actual cost (AC).
- Cost variance CV = EV − AC; schedule variance SV = EV − PV.
- Cost performance index CPI = EV / AC; schedule performance index SPI = EV / PV. Below 1.0 = over budget or behind schedule.
- Estimate at completion EAC ≈ budget at completion / CPI (if the current trend continues).
- Light version for small projects: plan vs actual vs forecast per work package, monthly.

## Risk register (PMBOK risk management, PRINCE2 risk theme)

A risk is an uncertain event that, if it happens, affects an objective (time, cost, scope, quality, benefits). An **issue** is a risk that has already happened: it goes to the issue log, not the register.

**Fields:** ID; date raised; category (technical, external, organizational, project management, commercial, regulatory); risk statement; cause; effect; probability (1–5); impact (1–5, per objective if needed); score = probability × impact; proximity (when it could occur); owner; response strategy; response actions with owner and due date; trigger or early warning sign; residual score after response; status (open, closed, occurred → moved to issues).

**Risk statement format:** "Because of <cause>, <event> may happen, which would lead to <effect on objective>." Example: "Because the landlord has not signed the lease, handover of the premises may slip by 4 weeks, which would delay the opening date."

**Response strategies (threats):** avoid (change the plan to remove it), transfer (insurance, contract, vendor), mitigate (reduce probability or impact), accept (active: set aside contingency; passive: do nothing and monitor), escalate (outside the project's authority). **Opportunities:** exploit, share, enhance, accept.

**Scoring scale (default 5×5):**
- Probability: 1 rare (<10%), 2 unlikely (10–30%), 3 possible (30–50%), 4 likely (50–80%), 5 almost certain (>80%).
- Impact on schedule: 1 <1 week, 2 1–2 weeks, 3 2–4 weeks, 4 1–3 months, 5 >3 months or misses the milestone. Adapt the bands to the project's size and say so.
- Heat map: 15–25 red (act now, report to sponsor), 8–14 amber (plan a response, watch), 1–7 green (monitor).

**Expected monetary value (EMV)** = probability × cost impact. The sum of EMV for accepted risks is one way to size the contingency reserve.

**Good practice:**
- Every risk has one owner, a person, not a team.
- Review the register on a fixed rhythm (weekly for active projects); close what is no longer relevant.
- Top risks go to the status report and the dashboard's decisions list.
- A pre-mortem (`pre-mortem` playbook) is a fast way to fill a first register; `risk-escalation` handles a risk that exceeds the team's authority.
- RAID log variant: Risks, Assumptions, Issues, Dependencies in one file, common in the UK, Canada and consulting.
