import { initializeApp, type FirebaseApp } from 'firebase/app';
import { firebaseEnv, isFirebaseConfigured } from '@/core/config/env';

let app: FirebaseApp | null = null;

export function getFirebaseApp(): FirebaseApp {
  if (!isFirebaseConfigured || !firebaseEnv) {
    throw new Error(
      'Firebase is not configured. Create a .env file from .env.example.',
    );
  }

  if (!app) {
    app = initializeApp(firebaseEnv);
  }

  return app;
}
