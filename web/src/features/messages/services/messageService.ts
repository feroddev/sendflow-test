import { addDoc, collection, orderBy, query, where } from 'firebase/firestore';
import { COLLECTIONS } from '@/core/config/collections';
import { getFirestoreInstance } from '@/core/firebase/firestore';
import { toMessageFirestore } from '@/features/messages/mappers/messageMappers';
import type {
  CreateMessageInput,
  Message,
} from '@/features/messages/types/message.types';

export const buildMessagesQuery = (clientId: string, connectionId: string) =>
  query(
    collection(getFirestoreInstance(), COLLECTIONS.messages),
    where('clientId', '==', clientId),
    where('connectionId', '==', connectionId),
    orderBy('createdAt', 'desc'),
  );

export const createMessage = async (
  clientId: string,
  connectionId: string,
  input: CreateMessageInput,
): Promise<Message> => {
  const now = new Date();
  const message: Omit<Message, 'id'> = {
    clientId,
    connectionId,
    contactId: input.contactId,
    content: input.content.trim(),
    direction: input.direction ?? 'outbound',
    createdAt: now,
  };

  const docRef = await addDoc(
    collection(getFirestoreInstance(), COLLECTIONS.messages),
    toMessageFirestore(message),
  );

  return { id: docRef.id, ...message };
};
