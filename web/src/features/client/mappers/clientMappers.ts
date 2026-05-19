import type { DocumentData, QueryDocumentSnapshot } from 'firebase/firestore';
import { Timestamp } from 'firebase/firestore';
import { mapSnapshot } from '@/core/firestore/mapSnapshot';
import type { Client, ClientMember } from '@/features/client/types/client.types';

export const mapClientDocument = (
  snapshot: QueryDocumentSnapshot<DocumentData>,
): Client =>
  mapSnapshot(snapshot, (data) => ({
    name: data.name,
    createdBy: data.createdBy,
    createdAt: (data.createdAt as Timestamp).toDate(),
  }));

export const mapClientMemberDocument = (
  snapshot: QueryDocumentSnapshot<DocumentData>,
): ClientMember =>
  mapSnapshot(snapshot, (data) => ({
    userId: data.userId,
    clientId: data.clientId,
    clientName: data.clientName,
    role: data.role,
    createdAt: (data.createdAt as Timestamp).toDate(),
  }));

export const toClientFirestore = (client: Omit<Client, 'id'>) => ({
  name: client.name,
  createdBy: client.createdBy,
  createdAt: Timestamp.fromDate(client.createdAt),
});

export const toClientMemberFirestore = (
  member: Omit<ClientMember, 'id'>,
) => ({
  userId: member.userId,
  clientId: member.clientId,
  clientName: member.clientName,
  role: member.role,
  createdAt: Timestamp.fromDate(member.createdAt),
});
