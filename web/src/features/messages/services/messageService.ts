import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  orderBy,
  query,
  Timestamp,
  updateDoc,
  where,
  type QueryConstraint,
} from 'firebase/firestore';
import { COLLECTIONS } from '@/core/config/collections';
import { getFirestoreInstance } from '@/core/firebase/firestore';
import { toMessageFirestore } from '@/features/messages/mappers/messageMappers';
import type {
  CreateMessageInput,
  Message,
  MessageStatus,
  MessageStatusFilter,
  UpdateMessageInput,
} from '@/features/messages/types/message.types';

const resolveMessageStatus = (scheduledAt: Date | null | undefined) => {
  if (!scheduledAt) {
    return { status: 'sent' as const, scheduledAt: null, sentAt: new Date() };
  }

  if (scheduledAt.getTime() <= Date.now()) {
    return { status: 'sent' as const, scheduledAt: null, sentAt: scheduledAt };
  }

  return { status: 'scheduled' as const, scheduledAt, sentAt: null };
};

export const buildMessagesQuery = (
  clientId: string,
  connectionId: string,
  statusFilter: MessageStatusFilter = 'all',
) => {
  const constraints: QueryConstraint[] = [
    where('clientId', '==', clientId),
    where('connectionId', '==', connectionId),
  ];

  if (statusFilter !== 'all') {
    constraints.push(where('status', '==', statusFilter));
  }

  constraints.push(orderBy('createdAt', 'desc'));

  return query(
    collection(getFirestoreInstance(), COLLECTIONS.messages),
    ...constraints,
  );
};

export const createMessage = async (
  clientId: string,
  connectionId: string,
  userId: string,
  input: CreateMessageInput,
): Promise<Message> => {
  const now = new Date();
  const { status, scheduledAt, sentAt } = resolveMessageStatus(input.scheduledAt);

  const message: Omit<Message, 'id'> = {
    clientId,
    connectionId,
    contactIds: input.contactIds,
    content: input.content.trim(),
    status,
    scheduledAt,
    sentAt,
    createdAt: now,
    createdBy: userId,
  };

  const docRef = await addDoc(
    collection(getFirestoreInstance(), COLLECTIONS.messages),
    toMessageFirestore(message),
  );

  return { id: docRef.id, ...message };
};

export const updateMessage = async (
  messageId: string,
  input: UpdateMessageInput,
): Promise<void> => {
  const ref = doc(getFirestoreInstance(), COLLECTIONS.messages, messageId);
  const payload: {
    content?: string;
    contactIds?: string[];
    status?: MessageStatus;
    scheduledAt?: ReturnType<typeof Timestamp.fromDate> | null;
    sentAt?: ReturnType<typeof Timestamp.fromDate> | null;
  } = {};

  if (input.content !== undefined) {
    payload.content = input.content.trim();
  }

  if (input.contactIds !== undefined) {
    payload.contactIds = input.contactIds;
  }

  if (input.scheduledAt !== undefined) {
    const { status, scheduledAt, sentAt } = resolveMessageStatus(input.scheduledAt);
    payload.status = status;
    payload.scheduledAt = scheduledAt ? Timestamp.fromDate(scheduledAt) : null;
    payload.sentAt = sentAt ? Timestamp.fromDate(sentAt) : null;
  }

  if (Object.keys(payload).length > 0) {
    await updateDoc(ref, payload);
  }
};

export const deleteMessage = async (messageId: string): Promise<void> => {
  await deleteDoc(doc(getFirestoreInstance(), COLLECTIONS.messages, messageId));
};
