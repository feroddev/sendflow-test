import { useMemo } from 'react';
import { buildMessagesQuery } from '@/features/messages/services/messageService';
import { mapMessageDocument } from '@/features/messages/mappers/messageMappers';
import type { MessageStatusFilter } from '@/features/messages/types/message.types';
import { useClient } from '@/features/client/hooks/useClient';
import { useRealtimeQuery } from '@/shared/hooks/useRealtimeQuery';

export function useMessages(
  connectionId: string | undefined,
  statusFilter: MessageStatusFilter = 'all',
) {
  const { activeClientId } = useClient();

  const messagesQuery = useMemo(() => {
    if (!activeClientId || !connectionId) return null;
    return buildMessagesQuery(activeClientId, connectionId, statusFilter);
  }, [activeClientId, connectionId, statusFilter]);

  return useRealtimeQuery(messagesQuery, mapMessageDocument);
}
