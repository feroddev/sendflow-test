# Broadcast — Architecture (SaaS)

## Overview

Multi-tenant SaaS application: each **client** (tenant) owns **connections**; each connection owns **contacts** and **messages**. Data is isolated per tenant via `clientId` on every document and Firestore Security Rules.

**Stack:** React + TypeScript (Vite) in `web/`, Cloud Functions in `functions/`, Firebase Auth, Firestore (real-time), Hosting.

## Repository layout

```
/
├── web/                 # Frontend (Vite + React + MUI + Tailwind)
├── functions/           # Cloud Functions (TypeScript)
├── firebase.json
├── firestore.rules
└── docs/
```

## Paradigm

- **Functional only:** pure functions, hooks, no classes.
- **Feature modules:** colocated types, mappers, services, hooks, components.
- **Real-time:** `onSnapshot` via `useRealtimeQuery` hook.

## Firestore model (flat collections — no subcollections)

| Collection | Key fields | Purpose |
|------------|------------|---------|
| `clients` | `name`, `createdBy`, `createdAt` | Tenant workspace |
| `clientMembers` | `userId`, `clientId`, `role`, `clientName` | User ↔ tenant access (`id = userId_clientId`) |
| `connections` | `clientId`, `name`, ... | Channel per tenant |
| `contacts` | `clientId`, `connectionId`, ... | Contacts per connection |
| `messages` | `clientId`, `connectionId`, ... | Messages per connection |

Every query filters by `clientId` (and `connectionId` when scoped). Rules use `exists(clientMembers/{uid_clientId})` for O(1) tenant checks.

## Frontend layers (`web/src`)

| Layer | Responsibility |
|-------|----------------|
| `app/` | Router, providers, route guards |
| `core/` | Firebase, env, collection names |
| `features/` | Domain: auth, client, connections, contacts, messages |
| `pages/` | Route screens (thin) |
| `shared/` | Theme, generic hooks, shell UI |

**Rule:** features do not import from other features directly.

## UI

- **MUI:** components (Button, Dialog, List, AppBar, …)
- **Tailwind:** layout/spacing utilities (`className` on containers)

## Tenant flow

1. User signs in (Auth).
2. `ClientProvider` subscribes to `clientMembers` where `userId == uid` (real-time).
3. User selects or creates a client (tenant).
4. Connections / contacts / messages load with `clientId` (+ `connectionId`) filters.

## Security

- Client A cannot read/write documents where `clientId` does not match a membership.
- `clientMembers` document ID must be `{userId}_{clientId}` on create.

## Adding features

1. Add flat collection + `clientId` field.
2. Extend `firestore.rules` and `firestore.indexes.json`.
3. Create `web/src/features/<name>/` with mappers, services, hooks.
4. Use `useRealtimeQuery` for live lists.
