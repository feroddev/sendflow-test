import { getFirestore, type Firestore } from 'firebase/firestore';
import { isFirebaseConfigured } from '@/core/config/env';
import { getFirebaseApp } from '@/core/firebase/firebaseApp';

let firestoreInstance: Firestore | null = null;

export function getFirestoreInstance(): Firestore {
  if (!isFirebaseConfigured) {
    throw new Error('Firestore requires environment configuration.');
  }

  firestoreInstance ??= getFirestore(getFirebaseApp());
  return firestoreInstance;
}
