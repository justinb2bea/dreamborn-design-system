# Dreamborn Design System

This document is the working design brief for AI UI builders such as Google Stitch, v0, Lovable, or any code-generation tool asked to produce Dreamborn interfaces. Use it as the source of truth for visual direction, page structure, component behavior, and brand constraints.

Dreamborn should feel like a serious AI-native software company with a visible operating system behind it: editorial, human, technical, and accountable. The interface should avoid generic SaaS gloss. It should show proof, work, agents, receipts, state, and movement.

## AI-First Design System

Dreamborn's design system is meant to be executable by AI builders, not only interpreted by humans. Treat it as three connected artifacts:

- `design.md`: the human-readable design brief and quality bar.
- `dreamborn.css`: the canonical implementation of tokens, roles, components, and page patterns.
- `dreamborn.design.json`: the machine-readable contract for agents, MCP tools, prompt packs, and design audits.

AI builders should choose a register before composing a page, use typography by role, include proof where the register requires it, and avoid the forbidden patterns listed in this brief. A generated interface is not acceptable just because it looks polished; it must show the work, state, evidence, and next action that make Dreamborn distinct.

## Core Principles

1. **Proof before claims.** Pages should show visible operating evidence: live work, task cards, status, cost, duration, verification, agent state, or cited process.
2. **Human editorial voice plus machine evidence.** Pair warm, literary typography with quiet operational UI. Dreamborn is not a chatbot wrapper or a vague AI agency.
3. **Dense but calm.** Especially for platform views, prefer structured, scannable systems over oversized marketing cards.
4. **Warm, not sterile.** Use crimson, lime, taupe, black-brown, and warm neutrals. Avoid cold blue SaaS palettes and purple AI gradients.
5. **Readable on mobile.** Text must wrap cleanly. Hero headlines need explicit line breaks or responsive spans when necessary.

## Registers

Dreamborn uses three visual registers. Choose one per page or major surface.

### Brand Register

Use for the homepage, product story pages, campaigns, live public operating surface, and conversion pages.

- Background: deep warm black `#0F0B0A`, with dark brown surfaces.
- Signal type: Bebas Neue for short brand marks, labels, campaign stamps, and compact high-impact words only.
- Headline type: Fraunces for most major H1/H2 moments, giving the brand more range and editorial intelligence.
- Narrative type: Lora, often italic for atmospheric supporting copy.
- UI type: DM Sans.
- Mood: cinematic, operating-room, proof-first, founder-built.
- Good uses: hero, live work surface, agent fleet, receipts, proof layer, CTAs.

### Editorial Register

Use for Thinking articles, long-form pages, essays, explainers, case-study writing, and reading surfaces.

- Background: warm white `#FAF8F5` or soft neutral `#F0EDE9`.
- Display type: Fraunces.
- Body/UI type: DM Sans.
- Accent: crimson for emphasis, lime for categories or subtle active markers.
- Mood: thoughtful, clear, high-trust, magazine-like.
- Good uses: article headers, author rails, quotes, body sections, long explanations.

### Forge Register

Use for internal tools, dashboards, cockpit views, live operations, ledgers, agent task monitors, and product UIs that show work moving.

- Background: near-black `#0A0807`, `#100D0C`, `#171110`.
- Text: warm off-white `#E8E2DE`.
- Type: DM Sans for UI, Fira Code or SF Mono for machine state.
- Surfaces: compact dark cards, 1px borders, restrained radii.
- Mood: engineered, live, accountable, operational.
- Good uses: sidebars, tables, task queues, metrics, logs, status pills, agent rosters.

## Color Tokens

Use these exact colors unless the existing CSS token already maps them.

### Crimson

- `#FDF2F1` crimson 100
- `#F9D5D3` crimson 200
- `#F0A8A4` crimson 300
- `#E07070` crimson 400
- `#C03535` crimson 500
- `#8C1A13` crimson 600, primary CTA
- `#6B130E` crimson 700, hover/deep emphasis
- `#4A0D09` crimson 800
- `#2E0805` crimson 900

### Lime

- `#F4FAE8` lime 100
- `#E4F2C3` lime 200
- `#C9E58A` lime 300
- `#ADDA50` lime 400
- `#8DC63F` lime 500, live state
- `#6A9A2C` lime 600, readable accent text
- `#4E721F` lime 700
- `#344B14` lime 800
- `#1A260A` lime 900

### Warm Neutrals

- `#FAF8F5` warm white
- `#F0EDE9` neutral 100
- `#E2DDD8` neutral 200
- `#C8C0B8` neutral 300
- `#9B8E87` neutral 400
- `#6B5F54` taupe
- `#3D3530` neutral 700
- `#1E1714` neutral 800
- `#0F0B0A` dark

### Intersection Colors

