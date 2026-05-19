import type { DocumentData, QueryDocumentSnapshot } from 'firebase/firestore';
import { Timestamp } from 'firebase/firestore';
import { mapSnapshot } from '@/core/firestore/mapSnapshot';
import type { Connection } from '@/features/connections/types/connection.types';

export const mapConnectionDocument = (
  snapshot: QueryDocumentSnapshot<DocumentData>,
): Connection =>
  mapSnapshot(snapshot, (data) => ({
    clientId: data.clientId,
    name: data.name,
    description: data.description,
    createdAt: (data.createdAt as Timestamp).toDate(),
    updatedAt: (data.updatedAt as Timestamp).toDate(),
  }));

export const toConnectionFirestore = (connection: Omit<Connection, 'id'>) => ({
  clientId: connection.clientId,
  name: connection.name,
  description: connection.description ?? null,
  createdAt: Timestamp.fromDate(connection.createdAt),
  updatedAt: Timestamp.fromDate(connection.updatedAt),
});
