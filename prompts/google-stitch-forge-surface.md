# Google Stitch Prompt: Dreamborn Forge Surface

Create a Dreamborn Forge Register operating surface using the Dreamborn design system.

Use `dreamborn.css` and set the page root to `data-register="forge"`.

The interface should feel engineered, live, accountable, and dense but calm. Prioritize task state, agent state, receipts, feeds, ledgers, verification, cost, duration, and ownership.

Required areas:

1. Topbar or sidebar with environment/state.
2. Active work queue or selected task.
3. Agent/status cards.
4. Receipts or ledger rows.
5. Recent movement feed.

Typography rules:

- Use DM Sans for product UI.
- Use Fira Code or SF Mono for IDs, timestamps, costs, durations, hashes, and ledger data.
- Do not use Bebas Neue except for a small brand signal if absolutely necessary.

Use these components when relevant: `.db-live-panel`, `.db-proof-grid`, `.db-agent-card`, `.db-receipt`, `.db-feed`, `.db-feed-row`, `.db-ledger-row`, `.db-status`, `.db-topic-badge`, `.db-live-badge`.

Avoid decorative dashboards, chart-first layouts without real state, fake precision, purple or blue gradients, big rounded SaaS cards, and abstract AI imagery.
