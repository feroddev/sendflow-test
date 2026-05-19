export type MessageDirection = 'inbound' | 'outbound';

export type Message = {
  id: string;
  clientId: string;
  connectionId: string;
  contactId?: string;
  content: string;
  direction: MessageDirection;
  createdAt: Date;
};

export type CreateMessageInput = {
  content: string;
  contactId?: string;
  direction?: MessageDirection;
};
