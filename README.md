# Broadcast

Practical project for building a scalable broadcast management application with React, TypeScript, and Firebase.

## Stack

- **Frontend:** React 19, TypeScript, Vite, React Router
- **Backend:** Firebase Auth, Firestore, Cloud Functions
- **Hosting:** Firebase Hosting (SPA)

## Quick start

```bash
npm install
cp .env.example .env   # configure Firebase web credentials
npm run dev
```

See [docs/SETUP.md](./docs/SETUP.md) for full setup and deployment instructions.

## Documentation

- [Architecture](./docs/ARCHITECTURE.md)
- [Conventions](./docs/CONVENTIONS.md)
- [Setup & Deploy](./docs/SETUP.md)

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run firebase:emulators` | Start Firebase emulators |
| `npm run firebase:deploy` | Deploy all Firebase services |

## License

Private — practical assessment project.
