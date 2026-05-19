import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import { getAuthInstance } from '@/core/firebase/auth';
import type { AuthUser } from '@/features/auth/types/auth.types';

const mapUser = (user: User): AuthUser => ({
  uid: user.uid,
  email: user.email,
  displayName: user.displayName,
  photoURL: user.photoURL,
});

export const subscribeToAuth = (callback: (user: AuthUser | null) => void) =>
  onAuthStateChanged(getAuthInstance(), (user) => {
    callback(user ? mapUser(user) : null);
  });

export const signInWithEmail = (email: string, password: string) =>
  signInWithEmailAndPassword(getAuthInstance(), email, password);

export const signUpWithEmail = (email: string, password: string) =>
  createUserWithEmailAndPassword(getAuthInstance(), email, password);

export const signOutUser = () => signOut(getAuthInstance());
