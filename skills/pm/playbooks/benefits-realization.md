---
name: benefits-realization
description: Plan and track project benefits after delivery — benefits map from outputs to outcomes, benefits register with measure, baseline, target, date and business owner, dis-benefits, and review points at 3, 6 and 12 months with a realization report. Use when the user asks "какая польза от проекта", "оценка эффекта", "выгоды проекта", "benefits realization", "benefits register", "окупился ли проект", or "что проект дал бизнесу".
agent: false
artifact_output: .pm/artifacts/benefits-plan.md
---

# Benefits realization

Shows whether the project paid off, long after the project team has moved on.

## Knowledge Base
- `knowledge/project-closure.md` — benefits, dis-benefits, register, map, reviews
- `knowledge/project-definition.md` — business case and objectives from the charter

## Steps

1. **Start from the business case** (charter or project-budget): which benefits were promised, in what numbers, by when. If there is no business case, ask what the sponsor expects to change.
2. **Benefits map:** outputs (what the project delivers) → capabilities (what people can now do) → outcomes (behaviour change) → benefits (measurable) → strategic objective. Short chain per benefit.
3. **Benefits register:** for each benefit — measure, baseline value (before), target, by when, benefit owner in the business, data source and method, dependencies (what else must happen). Add dis-benefits.
4. **Review points:** usually at handover, +3, +6, +12 months. Who reports to whom.
5. **At a review:** actual vs target per benefit, why, what the owner will do; tag each benefit on track / at risk / not realized. Separate the project's effect from other causes where possible (before/after, control group, trend).
6. **Save** `.pm/artifacts/benefits-plan.md` and with a file system `.pm/benefits.csv` (`id,benefit,measure,baseline,target,target_date,owner,source,status,actual,review_date`). Offer XLSX.

## Template

```
# Benefits plan: <project>
Sponsor <name> · Last review <date>

## Benefits map
<output> → <capability> → <outcome> → <benefit> → <objective>

## Register
| # | Benefit | Measure | Baseline | Target | By | Owner | Status | Actual |

## Dis-benefits
| Dis-benefit | Who is affected | Mitigation | Owner |

## Reviews
| Date | Who reviews | Reports to |
```

## Rules
- Every benefit has a business owner, not the project manager.
- No baseline, no benefit: measure the starting point before go-live or mark the benefit as unmeasurable.
- Do not count the same saving twice (for example hours saved and the cost of those hours).
