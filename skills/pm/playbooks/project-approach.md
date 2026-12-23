---
name: project-approach
description: Choose how to run a project or initiative — waterfall, Scrum, Kanban, a hybrid (Water-Scrum-Fall, Stage-Gate with sprints, Scrumban) or a scaling framework (SAFe, LeSS, Nexus) — from a few questions, with cadence and risks. Also explains these approaches and when product work turns into a project. Use when the user asks "какой подход выбрать", "waterfall или agile", "нам нужен SAFe?", "how should we run this project", or prepares for PI Planning.
agent: false
artifact_output: .pm/artifacts/project-approach.md
---

# Project approach

Recommends one way to run the work, with the parts that use something else, and why.

## Knowledge Base
- `knowledge/delivery-approaches.md` — predictive, agile, hybrid and scaling families, PMBOK 7 and PRINCE2, the Stacey matrix and Cynefin, product vs project, regional terms

## Steps

1. **Read context.** Use `.pm/` files, a charter or PRD if they exist. Fill what you can before asking.
2. **Ask only what is missing**, at most 3 questions, each with options and a default. Pick from the factors in the knowledge file: requirement certainty, technology certainty, contract type (fixed price or not), cost of late change, customer availability for feedback, number of teams, governance demands, share of interrupt work.
3. **Place the project** on the Stacey matrix and in a Cynefin domain, one line each.
4. **Recommend:**
   - primary approach and why (2–3 sentences);
   - parts of the work that use a different approach (for example: procurement and fit-out predictive, software build in sprints);
   - cadence: sprint length or flow, gate or milestone dates, reporting rhythm for the sponsor;
   - roles: who decides scope, who runs delivery, who reports;
   - artifacts to keep (charter, backlog, WBS, dashboard, risk register) and which playbooks to ask for next;
   - top 2 risks of this choice and how to watch them.
5. **If the user only asks what an approach is** (for example "что такое Water-Scrum-Fall"), explain in plain words with one example and say when it fits. No questionnaire.
6. **PI Planning prep (SAFe):** if asked, produce the team's draft PI objectives (committed and uncommitted), features with rough capacity, dependencies on other teams with dates, and top risks in ROAM form (resolved, owned, accepted, mitigated). For a full preparation and the predictability report use `pi-planning`.

## Output

```
# How we run <project>

**Recommendation:** <approach> — <one-sentence why>
**Where it sits:** Stacey <zone> · Cynefin <domain>

## Parts and approaches
- <part>: <approach> — <why>

## Cadence
- Team: <sprints of N weeks / continuous flow>
- Sponsor: <gate or milestone reviews, report rhythm>

## Roles
- Scope and priorities: <role>
- Delivery: <role>
- Reporting and budget: <role>

## Documents to keep
- <artifact> — ask me for it next

## Risks of this choice
1. <risk> — watch: <signal>
2. <risk> — watch: <signal>
```

## Rules
- Do not sell a framework. Pure Scrum or pure waterfall is rarely the honest answer; say where the mix is.
- Recommend SAFe or LeSS only when there really are many teams on one product or program. For one team, say it plainly.
- Use the user's terms and language; give the English term once in brackets if it helps.
