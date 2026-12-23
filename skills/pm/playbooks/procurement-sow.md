---
name: procurement-sow
description: Handle vendors for a project — make or buy, RFP or RFQ, weighted vendor scorecard, contract type and a statement of work (SOW) with deliverables, acceptance and milestone payments, then track the vendor against it. Use when the user asks for "техзадание подрядчику", "SOW", "statement of work", "RFP", "выбрать подрядчика", "тендер", "сравнить поставщиков", or "приемка работ подрядчика".
agent: false
artifact_output: .pm/artifacts/sow.md
---

# Procurement and SOW

From "we need a vendor" to a signed scope and accepted deliverables.

## Knowledge Base
- `knowledge/project-organization.md` — RFI, RFQ, RFP, scorecard, contract types, SOW contents, vendor management
- `knowledge/make-buy-partner.md` — make, buy or partner decision

## Steps

1. **Make or buy** if not decided: short comparison and recommendation.
2. **Request document:** RFQ when the spec is clear (price only), RFP when the vendor proposes the solution. Include background, scope from `project-scope` (same deliverable numbers), requirements, timeline, evaluation criteria and weights, submission rules.
3. **Scorecard:** set weights before proposals arrive (default: price 30, approach 20, experience 20, team 10, timeline 10, references and terms 10). Score each vendor 1–5 with a one-line reason; show the weighted total and the recommendation.
4. **SOW:** objectives; scope and out of scope; deliverables with acceptance criteria; milestones and dates; responsibilities of both sides; assumptions and dependencies; acceptance process (who, how long, what if rejected); payment schedule tied to accepted milestones; change process; reporting; warranty or support.
5. **Contract type:** fixed price when the scope is clear, time and materials when it is not; say the risk each side carries.
6. **Track:** vendor milestones go into the plan and dashboard; acceptance before payment; changes through `change-request`.
7. **Save** `.pm/artifacts/sow.md` (and `rfp.md`, `vendor-scorecard.md` when made).

## Rules
- Never let the SOW be vaguer than the scope statement.
- Payment follows acceptance, not effort, unless the contract is time and materials.
- Not legal advice: the user's lawyer checks the contract.
