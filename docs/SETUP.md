# Broadcast — Setup

## Prerequisites

- Node.js >= 20
- Firebase CLI (`npx firebase-tools@latest`)
- Firebase project with Auth, Firestore, Functions, and Hosting enabled

## 1. Install dependencies

```bash
npm install
cd functions && npm install && cd ..
```

## 2. Firebase project

1. Create a project in [Firebase Console](https://console.firebase.google.com/).
2. Update `.firebaserc` with your project ID:

```json
{
  "projects": {
    "default": "your-project-id"
  }
}
```

3. Link the CLI:

```bash
npx firebase-tools@latest use --add your-project-id
```

## 3. Web app environment

1. Copy `.env.example` to `.env`.
2. Fill values from Firebase Console → Project settings → Your apps → Web app.

## 4. Enable Authentication

In Firebase Console → Authentication → Sign-in method, enable **Email/Password** (or providers you need).

## 5. Local development

```bash
# Frontend only (without Firebase)
npm run dev

# Firebase emulators (Auth, Firestore, Functions, Hosting)
npx firebase-tools@latest emulators:start
```

Point `.env` to emulator settings when using emulators (optional).

## 6. Build and deploy

```bash
npm run build
npx firebase-tools@latest deploy
```

Deploy only hosting:

```bash
npm run firebase:deploy:hosting
```

## Project structure

See [ARCHITECTURE.md](./ARCHITECTURE.md) and [CONVENTIONS.md](./CONVENTIONS.md).
