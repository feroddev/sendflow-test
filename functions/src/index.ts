import { initializeApp } from 'firebase-admin/app';
import { onRequest } from 'firebase-functions/v2/https';
import { logger } from 'firebase-functions';
import { dispatchScheduledMessages } from './dispatchScheduledMessages';

initializeApp();

export { dispatchScheduledMessages };

export const healthCheck = onRequest((request, response) => {
  logger.info('Health check called', { method: request.method });
  response.status(200).json({
    status: 'ok',
    service: 'broadcast-functions',
    timestamp: new Date().toISOString(),
  });
});
