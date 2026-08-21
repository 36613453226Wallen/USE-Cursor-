# USE-Cursor Notes

A minimal full-stack **Notes** app used to demonstrate a working Cursor Cloud Agent
development environment end to end.

- **Backend** — Express REST API (`server/`) with an in-memory notes store, on port `3001`.
- **Frontend** — Vite + React single-page app (`client/`) with a modern UI, on port `5173`.

The project is an npm workspaces monorepo.

## Getting started

```bash
npm install      # installs all workspace dependencies
npm run dev      # runs the API and the client together
```

Then open http://localhost:5173. The Vite dev server proxies `/api/*` requests to the
API on port `3001`.

## Useful commands

| Command | Description |
| --- | --- |
| `npm run dev` | Run the API (3001) and client (5173) concurrently |
| `npm run dev:server` | Run only the API |
| `npm run dev:client` | Run only the client |
| `npm run build` | Build the client for production |
| `npm test` | Run the server unit tests |

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/notes` | List notes |
| `POST` | `/api/notes` | Create a note (`{ "text": "..." }`) |
| `DELETE` | `/api/notes/:id` | Delete a note |

## Cloud Agent environment

`.cursor/environment.json` defines the environment: `npm install` refreshes
dependencies and the `dev` terminal launches both servers on every boot.
