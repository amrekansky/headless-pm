# Project definition: business case, charter, scope, WBS

Methods behind the `project-charter`, `project-scope` and `wbs` playbooks. Terms follow PMI PMBOK and PRINCE2, the standards used in the US, Canada, the UK and most Western companies.

## Business case
Why the project is worth doing. Written before or together with the charter; in PRINCE2 it is kept alive and re-checked at every stage.
- **Contents:** problem or opportunity, options (always include "do nothing" and "do minimum"), benefits (measurable, with owner and date), costs, timescale, major risks, recommendation.
- **Money:** ROI = (benefits − costs) / costs. Payback period = months until cumulative benefits cover costs. NPV = sum of discounted cash flows; use the company's discount rate or state an assumption (for example 10%). For internal projects, benefits are often cost savings or avoided risk; say how they are measured.
- **Pitfall:** benefits nobody owns. Every benefit needs a named owner who will report it after the project.

## Project charter
The document that authorizes the project and gives the project manager authority to use resources (PMBOK). One to two pages. In PRINCE2 the closest documents are the project brief (short) and the PID (full).
- **Contents:** project name; purpose and business need; measurable objectives and success criteria; high-level scope and key deliverables; high-level requirements; summary milestones; summary budget; key risks, assumptions and constraints; key stakeholders; sponsor; project manager and their authority (budget they can spend, people they can assign, what needs escalation); approval requirements (who signs off what); exit criteria.
- **Objectives:** SMART. "Open the branch by 15 April within 120k USD and serve 200 customers in the first month", not "improve presence".
- **Signed by** the sponsor. Without a sponsor the project has no authority: say so.

## Scope statement
Detailed description of what the project delivers and what it does not (PMBOK "project scope statement").
- **Contents:** scope description; deliverables with acceptance criteria; **out of scope** (explicit list, as important as in scope); assumptions; constraints (dates, budget, regulations, technology); requirements traceability (where each requirement came from).
- **Acceptance criteria:** testable. "Payment confirmed within 3 seconds for 95% of transactions", not "fast".
- **Scope creep** starts where out of scope was never written. Always write it.
- **Product scope vs project scope:** product scope = features of the result; project scope = work needed to deliver it (including training, migration, documentation, handover).

## WBS (work breakdown structure)
A hierarchical decomposition of the total scope into deliverables and work packages (PMBOK).
- **100% rule:** the WBS contains 100% of the scope, and each level's children add up to exactly their parent. Nothing outside scope, nothing missing.
- **Deliverable-oriented**, not activity-oriented, at the upper levels: nouns ("Fitted-out premises"), not verbs ("Do fit-out").
- **Levels:** 1 = project; 2 = major deliverables or phases; 3 and below = sub-deliverables; lowest = **work packages**.
- **Work package size:** small enough to estimate cost and duration and assign one owner; common heuristic is 8 to 80 hours of effort or one reporting period long. Not so small that the WBS becomes a to-do list.
- **Numbering:** 1, 1.1, 1.1.1. The code is used by the schedule, budget and risk register.
- **WBS dictionary:** for each work package: code, name, description, deliverable, acceptance criteria, owner, estimated effort and cost, predecessors, assumptions.
- **Include project management itself** and often-forgotten work: procurement, permits, training, data migration, documentation, testing, go-live support, handover.
- **From WBS to schedule:** work packages become activities with durations and dependencies (FS, SS, FF); that is what `project-dashboard` calculates.
- **From WBS to budget:** cost estimates per work package roll up to the budget (bottom-up estimating).

## Estimating (used for WBS and budget)
- **Analogous:** from a similar past project. Fast, rough.
- **Parametric:** unit rate × quantity (cost per square meter, per user story point, per server rack).
- **Bottom-up:** sum of work package estimates. Slow, most accurate.
- **Three-point (PERT):** optimistic O, most likely M, pessimistic P. Expected E = (O + 4M + P) / 6; standard deviation ≈ (P − O) / 6. Use for uncertain packages.
- **Accuracy ranges:** rough order of magnitude −25% to +75% at initiation; definitive −5% to +10% once the WBS is complete.
