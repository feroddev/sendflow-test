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
} from 'firebase/firestore';
import { COLLECTIONS } from '@/core/config/collections';
import { getFirestoreInstance } from '@/core/firebase/firestore';
import { toContactFirestore } from '@/features/contacts/mappers/contactMappers';
import type {
  Contact,
  CreateContactInput,
  UpdateContactInput,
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
  const contact: Omit<Contact, 'id'> = {
    clientId,
    connectionId,
    name: input.name.trim(),
    phone: input.phone.trim(),
    createdAt: now,
    updatedAt: now,
  };

  const docRef = await addDoc(
    collection(getFirestoreInstance(), COLLECTIONS.contacts),
    toContactFirestore(contact),
  );

  return { id: docRef.id, ...contact };
};

export const updateContact = async (
  contactId: string,
  input: UpdateContactInput,
): Promise<void> => {
  await updateDoc(doc(getFirestoreInstance(), COLLECTIONS.contacts, contactId), {
    name: input.name.trim(),
    phone: input.phone.trim(),
    updatedAt: Timestamp.fromDate(new Date()),
  });
};

export const deleteContact = async (contactId: string): Promise<void> => {
  await deleteDoc(doc(getFirestoreInstance(), COLLECTIONS.contacts, contactId));
};
