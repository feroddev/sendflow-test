import { createContext } from 'react';
import type { ClientMember } from '@/features/client/types/client.types';

export type ClientContextValue = {
  memberships: ClientMember[];
  activeClientId: string | null;
  activeMembership: ClientMember | null;
  isLoading: boolean;
  error: Error | null;
  setActiveClientId: (clientId: string) => void;
  createClient: (name: string) => Promise<void>;
};

export const ClientContext = createContext<ClientContextValue | null>(null);
