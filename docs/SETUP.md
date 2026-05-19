# Broadcast — Setup

## Prerequisites

- Node.js >= 20
- Firebase CLI: `npx firebase-tools@latest`

## Install

```bash
cd web && npm install && cd ..
cd functions && npm install && cd ..
```

## Firebase project

1. Create a project in [Firebase Console](https://console.firebase.google.com/).
2. Update `.firebaserc` with your project ID.
3. `npx firebase-tools@latest use --add YOUR_PROJECT_ID`

## Web environment

```bash
cp web/.env.example web/.env
```

Fill values from Firebase Console → Project settings → Web app.

## Enable services

- **Authentication:** Email/Password (or providers you need)
- **Firestore:** production mode with deployed rules
- **Hosting:** deploys `web/dist`

## Development

```bash
# From repository root
npm run dev

# Emulators (Auth, Firestore, Functions, Hosting)
npm run firebase:emulators
```

## Build & deploy

```bash
npm run build
npm run firebase:deploy
```

Hosting only:

```bash
npm run firebase:deploy:hosting
```
