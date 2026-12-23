---
name: communication-plan
description: Write a project communications plan — for each audience what they get, why, format, frequency, owner and channel, plus meeting cadence, report templates and the escalation path. Use when the user asks for "план коммуникаций", "communication plan", "кому и как отчитываться", "ритм встреч проекта", "управляющий комитет", or "steering committee".
agent: false
artifact_output: .pm/artifacts/communication-plan.md
---

# Communications plan

Who hears what, when and how, so nobody is surprised and meetings have a purpose.

## Knowledge Base
- `knowledge/project-organization.md` — communications plan contents, typical set, escalation path

## Steps

1. **Audiences** from the stakeholder map (`.pm/stakeholders/` or ask for `pm-stakeholder` first if there is none) and the charter: sponsor, steering committee, team, vendors, affected users, wider organization.
2. **For each audience:** information they need, purpose (decide, align, inform), format, frequency, owner, channel. High power and high interest get the closest contact.
3. **Meeting cadence:** steering committee (gates or monthly), sponsor 1:1 (weekly), team sync (weekly or daily), vendor progress (weekly). Each meeting: purpose, inputs, outputs, duration. The project dashboard's sync mode serves team and sponsor syncs.
4. **Reports:** which report goes where (status via `pm-status`, control via `project-control`), with the RAG rule from the plan.
5. **Escalation path:** level, who, response time, what triggers it.
6. **Save** `.pm/artifacts/communication-plan.md`.

## Template

```
# Communications plan: <project>
| Audience | What | Why | Format | When | Owner | Channel |
|---|---|---|---|---|---|---|

## Meetings
- <meeting>: purpose, inputs, outputs, length, cadence

## Escalation
1. <PM> — within <time> — for <trigger>
2. <Sponsor> — within <time> — for <trigger>
```

## Rules
- Every recurring meeting has a decision or output; if not, make it a written update.
- Use the channels the organization already uses.
