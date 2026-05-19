import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { isFirebaseConfigured } from '@/core/config/env';
import { ClientContext } from '@/features/client/context/clientContext';
import { mapClientMemberDocument } from '@/features/client/mappers/clientMappers';
import {
  buildUserMembershipsQuery,
  createClientForUser,
} from '@/features/client/services/clientService';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useRealtimeQuery } from '@/shared/hooks/useRealtimeQuery';

const ACTIVE_CLIENT_STORAGE_KEY = 'broadcast:activeClientId';

type ClientProviderProps = {
  children: ReactNode;
};

export function ClientProvider({ children }: ClientProviderProps) {
  const { user } = useAuth();
  const [activeClientId, setActiveClientIdState] = useState<string | null>(null);

  const membershipsQuery = useMemo(() => {
    if (!isFirebaseConfigured || !user) return null;
    return buildUserMembershipsQuery(user.uid);
  }, [user]);

  const {
    data: memberships,
    isLoading,
    error,
  } = useRealtimeQuery(membershipsQuery, mapClientMemberDocument);

  useEffect(() => {
    if (!memberships.length) {
      setActiveClientIdState(null);
      return;
    }

    const storedClientId = localStorage.getItem(ACTIVE_CLIENT_STORAGE_KEY);
    const storedMembership = memberships.find(
      (membership) => membership.clientId === storedClientId,
    );

    if (storedMembership) {
      setActiveClientIdState(storedMembership.clientId);
      return;
    }

    setActiveClientIdState(memberships[0].clientId);
  }, [memberships]);

  const setActiveClientId = useCallback((clientId: string) => {
    setActiveClientIdState(clientId);
    localStorage.setItem(ACTIVE_CLIENT_STORAGE_KEY, clientId);
  }, []);

  const createClient = useCallback(
    async (name: string) => {
      if (!user) return;

      const client = await createClientForUser(user.uid, { name });
      setActiveClientId(client.id);
    },
    [user, setActiveClientId],
  );

  const activeMembership = useMemo(
    () =>
      memberships.find((membership) => membership.clientId === activeClientId) ??
      null,
    [memberships, activeClientId],
  );

  const value = useMemo(
    () => ({
      memberships,
      activeClientId,
      activeMembership,
      isLoading,
      error,
      setActiveClientId,
      createClient,
    }),
    [
      memberships,
      activeClientId,
      activeMembership,
      isLoading,
      error,
      setActiveClientId,
      createClient,
    ],
  );

  return (
    <ClientContext.Provider value={value}>{children}</ClientContext.Provider>
  );
}
