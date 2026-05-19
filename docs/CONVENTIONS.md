# Broadcast — Conventions

## Paradigm

- Use **functions** and **hooks**, not classes.
- Prefer pure mappers and services (`export const fn = () => ...`).
- Keep components focused on rendering and local UI state.

## TypeScript

- Strict mode enabled.
- Path alias: `@/` → `web/src/`.

## Firestore

- **No subcollections** — use top-level collections + `clientId` / `connectionId`.
- Always include `clientId` on tenant-scoped documents.
- Use mappers in `features/*/mappers/` for `toFirestore` / `fromFirestore`.

## Real-time

- Subscribe with `useRealtimeQuery` or `onSnapshot` in services.
- Unsubscribe in `useEffect` cleanup.

## UI

- **MUI** for interactive components.
- **Tailwind** for layout (`flex`, `gap`, `p-4`, etc.) via `className`.

## Commits

`feat:` | `fix:` | `refactor:` | `docs:` | `chore:`

## Tests (when added)

Describe cases in **English**.
