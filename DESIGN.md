# Tool Kraft Design Direction

## Brand Identity
Tool Kraft is a local-first, Neo-Brutalist browser utility workbench inspired by physical drafting tools and cutting mats. Every interaction is direct, deterministic, and 100% client-side.

## Declared Liveliness Dials
- **ENERGY: 3 (Bold)** — High-contrast 2.5px black framing, bold uppercase display headings, and crisp yellow focal anchors.
- **RHYTHM: 2 (Balanced)** — Dedicated 4-card Flagship Workspaces strip above the uniform 3-column utility grid, followed by a 4-pillar local-first summary and 2-column FAQ.
- **MOTION: 1 (Calm)** — Hover and active press transitions only; zero looping or decorative animations, respecting `prefers-reduced-motion`.

## Color Palette & Rationale
- **Neutral Base (Light):** Warm drafting paper `#f7f7f5`, card surface `#ffffff`, ink `#0f0f0f`, muted ink `#525252`.
- **Neutral Base (Dark):** Matte charcoal `#141413`, card surface `#1e1e1c`, ink `#f4f2ec`, muted ink `#b5b2a8`.
- **Primary Accent:** Drafting Yellow `#ffe135` for primary navigation, active category state, modal headers, and flagship highlights.
- **Secondary Functional Accents:** Coral `#ff6b6b` (no-signup badge, destructive/crypto highlight), Teal `#00a8b5` (search submit & keyboard focus ring), Lavender `#d4b3ff` (secondary action buttons). Retained directly from the Neo-Brutalist reference UI.

## Background & Texture Rationale
- The 18px dot-grid (`#d6d6d2` light / `#2c2c28` dark) provides the visual anchor of a physical cutting mat / engineering workbench.

## Typography Rationale
- **Inter (400-900):** High legibility for tool titles, descriptions, and controls, paired with heavy 900-weight uppercase display headings.
- **JetBrains Mono:** Monospace clarity for code inputs/outputs, file sizes, hashes, shortcuts (`Ctrl + K`), and technical tags.

## Elevation & Radius Rationale
- **Selective Shadows:** Hard 4px offset shadows (`4px 4px 0 #000`) are reserved for primary interactive surfaces (search bar, flagship cards, modals, primary buttons). Filter pills, standard utility cards, and info blocks sit flat at rest and lift on hover/focus.
- **Radii:** Consistent 8px-12px structural radii on cards/inputs; pill radius (`999px`) reserved exclusively for category filter tabs.
