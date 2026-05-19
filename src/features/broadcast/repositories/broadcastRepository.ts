import {
  collection,
  doc,
  type DocumentData,
  type FirestoreDataConverter,
  type QueryDocumentSnapshot,
  type SnapshotOptions,
  Timestamp,
} from 'firebase/firestore';
import { getFirestoreInstance } from '@/core/firebase/firestore';
import type { Broadcast } from '@/features/broadcast/types/broadcast.types';

const COLLECTION_NAME = 'broadcasts';

const broadcastConverter: FirestoreDataConverter<Broadcast> = {
  toFirestore(broadcast: Broadcast): DocumentData {
    return {
      title: broadcast.title,
      message: broadcast.message,
      status: broadcast.status,
      createdAt: Timestamp.fromDate(broadcast.createdAt),
      scheduledAt: broadcast.scheduledAt
        ? Timestamp.fromDate(broadcast.scheduledAt)
        : null,
      createdBy: broadcast.createdBy,
    };
  },
  fromFirestore(
    snapshot: QueryDocumentSnapshot,
    options: SnapshotOptions,
  ): Broadcast {
    const data = snapshot.data(options);
    return {
      id: snapshot.id,
      title: data.title,
      message: data.message,
      status: data.status,
      createdAt: data.createdAt.toDate(),
      scheduledAt: data.scheduledAt?.toDate(),
      createdBy: data.createdBy,
    };
  },
};

export const broadcastRepository = {
  collection() {
    return collection(getFirestoreInstance(), COLLECTION_NAME).withConverter(
      broadcastConverter,
    );
  },

  document(id: string) {
    return doc(getFirestoreInstance(), COLLECTION_NAME, id).withConverter(
      broadcastConverter,
    );
  },
};
