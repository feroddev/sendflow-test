import {
  collection,
  doc,
  query,
  where,
  writeBatch,
} from 'firebase/firestore';
import { COLLECTIONS } from '@/core/config/collections';
import { createMemberId } from '@/core/firestore/createMemberId';
import { getFirestoreInstance } from '@/core/firebase/firestore';
import {
  toClientFirestore,
  toClientMemberFirestore,
} from '@/features/client/mappers/clientMappers';
import type { Client, CreateClientInput } from '@/features/client/types/client.types';

export const buildUserMembershipsQuery = (userId: string) =>
  query(
    collection(getFirestoreInstance(), COLLECTIONS.clientMembers),
    where('userId', '==', userId),
  );

export const createClientForUser = async (
  userId: string,
  input: CreateClientInput,
): Promise<Client> => {
  const db = getFirestoreInstance();
  const clientRef = doc(collection(db, COLLECTIONS.clients));
  const now = new Date();

  const client: Client = {
    id: clientRef.id,
    name: input.name.trim(),
    createdBy: userId,
    createdAt: now,
  };

  const memberId = createMemberId(userId, client.id);
  const memberRef = doc(db, COLLECTIONS.clientMembers, memberId);

  const batch = writeBatch(db);
  batch.set(clientRef, toClientFirestore(client));
  batch.set(
    memberRef,
    toClientMemberFirestore({
      userId,
      clientId: client.id,
      clientName: client.name,
      role: 'owner',
      createdAt: now,
    }),
  );

  await batch.commit();
  return client;
};
