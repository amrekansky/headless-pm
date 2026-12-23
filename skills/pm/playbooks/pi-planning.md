---
name: pi-planning
description: Prepare a team or train for SAFe PI Planning or LeSS Sprint Planning One — draft PI objectives (committed and uncommitted) with business value, features by iteration against capacity, dependencies on other teams for the program board, risks ROAMed, a confidence vote plan and the PI predictability report afterwards; also explains SAFe and LeSS terms in plain words. Use when the user says "PI Planning", "PI планирование", "готовимся к PI", "цели PI", "ROAM", "program board", "ART", "SAFe", "LeSS", "Sprint Planning One", or "что такое RTE".
agent: false
artifact_output: .pm/artifacts/pi-planning.md
---

# PI Planning prep (SAFe) and multi-team planning (LeSS)

Helps a PM or Product Owner arrive at a big-room planning event ready, and explains the vocabulary to people new to it.

## Knowledge Base
- `knowledge/flow-and-scaling.md` — SAFe and LeSS vocabulary, PI objectives, ROAM, predictability
- `knowledge/delivery-approaches.md` — when scaling frameworks fit at all

## Steps

1. **Clarify the setting:** SAFe (ART, PI of how many iterations) or LeSS (one backlog, several teams); the user's role (team PO, product manager, RTE, team member); the date of the event. If they only want the terms explained, explain the ones asked in plain words with one example each and stop.
2. **Capacity per iteration:** people × available days, minus vacations, support load and the IP iteration. If velocity exists, use it; otherwise a flow-based guess (offer `flow-forecast`). Keep 15–20% unplanned buffer.
3. **Features:** the top features for this team from the vision or backlog, with acceptance criteria and rough size. Place them by iteration until capacity is full; the rest is uncommitted or next PI.
4. **Dependencies:** for each feature, what is needed from other teams or vendors, by which iteration, and who to talk to at the event. This becomes the program board (features, milestones and red threads between teams).
5. **Draft PI objectives:** 3–7 committed and 1–3 uncommitted, written as business outcomes, not tasks. Leave a column for business value (1–10) set by business owners at the event.
6. **Risks with ROAM:** each risk listed with a proposal: Resolved, Owned (by whom), Accepted, Mitigated (how).
7. **Event plan:** questions for business owners, agreements to get, the confidence vote (fist of five) and what would make the team vote 3 or higher.
8. **For LeSS instead:** prepare items for Sprint Planning One (which team takes what), open questions for multi-team refinement, cross-team integration points.
9. **After the PI:** predictability = actual business value achieved / planned business value of committed objectives (target 80–100%). Offer this report at the end of the PI.
10. **Save** `.pm/artifacts/pi-planning.md`; with a file system also `.pm/pi-board.csv` (`feature,team,iteration,depends_on,depends_team,needed_by,status`).

## Template

```
# PI <n> prep: <team> · event <date>
Iterations: <1–4 + IP> · Capacity: <per iteration>

## Committed objectives
| # | Objective (outcome) | Features | BV (set at event) |

## Uncommitted objectives
| # | Objective | Features |

## Plan by iteration
| Iteration | Features | Load / capacity |

## Dependencies
| Need | From team | By iteration | Contact | Status |

## Risks (ROAM)
| Risk | Proposal: R / O / A / M | Owner |

## Questions for business owners
- …

## After the PI
Planned BV <n> · Actual BV <n> · Predictability <%>
```

## Rules
- Objectives describe outcomes the business cares about, not lists of stories.
- Do not plan to 100% of capacity.
- If there is one team, say plainly that SAFe or LeSS is not needed; a normal sprint or roadmap plan will do.
