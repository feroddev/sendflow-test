import type { DocumentData, QueryDocumentSnapshot } from 'firebase/firestore';
import { Timestamp } from 'firebase/firestore';
import { mapSnapshot } from '@/core/firestore/mapSnapshot';
import type { Contact } from '@/features/contacts/types/contact.types';

export const mapContactDocument = (
  snapshot: QueryDocumentSnapshot<DocumentData>,
): Contact =>
  mapSnapshot(snapshot, (data) => ({
    clientId: data.clientId,
    connectionId: data.connectionId,
    name: data.name,
    phone: data.phone,
    createdAt: (data.createdAt as Timestamp).toDate(),
    updatedAt: (data.updatedAt as Timestamp).toDate(),
  }));

export const toContactFirestore = (contact: Omit<Contact, 'id'>) => ({
  clientId: contact.clientId,
  connectionId: contact.connectionId,
  name: contact.name,
  phone: contact.phone,
  createdAt: Timestamp.fromDate(contact.createdAt),
  updatedAt: Timestamp.fromDate(contact.updatedAt),
});
