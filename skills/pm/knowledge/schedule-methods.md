# Schedule methods behind the project dashboard

What the project dashboard (`templates/project-dashboard.html`) computes, and how to explain each number to a manager in one sentence.

## Methods

- **Critical Path Method (CPM).** The longest chain of dependent tasks to the milestone. It sets the project end date. Tasks on it are outlined in pink.
- **Total Float.** How many days a task can slip before the milestone moves. Computed as the late finish (backward pass from the milestone) minus the forecast finish (forward pass from today). Negative float means the milestone is already at risk.
- **PDM links.** FS: the task starts after the predecessor finishes (Russian: ОН). SS: the task starts with the predecessor (НН). FF: the task finishes with the predecessor (ОО). FS is the default when a plan only lists predecessors.
- **Forward and backward pass.** The forward pass starts from today: overdue work cannot finish before today, and unstarted work cannot start before today. The backward pass starts from the milestone date.
- **Forecast.** A phase forecast is the latest forecast finish among its open tasks. When it falls after the phase window, the phase is marked "outside window".
- **Theory of Constraints (TOC).** Bottlenecks: open tasks that block two or more tasks, people with four or more open tasks, overdue tasks on the critical path. The project moves at the speed of its tightest point.
- **Resource Load.** Open and overdue tasks per person.

## Frameworks

- **Stage-Gate.** Phases with a date window and an exit result. The next phase does not start until that result exists.
- **Milestones.** Key dates. The main one drives the countdown and the backward pass.
- **Gantt.** Tasks on a time scale. The plan bar shows where the task should end. A hatched tail shows how late it will actually end.
- **RAG status.** Red / Amber / Green: overdue, at risk (due in 7 days or on the critical path), on track. This is the standard status-report term in PRINCE2 and PMI practice. In AI contexts "RAG" also means Retrieval-Augmented Generation, so write "RAG status" or "traffic light", not bare "RAG".
- **Decision Log.** Questions only the manager can close, each with an owner and a deadline.
- **Sync triage.** Meeting order: overdue on the critical path → other overdue → critical path → due within 7 days → decisions. Clicking items builds minutes to paste into a chat.

## Principles

- **Single Source of Truth.** The plan lives in one file. The dashboard reads it. Edits go back into it, and a backup is made before every write.
- **Management by Exception.** The manager looks at red and amber only.
- **Plan vs forecast.** Show both the planned end and the forecast end, not just a percent done.
- **Early warning.** Flag a phase outside its window weeks before it fails.
- **One screen.** The answer to "are we on time and what do you need from me" fits without scrolling.

## Not in the dashboard yet

Suggest these as next steps when the user asks for more. Do not add them unasked:
- **Baseline and Milestone Trend Analysis.** Freeze the first plan, then chart how the milestone forecast moved from sync to sync.
- **EVM-lite.** SPI and CPI, money plan vs actual.
- **RAID.** Risks, assumptions, issues and dependencies, with a probability × impact matrix and owners.
- **RACI** for each phase.
- **A one-click executive summary:** current phase, float, top three risks, decisions needed.
