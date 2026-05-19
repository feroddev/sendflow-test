import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  orderBy,
  query,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { COLLECTIONS } from '@/core/config/collections';
import { getFirestoreInstance } from '@/core/firebase/firestore';
import {
  mapConnectionDocument,
  toConnectionFirestore,
} from '@/features/connections/mappers/connectionMappers';
import type {
  Connection,
  CreateConnectionInput,
  UpdateConnectionInput,
} from '@/features/connections/types/connection.types';

export const buildConnectionsQuery = (clientId: string) =>
  query(
    collection(getFirestoreInstance(), COLLECTIONS.connections),
    where('clientId', '==', clientId),
    orderBy('createdAt', 'desc'),
  );

export const getConnectionById = async (
  connectionId: string,
): Promise<Connection | null> => {
  const snapshot = await getDoc(
    doc(getFirestoreInstance(), COLLECTIONS.connections, connectionId),
  );

  if (!snapshot.exists()) return null;
  return mapConnectionDocument(snapshot);
};

export const createConnection = async (
  clientId: string,
  input: CreateConnectionInput,
): Promise<Connection> => {
  const now = new Date();
  const connection: Omit<Connection, 'id'> = {
    clientId,
    name: input.name.trim(),
    createdAt: now,
    updatedAt: now,
  };

  const docRef = await addDoc(
    collection(getFirestoreInstance(), COLLECTIONS.connections),
    toConnectionFirestore(connection),
  );

  return { id: docRef.id, ...connection };
};

export const updateConnection = async (
  connectionId: string,
  input: UpdateConnectionInput,
): Promise<void> => {
  const ref = doc(getFirestoreInstance(), COLLECTIONS.connections, connectionId);
  await updateDoc(ref, {
    name: input.name.trim(),
    updatedAt: Timestamp.fromDate(new Date()),
  });
};

export const deleteConnection = async (connectionId: string): Promise<void> => {
  await deleteDoc(
    doc(getFirestoreInstance(), COLLECTIONS.connections, connectionId),
  );
};
