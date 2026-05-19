import { useMemo } from 'react';
import { buildConnectionsQuery } from '@/features/connections/services/connectionService';
import { mapConnectionDocument } from '@/features/connections/mappers/connectionMappers';
import { useClient } from '@/features/client/hooks/useClient';
import { useRealtimeQuery } from '@/shared/hooks/useRealtimeQuery';
import { sortByCreatedAtDesc } from '@/shared/utils/firestoreError';

export function useConnections() {
  const { activeClientId } = useClient();

  const connectionsQuery = useMemo(
    () => (activeClientId ? buildConnectionsQuery(activeClientId) : null),
    [activeClientId],
  );

  const { data, isLoading, error } = useRealtimeQuery(
    connectionsQuery,
    mapConnectionDocument,
  );

  const sortedData = useMemo(() => sortByCreatedAtDesc(data), [data]);

  return { data: sortedData, isLoading, error };
}
