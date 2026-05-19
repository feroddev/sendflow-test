import { getFirestore, Timestamp } from 'firebase-admin/firestore';
import { logger } from 'firebase-functions';
import { onSchedule } from 'firebase-functions/v2/scheduler';

const BATCH_LIMIT = 400;

export const dispatchScheduledMessages = onSchedule(
  {
    schedule: 'every 1 minutes',
    timeZone: 'America/Sao_Paulo',
  },
  async () => {
    const db = getFirestore();
    const now = Timestamp.now();

    const snapshot = await db
      .collection('messages')
      .where('status', '==', 'scheduled')
      .where('scheduledAt', '<=', now)
      .limit(BATCH_LIMIT)
      .get();

    if (snapshot.empty) {
      logger.info('No scheduled messages to dispatch');
      return;
    }

    const batch = db.batch();

    snapshot.docs.forEach((messageDoc) => {
      batch.update(messageDoc.ref, {
        status: 'sent',
        sentAt: now,
        scheduledAt: null,
      });
    });

    await batch.commit();
    logger.info(`Dispatched ${snapshot.size} scheduled message(s)`);
  },
);
