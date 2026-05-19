# Broadcast — Conventions

## TypeScript

- Enable strict mode; avoid `any`.
- Prefer `type` for object shapes; use `interface` when extending is needed.
- Use path alias `@/` for imports from `src/`.

## React

- Functional components only.
- Colocate feature-specific components inside the feature folder.
- Keep pages thin — no business logic in `pages/`.
- Context per feature when state is shared across multiple components in that feature.

## Firebase client

- Initialize SDK only in `src/core/firebase/`.
- Access Auth/Firestore through getters to support lazy initialization.
- Use Firestore converters in repositories for type-safe documents.

## Cloud Functions

- Source lives in `functions/src/`.
- One exported function per file when the codebase grows.
- Use `firebase-functions/v2` APIs.

## Commits

Follow Conventional Commits:

- `feat:` new functionality
- `fix:` bug fix
- `refactor:` internal improvement
- `docs:` documentation
- `chore:` tooling and maintenance

## Tests (when added)

- Unit tests next to the module or under `__tests__/`.
- Describe test cases in English.
