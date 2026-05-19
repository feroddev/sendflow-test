import { onSnapshot, type Query } from 'firebase/firestore';
import { useEffect, useState } from 'react';

type UseRealtimeQueryResult<T> = {
  data: T[];
  isLoading: boolean;
  error: Error | null;
};

export function useRealtimeQuery<T>(
  query: Query | null,
  mapDocument: (snapshot: import('firebase/firestore').QueryDocumentSnapshot) => T,
): UseRealtimeQueryResult<T> {
  const [data, setData] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(Boolean(query));
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!query) {
      setData([]);
      setIsLoading(false);
      setError(null);
      return;
    }

    setIsLoading(true);

    const unsubscribe = onSnapshot(
      query,
      (snapshot) => {
        setData(snapshot.docs.map(mapDocument));
        setIsLoading(false);
        setError(null);
      },
      (snapshotError) => {
        setError(snapshotError);
        setIsLoading(false);
      },
    );

    return unsubscribe;
    // mapDocument is a stable module-level function
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  return { data, isLoading, error };
}
