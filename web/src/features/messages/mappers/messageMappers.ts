import type { DocumentData, QueryDocumentSnapshot } from 'firebase/firestore';
import { Timestamp } from 'firebase/firestore';
import { mapSnapshot } from '@/core/firestore/mapSnapshot';
import type { Message } from '@/features/messages/types/message.types';

const toNullableTimestamp = (value: Date | null) =>
  value ? Timestamp.fromDate(value) : null;

export const mapMessageDocument = (
  snapshot: QueryDocumentSnapshot<DocumentData>,
): Message =>
  mapSnapshot(snapshot, (data) => ({
    clientId: data.clientId,
    connectionId: data.connectionId,
    contactIds: data.contactIds ?? [],
    content: data.content,
    status: data.status,
    scheduledAt: data.scheduledAt ? (data.scheduledAt as Timestamp).toDate() : null,
    sentAt: data.sentAt ? (data.sentAt as Timestamp).toDate() : null,
    createdAt: (data.createdAt as Timestamp).toDate(),
    createdBy: data.createdBy,
  }));

export const toMessageFirestore = (message: Omit<Message, 'id'>) => ({
  clientId: message.clientId,
  connectionId: message.connectionId,
  contactIds: message.contactIds,
  content: message.content,
  status: message.status,
  scheduledAt: toNullableTimestamp(message.scheduledAt),
  sentAt: toNullableTimestamp(message.sentAt),
  createdAt: Timestamp.fromDate(message.createdAt),
  createdBy: message.createdBy,
});