- `#4A5828` olive
- `#5C2318` ember
- `#8A7E6A` stone
- `#C9963A` amber, used for claimed/in-progress status
- `#C4352B` red/blocker status

## Typography

Load these fonts when possible:

```html
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Lora:ital,wght@0,400;0,600;1,400;1,600&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;0,9..144,700;1,9..144,300;1,9..144,400&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&display=swap" rel="stylesheet">
```

### Type Roles

Dreamborn typography is role-based. Do not equate the Brand Register with one font.

- Brand signal: Bebas Neue. Use sparingly for short marks, nav wordmarks, compact hero words, section stamps, status-like brand moments, and campaign labels. Do not use it as the default font for every brand headline.
- Brand headline: Fraunces. Use for most public H1/H2 moments, product story headlines, and high-trust explanatory headlines.
- Brand narrative: Lora. Use for atmospheric supporting copy, founder voice, proof captions, and warm human passages.
- Editorial headline: Fraunces, weight 700 or 300 italic for expressive spans, line-height `1.05-1.15`.
- Body and UI: DM Sans for clarity, buttons, nav, labels, metrics, dense cards, and most readable body surfaces.
- Machine state: SF Mono or Fira Code, `10-12px`, used for topic IDs, task IDs, costs, timestamps, ledger rows, and receipts.

Use Bebas Neue as an accent voice, not as the full brand voice. Do not use negative letter spacing. Do not scale font size purely with viewport width. Use `clamp()` with stable min/max.

## Layout

### Containers

- Narrow reading column: `680px`.
- Standard content container: `980px`.
- Wide product or dashboard container: `1200px-1440px`.
- Page padding: `24px` mobile, `40px-64px` desktop.
- Section spacing: `64px-96px` for editorial/brand; `16px-32px` for forge/product UI.

### Grid Patterns

- Brand homepage: asymmetric proof surface, not centered marketing cards.
- Editorial: main article column plus optional `220px-260px` sticky right rail.
- Forge: left sidebar `200px-240px`, topbar `44px-56px`, dense content grid.
- Live operations: active work stage, idle fleet bench, feed/log panel, selected-work inspector, ledger.

### Borders and Radius

- Most cards and controls: `4px-8px`.
- Larger editorial cards or feature blocks: up to `10px-12px`.
- Avoid pill-shaped large content containers. Reserve full pills for small badges.
- Use 1px borders heavily: `#E2DDD8` on light surfaces and `#2A1F1C` or `#362824` on dark surfaces.

## Components

### Buttons

Primary:

- Background `#8C1A13`, hover `#6B130E`, white text.
- Small uppercase DM Sans label.
- Radius `4px`.
- Use for major CTAs only.

Ghost:

- Transparent background.
- Border using current register border color.
- Use for secondary navigation and low-risk actions.

Accent:

- Lime-tinted background and border.
- Use for live/proof actions, not general conversion.

### Badges and Status

- Live badge: lime dot, mono label, soft lime background.
- Topic badge: mono, small, lime-tinted, rectangular radius.
- Status pills:
  - Complete/live: lime.
  - In progress/claimed: amber.
  - Blocked/error: red/crimson.
  - Pending/idle: taupe/faint border.

### Cards

Cards should represent actual repeated items, not decorative page sections.

Use cards for:

- Task receipts.
- Agent status.
- Work items.
- Briefs.
- Article previews.
- Ledger rows.
- Dashboard metrics.

Avoid cards for:

- Whole page sections.
- Hero text wrappers.
- Generic marketing claims.
- Nested card-on-card layouts.

### Receipts

A receipt card must include real operational attributes when available:

- Task or work title.
- Agent or role.
- Status.
- Cost.
- Duration.
- Verification or output reference.
- Timestamp or sequence.

Never show fake precision. If a value is unknown, either omit the field or use a clearly governed fallback. Do not use "not recorded" on public proof surfaces where the point is operating accountability.

### Tables and Logs

For forge surfaces:

- Use compact rows.
- Use mono for IDs, sequence, cost, and timestamps.
- Use DM Sans for labels and titles.
- Use hover states, but keep motion subtle.
- Prefer table/list hybrids over big chart-heavy dashboards.

### Navigation

Brand/editorial nav:

- Simple horizontal nav.
- Logo/wordmark left.
- Text links center or right.
- CTA at far right.
- Dark nav for brand, light nav for editorial.

Forge nav:

- Sidebar with grouped sections.
- Active route has a crimson left border.
- Use count chips sparingly.
- Footer can show environment/live state.

## Page Patterns

### Dreamborn Homepage or Product Story

First viewport should establish:

- What Dreamborn builds.
- Who it is for.
- Why the AI-native operating model matters.
- Visible proof that work is actually moving.

Use a large brand headline, a short plain-language explanation, and a live/proof module in the first screen. Avoid a generic "AI solutions" hero.

