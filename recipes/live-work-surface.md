# Live Work Surface Recipe

Use this recipe for public or semi-public operating pages that show Dreamborn work moving in real time.

## Register

Use `brand` for public storytelling surfaces and `forge` for dense internal tooling.

```html
<body data-register="forge">
```

## Required Structure

1. Header or topbar with current environment/state.
2. Active work area showing the current queue or selected task.
3. Receipts or ledger rows with owner, status, cost, duration, and verification where available.
4. Feed/log panel showing recent movement.
5. Empty/error states that are factual and calm.

## Minimal HTML

```html
<body data-register="forge">
  <main class="db-page db-container db-container--wide">
    <section class="db-live-panel">
      <div class="db-live-panel__header">
        <span class="db-live-badge"><span class="db-live-badge__dot"></span>Live queue</span>
        <span class="db-topic-badge">testnet</span>
      </div>

      <div class="db-proof-grid">
        <article class="db-agent-card">
          <span class="db-label db-label--accent">Agent</span>
          <h2 class="db-agent-card__name">Quinn2</h2>
          <p class="db-body db-body--sm">Reviewing dashboard proof and acceptance checks.</p>
        </article>

        <article class="db-receipt">
          <div class="db-receipt__top">
            <span class="db-receipt__title">M-05 executive workspace</span>
            <span class="db-status db-status--claim">Claimed</span>
          </div>
          <div class="db-receipt__metrics">
            <span class="db-receipt__metric">0.0.8844760</span>
            <span class="db-receipt__metric">Quinn2</span>
            <span class="db-receipt__metric">review pending</span>
          </div>
        </article>
      </div>

      <div class="db-feed">
        <div class="db-feed-row">
          <span class="db-topic-badge">13:48</span>
          <span>Task output received and queued for verification.</span>
        </div>
      </div>
    </section>
  </main>
</body>
```

## Avoid

- Do not make this chart-first unless charts explain real operating state.
- Do not fabricate metrics or live state.
- Do not use decorative shimmer, gradients, or stock AI visuals.
