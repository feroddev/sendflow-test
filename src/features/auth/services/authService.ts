import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import { getAuthInstance } from '@/core/firebase/auth';
import type { AuthUser } from '@/features/auth/types/auth.types';

function mapUser(user: User): AuthUser {
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    photoURL: user.photoURL,
  };
}

export const authService = {
  subscribe(callback: (user: AuthUser | null) => void) {
    return onAuthStateChanged(getAuthInstance(), (user) => {
      callback(user ? mapUser(user) : null);
    });
  },

  async signInWithEmail(email: string, password: string) {
    await signInWithEmailAndPassword(getAuthInstance(), email, password);
  },

  async signOut() {
    await signOut(getAuthInstance());
  },
};
