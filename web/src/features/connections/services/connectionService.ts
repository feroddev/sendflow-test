import {
  addDoc,
  collection,
  doc,
  getDoc,
  orderBy,
  query,
  where,
} from 'firebase/firestore';
import { COLLECTIONS } from '@/core/config/collections';
import { getFirestoreInstance } from '@/core/firebase/firestore';
import { toConnectionFirestore } from '@/features/connections/mappers/connectionMappers';
import type {
  Connection,
  CreateConnectionInput,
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

  const data = snapshot.data();
  return {
    id: snapshot.id,
    clientId: data.clientId,
    name: data.name,
    description: data.description,
    createdAt: data.createdAt.toDate(),
    updatedAt: data.updatedAt.toDate(),
  };
};

export const createConnection = async (
  clientId: string,
  input: CreateConnectionInput,
): Promise<Connection> => {
  const now = new Date();
  const payload = toConnectionFirestore({
    clientId,
    name: input.name.trim(),
    description: input.description?.trim(),
    createdAt: now,
    updatedAt: now,
  });

  const docRef = await addDoc(
    collection(getFirestoreInstance(), COLLECTIONS.connections),
    payload,
  );

  return {
    id: docRef.id,
    clientId,
    name: input.name.trim(),
    description: input.description?.trim(),
    createdAt: now,
    updatedAt: now,
  };
};
