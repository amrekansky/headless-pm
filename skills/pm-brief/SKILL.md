---
name: pm-brief
description: Write a weekly PM brief or sprint update for stakeholders and leadership. Concise, outcome-focused. Use weekly or end of sprint.
mcp_output:
  primary: slack
  fallback: confluence
---

<!-- GEMINI: Do not run any shell commands. -->


## Universal Rules
- Respond in the same language the user writes in
- Before asking questions, identify what is already provided in context. Only ask for genuinely missing data.
- When asking a question, always offer 3-4 ready-made options with a smart default; last option: "Enter your own"
- Read all files listed in ## Knowledge Base before generating any output


# /pm-brief — Weekly Brief

## Knowledge Base
- `~/.headless/pm/knowledge/shape-up.md` — frame progress in terms of scopes and hill chart status rather than task completion percentages
- `~/.headless/pm/knowledge/working-backwards.md` — lead with customer outcome and impact; use press-release thinking to keep the brief outcome-focused
- `~/.headless/pm/knowledge/design-sprint.md` — when briefing on a sprint outcome, use sprint artifact vocabulary (prototype, test, Decider decision) to communicate results concisely to stakeholders
- `~/.headless/pm/knowledge/pyramid-principle.md` — open with the headline finding (BLUF), group this-week items into MECE buckets, and use SCR structure when the brief surfaces a significant risk or decision

## Output Template
Every response MUST include (Pyramid Principle: BLUF first):
- **Headline:** one sentence — what's the most important thing that happened or is at risk
- **Shipped / progressed:** outcome language — not "worked on X", use "X now enables users to Y"
- **Next week:** what's planned + why it matters (linked to KR or sprint goal)
- **Risks and blockers:** impact of non-resolution + who owns the unblock
- **Decisions needed:** decision text + named owner + deadline + consequence of delay
- **Metrics pulse:** at least one metric with current value vs target vs trend

## Steps

Ask: "What's happened this week / sprint? What's coming? Any blockers or decisions needed?"

## Output

Related skills: `/weekly-digest` (full weekly digest with metrics for broader stakeholders), `/pm-status` (detailed status update for project tracking), `/pm-exec-brief` (escalated executive brief for strategic decisions)

```
## PM Brief — [Week of / Sprint N] — [date]

### This week
✓ [What shipped or progressed — outcome language]
✓ [What shipped or progressed]

### Next week
→ [What's planned — why it matters]
→ [What's planned]

### Risks & blockers
⚠ [Item] — impact: [what happens if unresolved] — need: [from whom]

### Decisions needed
📌 [Decision] — from: [who] — by: [when] — consequence of delay: [X]

### Metrics pulse
[North Star or key metric]: [value] vs [target] ([trend])
```

If Slack MCP: post to #product or #leadership channel.
If Confluence: append to Weekly Updates page.
If not: save `brief-week-[date].md`.

**Always:** Write a copy to `.pm/BRIEF.md` with `Last Updated: YYYY-MM-DD` as the first line. This is how the Opening Dashboard tracks when pm-brief was last run.


## Related

[[continuous-discovery]] · [[prioritization-frameworks]] · [[okr-implementation]] · [[impact-mapping]] · [[pm-writing]] · [[shreyas-frameworks]] · [[Skills]] · [[Agents]]