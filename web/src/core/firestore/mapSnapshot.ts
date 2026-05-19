import type {
  DocumentData,
  QueryDocumentSnapshot,
} from 'firebase/firestore';

export function mapSnapshot<T extends { id: string }>(
  snapshot: QueryDocumentSnapshot<DocumentData>,
  mapper: (data: DocumentData, id: string) => Omit<T, 'id'>,
): T {
  return {
    id: snapshot.id,
    ...mapper(snapshot.data(), snapshot.id),
  } as T;
}
