# Codex Prompt: Dreamborn Design Review

Review the target site or component against the Dreamborn design system.

Use `design.md`, `dreamborn.design.json`, and `dreamborn.css` as the source of truth.

Check:

1. The correct register is declared: `brand`, `editorial`, or `forge`.
2. `dreamborn.css` is loaded before local overrides.
3. Brand typography uses roles: Fraunces for most major headlines, Bebas Neue only for short signal moments, Lora for narrative copy, DM Sans for UI, mono for machine state.
4. The first viewport states what the page is and shows proof where proof is expected.
5. Proof surfaces use receipts, agent state, costs, durations, verification, ledgers, citations, or task state.
6. Forbidden patterns are absent: purple/blue AI gradients, generic SaaS claims, fake metrics, nested cards, large pill-shaped sections, stock AI imagery, and chart-first dashboards without real operating state.
7. Mobile text wraps cleanly without overlap or horizontal scrolling.

Return findings first, ordered by severity, with file and line references when available. Then summarize what follows the system well and what should be improved next.
