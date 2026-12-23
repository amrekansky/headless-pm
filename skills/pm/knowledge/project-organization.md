# Project organization: RACI, resources, communications, vendors, the plan

Methods behind `raci`, `communication-plan`, `procurement-sow` and `project-management-plan`.

## RACI (responsibility assignment matrix)
- **R** Responsible: does the work. **A** Accountable: owns the result and signs off; exactly one per activity. **C** Consulted: asked before (two-way). **I** Informed: told after (one-way).
- Rows = deliverables or decisions (from the WBS), columns = roles or people.
- Checks: exactly one A per row; at least one R; a person with too many A or R is a bottleneck; many C slow decisions down.
- Variants: RASCI (adds Support), DACI (Driver, Approver, Contributors, Informed) for decisions.

## Resource plan
- Who is needed, which role or skill, how much (FTE or hours), when (by month or phase), from where (team, other department, hire, vendor).
- Check load against capacity: nobody above ~80% on project work if they also have day-to-day duties.
- Resource leveling: move non-critical work within its float to remove overload; if it does not fit, the critical path or the budget changes.
- Onboarding and release: when people join and leave the project.

## Communications plan
- For each audience: what information, purpose, format (meeting, report, dashboard, email), frequency, owner, channel.
- Typical set: steering committee (monthly or at gates; decisions, budget, top risks), sponsor (weekly status), team (daily or weekly sync), wider stakeholders (milestone updates), vendors (weekly progress).
- Escalation path: who to go to, within what time, for what.
- Built on the stakeholder map (`pm-stakeholder`): high power and high interest = manage closely.

## Procurement and vendors
- **Make or buy:** cost, capability, speed, risk, control, strategic value (see `make-buy-partner.md`).
- **Documents:** RFI (information), RFQ (price for a clear spec), RFP (proposal for a problem).
- **Selection:** weighted scorecard (price, experience, approach, team, timeline, references, terms); decide weights before reading proposals.
- **Contract types:** fixed price (vendor carries cost risk; needs clear scope), time and materials (buyer carries risk; flexible), cost-plus; milestone payments tied to accepted deliverables.
- **SOW (statement of work):** background and objectives; scope and out of scope; deliverables with acceptance criteria; timeline and milestones; roles and responsibilities of both sides; assumptions and dependencies; acceptance process; payment schedule; change process; reporting; warranty or support period.
- **Vendor management:** weekly progress against SOW milestones, acceptance before payment, issues and changes through the change log.

## Project management plan
The integrated document that says how the project is run (PMBOK). In PRINCE2 the PID plays this role. It does not repeat other documents; it links them.
- Contents: approach and life cycle; baselines (scope, schedule, cost) with links; tolerances and escalation; governance (sponsor, steering committee, change control board); subsidiary plans (resources and RACI, communications, risk, quality and acceptance, procurement, change control); reporting cadence; tools and where documents live; closing criteria.
