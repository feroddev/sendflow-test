import type { User } from 'firebase/auth';

export type AuthUser = Pick<User, 'uid' | 'email' | 'displayName' | 'photoURL'>;

export type AuthState = {
  user: AuthUser | null;
  isLoading: boolean;
};
