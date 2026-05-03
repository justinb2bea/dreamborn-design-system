# Brand Homepage Recipe

Use this recipe for Dreamborn public pages that need to explain the company or a product story while proving work is real.

## Register

Use:

```html
<body data-register="brand">
```

## Required Structure

1. Navigation with a wordmark or logo, 3-5 links, and one primary CTA.
2. First viewport with:
   - A short signal label using `.db-signal` or `.db-label`.
   - A primary headline using `.db-display`, usually Fraunces through the Brand headline role.
   - Narrative support copy using `.db-body`.
   - A proof module visible in the first screen.
3. Proof section with receipts, agent state, live work, or cited operating evidence.
4. Clear next action.

## Typography Rules

- Use Bebas Neue only for short signal moments: label, wordmark, stamp, compact emphasized word.
- Use Fraunces for the main H1/H2.
- Use Lora for narrative support copy.
- Use DM Sans for UI and CTA text.
- Use mono for task IDs, costs, durations, timestamps, and hashes.

## Minimal HTML

```html
<body data-register="brand">
  <main class="db-page">
    <section class="db-hero db-hero--split db-container db-container--wide">
      <div class="db-hero__copy">
        <p class="db-signal db-signal--sm">Live operating company</p>
        <h1 class="db-display db-display--xl">AI-native work, shown as it happens.</h1>
        <p class="db-body db-body--lg">
          Dreamborn builds software around context, actions, handoffs, and auditable records.
        </p>
        <a class="db-btn db-btn--primary" href="/work/">See the work</a>
      </div>

      <aside class="db-live-panel" aria-label="Live work proof">
        <div class="db-live-panel__header">
          <span class="db-live-badge"><span class="db-live-badge__dot"></span>Live</span>
          <span class="db-topic-badge">0.0.8844758</span>
        </div>
        <div class="db-receipt">
          <div class="db-receipt__top">
            <span class="db-receipt__title">Executive dashboard review</span>
            <span class="db-status db-status--live">Verified</span>
          </div>
          <div class="db-receipt__metrics">
            <span class="db-receipt__metric">Agent Quinn2</span>
            <span class="db-receipt__metric">12m</span>
            <span class="db-receipt__metric">$0.18</span>
          </div>
        </div>
      </aside>
    </section>
  </main>
</body>
```

## Avoid

- Do not use Bebas Neue for every headline.
- Do not place all proof below several marketing sections.
- Do not use abstract AI art where operating state can be shown.
- Do not invent precise metrics.
