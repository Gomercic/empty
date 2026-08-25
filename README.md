# empty-app

A minimal but complete full-stack **Task Manager** used as the starter application
for this repository. It demonstrates an end-to-end development flow:

- **`server/`** — an [Express](https://expressjs.com/) + TypeScript REST API with an
  in-memory task store (`GET/POST/PATCH/DELETE /api/tasks`, plus `GET /api/health`).
- **`web/`** — a [Vite](https://vitejs.dev/) + React + TypeScript single-page app that
  talks to the API and lets you create, complete, and delete tasks.

The project is an npm workspaces monorepo.

## Requirements

- Node.js >= 20 (developed against Node 22)
- npm 10+

## Getting started

```bash
npm ci          # install all workspace dependencies
npm run dev     # start the API (port 3001) and the web app (port 5173) together
```

Then open http://localhost:5173. The Vite dev server proxies `/api` requests to the
API on port 3001, so no extra configuration is needed.

You can also run the two services independently:

```bash
npm run dev:server   # API only, http://localhost:3001
npm run dev:web      # web only, http://localhost:5173
```

## Common commands

| Command            | What it does                                        |
| ------------------ | --------------------------------------------------- |
| `npm run dev`      | Run API + web dev servers in parallel               |
| `npm run build`    | Type-check and build both packages                  |
| `npm test`         | Run the API test suite (Vitest + Supertest)         |
| `npm run lint`     | Lint both packages with ESLint                      |
| `npm run typecheck`| Type-check both packages with `tsc`                 |

## API reference

| Method | Path              | Description            |
| ------ | ----------------- | ---------------------- |
| GET    | `/api/health`     | Health check          |
| GET    | `/api/tasks`      | List tasks            |
| POST   | `/api/tasks`      | Create a task         |
| PATCH  | `/api/tasks/:id`  | Update title / status |
| DELETE | `/api/tasks/:id`  | Delete a task         |

## Cloud Agent environment

`.cursor/environment.json` configures the Cursor Cloud Agent environment: `npm ci`
installs dependencies, and two terminals run the API and web dev servers.
