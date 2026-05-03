# Editorial Article Recipe

Use this recipe for Thinking posts, explainers, essays, and case-study writing.

## Register

Use:

```html
<body data-register="editorial">
```

## Required Structure

1. Article shell with a narrow reading column.
2. Fraunces title and clear deck.
3. Optional rail for metadata, proof, links, or author notes.
4. Body copy using `.db-prose`.
5. Proof blocks when claims depend on operating evidence.

## Minimal HTML

```html
<body data-register="editorial">
  <main class="db-article-shell db-container db-container--wide">
    <article class="db-prose">
      <p class="db-label db-label--cta">Thinking</p>
      <h1>AI-native software should leave receipts.</h1>
      <p class="db-body db-body--lg">
        The point is not to make the interface louder. The point is to make the work accountable.
      </p>

      <h2>Proof changes the shape of the product.</h2>
      <p>
        A Dreamborn surface should show task state, handoffs, cost, duration, and verification when those details matter to trust.
      </p>
    </article>

    <aside class="db-article-rail">
      <div class="db-article-proof">
        <span class="db-label db-label--accent">Proof</span>
        <p>Links to receipts, runs, or cited operating notes belong here.</p>
      </div>
    </aside>
  </main>
</body>
```

## Avoid

- Do not use Brand hero typography for long-form reading.
- Do not overload the rail with unrelated navigation.
- Do not use operational proof styling if no proof exists.
