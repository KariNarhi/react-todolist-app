# TodoList

A small React todo app, originally based on the React Crash Course by Traversy Media and since modernized: React 19, TypeScript, Vite, a GTA VI-inspired "Vice City" theme, and unit and end-to-end test suites.

Todos come from the [JSONPlaceholder](https://jsonplaceholder.typicode.com) fake REST API. It accepts writes but does not persist them, so changes live only in the current browser session.

## Features

- Loads 10 todos from the API on start
- Add a todo (the title is trimmed; blank or whitespace-only titles are ignored)
- Toggle a todo complete (local only, no API call)
- Delete a todo
- Home and About pages with client-side routing
- GTA VI "Vice City" theme: gradient background, glass-style cards, Bebas Neue and Poppins fonts

## Tech stack

| Category                 | Technology                                                                             |
| ------------------------ | -------------------------------------------------------------------------------------- |
| UI                       | React 19 (function components and hooks)                                               |
| Language                 | TypeScript 7, strict mode                                                              |
| Build tooling            | Vite 8                                                                                 |
| Routing                  | react-router 7                                                                         |
| HTTP / ids               | axios, uuid                                                                            |
| Styling                  | Bootstrap 5.3, `src/gta-vi-theme.css`, `src/App.css`, Fontsource (Bebas Neue, Poppins) |
| Unit / integration tests | Vitest 5, Testing Library, jsdom                                                       |
| End-to-end tests         | Playwright (Chromium and Firefox)                                                      |

## Requirements

- Node.js 22.22.2+ or 24.15+ (the strictest requirement comes from jsdom 31, used by the unit tests; Vite alone needs 20.19+ or 22.12+)
- npm

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
```

## Scripts

| Script                      | Description                                                    |
| --------------------------- | -------------------------------------------------------------- |
| `npm run dev` / `npm start` | Start the Vite dev server on port 3000                         |
| `npm run build`             | Type-check, then build for production into `dist/`             |
| `npm run preview`           | Serve the production build locally                             |
| `npm run typecheck`         | Run `tsc --noEmit` (Vite itself does not type-check)           |
| `npm test`                  | Run Vitest in watch mode                                       |
| `npm run test:run`          | Run the Vitest suite once                                      |
| `npm run test:e2e`          | Run the Playwright suite (starts the dev server automatically) |
| `npm run test:report`       | Open the Playwright HTML report                                |

## Testing

### Unit and integration (Vitest)

Tests live next to the code as `src/**/*.test.tsx`, with shared setup in `src/test/setup.ts`. `axios` is mocked, so no test touches the network. They cover each component (items, list, add form, header, About page) and the full `App` flow: loading, toggling, deleting, adding, blank input, and navigation.

```bash
npm run test:run                       # run once
npx vitest run src/App.test.tsx        # a single file
npx vitest run -t "adds a todo"        # tests matching a name
```

Reporters: default (console) and HTML. Open the HTML report with `npx vite preview --outDir reports/vitest`.

### End-to-end (Playwright)

Specs live in `e2e/` and run in Chromium and Firefox. The JSONPlaceholder API is stubbed with `page.route`, so runs are deterministic. They cover the todo list and completed state, adding (Enter and button), blank input, toggling, deleting, navigation, loading `/about` directly, and the applied theme.

```bash
npx playwright install chromium firefox   # one-time browser download
npm run test:e2e
npm run test:report                       # open the HTML report
```

Reporters: list (console) and HTML (`reports/playwright/`).

At the time of writing: 27 Vitest tests and 20 Playwright tests (10 per browser). Report directories are git-ignored (`/reports`).

## Project structure

```
src/
  App.tsx              state, API calls, routes
  types.ts             shared Todo type
  index.tsx            entry point; loads Bootstrap, fonts and the theme
  App.css              app-specific styles
  gta-vi-theme.css     portable GTA VI theme (loaded after Bootstrap)
  components/          AddTodo, Todos, TodoItem (+ layout/Header, pages/About)
  test/setup.ts        Vitest setup (jest-dom matchers, cleanup)
e2e/
  todos.spec.ts        Playwright specs
```

## License

MIT, see [LICENSE](LICENSE).
