import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { isFirebaseConfigured } from '@/core/config/env';
import { AuthContext, type AuthContextValue } from '@/features/auth/context/AuthContext';
import { authService } from '@/features/auth/services/authService';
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

    const unsubscribe = authService.subscribe((nextUser) => {
      setUser(nextUser);
      setIsLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      signIn: authService.signInWithEmail,
      signOut: authService.signOut,
    }),
    [user, isLoading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
