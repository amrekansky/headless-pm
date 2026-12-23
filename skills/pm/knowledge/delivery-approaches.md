# Delivery approaches: how projects are run

A map of the approaches a PM or project manager meets in practice, how to choose one, and how product work and project work meet. Used by the `project-approach` playbook.

## The families

### Predictive (plan-driven, "waterfall")
Scope, schedule and budget are planned up front and controlled against a baseline. Work moves through phases (initiate → plan → execute → close), often with a review gate between phases.
- **Fits:** fixed scope, known technology, regulated or contract work, physical delivery (construction, data centers, hardware, migrations with a hard cut-over date).
- **Breaks:** when requirements are unknown or change weekly; feedback arrives too late.
- **Reference bodies:** PMI *PMBOK Guide* (US and Canada, PMP certification). Since the 7th edition it is organized around 12 principles and 8 performance domains (stakeholders, team, development approach and life cycle, planning, project work, delivery, measurement, uncertainty) instead of process groups only. **PRINCE2** (UK, Europe, Australia, parts of Canadian public sector): 7 principles, 7 practices (themes), 7 processes; key documents are the business case, project brief and Project Initiation Document (PID); manage by stages and by exception.

### Agile (adaptive)
Scope is discovered in short cycles; time and team are fixed, scope flexes. Value is delivered in increments and feedback steers the next step.
- **Scrum:** fixed-length sprints (1–4 weeks), roles (Product Owner, Scrum Master, Developers), events (planning, daily, review, retro), artifacts (product backlog, sprint backlog, increment).
- **Kanban:** continuous flow, visualized board, WIP limits, explicit policies, flow metrics (cycle time, throughput). No sprints required.
- **XP:** engineering practices (TDD, pair programming, continuous integration, small releases).
- **Fits:** software and digital products, uncertain requirements, need for fast feedback.
- **Breaks:** fixed-price contracts with fixed scope, heavy external dependencies, regulators demanding full up-front design.

### Hybrid
Most real organizations. Different parts of the work use different approaches.
- **Water-Scrum-Fall** (term from Forrester, slightly ironic): up-front planning and budgeting → agile sprints for build → waterfall-style release, testing and handover. Honest name for what many enterprises do.
- **Stage-Gate / phase-gate with sprints inside:** funding and go/kill decisions at gates (Stage-Gate is Robert Cooper's trademark; "phase-gate" is the generic term), agile delivery inside each stage.
- **Scrumban:** Scrum events with Kanban flow and WIP limits; common for support-heavy teams.
- **Agile delivery, predictive governance:** sprints for the team, milestones and budget reports for the steering committee. The dashboard in this package (`project-dashboard`) serves this layer.

### Scaling frameworks (many teams, one product or program)
- **SAFe (Scaled Agile Framework):** Agile Release Trains of 50–125 people, Program Increments of 8–12 weeks, PI Planning event, portfolio layer with lean budgets. Widespread in large US and Canadian enterprises; criticized as heavy.
- **LeSS (Large-Scale Scrum):** one Product Owner and one backlog for up to ~8 teams (LeSS Huge beyond that); minimal extra roles.
- **Nexus:** Scrum.org framework for 3–9 Scrum teams with a Nexus Integration Team.
- **Scrum@Scale:** scales Scrum through networks of teams (Scrum of Scrums, MetaScrum).
- **Disciplined Agile (DA):** PMI's toolkit of choices rather than one method.
- For a single PM, the practical need is usually **working inside** one of these (preparing for PI Planning, mapping dependencies to other teams), not introducing it.

## How to choose

Ask about these factors; the answer is rarely pure.

1. **Certainty of requirements** and **certainty of technology** (Stacey matrix): both known → predictive; either unknown → agile; both unknown (chaos) → short experiments first.
2. **Cynefin domain:** clear → best practice, plan it; complicated → experts analyze, plan with buffers; complex → probe-sense-respond, iterate; chaotic → act first, stabilize.
3. **Contract and money:** fixed price and fixed scope push to predictive; time-and-materials or internal budget allow agile.
4. **Cost of change late:** high (concrete, hardware, regulatory filing) → predictive for that part.
5. **Customer availability for feedback:** low → longer cycles; high → short sprints.
6. **Team size and number of teams:** one team → Scrum or Kanban; 3–9 teams → Nexus or LeSS; programs of 50+ → SAFe or LeSS Huge.
7. **Governance demands:** steering committee wants milestones and budget burn → add predictive reporting on top, whatever the team uses.
8. **Interrupt-driven work** (support, ops) → Kanban or Scrumban.

Recommendation format: one primary approach, which parts use something else and why, the cadence (sprint length, gate dates, reporting rhythm), and the top 2 risks of the choice.

## Product work vs project work

- **Product** has no end: it lives, earns and changes. Measured by outcomes (retention, revenue, NPS), managed through P&L or unit economics, roadmap and discovery.
- **Project** is temporary: it has a start, an end, a defined result, a budget and a sponsor. Measured by scope, time, cost and benefits.
- Inside a product, projects start all the time: a launch with a fixed date, a migration, an integration with a partner, entering a new market, a compliance deadline, a vendor implementation.
- Signs that product work has become a project: a fixed external date, an external customer or contract, a separate budget line, a sponsor who expects a report, several teams or vendors that must finish together.
- Then add project documents (charter, scope, WBS, budget, risk register, dashboard) while discovery and the product backlog continue in their usual way. Link them: epics from the PRD become WBS work packages; the project milestone becomes a roadmap item.

## Words that differ between regions

- US/Canada "change control" = the process for changing scope, time or cost. "Change management" in the US usually means organizational change (people adopting a new way of working: Prosci, ADKAR).
- In US tech companies, cross-team projects are often run by a **program manager** or **technical program manager (TPM)**.
- RAID logs and benefits realization are more common in the UK, Canada, Australia and consulting; milestone trend analysis is mostly a German/European practice.
