# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Vite 8 + Vitest 5 project (React 19, react-router 7), written in strict TypeScript (`.tsx`).

- `npm install` — install dependencies
- `npm run dev` (or `npm start`) — dev server on localhost:3000
- `npm run typecheck` — `tsc --noEmit` (Vite does not type-check)
- `npm run build` — type-checks, then production build to `dist/`
- `npm test` — Vitest in watch mode; `npm run test:run` for a single run; single file/test: `npx vitest run src/App.test.tsx` or `-t "name"`. Reporters: default + HTML (`reports/vitest/`).
- `npm run test:e2e` — Playwright (Chromium + Firefox only; one-time `npx playwright install chromium firefox`). Starts the dev server itself. Reporters: list + HTML (`reports/playwright/`, open with `npm run test:report`).

No linter is configured.

## Architecture

Styling: Bootstrap 5 + the portable `src/gta-vi-theme.css` (do not edit it; needs `body.app-body`), loaded in `src/index.tsx`; app-specific styles live in `src/App.css`.

Small todo app (based on Traversy Media's React Crash Course). All state lives in `src/App.tsx` (function component with `useState`); there is no state library.

- `App` holds `todos` and the handlers (`markComplete`, `delTodo`, `addTodo`), passed down as props through `Todos` → `TodoItem` and to `AddTodo`. It also defines the router (`react-router` v7, `<Routes>` with `element=` props): `/` renders `AddTodo` + `Todos`, `/about` renders `components/pages/About`. `components/layout/Header` is the nav.
- Backend is the fake JSONPlaceholder API (`https://jsonplaceholder.typicode.com/todos`), called directly with axios from `App.tsx`: todos are fetched on mount (`_limit=10`), and delete/add are POST/DELETE calls whose results are then mirrored into local state. JSONPlaceholder doesn't persist, so state is the real source of truth; new todos get a client-side `uuidv4()` id because the API returns a duplicate id.
- Shared types live in `src/types.ts`; `Todo.id` is `number | string` (API ids are numbers, locally added ones are uuid strings).
- `markComplete` is local-only (no API call) and updates the todo immutably.
- `uuid` is imported as a named export (`import { v4 as uuidv4 } from "uuid"`). No PropTypes (ignored by React 19).
- Tests: Vitest + Testing Library next to the components (`*.test.tsx`, setup in `src/test/setup.ts`) with `axios` mocked via `vi.mock`; Playwright specs in `e2e/` stub the JSONPlaceholder API with `page.route`. Vitest only includes `src/**`, so the two suites do not overlap. `AddTodo` ignores blank/whitespace titles.
