# Flow metrics, forecasting and scaled agile vocabulary

Methods behind `flow-forecast` and `pi-planning`. Sources: Kanban Method (David Anderson), "Actionable Agile Metrics for Predictability" (Daniel Vacanti), Scaled Agile Framework (SAFe 6), LeSS (Craig Larman, Bas Vodde).

## Flow metrics
- **Cycle time:** from when work started to when it finished, per item. Report percentiles (50th, 85th, 95th), not the average: "85% of items finish within 9 days".
- **Lead time:** from request to delivery (includes waiting before start).
- **Throughput:** items finished per period (day or week). Count items, not story points.
- **WIP (work in progress):** items started and not finished. WIP limits per column or per person.
- **Work item age:** how long an unfinished item has been in progress. Compare with cycle time percentiles; items older than the 85th percentile need attention now.
- **Little's law:** average cycle time = average WIP / average throughput. More WIP with the same throughput means longer cycle time.
- **Flow efficiency:** active time / total cycle time. Often 15–40%; most time is waiting.

## Charts
- **Cumulative flow diagram (CFD):** stacked bands per state over time. Bands widening = WIP growing; flat top band = nothing finishing; vertical distance = WIP, horizontal distance ≈ approximate cycle time.
- **Burn-up:** done work and total scope over time, two lines. Shows scope growth, unlike a burn-down.
- **Cycle time scatter plot:** one dot per finished item with percentile lines.
- **Aging WIP chart:** unfinished items by state and age.

## Forecasting with Monte Carlo
- Use real throughput history (at least 10–15 periods, recent and representative).
- "When will N items be done?": simulate many times (for example 10 000). In each run, draw a random past period's throughput repeatedly until N items are done, then count the periods. Report the 50th, 85th and 95th percentile dates.
- "How many items by date D?": simulate the number of periods to D, sum randomly drawn throughputs, report the number reached with 85% and 95% confidence (lower values are safer).
- Account for scope growth: multiply remaining items by a split or growth factor observed in history (for example 1.2).
- State the confidence with the date. "85% chance by 14 March" beats a single date.
- Story point velocity forecasts are fine for one team inside a release, but flow forecasts need no estimation and work across teams.

## SAFe vocabulary (Scaled Agile Framework)
- **ART (Agile Release Train):** 5–12 teams (50–125 people) on one value stream, synchronized.
- **PI (Program Increment, now Planning Interval):** 8–12 weeks, usually 4 development iterations plus one Innovation and Planning (IP) iteration.
- **PI Planning:** two-day event, all teams of the ART together. Output: team PI objectives, the ART planning board (features and dependencies by iteration), risks ROAMed, confidence vote (fist of five).
- **PI objectives:** committed and uncommitted (stretch); each gets a business value score (1–10) from business owners; at the end planned vs actual business value gives predictability (target 80–100%).
- **ROAM:** each risk is Resolved, Owned, Accepted or Mitigated.
- **Roles:** RTE (Release Train Engineer, like a chief Scrum Master), Product Management (ART level), Product Owners (team level), System Architect, Business Owners.
- **Other:** Feature (fits one PI), Capability (spans ARTs), Epic (portfolio, needs Lean business case), WSJF prioritization (cost of delay / job size), System Demo, Inspect & Adapt, Lean Portfolio Management, Solution Train (several ARTs).

## LeSS vocabulary (Large-Scale Scrum)
- One Product Owner, one Product Backlog, one Definition of Done, one shippable increment per Sprint for up to ~8 teams. LeSS Huge: Requirement Areas with Area Product Owners for more.
- **Sprint Planning One** (all teams decide which items each takes) and **Sprint Planning Two** (each team plans how).
- **Multi-team Product Backlog Refinement**, **Overall Retrospective**, one **Sprint Review** for all teams.
- Feature teams (end-to-end customer features) preferred over component teams. Coordination by "just talk", communities, scouts; few extra roles.

## Others
- **Nexus:** Scrum for 3–9 teams with a Nexus Integration Team. **Scrum@Scale:** scrum of scrums plus meta-scrum. **Spotify model:** squads, tribes, chapters, guilds; an org description, not a framework to copy.
