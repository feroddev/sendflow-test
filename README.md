# Broadcast

SaaS platform for managing connections, contacts and messages per client (tenant). Built with React, TypeScript, Material UI, Tailwind CSS and Firebase.

## Structure

| Folder | Description |
|--------|-------------|
| `web/` | Frontend (Vite, React, MUI, Tailwind) |
| `functions/` | Firebase Cloud Functions |
| `docs/` | Architecture and setup guides |

## Quick start

```bash
cd web && npm install && cp .env.example .env
cd ../functions && npm install && cd ..
npm run dev
```

See [docs/SETUP.md](./docs/SETUP.md) and [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md).

## Scripts (from root)

| Command | Description |
|---------|-------------|
| `npm run dev` | Vite dev server (`web/`) |
| `npm run build` | Production build → `web/dist` |
| `npm run firebase:emulators` | Local Firebase emulators |
| `npm run firebase:deploy` | Deploy rules, functions, hosting |

## Multi-tenancy

- Each **client** is an isolated tenant.
- **Connections** → **contacts** & **messages** scoped by `clientId` + `connectionId`.
- Firestore rules block cross-tenant access.
