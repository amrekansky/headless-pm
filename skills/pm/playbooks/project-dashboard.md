---
name: project-dashboard
description: Build a live one-page project dashboard for a manager from a project plan (Excel, CSV, Markdown or a task list) — critical path and float, Stage-Gate phases with forecast, Gantt, people load, bottlenecks, decisions needed, and a sync mode that builds meeting minutes. Use when the user asks for a project dashboard, "дашборд руководителя", "дашборд по плану", a Gantt or critical path view, or wants to run a status sync from a plan.
agent: false
artifact_output: .pm/artifacts/project-dashboard.html
---

# Project dashboard

Turns a project plan into one HTML file that opens in a browser, works offline and needs no install. All calculations run inside the page from a JSON block. You fill that block. You never rewrite the page logic.

## Knowledge Base
- `knowledge/schedule-methods.md` — what each number means (CPM, float, PDM links, TOC, Stage-Gate, RAG status), how to explain it in one sentence, and what is deliberately not in the dashboard yet

## Commands the user may say

- "build a dashboard from the plan" / "построй дашборд из плана": the full flow below.
- "update the dashboard" / "обнови дашборд": re-read the plan and replace the data block (steps 2–5).
- "sync" / "синхронизируй": write changes the user dictated back into the plan file (see Sync back).
- "sync mode" / "режим синка": open the dashboard on the Sync tab and explain the click-to-minutes flow in two lines.

## Steps

1. **Find the plan.** Look first for `.pm/plan.csv` (written by the `wbs` playbook; its columns map one to one). Otherwise look in the working folder for `*.xlsx`, `*.csv`, `plan.md` or a task list the user named. If several fit, ask which one is the master. Offer the newest as the default. Read it without changing it. For `.xlsx`, use the xlsx skill or a short Python script with openpyxl. If no plan exists, offer to draft one with the user (phases → tasks → owners → dates → links) and save it as `.pm/plan.md` first.
2. **Map the columns** to: task name, owner, start, end, predecessors with link type, status, phase. Map obvious headers silently in any language ("Ответственный" → owner, "Предшественники" → deps). Ask only about columns you cannot place, at most 3 questions, each with options and a default. Also get the main milestone (name and date) and the phases (name, window, exit result). If phases are missing, propose them from task groups.
3. **Normalize.**
   - Dates go to `YYYY-MM-DD`.
   - Status maps to `done`, `work` or `todo`. Anything finished or 100% is `done`. Anything started is `work`.
   - Link types map to `FS`, `SS` or `FF`. `ОН`, `НН` and `ОО` are accepted as is. A bare predecessor means `FS`.
   - `phase` is the 0-based index into `phases`.
   - `today` is today's date unless the user asks for another.
   - `questions` are open items waiting for the manager. Take them from a decisions or questions column, `.pm/decisions.md` or `.pm/open-questions.md`. Mark `critical: true` when they block the critical path.
   - Set `lang` to the user's language: `ru` or `en`.
   - If a baseline exists (`.pm/baseline.csv`, see `project-control`), add `baseline_start` and `baseline_end` to each task: the page shows a thin baseline bar and the slip in days (Δ).
4. **Fill the template.** Copy `templates/project-dashboard.html` to `.pm/artifacts/project-dashboard.html`. Replace only the contents of `<script type="application/json" id="data">`. Keep it valid JSON. Do not touch CSS or JS.
5. **Check before handing over.**
   - Every predecessor id exists.
   - Every task end is on or after its start.
   - Every task has a phase.
   - The milestone date is on or after the last planned end.
   - If you can run a headless browser, open the page and confirm there is no red banner at the top. The banner means a dependency loop or a missing predecessor. Fix the data, not the page.
6. **Deliver.** Open the file (`open` on Mac, `start` on Windows). In chat give three lines and nothing more:
   - the path;
   - the three numbers that matter: float in days, overdue tasks on the critical path, phases outside their window;
   - one next step, such as "click Sync mode before your meeting".

## Sync back

Use this when the user dictates changes to the plan, for example "Dana's task moves to the 20th, the furniture is delivered":

1. Copy the plan next to itself as `<name>.backup-YYYY-MM-DD-HHMM.<ext>` before any write. Never write without the backup.
2. Change only the cells the user named. Keep formulas and formatting.
3. Re-run steps 2–5 to refresh the dashboard.
4. In chat, list each change as "task: old → new" and give the backup path.

## Rules

- The plan file is the single source of truth. The dashboard is a view of it: never keep data only in the HTML.
- Never invent tasks, owners or dates. Ask, or leave the task out and say so in one line.
- Use the project's own names and language. The method chips at the bottom of the page stay as they are.
- Money, RAID, RACI, baseline and trend charts are not built in. When the user asks for them, suggest them as a next step (see the knowledge file) and build them only on request.
- No file system (web chat): produce the filled data block and the template together as one HTML file to download.
