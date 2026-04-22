# Project Guidelines

## Build And Test
- Prerequisite: Node.js 22+.
- Install dependencies: `npm install`.
- Start dev server: `npm run dev` (Vite, default `http://localhost:5173/`).
- Lint: `npm run lint`.
- Build: `npm run build`.
- Test: `npm run test` (Vitest run mode).
- Before finishing code changes, run lint, tests, and build when changes affect app behavior, types, or shared logic.

## Architecture
- App entry is `src/main.tsx`, with top-level orchestration in `src/App.tsx`.
- Game state and persistence live in `src/hooks/useBingoGame.ts`.
- Pure bingo logic belongs in `src/utils/bingoLogic.ts` and should remain framework-agnostic.
- UI is composed from presentational React components in `src/components/`.
- Data content (questions/free-space label) is maintained in `src/data/questions.ts`.

## Conventions
- Keep business rules in `src/utils/bingoLogic.ts`; avoid embedding game logic directly in UI components.
- Preserve immutable update patterns for board state.
- Keep free-space behavior intact: center square is index 12, pre-marked, and non-interactive.
- When modifying win logic or board behavior, update/add tests in `src/utils/bingoLogic.test.ts`.
- Use TypeScript types from `src/types/index.ts`; avoid redefining shared types inline.

## Project-Specific Notes
- Tailwind CSS v4 is configured via `@tailwindcss/vite` and `@theme` in `src/index.css`.
- Vite base path may be dynamic for GitHub Pages (`VITE_REPO_NAME` in `vite.config.ts`); avoid hardcoding absolute asset paths.
- Persisted game state uses `STORAGE_VERSION` in `src/hooks/useBingoGame.ts`; bump and migrate intentionally when storage shape changes.

## References
- Setup and project overview: [README.md](../README.md)
- Workshop flow: [workshop/GUIDE.md](../workshop/GUIDE.md)
- Frontend design instruction: [frontend-design.instructions.md](instructions/frontend-design.instructions.md)
- Tailwind v4 instruction: [tailwind-4.instructions.md](instructions/tailwind-4.instructions.md)