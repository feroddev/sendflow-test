import { useMemo } from 'react';
import { buildMessagesQuery } from '@/features/messages/services/messageService';
import { mapMessageDocument } from '@/features/messages/mappers/messageMappers';
import type { MessageStatusFilter } from '@/features/messages/types/message.types';
import { useClient } from '@/features/client/hooks/useClient';
import { useRealtimeQuery } from '@/shared/hooks/useRealtimeQuery';
import { sortByCreatedAtDesc } from '@/shared/utils/firestoreError';

export function useMessages(
  connectionId: string | undefined,
  statusFilter: MessageStatusFilter = 'all',
) {
  const { activeClientId } = useClient();

  const messagesQuery = useMemo(() => {
    if (!activeClientId || !connectionId) return null;
    return buildMessagesQuery(activeClientId, connectionId, statusFilter);
  }, [activeClientId, connectionId, statusFilter]);

  const { data, isLoading, error } = useRealtimeQuery(
    messagesQuery,
    mapMessageDocument,
  );

  const sortedData = useMemo(() => sortByCreatedAtDesc(data), [data]);

  return { data: sortedData, isLoading, error };
}
