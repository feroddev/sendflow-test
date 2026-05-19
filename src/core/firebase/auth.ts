import { getAuth, type Auth } from 'firebase/auth';
import { getFirebaseApp } from '@/core/firebase/firebaseApp';
import { isFirebaseConfigured } from '@/core/config/env';

let authInstance: Auth | null = null;

export function getAuthInstance(): Auth {
  if (!isFirebaseConfigured) {
    throw new Error('Firebase Auth requires environment configuration.');
  }

  if (!authInstance) {
    authInstance = getAuth(getFirebaseApp());
  }

  return authInstance;
}
