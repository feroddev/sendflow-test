# Broadcast — Architecture

## Overview

Broadcast is a React + TypeScript SPA backed by Firebase (Auth, Firestore, Cloud Functions) and deployed on Firebase Hosting.

The codebase follows **feature-based modular architecture** with clear separation between UI, domain logic, and infrastructure.

## Layering

```
src/
├── app/          # Application shell: providers, routing, guards
├── core/         # Cross-cutting infrastructure (Firebase, env, routes)
├── features/     # Business capabilities (auth, broadcast, ...)
├── pages/        # Route-level composition (thin)
└── shared/       # Reusable UI and utilities without business rules
```

### Responsibilities

| Layer | Responsibility | May import from |
|-------|----------------|-----------------|
| `app` | Bootstrap, global providers, routing | `core`, `features`, `pages`, `shared` |
| `core` | Firebase SDK, env, constants | — |
| `features` | Domain logic per capability | `core`, `shared` |
| `pages` | Screen layout and feature composition | `features`, `shared` |
| `shared` | Generic UI/helpers | — |

**Rule:** `features` must not import from other `features` directly. Share through `core` or events/services when needed.

## Feature module structure

Each feature under `src/features/<name>/` should follow:

```
features/<name>/
├── components/     # UI specific to the feature
├── context/        # React context (if needed)
├── hooks/          # Feature hooks
├── repositories/   # Firestore/data access
├── services/       # Business operations
├── types/          # TypeScript types
└── index.ts        # Public API of the feature
```

Import from `@/features/<name>` only through `index.ts` when exposing public APIs.

## Data flow

1. **Pages** compose feature components and hooks.
2. **Hooks** orchestrate UI state and call services.
3. **Services** implement use cases (validation, orchestration).
4. **Repositories** encapsulate Firestore queries and converters.

## Firebase

| Service | Usage |
|---------|--------|
| Auth | User sessions, protected routes |
| Firestore | Broadcast documents (`broadcasts` collection) |
| Functions | Server-side jobs and HTTP endpoints |
| Hosting | SPA static assets from `dist/` |

### Collections (initial)

- `broadcasts` — broadcast messages with status lifecycle

## Security

- Firestore rules in `firestore.rules` enforce ownership on writes.
- Never expose Admin SDK or secrets in the client.
- Use `.env` for web config (see `.env.example`).

## Naming conventions

- Files: `kebab-case` or `camelCase` for React components in `PascalCase.tsx`
- Variables/functions: `camelCase`
- Types/interfaces: `PascalCase`
- Constants: `SCREAMING_SNAKE_CASE` in dedicated config files

## Adding a new feature

1. Create `src/features/<feature-name>/` with the module structure above.
2. Add types and repository/service layers before UI.
3. Expose a minimal public API via `index.ts`.
4. Add routes in `src/app/router/AppRouter.tsx`.
5. Update Firestore rules and indexes if new collections are introduced.
