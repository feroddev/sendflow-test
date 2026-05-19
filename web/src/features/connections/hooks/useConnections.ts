import { useMemo } from 'react';
import { buildConnectionsQuery } from '@/features/connections/services/connectionService';
import { mapConnectionDocument } from '@/features/connections/mappers/connectionMappers';
import { useClient } from '@/features/client/hooks/useClient';
import { useRealtimeQuery } from '@/shared/hooks/useRealtimeQuery';

export function useConnections() {
  const { activeClientId } = useClient();

  const connectionsQuery = useMemo(
    () => (activeClientId ? buildConnectionsQuery(activeClientId) : null),
    [activeClientId],
  );

  return useRealtimeQuery(connectionsQuery, mapConnectionDocument);
}
