import { addDoc, collection, orderBy, query, where } from 'firebase/firestore';
import { COLLECTIONS } from '@/core/config/collections';
import { getFirestoreInstance } from '@/core/firebase/firestore';
import { toContactFirestore } from '@/features/contacts/mappers/contactMappers';
import type {
  Contact,
  CreateContactInput,
} from '@/features/contacts/types/contact.types';

export const buildContactsQuery = (clientId: string, connectionId: string) =>
  query(
    collection(getFirestoreInstance(), COLLECTIONS.contacts),
    where('clientId', '==', clientId),
    where('connectionId', '==', connectionId),
    orderBy('createdAt', 'desc'),
  );

export const createContact = async (
  clientId: string,
  connectionId: string,
  input: CreateContactInput,
): Promise<Contact> => {
  const now = new Date();
  const payload = toContactFirestore({
    clientId,
    connectionId,
    name: input.name.trim(),
    phone: input.phone?.trim(),
    email: input.email?.trim(),
    createdAt: now,
    updatedAt: now,
  });

  const docRef = await addDoc(
    collection(getFirestoreInstance(), COLLECTIONS.contacts),
    payload,
  );

  return {
    id: docRef.id,
    clientId,
    connectionId,
    name: input.name.trim(),
    phone: input.phone?.trim(),
    email: input.email?.trim(),
    createdAt: now,
    updatedAt: now,
  };
};
