---
name: project-closure
description: Close a project properly — acceptance sign-off per deliverable, handover to operations with a hypercare period, contract and budget closure, lessons learned and an end project (closure) report for the sponsor. Use when the user says "закрываем проект", "акт приемки", "приемка проекта", "передача в эксплуатацию", "отчет о закрытии", "уроки проекта", "lessons learned", "handover", "project closure", or "sign-off".
agent: false
artifact_output: .pm/artifacts/project-closure.md
---

# Project closure

Ends the project on purpose: the result is accepted, someone owns it, money and contracts are closed, and the lessons change something.

## Knowledge Base
- `knowledge/project-closure.md` — acceptance, handover, administrative closure, closure report, lessons learned
- `knowledge/project-control.md` — baseline and variance for the final numbers

## Steps

1. **Collect what exists:** charter (objectives, success criteria), scope statement or SOW (acceptance criteria), baseline and final plan, budget with actuals, change log, risk register, issue log. Ask only for what is missing; work with what the user has.
2. **Acceptance:** one row per deliverable — criteria, evidence, result (accepted / with remarks / rejected), remarks with owner and date, who signs. Flag deliverables with no criteria: they need agreement before sign-off.
3. **Handover:** name the operations or product owner, fill the handover checklist (docs and runbooks, access, training, support and SLA, open defects, warranty, monitoring), set hypercare length and exit date.
4. **Administrative closure:** vendor contracts (final acceptance, invoice, retention), budget (final cost vs baseline, unused contingency released), people released, archive location.
5. **Lessons learned:** short session or questionnaire. Keep / change / stop, each with a concrete action and owner. Offer `pm-postmortem` for a single big failure, `pm-retro` for the team's process. Offer to save reusable rules (estimates, templates, checklists) to `~/.headless/pm/learned/`.
6. **Closure report** with the template below. Benefits that come later go to `benefits-realization`; suggest it in one line.
7. **Save** `.pm/artifacts/project-closure.md`; with a file system also `.pm/acceptance.csv` (`deliverable,criteria,evidence,result,remarks,owner,due,signed_by,date`). Offer DOCX or PDF for signatures.

## Template

```
# Project closure: <project>
Sponsor <name> · Project manager <name> · Closed <date>

## Objectives
| Objective / success criterion | Target | Result | Evidence |

## Delivered
Scope vs baseline · approved changes: <n>, effect <days, money>

## Schedule and cost
| | Baseline | Final | Variance | Main reason |
| Finish date | | | | |
| Cost | | | | |

## Acceptance
| Deliverable | Result | Open remarks (owner, date) | Signed by |

## Handover
Owner after the project: <name> · Hypercare until <date> · Open defects: <n>
Checklist: docs ☐ access ☐ training ☐ support/SLA ☐ monitoring ☐ warranty ☐

## Contracts and budget
<vendors closed, final invoices, contingency released>

## Lessons learned
| Keep / change / stop | Lesson | Action | Owner |

## Open items passed on
Risks and issues handed to <owner>

## Benefits
Visible now: … · Measured later: see benefits plan

Closure approved by ______ · date ______
```

## Rules
- Do not call the project closed while a deliverable has no acceptance decision or the result has no owner.
- Numbers come from the baseline and actuals, not memory. If actuals are missing, mark them as estimates.
- Lessons without an action and owner are not lessons; drop or fix them.
