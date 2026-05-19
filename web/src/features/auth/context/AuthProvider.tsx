import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { isFirebaseConfigured } from '@/core/config/env';
import {
  AuthContext,
  type AuthContextValue,
} from '@/features/auth/context/authContext';
import {
  signInWithEmail,
  signOutUser,
  signUpWithEmail,
  subscribeToAuth,
} from '@/features/auth/services/authService';
import type { AuthUser } from '@/features/auth/types/auth.types';

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(isFirebaseConfigured);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setIsLoading(false);
      return;
    }

    return subscribeToAuth((nextUser) => {
      setUser(nextUser);
      setIsLoading(false);
    });
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      signIn: async (email, password) => {
        await signInWithEmail(email, password);
      },
      signUp: async (email, password) => {
        await signUpWithEmail(email, password);
      },
      signOut: signOutUser,
    }),
    [user, isLoading],
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}
