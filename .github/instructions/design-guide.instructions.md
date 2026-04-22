---
description: "Use when redesigning UI screens/components for Bingo Mixer. Enforces Neo Mint gradient-glass direction, maximal visual density, and non-rule interaction upgrades while preserving game logic boundaries."
name: "Bingo Mixer Design Guide"
applyTo:
  - "src/components/**/*.tsx"
  - "src/index.css"
---

# Bingo Mixer Design Guide

## Intent
Use a bold Neo Mint gradient-glass aesthetic for UI redesign work.
Prioritize visual delight and social-game energy while keeping gameplay rules unchanged.

## Required Direction
- Theme: Neo Mint (mint/cyan/emerald dominant palette with high-contrast accents).
- Visual density: Maximal. Use layered depth, glow, translucency, and strong hierarchy.
- Scope: UI redesign plus light interaction upgrades (microcopy, status cues, tactile feedback).
- Exclude: game-rule changes, storage schema changes, and question dataset changes.

## Architecture Guardrails
- Do not move game business logic into UI components.
- Keep rule logic in `src/utils/bingoLogic.ts`.
- Keep state/persistence in `src/hooks/useBingoGame.ts`.
- Preserve free-space behavior: center index 12, pre-marked, non-interactive.

## UI/UX Rules
- Ensure each screen has a clear atmospheric background, not a flat single-color surface.
- Keep state clarity strong across square states: idle, marked, winning, free space.
- Preserve accessibility semantics on interactive controls (aria labels/pressed states where applicable).
- Keep touch targets practical for mobile and maintain readable contrast on translucent surfaces.

## Styling Rules
- Use Tailwind v4 CSS-first patterns in `src/index.css` (`@theme`, and `@theme inline` if needed).
- Add/adjust design tokens before introducing one-off classes.
- Prefer meaningful motion moments (entry, win, transitions) over noisy constant animation.
- Avoid generic visual output: default system look, weak hierarchy, and low-contrast glass.

## Delivery Checklist
1. Redesign all UI touchpoints involved in flow: start, game shell, board, squares, and win modal.
2. Keep logic boundaries intact (`src/components/` for presentation only).
3. Verify free-space constraints and bingo feedback remain intact.
4. Run `npm run lint`, `npm run test`, and `npm run build` before finishing.

## References
- Existing frontend style guidance: [frontend-design.instructions.md](frontend-design.instructions.md)
- Tailwind v4 guidance: [tailwind-4.instructions.md](tailwind-4.instructions.md)
- Workspace architecture/testing guardrails: [copilot-instructions.md](../copilot-instructions.md)