### Live Operating Surface

Use Forge/Brand hybrid styling:

- Dark background.
- Active agents at top.
- Receipts, feed, and ledger visible.
- Motion limited to live dots, packets, or subtle status pulses.
- No decorative charts unless they explain real system state.

### Explainer Page

Use editorial clarity with brand accents:

- Plain-language sections.
- Explicit answer to "What does Dreamborn do?"
- Explain AI-native as software designed around context, actions, handoffs, and auditable records.
- Link proof sections to `/live/`.
- Avoid insider-only language.

### Thinking Article

Use editorial register:

- Fraunces title with optional italic/crimson span.
- 680px body column.
- Right rail allowed on desktop.
- Images stay aligned to the body column.
- Mobile stacks rail after the article.

### Internal Tool or Cockpit

Use forge register:

- Sidebar, topbar, compact metrics row.
- Task table or work queue.
- Log/ledger panel.
- Clear status colors.
- Mono data for machine-readable state.

## Motion

Motion should signal live work, not decorate the page.

Allowed:

- Live dot pulse.
- Network packets or subtle wire movement.
- Hover border/color transitions.
- Small task/feed updates.

Avoid:

- Big parallax sections.
- Floating gradient blobs.
- Overanimated cards.
- Generic AI shimmer effects.

Durations:

- Fast hover: `120ms`.
- Standard UI transition: `200ms`.
- Slow reveal: `350ms`.

## Imagery and Marks

Dreamborn mark language uses overlapping crimson, lime, and taupe circular forms with a lime orbit/ring. Use it as a brand signal, not as generic decoration.

For product pages, prefer screenshots, operating surfaces, receipts, logs, article diagrams, or real product visuals. Avoid stock-style atmospheric AI imagery.

## Accessibility and Responsiveness

- Maintain high contrast, especially on dark Forge surfaces.
- Body text should generally be `14px-18px`.
- Touch targets should be at least `40px` high on mobile.
- Check mobile at `390px` width.
- Avoid horizontal scrolling.
- Use explicit line breaks or spans for long hero headlines.
- Do not let text overlap controls, images, or adjacent cards.

## AI Builder Prompt Guidance

When asking a UI generator to create a Dreamborn screen, include:

```text
Use the Dreamborn design system. Choose the correct register:
- brand for public product/story pages,
- editorial for articles/explainers,
- forge for dashboards and operating tools.

Use warm black, crimson #8C1A13, lime #8DC63F, taupe #6B5F54, and warm white #FAF8F5. Use Fraunces for most brand and editorial headlines, Bebas Neue only for short brand signal moments, Lora for narrative brand copy, DM Sans for UI/body, and mono for operational data.

The page must show proof of work, not generic AI claims. Use task receipts, agent state, costs, duration, verification, live badges, ledgers, or cited evidence where relevant. Keep UI dense, calm, and readable. Avoid purple/blue gradients, stock AI imagery, nested cards, huge rounded SaaS panels, and fake dashboard data.
```

## Do Not

- Do not make Dreamborn look like a generic blue/purple AI SaaS.
- Do not open with vague claims like "Transform your business with AI."
- Do not hide proof below several marketing sections.
- Do not use decorative orbs except the specific brand-mark language on brand pages.
- Do not put cards inside cards.
- Do not use huge rounded rectangles for every section.
- Do not fabricate operating metrics.
- Do not make dashboards chart-first when task/work state is the real value.
- Do not use dark, blurred, abstract images when real product state is available.

## Existing CSS

The canonical implementation file is `dreamborn.css`.

Use:

```html
<link rel="stylesheet" href="dreamborn.css">
<body data-register="brand">
```

Available registers:

```html
<body data-register="brand">
<body data-register="editorial">
<body data-register="forge">
```

Common classes:

- `.db-container`, `.db-container--wide`, `.db-container--narrow`
- `.db-section`
- `.db-label`, `.db-label--accent`, `.db-label--cta`
- `.db-signal`, `.db-signal--xl`, `.db-signal--lg`, `.db-signal--md`, `.db-signal--sm`
- `.db-display`, `.db-display--xl`, `.db-display--lg`, `.db-display--md`
- `.db-body`, `.db-body--lg`, `.db-body--sm`
- `.db-btn`, `.db-btn--primary`, `.db-btn--ghost`, `.db-btn--accent`
- `.db-live-badge`, `.db-live-badge__dot`
- `.db-card`, `.db-card--elevated`, `.db-card--dark`
- `.db-topic-badge`
- `.db-terminal`
- `.db-pullquote`
- `.db-circle-frame`

## Final Quality Bar

A generated Dreamborn interface is acceptable only if someone can tell in the first screen:

1. What the page or product is.
2. What work Dreamborn is doing.
3. Why that work matters.
4. What evidence proves it is real.
5. What the next action is.
