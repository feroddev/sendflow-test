import { useMemo } from 'react';
import { buildContactsQuery } from '@/features/contacts/services/contactService';
import { mapContactDocument } from '@/features/contacts/mappers/contactMappers';
import { useClient } from '@/features/client/hooks/useClient';
import { useRealtimeQuery } from '@/shared/hooks/useRealtimeQuery';

export function useContacts(connectionId: string | undefined) {
  const { activeClientId } = useClient();

  const contactsQuery = useMemo(() => {
    if (!activeClientId || !connectionId) return null;
    return buildContactsQuery(activeClientId, connectionId);
  }, [activeClientId, connectionId]);

  return useRealtimeQuery(contactsQuery, mapContactDocument);
}
