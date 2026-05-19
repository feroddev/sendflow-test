import type { DocumentData, QueryDocumentSnapshot } from 'firebase/firestore';
import { Timestamp } from 'firebase/firestore';
import { mapSnapshot } from '@/core/firestore/mapSnapshot';
import type { Message } from '@/features/messages/types/message.types';

export const mapMessageDocument = (
  snapshot: QueryDocumentSnapshot<DocumentData>,
): Message =>
  mapSnapshot(snapshot, (data) => ({
    clientId: data.clientId,
    connectionId: data.connectionId,
    contactId: data.contactId ?? undefined,
    content: data.content,
    direction: data.direction,
    createdAt: (data.createdAt as Timestamp).toDate(),
  }));

export const toMessageFirestore = (message: Omit<Message, 'id'>) => ({
  clientId: message.clientId,
  connectionId: message.connectionId,
  contactId: message.contactId ?? null,
  content: message.content,
  direction: message.direction,
  createdAt: Timestamp.fromDate(message.createdAt),
});
