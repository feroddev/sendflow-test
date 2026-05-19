import { getFirestore, type Firestore } from 'firebase/firestore';
import { getFirebaseApp } from '@/core/firebase/firebaseApp';
import { isFirebaseConfigured } from '@/core/config/env';

let firestoreInstance: Firestore | null = null;

export function getFirestoreInstance(): Firestore {
  if (!isFirebaseConfigured) {
    throw new Error('Firestore requires environment configuration.');
  }

  if (!firestoreInstance) {
    firestoreInstance = getFirestore(getFirebaseApp());
  }

  return firestoreInstance;
}
