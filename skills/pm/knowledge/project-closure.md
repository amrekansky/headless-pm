# Project closure, benefits, health check and recovery

Methods behind `project-closure`, `benefits-realization` and `project-health-check`. Terms follow PMI PMBOK, PRINCE2 and the UK/Canadian public-sector practice (gateway reviews, benefits management).

## Acceptance and sign-off
- Each deliverable is accepted against the acceptance criteria written in the scope statement or SOW, not against impressions.
- Acceptance record: deliverable, criteria, test or evidence, result (accepted / accepted with remarks / rejected), open remarks with owner and date, who signs.
- Conditional acceptance is fine if remarks are small, listed and dated. Never sign "accepted" with unlisted defects.
- Vendor work: payment milestones follow acceptance (see `procurement-sow`).

## Handover (transition to operations)
- Who owns the result after the project: a named operations or product owner who agreed to it.
- Checklist: documentation and runbooks, access and credentials transferred, training done, support model and SLA, open defects and known issues, warranty period and contacts, monitoring in place.
- A short hypercare period (often 2–4 weeks) where the project team still fixes issues fast, with an exit date.

## Administrative and contract closure
- Close vendor contracts: final acceptance, final invoice, retention released, claims settled.
- Close the budget: final actual cost against baseline, release unused contingency, close cost codes.
- Release people with feedback to their managers. Archive documents where the organization keeps them.

## Closure report (end project report)
- Objectives and success criteria from the charter: achieved, partly, not, with evidence.
- Scope delivered vs baseline, approved changes and their total effect.
- Schedule and cost: baseline, final, variance with reasons.
- Quality: acceptance results, open defects handed over.
- Benefits: what is already visible and what will be measured later (link to the benefits plan).
- Lessons learned summary, open risks and issues passed to operations, formal closure decision by the sponsor.

## Lessons learned
- Collect during the project, not only at the end. At closure: what to keep, what to change, what to stop, each with a concrete action and owner.
- Blameless format; facts and decisions, not people. For a deep dive on one failure use `pm-postmortem`; for team process use `pm-retro`.
- A lesson counts only when it changes something: a template, a checklist, an estimate rule. Put those into the organization's templates or into `~/.headless/pm/learned/`.

## Benefits realization
- **Benefit:** a measurable improvement a stakeholder sees as positive (revenue, cost, time, risk, satisfaction). **Dis-benefit:** a negative consequence to track too.
- **Benefits register:** benefit, measure, baseline value, target, by when, owner (usually in the business, not the project), how measured, dependencies.
- **Benefits map:** project outputs → capabilities → outcomes → benefits → strategic objectives.
- Most benefits appear after closure. The benefit owner reviews them at agreed points (for example 3, 6, 12 months) and reports to the sponsor.
- Separate what the project controls (outputs) from what it influences (benefits).

## Project health check
- An independent, fast review (days, not weeks) of whether a project will deliver. Similar to gateway reviews (UK Gateway, Canadian Independent Review) and PMO health checks.
- Areas: business case still valid; sponsor engaged; scope stable; schedule credible (critical path, float); budget and burn rate; risks and issues managed; team capacity and morale; vendor performance; stakeholder support; quality and testing.
- Each area gets green / amber / red with evidence. Overall delivery confidence: high, medium, low, or "unachievable unless changed".
- Signals of trouble: milestones repeatedly re-forecast, 90% done for weeks, no baseline, risks not updated, sponsor absent, scope changes without change requests, key people leaving, testing squeezed.

## Project recovery
1. **Pause and assess:** stop new scope, get the facts (health check), find the real critical path.
2. **Decide if recovery is worth it:** compare cost to finish against benefits still expected. Stopping is a valid outcome; sunk cost is not a reason to continue.
3. **Re-plan:** cut or phase scope (MVP of the project), re-sequence, add capacity only where it shortens the critical path (Brooks's law: adding people late slows things down), renegotiate dates.
4. **Re-baseline** through a formal change request, approved by the sponsor.
5. **Tighten control:** shorter reporting cycle, daily or twice-weekly checks on the critical path, explicit tolerances.
6. **Communicate:** one honest message to stakeholders with the new plan and what changes for them.
