import { getAuth, type Auth } from 'firebase/auth';
import { isFirebaseConfigured } from '@/core/config/env';
import { getFirebaseApp } from '@/core/firebase/firebaseApp';

let authInstance: Auth | null = null;

export function getAuthInstance(): Auth {
  if (!isFirebaseConfigured) {
    throw new Error('Firebase Auth requires environment configuration.');
  }

  authInstance ??= getAuth(getFirebaseApp());
  return authInstance;
}
